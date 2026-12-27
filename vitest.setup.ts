import { execFileSync } from "node:child_process";
import {
	cpSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	realpathSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { copyOkfit } from "./lib/scripts/copy-okfit.ts";

/**
 * Put the okfit under test beside the built action, as `pnpm build` does.
 *
 * An installed CLI with dependencies cannot be copied, so then a package with its name and version starts the installed
 * one. That branch goes once the catalog has a self-contained release.
 */
const placeOkfit = (to: string): void => {
	const given = process.env.OKFIT_CLI_DIR;
	if (given) return void copyOkfit(resolve(given), to);
	const from = dirname(createRequire(import.meta.url).resolve("@okfit/cli/package.json"));
	const { dependencies, ...manifest } = JSON.parse(readFileSync(join(from, "package.json"), "utf8"));
	if (dependencies === undefined) return void copyOkfit(from, to);
	mkdirSync(join(to, "bin"), { recursive: true });
	writeFileSync(join(to, "package.json"), JSON.stringify(manifest));
	const real = pathToFileURL(join(realpathSync(from), manifest.bin.okfit)).href;
	writeFileSync(join(to, manifest.bin.okfit), `await import(${JSON.stringify(real)});\n`);
};

/** Build the action into a temporary directory, so a test run never touches `dist`. */
export const setup = (): (() => void) => {
	delete process.env.GITHUB_ACTIONS;
	for (const name of Object.keys(process.env)) if (name.startsWith("INPUT_")) delete process.env[name];

	const directory = realpathSync(mkdtempSync(join(tmpdir(), "okfit-action-")));
	for (const file of ["package.json", "effected.toml", "action.yml", "tsconfig.json", "src"]) {
		cpSync(file, join(directory, file), { recursive: true });
	}
	symlinkSync(resolve("node_modules"), join(directory, "node_modules"));
	execFileSync(resolve("node_modules/.bin/effected"), ["action", "build", "--quiet"], {
		cwd: directory,
		stdio: "pipe",
	});
	rmSync(join(directory, "node_modules"));
	placeOkfit(join(directory, "dist/okfit"));
	process.env.OKFIT_ACTION_TEST_DIST = join(directory, "dist");
	return () => rmSync(directory, { recursive: true, force: true });
};
