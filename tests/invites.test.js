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

function createToken(overrides = {}, options = {}) {
    const payload = {
        id: 1,
        email: 'recruiter@example.com',
        role: 'recruiter',
        company_id: 7,
        ...overrides
    };
    return jwt.sign(payload, options.secret || JWT_SECRET, { expiresIn: options.expiresIn || '1h' });
}

/* loadTeamContext runs these two queries first on every invite request:
     1. SELECT id, role, company_id FROM users WHERE id = ?
     2. SELECT owner_id FROM companies WHERE id = ?
   This queues both answers so each test only has to queue what comes AFTER them. */
function mockContext({ userId = 1, role = 'recruiter', companyId = 7, ownerId = 1 } = {}) {
    db.query
        .mockResolvedValueOnce([[{ id: userId, role, company_id: companyId }]])
        .mockResolvedValueOnce([[{ owner_id: ownerId }]]);
}

const auth = (token = createToken()) => ({ Authorization: `Bearer ${token}` });

beforeEach(() => {
    jest.clearAllMocks();
    db.query.mockReset();   // also clears any unused queued answers from a previous test
});

// ----------------------------------------------------------------------
// GET /api/recruiter/team
// ----------------------------------------------------------------------
describe('GET /api/recruiter/team', () => {
    it('returns 401 when no token is sent', async () => {
        const res = await request(app).get('/api/recruiter/team');

        expect(res.statusCode).toBe(401);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a token signed with the wrong secret', async () => {
        const token = createToken({}, { secret: 'wrong_secret' });

        const res = await request(app).get('/api/recruiter/team').set(auth(token));

        expect(res.statusCode).toBe(403);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a job_seeker', async () => {
        mockContext({ role: 'job_seeker', companyId: null });

        const res = await request(app)
            .get('/api/recruiter/team')
            .set(auth(createToken({ role: 'job_seeker', company_id: null })));

        expect(res.statusCode).toBe(403);
        expect(res.body.error).toMatch(/only recruiters in a company/i);
    });

    it('returns 403 for a recruiter who is not in a company', async () => {
        mockContext({ companyId: null });

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(403);
    });

    it('returns 403 when the user no longer exists', async () => {
        db.query.mockResolvedValueOnce([[]]);

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(403);
    });

    it('uses the company in the DATABASE, not the one written in the token', async () => {
        const token = createToken({ company_id: 7 });          // token says 7
        mockContext({ companyId: 9 });                          // database says 9
        db.query.mockResolvedValueOnce([[]]);

        await request(app).get('/api/recruiter/team').set(auth(token));

        const teamCall = db.query.mock.calls[2];
        expect(teamCall[0]).toMatch(/WHERE company_id = \?/);
        expect(teamCall[1]).toEqual([9]);
    });

    it('returns the CEO first, then the other recruiters (200 OK)', async () => {
        mockContext({ userId: 1, ownerId: 1 });
        db.query.mockResolvedValueOnce([[
            { id: 2, full_name: 'Bo Recruiter', email: 'bo@example.com' },
            { id: 1, full_name: 'Casey Ceo', email: 'ceo@example.com' },
            { id: 3, full_name: 'Cy Recruiter', email: 'cy@example.com' }
        ]]);

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(200);
        expect(res.body.isOwner).toBe(true);
        expect(res.body.members.map(m => m.id)).toEqual([1, 2, 3]);
        expect(res.body.members[0]).toEqual({
            id: 1, full_name: 'Casey Ceo', email: 'ceo@example.com', is_owner: true
        });
        expect(res.body.members[1].is_owner).toBe(false);
        expect(res.body.members[2].is_owner).toBe(false);
    });

    it('tells a non-owner recruiter that they are not the owner', async () => {
        mockContext({ userId: 2, ownerId: 1 });
        db.query.mockResolvedValueOnce([[
            { id: 1, full_name: 'Casey Ceo', email: 'ceo@example.com' },
            { id: 2, full_name: 'Bo Recruiter', email: 'bo@example.com' }
        ]]);

        const res = await request(app).get('/api/recruiter/team').set(auth(createToken({ id: 2 })));

        expect(res.statusCode).toBe(200);
        expect(res.body.isOwner).toBe(false);
        expect(res.body.members).toHaveLength(2);
    });

    it('falls back to the earliest recruiter as CEO when the company has no owner_id', async () => {
        db.query
            .mockResolvedValueOnce([[{ id: 2, role: 'recruiter', company_id: 7 }]])   // me
            .mockResolvedValueOnce([[{ owner_id: null }]])                             // no owner stored
            .mockResolvedValueOnce([[{ id: 1 }]])                                      // earliest recruiter
            .mockResolvedValueOnce([[
                { id: 1, full_name: 'Casey Ceo', email: 'ceo@example.com' },
                { id: 2, full_name: 'Bo Recruiter', email: 'bo@example.com' }
            ]]);

        const res = await request(app).get('/api/recruiter/team').set(auth(createToken({ id: 2 })));

        expect(res.statusCode).toBe(200);
        expect(db.query.mock.calls[2][0]).toMatch(/ORDER BY created_at, id LIMIT 1/);
        expect(res.body.members[0]).toMatchObject({ id: 1, is_owner: true });
        expect(res.body.isOwner).toBe(false);
    });

    it('returns 500 when the database fails', async () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        db.query.mockRejectedValueOnce(new Error('DB down'));

        const res = await request(app).get('/api/recruiter/team').set(auth());

        expect(res.statusCode).toBe(500);
        expect(res.body).toHaveProperty('error');
        spy.mockRestore();
    });
});

