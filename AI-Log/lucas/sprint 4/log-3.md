# AI LOG 3 (SPRINT 4)

Task: Curate the GitHub wiki for the project.
Purpose of the AI: Transformation & text generation. The AI will help generate the wiki pages for the project.
AI-suggested content: Using the project's README and its knowledge of the project, the AI split up the README and generated wiki pages for the project.
Validation: Read through the generated wiki pages, ensuring that the information is accurate and up-to-date. Adjusted the content to improve clarity and consistency.
Reflection: The AI was helpful in generating a starting point for the wiki pages. However, I had to make several adjustments to ensure that it worked properly with the existing project structure.

## Prompt

I have been tasked with writing a github wiki pages for a class project. It needs the following pages:
overview, architecture, setup instructions, feature descriptions

Here is our current README.md:
CareerConnect
A job search and application tracking platform for job seekers and recruiters.
SOEN 341 Software Process, Fall 2026 | Concordia University
From: Joelle, Lucas, Harsh, Maz
GitHub Repository: [https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform.git]
Table of Contents
- CareerConnect
  - Table of Contents
  - Project Description
  - Identified Problem
  - Proposed Solution
  - Team Members
  - Technologies
  - Proposed Features
    - Core Features
    - Generative AI Feature (required)
    - Additional Original Feature(s)
    - Sprint 1 Scope
  - Setup Instructions
    - Prerequisites
    - Installation
    - Running the Application
    - Running Tests
  - Repository Structure
  - Team Process
  - Project Management
  - Generative AI Usage
