import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { ActionManifest } from "@effected/github-actions";
import { NodeSyncFileSystem } from "@effected/memfs/node-sync";
import { Effect, Result } from "effect";
import { onTestFinished } from "vitest";

export const manifest = Effect.runSync(
	ActionManifest.read("action.yml").pipe(Effect.provide(NodeSyncFileSystem.layer)),
);

export const addFiles = (directory: string, files: Readonly<Record<string, string>>): void => {
	for (const [file, text] of Object.entries(files)) {
		mkdirSync(dirname(join(directory, file)), { recursive: true });
		writeFileSync(join(directory, file), text);
	}
};

/** A temporary directory holding `files`, removed when the test ends. */
export const repository = (files: Readonly<Record<string, string>>): string => {
	const directory = realpathSync(mkdtempSync(join(tmpdir(), "okfit-repo-")));
	onTestFinished(() => rmSync(directory, { recursive: true, force: true }));
	addFiles(directory, files);
	return directory;
};

export interface Step {
	readonly status: number | null;
	readonly log: string;
	readonly summary: string;
	readonly outputs: Readonly<Record<string, string>>;
}

/** Read the runner's output file: `name<<DELIMITER`, the value, the delimiter. */
const readOutputs = (text: string): Record<string, string> =>
	Object.fromEntries([...text.matchAll(/^(.+?)<<(.+)\n([\s\S]*?)\n?\2$/gm)].map((match) => [match[1], match[3]]));

/** Run the built action over `workspace` as GitHub's runner does. */
export const runAction = (
	workspace: string,
	inputs: Readonly<Record<string, string>> = {},
	env: Readonly<Record<string, string>> = {},
): Step => {
	const temp = realpathSync(mkdtempSync(join(tmpdir(), "okfit-runner-")));
	onTestFinished(() => rmSync(temp, { recursive: true, force: true }));
	const file = (name: string) => {
		writeFileSync(join(temp, name), "");
		return join(temp, name);
	};
	const files = { GITHUB_OUTPUT: file("output"), GITHUB_STEP_SUMMARY: file("summary"), GITHUB_STATE: file("state") };
	const ran = spawnSync(process.execPath, [join(process.env.OKFIT_ACTION_TEST_DIST ?? "", "main.js")], {
		encoding: "utf8",
		env: {
			PATH: process.env.PATH,
			HOME: temp,
			GITHUB_ACTIONS: "true",
			GITHUB_EVENT_NAME: "pull_request",
			GITHUB_WORKSPACE: workspace,
			RUNNER_TEMP: temp,
			...files,
			...Result.getOrThrow(ActionManifest.runnerInputsStrict(manifest, inputs)),
			...env,
		},
	});
	return {
		status: ran.status,
		log: ran.stdout + ran.stderr,
		summary: readFileSync(files.GITHUB_STEP_SUMMARY, "utf8"),
		outputs: readOutputs(readFileSync(files.GITHUB_OUTPUT, "utf8")),
	};
};
