// scripts/gen-images.mjs
// Scans src/assets/products/<categorySlug>/*.(jpg|jpeg|png|webp)
// -> generates src/data/images.ts (static require map)
// Validates placement vs categories parsed from src/data/menu.ts

import fs from 'fs';
import path from 'path';
import url from 'url';

// ---------- Paths (assets is under src/assets) ----------
const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const ROOT       = path.resolve(__dirname, '..');                      // project root
const SRC_DIR    = path.join(ROOT, 'src');
const ASSETS_DIR = path.join(SRC_DIR, 'assets', 'products');           // <— HERE
const OUT_FILE   = path.join(SRC_DIR, 'data', 'images.ts');
const MENU_FILE  = path.join(SRC_DIR, 'data', 'menu.ts');

const exts = ['.jpg', '.jpeg', '.png', '.webp'];
const PREF = { '.jpg': 4, '.jpeg': 3, '.png': 2, '.webp': 1 };

const CATEGORY_TO_SLUG = {
  'Breakfast & Brunch': 'breakfast-brunch',
  'Omelettes': 'omelettes',
  'On Muffin': 'on-muffin',
  'On Toast': 'on-toast',
  'Sandwiches': 'sandwiches',
  'Lunch': 'lunch',
  'Kids Corner': 'kids-corner',
  'Coffees': 'coffees',
  'Tea Pots': 'tea-pots',
  'Smoothies': 'smoothies',
  'Milkshakes': 'milkshakes',
  'Fresh Juices / Soft Drinks': 'fresh-juices-soft-drinks',
  'Alcohol': 'alcohol',
  'Extras': 'extras',
};
const SLUG_TO_CATEGORY = Object.fromEntries(Object.entries(CATEGORY_TO_SLUG).map(([k,v]) => [v,k]));

// ---------- Pretty console ----------
const c = {
  reset: '\x1b[0m',
  dim:   s => `\x1b[2m${s}\x1b[0m`,
  gray:  s => `\x1b[90m${s}\x1b[0m`,
  red:   s => `\x1b[31m${s}\x1b[0m`,
  green: s => `\x1b[32m${s}\x1b[0m`,
  yellow:s => `\x1b[33m${s}\x1b[0m`,
  cyan:  s => `\x1b[36m${s}\x1b[0m`,
  bold:  s => `\x1b[1m${s}\x1b[0m`,
};
const sym = { ok: '✓', warn: '⚠', err: '✖', dot: '•' };

// ---------- Args ----------
const argv = process.argv.slice(2);
const isStrict  = argv.includes('--strict');
const isDryRun  = argv.includes('--dry-run');
const reportArg = argv.find(a => a.startsWith('--report='));
const reportPath = reportArg ? path.resolve(ROOT, reportArg.split('=')[1]) : null;

// ---------- FS helpers ----------
const readFile = (p) => { try { return fs.readFileSync(p,'utf8'); } catch { return ''; } };
const readDir  = (p) => { try { return fs.readdirSync(p,{withFileTypes:true}); } catch { return []; } };

// ---------- Parse menu.ts -> id -> category ----------
function parseMenuIdsAndCategories() {
  const src = readFile(MENU_FILE);
  const map = new Map();
  const productRegex = /\{[^}]*?\bid\s*:\s*['"]([^'"]+)['"][^}]*?\bcategory\s*:\s*['"]([^'"]+)['"][\s\S]*?\}/gm;
  let m;
  while ((m = productRegex.exec(src)) !== null) {
    map.set(m[1], m[2]);
  }
  return map;
}

