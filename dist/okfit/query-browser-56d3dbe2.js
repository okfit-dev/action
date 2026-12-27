import { __toESM } from "./rolldown-runtime-1b6cd553.js";
import { Fmt, KeyHelp, KeyTable, Styled, Viewport, inkModules, lineText, useGlyphs, useKeys, useTerminalSize, useTheme } from "./Viewport-abe915e0.js";
import { Box, Text } from "./build-5cc29246.js";
import { require_react } from "./react-193e6ae1.js";
import { oneLine } from "./text-a6876936.js";
import { browserInit, browserStep, detailHeader, groupByBundle, markers, neighbourEntries, neighbourKey, rowKey, visibleRows, wrapBody } from "./query-browser-state-d64e7427.js";
import { require_jsx_runtime } from "./jsx-runtime-e65e806d.js";

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.0_@effected+env@0.16.0_effect@4.2.2__@effected+glob@0.28.0_effec_018a0c6a084ad735fd2f9a7fda6074b9/node_modules/@effected/cli-kit/ui/Tabs.js
const step = (index, count, action) => {
	if (count <= 0) return index;
	if (action === "prev") return (index - 1 + count) % count;
	if (action === "next") return (index + 1) % count;
	return action.jump >= 0 && action.jump < count ? action.jump : index;
};
/** Plain digits jump: 1 is the first tab, 9 the ninth, 0 the tenth. Bound, but left out of the help line. */
const DIGITS = [
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	"0"
].map((digit, index) => ({
	keys: [{ char: digit }],
	action: { jump: index },
	help: "jump",
	hidden: true
}));
const table = (prev, next) => KeyTable.make([
	{
		keys: [prev],
		action: "prev",
		help: "switch"
	},
	{
		keys: [next],
		action: "next",
		help: "switch"
	},
	{
		keys: ["tab"],
		action: "next",
		help: "switch"
	},
	{
		keys: ["shift+tab"],
		action: "prev",
		help: "switch"
	},
	...DIGITS
]);
const ROW_KEYS = table("left", "right");
const COLUMN_KEYS = table("up", "down");
/** The tabs from `from` to `to` that fit `width` around `active`, widening right then left in turn. */
const fitAround = (widths, active, gap, width) => {
	let from = active;
	let to = active;
	let used = widths[active] ?? 0;
	let grew = true;
	while (grew) {
		grew = false;
		const right = widths[to + 1];
		if (right !== void 0 && used + gap + right <= width) {
			to++;
			used += gap + right;
			grew = true;
		}
		const left = widths[from - 1];
		if (left !== void 0 && used + gap + left <= width) {
			from--;
			used += gap + left;
			grew = true;
		}
	}
	return {
		from,
		to
	};
};
/**
* A row (or column) of tabs, for a consumer's own screen.
*
* @remarks
* Not a screen: render `Tabs.View` inside a consumer's own screen. Its keys come from one `useKeys`, so there is a
* single input reader. Tab and Shift-Tab cycle whenever the tabs are focused, and plain digits jump, so a screen that
* hosts Tabs beside another widget reading Tab, arrows or digits (a `TextInput`, say) must decide who has the keys:
* pass `isFocused: false` to the Tabs while the other widget is being typed into. When unfocused, Tabs reads no key
* and is drawn muted.
*
* @public
*/
var Tabs = class {
	constructor() {}
	/**
	* The tab an action lands on: `"prev"` and `"next"` wrap at both ends; `{ jump }` moves to that index and does
	* nothing when it is out of range.
	*
	* @param index - the active tab
	* @param count - how many tabs there are
	* @param action - the action
	*/
	static step = step;
	/** The keys of a row: `←`/`→` and Tab/Shift-Tab switch, plain digits 1–9 jump, 0 is the tenth tab. */
	static keys = ROW_KEYS;
	/** The keys of a column: `↑`/`↓` in place of `←`/`→`. */
	static columnKeys = COLUMN_KEYS;
	/**
	* Draw the tabs: the active one in the accent token, bold and underlined; the others plain; every tab muted while
	* unfocused. At colour `"none"`, where all of that vanishes, the active tab is bracketed, `[Alpha]`, and the others
	* padded a space each side. A row wider than the terminal shows the tabs that fit around the active one, with the
	* glyph set's ellipsis at a cut edge, so it never wraps.
	*
	* @remarks
	* Controlled when `value` is given: a key calls `onChange` and the active tab moves only when `value` does.
	* Uncontrolled otherwise, starting at `defaultValue` or the first tab. Either way `onChange` fires once on mount
	* with the starting tab.
	*
	* @param props - the tabs and how they behave
	*/
	static View = (props) => {
		const { ink, react } = inkModules();
		const glyphs = useGlyphs();
		const theme = useTheme();
		const { columns } = useTerminalSize();
		const indexOf = (name) => name === void 0 ? -1 : props.tabs.findIndex((tab) => tab.name === name);
		const [own, setOwn] = react.useState(() => Math.max(0, indexOf(props.defaultValue)));
		const controlled = props.value !== void 0;
		const index = controlled ? Math.max(0, indexOf(props.value)) : own;
		const focused = props.isFocused ?? true;
		const column = props.direction === "column";
		const { onChange } = props;
		const at = react.useRef(index);
		at.current = index;
		const drawn = react.useRef(index);
		drawn.current = index;
		const announced = react.useRef(false);
		react.useEffect(() => {
			if (announced.current) return;
			announced.current = true;
			const first = props.tabs[index];
			if (first !== void 0) onChange?.(first.name, index);
		}, []);
		useKeys(column ? COLUMN_KEYS : ROW_KEYS, (action) => {
			const from = at.current;
			const next = step(from, props.tabs.length, action);
			const tab = props.tabs[next];
			if (next === from || tab === void 0) return;
			at.current = next;
			if (controlled) queueMicrotask(() => {
				at.current = drawn.current;
			});
			else setOwn(next);
			onChange?.(tab.name, next);
		}, { isActive: focused });
		const labelOf = (position) => `${props.showIndex === true ? `${position + 1}. ` : ""}${lineText(props.tabs[position]?.label ?? "")}`;
		const plain = theme.color === "none";
		const marks = plain ? 2 : 0;
		const marked = (position, text) => plain ? position === index ? `[${text}]` : ` ${text} ` : text;
		const draw = (position, text) => {
			if (!focused) return react.createElement(Styled, {
				key: position,
				token: position === index ? {
					...theme.style("muted"),
					underline: true
				} : "muted"
			}, text);
			return position === index ? react.createElement(Styled, {
				key: position,
				token: {
					...theme.style("accent"),
					bold: true,
					underline: true
				}
			}, text) : react.createElement(ink.Text, { key: position }, text);
		};
		if (column) return react.createElement(ink.Box, { flexDirection: "column" }, ...props.tabs.map((_, position) => react.createElement(ink.Box, { key: position }, draw(position, marked(position, Fmt.truncate(labelOf(position), Math.max(1, columns - marks), { ellipsis: glyphs.ellipsis }))))));
		const separator = lineText(props.separator ?? (glyphs.kind === "unicode" ? " │ " : " | "));
		const labels = props.tabs.map((_, position) => marked(position, labelOf(position)));
		const mark = Fmt.width(glyphs.ellipsis);
		const { from, to } = labels.reduce((sum, label) => sum + Fmt.width(label), 0) + Fmt.width(separator) * (labels.length - 1) <= columns ? {
			from: 0,
			to: labels.length - 1
		} : fitAround(labels.map((label) => Fmt.width(label)), index, Fmt.width(separator), Math.max(1, columns - 2 * mark));
		const children = [];
		if (from > 0) children.push(glyphs.ellipsis);
		for (let position = from; position <= to; position++) {
			if (position > from) children.push(separator);
			const room = Math.max(1, columns - (from > 0 ? mark : 0) - (to < labels.length - 1 ? mark : 0));
			const label = labels[position] ?? "";
			const cut = () => marked(position, Fmt.truncate(labelOf(position), Math.max(1, room - marks), { ellipsis: glyphs.ellipsis }));
			children.push(draw(position, from === to && Fmt.width(label) > room ? cut() : label));
		}
		if (to < labels.length - 1) children.push(glyphs.ellipsis);
		return react.createElement(ink.Text, { wrap: "truncate-end" }, ...children);
	};
};

