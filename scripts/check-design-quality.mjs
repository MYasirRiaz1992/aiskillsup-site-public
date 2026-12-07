#!/usr/bin/env node
// Design quality gate for the built Astro site.
//
// Runs on dist/ after the Astro build. Hard failures:
//   1. Banned colours: no pink, magenta, fuchsia or rainbow in built
//      CSS, inline styles or style attributes. Code examples are
//      excluded, so a lesson that shows a colour value in code is
//      not flagged. The banned hex list is the pink/fuchsia scale
//      plus the old --color-h4 value #86198f, fixed in this task.
//   2. Section seams: the Section component must keep its
//      border-free masked overlap construction, built CSS must not
//      give .site-section a visible border, and every content
//      section on a rich page (home, hub, category) must use the
//      Section component, except the allowlisted hero, filter,
//      about and call-to-action sections.
//   3. Motion canvases: at most one ambient particle canvas on a
//      rich page, none on a calm page. Tool canvases (for example
//      the favicon generator) carry no data-motion-particles
//      marker and are not counted.
//   4. JavaScript budgets: home under 90 KB gzip, every other rich
//      page under 50 KB gzip, measured from the script assets the
//      built page references.
//   5. Contrast tokens: text, muted, link and heading tokens must
//      reach 4.5:1 against their surfaces in both themes; white
//      text on the warm accent is a large-text/button token and
//      must reach 3:1.
//   6. Reduced motion: built CSS must carry a
//      prefers-reduced-motion rule and the motion prefs module must
//      cover Save-Data and low memory.
//
// Warnings only (never fail the build):
//   - Orphan card rows: a card grid whose last row at a 1440 px
//     desktop width holds exactly one card. Grids use auto-fill,
//     so the column count is a desktop heuristic; 360/768/1024/
//     1920 px widths still need a visual check.
//
// Dead internal links are not checked here; check-internal-links.mjs
// owns them and runs before this gate in `npm run check`.

import { gzipSync } from 'node:zlib';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const options = { dist: 'dist' };
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--dist' && args[i + 1]) {
    options.dist = args[i + 1];
    i += 1;
  } else {
    console.error(`Unknown argument: ${arg}`);
    process.exit(2);
  }
}

const errors = [];
const warnings = [];

async function walk(dir, pattern) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath, pattern));
    else if (entry.isFile() && pattern.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function relative(file) {
  return file.split(path.sep).join('/');
}

function stripCode(html) {
  return html
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');
}

// ---------------------------------------------------------------- colours

const BANNED_WORDS = ['pink', 'magenta', 'fuchsia', 'hotpink', 'deeppink', 'rainbow'];
const BANNED_HEX = new Set([
  '#ff00ff', '#ff69b4', '#ec4899', '#db2777', '#be185d', '#9d174d',
  '#f472b6', '#f9a8d4', '#fbcfe8', '#fce7f3',
  '#e879f9', '#d946ef', '#c026d3', '#a21caf', '#86198f',
]);

async function checkBannedColours(cssFiles, htmlFiles) {
  let scanned = 0;
  for (const file of cssFiles) {
    const text = await readFile(file, 'utf8');
    scanned += 1;
    const lower = text.toLowerCase();
    for (const word of BANNED_WORDS) {
      if (lower.includes(word)) errors.push(`${relative(file)}: banned colour word "${word}" in built CSS`);
    }
    for (const hex of BANNED_HEX) {
      if (lower.includes(hex)) errors.push(`${relative(file)}: banned colour ${hex} in built CSS`);
    }
  }
  for (const file of htmlFiles) {
    const html = stripCode(await readFile(file, 'utf8'));
    const lower = html.toLowerCase();
    // Style blocks and style attributes only: prose may mention a
    // colour name, but a style must never paint with one.
    const styleText = [
      ...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi),
    ].map((match) => match[1]).join('\n')
      + '\n'
      + [...html.matchAll(/\bstyle\s*=\s*"([^"]*)"/gi)].map((match) => match[1]).join('\n');
    const styleLower = styleText.toLowerCase();
    for (const word of BANNED_WORDS) {
      if (styleLower.includes(word)) errors.push(`${relative(file)}: banned colour word "${word}" in inline style`);
    }
    for (const hex of BANNED_HEX) {
      if (lower.includes(hex)) errors.push(`${relative(file)}: banned colour ${hex} in built HTML`);
    }
  }
  return scanned;
}

// ---------------------------------------------------------------- sections

