import { __toESM } from "./rolldown-runtime-1b6cd553.js";
import { Doc, MultiSelect, Render, identity } from "./MultiSelect-49e1b8c3.js";
import { Styled, fromReact, inkModules, screenContext, useTerminalSize } from "./Viewport-abe915e0.js";
import { Box, Text } from "./build-5cc29246.js";
import { require_react } from "./react-193e6ae1.js";
import { oneLine } from "./text-a6876936.js";
import { require_jsx_runtime } from "./jsx-runtime-e65e806d.js";

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.0_@effected+env@0.16.0_effect@4.2.2__@effected+glob@0.28.0_effec_018a0c6a084ad735fd2f9a7fda6074b9/node_modules/@effected/cli-kit/ui/DocView.js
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
/** @jsxRuntime automatic */
/** @jsxImportSource react */
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* The patch from its first hunk on: the `diff --git`, `index`, `---` and `+++`
* lines name the one file the row already names, and `---`/`+++` would be
* painted as a removal and an addition. The diff text is file content from a
* repository that may belong to someone else, and a diff exists to show what
* changed, so it is drawn revealing: the kit's `Doc.diffText` writes each bidi, invisible, TAG, line-separator and
* control character, each non-ASCII space look-alike (an NBSP) and, with `escapes: "reveal"`, the control character of
* an escape sequence as a `<U+XXXX>` marker (painted as a warning), where removing it would draw a tampered line and
* the original alike. The patch is split here at LF only and every CR stays where it was, so the kit reads the same
* line ends this count does (a CR directly before an LF is the end of a CRLF line, any other CR is marked), and the
* line count and the cap see the lines the screen draws. The patch's final break is stripped as `\n` alone: stripping
* `\r?\n` would take the CR of a CRLF line end and leave the last line's own CR at the very end of the text, where the
* kit drops one trailing CR unseen. The `+`, `-` and space prefix and the indentation stay.
*/
const hunksOf = (patch) => {
	const lines = patch.replace(/\n$/, "").split("\n");
	const first = lines.findIndex((line) => line.startsWith("@@"));
	return first === -1 ? patch.length === 0 ? [] : lines : lines.slice(first);
};
const REASON_TEXT = {
	unbound: "no integrity binding records what was verified",
	"no-commit-before": "no commit at or before the verification",
	"not-a-repository": "not in a git repository (or its history could not be read)"
};
/** The highlighted row's preview, cut to `lines` rows: its id, then the patch or why there is none. */
const Preview = (props) => {
	const { candidate, preview } = props;
	const body = Math.max(1, props.lines - 1);
	const doc = import_react.useMemo(() => {
		if (preview?._tag !== "diff") return void 0;
		const hunks = hunksOf(preview.patch);
		if (hunks.length === 0) return void 0;
		const budget = Math.max(1, body - 1);
		return [Doc.diffText(hunks.join("\n"), {
			escapes: "reveal",
			...hunks.length > budget ? { cap: Math.max(1, budget - 1) } : {}
		})];
	}, [preview, body]);
	let content;
	if (candidate === void 0) content = /* @__PURE__ */ import_jsx_runtime.jsx(Text, { children: " " });
	else if (candidate.integrity !== "drifted") content = /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
		token: "muted",
		children: "not drifted"
	});
	else if (preview === void 0) content = /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
		token: "muted",
		children: "no preview"
	});
	else if (preview._tag === "no-baseline") content = /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
		token: "muted",
		children: `no baseline to compare: ${REASON_TEXT[preview.reason]}`
	});
	else content = /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "muted",
			children: `changed since ${oneLine(preview.baseline)}:`
		}), doc === void 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
			token: "muted",
			children: "(no textual difference)"
		}) : /* @__PURE__ */ import_jsx_runtime.jsx(DocView, { doc })]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
		flexDirection: "column",
		flexGrow: 1,
		overflow: "hidden",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Text, {
			wrap: "truncate-end",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Styled, {
				token: "emphasis",
				children: oneLine(props.id)
			})
		}), content]
	});
};
/**
* The picker screen for `CliUi.run`: the kit's `MultiSelect` with the footer pinned, the list taking every line the
* terminal has left (`height: "fill"`) and, when a row is drifted, the highlighted row's preview in its `aside` (the
* patch since its verification was bound, why there is no baseline, or `not drifted`). Resolves the selected rows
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