import { CurrentLogAnnotations, CurrentLogSpans, CurrentLoggers as CurrentLoggers$1, Reference, Service, Tracer, add, assignProperty, callback, causePretty, dual, effect, ensure, ensuring, fail, failCause$2 as failCause, flatMap as flatMap$1, flatMap$1 as flatMap, fnUntraced$1 as fnUntraced, formatJson as formatJson$1, fromReasons, fromUndefinedOr, gen, get$1 as get, getOrUndefined$1 as getOrUndefined, interrupt, isEffect$1 as isEffect, isFailReason, isInterruptReason, isNone, isSuccess, loggerMake, make$2 as make$1, makeDieReason, makeFailReason, map as map$1, mapError, onError, prettyErrors as prettyErrors$1, provideService, service, structuredMessage, succeed, succeedContext, sync, tracerLogger as tracerLogger$1, tryPromise, unwrap, void_$1 as void_, withFiber$1 as withFiber } from "./Effect-6ccf44c2.js";
import { EncodeError, HttpClientError, TransportError, fromInput$1 as fromInput, fromWeb, layerMergedContext, make as make$2, merge, remove } from "./HttpClient-e85b1998.js";
import { ensuring as ensuring$1, interruptWhen, mkArrayBuffer, toReadableStreamEffect } from "./Config-744ecd36.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Logger.js
/**
* Defines loggers and log-event data for Effect programs.
*
* A `Logger<Message, Output>` receives each log event as `Options` and turns it
* into output such as a formatted string, structured object, console write,
* file write, JSON line, or trace span event. This module also includes active
* logger references, console routing helpers, built-in formatters, batching,
* file logging, and layers for installing loggers.
*
* When a log effect (`Effect.log`, `Effect.logWithLevel`, or a level-specific
* variant) invokes a logger, it does so synchronously in the logging fiber
* before the log effect completes. A logger that defers work says so in its own
* documentation, as `batched` and `toFile` do.
*
* @stability stable
* @since 2.0.0
*/
/**
* Context reference containing the active loggers for the current fiber.
*
* **Details**
*
* By default this set includes the default logger and the tracer logger.
* Providing `Logger.layer` replaces or merges with this set depending on its
* options.
*
* **Example** (Accessing current loggers)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
*
* const messages: Array<unknown> = []
* const customLogger = Logger.make((options) => {
*   messages.push(options.message)
* })
* const program = Effect.gen(function*() {
*   const currentLoggers = yield* Effect.service(Logger.CurrentLoggers)
*   yield* Effect.log("Hello from custom logger").pipe(
*     Effect.provide(Logger.layer([customLogger]))
*   )
*   return currentLoggers.has(Logger.defaultLogger)
* })
*
* Effect.runSync(program) // => true
* messages // => [["Hello from custom logger"]]
* ```
*
* @stability stable
* @category services
* @since 4.0.0
*/
const CurrentLoggers = CurrentLoggers$1;
/**
* Transforms the output of a `Logger` using the provided function.
*
* **When to use**
*
* Use when an existing logger's output should be transformed without recreating the
* logging logic.
*
* **Details**
*
* The returned logger calls `self` and then `f` inside the same `log` call.
*
* **Example** (Transforming logger output)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
*
* const outputs: Array<unknown> = []
* const structuredLogger = Logger.make((options) => ({
*   message: options.message
* }))
*
* // Transform to uppercase messages
* const uppercaseLogger = Logger.map(
*   structuredLogger,
*   (output) => ({ ...output, message: String(output.message).toUpperCase() })
* )
*
* const collector = Logger.make((options) => outputs.push(uppercaseLogger.log(options)))
* const program = Effect.log("hello").pipe(Effect.provide(Logger.layer([collector])))
* Effect.runSync(program)
* outputs // => [{ message: "HELLO" }]
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map = /*#__PURE__*/ dual(2, (self, f) => loggerMake((options) => f(self.log(options))));
/**
* Formats the identifier of a `Fiber` by prefixing it with a hash tag.
*/
const formatFiberId = (fiberId) => `#${fiberId}`;
/**
* Creates a new `Logger` from a log function.
*
* **Details**
*
* The log function receives an options object containing the message, log level,
* cause, fiber information, and timestamp, and should return the desired output.
* `log` is called synchronously in the fiber that logs, before the log effect
* completes.
*
* **Gotchas**
*
* If `log` throws, the log effect dies with the thrown value as a defect.
*
* **Example** (Creating loggers from functions)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
*
* const outputs: Array<string> = []
* const textLogger = Logger.make((options) =>
*   `${options.logLevel}: ${options.message}`
* )
* const collector = Logger.make((options) => outputs.push(textLogger.log(options)))
*
* const program = Effect.log("Hello World").pipe(
*   Effect.provide(Logger.layer([collector]))
* )
* Effect.runSync(program)
* outputs // => ["Info: Hello World"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make = loggerMake;
/**
* A `Logger` which outputs logs using a structured format.
*
* **Details**
*
* For example, a structured entry can contain `message: [ "hello" ]`,
* `level: "INFO"`, `timestamp: "2025-01-03T14:25:39.666Z"`,
* `annotations: { key: "value" }`, `spans: { label: 0 }`, and
* `fiberId: "#1"`.
*
* **Example** (Formatting logs as structured objects)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* import { TestConsole } from "effect/testing"
*
* const stableStructured = Logger.map(Logger.formatStructured, (output) => ({
*   message: output.message,
*   level: output.level
* }))
* const program = Effect.gen(function*() {
*   yield* Effect.log("User action").pipe(
*     Effect.provide(Logger.layer([Logger.withConsoleLog(stableStructured)]))
*   )
*   return yield* TestConsole.logLines
* }).pipe(Effect.provide(TestConsole.layer))
*
* await Effect.runPromise(program) // => [{ message: "User action", level: "INFO" }]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const formatStructured = /*#__PURE__*/ loggerMake(({ cause, date, fiber, logLevel, message }) => {
	const annotationsObj = {};
	const spansObj = {};
	const annotations = fiber.getRef(CurrentLogAnnotations);
	for (const [key, value] of Object.entries(annotations)) assignProperty(annotationsObj, key, structuredMessage(value));
	const now = date.getTime();
	const spans = fiber.getRef(CurrentLogSpans);
	for (const [label, timestamp] of spans) assignProperty(spansObj, label, now - timestamp);
	const messageArr = ensure(message);
	return {
		message: messageArr.length === 1 ? structuredMessage(messageArr[0]) : messageArr.map(structuredMessage),
		level: logLevel.toUpperCase(),
		timestamp: date.toISOString(),
		cause: cause.reasons.length > 0 ? causePretty(cause) : void 0,
		annotations: annotationsObj,
		spans: spansObj,
		fiberId: formatFiberId(fiber.id)
	};
});
/**
* A `Logger` which outputs logs using a structured format serialized as JSON
* on a single line.
*
* **Details**
*
* For example, a JSON entry can render as `{"message":["hello"],"level":"INFO",
* "timestamp":"2025-01-03T14:28:57.508Z","annotations":{"key":"value"},
* "spans":{"label":0},"fiberId":"#1"}`.
*
* **Example** (Formatting logs as JSON)
*
* ```ts import.meta.vitest
* import { Effect, Formatter, Logger } from "effect"
* import { TestConsole } from "effect/testing"
*
* const stableJson = Logger.map(Logger.formatJson, (json) => {
*   const output = JSON.parse(json)
*   return Formatter.formatJson({ message: output.message, level: output.level })
* })
* const program = Effect.gen(function*() {
*   yield* Effect.log("Server started").pipe(
*     Effect.provide(Logger.layer([Logger.withConsoleLog(stableJson)]))
*   )
*   return yield* TestConsole.logLines
* }).pipe(Effect.provide(TestConsole.layer))
*
* await Effect.runPromise(program) // => ["{\"message\":\"Server started\",\"level\":\"INFO\"}"]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const formatJson = /*#__PURE__*/ map(formatStructured, formatJson$1);
/**
* A `Logger` which includes log messages as tracer span events.
*
* **Details**
*
* This logger integrates logging with distributed tracing by recording
* all log messages as events on the current local span, making them visible
* in tracing tools like OpenTelemetry, Jaeger, or Zipkin. A log made with no
* current span, or while the nearest parent span is an `ExternalSpan`, is not
* recorded by this logger.
*
* This logger is included in the default set of loggers for all Effect programs,
* so log messages automatically appear as span events unless you override the
* default loggers.
*
* **Example** (Recording logs as trace span events)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
*
* const program = Effect.log("span event").pipe(
*   Effect.withSpan("operation"),
*   Effect.provide(Logger.layer([Logger.tracerLogger]))
* )
* Effect.runSync(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const tracerLogger = tracerLogger$1;
/**
* Creates a `Layer` which will overwrite the current set of loggers with the
* specified array of `loggers`.
*
* **Details**
*
* If the specified array of `loggers` should be _merged_ with the current set
* of loggers (instead of overwriting them), set `mergeWithExisting` to `true`.
*
* **Example** (Providing logger layers)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
*
* const messages: Array<unknown> = []
* const customLogger = Logger.make((options) => {
*   messages.push(options.message)
* })
* const CustomLoggerLayer = Logger.layer([customLogger])
*
* const program = Effect.log("Application started").pipe(
*   Effect.provide(CustomLoggerLayer)
* )
* Effect.runSync(program)
* messages // => [["Application started"]]
* ```
*
* @stability stable
* @category layers
* @since 4.0.0
*/
const layer$1 = (loggers, options) => effect(CurrentLoggers, withFiber(fnUntraced(function* (fiber) {
	const currentLoggers = new Set(options?.mergeWithExisting === true ? fiber.getRef(CurrentLoggers$1) : []);
	for (const logger of loggers) currentLoggers.add(isEffect(logger) ? yield* logger : logger);
	return currentLoggers;
})));