// ---------- Scan src/assets/products tree ----------
function scanAssetsTree() {
  const chosen = new Map(); // id -> { relForRequire, dirSlug, fileAbs }

  // subfolders
  const categoryDirs = readDir(ASSETS_DIR).filter(d => d.isDirectory()).map(d => d.name);
  for (const dir of categoryDirs) {
    const full = path.join(ASSETS_DIR, dir);
    const files = readDir(full)
      .filter(d => d.isFile())
      .map(d => d.name)
      .filter(n => exts.includes(path.extname(n).toLowerCase()));

    const perId = new Map();
    for (const fname of files) {
      const id = path.basename(fname, path.extname(fname));
      const ext = path.extname(fname).toLowerCase();
      const score = PREF[ext] || 0;
      const prev = perId.get(id);
      if (!prev || score > prev.score) perId.set(id, { name: fname, score });
    }

    for (const [id, obj] of perId.entries()) {
      // require path must be relative to OUT_FILE location (src/data/images.ts)
      const relFromOut = path.relative(path.dirname(OUT_FILE), path.join(ASSETS_DIR, dir, obj.name)).replace(/\\/g,'/');
      chosen.set(id, { relForRequire: relFromOut, dirSlug: dir, fileAbs: path.join(full, obj.name) });
    }
  }

  // root-level files under src/assets/products (fallback)
  const rootFiles = readDir(ASSETS_DIR)
    .filter(d => d.isFile())
    .map(d => d.name)
    .filter(n => exts.includes(path.extname(n).toLowerCase()));
  const perIdRoot = new Map();
  for (const fname of rootFiles) {
    const id = path.basename(fname, path.extname(fname));
    const ext = path.extname(fname).toLowerCase();
    const score = PREF[ext] || 0;
    const prev = perIdRoot.get(id);
    if (!prev || score > prev.score) perIdRoot.set(id, { name: fname, score });
  }
  for (const [id, obj] of perIdRoot.entries()) {
    if (!chosen.has(id)) {
      const relFromOut = path.relative(path.dirname(OUT_FILE), path.join(ASSETS_DIR, obj.name)).replace(/\\/g,'/');
      chosen.set(id, { relForRequire: relFromOut, dirSlug: '', fileAbs: path.join(ASSETS_DIR, obj.name) });
    }
  }

  return chosen;
}

// ---------- Generate images.ts ----------
function buildOutput(chosen, idToCat) {
  const allIds      = Array.from(idToCat.keys()).sort();
  const pickedIds   = Array.from(chosen.keys()).sort();
  const missing     = allIds.filter(id => !chosen.has(id)).sort();
  const extras      = pickedIds.filter(id => !idToCat.has(id)).sort();

  const wrongFolder = [];
  for (const [id, meta] of chosen.entries()) {
    const expectedCat = idToCat.get(id);
    if (!expectedCat) continue;
    const expectedSlug = CATEGORY_TO_SLUG[expectedCat];
    if (meta.dirSlug && expectedSlug && meta.dirSlug !== expectedSlug) {
      wrongFolder.push({ id, expectedSlug, actualSlug: meta.dirSlug, file: meta.fileAbs });
    }
  }

  const lines = [];
  lines.push('// AUTO-GENERATED by scripts/gen-images.mjs — DO NOT EDIT.');
  lines.push('// Maps product id => local asset require(...).');
  lines.push(`// Known ids in menu.ts: ${allIds.length}`);
  lines.push(`// Matched local images: ${pickedIds.length}`);
  if (missing.length)     lines.push(`// MISSING: ${missing.length} ids`);
  if (extras.length)      lines.push(`// EXTRA (not in menu): ${extras.length} files`);
  if (wrongFolder.length) lines.push(`// WRONG FOLDER: ${wrongFolder.length} files`);
  lines.push('');
  lines.push('export const IMAGE_BY_ID = {');
  for (const id of pickedIds) {
    const rel = chosen.get(id).relForRequire;
    // require path must start with './' or '../'
    const reqPath = rel.startsWith('.') ? rel : `./${rel}`;
    lines.push(`  ${JSON.stringify(id)}: require(${JSON.stringify(reqPath)}),`);
  }
  lines.push('} as const;');
  lines.push('');
  lines.push('export type ImageId = keyof typeof IMAGE_BY_ID;');
  lines.push('');

  return { code: lines.join('\n'), missing, extras, wrongFolder, matched: pickedIds.length, total: allIds.length, chosen };
}