// src/commands/query-browser.tsx
/** @jsxRuntime automatic */
/** @jsxImportSource react */
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/** The browser's keys. Left/right and Tab belong to the tabs; Esc and q quit (a browser has nothing to cancel). */
const KEYS = KeyTable.make([
	{
		keys: ["up"],
		action: "up",
		help: "up"
	},
	{
		keys: ["down"],
		action: "down",
		help: "down"
	},
	{
		keys: ["pageup"],
		action: "pageup",
		help: "page",
		hidden: true
	},
	{
		keys: ["pagedown"],
		action: "pagedown",
		help: "page",
		hidden: true
	},
	{
		keys: ["home"],
		action: "home",
		help: "top",
		hidden: true
	},
	{
		keys: ["end"],
		action: "end",
		help: "bottom",
		hidden: true
	},
	{
		keys: [{ char: "k" }],
		action: "scrollUp",
		help: "scroll up"
	},
	{
		keys: [{ char: "j" }],
		action: "scrollDown",
		help: "scroll down"
	},
	{
		keys: ["enter"],
		action: "follow",
		help: "follow link"
	},
	{
		keys: [{ char: "t" }],
		action: "cycleType",
		help: "type filter"
	},
	{
		keys: [{ char: "g" }],
		action: "cycleTag",
		help: "tag filter"
	},
	{
		keys: [{ char: "c" }],
		action: "clearFilters",
		help: "clear filters"
	},
	{
		keys: ["escape", { char: "q" }],
		action: "quit",
		help: "quit"
	},
	{
		keys: ["ctrl+c"],
		action: "interrupt",
		help: "interrupt",
		hidden: true
	}
]);
const TABS = [{
	name: "detail",
	label: "Detail"
}, {
	name: "neighbours",
	label: "Neighbours"
}];
/** At this many usable columns or more the pane sits beside the list; below it, under the list. */
const SIDE_BY_SIDE = 100;
const LIST_SHARE = .4;
const GAP = 2;
/** The filter line above and the key help below. */
const CHROME = 2;
const ellipsisOf = (glyph) => ({ ellipsis: glyph });
/** The browser screen: concept list, filters, and a detail / neighbours pane for the selected concept. */
const QueryBrowserScreen = (props) => {
	const { data, control } = props;
	const glyphs = useGlyphs();
	const { columns, rows: height } = useTerminalSize();
	const wide = columns >= SIDE_BY_SIDE;
	const space = Math.max(4, height - CHROME);
	const listWidth = wide ? Math.floor(columns * LIST_SHARE) : columns;
	const paneWidth = wide ? columns - listWidth - GAP : columns;
	const ref = import_react.useRef(browserInit(data, Math.max(1, space)));
	const [state, setState] = import_react.useState(ref.current);
	const apply = (action) => {
		const next = browserStep(ref.current, action);
		if (next === ref.current) return;
		ref.current = next;
		setState(next);
	};
	const detail = state.current === void 0 ? void 0 : data.details.get(state.current);
	const several = data.rows.some((row) => row.bundle !== void 0);
	const header = import_react.useMemo(() => detail === void 0 ? [] : detailHeader(detail), [detail]);
	const wrapped = import_react.useMemo(() => detail === void 0 ? [] : wrapBody(detail.body, paneWidth - 1), [detail, paneWidth]);
	const entries = neighbourEntries(detail);
	const listCount = visibleRows(data, state).length;
	const groupCount = groupByBundle(visibleRows(data, state)).reduce((count, bundle) => count + bundle.groups.length + (bundle.bundle === void 0 ? 0 : 1), 0);
	const listLines = wide ? space : Math.max(2, Math.min(listCount + groupCount, Math.floor(space / 3)));
	const paneLines = wide ? space : Math.max(3, space - listLines);
	const bodyLines = Math.max(1, paneLines - 1 - header.length - 1);
	const neighbourLines = Math.max(1, paneLines - 1);
	const maxScroll = Math.max(0, wrapped.length - bodyLines);
	const limits = import_react.useRef({
		maxScroll,
		page: listLines
	});
	limits.current = {
		maxScroll,
		page: listLines
	};
	useKeys(KEYS, (key) => {
		if (key === "quit") return control.resolve();
		if (key === "interrupt") return control.cancel("interrupt");
		const { maxScroll: max, page } = limits.current;
		if (page !== ref.current.page) apply({
			_tag: "resize",
			page
		});
		if (key === "scrollUp" || key === "scrollDown") {
			const by = key === "scrollUp" ? -1 : 1;
			return ref.current.tab === "detail" ? apply({
				_tag: "scroll",
				by,
				max
			}) : apply({
				_tag: "neighbour",
				by
			});
		}
		apply(key);
	});
	const ellipsis = ellipsisOf(glyphs.ellipsis);
	const blank = " ".repeat(Fmt.width(glyphs.arrow));
	const bundles = groupByBundle(visibleRows(data, state));
	const listRows = bundles.flatMap((bundle) => [...bundle.bundle === void 0 ? [] : [{
		_tag: "Header",
		label: data.headings?.get(bundle.bundle) ?? bundle.bundle
	}], ...bundle.groups.flatMap((group) => [{
		_tag: "Header",
		label: `${several ? "  " : ""}${group.type}`
	}, ...group.rows.map((row) => ({
		_tag: "Item",
		key: rowKey(row)
	}))])]);
	const flat = bundles.flatMap((bundle) => bundle.groups.flatMap((group) => group.rows));
	const byKey = new Map(flat.map((row, index) => [rowKey(row), {
		row,
		index
	}]));
	const cursor = Math.max(0, flat.findIndex((row) => rowKey(row) === state.current));
	const listState = Viewport.init(flat.length, listLines, cursor);
	const renderListRow = (row, highlighted) => {
		if (row._tag === "Header") return /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "emphasis",
			children: Fmt.truncate(oneLine(row.label), listWidth, ellipsis)
		});
		const summary = byKey.get(row.key)?.row;
		const extra = summary === void 0 ? "" : markers(summary);
		const text = Fmt.truncate(`${highlighted ? glyphs.arrow : blank} ${oneLine(summary?.id ?? "")}  ${oneLine(summary?.title ?? "")}${extra === "" ? "" : `  ${extra}`}`, listWidth, ellipsis);
		return highlighted ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "accent",
			children: text
		}) : /* @__PURE__ */ import_jsx_runtime.jsx(Text, {
			wrap: "truncate-end",
			children: text
		});
	};
	const filterLine = oneLine(`type: ${state.type ?? "all"}  tag: ${state.tag ?? "all"}  ${flat.length} of ${data.rows.length}`);
	const bodyState = {
		cursor: state.scroll,
		offset: state.scroll,
		height: bodyLines,
		count: wrapped.length
	};
	const neighbourRows = [...detail === void 0 || detail.outgoing.length === 0 ? [] : [{
		_tag: "Header",
		label: `outgoing (${detail.outgoing.length})`
	}, ...detail.outgoing.map((n) => ({
		_tag: "Item",
		key: `out:${neighbourKey(n)}`
	}))], ...detail === void 0 || detail.incoming.length === 0 ? [] : [{
		_tag: "Header",
		label: `incoming (${detail.incoming.length})`
	}, ...detail.incoming.map((n) => ({
		_tag: "Item",
		key: `in:${neighbourKey(n)}`
	}))]];
	const neighbourByKey = new Map([...(detail?.outgoing ?? []).map((n) => [`out:${neighbourKey(n)}`, n]), ...(detail?.incoming ?? []).map((n) => [`in:${neighbourKey(n)}`, n])]);
	const neighbourState = Viewport.init(entries.length, neighbourLines, state.neighbour);
	const renderNeighbour = (row, highlighted) => {
		if (row._tag === "Header") return /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "emphasis",
			children: oneLine(row.label)
		});
		const n = neighbourByKey.get(row.key);
		const where = n?.bundle !== void 0 && n.bundle !== detail?.summary.bundle ? `${n.bundle}: ` : "";
		const label = n === void 0 ? "" : oneLine(n.title === null ? `${where}${n.id}  (${n.kind})` : `${where}${n.id}  ${n.title}`);
		const text = Fmt.truncate(`${highlighted ? glyphs.arrow : blank} ${label}`, paneWidth, ellipsis);
		if (n?.bundle !== void 0 && !data.details.has(neighbourKey(n))) return /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "muted",
			children: text
		});
		return highlighted ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "accent",
			children: text
		}) : /* @__PURE__ */ import_jsx_runtime.jsx(Text, {
			wrap: "truncate-end",
			children: text
		});
	};
	const pane = /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		flexGrow: 1,
		overflow: "hidden",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Tabs.View, {
			tabs: TABS,
			value: state.tab,
			onChange: (name) => apply({
				_tag: "tab",
				tab: name
			})
		}), detail === void 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "muted",
			children: "no concept matches the filters"
		}) : state.tab === "detail" ? /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
			flexDirection: "column",
			children: [
				header.map((line, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Text, {
					wrap: "truncate-end",
					bold: index === 0,
					children: line
				}, `${index}:${line}`)),
				/* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
					token: "muted",
					children: Fmt.truncate("─".repeat(Math.max(1, paneWidth - 1)), paneWidth - 1, ellipsis)
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Viewport.View, {
					rows: wrapped.map((_, index) => ({
						_tag: "Item",
						key: String(index)
					})),
					state: bodyState,
					renderRow: (row) => /* @__PURE__ */ import_jsx_runtime.jsx(Text, {
						wrap: "truncate-end",
						children: oneLine(wrapped[Number(row._tag === "Item" ? row.key : 0)] ?? "") || " "
					})
				})
			]
		}) : entries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "muted",
			children: "no links to or from this concept"
		}) : /* @__PURE__ */ import_jsx_runtime.jsx(Viewport.View, {
			rows: neighbourRows,
			state: neighbourState,
			renderRow: renderNeighbour
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
				token: "muted",
				children: Fmt.truncate(filterLine, columns, ellipsis)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
				flexDirection: wide ? "row" : "column",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Box, {
					flexDirection: "column",
					flexShrink: 0,
					overflow: "hidden",
					...wide ? {
						width: `${Math.round(LIST_SHARE * 100)}%`,
						marginRight: GAP
					} : {},
					children: flat.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
						token: "muted",
						children: "no concepts match the filters (c clears them)"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Viewport.View, {
						rows: listRows,
						state: listState,
						renderRow: renderListRow
					})
				}), pane]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(KeyHelp, {
				tables: [KEYS, Tabs.keys],
				root: false
			})
		]
	});
};
/**
* The browser for `CliUi.prompt`, resolving (`undefined`) on Esc or `q`: a
* read-only browser has nothing to cancel. Ctrl-C still cancels with
* `"interrupt"`. Load this module through `CliUi.lazy` so React and Ink load
* only when it mounts.
*/
const browserScreen = (data) => (control) => /* @__PURE__ */ import_jsx_runtime.jsx(QueryBrowserScreen, {
	data,
	control
});

export { browserScreen };