import { Fmt } from "./Viewport-f02694fd.js";
import { Confirm } from "./Confirm-c784ac66.js";
import { Box, Static, Text } from "./build-5cc29246.js";
import { require_jsx_runtime } from "./jsx-runtime-e65e806d.js";

// src/commands/sync-confirm-screen.tsx
/** @jsxRuntime automatic */
/** @jsxImportSource react */
var import_jsx_runtime = require_jsx_runtime();
/**
* The plan and the question on one screen. The plan is Ink `Static` output:
* written once above the live frame and never redrawn, so a long plan never
* hits the frame-height limit and reaches the terminal only once the screen has
* mounted. Each line is sanitized, since it carries concept data.
*/
const PlanConfirmScreen = (props) => /* @__PURE__ */ import_jsx_runtime.jsxs(Box, {
	flexDirection: "column",
	children: [/* @__PURE__ */ import_jsx_runtime.jsx(Static, {
		items: [...props.lines],
		children: (line, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Text, { children: Fmt.sanitize(line) }, index)
	}), /* @__PURE__ */ import_jsx_runtime.jsx(Confirm.View, {
		message: props.message,
		initial: props.initial ?? true,
		onSubmit: props.onSubmit
	})]
});
/**
* The plan-and-confirm screen for `CliUi.run`. Load this module through
* `CliUi.lazy` so React and Ink load only when the screen mounts.
*/
const planConfirmScreen = (options) => (control) => /* @__PURE__ */ import_jsx_runtime.jsx(PlanConfirmScreen, {
	...options,
	onSubmit: control.resolve
});

export { planConfirmScreen };