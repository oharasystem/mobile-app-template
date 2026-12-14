import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { initApp } from './init-app.mjs';

const tempDirs = [];

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('init-app script', () => {
  it('replaces all template identifiers cleanly in a fixture tree', () => {
    const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'init-app-test-'));
    tempDirs.push(tempRoot);

    fs.mkdirSync(path.join(tempRoot, 'apps', 'web'), { recursive: true });
    fs.mkdirSync(path.join(tempRoot, 'packages', 'shared'), { recursive: true });

    fs.writeFileSync(
      path.join(tempRoot, 'package.json'),
      JSON.stringify({ name: 'template-app', scripts: { web: 'pnpm --filter @template/web dev' } }),
    );
    fs.writeFileSync(
      path.join(tempRoot, 'apps', 'web', 'wrangler.toml'),
      'name = "template-app-web"\n',
    );
    fs.writeFileSync(
      path.join(tempRoot, 'packages', 'shared', 'config.ts'),
      [
        "export const domain = 'example.solooo.dev';",
        "export const api = 'api.example.solooo.dev';",
        "export const email = 'support@example.solooo.dev';",
        "export const bundleId = 'dev.solooo.example.templateapp';",
        "export const scheme = 'templateapp';",
        "export const nameJa = 'テンプレートアプリ';",
        "export const nameEn = 'Template App';",
      ].join('\n'),
    );

    const { changedFiles } = initApp({
      rootDir: tempRoot,
      scope: 'habit',
      slug: 'habit-log',
      scheme: 'habitlog',
      nameJa: '習慣ログ',
      nameEn: 'Habit Log',
      bundleId: 'dev.solooo.habitlog',
      domain: 'habit.solooo.dev',
      apiDomain: 'api.habit.solooo.dev',
      email: 'hello@habit.solooo.dev',
    });

    expect(changedFiles).toHaveLength(3);

    const rootPkg = fs.readFileSync(path.join(tempRoot, 'package.json'), 'utf8');
    expect(rootPkg).toContain('"habit-log"');
    expect(rootPkg).toContain('@habit/web');
    expect(rootPkg).not.toContain('@template/');

    const wrangler = fs.readFileSync(path.join(tempRoot, 'apps', 'web', 'wrangler.toml'), 'utf8');
    expect(wrangler).toContain('habit-log-web');

    const configTs = fs.readFileSync(
      path.join(tempRoot, 'packages', 'shared', 'config.ts'),
      'utf8',
    );
    expect(configTs).toContain('habit.solooo.dev');
    expect(configTs).toContain('api.habit.solooo.dev');
    expect(configTs).toContain('hello@habit.solooo.dev');
    expect(configTs).toContain('dev.solooo.habitlog');
    expect(configTs).toContain("'habitlog'");
    expect(configTs).toContain('習慣ログ');
    expect(configTs).toContain('Habit Log');
    expect(configTs).not.toContain('example.solooo.dev');
    expect(configTs).not.toContain('templateapp');
  });
});
