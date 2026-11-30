# Individual Contribution Log - Sprint 4

**Name:** Harsh Patel (40341498)

**Repository**: [CareerConnect Repository](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform)

---

## 1. Summary of Contributions

Sprint 4 was a quality and finalization sprint. My focus was to check for missing or optional features across the recruiter side of the platform, debug anything that was broken, and test everything end to end so the final demonstration works reliably. In particular, I validated the **company invite feature** that I added to the recruiter side:

- Wrote and executed the acceptance test for **US-16: Recruiter Dashboard - Generate Invite Codes** (#93). A recruiter who created the company opens the **Invite** tab, clicks "Show invite code", then "Generate random code". I verified that a new code in the format `XXXX-XXXX-XXXX` is displayed and differs from the previous one, that the page states the old code no longer works, that the new code persists after a page reload, that it is stored on the company's record (`companies.invite_code`), and that a recruiter who joined the company (not its creator) does not see the invite code section.
- Wrote and executed the acceptance test for **US-03: Recruiter Registration (Join Company)** (#94). A new user registers with the recruiter role and a valid invite code, and I verified that the account is created and linked to the company, the user lands on the recruiter dashboard, the new recruiter appears in the Invite tab team list below the CEO, and the new recruiter sees the company's jobs. I also verified the negative case: registering with `WRONG-CODE-123` shows "Invalid invite code" and no account is created.
- Debugged and manually tested the remaining recruiter features (job postings, archive and restore, candidate review, invite and team management) to catch missing behaviour and optional features before the final demonstration.
- Fixed any defects found during testing so that all of the above behaves as described in the user stories.

---

## 2. Activity & Time Log

| Task / Feature Module | Description | Time Spent (approx) | Artifacts/Links |
| :--- | :--- | :--- | :--- |
| **Acceptance Test: US-16 Generate Invite Codes** | Wrote the Given/When/Then scenario and expected results for generating a new company invite code, then ran it in the browser: new code format, old code invalidated, persistence after reload, storage in `companies.invite_code`, and the invite section being hidden from non-creator recruiters. | ~[1] hrs | Issue #93 |
| **Acceptance Test: US-03 Recruiter Registration (Join Company)** | Wrote and ran the scenario for registering as a recruiter with a valid invite code (account created, linked to the company, redirected to the dashboard, listed under the CEO in the Invite tab, company jobs visible) and with an invalid code (`WRONG-CODE-123` rejected with "Invalid invite code", no account created). | ~[1] hrs | Issue #94 |
| **Feature Gap Review** | Went through the Sprint 4 feature list (authentication, job search, application tracking, recruiter dashboard) and the recruiter-side user stories to identify missing or optional features. | ~[1] hrs | Sprint 4 guidelines, project board |
| **Debugging and Manual Testing** | Debugged and tested the recruiter-facing features end to end in the running application, and fixed the issues found. | ~[2] hrs | Issues #93, #94 |
| **Documentation & Issue Linking** | Linked the acceptance tests to US-03 (#21) and US-16 (#23), updated the issue status, and contributed to the Sprint 4 Summary Report. | ~[1] hrs | Issues #21, #23, #93, #94 |

**Total Time Spent:** ~[2] Days (~[6] Hours)

---

## 3. Key Links to Artifacts

### Pull Requests

- [**PR #91**](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/pull/91): `Feature/harsh/recruiter dashboard finalized` (8 commits, 16 files changed, merged into `development`; closes #23)

### User Stories & Tasks Validated

- [**US-03**](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/21): Recruiter Registration (Join Company)
- [**US-16**](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/23): Recruiter Dashboard - Generate Invite Codes

### Acceptance Tests Issues

- [**Issue #93**](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/93): `Acceptance Test for US-16: Recruiter Dashboard - Generate Invite Codes` (Result: passed during manual browser testing)
- [**Issue #94**](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform/issues/94): `Acceptance Test for US-03: Recruiter Registration (Join Company)` (Result: works as intended)

---

## 4. AI Usage

I used Claude as an assistant for the company invite feature and for final testing and debugging in Sprint 4. I reviewed all generated code and suggestions, and tested the behaviour in the running application before keeping anything.

| Use | What the AI produced | How I validated and modified it |
| :--- | :--- | :--- |
| Code generation: company invite feature | First draft of the Invite tab (`invite.html`, `invite.js`, `invite.css`) and the backend (`inviteController.js`, `inviteRoutes.js`), including generating a new `XXXX-XXXX-XXXX` code and the registration check against the company's invite code | Adjusted the `require` paths and route mounting, checked that actions are scoped to the recruiter's own `company_id`, and ran the flow in the browser |
| Debugging: "Endpoint not found" on the Invite page | Identified that the invite route was not mounted on the server, so the request fell through to the 404 handler | Confirmed against `app.js` and the 404 handler, mounted the route, and re-tested the Invite page |
| Testing: acceptance tests #93 and #94 | Draft Given/When/Then scenarios and expected results for US-16 (generate invite codes) and US-03 (join company), including the invalid-code case | Rewrote the steps to match the real UI, then executed each test manually in the browser and recorded the actual result |
| Brainstorming: edge cases and missing features | Suggested edge cases to check (old code invalidated after regeneration, code persisting after reload, non-creator recruiters not seeing the invite section, invalid code creating no account) and optional features to review | Kept only the cases relevant to my user stories, tested each one, and fixed the defects I found |