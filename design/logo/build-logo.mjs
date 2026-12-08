/**
 * Regenerates the outlined wordmark paths in src/components/Logo.tsx.
 *
 * Only needed if the wording, size or tracking of the lockup changes. The
 * committed component already contains the output, so a normal build never
 * runs this.
 *
 *   npm i --no-save opentype.js
 *   node design/logo/build-logo.mjs
 *
 * Why outlines: an SVG <text> wordmark renders in whatever font the viewer's
 * machine resolves. The previous logo asked for Georgia, which is absent on
 * most Linux and Android devices, so the wordmark silently changed shape per
 * platform. Outlines are the only way an SVG logo is the same everywhere.
 */
import otModule from 'opentype.js';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const FONT_DIR = join(HERE, '.fonts');

/** Google serves static TTFs rather than variable ones to clients this old. */
const LEGACY_UA = 'Mozilla/5.0 (Windows NT 5.1)';
const FACES = {
  'SourceSerif4-Semibold.ttf': 'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600',
  'HankenGrotesk-Semibold.ttf': 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600',
};

function fetchFace(file, cssUrl) {
  const out = join(FONT_DIR, file);
  if (existsSync(out)) return out;
  mkdirSync(FONT_DIR, { recursive: true });
  const css = execFileSync('curl', ['-sS', '-A', LEGACY_UA, cssUrl], { encoding: 'utf8' });
  const url = css.match(/https:\/\/[^)]*\.ttf/)?.[0];
  if (!url) throw new Error(`no TTF url in CSS for ${file}`);
  execFileSync('curl', ['-sS', '-o', out, url]);
  return out;
}

/**
 * Lays out Latin caps with the font's own kerning plus a fixed tracking.
 * charToGlyph sidesteps the shaping engine, which opentype.js cannot run on
 * these faces; caps have no ligatures, so nothing is lost.
 */
function track(font, text, size, tracking) {
  const scale = size / font.unitsPerEm;
  const glyphs = [...text].map((ch) => (ch === ' ' ? null : font.charToGlyph(ch)));
  const space = font.charToGlyph(' ').advanceWidth * scale;
  let x = 0;
  const parts = [];
  glyphs.forEach((g, i) => {
    if (g === null) { x += space + tracking; return; }
    const d = g.getPath(x, 0, size).toPathData(3);
    if (d) parts.push(d);
    x += g.advanceWidth * scale;
    const next = glyphs[i + 1];
    if (next) x += font.getKerningValue(g, next) * scale;
    x += tracking;
  });
  return { d: parts.join(' '), width: +(x - tracking).toFixed(2) };
}

const serif = otModule.parse(readFileSync(fetchFace('SourceSerif4-Semibold.ttf', FACES['SourceSerif4-Semibold.ttf'])).buffer);
const sans = otModule.parse(readFileSync(fetchFace('HankenGrotesk-Semibold.ttf', FACES['HankenGrotesk-Semibold.ttf'])).buffer);

// Tracking on the tagline is tuned so both lines end at the same x.
const word = track(serif, 'SHOEBOX', 40, 2.5);
const tag = track(sans, 'INVESTMENTS INC', 11, 8.2);
console.log(`wordmark ${word.width}px, tagline ${tag.width}px, delta ${(tag.width - word.width).toFixed(2)}px`);

const target = join(ROOT, 'src', 'components', 'Logo.tsx');
let src = readFileSync(target, 'utf8');

/** Swaps one path's `d`, and fails loudly if the anchor is gone. */
function swap(source, label, transform, fill, d) {
  const re = new RegExp(`(\\{/\\* ${label}[^]*?<path transform="translate\\(${transform}\\)" fill=\\{${fill}\\} d=")[^"]*(")`);
  if (!re.test(source)) {
    throw new Error(`Logo.tsx has no ${label} path matching this script's expectations; update one or the other.`);
  }
  return source.replace(re, (_, a, b) => a + d + b);
}

src = swap(src, 'SHOEBOX', '120 40\\.1', 'c\\.word', word.d);
src = swap(src, 'INVESTMENTS INC', '120 58\\.8', 'c\\.tag', tag.d);

if (src === readFileSync(target, 'utf8')) {
  console.log('no change:', target, 'is already up to date');
} else {
  writeFileSync(target, src);
  console.log('updated', target);
}
