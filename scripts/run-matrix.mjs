import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createConnection } from 'node:net';
import { resolve } from 'node:path';

const featureNames = ['fr03', 'fr10', 'fr16'];
const browserNames = ['chromium', 'firefox', 'webkit'];
const [featureFilter, browserFilter] = process.argv.slice(2);
const features = featureFilter ? [featureFilter] : featureNames;
const browsers = browserFilter ? [browserFilter] : browserNames;
if (features.some(name => !featureNames.includes(name)) || browsers.some(name => !browserNames.includes(name))) {
  throw new Error('Usage: npm run test:matrix -- [fr03|fr10|fr16] [chromium|firefox|webkit]');
}
const matrixStarted = new Date().toISOString();
const reports = resolve(process.env.HW04_REPORTS || '.runtime/runs', matrixStarted.replace(/[:.]/g, '-'));
const sut = resolve('.runtime/sut');
const playwright = resolve('node_modules/@playwright/test/cli.js');
const services = [];
const summary = [];

async function portInUse(port, host) {
  return new Promise((done, reject) => {
    const socket = createConnection({ port, host });
    socket.once('connect', () => { socket.destroy(); done(true); });
    socket.once('error', error => {
      if (['ECONNREFUSED', 'EHOSTUNREACH', 'EADDRNOTAVAIL'].includes(error.code)) done(false);
      else reject(error);
    });
  });
}

function serve(args, cwd) {
  const service = spawn(process.execPath, args, { cwd, stdio: 'inherit', windowsHide: true });
  const state = { service, failure: null };
  service.on('error', error => { state.failure = error; });
  service.on('exit', (code, signal) => { state.failure = new Error(`SUT service stopped (${code ?? signal})`); });
  services.push(state);
}

async function waitFor(url, hasSeed = false) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    for (const state of services) if (state.failure) throw state.failure;
    const response = await fetch(url, { signal: AbortSignal.timeout(700) }).catch(() => null);
    if (response?.ok && (!hasSeed || (await response.json()).length > 0)) return;
    await new Promise(done => setTimeout(done, 200));
  }
  throw new Error(`SUT did not start at ${url}`);
}

function runTests(feature, browser, started) {
  const env = { ...process.env, HW04_FEATURE: feature, HW04_BROWSER: browser,
    HW04_STARTED: started, HW04_REPORTS: reports };
  return new Promise((done, reject) => {
    const test = spawn(process.execPath, [playwright, 'test', `tests/${feature}/`, `--project=${browser}`],
      { env, stdio: 'inherit', windowsHide: true });
    test.once('error', reject);
    test.once('exit', (code, signal) => signal ? reject(new Error(`Playwright stopped (${signal})`)) : done(code));
  });
}

try {
  for (const port of [3000, 5173, 5174]) {
    if (await portInUse(port, '127.0.0.1') || await portInUse(port, '::1')) {
      throw new Error(`Port ${port} is already in use. The matrix needs its isolated SUT.`);
    }
  }
  await mkdir(reports, { recursive: true });
  serve([resolve('scripts/local-api.cjs')], process.cwd());
  for (const [component, port] of [['frontend-web', 5173], ['frontend-admin', 5174]]) {
    const cwd = resolve(sut, component);
    serve([resolve(cwd, 'node_modules/vite/bin/vite.js'), '--host', 'localhost', '--port', String(port), '--strictPort'], cwd);
  }
  await Promise.all([waitFor('http://localhost:3000/api/products', true),
    waitFor('http://localhost:5173'), waitFor('http://localhost:5174')]);
  for (const feature of features) {
    const runs = await Promise.allSettled(browsers.map(async browser => {
      const started = new Date().toISOString();
      const code = await runTests(feature, browser, started);
      const report = JSON.parse(await readFile(resolve(reports, feature, browser, 'results.json'), 'utf8'));
      if (code > 1 || report.errors.length) throw new Error(`Runner error: ${feature}/${browser}`);
      return { feature, browser, started, ...report.stats };
    }));
    for (const run of runs) {
      if (run.status === 'rejected') throw run.reason;
      summary.push(run.value);
    }
  }
  await writeFile(resolve(reports, 'matrix.json'), JSON.stringify({ student: '23120231', started: matrixStarted, summary }, null, 2));
  console.table(summary);
  console.log(`Evidence: ${reports}`);
  process.exitCode = summary.some(row => row.unexpected || row.skipped || row.flaky) ? 1 : 0;
} finally {
  for (const { service } of services) service.kill();
}
