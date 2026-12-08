---
name: preflight
description: Run the same checks as CI (lint, tests, resume PDF check, build, browser sweep) locally before a push, and report what failed and why. Use before pushing or opening a pull request, or when asked whether a change is ready.
argument-hint: "[quick | routes=home,about]"
---

# Preflight

Run the quality gate from `.github/workflows/quality.yml` on this machine, so a push is green before CI sees it. Options: $ARGUMENTS

- No options: run everything.
- `quick`: skip the browser sweep (step 5). Say in the report that it was skipped. Do not use `quick` for a change to markup, CSS, routes, meta tags, fonts, the CSP or anything else the sweep checks.
- `routes=a,b`: sweep only those routes (names from `routes.mjs`).

## Steps

Run every step and collect the results; do not stop at the first failure. The only exception is step 5, which needs a successful build.

1. `npm run lint`: must exit 0 with zero errors **and zero warnings**. A warning counts as a failure here.
2. `npm test`
3. `node tools/resume/check.js`: also note the page count it reports (one is the target, two the ceiling).
4. `npm run build`
5. The browser sweep, only if step 4 passed. Use the installed Chrome so nothing is downloaded:
   - Git Bash: `PW_CHANNEL=chrome npm run qa` (with routes: `PW_CHANNEL=chrome npm run qa -- --routes=home,about`)
   - PowerShell: `$env:PW_CHANNEL = 'chrome'; npm run qa`

   The sweep takes several minutes, so give it a 10 minute timeout. It starts its own preview server on port 4173. If that port is already taken, say so and stop; do not kill a process you did not start.

## When the sweep fails

Read `tools/qa/output/report.json`. `pages` is a list with one entry per route, theme, viewport and language. For each entry that has a non-empty `failures` list, report:

- `route`, `theme`, `viewport`, `lang`
- each item in `failures`
- the first line of each item in `errors` (console and page errors) and in `cspViolations`
- for an axe failure, the rule `id`s in `axeBlocking`, and the path of its full report (`tools/qa/output/<axeReport>`)
- the screenshot path (`tools/qa/output/<screenshot>`)

Group identical failures across passes ("horizontal overflow on /about, mobile, both themes") rather than repeating them. Items in `notes` are not failures. Mention them only when they explain a failure (for example, the contribution calendar API being down).

## Report

Finish with a short table: each step, then pass, fail or skipped. Under it, list each failure with the file and line, or the page, where it comes from, and the most likely cause. Propose a fix for each one, but only change code if the person asked for fixes when they invoked this skill. Never disable a lint rule, skip a test or loosen a contract to make the gate pass; the fix goes in the code.

If everything passed, say so in one line.
