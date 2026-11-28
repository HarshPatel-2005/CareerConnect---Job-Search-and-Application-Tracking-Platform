# AI LOG 2 (SPRINT 4)

Task: Create static analysis workflow for the project.
Purpose of the AI: Config generation, and guidance.
AI-suggested content: The AI generated a ESLint configuration file and helped modify the current GitHub Actions workflow to include static analysis steps.
Validation: Read through the generated ESLint configuration and workflow file, ensuring that the rules and steps align with the project's layout and coding standards. Adjusted the workflow to run ESLint on all JavaScript files in the project.
Reflection: The AI was helpful in generating a starting point for the ESLint configuration and workflow. However, I had to make several adjustments to ensure that it worked properly with the existing project structure.

## Prompt

In a class project i've been tasked with doing doing some static analysis on out code base. We are using a basic express server. With plain html/css/js for the frontend.

I was thinking of using something like ESLint or SonarQube or whatever... (recommendations are welcome)

How should I branch off of the dev branch to make a suitable branch for this, is it a feature or something else

## Response

### Branch Naming: Not a `feat`

Static analysis tooling is **not a user-facing feature**, so `feat/...` is the wrong prefix. Instead, use **`chore/`** (or **`ci/`** if your main deliverable is a GitHub Actions / CI pipeline check).

* **`chore/static-analysis`** — Best default for adding linter/analyzer configs, `package.json` lint scripts, and code cleanup.
* **`ci/static-analysis`** — Good fit if your goal is wiring automated checks into CI/CD.

To branch cleanly off `dev`:

```bash
git checkout dev
git pull origin dev
git checkout -b chore/static-analysis

```

---

### Tool Recommendations for Express + Plain HTML/CSS/JS

For a lightweight Express backend with vanilla frontend files, skip heavy server setups unless your course explicitly requires a SonarQube dashboard. Keep it fast, local, and easy for teammates to run.

| Tool | Best For | Why It Fits This Stack | Tradeoffs |
| --- | --- | --- | --- |
| **ESLint** (v9/v10 flat config) | Catching JS bugs, unused vars, and bad patterns | Works for both Node/Express and browser JS using `eslint.config.js` (with `globals` separated for Node vs. browser). | Doesn't inspect HTML/CSS by itself; focus on bug/correctness rules rather than bikeshedding style. |
| **Biome** or **Oxlint** | Fast JS linting (and formatting for Biome) | Zero-config speed and minimal setup overhead compared to multi-plugin chains. | Fewer niche plugins than ESLint if you need specialized rules. |
| **Stylelint** / **HTMLHint** | Plain CSS / HTML checks | Handy if your rubric explicitly grades frontend markup/styles alongside JS. | Extra config files for a small class project—only add if useful. |
| **SonarQube** / **SonarCloud** | Code smells, duplication, and maintainability reports | Produces clear quality metrics and reports that look great in a class demo or write-up. | Heavier setup (Docker/server or external account) than a local linter. |

#### Practical Setup Tip

1. **Separate Node and browser globals** in ESLint's flat config (`eslint.config.js`) so Express files get Node globals and frontend scripts get browser globals.
2. **Don't block teammates with strict style rules** mid-project—enable core bug/correctness rules first, and fix existing warnings in a clean commit before opening your PR into `dev`.

## Prompt

Ok yeah lets do eslint, how do I set that up now!

## Response

Here is a clean setup for ESLint on an Express + plain HTML/CSS/JS project using flat config (`eslint.config.js`), separating Node/Express files from vanilla browser scripts.

### 1. Create Your Branch Off `dev`

```bash
git checkout dev
git pull origin dev
git checkout -b chore/static-analysis

```

### 2. Install ESLint and `globals`

Install ESLint, `@eslint/js`, and `globals` as dev dependencies from the project root (where `package.json` lives):

```bash
npm install --save-dev eslint @eslint/js globals

```

*Verification:* Run `npx eslint --version` and confirm a version number prints without errors.

### 3. Create `eslint.config.js`

Create an `eslint.config.js` file in the project root. Adjust the folder globs (`public/**` or `client/**` for frontend JS; root/server files for Express) to match your repo layout:

```js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["node_modules/**", "dist/**", "build/**"]),
  {
    extends: [js.configs.recommended],
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-console": "off",
    },
  },
  // Frontend vanilla JS (adjust path to match your public/client folder)
  {
    files: ["public/**/*.js", "client/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
  // Backend Node / Express JS
  {
    files: ["server/**/*.js", "routes/**/*.js", "app.js", "index.js"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
]);

```

