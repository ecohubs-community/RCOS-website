#!/usr/bin/env node
/**
 * Check that every template ZIP bundle holds exactly the committed template
 * files, byte for byte.
 *
 * The single files under `static/downloads/<locale>/[with-explanations/]<format>/`
 * and the bundle `static/downloads/<locale>/rcos-templates-<format>[-with-explanations].zip`
 * are both written by scripts/build-templates.mjs. Every rebuild re-stamps a
 * date into all of them; reverting the date-only files must not revert the
 * ZIPs too, or they ship stale. This check catches that without pandoc.
 *
 * Inside a ZIP the files are numbered per layer (`layer-0/01_purpose-charter.md`);
 * the single file has no number (`layer-0/purpose-charter.md`).
 *
 * Run: node scripts/check-template-zips.mjs   (or pnpm check:template-zips)
 * Needs `unzip` on the PATH. Exit code 1 on any mismatch.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOWNLOADS = path.join(ROOT, 'static');
const manifest = JSON.parse(
	readFileSync(path.join(ROOT, 'static/downloads/manifest-templates.json'), 'utf8')
);

/** Every file under `dir`, as posix paths relative to it. */
function listFiles(dir, prefix = '') {
	return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
		d.isDirectory()
			? listFiles(path.join(dir, d.name), `${prefix}${d.name}/`)
			: [`${prefix}${d.name}`]
	);
}

const unnumbered = (entry) => entry.replace(/(^|\/)\d+_([^/]+)$/, '$1$2');

const problems = [];
let checked = 0;

for (const [bundles, variantDir] of [
	[manifest.bundles, ''],
	[manifest.bundlesExplained, 'with-explanations']
]) {
	for (const locale of manifest.locales) {
		for (const format of manifest.formats) {
			const zipPath = path.join(DOWNLOADS, bundles[locale][format]);
			const rel = path.relative(ROOT, zipPath);
			const srcDir = path.join(ROOT, 'static/downloads', locale, variantDir, format);
			if (!existsSync(zipPath)) {
				problems.push(`${rel}: missing`);
				continue;
			}

			const entries = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' })
				.split('\n')
				.filter((e) => e && !e.endsWith('/'));
			const expected = new Set(listFiles(srcDir));
			const seen = new Set();

			for (const entry of entries) {
				const source = unnumbered(entry);
				seen.add(source);
				if (!expected.has(source)) {
					problems.push(`${rel}: ${entry} has no matching file in ${path.relative(ROOT, srcDir)}`);
					continue;
				}
				const inZip = execFileSync('unzip', ['-p', zipPath, entry], {
					maxBuffer: 64 * 1024 * 1024
				});
				checked++;
				if (!inZip.equals(readFileSync(path.join(srcDir, source)))) {
					problems.push(`${rel}: ${entry} differs from ${source}`);
				}
			}
			for (const source of expected) {
				if (!seen.has(source)) problems.push(`${rel}: ${source} is not in the ZIP`);
			}
		}
	}
}

if (problems.length) {
	console.error(`Template ZIPs are out of date (${problems.length} problems):`);
	for (const p of problems) console.error(`  ${p}`);
	console.error(
		'\nRebuild with `node scripts/build-templates.mjs` and commit all of its output. If you' +
			' revert files whose only change is the date, a ZIP must still hold the same bytes as' +
			' the files you keep, so repack it from them.'
	);
	process.exit(1);
}
console.log(`Template ZIPs match the committed files (${checked} entries).`);
