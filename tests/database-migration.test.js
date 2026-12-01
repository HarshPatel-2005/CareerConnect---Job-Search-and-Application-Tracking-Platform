
const { describe, test, expect, beforeEach } = require('@jest/globals');

jest.mock('../src/config/db', () => ({
    query: jest.fn(),
    end: jest.fn()
}));

const db = require('../src/config/db');
const { migrate } = require('../db/migrate');

const ownerConstraint = expect.stringMatching(
    /ALTER TABLE companies\s+ADD CONSTRAINT fk_companies_owner/i
);

function mockDatabase(constraintExists) {
    db.query.mockImplementation(async (sql) => {
        if (sql.includes('information_schema.TABLE_CONSTRAINTS')) {
            return [constraintExists
                ? [{ CONSTRAINT_NAME: 'fk_companies_owner' }]
                : []];
        }

        if (sql === 'SHOW COLUMNS FROM users') {
            return [[{ Field: 'summary' }]];
        }

        if (sql === 'SHOW COLUMNS FROM jobs') {
            return [[
                'openings', 'country', 'language', 'job_type',
                'description', 'deadline', 'archived', 'archived_at'
            ].map(Field => ({ Field }))];
        }

        if (sql === 'SHOW COLUMNS FROM applications') {
            return [[{ Field: 'status' }]];
        }

        return [[]];
    });
}

describe('Database migration', () => {
    beforeEach(() => {
        db.query.mockReset();
    });

    test('skips foreign key creation when it already exists', async () => {
        mockDatabase(true);

        await migrate();

        expect(db.query).not.toHaveBeenCalledWith(ownerConstraint);
    });

    test('creates foreign key when it does not exist', async () => {
        mockDatabase(false);

        await migrate();

        expect(db.query).toHaveBeenCalledWith(ownerConstraint);
    });

    test('continues migration after skipping existing constraint', async () => {
        mockDatabase(true);

        await migrate();

        expect(db.query).toHaveBeenCalledWith(
            expect.stringMatching(/CREATE TABLE IF NOT EXISTS saved_jobs/)
        );

        expect(db.query).toHaveBeenCalledWith(
            'SHOW COLUMNS FROM applications'
        );
    });
});