const NON_COMPONENT_SECTIONS = new Set([
  // Hero, filter, about, author and call-to-action sections are not
  // content sections, so they do not use the Section component.
  // hub-empty is the placeholder on hubs with no items yet, and
  // hub-card is the pre-existing card markup on /hubs/.
  'home-hero', 'hub-hero', 'about-muhammad', 'about-hero', 'profile-hero',
  'cta-panel', 'hub-cta', 'content-filters', 'hub-empty', 'hub-card',
]);

async function checkSectionSeams(cssFiles, htmlFiles) {
  const sectionSource = await readFile('src/components/Section.astro', 'utf8');
  if (!sectionSource.includes('border: 0')) {
    errors.push('src/components/Section.astro: lost "border: 0"; sections must stay border-free');
  }
  if (!sectionSource.includes('mask-image')) {
    errors.push('src/components/Section.astro: lost the masked ambient layer; seamless overlap is gone');
  }
  if (!/margin-block:\s*-/.test(sectionSource)) {
    errors.push('src/components/Section.astro: lost the negative margin overlap between sections');
  }

  // Astro inlines some component styles into <style> tags in the
  // HTML and bundles the rest into CSS files, so the rule check
  // must cover both places.
  const cssTexts = await Promise.all(cssFiles.map((file) => readFile(file, 'utf8')));
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      cssTexts.push(match[1]);
    }
  }
  const combinedCss = cssTexts.join('\n');

  let foundSiteSectionRule = false;
  for (const match of combinedCss.matchAll(/\.site-section[^{]*\{([^}]*)\}/g)) {
    foundSiteSectionRule = true;
    const body = match[1];
    const border = body.match(/border\s*:\s*([^;]+)/);
    if (border && !/^(0|none)\b/.test(border[1].trim())) {
      errors.push(`built styles: .site-section has a visible border "${border[1].trim()}"`);
    }
    const borderSide = body.match(/border-(?:top|bottom|left|right)\s*:\s*([^;]+)/);
    if (borderSide && !/^(0|none)\b/.test(borderSide[1].trim())) {
      errors.push(`built styles: .site-section has a visible side border "${borderSide[1].trim()}"`);
    }
  }
  if (!foundSiteSectionRule) {
    errors.push('built styles: no .site-section rule found; the section system did not build');
  }

  let checkedPages = 0;
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const motion = html.match(/data-motion-level="(\w+)"/);
    if (motion?.[1] !== 'rich') continue;
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    if (!main) continue;
    checkedPages += 1;
    for (const match of main[1].matchAll(/<section\b([^>]*)>/gi)) {
      const attrs = match[1];
      const classMatch = attrs.match(/\bclass="([^"]*)"/);
      const classes = classMatch ? classMatch[1].split(/\s+/) : [];
      if (classes.includes('site-section')) continue;
      if (classes.some((name) => NON_COMPONENT_SECTIONS.has(name))) continue;
      errors.push(
        `${relative(file)}: <section class="${classes.join(' ') || '(no class)'}"> does not use the Section component`,
      );
    }
  }
  return { checkedPages, combinedCss };
}

// ---------------------------------------------------------------- canvases

function countMotionCanvases(html) {
  return [...html.matchAll(/<canvas\b[^>]*data-motion-particles[^>]*>/gi)].length;
}

async function checkCanvases(htmlFiles) {
  let richPages = 0;
  let calmPages = 0;
  for (const file of htmlFiles) {
    const source = relative(file);
    if (source === 'dist/design-lab/index.html') continue;
    const html = await readFile(file, 'utf8');
    const motion = html.match(/data-motion-level="(\w+)"/);
    if (!motion) {
      errors.push(`${source}: no data-motion-level on the page; motion level is unknown`);
      continue;
    }
    const canvases = countMotionCanvases(html);
    if (motion[1] === 'rich') {
      richPages += 1;
      if (canvases > 1) errors.push(`${source}: ${canvases} ambient particle canvases; at most 1 per rich page`);
    } else {
      calmPages += 1;
      if (canvases > 0) errors.push(`${source}: ${canvases} ambient particle canvas on a calm page; calm pages have none`);
    }
  }
  return { richPages, calmPages };
}

// ---------------------------------------------------------------- JS budgets