*Note on module syntax:* If your `package.json` does **not** have `"type": "module"`, either add `"type": "module"` to `package.json` or name the config file `eslint.config.mjs`.

*Verification:* Save `eslint.config.js` and ensure it has no syntax errors.

### 4. Add Lint Scripts to `package.json`

Add a `lint` script (and an optional `lint:fix` helper for safe auto-fixes) under `"scripts"` in `package.json`:

```json
"scripts": {
  "lint": "eslint .",
  "lint:fix": "eslint . --fix"
}

```

### 5. Run Your First Check and Commit

```bash
npm run lint

```

*Verification:* `npm run lint` scans your JavaScript files and exits with code `0` (no errors) or lists rule violations with file paths and line numbers.

If the codebase already has lots of warnings or errors, fix the obvious bugs first—or temporarily set noisy rules to `"warn"` so your PR into `dev` doesn't turn into a massive rewrite of everyone else's files. Then commit your setup:

```bash
git add package.json package-lock.json eslint.config.js
git commit -m "chore: configure ESLint flat config for Express and frontend JS"

```

---

### If You Run Into Issues

* **Globals errors (`'window' is not defined` or `'require' is not defined`):** Check that your `files` globs in `eslint.config.js` actually match where your frontend and backend `.js` files live.
* **Module syntax error on `eslint.config.js`:** Rename the file to `eslint.config.mjs` or set `"type": "module"` in `package.json`.
* **Want automated PR checks:** Add a GitHub Actions workflow running `npm ci` and `npm run lint` on pull requests to `dev`.

## Prompt

ok one thing though, they want us to generate a report of some sort(?)

## Response

You don't need to ditch ESLint for SonarQube just to get a report—ESLint has built-in output formatters (`html`, `json`, `junit`, etc.) that export clean, standalone report files you can attach to your assignment submission or upload in CI.

### 1. Generate a Standalone HTML Report (Best for Class Submissions)

ESLint includes a built-in `html` formatter that produces a self-contained `.html` file showing total errors, total warnings, and an expandable per-file breakdown with line numbers and rule IDs.

Add a report script to your `package.json`:

```json
"scripts": {
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "lint:report": "eslint . -f html -o eslint-report.html"
}

```

Run it:

```bash
npm run lint:report

```

*Note on exit codes:* If ESLint finds any errors, the command will still write `eslint-report.html` completely, even though it exits with code `1`. If you want the script to exit with `0` anyway (useful in CI artifacts), append `|| true`:

```json
"lint:report": "eslint . -f html -o eslint-report.html || true"

```

*Verification:* Open `eslint-report.html` in your browser—you should see a summary banner with error/warning counts and a list of scanned files. (Add `eslint-report.html` to `.gitignore` if you only want it generated on demand rather than committed every time.)

---

### 2. Other Built-In Report Formats

If your rubric asks for a machine-readable report or CI test summary instead of a visual webpage, swap `-f html` for one of these built-in flags:

| Flag | Output File | Best When |
| --- | --- | --- |
| `-f html -o eslint-report.html` | Visual webpage | Submitting a deliverable file or taking screenshots for a report/demo. |
| `-f json -o eslint-report.json` | Structured JSON | Parsing metrics in a script or archiving raw rule data. |
| `-f junit -o eslint-junit.xml` | JUnit XML | Displaying lint results in GitHub Actions / GitLab CI test tabs. |

---

### 3. If the Rubric Specifically Wants Code Metrics (Complexity / Duplication)

ESLint focuses on **bugs, style, and anti-patterns**, not metrics like cyclomatic complexity, code duplication percentage, or technical debt hours. If your assignment prompt mentions those terms:

* **Add complexity rules right inside ESLint:** Turn on built-in rules like `"complexity": ["warn", 10]` and `"max-lines-per-function": ["warn", 50]` in `eslint.config.js` so they show up directly in `eslint-report.html`.
* **Or pair ESLint with SonarCloud (free for public repos):** Keep ESLint for fast local checks, and connect your GitHub repo to SonarCloud to get a full maintainability/duplication dashboard with zero local Docker setup.

Do you know if your rubric specifies a particular format (like an HTML/PDF artifact, CI check, or complexity metrics)?