// ---------- Pretty summary ----------
function printSummary(summary, idToCat) {
  const { matched, total, missing, extras, wrongFolder, chosen } = summary;
  console.log(c.dim(`Scanning ${path.relative(ROOT, ASSETS_DIR)} ...`));
  console.log(`${c.bold('Image mapping summary')}`);
  console.log(` ${sym.ok} ${c.green('matched')}: ${matched}/${total}`);
  if (missing.length)     console.log(` ${sym.warn} ${c.yellow('missing')}: ${missing.length}`);
  if (extras.length)      console.log(` ${sym.warn} ${c.yellow('extras (not in menu)')}: ${extras.length}`);
  if (wrongFolder.length) console.log(` ${sym.warn} ${c.yellow('wrong folder')}: ${wrongFolder.length}`);
  if (!missing.length && !extras.length && !wrongFolder.length) {
    console.log(` ${sym.ok} ${c.green('All good!')}`);
  }
  console.log('');

  if (missing.length) {
    console.log(c.bold(c.yellow('Missing images (expected folder)')));
    for (const id of missing) {
      const cat = idToCat.get(id);
      const slug = CATEGORY_TO_SLUG[cat] || '?';
      console.log(`  ${sym.dot} ${id}  ${c.gray(`→ src/assets/products/${slug}/`)}`);
    }
    console.log('');
  }
  if (wrongFolder.length) {
    console.log(c.bold(c.yellow('Wrong folder placements')));
    for (const w of wrongFolder) {
      console.log(`  ${sym.dot} ${w.id}  expected: ${c.cyan(w.expectedSlug)}  got: ${c.red(w.actualSlug || '(root)')}`);
    }
    console.log('');
  }
  if (extras.length) {
    console.log(c.bold(c.yellow('Extra files (no such id in menu)')));
    for (const id of extras) {
      const meta = chosen.get(id);
      console.log(`  ${sym.dot} ${id}  ${c.gray(meta?.dirSlug ? `in /${meta.dirSlug}` : '(root)')}`);
    }
    console.log('');
  }
}

// ---------- JSON report ----------
function writeReportJSON(p, payload) {
  try {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`${sym.ok} ${c.green('Report written:')} ${path.relative(ROOT, p)}`);
  } catch (e) {
    console.log(`${sym.err} ${c.red('Failed to write report:')} ${e.message}`);
  }
}

// ---------- MAIN ----------
if (!fs.existsSync(ASSETS_DIR)) {
  console.error(`${sym.err} ${c.red('Not found:')} ${path.relative(ROOT, ASSETS_DIR)}`);
  console.error(`Hint: expected images under ${c.cyan('src/assets/products/<category-slug>')} folder(s).`);
  process.exit(1);
}

const idToCat = parseMenuIdsAndCategories();
if (idToCat.size === 0) {
  console.error(`${sym.err} ${c.red('Could not parse product ids from:')} ${path.relative(ROOT, MENU_FILE)}`);
  process.exit(1);
}

const chosen  = scanAssetsTree();
const summary = buildOutput(chosen, idToCat);

printSummary(summary, idToCat);

// write images.ts
if (!isDryRun) {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, summary.code, 'utf8');
  console.log(`${sym.ok} ${c.green('Generated')} ${path.relative(ROOT, OUT_FILE)}`);
} else {
  console.log(`${sym.warn} ${c.yellow('Dry-run')} — file was not written`);
}

// optional report
if (reportPath) {
  writeReportJSON(reportPath, {
    totals: {
      known: summary.total,
      matched: summary.matched,
      missing: summary.missing.length,
      extras: summary.extras.length,
      wrongFolder: summary.wrongFolder.length,
    },
    missing: summary.missing,
    extras: summary.extras,
    wrongFolder: summary.wrongFolder,
  });
}

if (isStrict && (summary.missing.length || summary.wrongFolder.length)) {
  console.error(`${sym.err} ${c.red('Strict mode: failing due to issues.')}`);
  process.exit(2);
}

process.exit(0);