async function checkJsBudgets(htmlFiles) {
  const checked = [];
  for (const file of htmlFiles) {
    const source = relative(file);
    const html = await readFile(file, 'utf8');
    const motion = html.match(/data-motion-level="(\w+)"/);
    if (motion?.[1] !== 'rich') continue;
    const limit = source === 'dist/index.html' ? 90_000 : 50_000;
    let total = 0;
    for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)) {
      const asset = match[1];
      if (!asset.startsWith('/')) continue;
      try {
        const bytes = await readFile(path.join(options.dist, asset.replace(/^\//, '')));
        total += gzipSync(bytes).length;
      } catch {
        errors.push(`${source}: referenced script ${asset} is missing from ${options.dist}`);
      }
    }
    checked.push({ source, total, limit });
    if (total > limit) {
      errors.push(`${source}: JavaScript budget exceeded: ${total} bytes gzip (limit ${limit})`);
    }
  }
  return checked;
}

// ---------------------------------------------------------------- contrast

function parseHex(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((char) => char + char).join('')
    : clean;
  return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16) / 255);
}

function luminance(hex) {
  const channels = parseHex(hex).map((value) => (
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  ));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground, background) {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

function tokenBlock(css, selector) {
  const match = css.match(new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]*)\\}`, 's'));
  return match ? match[1] : '';
}

function tokenValue(block, name) {
  const match = block.match(new RegExp(`--${name}\\s*:\\s*(#[0-9a-fA-F]{3,6})\\b`));
  return match ? match[1].toLowerCase() : null;
}

async function checkContrast() {
  const css = await readFile('src/styles/tokens.css', 'utf8');
  const themes = [
    { name: 'light', block: tokenBlock(css, ':root') },
    { name: 'dark', block: tokenBlock(css, ':root[data-theme="dark"]') },
  ];
  const textPairs = [
    ['color-text', 'color-bg', 4.5],
    ['color-text', 'color-surface', 4.5],
    ['color-muted', 'color-bg', 4.5],
    ['color-muted', 'color-surface', 4.5],
    ['color-link', 'color-surface', 4.5],
    ['color-heading', 'color-bg', 4.5],
    ['color-h3', 'color-surface', 4.5],
    ['color-h4', 'color-surface', 4.5],
  ];
  let checked = 0;
  for (const theme of themes) {
    for (const [foreground, background, minimum] of textPairs) {
      const fg = tokenValue(theme.block, foreground);
      const bg = tokenValue(theme.block, background);
      if (!fg || !bg) {
        warnings.push(`contrast (${theme.name}): --${foreground} or --${background} is not a hex token; skipped`);
        continue;
      }
      checked += 1;
      const ratio = contrastRatio(fg, bg);
      if (ratio < minimum) {
        errors.push(
          `contrast (${theme.name}): --${foreground} ${fg} on --${background} ${bg} is ${ratio.toFixed(2)}:1, below ${minimum}:1`,
        );
      }
    }
    const onBrand = tokenValue(theme.block, 'on-brand');
    const brandBlue = tokenValue(theme.block, 'brand-blue');
    if (onBrand && brandBlue) {
      checked += 1;
      const ratio = contrastRatio(onBrand, brandBlue);
      if (ratio < 4.5) errors.push(`contrast (${theme.name}): --on-brand on --brand-blue is ${ratio.toFixed(2)}:1, below 4.5:1`);
    }
    const onOrange = tokenValue(theme.block, 'on-orange');
    const brandOrange = tokenValue(theme.block, 'brand-orange');
    if (onOrange && brandOrange) {
      checked += 1;
      const ratio = contrastRatio(onOrange, brandOrange);
      if (ratio < 3.0) errors.push(`contrast (${theme.name}): --on-orange on --brand-orange is ${ratio.toFixed(2)}:1, below 3:1 for large text/buttons`);
    }
  }
  return checked;
}

// ---------------------------------------------------------------- reduced motion

async function checkReducedMotion(combinedCss) {
  if (!combinedCss.includes('@media (prefers-reduced-motion')) {
    errors.push('built styles: no prefers-reduced-motion rule; reduced-motion users get full motion');
  }
  const prefs = await readFile('src/components/motion/prefs.ts', 'utf8');
  if (!prefs.includes('saveData')) errors.push('src/components/motion/prefs.ts: Save-Data fallback is missing');
  if (!prefs.includes('deviceMemory')) errors.push('src/components/motion/prefs.ts: low-memory fallback is missing');
}

// ---------------------------------------------------------------- orphan rows

const GRID_CLASSES = ['card-grid', 'world-grid', 'directory-grid', 'hub-grid', 'category-grid'];
const CONTENT_WIDTH_PX = 1360; // --content-width: 85rem
const DESKTOP_WIDTH_PX = 1440;

function parseSpaceTokens(css) {
  const spaces = new Map();
  for (const match of css.matchAll(/--space-(\d+)\s*:\s*([\d.]+)rem/g)) {
    spaces.set(match[1], Number(match[2]) * 16);
  }
  return spaces;
}

