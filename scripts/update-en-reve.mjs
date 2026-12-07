#!/usr/bin/env node
/**
 * Builds and packs the five @en-reve/* packages into vendor/en-reve/*.tgz.
 *
 * Usage:
 *   node scripts/update-en-reve.mjs                  # clones latest Westbrook/en-reve
 *   node scripts/update-en-reve.mjs --from /path/to/en-reve
 *   node scripts/update-en-reve.mjs --ref main
 */
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const vendorDir = join(repoRoot, 'vendor', 'en-reve');

const PACKAGES = [
  { dir: 'tokens', name: '@en-reve/tokens', tarball: 'en-reve-tokens.tgz' },
  { dir: 'styles', name: '@en-reve/styles', tarball: 'en-reve-styles.tgz' },
  { dir: 'primitives', name: '@en-reve/primitives', tarball: 'en-reve-primitives.tgz' },
  { dir: 'elements', name: '@en-reve/elements', tarball: 'en-reve-elements.tgz' },
  { dir: 'ssr', name: '@en-reve/ssr', tarball: 'en-reve-ssr.tgz' },
];

function parseArgs(argv) {
  const args = { from: process.env.EN_REVE_DIR || '', ref: 'main', skipBuild: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--from' && argv[i + 1]) {
      args.from = resolve(argv[++i]);
    } else if (arg === '--ref' && argv[i + 1]) {
      args.ref = argv[++i];
    } else if (arg === '--skip-build') {
      args.skipBuild = true;
    }
  }
  return args;
}

function run(cmd, args, cwd) {
  execFileSync(cmd, args, { cwd, stdio: 'inherit' });
}

function runCapture(cmd, args, cwd) {
  return execFileSync(cmd, args, { cwd, encoding: 'utf8' }).trim();
}

const args = parseArgs(process.argv.slice(2));
let sourceDir = args.from;
let tempCloneDir = '';

try {
  if (!sourceDir) {
    tempCloneDir = mkdtempSync(join(tmpdir(), 'en-reve-update-'));
    console.log(`Cloning Westbrook/en-reve (${args.ref}) into ${tempCloneDir}...`);
    run(
      'git',
      ['clone', '--depth', '1', '--branch', args.ref, 'https://github.com/Westbrook/en-reve.git', tempCloneDir],
      repoRoot,
    );
    sourceDir = tempCloneDir;
  }

  if (!existsSync(join(sourceDir, 'packages', 'tokens'))) {
    throw new Error(`Invalid en-reve checkout at ${sourceDir}`);
  }

  if (!args.skipBuild) {
    if (!existsSync(join(sourceDir, 'node_modules'))) {
      run('npm', ['ci', '--engine-strict=false', '--no-audit', '--no-fund'], sourceDir);
    }
    for (const pkg of PACKAGES) {
      run('npm', ['run', 'build', '-w', pkg.name], sourceDir);
    }
  }

  mkdirSync(vendorDir, { recursive: true });
  const packTmp = mkdtempSync(join(tmpdir(), 'en-reve-pack-'));

  const manifest = {
    source: args.from ? 'local' : 'https://github.com/Westbrook/en-reve.git',
    ref: args.ref,
    commit: runCapture('git', ['rev-parse', 'HEAD'], sourceDir),
    updatedAt: new Date().toISOString(),
    packages: {},
  };

  try {
    for (const pkg of PACKAGES) {
      const pkgDir = join(sourceDir, 'packages', pkg.dir);
      const pkgJson = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
      const packedName = runCapture('npm', ['pack', '--pack-destination', packTmp], pkgDir)
        .split('\n')
        .at(-1)
        ?.trim();
      if (!packedName) {
        throw new Error(`Failed to pack ${pkg.name}`);
      }
      copyFileSync(join(packTmp, packedName), join(vendorDir, pkg.tarball));
      manifest.packages[pkg.name] = {
        version: pkgJson.version,
        tarball: `vendor/en-reve/${pkg.tarball}`,
      };
      console.log(`Packed ${pkg.name}@${pkgJson.version} -> vendor/en-reve/${pkg.tarball}`);
    }
  } finally {
    rmSync(packTmp, { recursive: true, force: true });
  }

  writeFileSync(join(vendorDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`\nUpdated vendor/en-reve (commit ${manifest.commit.slice(0, 10)}).`);
  console.log('Run `npm install` to refresh node_modules from the new tarballs.');
} finally {
  if (tempCloneDir) {
    rmSync(tempCloneDir, { recursive: true, force: true });
  }
}
