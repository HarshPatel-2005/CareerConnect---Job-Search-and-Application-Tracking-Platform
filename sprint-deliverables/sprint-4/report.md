# Sprint 4 Submission Report

Course: SOEN 341: Software Process | Term: Fall 2026

Repository: [CareerConnect Repository](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform)

Team Members: Lucas, Joelle, Maz, Harsh

## 1. Sprint Objectives

The primary objective of Sprint 4 was to complete all remaining work from the previous sprints and ensure that the project is fully functional and complete. The project should also have a fully integrated static analysis tool (ESLint) to maintain code quality and consistency.

## 2. Features Completed and Functionality Implemented

- **AI feature**: Finished the AI-powered resume/job matching feedback feature, which provides users with feedback based on their resumes and job applications.
- **Static Analysis Integration**: Set up and integrated ESLint into the project and CI pipeline to ensure code quality and consistency across the codebase.
- **Bug Fixes and Improvements**: Addressed any missing or broken functionality from previous sprints, including fixing search/filtering and notifications issues.

## 3. Team Innovation & Original Features

- **AI parser for resumes**: Designed a generative AI model usage that automatically processes and extracts key information from uploaded resumes and populates the user's profile with them for further analytical metrics such as job compatibility and general platform ease of use.

## 4. Challenges and Resolutions

- **Challenge**: Handling AI integration and ensuring minimal model hallucinations.
  - **Resolution**: Implemented strict prompt engineering and validation checks to ensure the AI only returns structured data that matches the expected schema. Additionally, implemented a review process for AI-generated outputs before they are stored in the database so that users may verify the accuracy of the information.
- **Challenge**: Integrating ESLint into the existing CI/CD pipeline without disrupting the current workflow.
  - **Resolution**: Carefully reviewed the existing GitHub Actions workflow and made incremental changes to include ESLint checks. Conducted thorough testing to ensure that the integration did not introduce any new issues or slow down the build process.

## 5. Team Contributions Summary

- Lucas: Finished the AI feature implementation, added ESLint configuration, and integrated it into the CI pipeline.
- Joelle: Identified and fixed the database migration bug involving duplicate foreign key constraints, implemented three automated regression tests, verified data preservation for an existing user account, and validated the fix through ESLint, Jest, and GitHub Actions. All 276 automated tests and both CI checks passed.
- Harsh: Finalized the recruiter dashboard and the optional recruiter invite feature, wrote the acceptance tests for US-03 and US-16, and debugged and tested the recruiter-side features.
- Maz:  Fixed deadline reminders being generated for archived jobs, added regression coverage for archived postings, and updated database migrations to add missing archive columns to existing databases. Documented the fixes and validation in the Sprint 4 AI usage and contribution
