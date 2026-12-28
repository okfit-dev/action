import { __toESM } from "./rolldown-runtime-1b6cd553.js";
import { MultiSelect, Render, hunksDoc, hunksOf, identity, sinceText } from "./patch-31dbc4bf.js";
import { Styled, fromReact, inkModules, screenContext, useTerminalSize } from "./Viewport-f02694fd.js";
import { Box, Text } from "./build-5cc29246.js";
import { require_react } from "./react-193e6ae1.js";
import { oneLine } from "./text-a6876936.js";
import { require_jsx_runtime } from "./jsx-runtime-e65e806d.js";

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/DocView.js
const OUTSIDE = "@effected/cli-kit/ui: DocView was drawn with no ctx outside a screen, a live view or a UiProvider, so it has no theme";
const unlinked = (_target, label) => label;
/** The context a `DocView` builds from its tree's theme: the theme's own paint, so token overrides hold. */
const contextOf = (theme, width, neutralize, displayPath, link) => ({
	...neutralize ? { neutralizeWorkflowCommands: true } : {},
	width,
	audience: "human",
	color: theme.color,
	paint: theme.paint,
	glyphs: theme.glyphs,
	link,
	displayPath
});
/** The document's lines as the kit's own renderer lays them out: plain at colour `none` with no links, else painted. */
const linesOf = (doc, ctx, linked) => {
	const document = Array.isArray(doc) ? doc : [doc];
	const text = ctx.color === "none" && !linked ? Render.plain(document, ctx) : Render.ansi(document, ctx);
	return text === "" ? [] : text.split("\n");
};
/** The view, memoised on its props and built on the loaded React, like every kit component. */
const docView = fromReact((react) => {
	const View = (props) => {
		const { ink } = inkModules();
		const screen = react.useContext(screenContext());
		const { columns } = useTerminalSize();
		const given = props.ctx;
		const theme = screen?.theme;
		const neutralize = screen?.neutralizeWorkflowCommands === true;
		const displayPath = screen?.displayPath ?? identity;
		const link = screen?.link;
		if (given === void 0 && theme === void 0) throw new Error(OUTSIDE);
		const ctx = react.useMemo(() => given ?? contextOf(theme, columns, neutralize, displayPath, link ?? unlinked), [
			given,
			theme,
			columns,
			neutralize,
			displayPath,
			link
		]);
		const linked = given === void 0 && link !== void 0;
		const lines = react.useMemo(() => linesOf(props.doc, ctx, linked), [
			props.doc,
			ctx,
			linked
		]);
		return react.createElement(ink.Box, {
			flexDirection: "column",
			flexShrink: 0
		}, ...lines.map((line, index) => react.createElement(ink.Text, {
			key: index,
			wrap: "truncate-end"
		}, line === "" ? " " : line)));
	};
	View.displayName = "CliUiDocView";
	return react.memo(View);
});
/**
* The kit's document IR (`Doc`) drawn as Ink rows, laid out by the kit's own renderers, so a live view and a static
* report show a document the same way.
*
* @remarks
* The document is rendered with `Render.ansi` (`Render.plain` at colour `none` with no links) at the width, and each line becomes
* one Ink `Text` row cut with `wrap: "truncate-end"`, so Ink never re-wraps what the renderer laid out. Everything the
* static renderers do holds: a collapsible is drawn open, an annotation is skipped, text from data is sanitised.
*
* Without a `ctx` the view takes its theme from the tree (a screen, a live view, or a `UiProvider`) and its width from
* `useTerminalSize`, so it follows a resize; for an agent the theme is colourless, so the view is escape-free. A
* link is an OSC 8 hyperlink where `Doc.print` would write one: `CliEnv.layer` (or `TerminalEnv`, `Audience` and
* `CliLinks`) is around the mount, stdout supports hyperlinks and the audience is not an agent; otherwise it is drawn
* as in a renderer with links off. The layout is memoised on the document's identity and the context: re-render with the same document, as a
* live view's tick does, and the renderer does not run again; build a new document only when it changes.
*
* @param props - the document, and optionally the render context
*
* @public
*/
const DocView = (props) => inkModules().react.createElement(docView(), props);

