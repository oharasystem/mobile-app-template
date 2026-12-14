import { execFileSync } from 'node:child_process';
import path from 'node:path';

const isRemote = process.argv.includes('--remote');
const wranglerConfig = path.resolve(import.meta.dirname, '../../apps/api/wrangler.toml');

const sql = [
  "INSERT OR IGNORE INTO items (id, title, done, created_at) VALUES ('seed-1', 'Check Privacy Policy & Support URLs', 0, '2026-12-14T00:00:00.000Z');",
  "INSERT OR IGNORE INTO items (id, title, done, created_at) VALUES ('seed-2', 'Run pnpm init:app for your new app', 0, '2026-12-14T00:01:00.000Z');",
].join(' ');

execFileSync(
  'npx',
  [
    'wrangler',
    'd1',
    'execute',
    'template-app-db',
    isRemote ? '--remote' : '--local',
    '--config',
    wranglerConfig,
    '--command',
    sql,
  ],
  { stdio: 'inherit' },
);
