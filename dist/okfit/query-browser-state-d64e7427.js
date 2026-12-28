import { Fmt, UntrustedText } from "./Viewport-f02694fd.js";
import { DateTimeUtcFromString, String, check, decodeTo, encodeSync, makeFilter, transform } from "./Schema-bf825bef.js";
import { oneLine } from "./text-a6876936.js";

// ../core/src/Timestamp.ts
const OFFSET_RE = /(?:Z|[+-]\d{2}:\d{2})$/u;
const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/u;
const isCalendarDay = (value) => {
	const [year, month, day] = value.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};
const ZERO_MILLIS = /\.000(?=Z$)/;
/**
* ISO 8601 string with an explicit offset (`Z`, `+hh:mm` or `-hh:mm`) to `DateTime.Utc`.
* A date-only `YYYY-MM-DD` value (OKF 0.3 section 5) reads as the start of that day in UTC; an impossible
* calendar day fails. Offset-less date-times fail before parsing and are reported as `value-malformed`.
* Encoding always writes a date-time: `2026-03-01T08:00:00Z` for a whole second, non-zero milliseconds kept.
* @public
*/
const Timestamp = String.pipe(check(makeFilter((value) => OFFSET_RE.test(value) || DATE_ONLY_RE.test(value) && isCalendarDay(value) || "Expected an ISO 8601 timestamp with an explicit offset (Z, +hh:mm or -hh:mm) or a calendar date (YYYY-MM-DD)")), decodeTo(String, transform({
	decode: (value) => DATE_ONLY_RE.test(value) ? `${value}T00:00:00Z` : value,
	encode: (iso) => iso.replace(ZERO_MILLIS, "")
})), decodeTo(DateTimeUtcFromString));

// src/render/query.ts
/**
* One line per concept: `<id>  <status>  <trust>  <type>  <title>`. The trust
* cell is `drifted` when the concept's human verification no longer binds,
* otherwise its tier, with `,code-changed` appended when a file it cites changed since, and `,stale` appended once `stale_after` has passed, or
* `,malformed-stale_after` (one token) when `stale_after` cannot be read. A
* `fresh` or `unknown` staleness appends nothing. `items` arrive already sorted
* by id (`ConceptQuery.list`), so this never re-sorts.
*
* @internal
*/
const humanQueryList = (items) => items.map((item) => {
	const mark = item.stale ? ",stale" : item.staleness === "malformed" ? ",malformed-stale_after" : "";
	const trust = `${item.integrity === "drifted" ? "drifted" : item.tier}${item.cited === "changed" ? ",code-changed" : ""}${mark}`;
	return `${item.id}  ${statusText(item)}  ${trust}  ${item.type}  ${item.title}`;
});
/** The status as text: `unknown(<raw>)` for a status outside the vocabulary, else the status. @internal */
const statusText = (summary) => summary.status === "unknown" && summary.raw_status !== null ? `unknown(${summary.raw_status})` : summary.status;
const integrityLine = (summary, drift) => {
	if (summary.integrity !== "drifted") return `integrity: ${summary.integrity}`;
	if (drift === null) return "integrity: drifted";
	const edit = drift.edited_by === null || drift.edited_at === null ? "" : `; edited by ${drift.edited_by} at ${drift.edited_at}`;
	return `integrity: drifted (${drift.reason}${edit})`;
};
/** `cited code: <state>`, with the cited values whose files changed; no line when there is nothing to say of any file. */
const citedLines = ({ cited }, changed) => cited === "none" ? [] : [`cited code: ${cited}${changed.length === 0 ? "" : ` (${changed.map((value) => UntrustedText.line(value)).join(", ")})`}`];
/**
* `<N> concepts in <root>` (`1 concept` for one) — the one-line stderr summary.
*
* @internal
*/
const queryListSummary = (total, root) => `${total} ${total === 1 ? "concept" : "concepts"} in ${root}`;
/**
* The bare id, then `key: value` lines (including `staleness:`, the same word
* the JSON carries: `fresh`, `stale`, `unknown` or `malformed`), one `verified:`
* line per attestation, then the outgoing links.
*
* @internal
*/
const humanQueryGet = (input) => {
	const { summary } = input;
	return [
		summary.id,
		`type: ${summary.type}`,
		`title: ${summary.title}`,
		`status: ${statusText(summary)}`,
		...input.replacement === void 0 || input.replacement === null ? [] : [`replacement: ${input.replacement}`],
		`tier: ${summary.tier}`,
		integrityLine(summary, input.drift),
		...citedLines(summary, input.changed ?? []),
		`staleness: ${summary.staleness}`,
		`tags: ${summary.tags.length === 0 ? "(none)" : summary.tags.join(", ")}`,
		`path: ${summary.path}`,
		...input.verified.map((entry) => `verified: ${entry.by} at ${encodeSync(Timestamp)(entry.at)}`),
		"links:",
		...input.links.length === 0 ? ["  (none)"] : input.links.map((link) => {
			const detail = [
				link.kind,
				link.source,
				...link.field === void 0 ? [] : [link.field]
			].join(", ");
			return `  -> ${link.to} (${detail})`;
		})
	];
};
/**
* `outgoing:` then `incoming:`, each a list of `->`/`<-` lines or `(none)`.
*
* @internal
*/
const humanQueryNeighbors = (input) => {
	const name = (n) => n.bundle === void 0 || n.bundle === input.bundle ? n.id : `${n.bundle}:${n.id}`;
	return [
		"outgoing:",
		...input.outgoing.length === 0 ? ["  (none)"] : input.outgoing.map((n) => `  -> ${name(n)} (${n.kind})`),
		"incoming:",
		...input.incoming.length === 0 ? ["  (none)"] : input.incoming.map((n) => `  <- ${name(n)} (${n.kind})`)
	];
};

