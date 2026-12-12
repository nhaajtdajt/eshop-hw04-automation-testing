import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';

const feature = process.env.HW04_FEATURE || 'all';
const browser = process.env.HW04_BROWSER || 'all';
const started = process.env.HW04_STARTED || new Date().toISOString();
const reports = resolve(process.env.HW04_REPORTS || '.runtime/single');
const folder = resolve(reports, feature, browser);
const metadata = { student: '23120231', started, feature, browser };

export default defineConfig({
  testDir: './tests',
  timeout: 20_000,
  expect: { timeout: 2200 },
  workers: 1,
  retries: 0,
  outputDir: resolve('.runtime/test-results', feature, browser),
  metadata,
  use: { viewport: { width: 1280, height: 850 } },
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({
    name: browserName,
    use: { browserName },
  })),
  reporter: [
    ['line'],
    ['html', { outputFolder: resolve(folder, 'html'), open: 'never',
      title: `Run by: 23120231 | ${started} | ${feature} | ${browser}` }],
    ['json', { outputFile: resolve(folder, 'results.json') }],
  ],
});
