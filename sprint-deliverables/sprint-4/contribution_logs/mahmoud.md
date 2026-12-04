# Individual Contribution Log - Sprint 4

**Name:** Mahmoud Maz (40328977)

**Repository:** [CareerConnect Repository](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform)

---

## 1. Summary of Contributions

During Sprint 4, I focused on improving the reliability of **US-09: Saved jobs and deadline reminders**, which was originally implemented in Sprint 3:

- **Archived Job Reminder Fix:** Updated reminder generation to exclude archived postings, including postings whose status remains open after archiving.
- **Database Migration Compatibility:** Updated the migration script to add missing `archived` and `archived_at` columns to existing job databases. The migration checks existing columns before adding them.

---

## 2. Activity & Time Log


| **Archived Job Reminder Fix** |  [Commit 7085a6f](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/commit/7085a6fd41922f31c75f9a563694dc20717dcc38), [US-09 #10](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/10) |
| **Regression Testing** | Added fixtures and assertions for saving an archived job and archiving a saved job before its deadline enters the reminder window. | Not recorded | [Reminder integration tests](../../../tests/integration/reminders.mysql.js), commit `7085a6f` |
| **Database Migration Fix** | [Commit f7bc018](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/commit/f7bc018bcbdc88888591c07dec38afcbdec5afa7) |
| **Validation and Documentation** | Documented manual migration checks and prepared the Sprint 4 AI usage and contribution logs. | Not recorded | [Sprint 4 AI usage log](../../../AI-Log/mahmoud/Sprint4.txt), this contribution log |

**Total Time Spent:** Not recorded; actual hours still need to be entered.

---

## 3. Key Links to Artifacts

### Sprint 4 Fix Commits

- [Commit 7085a6f - Exclude archived jobs from deadline reminders](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/commit/7085a6fd41922f31c75f9a563694dc20717dcc38): Updated reminder eligibility and added archived-job regression coverage on November 19, 2026.
- [Commit f7bc018 - Migrate archive columns for existing job databases](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/commit/f7bc018bcbdc88888591c07dec38afcbdec5afa7): Added migration support for missing archive fields on November 19, 2026.

### User Stories & Tasks Completed

- [Issue #10 - US-09: Saved jobs and deadline reminders](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/10): User story supported by these reliability fixes.
- Corrected reminder eligibility for archived postings.

### Pull Requests

- [PR #87 - Saved jobs and deadline reminders](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/87): Original Sprint 3 implementation. The Sprint 4 fixes are linked separately above by commit.

### Acceptance Tests Issues

- [Issue #86 - US-09 acceptance tests](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/86): Acceptance tests for the original saved jobs and deadline reminder workflow.


**Automated testing:** The reminder integration script runs with `npm run test:reminders:db`. Its execution result has not been recorded for this log.

### Modified Files

- [src/api/services/deadlineReminders.js](../../../src/api/services/deadlineReminders.js)
- [tests/integration/reminders.mysql.js](../../../tests/integration/reminders.mysql.js)
- [db/migrate.js](../../../db/migrate.js)

---

## 4. AI Usage

I used AI assistance to discuss the archive eligibility check, migration compatibility, and relevant validation scenarios. The suggestions and validation notes are documented in my [Sprint 4 AI usage log](../../../AI-Log/mahmoud/Sprint4.txt).
