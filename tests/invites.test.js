// Set the secret BEFORE the app is loaded, so the app and this test
// always sign and verify with the same value.
process.env.JWT_SECRET = 'test_secret';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/api/app');

jest.mock('../src/config/db', () => ({
    query: jest.fn(),
    getConnection: jest.fn()
}));

const db = require('../src/config/db');
const invite = require('../src/api/controllers/inviteController');
const JWT_SECRET = process.env.JWT_SECRET;

// e.g. K7M2-Q9XP-4TWH (no 0, O, 1 or I)
const RANDOM_CODE = /^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){2}$/;

function createToken(overrides = {}) {
    const payload = { id: 1, email: 'recruiter@example.com', role: 'recruiter', company_id: 7, ...overrides };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

/* Every invite request first runs two lookups (who is asking, who owns the company).
   This queues both answers so each test only queues what comes AFTER them. */
function mockContext({ userId = 1, role = 'recruiter', companyId = 7, ownerId = 1 } = {}) {
    db.query
        .mockResolvedValueOnce([[{ id: userId, role, company_id: companyId }]])
        .mockResolvedValueOnce([[{ owner_id: ownerId }]]);
}

const auth = (token = createToken()) => ({ Authorization: `Bearer ${token}` });
const nonOwner = () => { mockContext({ userId: 2, ownerId: 1 }); return auth(createToken({ id: 2 })); };
const writes = () => db.query.mock.calls.filter(([sql]) => /UPDATE companies/i.test(sql));

beforeEach(() => {
    jest.clearAllMocks();
    db.query.mockReset();
});

// ---------------------------------------------------------------- team list
describe('GET /api/recruiter/team', () => {
    it('returns 401 when no token is sent', async () => { // No token -> return 401
        const res = await request(app).get('/api/recruiter/team');

        expect(res.statusCode).toBe(401);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a job seeker', async () => { // Job seeker shouldn't be here -> return 403
        mockContext({ role: 'job_seeker', companyId: null });

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(403);
    });

    it('lists the CEO first, using the company from the database, not the token (200 OK)', async () => { // Checks if the first one is CEO
        mockContext({ companyId: 9 });                                  // token says 7, database says 9
        db.query.mockResolvedValueOnce([[
            { id: 2, full_name: 'Bo Recruiter', email: 'bo@example.com' },
            { id: 1, full_name: 'Casey Ceo', email: 'ceo@example.com' }
        ]]);

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(200);
        expect(res.body.isOwner).toBe(true);
        expect(res.body.members.map(m => m.id)).toEqual([1, 2]);
        expect(res.body.members[0].is_owner).toBe(true);
        expect(db.query.mock.calls[2][1]).toEqual([9]);
    });
});

describe('DELETE /api/recruiter/team/:userId (kick removed)', () => { // Feature doesn't exist -> return 404 (not found)
    it('no longer exists, and removes nobody', async () => {
        db.query.mockResolvedValue([[{ id: 1, role: 'recruiter', company_id: 7 }]]);

        const res = await request(app).delete('/api/recruiter/team/2').set(auth());

        expect(res.statusCode).toBe(404);
        expect(db.query.mock.calls.some(([sql]) => /SET company_id = NULL/i.test(sql))).toBe(false);
    });
});

// ---------------------------------------------------------------- read code
describe('GET /api/recruiter/invite-code', () => {
    it('returns 403 for a non-owner and never reads the code', async () => { // Non-owner -> not allowed -> return 403
        const headers = nonOwner();

        const res = await request(app).get('/api/recruiter/invite-code').set(headers);

        expect(res.statusCode).toBe(403);
        expect(db.query.mock.calls.some(([sql]) => sql.includes('invite_code'))).toBe(false);
    });

    it('returns the stored code to the owner (200 OK)', async () => { // Owner receives the code -> return 200
        mockContext();
        db.query.mockResolvedValueOnce([[{ invite_code: 'K7M2-Q9XP-4TWH' }]]);

        const res = await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'K7M2-Q9XP-4TWH' });
        expect(writes()).toHaveLength(0);
    });

    it('creates a random code the first time when the company has none', async () => {
        mockContext();
        db.query
            .mockResolvedValueOnce([[{ invite_code: null }]])
            .mockResolvedValueOnce([{ affectedRows: 1 }])
            .mockResolvedValueOnce([[{ invite_code: 'NEW1-CODE-2345' }]]);

        const res = await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(res.body).toEqual({ code: 'NEW1-CODE-2345' });
        expect(writes()[0][1][0]).toMatch(RANDOM_CODE);
    });
});

