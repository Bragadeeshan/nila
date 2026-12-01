/**
 * Downloads the lender logos listed in LENDER-LOGOS-TO-ADD.md into
 * src/assets/lenders/, named so the site picks them up (e.g. anz.png).
 *
 * Usage (from the project folder):
 *   npm run logos:download            download any logos you don't have yet
 *   npm run logos:download -- --force download them all again
 *
 * - The list lives only in LENDER-LOGOS-TO-ADD.md (the "Save as" and "Link" columns).
 * - The file extension comes from what the server actually sends (png, jpg,
 *   webp, avif or svg), so the file type always matches the file name.
 * - Logos you already have (any extension) are skipped unless you use --force.
 * - Uses only what Node includes (no packages). Not part of the site build.
 */
import { readFile, readdir, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const listFile = path.join(root, 'LENDER-LOGOS-TO-ADD.md');
const logoDir = path.join(root, 'src', 'assets', 'lenders');
const force = process.argv.includes('--force');

const extensionFor = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
};
const imageExtensions = ['png', 'jpg', 'jpeg', 'webp', 'avif', 'svg'];

/** Reads the checklist table rows: | [ ] | `name` | Lender | https://... | */
async function readList() {
  const text = await readFile(listFile, 'utf8');
  const row = /^\|\s*\[[ xX]\]\s*\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*(https?:\/\/[^\s|]+)\s*\|/;
  return text
    .split(/\r?\n/)
    .map((line) => line.match(row))
    .filter(Boolean)
    .map(([, name, lender, url]) => ({ name, lender, url }));
}

/** Logo files already in the folder, as a map of base name -> file names. */
async function existingLogos() {
  const files = await readdir(logoDir).catch(() => []);
  const byName = new Map();
  for (const file of files) {
    const { name, ext } = path.parse(file);
    if (!imageExtensions.includes(ext.slice(1).toLowerCase())) continue;
    byName.set(name, [...(byName.get(name) ?? []), file]);
  }
  return byName;
}

async function download({ name, url }) {
  const response = await fetch(url, {
    headers: { Accept: 'image/png,image/svg+xml,image/*;q=0.8' },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`server answered ${response.status}`);

  const type = (response.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  const ext = extensionFor[type];
  if (!ext) throw new Error(`not an image (content type "${type || 'unknown'}")`);

  const data = Buffer.from(await response.arrayBuffer());
  if (data.length === 0) throw new Error('empty file');

  const file = `${name}.${ext}`;
  await writeFile(path.join(logoDir, file), data);
  return { file, size: data.length };
}

const list = await readList();
if (list.length === 0) {
  console.error(`No logos found in ${path.relative(root, listFile)}. Is the table still in the same format?`);
  process.exit(1);
}

const existing = await existingLogos();
const done = [];
const skipped = [];
const failed = [];

console.log(`Downloading ${list.length} lender logos into ${path.relative(root, logoDir)}${force ? ' (--force)' : ''}\n`);

for (const item of list) {
  const have = existing.get(item.name) ?? [];
  if (have.length > 0 && !force) {
    skipped.push(item);
    console.log(`  skip   ${item.lender} (already have ${have.join(', ')})`);
    continue;
  }
  try {
    const { file, size } = await download(item);
    // With --force, remove an older copy saved under a different extension.
    for (const old of have) if (old !== file) await unlink(path.join(logoDir, old));
    done.push(item);
    console.log(`  ok     ${item.lender} -> ${file} (${(size / 1024).toFixed(1)} KB)`);
  } catch (error) {
    failed.push(item);
    console.log(`  FAILED ${item.lender}: ${error.message}`);
  }
}

console.log(`\nDownloaded ${done.length}, skipped ${skipped.length}, failed ${failed.length}.`);
if (failed.length > 0) {
  console.log('\nSave these by hand from https://www.kiwiadvisernetwork.co.nz/why-kan/lending-panel');
  console.log('(right-click the logo, Save image as, into src/assets/lenders with this name):');
  for (const item of failed) console.log(`  ${item.name}  (${item.lender})`);
  process.exitCode = 1;
}
