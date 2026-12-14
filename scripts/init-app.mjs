import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { pathToFileURL } from 'node:url';

const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.turbo',
  '.astro',
  '.expo',
  '.wrangler',
  'dist',
  'build',
  'coverage',
  'playwright-report',
  'test-results',
]);

const SKIP_FILES = new Set(['pnpm-lock.yaml', 'init-app.mjs', 'init-app.test.mjs']);

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.mjs',
  '.cjs',
  '.astro',
  '.json',
  '.jsonc',
  '.toml',
  '.yml',
  '.yaml',
  '.md',
  '.css',
  '.txt',
  '.svg',
  '.sql',
  '.example',
]);

const EXACT_TEXT_FILES = new Set([
  'apple-app-site-association',
  '.env.example',
  '.dev.vars.example',
]);

/**
 * Validate customization options for a new app generated from this template.
 */
export function validateOptions(opts) {
  if (!/^[a-z][a-z0-9-]*$/.test(opts.scope)) {
    throw new Error(`Invalid scope "${opts.scope}". Use lowercase letters, numbers, and hyphens.`);
  }
  if (!/^[a-z][a-z0-9-]*$/.test(opts.slug)) {
    throw new Error(`Invalid slug "${opts.slug}". Use lowercase letters, numbers, and hyphens.`);
  }
  if (!/^[a-z][a-z0-9]*$/.test(opts.scheme)) {
    throw new Error(`Invalid scheme "${opts.scheme}". Use lowercase alphanumeric characters.`);
  }
  if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(opts.bundleId)) {
    throw new Error(
      `Invalid bundleId "${opts.bundleId}". Expected reverse-DNS format like dev.example.myapp.`,
    );
  }
  if (!opts.domain || !opts.apiDomain || !opts.email.includes('@')) {
    throw new Error('domain, apiDomain, and a valid support email are required.');
  }
}

function isTextFile(filePath) {
  const base = path.basename(filePath);
  if (EXACT_TEXT_FILES.has(base)) {
    return true;
  }
  return TEXT_EXTENSIONS.has(path.extname(base).toLowerCase());
}

function walkFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) {
        walkFiles(path.join(dir, entry.name), result);
      }
      continue;
    }
    if (entry.isFile() && !SKIP_FILES.has(entry.name)) {
      const fullPath = path.join(dir, entry.name);
      if (isTextFile(fullPath)) {
        result.push(fullPath);
      }
    }
  }
  return result;
}

/**
 * Replace template placeholders across the repository.
 */
export function initApp(options) {
  validateOptions(options);

  const rootDir = path.resolve(options.rootDir ?? process.cwd());
  const dryRun = Boolean(options.dryRun);

  const replacements = [
    ['dev.solooo.example.templateapp', options.bundleId],
    ['api.example.solooo.dev', options.apiDomain],
    ['support@example.solooo.dev', options.email],
    ['example.solooo.dev', options.domain],
    ['@template/', `@${options.scope}/`],
    ['template-app-web', `${options.slug}-web`],
    ['template-app-api', `${options.slug}-api`],
    ['template-app-db', `${options.slug}-db`],
    ['template-app', options.slug],
    ['templateapp', options.scheme],
    ['テンプレートアプリ', options.nameJa],
    ['Template App', options.nameEn],
  ];

  const changedFiles = [];
  for (const filePath of walkFiles(rootDir)) {
    const original = fs.readFileSync(filePath, 'utf8');
    let updated = original;
    for (const [from, to] of replacements) {
      if (updated.includes(from)) {
        updated = updated.split(from).join(to);
      }
    }
    if (updated !== original) {
      changedFiles.push(path.relative(rootDir, filePath));
      if (!dryRun) {
        fs.writeFileSync(filePath, updated, 'utf8');
      }
    }
  }

  return { changedFiles, dryRun };
}

function parseCliArgs(argv) {
  const args = { dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--dry-run') {
      args.dryRun = true;
      continue;
    }
    if (token.startsWith('--') && i + 1 < argv.length) {
      const key = token.slice(2);
      const val = argv[++i];
      switch (key) {
        case 'scope':
          args.scope = val;
          break;
        case 'slug':
          args.slug = val;
          break;
        case 'scheme':
          args.scheme = val;
          break;
        case 'name-ja':
          args.nameJa = val;
          break;
        case 'name-en':
          args.nameEn = val;
          break;
        case 'bundle-id':
          args.bundleId = val;
          break;
        case 'domain':
          args.domain = val;
          break;
        case 'api-domain':
          args.apiDomain = val;
          break;
        case 'email':
          args.email = val;
          break;
        case 'root':
          args.rootDir = val;
          break;
        default:
          break;
      }
    }
  }
  return args;
}

async function promptMissingOptions(partial) {
  const hasAllRequired =
    partial.scope &&
    partial.slug &&
    partial.scheme &&
    partial.nameJa &&
    partial.nameEn &&
    partial.bundleId &&
    partial.domain &&
    partial.apiDomain &&
    partial.email;

  if (hasAllRequired) {
    return partial;
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const ask = async (label, fallback) => {
    const answer = (await rl.question(`${label} [${fallback}]: `)).trim();
    return answer || fallback;
  };

  try {
    const slug = partial.slug ?? (await ask('App slug (kebab-case)', 'my-app'));
    const scope = partial.scope ?? (await ask('Workspace scope (@<scope>/*)', slug));
    const scheme =
      partial.scheme ?? (await ask('URL scheme (lowercase alnum)', slug.replace(/-/g, '')));
    const nameJa = partial.nameJa ?? (await ask('App name (Japanese)', 'マイアプリ'));
    const nameEn = partial.nameEn ?? (await ask('App name (English)', 'My App'));
    const bundleId =
      partial.bundleId ?? (await ask('iOS Bundle ID / Android Package', `dev.solooo.${scheme}`));
    const domain = partial.domain ?? (await ask('Web domain', `${slug}.solooo.dev`));
    const apiDomain = partial.apiDomain ?? (await ask('API domain', `api.${domain}`));
    const email = partial.email ?? (await ask('Support email', `support@${domain}`));

    return {
      ...partial,
      scope,
      slug,
      scheme,
      nameJa,
      nameEn,
      bundleId,
      domain,
      apiDomain,
      email,
    };
  } finally {
    rl.close();
  }
}

async function main() {
  const parsed = parseCliArgs(process.argv.slice(2));
  const options = await promptMissingOptions(parsed);
  const result = initApp(options);

  const verb = result.dryRun ? 'Would update' : 'Updated';
  console.log(`${verb} ${result.changedFiles.length} file(s):`);
  for (const file of result.changedFiles) {
    console.log(`  - ${file}`);
  }
  if (!result.dryRun) {
    console.log('\nNext: run "pnpm install" to update workspace lockfile.');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
