import { readdirSync } from "node:fs";
import path from "node:path";
import type { Path } from "effect";
import { describe, expect, it } from "vitest";
import { copyOkfit } from "../../lib/scripts/copy-okfit.ts";
import type { Diagnostic, Report } from "../../src/report.js";
import { countOf, fails, locate, readReport } from "../../src/report.js";
import { renderSummary } from "../../src/summary.js";
import { visible } from "../../src/text.js";
import { reportOf } from "../utils/projects.js";
import { repository } from "../utils/runner.js";

// `locate` uses only the pure functions Node's `path` and Effect's `Path` share.
const paths = path as unknown as Path.Path;

const finding = (fields: Partial<Diagnostic>): Diagnostic => ({
	file: "a.md",
	code: "stale",
	severity: "warning",
	message: "Old",
	bundle: "okf",
	...fields,
});

const projectFinding = (file: string): Diagnostic => {
	const { bundle: _, ...rest } = finding({ file });
	return rest;
};

const report = (fields: Partial<Report>): Report => {
	const read = readReport(reportOf(fields));
	if (typeof read === "string") throw new Error(read);
	return read;
};

const bundle = (name: string, at: string) => ({ name, path: at, state: "present", concepts: 1 });

const filesOf = (workspace: string, fields: Partial<Report>) =>
	locate(paths, workspace, report(fields)).map(({ file, place }) => file ?? place);

describe("locate", () => {
	it("goes through the bundle's directory and puts errors first", () => {
		const diagnostics = [
			finding({ file: "x/i.md", severity: "info" }),
			finding({ file: "w.md" }),
			finding({ file: "e.md", severity: "error" }),
		];
		expect(filesOf("/project", { diagnostics })).toEqual(["okf/e.md", "okf/w.md", "okf/x/i.md"]);
		expect(filesOf("/", { diagnostics })[0]).toBe("project/okf/e.md");
	});

	it("resolves each of several bundles, and the project's own findings, from the project root", () => {
		const fields = {
			root: "/w/site",
			bundles: [bundle("one", "docs/one"), bundle("two", "../two"), bundle("far", "../../far")],
			diagnostics: [
				finding({ bundle: "one" }),
				finding({ bundle: "two" }),
				finding({ bundle: "far" }),
				projectFinding("okfit.local.toml"),
			],
		};
		expect(filesOf("/w", fields)).toEqual(["site/docs/one/a.md", "two/a.md", "a.md", "site/okfit.local.toml"]);
		expect(locate(paths, "/w", report(fields))[2]?.file).toBeUndefined();
	});

	it("finds the project root from the one bundle's directory, or gives no file", () => {
		const diagnostics = [projectFinding("okfit.local.toml")];
		expect(locate(paths, "/", report({ diagnostics }))[0]?.file).toBe("project/okfit.local.toml");
		const outside = report({ diagnostics, bundles: [bundle("okf", "../okf")] });
		expect(locate(paths, "/", outside)[0]?.file).toBeUndefined();
	});

	it("names the bundle or project for a finding with no file", () => {
		const diagnostics = [finding({ file: "" }), projectFinding("")];
		expect(filesOf("/", { diagnostics })).toEqual(["(bundle okf)", "(project)"]);
	});

	it("takes no path out of the workspace from a report", () => {
		expect(
			locate(paths, "/project", report({ diagnostics: [finding({ file: "../../etc/passwd" })] }))[0]?.file,
		).toBeUndefined();
	});
});

describe("fails", () => {
	const counts = (errors: number, warnings: number) => ({ errors, warnings, info: 5 });
	it.each([
		["error", 1, 0, true],
		["error", 0, 1, false],
		["warning", 0, 1, true],
		["warning", 1, 0, true],
		["warning", 0, 0, false],
		["never", 1, 1, false],
	] as const)("%s with %i errors and %i warnings: %s", (failOn, errors, warnings, expected) => {
		expect(fails(counts(errors, warnings), failOn)).toBe(expected);
	});
});

describe("visible", () => {
	it("keeps ordinary text and spells what hides or breaks a line", () => {
		expect(visible('Link "a\\b" über é 🎉')).toBe('Link "a\\b" über é 🎉');
		expect(visible("a\r\nb\u202Ec\u200Bd\u00A0e\u0007")).toBe("a\\r\\nb\\u202ec\\u200bd\\u00a0e\\u0007");
	});
});

describe("renderSummary", () => {
	const render = (fields: Partial<Report>, limit?: number) => {
		const made = report(fields);
		return renderSummary({
			report: made,
			findings: locate(paths, "/project", made),
			counts: countOf(made.diagnostics),
			failed: false,
			ran: "Checked.",
			...(limit === undefined ? {} : { limit }),
		});
	};

	it("never says a bundle is clean of secrets that were not looked for", () => {
		const secrets = (value: object) => render({ bundles: [{ ...bundle("okf", "okf"), ...value }] });
		expect(secrets({ secrets: { checked: true, reason: null } })).toContain("| checked |");
		expect(secrets({ secrets: { checked: false, reason: "no SDK" } })).toContain("| not checked: no SDK |");
		expect(secrets({})).toContain("| not checked: the check is off, or this okfit does not report it |");
		expect(secrets({ state: "not-mounted", reason: "gone" })).toContain("not-mounted: gone");
	});

	it("keeps the full counts and says how many findings are left out", () => {
		const diagnostics = Array.from({ length: 5000 }, (_, index) => finding({ file: `${index}.md` }));
		const text = render({ diagnostics });
		expect(Buffer.byteLength(text)).toBeLessThan(256 * 1024);
		expect(text).toContain("5000 warnings");
		const listed = text.match(/^- /gm)?.length ?? 0;
		expect(listed).toBeGreaterThan(100);
		expect(text).toContain(`${5000 - listed} more findings left out here.`);
	});

	it("lists every finding that fits and none that does not", () => {
		const diagnostics = [finding({}), finding({ message: "x".repeat(500) })];
		expect(render({ diagnostics })).not.toContain("left out");
		expect(render({ diagnostics }, 300)).toContain("1 more finding left out here.");
	});
});

describe("copyOkfit", () => {
	const files = (manifest: object) => ({
		"cli/package.json": JSON.stringify({ name: "@okfit/cli", version: "1.0.0", ...manifest }),
		"cli/THIRD_PARTY_LICENSES.txt": "MIT",
		"cli/main.js": "",
		"cli/main.d.ts": "",
		"cli/bin/okfit.js": "",
	});

	it("copies the runtime files and the licences", () => {
		const directory = repository(files({}));
		expect(copyOkfit(path.join(directory, "cli"), path.join(directory, "to"))).toBe("1.0.0");
		expect(readdirSync(path.join(directory, "to")).sort()).toEqual([
			"THIRD_PARTY_LICENSES.txt",
			"bin",
			"main.js",
			"package.json",
		]);
	});

	it("refuses a CLI that needs other packages, or has no licences", () => {
		const directory = repository(files({ dependencies: { effect: "4" } }));
		const copy = (from: string) => () => copyOkfit(from, path.join(directory, "to"));
		expect(copy(path.join(directory, "cli"))).toThrow("@okfit/cli 1.0.0 is not self-contained: it needs 1 other");
		const { "cli/THIRD_PARTY_LICENSES.txt": _, ...unlicensed } = files({});
		expect(copy(path.join(repository(unlicensed), "cli"))).toThrow("has no THIRD_PARTY_LICENSES.txt");
	});
});
