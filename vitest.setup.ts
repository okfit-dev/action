import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, realpathSync, rmSync, symlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { copyOkfit } from "./lib/scripts/copy-okfit.ts";

/** Put the okfit under test beside the built action, as `pnpm build` does. */
const placeOkfit = (to: string): void => {
	const given = process.env.OKFIT_CLI_DIR;
	copyOkfit(given ? resolve(given) : dirname(createRequire(import.meta.url).resolve("@okfit/cli/package.json")), to);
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
