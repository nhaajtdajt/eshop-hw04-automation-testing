import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

if (!process.argv[2]) throw new Error('Usage: node scripts/export-evidence.mjs <matrix-run-folder> [export-folder]');
const run = resolve(process.argv[2]);
const output = resolve(process.argv[3] ?? 'reports');
const matrix = JSON.parse(await readFile(resolve(run, 'matrix.json'), 'utf8'));
if (matrix.summary.length !== 9) throw new Error('Expected a complete nine-run matrix');
await mkdir(resolve(output, 'bug-evidence'), { recursive: true });
const browser = await chromium.launch();
const checks = [];
const preferredAttachment = { C10: 'import-result', C11: 'import-result' };

try {
  const page = await browser.newPage({ viewport: { width: 1420, height: 1000 } });
  for (const row of matrix.summary) {
    const source = resolve(run, row.feature, row.browser);
    const target = resolve(output, row.feature, row.browser);
    await cp(resolve(source, 'html'), target, { recursive: true });
    if (row.feature === 'fr03') {
      const data = resolve(target, 'data');
      for (const file of (await readdir(data)).filter(name => name.endsWith('.md'))) {
        const path = resolve(data, file);
        const original = await readFile(path, 'utf8');
        const redacted = original.replace(/(Mã OTP của bạn là:\s*)\d{4,6}\b/gu, '$1[đã ẩn]');
        if (redacted !== original) await writeFile(path, redacted);
      }
    }
    const report = JSON.parse(await readFile(resolve(source, 'results.json'), 'utf8'));
    const specs = report.suites.flatMap(suite => suite.specs);
    const checked = specs.map(spec => {
      const result = spec.tests[0].results[0];
      return { id: spec.title.split(' ')[0], title: spec.title, status: result.status };
    });
    if (checked.length !== 12 || checked.some(item => !['passed', 'failed'].includes(item.status))) {
      throw new Error(`Unexpected test count or status for ${row.feature}/${row.browser}`);
    }
    for (const spec of specs.filter(spec => !spec.ok)) {
      const result = spec.tests[0].results[0];
      if (row.browser !== 'chromium') continue;
      const id = spec.title.split(' ')[0];
      const attachment = result.attachments.find(item => item.name === (preferredAttachment[id] ?? 'ui-failure'));
      if (!attachment?.body) throw new Error(`Missing screenshot for ${id}`);
      await writeFile(resolve(output, 'bug-evidence', `${id}.png`), Buffer.from(attachment.body, 'base64'));
    }
    const index = pathToFileURL(resolve(target, 'index.html')).href;
    await page.goto(index);
    await page.getByText(`Run by: 23120231 | ${row.started} | ${row.feature} | ${row.browser}`, { exact: true })
      .waitFor({ state: 'visible' });
    if (row.feature === 'fr03' && row.browser === 'chromium') {
      await page.screenshot({ path: resolve(output, 'bug-evidence', 'report-fr03-chromium.png') });
      for (const id of ['A06', 'A12']) {
        await page.goto(index);
        await page.getByText(new RegExp(`^${id} `)).first().click();
        await page.getByText(id === 'A06' ? /Received:\s*4/ : /Mật khẩu quá yếu!/i).first().waitFor();
        await page.screenshot({ path: resolve(output, 'bug-evidence', `${id}-assertion.png`) });
      }
    }
    checks.push({ ...row, cases: checked });
    console.log(`Verified ${row.feature}/${row.browser}: ${row.expected} passed, ${row.unexpected} failed`);
  }
  await writeFile(resolve(output, 'summary.json'), JSON.stringify({ ...matrix, summary: checks }, null, 2));
} finally {
  await browser.close();
}
