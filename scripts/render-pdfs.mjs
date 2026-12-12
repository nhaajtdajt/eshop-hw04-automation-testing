import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { marked } from 'marked';

const files = process.argv.slice(2);
if (!files.length) throw new Error('Usage: node scripts/render-pdfs.mjs <Markdown file> [...]');
await mkdir('.runtime/pdf', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const filename of files) {
    const path = resolve(filename);
    const markdown = await readFile(path, 'utf8');
    const markup = await marked.parse(markdown);
    const html = `<!doctype html><html lang="vi"><meta charset="utf-8">
      <title>${basename(path, '.md')}</title><base href="${pathToFileURL(dirname(path) + '/').href}">
      <style>
        @page { size: A4; margin: 17mm 17mm 19mm; }
        body { font: 11pt/1.55 Arial, sans-serif; color: #202733; }
        h1 { font-size: 23pt; margin: 0 0 12pt; color: #15304e; }
        h2 { font-size: 15pt; margin: 18pt 0 7pt; color: #15304e; }
        h3 { font-size: 12pt; } h1, h2, h3 { break-after: avoid; }
        p { margin: 0 0 9pt; } p, li { orphans: 2; widows: 2; }
        a { color: #195996; } code { font-size: .88em; overflow-wrap: anywhere; }
        table { border-collapse: collapse; width: 100%; margin: 9pt 0 12pt; font-size: 9.2pt; }
        th, td { border: 1px solid #bdc9d8; padding: 5pt; text-align: left; vertical-align: top; }
        th { background: #eaf1f8; } tr { break-inside: avoid; }
        img { max-width: 100%; max-height: 150mm; object-fit: contain; }
        blockquote { border-left: 3px solid #5480ae; margin-left: 0; padding-left: 11pt; }
      </style><main>${markup}</main></html>`;
    const temp = resolve('.runtime/pdf', basename(path, '.md') + '.html');
    await writeFile(temp, html);
    await page.goto(pathToFileURL(temp).href);
    await page.evaluate(() => document.fonts.ready);
    const output = path.slice(0, -3) + '.pdf';
    await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true });
    console.log(output);
  }
} finally {
  await browser.close();
}
