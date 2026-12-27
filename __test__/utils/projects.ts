import { join } from "node:path";

const front = (fields: string): string => `---\n${fields}\n---\n\n`;

/** A bundle with no finding, below `directory`. */
export const cleanBundle = (directory = "okf"): Record<string, string> => ({
	[join(directory, "index.md")]:
		`${front("okf_version: '0.3'\ntitle: Test\ndescription: A test bundle.")}# Project\n\n* [Thing](project.md) - A thing under test.\n`,
	[join(directory, "project.md")]:
		`${front("type: Project\ntitle: Thing\ndescription: A thing under test.\nstatus: draft")}# Thing\n\n## Purpose\n\nTests.\n\n## Boundaries\n\nNone.\n\n## Non-goals\n\nNone.\n`,
});

/** The clean bundle with a page that has errors on its first line and a warning on line 8. */
export const brokenBundle = (directory = "okf"): Record<string, string> => ({
	...cleanBundle(directory),
	[join(directory, "modules/index.md")]: "# Modules\n\n* [A](a.md)\n",
	[join(directory, "modules/a.md")]: `${front("type: Module\ntitle: A")}# A\n\nSee [gone](gone.md).\n`,
});

/** An installed package with an `okfit` that prints `report` and exits with `exit`. */
export const installedOkfit = (options: {
	readonly at: string;
	readonly version?: string;
	readonly stdout: string;
	readonly exit?: number;
	readonly node?: string;
}): Record<string, string> => ({
	[join(options.at, "package.json")]: JSON.stringify({
		name: "@okfit/cli",
		version: options.version ?? "9.9.9",
		type: "module",
		bin: { okfit: "bin/okfit.js" },
		engines: { node: options.node ?? ">=20" },
	}),
	[join(options.at, "bin/okfit.js")]:
		`process.stdout.write(${JSON.stringify(options.stdout)});\nprocess.exitCode = ${options.exit ?? 0};\n`,
});

/** A report as okfit prints it, for a project whose bundle is `<root>`. */
export const reportOf = (fields: Readonly<Record<string, unknown>>): string =>
	JSON.stringify({
		schema: 1,
		okfit_version: "9.9.9",
		root: "/project/okf",
		bundles: [{ name: "okf", path: "okf", state: "present", concepts: 1, secrets: { checked: true, reason: null } }],
		exit_code: 0,
		diagnostics: [],
		...fields,
	});
