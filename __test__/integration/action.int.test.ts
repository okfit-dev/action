import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OUTPUT_NAMES } from "../../src/program.js";
import { brokenBundle, cleanBundle, installedOkfit, reportOf } from "../utils/projects.js";
import { addFiles, repository, runAction } from "../utils/runner.js";

const cli = (options: Partial<Parameters<typeof installedOkfit>[0]> = {}) =>
	installedOkfit({ at: "node_modules/@okfit/cli", stdout: reportOf({}), ...options });

describe("the built action", () => {
	it("passes a clean bundle and says which okfit ran", () => {
		const step = runAction(repository(cleanBundle()));
		expect(step.log).not.toContain("::error");
		expect(step.status).toBe(0);
		expect(step.outputs).toMatchObject({ errors: "0", warnings: "0", info: "0", "okfit-source": "bundled" });
		expect(Object.keys(step.outputs).sort()).toEqual([...OUTPUT_NAMES].sort());
		expect(step.outputs["okfit-version"]).toMatch(/^\d+\.\d+\.\d+$/);
		expect(step.summary).toContain("## okfit: passed");
		expect(step.summary).toContain("the copy in this action");
		expect(step.summary).toContain("not checked");
		const report = JSON.parse(readFileSync(step.outputs.report ?? "", "utf8"));
		expect(report.diagnostics).toEqual([]);
	});

	it("fails a broken bundle, with an annotation on each line", () => {
		const step = runAction(repository(brokenBundle()));
		expect(step.status).toBe(1);
		expect(step.outputs.errors).toBe("3");
		expect(step.outputs.warnings).toBe("2");
		expect(step.log).toContain(
			`::error title=okfit%3A required-key-missing,file=okf/modules/a.md,line=1,col=1::Required key "description" is missing`,
		);
		expect(step.log).toContain(
			`::warning title=okfit%3A broken-links,file=okf/modules/a.md,line=8,col=5::Link target "gone.md" does not exist in the bundle`,
		);
		expect(step.log.lastIndexOf("::error title")).toBeLessThan(step.log.indexOf("::warning title"));
		expect(step.log).toContain(
			"::error::Action failed: [OkfitError]: okfit found 3 errors, 2 warnings, 0 info (fail-on: error).",
		);
		expect(step.summary).toContain("## okfit: failed");
		expect(step.summary).toContain("#### `okf/modules/a.md`");
	});

	it("follows fail-on", () => {
		const errors = repository(brokenBundle());
		expect(runAction(errors, { "fail-on": "never" }).status).toBe(0);
		const files = cleanBundle();
		const warnings = repository({ ...files, "okf/project.md": `${files["okf/project.md"]}\nSee [gone](gone.md).\n` });
		const passed = runAction(warnings);
		expect(passed.outputs).toMatchObject({ errors: "0", warnings: "1" });
		expect(passed.status).toBe(0);
		expect(runAction(warnings, { "fail-on": "warning" }).status).toBe(1);
	});

	it("passes a repository with no bundle and says so", () => {
		const step = runAction(repository({ "README.md": "# Nothing\n" }));
		expect(step.status).toBe(0);
		expect(step.summary).toContain("There is no OKF bundle in this project");
	});

	it("names files from the workspace for a nested project, also from below its root", () => {
		const files = { ...brokenBundle("docs/site/okf"), "docs/site/okfit.toml": '[bundle]\npath = "okf"\n' };
		const workspace = repository({ ...files, "docs/site/sub/.keep": "" });
		expect(existsSync(join(workspace, "docs/site/okf/modules/a.md"))).toBe(true);
		for (const directory of ["docs/site", "docs/site/sub"]) {
			const step = runAction(workspace, { "working-directory": directory });
			expect(step.log).toContain("file=docs/site/okf/modules/a.md,line=8,col=5::");
			expect(step.summary).toContain("#### `docs/site/okf/modules/a.md`");
		}
	});

	it("reports each of several bundles", () => {
		const other = Object.fromEntries(
			Object.entries(brokenBundle("other/docs")).filter(([file]) => file !== "other/docs/project.md"),
		);
		const workspace = repository({
			...cleanBundle(),
			...other,
			"other/docs/okfit.toml": "",
			"okfit.toml":
				'[bundle]\npath = "okf"\n\n[bundles.other]\npath = "other/docs"\n\n[bundles.absent]\npath = "absent"\n',
		});
		const step = runAction(workspace);
		expect(step.log).toContain("file=other/docs/modules/a.md,");
		expect(step.summary).toMatch(/`okf`.*\| 0 +\| 0 +\| 0 /);
		expect(step.summary).toMatch(/`other`.*`other\/docs`/);
		expect(step.summary).toMatch(/`absent`.*not-mounted.*not checked/);
		const one = runAction(workspace, { bundle: "okf" });
		expect(one.status).toBe(0);
		expect(one.summary).not.toContain("`other`");
	});

	it("runs the project's own okfit, found directly or through @okfit/plugin", () => {
		const direct = runAction(repository({ ...cleanBundle(), ...cli() }));
		expect(direct.outputs).toMatchObject({ "okfit-source": "project", "okfit-version": "9.9.9" });
		expect(direct.summary).toContain("the one the project has installed");
		const carried = repository({
			...cleanBundle(),
			"node_modules/@okfit/plugin/package.json": '{ "name": "@okfit/plugin", "version": "1.0.0" }',
			...cli({ at: "node_modules/@okfit/plugin/node_modules/@okfit/cli", version: "8.8.8" }),
		});
		expect(runAction(carried, { okfit: "project" }).outputs["okfit-version"]).toBe("8.8.8");
		expect(runAction(carried, { okfit: "bundled" }).outputs["okfit-source"]).toBe("bundled");
	});

	it("fails when okfit: project finds none", () => {
		const step = runAction(repository(cleanBundle()), { okfit: "project" });
		expect(step.status).toBe(1);
		expect(step.log).toContain("::error::Action failed: [OkfitError]: okfit: project was asked for, but neither");
	});

	it.each(["pull_request_target", "workflow_run"])("never runs the project's okfit for %s", (event) => {
		const marker = "node_modules/@okfit/cli/ran";
		const workspace = repository({
			...cleanBundle(),
			...cli(),
			"node_modules/@okfit/cli/bin/okfit.js": `import { writeFileSync } from "node:fs"; writeFileSync(${JSON.stringify(marker)}, "");\n`,
		});
		const env = { GITHUB_EVENT_NAME: event };
		const auto = runAction(workspace, {}, env);
		expect(auto.status).toBe(0);
		expect(auto.outputs["okfit-source"]).toBe("bundled");
		expect(auto.summary).toContain("the only one that may run for");
		const refused = runAction(workspace, { okfit: "project" }, env);
		expect(refused.status).toBe(1);
		expect(refused.log).toContain(
			`::error::Action failed: [OkfitError]: okfit: project is not allowed for the event ${event}`,
		);
		expect(existsSync(join(workspace, marker))).toBe(false);
		runAction(workspace, {});
		expect(existsSync(join(workspace, marker))).toBe(true);
	});

	it.each([
		["a missing config", { config: "none.toml" }, "(exit 3): config path not found"],
		["an unknown bundle", { bundle: "nope" }, `(exit 64): unknown bundle "nope"`],
		["an option in an input", { config: "--fix" }, "(exit 3): config path not found"],
	])("fails with okfit's own message for %s, whatever fail-on says", (_, inputs, message) => {
		const step = runAction(repository(cleanBundle()), { ...inputs, "fail-on": "never" });
		expect(step.status).toBe(1);
		expect(step.log).toContain(message);
	});

	it.each([
		["no JSON", "oops", "okfit did not print a JSON report."],
		["an unknown schema", reportOf({ schema: 2 }), "a report with schema 2"],
		["a report without bundles", reportOf({ bundles: undefined }), "a report this action cannot read"],
	])("fails for %s", (_, stdout, message) => {
		const step = runAction(repository({ ...cleanBundle(), ...cli({ stdout }) }), { "fail-on": "never" });
		expect(step.status).toBe(1);
		expect(step.log).toContain(message);
		expect(step.log).toContain("okfit: bundled");
	});

	it("says what to do when Node.js is too old for the okfit", () => {
		const step = runAction(repository({ ...cleanBundle(), ...cli({ node: ">=99" }) }));
		expect(step.status).toBe(1);
		expect(step.log).toContain("needs Node.js >=99, and this runner runs actions with Node.js");
	});

	it("keeps the step's inputs, output files and the profile code variable from okfit", () => {
		const workspace = repository({
			...cleanBundle(),
			...cli(),
			"node_modules/@okfit/cli/bin/okfit.js": `import { writeFileSync } from "node:fs";
writeFileSync("env.json", JSON.stringify(Object.keys(process.env)));
process.stdout.write(${JSON.stringify(reportOf({}))});\n`,
		});
		runAction(workspace, {}, { ACTIONS_RUNTIME_TOKEN: "x", ["OKFIT_" + "TRUSTED_ROOTS"]: "/nowhere" });
		const names: ReadonlyArray<string> = JSON.parse(readFileSync(join(workspace, "env.json"), "utf8"));
		expect(names).toContain("GITHUB_WORKSPACE");
		expect(names.filter((name) => /^INPUT_|_OUTPUT$|SUMMARY|TOKEN|TRUSTED/.test(name))).toEqual([]);
	});

	it("refuses an input value it does not know and a directory that is not there", () => {
		const workspace = repository(cleanBundle());
		expect(runAction(workspace, { "fail-on": "info" }).log).toContain(
			'The input fail-on is "info". It must be one of: error, warning, never.',
		);
		expect(runAction(workspace, { "working-directory": "nope" }).log).toContain(
			'The working-directory "nope" does not exist.',
		);
	});

	it("lets no path or message in the report become a command, Markdown or hidden text", () => {
		const hostile =
			"x\n::error::owned\r%0A::set-output name=a::b ##[error]c <img src=x> **bold** | `tick` \u202Eevil\u200B";
		const workspace = repository(cleanBundle());
		const diagnostic = { file: hostile, code: hostile, message: hostile, severity: "error", bundle: "okf" };
		const stdout = reportOf({
			root: join(workspace, "okf"),
			diagnostics: [
				diagnostic,
				{ ...diagnostic, file: "a,b:c%0A.md", severity: "warning" },
				{ ...diagnostic, file: "", severity: "info" },
			],
		});
		addFiles(workspace, cli({ stdout }));
		const step = runAction(workspace);
		const commands = step.log.split(/\r\n|\r|\n/).filter((line) => /^\s*::(?!debug::)/.test(line));
		expect(commands).toHaveLength(4);
		expect(commands.filter((line) => line.startsWith("::error::"))).toEqual([
			"::error::Action failed: [OkfitError]: okfit found 1 error, 1 warning, 1 info (fail-on: error).",
		]);
		for (const text of [step.log, step.summary]) {
			expect(text).not.toMatch(/[\u202E\u200B\r]|##\[/);
			expect(text).toContain("\\u202eevil\\u200b");
		}
		expect(step.log).toContain("file=okf/a%2Cb%3Ac%250A.md::x\\n::error::owned\\r%250A::");
		const outsideCode = step.summary.replace(/``.*?``/g, "");
		expect(outsideCode).toContain("\\<img");
		expect(outsideCode).not.toMatch(/(?<!\\)<img|(?<!\\)\*\*bold|(?<!\\)`tick/);
		expect(step.summary.split("\n").filter((line) => line.startsWith("::"))).toEqual([]);
	});
});
