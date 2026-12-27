import { GitHubMarkdown } from "@effected/github-actions";
import type { Bundle, Counts, Finding, Report } from "./report.js";
import { countOf } from "./report.js";
import { count, visible } from "./text.js";

/** GitHub refuses a summary over 1 MiB, so the lists stop well before it. */
const LIST_LIMIT = 128 * 1024;

export interface SummaryInput {
	readonly report: Report;
	readonly findings: ReadonlyArray<Finding>;
	readonly counts: Counts;
	readonly failed: boolean;
	/** Which okfit ran, as a sentence. */
	readonly ran: string;
	/** The most bytes each list may take. */
	readonly limit?: number;
}

const code = (text: string) => GitHubMarkdown.code(visible(text));
const prose = (text: string) => GitHubMarkdown.text(visible(text));

export const totals = (counts: Counts): string =>
	`${count(counts.errors, "error")}, ${count(counts.warnings, "warning")}, ${counts.info} info`;

/** The items that fit in `limit` bytes, from the first, and how many are left out. */
const upTo = <A>(items: ReadonlyArray<A>, limit: number, sizeOf: (item: A) => string) => {
	let used = 0;
	const end = items.findIndex((item) => {
		used += Buffer.byteLength(sizeOf(item));
		return used > limit;
	});
	const kept = end === -1 ? items : items.slice(0, end);
	return { kept, omitted: items.length - kept.length };
};

const secrets = (bundle: Bundle): string => {
	if (bundle.secrets?.checked === true) return "checked";
	const reason =
		bundle.secrets === undefined
			? bundle.state === "present"
				? "the check is off, or this okfit does not report it"
				: undefined
			: (bundle.secrets.reason ?? undefined);
	return reason === undefined ? "not checked" : `not checked: ${prose(reason)}`;
};

const cells = (counts: Counts) => [String(counts.errors), String(counts.warnings), String(counts.info)];

const bundleRow = (bundle: Bundle, counts: Counts): ReadonlyArray<string> => [
	code(bundle.name),
	code(bundle.path),
	bundle.reason === undefined ? prose(bundle.state) : `${prose(bundle.state)}: ${prose(bundle.reason)}`,
	String(bundle.concepts),
	...cells(counts),
	secrets(bundle),
];

const bundleTable = ({ report }: SummaryInput, limit: number): ReadonlyArray<string> => {
	const byBundle = Map.groupBy(report.diagnostics, (one) => one.bundle);
	const rows = report.bundles.map((bundle) => bundleRow(bundle, countOf(byBundle.get(bundle.name) ?? [])));
	const project = byBundle.get(undefined);
	if (project !== undefined) rows.push(["(project)", "", "", "", ...cells(countOf(project)), ""]);
	const { kept, omitted } = upTo(rows, limit, (row) => row.join(" | "));
	return [
		GitHubMarkdown.table(["Bundle", "Directory", "State", "Concepts", "Errors", "Warnings", "Info", "Secrets"], kept),
		...(omitted === 0 ? [] : [`${count(omitted, "more row")} left out here.`]),
	];
};

const findingItem = ({ diagnostic }: Finding): string => {
	const { range, severity, message } = diagnostic;
	const line = range === undefined ? "" : `, line ${range.line + 1}`;
	return `**${severity}**${line}: ${prose(message)} (${code(diagnostic.code)})`;
};

/** The findings under a heading for each file. They come errors first, so what does not fit is the least severe. */
const findingList = ({ findings }: SummaryInput, limit: number): ReadonlyArray<string> => {
	if (findings.length === 0) return [];
	const heading = (place: string) => GitHubMarkdown.heading(code(place), 4);
	const { kept, omitted } = upTo(findings, limit, (finding) => heading(finding.place) + findingItem(finding));
	return [
		GitHubMarkdown.heading("Findings", 3),
		...[...Map.groupBy(kept, ({ place }) => place)].flatMap(([place, group]) => [
			heading(place),
			GitHubMarkdown.list(group.map(findingItem)),
		]),
		...(omitted === 0
			? []
			: [
					`${count(omitted, "more finding")} left out here. The JSON report (the output ${GitHubMarkdown.code("report")}) has them all.`,
				]),
	];
};

/** The job summary. Every name, path and message in it is made inert, because a pull request can write them. */
export const renderSummary = (input: SummaryInput): string => {
	const { report, counts, failed, ran, limit = LIST_LIMIT } = input;
	const nothing = report.bundles.length === 0 && report.diagnostics.length === 0;
	return [
		GitHubMarkdown.heading(failed ? "okfit: failed" : "okfit: passed"),
		nothing ? "There is no OKF bundle in this project, so there was nothing to check." : `${totals(counts)}.`,
		prose(ran),
		...(nothing ? [] : bundleTable(input, limit)),
		...findingList(input, limit),
		"",
	].join("\n\n");
};