// src/commands/verify-preview.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
const REASON_TEXT = {
	unbound: "no integrity binding records what was verified",
	"no-commit-before": "no commit at or before the verification",
	"not-a-repository": "not in a git repository (or its history could not be read)"
};
const partOf = (change, of) => {
	const prefix = of === void 0 ? "" : `${oneLine(of)}: `;
	if (change._tag === "no-baseline") return {
		title: `${prefix}no baseline to compare: ${REASON_TEXT[change.reason]}`,
		hunks: []
	};
	const hunks = hunksOf(change.patch);
	return {
		title: `${prefix}${sinceText(change)}${hunks.length === 0 ? " (no textual difference)" : ""}`,
		hunks
	};
};
/**
* As many parts as `lines` holds, in order, each with the lines its hunks get. A part that does not fit whole is cut and
* is the last one drawn; the parts after it are counted in `more`, for which a line is kept.
*/
const fitParts = (parts, lines) => {
	const drawn = [];
	let left = lines;
	for (const [index, part] of parts.entries()) {
		const rest = parts.length - index - 1;
		const room = left - 1 - (rest > 0 ? 1 : 0);
		if (room < 0) return {
			drawn,
			more: rest + 1
		};
		const used = Math.min(room, part.hunks.length);
		drawn.push({
			...part,
			lines: used
		});
		left -= 1 + used;
	}
	return {
		drawn,
		more: 0
	};
};
const Part = (props) => {
	const { title, hunks, lines } = props.part;
	const doc = import_react.useMemo(() => hunks.length === 0 || lines === 0 ? void 0 : [hunksDoc(hunks, hunks.length > lines ? Math.max(1, lines - 1) : void 0)], [hunks, lines]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Text, {
			wrap: hunks.length === 0 ? "wrap" : "truncate-end",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
				token: "muted",
				children: title
			})
		}), doc === void 0 ? null : /* @__PURE__ */ import_jsx_runtime.jsx(DocView, { doc })]
	});
};
/** The highlighted row's preview, cut to `lines` rows: its id, then its own patch and those of the code it cites, or why there is none. */
const Preview = (props) => {
	const { candidate, preview } = props;
	const { drawn, more } = import_react.useMemo(() => fitParts(preview === void 0 ? [] : [...preview.own === void 0 ? [] : [partOf(preview.own)], ...preview.cited.changes.map(({ value, change }) => partOf(change, value))], Math.max(1, props.lines - 1)), [preview, props.lines]);
	const wanted = candidate?.integrity === "drifted" || candidate?.cited === "changed";
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		flexGrow: 1,
		overflow: "hidden",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Text, {
				wrap: "truncate-end",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
					token: "emphasis",
					children: oneLine(props.id)
				})
			}),
			candidate === void 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Text, { children: " " }) : drawn.length > 0 || more > 0 ? drawn.map((part) => /* @__PURE__ */ import_jsx_runtime.jsx(Part, { part }, part.title)) : /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
				token: "muted",
				children: wanted ? "no preview" : "not drifted"
			}),
			more > 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
				token: "muted",
				children: `${more} more changed file(s); okfit verify <id> shows them all`
			}) : null
		]
	});
};
/**
* The picker screen for `CliUi.run`: the kit's `MultiSelect` with the footer pinned, the list taking every line the
* terminal has left (`height: "fill"`) and, when a row drifted or cites code that changed, the highlighted row's preview
* in its `aside` (the patches since its verification was bound, why there is no baseline, or `not drifted`). Resolves the selected rows
* exactly as `MultiSelect.screen` does. Load this module through `CliUi.lazy` so React and Ink load only when the
* screen mounts.
*/
const previewScreen = (options) => {
	const aside = (item, size) => /* @__PURE__ */ import_jsx_runtime.jsx(Preview, {
		id: item.value.id,
		candidate: options.candidates[item.value.bundle]?.get(item.value.id),
		preview: options.previews[item.value.bundle]?.get(item.value.id),
		lines: size.rows
	});
	return MultiSelect.screen({
		message: options.message,
		sections: options.sections,
		footer: options.footer,
		height: "fill",
		...options.pane ? { aside } : {},
		...options.onFooterDrawn === void 0 ? {} : { onFooterDrawn: options.onFooterDrawn }
	});
};

export { previewScreen };