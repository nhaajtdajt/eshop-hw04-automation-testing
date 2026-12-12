---
name: web-ui-automation
description: Convert functional web requirements and existing test cases into data-driven Playwright suites. Use when a feature needs cross-browser execution, evidence review, and reproducible functional bug reports.
---

# Web UI automation

1. Pin the SUT version and read the functional requirement before selecting oracles. Reuse test case IDs where possible, and map each new ID to the requirement, initial state, input, action and expected UI outcome. Store case-specific values in external JSON or CSV.
2. Use a disposable test database and synthetic accounts. Create only the state required by the case. Execute the feature action through the normal UI, and restrict locators to the relevant form, table, or uniquely identified row. When labels lack HTML associations, scope the fallback to the smallest suitable component.
3. Distinguish the setup signal from the behavior under test. Wait for the relevant network response or rendered state. Assert the UI outcome and, for writes, check the persisted state in a fresh view. Use several assertion patterns suited to the feature, such as visibility, exact text or attribute, count, URL, focus, or contents of a downloaded file.
4. Run the same cases in Chromium, Firefox and WebKit. For each feature/browser pair, save the native Playwright HTML report with an attributable title and ISO timestamp. Assert the number of executed cases against the input inventory. Keep the first run available for diagnosis and rerun after correcting script defects.
5. Compare failures against the requirement and confirm which expected behavior actually failed. Group related cases under one defect only when they represent the same behavior. Capture real screenshots for confirmed defects and redact fixture secrets in the public export. Record the original script gap, the correction, and the before/after result.

## Reuse on EShop FR-16

Use `test-data/fr16.json` as the input and `tests/fr16/` for the UI flow. `npm run test:matrix -- fr16` starts the isolated SUT and produces three native HTML reports. C11 pairs a valid CSV row with a row missing a name, asserts the inserted count, then reloads and checks that the valid row is absent. The three browser reports show the initial preview, observed status text, and failed persistence assertion. Keep the reported failure until application behavior meets FR-16.
