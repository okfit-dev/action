import type { Path } from "effect";
import { Option, Schema } from "effect";
import type { FailOn } from "./inputs.js";

const Severity = Schema.Literals(["error", "warning", "info"]);
export type Severity = typeof Severity.Type;

/** A finding. `file` is relative to its bundle's directory, and empty for one about the whole bundle or project. */
export const Diagnostic = Schema.Struct({
	file: Schema.String,
	code: Schema.String,
	severity: Severity,
	message: Schema.String,
	/** Zero-based. */
	range: Schema.optionalKey(Schema.Struct({ line: Schema.Number, character: Schema.Number })),
	bundle: Schema.optionalKey(Schema.String),
});
export type Diagnostic = typeof Diagnostic.Type;

export const Bundle = Schema.Struct({
	name: Schema.String,
	/** Relative to the project root okfit found, which may be a parent of `working-directory`. */
	path: Schema.String,
	state: Schema.String,
	reason: Schema.optionalKey(Schema.String),
	concepts: Schema.Number,
	secrets: Schema.optionalKey(Schema.Struct({ checked: Schema.Boolean, reason: Schema.NullOr(Schema.String) })),
});
export type Bundle = typeof Bundle.Type;

/** The parts of `okfit validate --format json` this action reads. */
export const Report = Schema.Struct({
	schema: Schema.Literal(1),
	okfit_version: Schema.String,
	/** The bundle's directory when the report has one bundle, else the project root. */
	root: Schema.String,
	bundles: Schema.Array(Bundle),
	diagnostics: Schema.Array(Diagnostic),
});
export type Report = typeof Report.Type;

/** What okfit prints in place of a report when it could not make one. */
const Failure = Schema.Struct({ error: Schema.Struct({ message: Schema.String }) });

const parseJson = Schema.decodeUnknownOption(Schema.fromJsonString(Schema.Unknown));
const asFailure = Schema.decodeUnknownOption(Failure);
const asReport = Schema.decodeUnknownOption(Report);
const asVersioned = Schema.decodeUnknownOption(Schema.Struct({ schema: Schema.Unknown }));

/** okfit's own account of why there is no report, if it printed one. */
export const failureMessage = (stdout: string): Option.Option<string> =>
	parseJson(stdout).pipe(
		Option.flatMap(asFailure),
		Option.map(({ error }) => error.message),
	);

/** The report in okfit's output, or why it cannot be used. */
export const readReport = (stdout: string): Report | string => {
	const json = parseJson(stdout);
	if (Option.isNone(json)) return "okfit did not print a JSON report.";
	const report = asReport(json.value);
	if (Option.isSome(report)) return report.value;
	const versioned = asVersioned(json.value);
	return Option.isSome(versioned) && versioned.value.schema !== 1
		? `okfit printed a report with schema ${JSON.stringify(versioned.value.schema)}, and this action reads schema 1.`
		: "okfit printed a report this action cannot read.";
};

export interface Counts {
	readonly errors: number;
	readonly warnings: number;
	readonly info: number;
}

export const countOf = (diagnostics: ReadonlyArray<Diagnostic>): Counts => {
	const of = (severity: Severity) => diagnostics.filter((one) => one.severity === severity).length;
	return { errors: of("error"), warnings: of("warning"), info: of("info") };
};

export const fails = (counts: Counts, failOn: FailOn): boolean =>
	failOn !== "never" && (counts.errors > 0 || (failOn === "warning" && counts.warnings > 0));

/** A finding and where it is. */
export interface Finding {
	readonly diagnostic: Diagnostic;
	/** Where to look, for a person: a path, `(bundle <name>)` or `(project)`. Untrusted text. */
	readonly place: string;
	/** The path from the workspace, or undefined when there is no file or it is outside the workspace. */
	readonly file: string | undefined;
}

const RANK: Record<Severity, number> = { error: 0, warning: 1, info: 2 };

const inWorkspace = (file: string) => ({ place: file, file });

/**
 * Every finding with its path from the workspace, errors first. okfit names a file from its bundle's directory, so the
 * path goes through the bundle and the project root okfit found.
 */
export const locate = (path: Path.Path, workspace: string, report: Report): ReadonlyArray<Finding> => {
	const sole = report.bundles.length === 1 ? report.bundles[0] : undefined;
	const directories = new Map(
		report.bundles.map((bundle) => [
			bundle.name,
			sole === undefined ? path.resolve(report.root, bundle.path) : report.root,
		]),
	);
	// With one bundle the report does not name the project root, so it is what is left of the bundle's directory.
	const suffix = sole === undefined ? "" : path.sep + path.normalize(sole.path);
	const projectRoot =
		suffix === "" ? report.root : report.root.endsWith(suffix) ? report.root.slice(0, -suffix.length) : undefined;
	const place = (diagnostic: Diagnostic): Omit<Finding, "diagnostic"> => {
		const { file, bundle } = diagnostic;
		if (file === "") return { place: bundle === undefined ? "(project)" : `(bundle ${bundle})`, file: undefined };
		const directory = bundle === undefined ? projectRoot : directories.get(bundle);
		if (directory === undefined) return { place: file, file: undefined };
		const relative = path.relative(workspace, path.resolve(directory, file));
		const outside = relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative);
		return outside ? { place: file, file: undefined } : inWorkspace(relative.split(path.sep).join("/"));
	};
	return report.diagnostics
		.map((diagnostic) => ({ diagnostic, ...place(diagnostic) }))
		.sort((a, b) => RANK[a.diagnostic.severity] - RANK[b.diagnostic.severity]);
};