Project Description
CareerConnect is a web-based platform that helps job seekers manage their entire job search in one place. Users can create a profile, upload and manage resumes, search and filter job postings, submit applications, and track the progress of each application. Recruiters can post and manage job openings and review applicants.
The platform is developed over four sprints using Agile practices, GitHub-based collaboration, testing, and continuous integration.
Primary users: Job Seekers and Recruiters.
Identified Problem
Job seekers often apply to many positions across different websites, email threads, and company portals. Information ends up scattered, which resume version was sent, when the application was submitted, whether an interview was scheduled, and when the next deadline is, etc. This makes it easy to miss deadlines, lose track of application statuses, and send the wrong resume to the wrong employer.
Recruiters face a related problem: receiving applications in inconsistent formats and having no simple way to manage postings and applicants.
Proposed Solution
CareerConnect centralizes job-search activity into a single application:
- Job seekers keep their profile, resumes, saved jobs, and applications in one dashboard.
- Each application has a clear status (Applied, Interview, Offered, Rejected) so progress is always visible.
- Reminders and notifications warn users about upcoming deadlines.
- Recruiters get a dedicated way to publish job postings and receive applications.
- Generative AI features provide resume feedback and/or job-matching suggestions to help users improve their applications.
Team Members
NameStudent IDGitHub UsernameLucas40333425@LucgnlJoelle40325417@joellealhaddadMaz40328977@MazmouHarsh40341498@HarshPatel-2005
Technologies
AreaTechnologyFrontendHTML/CSS/JSBackendNode.js, Express.jsDatabaseMySQL (Running in Docker)Authenticationbcrypt (hashing), JWT AuthenticationGenerative AIContinuous IntegrationGitHub Actions, Jest, SupertestVersion ControlGit & GitHubProject ManagementGitHub Issues, GitHub Projects
Proposed Features
Core Features
- User registration, authentication, and profile management: create an account, log in, and edit a personal profile.
- Resume upload and management: upload, view, replace, and delete resumes.
- Job posting management (recruiters): create, edit, and remove job postings.
- Job search and filtering: search postings and filter by criteria such as title, location, and job type.
- Job application submission: apply to a posting with a chosen resume.
- Application status tracking: mark each application as Applied, Interview, Offered, or Rejected.
- Application history dashboard: view all past and current applications in one place.
- Notifications and reminders: alerts for application deadlines.
- Saved jobs and favourites: bookmark postings to review later.
Generative AI Feature (required)
- AI Resume Review: Use generative AI to provide feedback on uploaded resumes, suggesting improvements in formatting, content, and keyword optimization for better job matching.
Additional Original Feature(s)
- Following Companies: Allow job seekers to follow companies of interest. When a followed company posts a new job, the user receives a notification. This feature helps users stay updated on opportunities from their preferred employers.
Sprint 1 Scope
The two features implemented and demonstrated in Sprint 1 are:
1. Express Server, MySQL Database, and CI/CD Pipeline Architecture
2. Job Seeker and Recruiter Registration/Login
3. Resume upload
4. User Profile management
Setup Instructions
Prerequisites
- Git
- Node.js
- Docker Desktop (Required for MySQL database)
Installation
1. Clone the repository:
2. git clone https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform.gitcd CareerConnect---Job-Search-and-Application-Tracking-Platform
3. Install dependencies:
4. npm install
5. Set up environment variables:
6. cp .env.example .env
7. (Ensure DB_HOST=127.0.0.1 in your .env file)
Running the Application
To start both the MySQL database container and the backend Node server simultaneously:
npm run dev
The frontend will be accessible at http://localhost:3000.
Running Tests
To run the automated Jest test suite locally:
npm test
Repository Structure
CareerConnect/
├─── .github/workflows/   # CI/CD workflows
├─── AI-Log/              # AI usage logs for each team member
├─── docs/                # Project documentation (API, team process, etc.)
├─── db/                  # Database initialization scripts
├─── meeting-minutes/     # Minutes for every team meeting
├─── sprint-deliverables/ # Deliverables for each sprint  
├─── src/                 # Source code
├─── tests/               # Jest unit and integration tests
├─── .env.example         # Environment variable template
├─── .gitignore           # Git ignore file
├─── docker-compose.yml   # Docker Compose configuration for MySQL
├─── package.json         # Node.js project configuration
├─── package-lock.json    # Lock file for npm dependencies
├─── README.md            # Project overview and setup instructions
Team Process
Full details are in docs/team-process.md.
Summary: We utilize a feature-branch Git workflow (feature/<author>/<feature-name>). PRs require peer code review and passing GitHub Actions tests before merging into the development branch.
Project Management
- User stories and tasks: Tracked as GitHub Issues with labels.
- Sprint board: Managed via GitHub Projects (Kanban board).
- Meeting minutes: Stored in meeting-minutes/.
- Sprint plans: Stored in sprint-deliverables/.
Generative AI Usage
Our team uses Generative AI responsibly to support software engineering activities. All AI-generated content is reviewed, validated, and documented by the team.
- Each member keeps a log of their AI usage in AI_Log/<member-name>/.
- Each log entry records the task, purpose, prompt and response (or chat link), AI-suggested content, validation performed, our decision (accepted, modified, or rejected), a reflection, and the responsible person.
- AI-generated user stories and team-generated user stories are documented separately and are never mixed.


Some of the information is outdated and will need to be replaced.

## Response

Here are the four complete GitHub Wiki pages, structured cleanly in Markdown so you can copy-paste each directly into its corresponding wiki file (`Home.md` / `Overview.md`, `Architecture.md`, `Setup-Instructions.md`, and `Feature-Descriptions.md`).

Outdated Sprint 1 limitations and missing details (such as the Generative AI technology stack and completed sprint scopes) have been updated or marked with clear `[PLACEHOLDER]` tags where your team's final implementation details should be filled in.

---

## Page 1: Overview (`Home.md` or `Overview.md`)

