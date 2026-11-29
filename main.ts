// Linden Ledger — the program that hands the site in (Node 22, stdlib only).
//
// The site itself is the static files in app/: index.html opens in desktop
// Chrome and on a phone, works with no network, and every figure on it is
// the Linden household's real November spending. This program does the one
// mechanical job the bounty asks for: it copies app/ and screenshots/ next
// to this file into the output directory and writes dossier.json there —
// the summary the judge reads (screenshots, first-load files and bytes,
// and the source). The dossier is built by the vendored make.fun library
// (vendor/makefun-frontend.ts, copied unchanged from the kit), because the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Run it locally the same way the grader runs it, from this directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the site and its screenshots. The dossier step below refuses the
// entry if anything about them breaks the caps, so a bad build fails here,
// loudly, instead of silently handing in a broken entry.
mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB; app/ at
// most 993 files and 16 MiB; a single text file at most 160 KiB in the dossier.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes) from ${countFiles(join(outDir, 'app'))} app files and ${listShots(join(outDir, 'screenshots')).length} screenshots.`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: dossier refused — fix the files it names, then run again:');
    console.error(`  ${err.message}`);
    console.error(`  app files: ${countFiles(join(outDir, 'app'))}, screenshots: ${listShots(join(outDir, 'screenshots')).join(', ') || 'none'}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

function countFiles(dir) {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    n += e.isDirectory() ? countFiles(join(dir, e.name)) : 1;
  }
  return n;
}

function listShots(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => statSync(join(dir, f)).isFile())
    .map((f) => `${f} (${statSync(join(dir, f)).size} bytes)`);
}