// ----------------------------------------------------------------------
// The kick feature was removed: nothing should answer to it any more
// ----------------------------------------------------------------------
describe('DELETE /api/recruiter/team/:userId (removed)', () => {
    it('no longer exists, and removes nobody', async () => {
        db.query.mockResolvedValue([[{ id: 1, role: 'recruiter', company_id: 7 }]]);

        const res = await request(app).delete('/api/recruiter/team/2').set(auth());

        expect(res.statusCode).toBe(404);
        expect(db.query.mock.calls.some(([sql]) => /SET company_id = NULL/i.test(sql))).toBe(false);
    });
});

// ----------------------------------------------------------------------
// GET /api/recruiter/invite-code
// ----------------------------------------------------------------------
describe('GET /api/recruiter/invite-code', () => {
    it('returns 401 when no token is sent', async () => {
        const res = await request(app).get('/api/recruiter/invite-code');

        expect(res.statusCode).toBe(401);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a recruiter who is not the owner, and never reads the code', async () => {
        mockContext({ userId: 2, ownerId: 1 });

        const res = await request(app)
            .get('/api/recruiter/invite-code')
            .set(auth(createToken({ id: 2 })));

        expect(res.statusCode).toBe(403);
        expect(res.body.error).toMatch(/only the company owner/i);
        expect(db.query).toHaveBeenCalledTimes(2);   // only the two context lookups
        expect(db.query.mock.calls.some(([sql]) => sql.includes('invite_code'))).toBe(false);
    });

    it('returns the stored code to the owner (200 OK)', async () => {
        mockContext();
        db.query.mockResolvedValueOnce([[{ invite_code: 'K7M2-Q9XP-4TWH' }]]);

        const res = await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'K7M2-Q9XP-4TWH' });
        expect(db.query).toHaveBeenCalledTimes(3);   // no UPDATE, since a code already exists
    });

    it('reads the code of the owner\'s company from the database', async () => {
        mockContext({ companyId: 7 });
        db.query.mockResolvedValueOnce([[{ invite_code: 'K7M2-Q9XP-4TWH' }]]);

        await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(db.query.mock.calls[2][0]).toMatch(/SELECT invite_code FROM companies WHERE id = \?/);
        expect(db.query.mock.calls[2][1]).toEqual([7]);
    });

    it('creates a random code the first time when the company has none', async () => {
        mockContext();
        db.query
            .mockResolvedValueOnce([[{ invite_code: null }]])          // nothing stored yet
            .mockResolvedValueOnce([{ affectedRows: 1 }])              // UPDATE with the new code
            .mockResolvedValueOnce([[{ invite_code: 'NEW1-CODE-2345' }]]);

        const res = await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'NEW1-CODE-2345' });

        const [sql, params] = db.query.mock.calls[3];
        expect(sql).toMatch(/UPDATE companies SET invite_code = \? WHERE id = \? AND invite_code IS NULL/);
        expect(params[0]).toMatch(RANDOM_CODE);
        expect(params[1]).toBe(7);
    });

    it('returns 500 when the database fails', async () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        mockContext();
        db.query.mockRejectedValueOnce(new Error('DB down'));

        const res = await request(app).get('/api/recruiter/invite-code').set(auth());

        expect(res.statusCode).toBe(500);
        spy.mockRestore();
    });
});

