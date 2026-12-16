// Almost Twins — entry packager (Node 22, no dependencies).
//
// Copies the playable game and its screenshots into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json built by
// the kit's vendored buildDossier. The copy walks directories in sorted
// order and embeds no timestamps or random values, so two runs over the
// same tree produce byte-identical output.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

/** Recursively copy srcDir into dstDir, entries in code-unit name order. */
function copyTree(srcDir: string, dstDir: string): string[] {
  const copied: string[] = [];
  mkdirSync(dstDir, { recursive: true });
  const names = readdirSync(srcDir).sort();
  for (const name of names) {
    const src = join(srcDir, name);
    const dst = join(dstDir, name);
    if (statSync(src).isDirectory()) {
      copied.push(...copyTree(src, dst));
    } else {
      copyFileSync(src, dst);
      copied.push(dst);
    }
  }
  return copied;
}

function main(): void {
  for (const required of ['game/index.html', 'screenshots']) {
    if (!existsSync(join(here, required))) {
      throw new Error(`Almost Twins packager: missing ${required} next to main.ts`);
    }
  }

  mkdirSync(outDir, { recursive: true });
  const gameFiles = copyTree(join(here, 'game'), join(outDir, 'game'));
  const shotFiles = copyTree(join(here, 'screenshots'), join(outDir, 'screenshots'));

  const dossier = buildDossier(here, {
    text_max_bytes: 1_500_000,
    screenshots: { max: 4, max_bytes: 256 * 1024 },
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  console.log(
    `Almost Twins: copied ${gameFiles.length} game files and ` +
    `${shotFiles.length} screenshots to ${outDir}; ` +
    `dossier.json is ${dossier.length} bytes.`,
  );
}

main();
