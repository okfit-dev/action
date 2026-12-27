/**
 * Copies the okfit CLI's runtime files into `dist/okfit`, where the action runs them from.
 *
 * The CLI is the installed `@okfit/cli`. Set `OKFIT_CLI_DIR` to use another built package.
 */
import { chmodSync, cpSync, existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, resolve } from "node:path";

/** Files of the package that only people and type checkers read. */
const isRuntimeFile = (file: string): boolean =>
	!/\.d\.[cm]?ts(\.map)?$/.test(file) && !["README.md", "tsdoc-metadata.json", "node_modules"].includes(basename(file));

/** Copy the CLI package at `from` to `to`, or throw when it cannot run on its own. */
export const copyOkfit = (from: string, to: string): string => {
	const manifest = JSON.parse(readFileSync(join(from, "package.json"), "utf8"));
	if (manifest.name !== "@okfit/cli") throw new Error(`${from} is not a built @okfit/cli package.`);
	const needed = Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies });
	if (needed.length > 0) {
		throw new Error(
			`@okfit/cli ${manifest.version} is not self-contained: it needs ${needed.length} other packages (${needed.slice(0, 3).join(", ")}, ...), and the action installs nothing. Use a release that has no dependencies, or set OKFIT_CLI_DIR to the directory of a built package that has none.`,
		);
	}
	if (!existsSync(join(from, "THIRD_PARTY_LICENSES.txt"))) {
		throw new Error(
			`@okfit/cli ${manifest.version} has no THIRD_PARTY_LICENSES.txt, which must go with the code it bundles.`,
		);
	}
	rmSync(to, { recursive: true, force: true });
	cpSync(from, to, { recursive: true, filter: (file) => file === from || isRuntimeFile(file) });
	// An installed program is executable on some systems only. Node runs these files, so one mode keeps `dist` the same everywhere.
	for (const entry of readdirSync(to, { recursive: true, withFileTypes: true })) {
		if (entry.isFile()) chmodSync(join(entry.parentPath, entry.name), 0o644);
	}
	return manifest.version;
};

if (import.meta.main) {
	const given = process.env.OKFIT_CLI_DIR;
	const from = given ? resolve(given) : dirname(createRequire(import.meta.url).resolve("@okfit/cli/package.json"));
	try {
		console.log(`Copied okfit ${copyOkfit(from, resolve("dist/okfit"))} into dist/okfit`);
	} catch (error) {
		console.error(error instanceof Error ? error.message : error);
		process.exitCode = 1;
	}
}