// src/commands/query-browser-state.ts
/**
* The key a row, its detail and a selection go by: the id, or the bundle and the id when the browser spans bundles (two
* bundles may hold one id). A bundle name never holds a NUL, so the pair cannot be confused with another.
*/
const rowKey = (row) => row.bundle === void 0 ? row.id : `${row.bundle}\u0000${row.id}`;
/** The rows that pass the filters, in the order given. */
const filterRows = (rows, filters) => rows.filter((row) => (filters.type === null || row.type === filters.type) && (filters.tag === null || row.tags.includes(filters.tag)));
/** Rows grouped into one section per type, in order of first appearance; the order within a type is kept. */
const groupByType = (rows) => {
	const byType = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const group = byType.get(row.type);
		if (group === void 0) byType.set(row.type, [row]);
		else group.push(row);
	}
	return [...byType].map(([type, group]) => ({
		type,
		rows: group
	}));
};
/**
* Rows grouped by bundle, in order of first appearance, each with its type sections. Rows that name no bundle (a browser
* over one bundle) are one group with no bundle.
*/
const groupByBundle = (rows) => {
	const byBundle = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const group = byBundle.get(row.bundle);
		if (group === void 0) byBundle.set(row.bundle, [row]);
		else group.push(row);
	}
	return [...byBundle].map(([bundle, group]) => ({
		bundle,
		groups: groupByType(group)
	}));
};
/** The rows the list shows, top to bottom: filtered, then grouped by bundle and, within one, by type. */
const visibleRows = (data, filters) => groupByBundle(filterRows(data.rows, filters)).flatMap((bundle) => bundle.groups.flatMap((group) => group.rows));
const sortedUnique = (values) => [...new Set(values)].sort();
/** Every type in the bundle, sorted. */
const typeOptions = (rows) => sortedUnique(rows.map((row) => row.type));
/** Every tag in the bundle, sorted. */
const tagOptions = (rows) => sortedUnique(rows.flatMap((row) => row.tags));
/** The next value after `current` in `[null, ...options]`, wrapping back to `null` (no filter). */
const cycle = (current, options) => {
	if (options.length === 0) return null;
	if (current === null) return options[0] ?? null;
	const index = options.indexOf(current);
	return index === -1 || index === options.length - 1 ? null : options[index + 1] ?? null;
};
/** The key of the row a neighbour is: see {@link rowKey}. */
const neighbourKey = (neighbour) => rowKey(neighbour);
/** A neighbours tab's entries: outgoing first, then incoming. */
const neighbourEntries = (detail) => detail === void 0 ? [] : [...detail.outgoing, ...detail.incoming];
/** The state to open with: the first visible concept selected, on the detail tab. */
const browserInit = (data, page = 10) => ({
	data,
	type: null,
	tag: null,
	current: visibleRowKeys(data, {
		type: null,
		tag: null
	})[0],
	tab: "detail",
	scroll: 0,
	neighbour: 0,
	page
});
const visibleRowKeys = (data, filters) => visibleRows(data, filters).map(rowKey);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const select = (state, id) => id === state.current ? state : {
	...state,
	current: id,
	scroll: 0,
	neighbour: 0
};
/** After the filters change: keep the selection when it still passes, else take the first row that does. */
const refilter = (state, filters) => {
	const visible = visibleRowKeys(state.data, filters);
	const keep = visible.some((key) => key === state.current);
	return select({
		...state,
		...filters
	}, keep ? state.current : visible[0]);
};
/**
* One key's effect on the browser. Pure: the screen steps from the state it
* last produced, so several keys from one read each see the one before.
*/
const browserStep = (state, action) => {
	if (typeof action === "object") switch (action._tag) {
		case "tab": return action.tab === state.tab ? state : {
			...state,
			tab: action.tab
		};
		case "scroll": return {
			...state,
			scroll: clamp(state.scroll + action.by, 0, Math.max(0, action.max))
		};
		case "neighbour": {
			const count = neighbourEntries(state.current === void 0 ? void 0 : state.data.details.get(state.current)).length;
			return {
				...state,
				neighbour: clamp(state.neighbour + action.by, 0, Math.max(0, count - 1))
			};
		}
		case "resize": return action.page === state.page ? state : {
			...state,
			page: Math.max(1, action.page)
		};
	}
	switch (action) {
		case "up":
		case "down":
		case "home":
		case "end":
		case "pageup":
		case "pagedown": {
			const visible = visibleRowKeys(state.data, state);
			if (visible.length === 0) return state;
			const at = Math.max(0, state.current === void 0 ? -1 : visible.indexOf(state.current));
			const target = action === "up" ? at - 1 : action === "down" ? at + 1 : action === "home" ? 0 : action === "end" ? visible.length - 1 : action === "pageup" ? at - state.page : at + state.page;
			return select(state, visible[clamp(target, 0, visible.length - 1)]);
		}
		case "cycleType": return refilter(state, {
			type: cycle(state.type, typeOptions(state.data.rows)),
			tag: state.tag
		});
		case "cycleTag": return refilter(state, {
			type: state.type,
			tag: cycle(state.tag, tagOptions(state.data.rows))
		});
		case "clearFilters": return refilter(state, {
			type: null,
			tag: null
		});
		case "follow": {
			if (state.tab !== "neighbours" || state.current === void 0) return state;
			const target = neighbourEntries(state.data.details.get(state.current))[state.neighbour];
			if (target === void 0 || !state.data.details.has(neighbourKey(target))) return state;
			const shown = visibleRowKeys(state.data, state).some((key) => key === neighbourKey(target));
			return select(shown ? state : {
				...state,
				type: null,
				tag: null
			}, neighbourKey(target));
		}
	}
};
/**
* The body as display lines at most `width` cells wide: each source line
* sanitised, then wrapped at spaces (a word wider than `width` stays whole,
* and the viewport clips it).
*/
const wrapBody = (body, width) => {
	const limit = Math.max(8, width);
	const out = [];
	for (const source of body.replace(/\s+$/, "").split(/\r?\n/)) {
		const line = Fmt.sanitize(source).replace(/\t/g, "  ");
		if (Fmt.width(line) <= limit) {
			out.push(line);
			continue;
		}
		const indent = /^\s*/.exec(line)?.[0] ?? "";
		let current = "";
		for (const word of line.trim().split(/\s+/)) {
			const next = current === "" ? `${indent}${word}` : `${current} ${word}`;
			if (current !== "" && Fmt.width(next) > limit) {
				out.push(current);
				current = `${indent}${word}`;
			} else current = next;
		}
		out.push(current);
	}
	return out;
};
/** The frontmatter-free body of a concept's markdown source. */
const bodyOf = (source) => {
	const match = /^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);
	return (match === null ? source : source.slice(match[0].length)).replace(/^\s*\n/, "");
};
const MAX_VERIFIED = 3;
/**
* The list row's trailing markers: `drifted`, `code changed`, `stale` and `malformed stale_after`, two spaces apart.
*
* @internal
*/
const markers = (summary) => [
	...summary.integrity === "drifted" ? ["drifted"] : [],
	...summary.cited === "changed" ? ["code changed"] : [],
	...summary.stale ? ["stale"] : [],
	...summary.staleness === "malformed" ? ["malformed stale_after"] : []
].join("  ");
/** The detail pane's header lines (sanitised): title, id and type, description, trust, tags, verified entries. */
const detailHeader = (detail) => {
	const { summary } = detail;
	const shown = detail.verified.slice(0, MAX_VERIFIED);
	const more = detail.verified.length - shown.length;
	return [
		oneLine(summary.title),
		oneLine(`${summary.bundle === void 0 ? "" : `${summary.bundle}: `}${summary.id}  (${summary.type})`),
		...summary.description === null ? [] : [oneLine(summary.description)],
		oneLine(`status: ${statusText(summary)}  tier: ${summary.tier}  integrity: ${summary.integrity}${summary.cited === "none" ? "" : `  cited code: ${summary.cited}`}  staleness: ${summary.staleness}`),
		oneLine(`tags: ${summary.tags.length === 0 ? "(none)" : summary.tags.join(", ")}`),
		...shown.map((entry) => oneLine(`verified: ${entry.by} at ${entry.at}`)),
		...more > 0 ? [`verified: +${more} more`] : []
	];
};

export { Timestamp, bodyOf, browserInit, browserStep, detailHeader, groupByBundle, humanQueryGet, humanQueryList, humanQueryNeighbors, markers, neighbourEntries, neighbourKey, queryListSummary, rowKey, visibleRows, wrapBody };