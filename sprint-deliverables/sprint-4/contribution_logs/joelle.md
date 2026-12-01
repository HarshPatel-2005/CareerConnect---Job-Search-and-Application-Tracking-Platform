# Individual Contribution Log - Sprint 4

**Name:** Joelle Al-Haddad 40325417

**Repository:** [CareerConnect Repository](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform)

---

## 1. Summary of Contributions

During Sprint 4, I focused on software maintenance, automated testing, and improving the reliability of the CareerConnect platform:

- **Database Migration Bug Fix:** Identified and resolved a duplicate foreign key constraint error that prevented database migrations from running successfully on an existing database.
- **Regression Testing:** Implemented three automated regression tests to validate the database migration fix.
- **Code Quality:** Verified the modified code using ESLint, the full Jest test suite, and the GitHub Actions CI pipeline.
- **Manual Testing:** Verified repeated database migrations, existing user account preservation, and website functionality.
- **Project Management:** Created and documented a bug issue, submitted a pull request, requested peer reviews, and updated the Sprint 4 project board.

---

## 2. Activity & Time Log

| Task / Feature Module | Description | Time Spent (approx) | Artifacts/Links |
|---|---|---|---|
| Bug Identification | Investigated and reproduced the database migration error and created an issue with acceptance criteria. | 30 min | [Issue #96](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/96) |
| Database Migration Fix | Implemented a foreign key existence check and refactored the migration script to support automated testing. | 45 min | [PR #97](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/97) |
| Regression Testing | Developed and debugged three automated regression tests covering existing and missing foreign key constraints. | 1 hr | `tests/database-migration.test.js` |
| Testing and Static Analysis | Performed manual testing, ESLint validation, full Jest testing, and GitHub Actions CI verification. | 45 min | [PR #97](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/97) |
| Documentation and Project Management | Prepared documentation, updated the project board, submitted a pull request, and requested peer reviews. | 1 hr | Issue #96, PR #97 |

**Total Time Spent:** Approximately 4 hours.

---

## 3. Key Links to Artifacts

### Pull Requests

- [PR #97](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/97): `fix/96-database-migration`, addresses Issue #96. Currently awaiting peer review.

### Tasks Completed

- Fixed duplicate foreign key constraint creation during database migrations.
- Refactored the migration script to support automated testing.
- Implemented three automated regression tests.
- Verified database migration reliability through repeated execution.
- Validated code quality and successful CI pipeline execution.

### Testing and Validation

- All 3 new regression tests passed.
- All 19 Jest test suites passed.
- All 276 automated tests passed.
- ESLint reported no warnings or errors in the modified files.
- Both GitHub Actions checks passed successfully.
- Existing test account remained accessible after migration.
- Website login and application dashboard functionality were verified.


### Other Issues

- [Issue #96](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/96): [BUG] Fix database migration duplicate foreign key constraint.

### Modified Files

- `db/migrate.js`
- `tests/database-migration.test.js`
