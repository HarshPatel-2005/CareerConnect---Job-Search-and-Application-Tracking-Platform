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
  // Frontend JS
  {
    files: ["src/public/js/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        module: "readonly",
        CareerConnect: "readonly",
        calculateApplicationAnalytics: "readonly",
      },
    },
  },
  // Backend API, config, DB scripts, and Playwright config
  {
    files: ["src/api/**/*.js", "src/config/**/*.js", "db/**/*.js", "playwright.config.js"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.commonjs,
      },
    },
  },
  // Test suites
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.commonjs,
        ...globals.jest,
      },
    },
  },
  // Browser / Playwright specs (DOM globals inside page.evaluate callbacks)
  {
    files: ["tests/browser/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.commonjs,
      },
    },
  },
]);