```markdown
# CareerConnect — Project Overview

**CareerConnect** is a centralized web-based job search and application tracking platform designed for both **Job Seekers** and **Recruiters**. Developed as part of **SOEN 341 (Software Process)** at Concordia University (Fall 2026), the platform streamlines the recruitment lifecycle from job discovery and resume optimization to application tracking and candidate management.

* **Repository:** [CareerConnect on GitHub](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform)
* **Development Methodology:** Agile (4 Sprints) with GitHub Projects, Feature-Branch Workflow, and CI/CD

---

## Problem Statement

### For Job Seekers
Job seekers frequently apply to dozens of positions across disparate job boards, company portals, and email threads. Tracking which resume version was sent, submission dates, upcoming interview schedules, and application deadlines becomes error-prone—leading to missed deadlines, lost status updates, and poorly tailored applications.

### For Recruiters
Recruiters struggle with receiving applications in inconsistent formats across fragmented channels, lacking a unified workspace to publish postings, filter candidates, and update hiring stages efficiently.

---

## Proposed Solution

CareerConnect consolidates the entire job-search and hiring workflow into one cohesive application:
* **Unified Job Seeker Dashboard:** Manage user profiles, multiple resume versions, bookmarked jobs, followed companies, and active applications in one place.
* **Transparent Status Pipeline:** Track every application across distinct lifecycle stages (`Applied`, `Interview`, `Offered`, `Rejected`) with automated deadline reminders.
* **Dedicated Recruiter Portal:** Publish and manage job openings, review incoming candidate profiles/resumes, and update application statuses.
* **AI-Powered Resume Analysis:** Leverage Generative AI to parse resumes and provide actionable feedback on formatting, content, and keyword alignment.

---

## Development Team

| Name | Student ID | GitHub Handle |
| :--- | :--- | :--- |
| **Lucas** | 40333425 | [@Lucgnl](https://github.com/Lucgnl) |
| **Joelle** | 40325417 | [@joellealhaddad](https://github.com/joellealhaddad) |
| **Maz** | 40328977 | [@Mazmou](https://github.com/Mazmou) |
| **Harsh** | 40341498 | [@HarshPatel-2005](https://github.com/HarshPatel-2005) |

---

## Development Process & Quality Assurance

* **Git Workflow:** Feature-branch strategy (`feature/<author>/<feature-name>`) merging into `development` via Pull Requests. All PRs require peer code review and passing automated checks.
* **Project Management:** Tracked via GitHub Issues and a Kanban board on GitHub Projects, with sprint deliverables and meeting minutes archived in the repository.
* **Responsible AI Usage:** All AI-assisted development is documented in `AI-Log/<member-name>/`, recording prompts, validation steps, and final engineering decisions.

```

---

## Page 2: Architecture (`Architecture.md`)

```markdown
# System Architecture

CareerConnect follows a **client-server layered architecture** built around a RESTful Node.js/Express backend, a containerized MySQL relational database, a modular HTML/CSS/JavaScript frontend, and a local/API-driven Generative AI service for resume analysis.

---

## Technology Stack

| Layer | Technologies | Role |
| :--- | :--- | :--- |
| **Frontend** | HTML5, Modular CSS, Vanilla JavaScript | Responsive multi-role UI for Job Seekers and Recruiters; communicates with backend via REST (`fetch`). |
| **Backend** | Node.js, Express.js | REST API routing, business logic, role-based access control (RBAC), and file upload handling. |
| **Database** | MySQL (Dockerized) | Persistent relational storage for users, profiles, resumes, job postings, applications, and notifications. |
| **Authentication** | JWT (JSON Web Tokens), `bcrypt` | Stateless session authentication and salted password hashing. |
| **Generative AI** | `[e.g., Ollama (Qwen 2.5) / OpenAI API / Gemini API]` | Automated resume parsing, skill extraction, and ATS/keyword optimization feedback. |
| **Testing & CI/CD** | Jest, Supertest, ESLint, GitHub Actions | Automated unit/integration testing, static code linting, and PR merge gating. |

---

## High-Level System Flow

1. **Client Layer (`src/public` or frontend views):** Renders role-specific dashboards (Job Seeker vs. Recruiter). Stores the authenticated JWT locally and attaches it via the `Authorization: Bearer <token>` header on protected API requests.
2. **API & Middleware Layer (`src/`):**
   * **Auth Middleware:** Verifies JWT signatures and enforces role permissions (preventing job seekers from accessing recruiter-only endpoints and vice versa).
   * **Controllers & Services:** Handle input validation, file storage for uploaded resumes, database queries, and notification triggers.
3. **Persistence Layer (`db/`):** A Docker-managed MySQL instance initialized via SQL schemas in `db/`, enforcing foreign-key integrity across users, jobs, applications, and company-follow relationships.
4. **AI Processing Pipeline:** When a user requests an AI Resume Review, the backend extracts text from the stored resume file and sends a structured prompt to the configured Generative AI provider, returning categorized improvement suggestions.

---

## Repository Layout

```text
CareerConnect/
├── .github/workflows/     # GitHub Actions CI pipelines (Jest tests & linting)
├── AI-Log/                # Individual team member Generative AI usage logs
├── db/                    # MySQL schema initialization and seed scripts
├── docs/                  # API specifications and team process documentation
├── meeting-minutes/       # Chronological team meeting records
├── sprint-deliverables/   # Sprint planning, reviews, and retrospective artifacts
├── src/                   # Application source code (routes, controllers, middleware, UI)
├── tests/                 # Jest unit tests and Supertest API integration tests
├── .env.example           # Template for required environment variables
├── docker-compose.yml     # Container orchestration for the MySQL database
└── package.json           # Node.js dependencies and npm scripts

