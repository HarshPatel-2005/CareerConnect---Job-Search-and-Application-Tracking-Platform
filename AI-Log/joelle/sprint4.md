# AI LOG 1 – Debugging and Fixing Database Migration Issues (Sprint 4)

**Task:** Identify and resolve a database migration error encountered while running the CareerConnect application during Sprint 4.

**Purpose of AI:** I used ChatGPT to help me understand the database migration error, investigate its cause, and implement a solution that would allow migrations to run repeatedly without removing existing database records.

**AI Tool Used:** ChatGPT

## Prompt

While preparing my local CareerConnect environment for Sprint 4, I pulled the latest changes from the development branch and attempted to run the database migration script.

However, the terminal displayed an error involving a duplicate foreign key constraint. Can you help me understand what is causing this error and guide me step by step to fix it without affecting existing database records?

## AI Response

ChatGPT helped me investigate the database migration script and understand why the error occurred.

### 1. Identifying the Database Migration Error

I initially attempted to update my local database using:

```bash
node db/migrate.js
```

However, the terminal displayed the following error:

```text
Migration failed: Duplicate foreign key constraint name 'fk_companies_owner'
```

ChatGPT explained that the migration script was attempting to create a foreign key constraint that already existed in the database.

We investigated the `db/init.sql` file and identified the following SQL statement:

```sql
ALTER TABLE companies
    ADD CONSTRAINT fk_companies_owner
    FOREIGN KEY (owner_id)
    REFERENCES users(id)
    ON DELETE SET NULL;
```

ChatGPT explained that although the database tables were created using `CREATE TABLE IF NOT EXISTS`, this particular `ALTER TABLE` statement did not check whether the foreign key constraint already existed.

As a result, running the migration again caused MySQL to reject the duplicate constraint.

### 2. Creating a GitHub Issue and Development Branch

ChatGPT suggested documenting the bug before modifying the code so that the contribution could be properly tracked through GitHub.

I created Issue #96:

**[BUG] Fix database migration duplicate foreign key constraint**

I assigned the issue to myself, added the appropriate labels, and included acceptance criteria.

I then created a separate branch using:

```bash
git switch -c fix/96-database-migration
```

This allowed me to work on the bug without directly modifying the shared development branch.

### 3. Implementing the Database Migration Fix

ChatGPT suggested checking MySQL's `information_schema.TABLE_CONSTRAINTS` before attempting to create the foreign key.

The suggested modification to `db/migrate.js` was:

```javascript
for (const statement of schema.split(';').filter(sql => sql.trim())) {
    // Avoid recreating an existing foreign key during migration.
    if (/^\s*ALTER TABLE companies\s+ADD CONSTRAINT fk_companies_owner\b/i.test(statement)) {
        const [constraints] = await db.query(`
            SELECT CONSTRAINT_NAME
            FROM information_schema.TABLE_CONSTRAINTS
            WHERE TABLE_SCHEMA = DATABASE()
            AND TABLE_NAME = 'companies'
            AND CONSTRAINT_NAME = 'fk_companies_owner'
            AND CONSTRAINT_TYPE = 'FOREIGN KEY'
        `);

        if (constraints.length > 0) {
            continue;
        }
    }

    await db.query(statement);
}
```

ChatGPT explained that this modification:

- Checks whether the foreign key constraint already exists in the current database.
- Skips the foreign key creation statement if the constraint exists.
- Allows the constraint to be created if it does not exist.
- Allows the remaining migration statements to continue executing.
- Avoids unnecessarily deleting or resetting the database.

I manually implemented the suggested changes in VS Code.

### 4. Testing the Database Migration

After saving the changes, I executed:

```bash
node db/migrate.js
```

The terminal displayed:

```text
Profile, applications, saved jobs, and notifications schemas are ready. Existing records were preserved.
```

I executed the migration again to verify that the duplicate foreign key error no longer occurred.

Both executions completed successfully.

### 5. Verifying Application Functionality

After resolving the migration issue, I started the CareerConnect application using:

```bash
npm run dev
```

I opened the application in my browser and verified that I could access a test job seeker account.

I also opened the My Applications page to confirm that my Sprint 3 Application Analytics and History Dashboard was still functioning.

The dashboard correctly displayed the empty state:

- Total Applications: 0
- Under Review: 0
- Interviews: 0
- Offers: 0
- No application activity to display yet.

I ran the migration again and confirmed that the test account remained accessible.

## Validation

I verified the AI-suggested solution by:

- Reproducing the original database migration error.
- Investigating the SQL statement responsible for the error.
- Manually implementing the foreign key existence check.
- Successfully executing the database migration multiple times.
- Confirming that the duplicate foreign key error no longer occurred.
- Verifying that an existing test account remained accessible.
- Confirming that the Application Analytics Dashboard continued to load correctly.

Application record preservation was not independently tested because the local database contained no applications.

## Related GitHub Artifacts