// ----------------------------------------------------------------------
// PUT /api/recruiter/invite-code
// ----------------------------------------------------------------------
describe('PUT /api/recruiter/invite-code', () => {
    const put = (code, token = createToken()) =>
        request(app).put('/api/recruiter/invite-code').set(auth(token)).send({ code });

    it('returns 401 when no token is sent', async () => {
        const res = await request(app).put('/api/recruiter/invite-code').send({ code: 'MYTEAM1' });

        expect(res.statusCode).toBe(401);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a non-owner and never writes the code', async () => {
        mockContext({ userId: 2, ownerId: 1 });

        const res = await put('MYTEAM1', createToken({ id: 2 }));

        expect(res.statusCode).toBe(403);
        expect(db.query.mock.calls.some(([sql]) => /UPDATE companies/i.test(sql))).toBe(false);
    });

    it.each([
        ['too short', 'ABC12'],
        ['too long', 'A'.repeat(33)],
        ['has spaces', 'MY TEAM 1'],
        ['has symbols', 'TEAM!#2026'],
        ['is empty', '']
    ])('returns 400 when the code %s, and writes nothing', async (_label, code) => {
        mockContext();

        const res = await put(code);

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toMatch(/6 to 32 letters, numbers, dashes or underscores/i);
        expect(db.query).toHaveBeenCalledTimes(2);   // only the two context lookups
    });

    it('returns 400 when no code is sent at all', async () => {
        mockContext();

        const res = await request(app).put('/api/recruiter/invite-code').set(auth()).send({});

        expect(res.statusCode).toBe(400);
    });

    it('trims and upper-cases the code, then saves it for the owner\'s company (200 OK)', async () => {
        mockContext({ companyId: 7 });
        db.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

        const res = await put('  my-team_2026  ');

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'MY-TEAM_2026' });
        expect(db.query.mock.calls[2][0]).toMatch(/UPDATE companies SET invite_code = \? WHERE id = \?/);
        expect(db.query.mock.calls[2][1]).toEqual(['MY-TEAM_2026', 7]);
    });

    it('returns 409 when another company already uses that code', async () => {
        mockContext();
        db.query.mockRejectedValueOnce(Object.assign(new Error('Duplicate entry'), { code: 'ER_DUP_ENTRY' }));

        const res = await put('TAKEN-CODE');

        expect(res.statusCode).toBe(409);
        expect(res.body.error).toMatch(/already taken/i);
    });

    it('returns 500 on any other database error', async () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        mockContext();
        db.query.mockRejectedValueOnce(new Error('DB down'));

        const res = await put('MYTEAM1');

        expect(res.statusCode).toBe(500);
        spy.mockRestore();
    });
});

// ----------------------------------------------------------------------
// POST /api/recruiter/invite-code/regenerate
// ----------------------------------------------------------------------
describe('POST /api/recruiter/invite-code/regenerate', () => {
    const regenerate = (token = createToken()) =>
        request(app).post('/api/recruiter/invite-code/regenerate').set(auth(token));

    it('returns 401 when no token is sent', async () => {
        const res = await request(app).post('/api/recruiter/invite-code/regenerate');

        expect(res.statusCode).toBe(401);
        expect(db.query).not.toHaveBeenCalled();
    });

    it('returns 403 for a non-owner and never writes a code', async () => {
        mockContext({ userId: 2, ownerId: 1 });

        const res = await regenerate(createToken({ id: 2 }));

        expect(res.statusCode).toBe(403);
        expect(db.query.mock.calls.some(([sql]) => /UPDATE companies/i.test(sql))).toBe(false);
    });

    it('replaces the code with a random one and returns it (200 OK)', async () => {
        mockContext({ companyId: 7 });
        db.query
            .mockResolvedValueOnce([{ affectedRows: 1 }])
            .mockResolvedValueOnce([[{ invite_code: 'FRESH-CODE-9876' }]]);

        const res = await regenerate();

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ code: 'FRESH-CODE-9876' });

        const [sql, params] = db.query.mock.calls[2];
        expect(sql).toMatch(/UPDATE companies SET invite_code = \? WHERE id = \?/);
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
        expect(res.body).toEqual({ code: 'SECOND-TRY-2345' });
        const updates = db.query.mock.calls.filter(([sql]) => /UPDATE companies/i.test(sql));
        expect(updates).toHaveLength(2);
    });

    it('gives up with 500 after 5 collisions in a row', async () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        mockContext();
        db.query.mockRejectedValue(Object.assign(new Error('Duplicate entry'), { code: 'ER_DUP_ENTRY' }));

        const res = await regenerate();

        expect(res.statusCode).toBe(500);
        const updates = db.query.mock.calls.filter(([sql]) => /UPDATE companies/i.test(sql));
        expect(updates).toHaveLength(5);
        spy.mockRestore();
    });
});

// ----------------------------------------------------------------------
// findCompanyByInviteCode (used by the REGISTER controller)
// ----------------------------------------------------------------------
describe('findCompanyByInviteCode', () => {
    let conn;

    beforeEach(() => {
        conn = { query: jest.fn() };
    });

    it('returns the company id for a valid code', async () => {
        conn.query.mockResolvedValueOnce([[{ id: 7 }]]);

        const id = await invite.findCompanyByInviteCode(conn, 'K7M2-Q9XP-4TWH');

        expect(id).toBe(7);
        expect(conn.query.mock.calls[0][0]).toMatch(/WHERE invite_code = \?/);
    });

    it('ignores spaces and letter case when matching', async () => {
        conn.query.mockResolvedValueOnce([[{ id: 7 }]]);

        await invite.findCompanyByInviteCode(conn, '  k7m2-q9xp-4twh ');

        expect(conn.query.mock.calls[0][1]).toEqual(['K7M2-Q9XP-4TWH']);
    });

    it('returns null for a code that does not exist', async () => {
        conn.query.mockResolvedValueOnce([[]]);

        const id = await invite.findCompanyByInviteCode(conn, 'NOPE-NOPE-NOPE');

        expect(id).toBeNull();
    });

    it.each([[''], ['   '], [null], [undefined]])('returns null without querying when the code is %p', async (code) => {
        const id = await invite.findCompanyByInviteCode(conn, code);

        expect(id).toBeNull();
        expect(conn.query).not.toHaveBeenCalled();
    });
});