```

---

## Security & CI/CD Safeguards

* **Password Security:** Passwords are never stored in plaintext; all credentials are salted and hashed using `bcrypt` prior to database insertion.
* **Route Protection:** Protected endpoints validate JWT expiration and payload integrity before executing controller logic.
* **Continuous Integration:** Every push and Pull Request triggers a GitHub Actions workflow that spins up the test environment, runs ESLint static analysis, and executes the full Jest/Supertest suite.

```

---

## Page 3: Setup Instructions (`Setup-Instructions.md`)

```markdown
# Setup & Installation Guide

Follow these steps to run **CareerConnect** locally for development or testing.

---

## Prerequisites

Ensure the following tools are installed on your machine:
* **Git** (v2.30+)
* **Node.js** (v18+ LTS recommended) and **npm**
* **Docker & Docker Compose** (Docker Desktop on Windows/macOS, or Docker Engine + Compose plugin on Linux)
* *(Optional — if using local AI inference)* **Ollama** installed and running with your configured model pulled (e.g., `ollama pull qwen2.5:3b-instruct`).

---

## 1. Clone the Repository

```bash
git clone [https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform.git](https://github.com/HarshPatel-2005/CareerConnect---Job-Search-and-Application-Tracking-Platform.git)
cd CareerConnect---Job-Search-and-Application-Tracking-Platform

```

---

## 2. Install Dependencies

Install all backend, testing, and utility packages defined in `package.json`:

```bash
npm install

```

---

## 3. Configure Environment Variables

Copy the example environment template and configure your local settings:

```bash
cp .env.example .env

```

Open `.env` and verify the following variables match your local environment:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=careerconnect
JWT_SECRET=your_super_secret_jwt_key

# Generative AI Configuration (Update based on your provider)
AI_PROVIDER_URL=http://localhost:11434
AI_MODEL=qwen2.5:3b-instruct

```

> **Note:** Make sure `DB_HOST` is set to `127.0.0.1` rather than `localhost` to avoid IPv6 resolution issues with Dockerized MySQL on certain operating systems.

---

## 4. Running the Application

Start both the Dockerized MySQL database and the Node.js/Express server simultaneously:

```bash
npm run dev

```

* Once the containers and server initialize, open your browser and navigate to: **`http://localhost:3000`**
* To stop the application, press `Ctrl + C` in your terminal and run `docker compose down` if you wish to stop the database container.

---

## 5. Running the Automated Test Suite

CareerConnect uses **Jest** and **Supertest** for unit and API integration testing. To run all tests locally:

```bash
npm test

```

*(Optional)* If your `package.json` includes linting or coverage scripts, you can verify code quality before opening a Pull Request:

```bash
npm run lint

```

---

## Troubleshooting

* **Port `3306` already in use:** Stop any local MySQL service running outside Docker (`sudo service mysql stop` on Linux or via Services on Windows) before running `npm run dev`.
* **Database connection refused on first boot:** Docker may take a few seconds to initialize the MySQL container for the first time. Wait 5–10 seconds and restart `npm run dev` if the Node server connects before MySQL is ready.

```

---

## Page 4: Feature Descriptions (`Feature-Descriptions.md`)

```markdown
# Feature Descriptions

CareerConnect provides distinct workflows tailored to **Job Seekers** and **Recruiters**, supported by automated notifications and Generative AI resume analysis.

---

## 1. Authentication & Role-Based Profiles
* **Account Registration & Login:** Users register as either a **Job Seeker** or a **Recruiter**. Credentials are hashed with `bcrypt`, and sessions are authenticated via JSON Web Tokens (JWT).
* **Profile Management:**
  * *Job Seekers* can update their contact information, headline, bio, skills, education, and work experience.
  * *Recruiters* can manage their company profile, organization description, and contact details.

---

## 2. Resume Upload & Management *(Job Seeker)*
* **Multi-Resume Support:** Job seekers can upload, preview, replace, and delete resumes directly from their profile dashboard.
* **Application Pairing:** When applying to a job posting, users select which stored resume version to attach—ensuring an accurate historical record of which document was sent to each employer.

---

## 3. Job Posting Management *(Recruiter)*
* **Full CRUD Operations:** Recruiters can create new job listings (specifying title, company, location, job type, salary range, description, and application deadline), edit existing postings, or close/remove filled roles.
* **Applicant Review:** Recruiters can view all candidates who applied to a given posting, inspect their profiles and attached resumes, and update their hiring status.

---

## 4. Job Search, Filtering & Saved Jobs *(Job Seeker)*
* **Search & Filter:** Job seekers can query open positions by keywords (job title, skills) and filter results by location and employment type (e.g., Full-Time, Part-Time, Internship, Remote).
* **Saved Jobs / Bookmarks:** Users can bookmark postings of interest to build a shortlist and apply at a later time.

---

## 5. Application Submission & Status Tracking
* **One-Click Application:** Job seekers apply directly to listings using their profile and chosen resume.
* **Application History Dashboard:** Displays all submitted applications in a unified tracker with real-time status badges:
  * `Applied` — Application submitted and awaiting recruiter review.
  * `Interview` — Candidate selected for interview stages.
  * `Offered` — Job offer extended to the candidate.
  * `Rejected` — Position closed or candidate not selected.

---

## 6. Notifications & Deadline Reminders
* **Deadline Alerts:** Automated reminders notify job seekers when saved jobs or in-progress applications are approaching their submission deadlines.
* **Status Updates:** Users receive notifications when a recruiter updates the status of one of their submitted applications.

---

## 7. Generative AI Feature: AI Resume Review
* **Automated Resume Analysis:** Job seekers can run an AI-powered review on their uploaded resumes.
* **Actionable Feedback:** The Generative AI module parses the resume content and returns structured recommendations covering:
  * **Formatting & Clarity:** Readability, section organization, and bullet-point impact.
  * **Content & Skill Gaps:** Missing technical or soft skills relative to target roles.
  * **Keyword Optimization:** Suggestions to improve alignment with Applicant Tracking Systems (ATS) and job descriptions.

---

## 8. Additional Original Feature: Following Companies
* **Company Subscriptions:** Job seekers can follow specific companies/recruiters of interest directly from company profiles or job listings.
* **Instant Job Alerts:** Whenever a followed company publishes a new job opening, all followers automatically receive an in-app notification—allowing candidates to apply early to preferred employers.

```

---

### Quick Checklist Before Pasting into GitHub Wiki

1. **AI Stack in `Architecture.md` & `Setup-Instructions.md`:** Verify whether your final deployed/demo version uses **Ollama (`qwen2.5:3b-instruct`)** or an external API (e.g., OpenAI/Gemini), and adjust the `AI_PROVIDER_URL` / `AI_MODEL` lines in `Setup-Instructions.md` to match your actual `.env.example`.
2. **Wiki Sidebar Links:** GitHub Wiki auto-generates a sidebar from page titles (`Home`, `Architecture`, `Setup-Instructions`, `Feature-Descriptions`), so naming the pages with those exact titles will keep the navigation clean and consistent.