// ---------------------------------------------------------------- set own code
describe('PUT /api/recruiter/invite-code', () => {
    const put = (code, headers = auth()) =>
        request(app).put('/api/recruiter/invite-code').set(headers).send({ code });

    it('returns 403 for a non-owner and writes nothing', async () => {
        const res = await put('MYTEAM1', nonOwner());

        expect(res.statusCode).toBe(403);
        expect(writes()).toHaveLength(0);
    });

    it.each([['too short', 'ABC12'], ['has symbols', 'TEAM!#2026']])(
        'returns 400 when the code %s, and writes nothing', async (_label, code) => {
            mockContext();

            const res = await put(code);

            expect(res.statusCode).toBe(400);
            expect(writes()).toHaveLength(0);
        });

    it('trims and upper-cases the code, then saves it for the owner\'s company (200 OK)', async () => {
        mockContext({ companyId: 7 });
        db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

        const res = await put('  my-team_2026  ');

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'MY-TEAM_2026' });
        expect(writes()[0][1]).toEqual(['MY-TEAM_2026', 7]);
    });

    it('returns 409 when another company already uses that code', async () => {
        mockContext();
        db.query.mockRejectedValueOnce(Object.assign(new Error('Duplicate entry'), { code: 'ER_DUP_ENTRY' }));

        const res = await put('TAKEN-CODE');

        expect(res.statusCode).toBe(409);
    });
});

// ---------------------------------------------------------------- random code
describe('POST /api/recruiter/invite-code/regenerate', () => {
    const regenerate = (headers = auth()) =>
        request(app).post('/api/recruiter/invite-code/regenerate').set(headers);

    it('returns 403 for a non-owner and writes nothing', async () => {
        const res = await regenerate(nonOwner());

        expect(res.statusCode).toBe(403);
        expect(writes()).toHaveLength(0);
    });

    it('overwrites the code with a random one and returns it (200 OK)', async () => {
        mockContext({ companyId: 7 });
        db.query
            .mockResolvedValueOnce([{ affectedRows: 1 }])
            .mockResolvedValueOnce([[{ invite_code: 'FRESH-CODE-9876' }]]);

        const res = await regenerate();

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'FRESH-CODE-9876' });
        const [sql, params] = writes()[0];
        expect(sql).not.toMatch(/invite_code IS NULL/);   // must overwrite an existing code
        expect(params[0]).toMatch(RANDOM_CODE);
        expect(params[1]).toBe(7);
    });

    it('tries again with a different code after a collision', async () => {
        mockContext();
        db.query
            .mockRejectedValueOnce(Object.assign(new Error('Duplicate entry'), { code: 'ER_DUP_ENTRY' }))
            .mockResolvedValueOnce([{ affectedRows: 1 }])
            .mockResolvedValueOnce([[{ invite_code: 'SECOND-TRY-2345' }]]);

        const res = await regenerate();

        expect(res.statusCode).toBe(200);
        expect(writes()).toHaveLength(2);
    });
});

// ---------------------------------------------------------------- used by register
describe('findCompanyByInviteCode', () => {
    it('returns the company id, ignoring spaces and letter case', async () => {
        const conn = { query: jest.fn().mockResolvedValueOnce([[{ id: 7 }]]) };

        const id = await invite.findCompanyByInviteCode(conn, '  k7m2-q9xp-4twh ');

        expect(id).toBe(7);
        expect(conn.query.mock.calls[0][1]).toEqual(['K7M2-Q9XP-4TWH']);
    });

    it('returns null for an unknown code, and skips the query for a blank one', async () => {
        const conn = { query: jest.fn().mockResolvedValueOnce([[]]) };

        expect(await invite.findCompanyByInviteCode(conn, 'NOPE-NOPE-NOPE')).toBeNull();
        expect(await invite.findCompanyByInviteCode(conn, '   ')).toBeNull();
        expect(conn.query).toHaveBeenCalledTimes(1);
    });
});