// ../../node_modules/.pnpm/@effected+kit@0.26.1_effect@4.2.2/node_modules/@effected/kit/TelemetryRedaction.js
const nameOnly = (failure) => ({ message: failure.name });
/** Keeps an error's own text, so only the live error is lost: what every carrier applies when nothing else does. */
const textOnly = (failure) => ({
	message: failure.message,
	stack: failure.stack
});
/**
* Set on a tracer that already redacts, so a carrier leaves it alone: an application's redactor must be handed the
* program's own error, never a stand-in for it. A registered symbol, since `@effected/github-actions` reads it with no
* edge to this package, and an install can hold two copies of this one.
*/
const REDACTS = Symbol.for("@effected/kit/TelemetryRedaction/redacts");
/** The redactor of the `TelemetryRedaction.layer` in force, `undefined` outside one. */
const CurrentRedactor = Reference("@effected/kit/TelemetryRedaction/CurrentRedactor", { defaultValue: () => void 0 });
/**
* What the loggers `TelemetryRedaction.layer` wrapped log in place of a line's own message: `undefined` for the line's
* own, `Option.some(message)` for `message`, `Option.none()` for nothing at all.
*/
const ExportedMessage = Reference("@effected/kit/TelemetryRedaction/ExportedMessage", { defaultValue: () => void 0 });
/** `Cause.prettyErrors` as an exporter calls it, or nothing when reading one of the errors throws. */
const prettyErrors = (cause) => {
	try {
		return prettyErrors$1(cause, { includeCauseInStack: true });
	} catch {
		return [];
	}
};
/** The tag of an error's `reason`, which core's exporters send as `effect.error.reason`. */
const reasonTag = (error) => {
	try {
		const tag = error?.reason?._tag;
		return typeof tag === "string" ? tag : void 0;
	} catch {
		return;
	}
};
/**
* The cause an exporter reads in place of `cause`: every `Fail` and `Die` reason replaced by a plain object holding
* only the redacted name, message and stack and the tag of the error's `reason`, and every interrupt kept. A cause with
* no `Fail` or `Die` reason is returned as it is.
*/
const redactCause = (cause, redact) => {
	if (!cause.reasons.some((reason) => !isInterruptReason(reason))) return cause;
	const errors = prettyErrors(cause);
	let next = 0;
	return fromReasons(cause.reasons.map((reason) => {
		if (isInterruptReason(reason)) return reason;
		const pretty = errors[next++];
		const original = isFailReason(reason) ? reason.error : reason.defect;
		const name = pretty?.name ?? "Error";
		const failure = {
			name,
			message: pretty?.message ?? "",
			stack: pretty?.stack ?? `${name}: `,
			original
		};
		let replacement;
		try {
			replacement = redact(failure);
		} catch {
			replacement = nameOnly(failure);
		}
		const out = replacement.name ?? name;
		const header = `${out}: ${replacement.message}`;
		const tag = reasonTag(pretty);
		const value = {
			name: out,
			message: replacement.message,
			...replacement.stack === void 0 ? {} : { stack: replacement.stack.startsWith(header) || replacement.stack.startsWith(header.replace(/[\r\n]+/g, " ")) ? replacement.stack : `${header}\n${replacement.stack}` },
			...tag === void 0 ? {} : { reason: { _tag: tag } }
		};
		return isFailReason(reason) ? makeFailReason(value) : makeDieReason(value);
	}));
};
/** A success without its value. A failure with no `Fail` or `Die` reason (an interrupt only) is returned as it is. */
const redactExit = (exit, redact) => {
	if (isSuccess(exit)) return void_;
	const cause = redactCause(exit.cause, redact);
	return cause === exit.cause ? exit : failCause(cause);
};
/** The span-event attribute core's `tracerLogger` prints a logged cause into. */
const EVENT_CAUSE = "effect.cause";
/**
* Set while a logger this module wrapped writes, so the tracer knows an event's printed cause was redacted before it
* was printed. A logger's write, and the `span.event` call it makes, run synchronously.
*/
let redactedWrites = 0;
/**
* A printed cause as the redactor sees a failure: its first line's leading name, else `Error`, with the whole text as
* message and stack. Only a logger this module did not wrap reaches this, such as an ambient `tracerLogger` beneath a
* layer that adds no logger.
*/
const redactPrinted = (printed, redact) => {
	const name = /^([A-Za-z_$][\w$]*)(?::|$)/u.exec(printed)?.[1] ?? "Error";
	const failure = {
		name,
		message: printed,
		stack: printed,
		original: printed
	};
	let replacement;
	try {
		replacement = redact(failure);
	} catch {
		replacement = nameOnly(failure);
	}
	const header = `${replacement.name ?? name}: ${replacement.message}`;
	return replacement.stack === void 0 || replacement.stack.startsWith(header) ? replacement.stack ?? header : `${header}\n${replacement.stack}`;
};
/** A tracer over `inner` whose spans are `inner`'s own objects, each passed through `change` as it starts. */
const mapSpans = (inner, change) => make$1({
	span(options) {
		const span = inner.span(options);
		change(span);
		return span;
	},
	...inner.context === void 0 ? {} : { context: (primitive, fiber) => inner.context(primitive, fiber) }
});
/**
* Rewrites the exit `span` ends with, and nothing else. Only `end` is replaced, on the inner span itself. The span the
* program holds stays the inner tracer's own object: it is the parent its children record, the tracer exports it
* through `this`, and its lazy ids, attributes, events and sampling are the inner tracer's. A wrapper object would be a
* second identity for every one of those. `end` runs after the effect's exit is decided, so the rewrite changes only
* what the tracer reads from the exit.
*/
const mapEnd = (span, change) => {
	const end = span.end;
	span.end = (endTime, exit) => end.call(span, endTime, change(exit));
};
const redactTracer = (inner, redact) => {
	const tracer = mapSpans(inner, (span) => {
		const event = span.event;
		span.event = (name, startTime, attributes) => event.call(span, name, startTime, redactedWrites > 0 || attributes === void 0 || typeof attributes[EVENT_CAUSE] !== "string" ? attributes : {
			...attributes,
			[EVENT_CAUSE]: redactPrinted(attributes[EVENT_CAUSE], redact)
		});
		mapEnd(span, (exit) => redactExit(exit, redact));
	});
	return Object.assign(tracer, { [REDACTS]: true });
};
/** The spans of `inner` with no live value in the exit they end with: what every carrier installs. */
const withoutValuesTracer = (inner) => REDACTS in inner ? inner : mapSpans(inner, (span) => mapEnd(span, (exit) => redactExit(exit, textOnly)));
const redactLogger = (inner, redact) => make((options) => {
	const exported = options.fiber.getRef(ExportedMessage);
	if (exported !== void 0 && isNone(exported)) return;
	redactedWrites += 1;
	try {
		return inner.log({
			...options,
			...exported === void 0 ? {} : { message: exported.value },
			cause: redactCause(options.cause, redact)
		});
	} finally {
		redactedWrites -= 1;
	}
});
/**
* Redacts what an application's telemetry layer is given: the message and stack trace of a failed span and of a
* logged cause, and the value a successful span produced.
*
* @remarks
* Core's OTLP tracer exports a failed span's first error message as its `status.message`, and one `exception` event
* per error with `exception.type`, `exception.message` and `exception.stacktrace`. Core's OTLP logger exports the same
* three attributes for a log line that carries a cause. An error message often names an absolute path, such as a
* config file or a repository root, and a stack trace names the install location.
*
* {@link TelemetryRedaction.layer} takes the telemetry layer an application hands its carrier and returns one that
* provides the same services, with the tracer and the loggers it installs rewriting each error through a
* {@link TelemetryRedactor} before they read it. The result goes wherever the layer went: `CliRuntime.main`'s
* `telemetry` option in `@effected/cli-kit`, `McpTelemetry.make` in `@effected/mcp-kit`, or
* {@link ProcessTelemetry.make}.
*
* - A successful span ends as a success with no value: a tracer that reads results never sees what the operation
*   produced.
* - The tag of a failed error's `reason` is kept, which core's exporters send as `effect.error.reason`.
* - A carrier hands any other tracer the error's text in place of the error, and no value, through
*   {@link TelemetryRedaction.withoutValues}. It leaves a tracer wrapped here alone, so your redactor always reads the
*   program's own error.
* - A span that was only interrupted passes through untouched.
* - Nothing else changes. The program's own exit, span names, parents, attributes, events, links, timing and
*   sampling are the inner tracer's.
* - The loggers rewritten are the ones the layer adds, and core's `Logger.tracerLogger` in the layer's own set. A
*   layer that adds no logger provides none, so the loggers where it is used stay in force. The carrier's own logger
*   keeps the full cause.
* - Core's `tracerLogger` writes a line logged inside a span onto that span as an event, with the cause printed into
*   its `effect.cause` attribute. The tracer rewrites that one attribute through the redactor when no wrapped logger
*   wrote it, reading the printed cause's first word as the error's name. A logger of your own that writes the cause
*   under another attribute is not recognised: redact it yourself.
* - A log line's own message is not rewritten, nor an attribute or an event the program records itself. A carrier
*   that logs a report built from a failure says what the layer's loggers get instead, through
*   {@link TelemetryRedaction.current} and {@link TelemetryRedaction.exportAs}: `CliRuntime.main` in
*   `@effected/cli-kit` hands them its failure report rebuilt from the redacted cause, as one line, while the CLI's own
*   output keeps the full report.
*
* @example
* ```ts
* import { CliRuntime } from "@effected/cli-kit"
* import { TelemetryRedaction } from "@effected/kit"
* import type { Effect, Layer } from "effect"
*
* declare const program: Effect.Effect<void>
* declare const platform: Layer.Layer<never>
* // The application's exporter: core's `Otlp.layerFromConfig` over an `HttpClient`, say.
* declare const exporter: Layer.Layer<never>
*
* CliRuntime.main(program, { platform, telemetry: TelemetryRedaction.layer(exporter) })
* ```
*
* @public
*/
var TelemetryRedaction = class {
	constructor() {}
	/**
	* Exports an error's name alone: the message is the name, such as `GitCommandError`, and the stack is the one
	* line `GitCommandError: GitCommandError`. The default of {@link TelemetryRedaction.layer}.
	*/
	static nameOnly = nameOnly;
	/**
	* The redactor of the {@link TelemetryRedaction.layer} in force, and `Option.none()` outside one: for a carrier
	* that renders a failure into a log line's message, so it can render the redacted cause for the exporting
	* loggers.
	*/
	static current = map$1(service(CurrentRedactor), (redact) => fromUndefinedOr(redact));
	/**
	* `cause` as the layer's tracer and loggers export it: every `Fail` and `Die` reason replaced by the error `redact`
	* answers, with no stack frame or `cause` chain beyond what it returns, and every interrupt kept. A cause with no
	* `Fail` or `Die` reason is returned as it is.
	*/
	static cause = (cause, redact) => redactCause(cause, redact);
	/**
	* Within `self`, every log line the layer's loggers receive carries `message` in place of its own, or reaches them
	* not at all for `Option.none()`. The loggers already installed where the layer was built see each line as it was
	* logged. Outside a {@link TelemetryRedaction.layer} it changes nothing.
	*/
	static exportAs = (message) => (self) => provideService(self, ExportedMessage, message);
	/**
	* A tracer that hands every span's end to `inner` with its failure rewritten by `redact`, and a success without the
	* value it produced. For an application that holds a tracer rather than a layer; {@link TelemetryRedaction.layer} is
	* built on it.
	*/
	static tracer = (inner, redact = nameOnly) => redactTracer(inner, redact);
	/**
	* The telemetry layer `telemetry` with its tracer handed no live value in the exit a span ends with. A success holds
	* nothing, and a failure holds each error's name, message, stack trace and `reason` tag in place of the error itself.
	* A layer that provides no tracer is returned unchanged in effect.
	*
	* @remarks
	* A span ends with its effect's exit, so a tracer that records exits would keep a file's text, a response body, or
	* the live request of core's HTTP client span, whose `authorization` header is the credential, on a success and a
	* failure alike. It covers every span the tracer is given: the kit's, core's and the application's own. Status,
	* timing, attributes, events and links are unchanged, an exit that is only an interruption passes through as it is,
	* and core's OTLP exporter sends what it sent before.
	*
	* The carriers apply it to the layer they are handed (`CliRuntime.main` in `@effected/cli-kit`, `McpTelemetry.make`
	* in `@effected/mcp-kit` and {@link ProcessTelemetry.make}), so an application on one has nothing to do. Apply it
	* where you install a tracer without a carrier. A tracer {@link TelemetryRedaction.layer} or
	* {@link TelemetryRedaction.tracer} already wrapped is left alone.
	*
	* An error's message and stack trace still name what they name, a path among them. {@link TelemetryRedaction.layer}
	* redacts those too.
	*/
	static withoutValues = (telemetry) => flatMap(telemetry, (context) => succeedContext(context.mapUnsafe.has(Tracer.key) ? add(context, Tracer, withoutValuesTracer(get(context, Tracer))) : context));
	/**
	* The telemetry layer `telemetry` with its tracer, and every logger it adds, rewriting each error of a failure
	* through `options.failure`, {@link TelemetryRedaction.nameOnly} by default, and each success without its value, as
	* {@link TelemetryRedaction.withoutValues} does. A layer that provides no tracer and adds no logger is returned
	* unchanged in effect.
	*/
	static layer = (telemetry, options) => {
		const redact = options?.failure ?? nameOnly;
		return unwrap(gen(function* () {
			const before = yield* CurrentLoggers;
			return flatMap(telemetry, (context) => {
				let next = add(context, CurrentRedactor, redact);
				if (context.mapUnsafe.has(Tracer.key)) next = add(next, Tracer, redactTracer(get(context, Tracer), redact));
				if (context.mapUnsafe.has(CurrentLoggers.key)) {
					const loggers = /* @__PURE__ */ new Set();
					for (const logger of get(context, CurrentLoggers)) loggers.add(logger !== tracerLogger && before.has(logger) ? logger : redactLogger(logger, redact));
					next = add(next, CurrentLoggers, loggers);
				}
				return succeedContext(next);
			});
		}));
	};
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/FetchHttpClient.js
/**
* Fetch-based implementation of the Effect HTTP client service.
*
* This module provides an `HttpClient` layer that executes requests through a
* Web Fetch API implementation. It is the transport to use in browsers, edge
* runtimes, and Node.js environments where `globalThis.fetch` is available, or
* anywhere a compatible fetch function can be supplied.
*
* Requests with an `Upgrade` header fail with `TransportError` before anything
* is sent because fetch cannot hand over the connection.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Context reference for the `fetch` implementation used by the fetch-based HTTP client.
*
* **Details**
*
* Defaults to `globalThis.fetch`. When not explicitly provided in context,
* `FetchHttpClient` uses the current `globalThis.fetch` on each request.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const Fetch = /*#__PURE__*/ Reference("effect/http/FetchHttpClient/Fetch", { defaultValue: () => globalThis.fetch });
/**
* Context reference controlling stream bodies when the runtime does not support streaming requests.
*
* **Details**
*
* Defaults to `"error"`, which fails with an `EncodeError` without sending the
* request. Set to `"buffer"` to collect the entire stream in memory and send it
* as a single body instead. Runtimes with streaming support always send the stream.
*
* **Gotchas**
*
* Buffering keeps the entire upload in memory and can exhaust memory for large
* or unbounded uploads. Support is detected once, on the first stream body sent,
* using the global `Request` implementation even when a custom `Fetch` is provided.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const StreamBodyFallback = /*#__PURE__*/ Reference("effect/http/FetchHttpClient/StreamBodyFallback", { defaultValue: () => "error" });
/**
* Service that contains default fetch options for the fetch-based HTTP client.
*
* **When to use**
*
* Use to provide default credentials, cache, redirect, integrity, or other
* fetch options for outgoing HTTP requests.
*
* **Details**
*
* Request-specific method, headers, body, and abort signal are supplied by the client when a request is executed.
*
* @see {@link HttpClient.followRedirects} for following redirects in the client, which needs `{ redirect: "manual" }` here
*
* @stability unstable
* @category services
* @since 4.0.0
*/
var RequestInit = class extends (/*#__PURE__*/ Service()("effect/http/FetchHttpClient/RequestInit")) {};
let supportsStreamBody;
const detectStreamBodySupport = () => {
	try {
		let duplexAccessed = false;
		const body = new ReadableStream();
		const request = new Request("https://example.com", {
			method: "POST",
			body,
			get duplex() {
				duplexAccessed = true;
				return "half";
			}
		});
		return (duplexAccessed || request.body === body) && !request.headers.has("Content-Type");
	} catch {
		return false;
	}
};
const fetch = /*#__PURE__*/ make$2((request, url, signal, fiber) => {
	if (request.headers.upgrade !== void 0) return fail(new HttpClientError({ reason: new TransportError({
		request,
		description: "fetch cannot send an HTTP upgrade request"
	}) }));
	const fetch = getOrUndefined(fiber.context, Fetch);
	const options = getOrUndefined(fiber.context, RequestInit) ?? {};
	let headers = options.headers ? merge(fromInput(options.headers), request.headers) : request.headers;
	if (headers["content-length"]) headers = remove(headers, "content-length");
	let uploadController;
	const stopUpload = sync(() => uploadController?.abort());
	const send = (body) => map$1(tryPromise({
		try: () => {
			const init = {
				...options,
				method: request.method,
				headers,
				body,
				duplex: typeof ReadableStream !== "undefined" && body instanceof ReadableStream ? "half" : void 0,
				signal: uploadController ? AbortSignal.any([signal, uploadController.signal]) : signal
			};
			return fetch ? fetch(url, init) : globalThis.fetch(url, init);
		},
		catch: (cause) => new HttpClientError({ reason: new TransportError({
			request,
			cause
		}) })
	}), (response) => {
		const original = fromWeb(request, response);
		if (!uploadController) return original;
		if (response.body === null) uploadController.abort();
		return Object.create(original, {
			...Object.fromEntries([
				"arrayBuffer",
				"text",
				"json",
				"formData",
				"urlParamsBody"
			].map((key) => [key, { get: () => ensuring(original[key], stopUpload) }])),
			stream: { get: () => ensuring$1(original.stream, stopUpload) }
		});
	}).pipe(onError(() => stopUpload));
	switch (request.body._tag) {
		case "Raw":
		case "Uint8Array": return send(request.body.body);
		case "FormData": return send(request.body.formData);
		case "Stream":
			supportsStreamBody ??= detectStreamBodySupport();
			if (supportsStreamBody) {
				uploadController = new AbortController();
				const uploadSignal = AbortSignal.any([signal, uploadController.signal]);
				const stopped = callback((resume) => {
					const onAbort = () => resume(interrupt);
					if (uploadSignal.aborted) {
						onAbort();
						return;
					}
					uploadSignal.addEventListener("abort", onAbort, { once: true });
					return sync(() => uploadSignal.removeEventListener("abort", onAbort));
				});
				return flatMap$1(toReadableStreamEffect(interruptWhen(request.body.stream, stopped)), send);
			}
			if (fiber.getRef(StreamBodyFallback) === "error") return fail(new HttpClientError({ reason: new EncodeError({
				request,
				description: "Streaming request bodies are not supported in this runtime"
			}) }));
			return mkArrayBuffer(request.body.stream).pipe(mapError((cause) => new HttpClientError({ reason: new EncodeError({
				request,
				cause
			}) })), flatMap$1(send));
	}
	return send(void 0);
});
/**
* Layer that provides an `HttpClient` implementation backed by the configured
* `Fetch` function.
*
* **When to use**
*
* Use when an Effect program should execute `HttpClient` requests through the
* platform `fetch` implementation, especially in browser, edge, or Node.js
* runtimes with `globalThis.fetch`.
*
* **Details**
*
* The layer uses the current `Fetch` reference and optional `RequestInit`
* service for each request. Request-specific method, headers, body, and abort
* signal are supplied by the client and override matching `RequestInit` fields.
*
* **Gotchas**
*
* Fetch behavior comes from the runtime's implementation, so CORS, cookies,
* redirects, abort handling, and streaming support can vary by platform.
* `fetch` follows redirects itself by default, so `HttpClient.followRedirects`
* has no effect unless `RequestInit` sets `redirect: "manual"`. Trace
* propagation is on by default, and a browser preflight fails unless the
* target allows `b3` and `traceparent`. Stream request bodies are sent as Web
* streams with `duplex: "half"` when the runtime supports it; see
* `StreamBodyFallback` for the unsupported case. Any `content-length` header is
* removed before calling `fetch`. Chrome passes the support check but rejects
* streaming uploads over HTTP/1.1, which surfaces as a `TransportError`, and
* browsers only deliver the response after the entire request body has been sent.
*
* @see {@link Fetch} for supplying the fetch implementation used by this layer
* @see {@link RequestInit} for default `RequestInit` options applied before request-specific fields
* @see {@link StreamBodyFallback} for opting into buffering on unsupported runtimes
* @see {@link HttpClient.TracerPropagationEnabled} for leaving `b3` and `traceparent` off a browser request
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layer = /*#__PURE__*/ layerMergedContext(/*#__PURE__*/ succeed(fetch));

export { CurrentLoggers, RequestInit, TelemetryRedaction, formatJson, layer, layer$1, make };