#!/usr/bin/env node
/**
 * Design guard for the Nila website (no dependencies, runs on Windows, macOS and Linux).
 *
 * Fails the build if anything in src/ bypasses the design tokens:
 *   1. raw colour values (#hex, rgb(), rgba(), hsl(), hsla()) outside src/styles/tokens.css
 *   2. a font-family declaration that does not use var(--font-...)
 *   3. a link to an external font service (Google Fonts, Adobe Fonts)
 *
 * Run: npm run check:design   (also runs automatically before every build)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');
const TOKENS_FILE = join('src', 'styles', 'tokens.css');
const CHECKED_EXTENSIONS = ['.astro', '.css', '.ts', '.js', '.mjs', '.md', '.mdx'];

const rules = [
  {
    name: 'Raw colour value (use a --color-* token from tokens.css)',
    pattern: /(?<![\w&/-])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![\w-])|\b(?:rgba?|hsla?)\(/g,
  },
  {
    name: 'font-family must use var(--font-heading) or var(--font-body)',
    pattern: /font-family\s*:(?!\s*var\(--font-)\s*[^;}]+/g,
  },
  {
    name: 'External font service (fonts are self-hosted)',
    pattern: /fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net/g,
  },
];

/** Recursively list files under a folder. */
function listFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

const problems = [];

for (const file of listFiles(SRC)) {
  const rel = relative(ROOT, file);
  if (!CHECKED_EXTENSIONS.some((ext) => rel.endsWith(ext))) continue;

  const isTokens = rel === TOKENS_FILE;
  const isGlobalCss = rel === join('src', 'styles', 'global.css');
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);

  lines.forEach((line, i) => {
    rules.forEach((rule, ruleIndex) => {
      // tokens.css is where raw values and font stacks are allowed to live
      if (isTokens && ruleIndex < 2) return;
      // global.css declares the @font-face family name itself
      if (isGlobalCss && ruleIndex === 1 && /^\s*font-family:\s*'Libre Caslon Text';/.test(line)) return;

      for (const match of line.matchAll(rule.pattern)) {
        problems.push(`${rel.split(sep).join('/')}:${i + 1}  ${rule.name}  ->  ${match[0].trim()}`);
      }
    });
  });
}

if (problems.length) {
  console.error(`\nDesign check failed (${problems.length} problem${problems.length > 1 ? 's' : ''}):\n`);
  problems.forEach((p) => console.error(`  ${p}`));
  console.error('\nUse the tokens in src/styles/tokens.css. See DESIGN.md.\n');
  process.exit(1);
}

console.log('Design check passed: all colours and fonts come from tokens.css.');
