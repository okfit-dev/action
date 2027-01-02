import { ParentSpan, andThen, annotateLogs, getOrUndefined$1 as getOrUndefined, isSuccess, logWarning, void_$1 as void_, withFiber } from "./Effect-6ccf44c2.js";

// ../../node_modules/.pnpm/@effected+telemetry@0.1.1_effect@4.2.2/node_modules/@effected/telemetry/internal/telemetry.js
/**
* Span attribute and log annotation keys this package emits.
*
* @remarks
* Internal: the package index does not re-export it. `pnpm spans:check` rejects a call site that writes a key outside
* this object or the semantic-convention allowlist.
*/
const Attr = { span: "effected.telemetry.span" };

// ../../node_modules/.pnpm/@effected+telemetry@0.1.1_effect@4.2.2/node_modules/@effected/telemetry/SpanSeal.js
/** The spans already sealed, so a span sealed again keeps one replacement of its `end`. */
const sealed = /* @__PURE__ */ new WeakSet();
/** The kinds of span already reported as refusing a new `end`, by prototype: one warning each, not one a span. */
const reported = /* @__PURE__ */ new WeakSet();
/**
* Replaces the span's `end`, and answers whether the span is sealed. Apart from `sealSpan`, so a span a tracer keeps
* does not keep the effect with it.
*/
const seal = (span) => {
	if (span.status._tag === "Ended" || sealed.has(span)) return true;
	const end = span.end;
	const replacement = (endTime, exit) => end.call(span, endTime, isSuccess(exit) ? void_ : exit);
	if (!Reflect.set(span, "end", replacement) || span.end !== replacement) return false;
	sealed.add(span);
	return true;
};
/** Whether this is the first span of its kind to refuse the seal. */
const firstRefusal = (span) => {
	const kind = Object.getPrototypeOf(span) ?? span;
	if (reported.has(kind)) return false;
	reported.add(kind);
	return true;
};
/**
* Keeps the success value out of the span an effect runs in: the span ends with an empty success, and the caller still
* receives the real value.
*
* @remarks
* A span ends with the exit of the effect it wraps, so a tracer that inspects or serializes exits is handed whatever
* the effect succeeded with. Apply this inside the span, last by convention: as the last argument of `Effect.fn`, or
* piped before `Effect.withSpan`. A failure, a defect and an interruption reach the span as they are. To hide an error
* too, use {@link veil}.
*
* It never ends a span. When the effect starts, it replaces the `end` of the current span with one that passes
* `Exit.void` in place of a success, and whoever opened the span ends it when they would have. The span's timing,
* status, attributes, events and links do not change, nor do the effect's value, error, requirements or
* interruptibility.
*
* Nothing inside a span can tell whether its own site opened that span. Applied where no span was opened, such as
* after a bare `Effect.fn(body)` or in the body of `Effect.useSpan`, it seals the span that encloses the site, which
* then ends on time without its own success value. With no current span, a parent from another process, tracing
* disabled or a span that has already ended, it does nothing.
*
* As a pipeable of `Effect.fn` it accepts and ignores the traced function's arguments, so a function whose parameters
* are all optional keeps them.
*
* It covers the one span: a span that encloses this one ends with a value of its own, and needs its own seal. A span
* object that refuses a new `end`, such as a frozen one, is left as it is, and its success value reaches the tracer:
* the first span of each such kind logs one warning naming the span, so the gap is seen. Veil such a site, or strip
* the value in the tracer.
*
* @example
* ```ts
* import { sealSpan } from "@effected/telemetry";
* import { Effect } from "effect";
*
* const mintToken = Effect.fn("Tokens.mint")(function* (subject: string) {
*   yield* Effect.annotateCurrentSpan("tokens.kind", "session");
*   return { subject, token: "a value no tracer should see" };
* }, sealSpan);
*
* const readToken = Effect.succeed("another one").pipe(sealSpan, Effect.withSpan("Tokens.read"));
* ```
*
* @public
*/
const sealSpan = (self, ..._args) => withFiber((fiber) => {
	const span = getOrUndefined(fiber.context, ParentSpan);
	if (span?._tag !== "Span" || seal(span) || !firstRefusal(span)) return self;
	return andThen(logWarning("A span could not be sealed: this tracer's spans refuse a replaced end, so success values reach it").pipe(annotateLogs(Attr.span, span.name)), self);
});

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/errorCode.js
/**
* The `key` property of `value` when it is an object; `undefined` otherwise. Total: anything can be thrown, so a
* getter that throws, or a revoked proxy, reads as `undefined`.
*/
const readField = (value, key) => {
	if (typeof value !== "object" || value === null) return void 0;
	try {
		return value[key];
	} catch {
		return;
	}
};
/** The `code` property of `error`, read as {@link readField} reads one. */
const errorCode = (error) => readField(error, "code");
/** An error-code constant (`ERR_DLOPEN_FAILED`): bounded and upper-case, so no path or prose a module sets passes. */
const ERROR_CODE = /^[A-Z][A-Z0-9_]{0,63}$/;
/** {@link errorCode} as an error's optional `code` field: present only when it is an error-code constant. */
const errorCodeField = (error) => {
	const code = errorCode(error);
	return typeof code === "string" && ERROR_CODE.test(code) ? { code } : {};
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/importer.js
/** The default dynamic import of a URL or a bare specifier. */
const dynamicImport = (url) => import(
	/* webpackIgnore: true */
	/* @vite-ignore */
	url
);

export { dynamicImport, errorCode, errorCodeField, readField, sealSpan };