function gridRules(cssFiles) {
  const rules = [];
  const spaces = parseSpaceTokens(cssFiles.join('\n'));
  for (const css of cssFiles) {
    for (const match of css.matchAll(/\.([\w-]+)[^{]*\{([^}]*)\}/g)) {
      const className = match[1];
      const body = match[2];
      if (!GRID_CLASSES.includes(className)) continue;
      if (!/display\s*:\s*grid/.test(body)) continue;
      const columns = body.match(/grid-template-columns\s*:\s*repeat\(auto-fill,\s*minmax\(min\(([\d.]+)rem,\s*100%\),\s*1fr\)\)/);
      if (!columns) continue;
      let gapPx = 16;
      const gap = body.match(/gap\s*:\s*(?:var\(--space-(\d+)\)|([\d.]+)(rem|px))/);
      if (gap) {
        if (gap[1]) gapPx = spaces.get(gap[1]) ?? 16;
        else gapPx = gap[3] === 'rem' ? Number(gap[2]) * 16 : Number(gap[2]);
      }
      const minPx = Number(columns[1]) * 16;
      const columnsAtDesktop = Math.max(1, Math.floor((CONTENT_WIDTH_PX + gapPx) / (minPx + gapPx)));
      rules.push({ className, columnsAtDesktop });
    }
  }
  return rules;
}

function countGridChildren(html, className) {
  const counts = [];
  const openPattern = new RegExp(`<([a-z][a-z0-9]*)[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, 'gi');
  const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  let open;
  while ((open = openPattern.exec(html))) {
    const tag = open[1].toLowerCase();
    let depth = 1;
    let children = 0;
    const tagPattern = /<\/?([a-z][a-z0-9]*)[^>]*>/gi;
    tagPattern.lastIndex = openPattern.lastIndex;
    let token;
    while ((token = tagPattern.exec(html))) {
      const closing = token[0].startsWith('</');
      const selfClosing = token[0].endsWith('/>') || voidElements.has(token[1].toLowerCase());
      if (closing) {
        depth -= 1;
        if (depth === 0) break;
      } else if (!selfClosing) {
        depth += 1;
        if (depth === 2) children += 1;
      }
    }
    counts.push(children);
  }
  return counts;
}

async function checkOrphanRows(htmlFiles, rules) {
  let checked = 0;
  let orphanCount = 0;
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    for (const rule of rules) {
      if (!html.includes(rule.className)) continue;
      for (const count of countGridChildren(html, rule.className)) {
        checked += 1;
        if (count > rule.columnsAtDesktop && count % rule.columnsAtDesktop === 1) {
          orphanCount += 1;
          if (warnings.length < 20) {
            warnings.push(
              `${relative(file)}: .${rule.className} has ${count} cards, last row at ${DESKTOP_WIDTH_PX}px holds 1 card (${rule.columnsAtDesktop} columns)`,
            );
          }
        }
      }
    }
  }
  return { checked, orphanCount };
}

// ---------------------------------------------------------------- run

const cssFiles = (await walk(options.dist, /\.css$/i))
  .filter((file) => !relative(file).includes('/pagefind/'));
const htmlFiles = await walk(options.dist, /\.html$/i);
if (!htmlFiles.length) {
  errors.push(`${options.dist}: no built HTML files found; run the Astro build first`);
}

const cssScanned = await checkBannedColours(cssFiles, htmlFiles);
const { checkedPages: sectionPages, combinedCss } = await checkSectionSeams(cssFiles, htmlFiles);
const canvasCounts = await checkCanvases(htmlFiles);
const jsBudgets = await checkJsBudgets(htmlFiles);
const contrastChecked = await checkContrast();
await checkReducedMotion(combinedCss);
const tokenCss = await readFile('src/styles/tokens.css', 'utf8');
const orphan = await checkOrphanRows(htmlFiles, gridRules([combinedCss, tokenCss]));

for (const warning of warnings) console.warn(`Warning: ${warning}`);
if (errors.length) {
  console.error(`Design quality gate failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Design quality gate passed: ${cssScanned} CSS file(s), ${htmlFiles.length} page(s), `
  + `${sectionPages} rich page(s) seam-checked, ${canvasCounts.richPages} rich / ${canvasCounts.calmPages} calm page(s), `
  + `${jsBudgets.length} JS budget(s), ${contrastChecked} contrast pair(s), ${orphan.checked} grid(s) checked, `
  + `${orphan.orphanCount} orphan-row warning(s).`,
);