- [Issue #96 – Database migration bug](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/96)
- [Pull Request #97 – Database migration fix](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/97)
- Modified file: `db/migrate.js`

---

# AI LOG 2 – Developing Automated Regression Tests and Resolving Jest Errors (Sprint 4)

**Task:** Implement automated regression tests for the database migration fix and verify that the changes do not negatively affect existing CareerConnect functionality.

**Purpose of AI:** I used ChatGPT to help me develop automated regression tests, understand Jest mocking, troubleshoot test execution errors, and validate the quality of my implementation.

**AI Tool Used:** ChatGPT

## Prompt

I fixed the database migration error caused by the duplicate foreign key constraint. I now want to create automated regression tests to verify that the migration works correctly when the constraint already exists and when it does not exist.

Can you help me write these tests using Jest without modifying my actual MySQL database?

## AI Response

ChatGPT suggested using Jest to simulate database responses instead of directly modifying the local MySQL database.

This would allow me to test different database conditions without deleting existing constraints or affecting stored records.

### 1. Refactoring the Migration Script for Automated Testing

The original migration script automatically executed the migration whenever the file was loaded.

ChatGPT explained that this would cause problems when importing the migration function into an automated test file.

It suggested modifying the bottom of `db/migrate.js` to:

```javascript
if (require.main === module) {
    migrate().catch(error => {
        console.error('Migration failed:', error.message);
        process.exitCode = 1;
    }).finally(() => db.end());
}

module.exports = { migrate };
```

ChatGPT explained that this modification allows the migration script to continue functioning normally when executed through the terminal, while also allowing Jest to import the migration function without automatically running it.

### 2. Creating the Regression Test File

I created a new test file using:

```bash
touch tests/database-migration.test.js
```

ChatGPT helped me develop three automated regression tests:

**Test 1: Skip foreign key creation when the constraint already exists**

This test simulates a database where the `fk_companies_owner` constraint already exists and verifies that the migration does not attempt to recreate it.

**Test 2: Create the foreign key when the constraint does not exist**

This test simulates a database where the foreign key constraint is missing and verifies that the migration executes the required SQL statement.

**Test 3: Continue migration after skipping an existing constraint**

This test verifies that skipping the existing foreign key constraint does not prevent the remaining migration statements from executing.

ChatGPT explained that mocking the database connection allows these scenarios to be tested without modifying the actual MySQL database.

### 3. Troubleshooting Jest Errors

When I initially attempted to execute the tests using:

```bash
npm test -- tests/database-migration.test.js
```

Jest displayed the following error:

```text
SyntaxError: Identifier 'jest' has already been declared
```

ChatGPT explained that Jest already provides the `jest` object in the testing environment and that declaring it again caused a conflict.

After correcting this issue, I encountered another error:

```text
TypeError: migrate is not a function
```

ChatGPT helped me investigate whether the migration function was correctly exported and whether the updated migration script had been saved.

I checked the bottom of the migration file using:

```bash
tail -n 12 db/migrate.js
```

I verified that the file contained:

```javascript
module.exports = { migrate };
```

After correcting and saving the relevant files, I executed the tests again.

The terminal displayed:

```text
PASS tests/database-migration.test.js

Database migration
  ✓ skips foreign key creation when it already exists
  ✓ creates foreign key when it does not exist
  ✓ continues migration after skipping existing constraint

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

All three automated regression tests passed successfully.

### 4. Performing Static Analysis Using ESLint

ChatGPT suggested running ESLint on the modified files to ensure that the changes followed the project's code quality requirements.

I executed:

```bash
npx eslint db/migrate.js tests/database-migration.test.js
```

The command completed without displaying any errors or warnings.

### 5. Running the Full Automated Test Suite

To ensure that the database migration changes did not introduce regressions into the existing application, ChatGPT suggested running the entire Jest test suite:

```bash
npm test
```

The terminal displayed:

```text
Test Suites: 19 passed, 19 total
Tests:       276 passed, 276 total
Snapshots:   0 total
```

This confirmed that all existing automated tests and the three newly implemented regression tests passed successfully.

### 6. Submitting the Changes Through GitHub

After completing the implementation and testing, I staged and committed the modified files using:

```bash
git add db/migrate.js tests/database-migration.test.js
```

```bash
git commit -m "Fix duplicate foreign key constraint in database migration (#96)"
```

I then pushed my branch to GitHub:

```bash
git push -u origin fix/96-database-migration
```

I created Pull Request #97 targeting the development branch and requested peer reviews from my teammates.

GitHub Actions automatically executed the project's continuous integration checks.

Both checks passed:

- Run ESLint Static Analysis
- Run Jest Tests

GitHub also confirmed that there were no conflicts with the development branch.

I updated the project board to indicate that the issue and pull request were in review.

## Validation

I verified the AI-suggested solutions by:

- Manually implementing the regression tests in VS Code.
- Resolving the Jest syntax and function import errors.
- Successfully passing all three new regression tests.
- Running ESLint without errors or warnings on the modified files.
- Successfully passing all 19 Jest test suites and 276 automated tests.
- Confirming that both GitHub Actions CI checks passed.
- Submitting the changes through a pull request and requesting peer reviews.

The regression tests used mocked database responses. The repeated migration executions were separately tested against my local MySQL database.


## AI Usage

ChatGPT helped me understand database constraints, database migration reliability, Jest mocking, automated regression testing, and continuous integration.

I used AI as a development and learning assistant throughout the debugging process. I manually applied the suggested changes, reviewed the terminal outputs, tested the application, and verified the results before submitting my contribution to GitHub.
