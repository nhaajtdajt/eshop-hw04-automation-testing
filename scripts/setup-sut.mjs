import { mkdirSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const commit = '85af3ba875c88283615e22cb108f13e2fccaf0e9';
const upstream = 'https://github.com/ttbhanh/eshop-sut.git';
const target = resolve('.runtime/sut');
const archive = resolve('.runtime/sut.tar');
const source = resolve(process.argv[2] || '.runtime/upstream');
const components = ['backend', 'frontend-web', 'frontend-admin'];

function run(command, args, cwd = process.cwd()) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} exited with ${result.status}`);
}

if (existsSync(target) && readdirSync(target).length) {
  throw new Error('An isolated SUT already exists at .runtime/sut. Use a fresh checkout for setup.');
}
mkdirSync(target, { recursive: true });
if (!existsSync(source)) run('git', ['clone', upstream, source]);
run('git', ['-C', source, 'archive', '--format=tar', '-o', archive, commit, ...components]);
run('tar', ['-xf', archive, '-C', target]);
for (const component of components) {
  const cwd = resolve(target, component);
  if (process.platform === 'win32') {
    run('cmd.exe', ['/d', '/c', 'npm', 'ci', '--no-audit', '--no-fund'], cwd);
  } else {
    run('npm', ['ci', '--no-audit', '--no-fund'], cwd);
  }
}
