import { TelemetryRedaction, layer as layer$5, layer$1 as layer$4, make as make$5 } from "./FetchHttpClient-2d768609.js";
import { CurrentLogAnnotations, CurrentLogSpans, Scope, Service, Tracer, addDelay, addFinalizer$1 as addFinalizer, andThen, annotateLogs, as, callback, catchCause, catchCause$1, context, effect, effectDiscard, empty$1 as empty, ensure, ensuring, exit, filterDisablePropagation, firstSomeOf, flatMap, flow, fnUntraced, forEach, forever$1 as forever, format$1 as format, fromInputUnsafe, gen, get$1 as get, getOrElse$1 as getOrElse, getOrUndefined$2 as getOrUndefined, hasInterruptsOnly, identity, ignoreCause, interruptible, isDieReason, isFailReason, isFailure$1 as isFailure, isFinite, isNone, isSome, logWarning, make$2 as make$6, map, map$5 as map$1, max, mergeAll, millis, normalize, normalizeNonEmpty, orDie, passthrough, prettyErrors, provide$1 as provide, provideMerge, provideService, race, random, runForkWith, seconds, sleep, snapshotUnsafe, succeed, succeed$1, suspend, sync as sync$1, sync$1 as sync, tap, timeoutOption, unwrap, void_, withFiber, withTracerEnabled, zero } from "./Effect-6ccf44c2.js";
import { Array as Array$1, Boolean, ConfigError, Int, Literals, Record, String as String$1, URL, all, append, clear, make$4 as make$7, map as map$2, map$1 as map$3, mkUint8Array, option, orElse, schema, takeN, withDefault } from "./Config-744ecd36.js";
import { Clock, Finite, String as String$2, StringFromUriComponent, UndefinedOr, encode, isBetween, isSchemaError } from "./Schema-b8c1f87f.js";
import { error } from "./Console-857058e9.js";
import { HttpClient, TracerPropagationEnabled, compressBody, filterStatusOk, fromInput$1 as fromInput, isHttpClientError, parseRetryAfter, post, retryAfterDelay as retryAfterDelay$1, retryTransient, set, setBody, tapError, text, transformResponse } from "./HttpClient-e85b1998.js";
import { make as make$8 } from "./Latch-3700d484.js";
import { CLI_VERSION } from "./version-413a98cc.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/version.js
/** @internal */
const version = "4.2.2";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Version.js
/**
* The `effect` package version used in telemetry headers, resources, and scopes.
*
* @stability unstable
* @since 4.0.2
*/
let currentVersion = version;
/**
* Returns the current version of the `effect` package.
*
* **Details**
*
* Defaults to the release version unless overridden by `setCurrentVersion`.
*
* @stability unstable
* @category getters
* @since 4.0.2
*/
const getCurrentVersion = () => currentVersion;

// ../engine/src/telemetryOff.ts
/**
* The one line a front end writes to stderr when its telemetry exporter could not be built.
*
* @packageDocumentation
*/
/**
* Every variable `Otlp.layerFromConfig` and the signal layers it builds (`OtlpTracer`, `OtlpMetrics`, `OtlpLogger`,
* `OtlpResource`, and the shared `internal/otlpEnv`) read through `Config`, as of effect 4.2.2: the literal names in
* `node_modules/effect/src/observability/*.ts` and the three `<SIGNAL>` expansions of `OTEL_<SIGNAL>_EXPORTER` and
* `OTEL_EXPORTER_OTLP_<SIGNAL>_ENDPOINT` / `_HEADERS` / `_COMPRESSION` / `_TIMEOUT`. A name outside this set never
* reaches the line.
*/
const OTEL_VARIABLES = /* @__PURE__ */ new Set([
	"OTEL_SDK_DISABLED",
	"OTEL_SERVICE_NAME",
	"OTEL_SERVICE_VERSION",
	"OTEL_RESOURCE_ATTRIBUTES",
	"OTEL_EXPORTER_OTLP_ENDPOINT",
	"OTEL_EXPORTER_OTLP_HEADERS",
	"OTEL_EXPORTER_OTLP_COMPRESSION",
	"OTEL_EXPORTER_OTLP_TIMEOUT",
	...[
		"TRACES",
		"METRICS",
		"LOGS"
	].flatMap((signal) => [
		`OTEL_${signal}_EXPORTER`,
		`OTEL_EXPORTER_OTLP_${signal}_ENDPOINT`,
		`OTEL_EXPORTER_OTLP_${signal}_HEADERS`,
		`OTEL_EXPORTER_OTLP_${signal}_COMPRESSION`,
		`OTEL_EXPORTER_OTLP_${signal}_TIMEOUT`
	]),
	"OTEL_BSP_EXPORT_TIMEOUT",
	"OTEL_BSP_SCHEDULE_DELAY",
	"OTEL_BSP_MAX_EXPORT_BATCH_SIZE",
	"OTEL_BSP_MAX_QUEUE_SIZE",
	"OTEL_TRACES_SAMPLER",
	"OTEL_TRACES_SAMPLER_ARG",
	"OTEL_BLRP_EXPORT_TIMEOUT",
	"OTEL_BLRP_SCHEDULE_DELAY",
	"OTEL_BLRP_MAX_EXPORT_BATCH_SIZE",
	"OTEL_BLRP_MAX_QUEUE_SIZE",
	"OTEL_METRIC_EXPORT_TIMEOUT",
	"OTEL_METRIC_EXPORT_INTERVAL",
	"OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE"
]);
/**
* The variable a `Config` read failed on: the first path element of the schema issue inside a `ConfigError` defect,
* read from the failure's structure and never from rendered text, and only when it is one of {@link OTEL_VARIABLES}.
*/
const failedVariable = (cause) => {
	for (const reason of cause.reasons) {
		const failure = isDieReason(reason) ? reason.defect : isFailReason(reason) ? reason.error : void 0;
		if (!(failure instanceof ConfigError) || !isSchemaError(failure.cause)) continue;
		const issue = failure.cause.issue;
		const name = issue._tag === "Pointer" ? issue.path[0] : void 0;
		if (typeof name === "string" && OTEL_VARIABLES.has(name)) return name;
	}
};
/**
* The line a front end writes to stderr when its telemetry exporter failed to build, so the run goes on without
* telemetry instead of failing: `okfit: telemetry is off: OTEL_X is not valid`, or
* `okfit: telemetry is off: the exporter could not start` when no variable is at fault.
*
* @remarks
* Core builds the exporter with `Effect.orDie`, so a variable it cannot read (an endpoint that is not a URL, a delay
* that is not a number) arrives as a `ConfigError` defect. The variable is named from that error's structure, the
* first element of its schema issue's path, and only when it is one of the `OTEL_*` names core's exporter layers read
* (a closed list taken from the installed effect source). A cause that is not a `ConfigError` on one of those
* variables (an exporter that failed for another reason, or a read of a variable the exporter does not read) blames no
* variable: the line then says `the exporter could not start`. It never carries the variable's value. A value cannot
* name a variable: the name comes from the config key, never from text, so the worst a hostile value can do is fail
* the read of a real variable, which the line then names. It writes
* nothing itself and is free of `effect/observability`: each entry point wraps its own exporter layer and writes the
* line to its own stderr.
*
* @param cause - The cause the exporter layer failed with.
*
* @public
*/
const telemetryOffLine = (cause) => {
	const variable = failedVariable(cause);
	return variable === void 0 ? "okfit: telemetry is off: the exporter could not start" : `okfit: telemetry is off: ${variable} is not valid`;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/internal/otlpEnv.js
const exporterList = (path) => Array$1(String$2, path).pipe(map$2((_) => _.map((_) => _.toLowerCase().trim()).filter((_) => _ !== "")));
const headersRecord = (path) => Record(String$2, StringFromUriComponent, path);
const headers = (signal) => headersRecord(`OTEL_EXPORTER_OTLP_${signal}_HEADERS`).pipe(orElse(() => headersRecord("OTEL_EXPORTER_OTLP_HEADERS")), withDefault(void 0));
const endpoint = (signal) => URL(`OTEL_EXPORTER_OTLP_${signal}_ENDPOINT`).pipe(orElse(() => URL("OTEL_EXPORTER_OTLP_ENDPOINT").pipe(map$2((url) => {
	const slash = url.pathname.endsWith("/") ? "" : "/";
	url.pathname += `${slash}v1/${signal.toLowerCase()}`;
	return url;
}))), withDefault(void 0));
const exporters = (signal) => exporterList(`OTEL_${signal}_EXPORTER`).pipe(withDefault([]));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/internal/otlpError.js
/**
* The attribute for the tag of an error's `reason`, as matched by
* `Effect.catchReason`. Only the tag is exported, never the reason's fields.
*/
const reasonAttribute = "effect.error.reason";
const reasonTag = (error) => {
	try {
		const tag = error.reason?._tag;
		return typeof tag === "string" ? tag : void 0;
	} catch {
		return;
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpExporter.js
/**
* Shared batch exporter for OTLP/HTTP observability modules.
*
* Signal modules use this exporter to buffer already-encoded telemetry and post
* it to a configured OTLP endpoint. It owns the scoped transport loop, batching,
* retry behavior, temporary disabling after repeated failures, and final flush
* during shutdown.
*
* @stability unstable
* @since 4.0.0
*/
const maxResponseSize = 65536;
const readBody = (response) => suspend(() => {
	let size = 0;
	return mkUint8Array(map$3(response.stream, (chunk) => {
		size += chunk.length;
		if (size > maxResponseSize) throw new Error("Oversized OTLP response");
		return chunk;
	}));
});
const retryAfterDelay = (value) => {
	const retryAfter = value === void 0 ? void 0 : parseRetryAfter(value);
	if (retryAfter === void 0 || isFailure(retryAfter)) return succeed(seconds(5));
	return map(Clock, (clock) => retryAfterDelay$1(retryAfter.success, clock.currentTimeMillisUnsafe()));
};
const policy = /*#__PURE__*/ forever.pipe(passthrough, /*#__PURE__*/ addDelay(({ output: error }) => {
	if (isHttpClientError(error) && error.reason._tag === "StatusCodeError" && error.reason.response.status === 429) return retryAfterDelay(error.reason.response.headers["retry-after"]);
	return succeed(seconds(1));
}));
/**
* Registry of exporter flush operations, used to manually drain buffered
* telemetry before the surrounding scope closes.
*
* **Details**
*
* Every exporter created by `make` registers its flush operation here, so a
* single `flush` drains all signals sharing the registry concurrently while
* each exporter respects its own `concurrency` limit. For each exporter,
* `flush` returns once every export already in flight when it was called has
* settled and every item accepted before the call has been sent or discarded by
* a failed export (or after one fresh snapshot settles when `exportEmpty` is
* enabled). `flush` cannot fail and respects each exporter's temporary-disable
* window. Wrap it with `Effect.timeoutOption` to bound its duration at the call
* site.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
var Flusher = class extends (/*#__PURE__*/ Service()("effect/observability/OtlpExporter/Flusher")) {};
/**
* Provides a `Flusher` backed by a fresh registry.
*
* **Details**
*
* This is intentionally a single module-level constant rather than a factory:
* layer memoization is keyed by layer instance, so every signal layer
* referencing this same constant shares one registry per layer build, and one
* `flush` drains traces, logs and metrics together. A factory returning a new
* layer per call would silently create one registry per signal.
*
* Registration is scoped — an exporter is removed from the registry when its
* own scope closes. Flushing with an empty registry is a no-op.
*
* For each registered exporter, `flush` awaits all exports already in flight
* when it was called and drains every item accepted before the call (or sends
* one fresh snapshot when `exportEmpty` is enabled). Interrupting `flush` only
* stops waiting and does not cancel in-flight exports or drop queued items.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerFlusher = /*#__PURE__*/ sync(Flusher, () => {
	const registry = /* @__PURE__ */ new Set();
	return {
		flush: suspend(() => {
			if (registry.size === 0) return void_;
			return forEach(registry, identity, {
				concurrency: "unbounded",
				discard: true
			});
		}),
		register: (run) => flatMap(Scope, (scope) => {
			registry.add(run);
			return addFinalizer(scope, sync$1(() => registry.delete(run)));
		})
	};
});
/**
* Creates a scoped OTLP batch exporter.
*
* **Details**
*
* The exporter buffers pending pushed items up to `maxQueueSize` (dropping new
* arrivals on overflow and notifying `onDrop`), sends FIFO batches of at most
* `maxBatchSize` with up to `concurrency` exports (including retries) in flight
* at a time, temporarily disables exporting after unhandled failures, and
* drains remaining items during scope finalization up to `shutdownTimeout`.
* `maxQueueSize` bounds only pending queued items, not batches already in
* flight.
*
* The export interval starts with the first push and stops once an export
* empties the buffer, so an idle exporter keeps no timer pending. With
* `exportEmpty` and batching disabled, it exports on every interval instead.
*
* Optional gzip compression uses `HttpClientRequest.compressBody` before the
* retry loop, so retries reuse the compressed bytes. Bodies smaller than 1KB
* remain uncompressed. Compression requires runtime `CompressionStream` support;
* compression failures follow the same temporary-disable behavior as transport
* failures and do not fail flushing or shutdown.
*
* When `partialSuccess` is set, a successful response that reports rejected
* items or carries a collector message is logged as a warning. The batch still
* counts as delivered and is not retried. Responses that are malformed or larger
* than 64 KiB are ignored.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$4 = /*#__PURE__*/ fnUntraced(function* (options) {
	const services = yield* context();
	const clock = get(services, Clock);
	const scope = get(services, Scope);
	const exportInterval = max(fromInputUnsafe(options.exportInterval), zero);
	const batchLimit = options.maxBatchSize === "disabled" ? 1e400 : normalizeNonEmpty(options.maxBatchSize);
	const maxQueueSize = options.maxQueueSize === void 0 || Number.isNaN(options.maxQueueSize) ? Number.isFinite(batchLimit) ? Math.max(2048, batchLimit) : 2048 : normalize(options.maxQueueSize);
	const concurrency = options.concurrency === "unbounded" ? 1e400 : options.concurrency === void 0 || Number.isNaN(options.concurrency) ? 4 : normalizeNonEmpty(options.concurrency);
	const client = get(services, HttpClient).pipe(filterStatusOk, tapError((error) => error.response ? ignoreCause(readBody(error.response)) : void_), transformResponse(provideService(TracerPropagationEnabled, false)), retryTransient({
		schedule: policy,
		times: 3
	}));
	const exporterUserAgent = `OTel-OTLP-Exporter-JavaScript-Effect-${options.label}/${getCurrentVersion()}`;
	const userHeaders = fromInput(options.headers);
	const userAgent = userHeaders["user-agent"];
	const headers = set(userHeaders, "user-agent", userAgent ? `${userAgent} ${exporterUserAgent}` : exporterUserAgent);
	const request = post(options.url, { headers });
	const exportsEmpty = options.maxBatchSize === "disabled" && options.exportEmpty === true;
	const queue = make$7();
	let disabledUntil = void 0;
	let closed = false;
	const isDisabled = () => {
		if (disabledUntil === void 0) return false;
		if (clock.currentTimeMillisUnsafe() < disabledUntil) return true;
		disabledUntil = void 0;
		return false;
	};
	const isStopped = () => closed || isDisabled();
	let requested = 0;
	let started = 0;
	const inFlight = /* @__PURE__ */ new Map();
	const settled = () => closed ? 1e400 : inFlight.values().next().value ?? started;
	const waiters = /* @__PURE__ */ new Set();
	const notifyWaiters = () => {
		const reached = settled();
		for (const waiter of waiters) if (reached >= waiter.target) {
			waiters.delete(waiter);
			waiter.resume(void_);
		}
	};
	const awaitSettled = (target) => callback((resume) => {
		if (settled() >= target) return resume(void_);
		const waiter = {
			target,
			resume
		};
		waiters.add(waiter);
		return sync$1(() => {
			waiters.delete(waiter);
		});
	});
	const armed = yield* make$8(exportsEmpty);
	const wake = yield* make$8();
	const warnPartialSuccess = (response) => readBody(response).pipe(flatMap((body) => {
		const ack = options.partialSuccess?.(body);
		return ack && (ack.rejected > 0 || ack.message) ? logWarning("OTLP partial success", ack) : void_;
	}), ignoreCause);
	const exportBatch = (items) => suspend(() => {
		const [body, onSuccess] = options.body(items);
		const batchRequest = setBody(request, body);
		return (options.compression === "gzip" ? compressBody(batchRequest, "gzip").pipe(flatMap(client.execute)) : client.execute(batchRequest)).pipe(tap(onSuccess), flatMap(warnPartialSuccess), withTracerEnabled(false));
	}).pipe(catchCause((cause) => {
		clear(queue);
		requested = started = Math.max(started, requested);
		if (isDisabled()) return void_;
		disabledUntil = clock.currentTimeMillisUnsafe() + 6e4;
		return logWarning("Disabling exporter for 60 seconds", cause);
	}), annotateLogs({
		package: "@effect/opentelemetry",
		module: options.label
	}));
	const canStart = () => inFlight.size < concurrency && !isStopped() && (requested > started || queue.length >= batchLimit);
	const workerLoop = withFiber((fiber) => {
		if (!canStart()) return void_;
		const items = takeN(queue, batchLimit);
		inFlight.set(fiber, started);
		started += exportsEmpty ? 1 : items.length;
		return exit(exportBatch(items)).pipe(ensuring(sync$1(() => {
			inFlight.delete(fiber);
			if (inFlight.size === 0 && !exportsEmpty && queue.length === 0 && armed.closeUnsafe()) wake.openUnsafe();
			notifyWaiters();
		})), andThen(workerLoop));
	});
	const runFork = runForkWith(services);
	const startWorkers = () => {
		while (canStart() && inFlight.has(runFork(workerLoop)));
	};
	const drain = suspend(() => {
		if (isStopped()) return awaitSettled(started);
		const target = started + (exportsEmpty ? 1 : queue.length);
		requested = Math.max(requested, target);
		startWorkers();
		return awaitSettled(target);
	});
	const timer = isFinite(exportInterval) ? runFork(gen(function* () {
		while (true) {
			wake.closeUnsafe();
			yield* armed.await;
			if (yield* race(as(sleep(exportInterval), true), as(wake.await, false))) yield* drain;
		}
	})) : void 0;
	yield* addFinalizer(scope, suspend(() => {
		timer?.interruptUnsafe();
		return drain.pipe(interruptible, timeoutOption(options.shutdownTimeout), andThen(sync$1(() => {
			closed = true;
			clear(queue);
			notifyWaiters();
			for (const fiber of inFlight.keys()) fiber.interruptUnsafe();
		})));
	}));
	yield* (yield* Flusher).register(drain);
	return { push(data) {
		if (isStopped()) return;
		if (queue.length >= maxQueueSize) {
			options.onDrop?.(1);
			return;
		}
		append(queue, data);
		if (queue.length >= batchLimit) startWorkers();
		else armed.openUnsafe();
	} };
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpResource.js
/**
* Builds OTLP resource metadata shared by exported telemetry.
*
* An OTLP resource describes the service and other attributes attached to every
* exported log, metric, or trace. This module builds resources from explicit
* options or OpenTelemetry environment variables and converts JavaScript values
* into OTLP attribute values.
*
* @stability unstable
* @since 4.0.0
*/
const isBrowser = "window" in globalThis || "importScripts" in globalThis;
/**
* Creates an OTLP resource from service metadata and additional attributes.
*
* **Details**
*
* Adds `telemetry.sdk.*` defaults and converts custom attributes to OTLP values.
* Custom attributes override SDK defaults; service options override matching
* attributes. Omitted service options add no service attributes.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$3 = (options) => ({
	attributes: entriesToAttributes(Object.entries({
		"telemetry.sdk.name": "effect",
		"telemetry.sdk.language": isBrowser ? "webjs" : "nodejs",
		"telemetry.sdk.version": getCurrentVersion(),
		...options.attributes,
		...options.serviceName ? { "service.name": options.serviceName } : void 0,
		...options.serviceVersion ? { "service.version": options.serviceVersion } : void 0
	})),
	droppedAttributesCount: 0
});
/**
* Creates an OTLP resource from explicit options and OpenTelemetry
* configuration.
*
* **When to use**
*
* Use when resource metadata may be configured in code or by the deployment
* environment. To let operators set the service identity, omit `serviceName`,
* `serviceVersion`, and their matching attributes, then use
* `OTEL_SERVICE_NAME` and `OTEL_RESOURCE_ATTRIBUTES`.
*
* **Details**
*
* Explicit `serviceName` and `serviceVersion` options take precedence over
* matching explicit attributes. Explicit attributes take precedence over
* environment variables. `OTEL_SERVICE_NAME` and `OTEL_SERVICE_VERSION` take
* precedence over matching attributes in `OTEL_RESOURCE_ATTRIBUTES`. Missing
* required configuration is converted to a defect.
*
* Keys and values in `OTEL_RESOURCE_ATTRIBUTES` are trimmed, then
* percent-decoded. Entries with an empty value are kept as `""`; entries
* without `=` or with an empty key are skipped. When a key is repeated as
* written, the last entry wins and the earlier ones are not decoded. Invalid
* percent-encoding in the remaining entries is a `ConfigError` and is
* converted to a defect.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromConfig = /*#__PURE__*/ fnUntraced(function* (options) {
	const env = yield* Record(StringFromUriComponent, StringFromUriComponent, "OTEL_RESOURCE_ATTRIBUTES", {
		trim: true,
		keepEmptyValues: true
	}).pipe(withDefault(void 0));
	const serviceName = options?.serviceName ?? options?.attributes?.["service.name"] ?? (yield* schema(UndefinedOr(String$2), "OTEL_SERVICE_NAME")) ?? env?.["service.name"] ?? (yield* String$1("OTEL_SERVICE_NAME"));
	const serviceVersion = options?.serviceVersion ?? options?.attributes?.["service.version"] ?? (yield* schema(UndefinedOr(String$2), "OTEL_SERVICE_VERSION")) ?? env?.["service.version"];
	const attributes = {
		...env,
		...options?.attributes
	};
	delete attributes["service.name"];
	delete attributes["service.version"];
	return make$3({
		serviceName,
		serviceVersion,
		attributes
	});
}, orDie);
/**
* Returns the `service.name` attribute from an OTLP resource.
*
* **When to use**
*
* Use when an OTLP resource is known to contain a string `service.name` and
* throwing is acceptable if that invariant is broken.
*
* **Gotchas**
*
* Throws if the resource does not contain a string `service.name` attribute.
*
* @stability unstable
* @category attributes
* @since 4.0.0
*/
const serviceNameUnsafe = (resource) => {
	const serviceNameAttribute = resource.attributes.find((attr) => attr.key === "service.name");
	if (!serviceNameAttribute || !serviceNameAttribute.value.stringValue) throw new Error("Resource does not contain a service name");
	return serviceNameAttribute.value.stringValue;
};
/**
* Converts key/value entries into OTLP `KeyValue` attributes.
*
* @stability unstable
* @category attributes
* @since 4.0.0
*/
const entriesToAttributes = (entries) => {
	const attributes = [];
	for (const [key, value] of entries) attributes.push({
		key,
		value: unknownToAttributeValue(value)
	});
	return attributes;
};
const int64Bound = 2 ** 63;
/**
* Converts an arbitrary JavaScript value into an OTLP `AnyValue`.
*
* **Details**
*
* Arrays are converted recursively, primitive values use their matching OTLP
* fields, and unsupported values are formatted as strings. Integers outside the
* signed 64-bit range fall back to `doubleValue` for numbers and `stringValue`
* for bigints.
*
* @stability unstable
* @category attributes
* @since 4.0.0
*/
const unknownToAttributeValue = (value) => {
	if (Array.isArray(value)) return { arrayValue: { values: value.map(unknownToAttributeValue) } };
	switch (typeof value) {
		case "string": return { stringValue: value };
		case "bigint": return BigInt.asIntN(64, value) === value ? { intValue: String(value) } : { stringValue: String(value) };
		case "number": return Number.isInteger(value) && value >= -int64Bound && value < int64Bound ? { intValue: Number.isSafeInteger(value) ? value : String(BigInt(value)) } : { doubleValue: value };
		case "boolean": return { boolValue: value };
		default: return { stringValue: format(value) };
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpSerialization.js
/**
* Serializes OTLP payloads into HTTP request bodies.
*
* Signal exporters build trace, metric, and log data structures in memory. This
* module provides the service that turns those structures into JSON or protobuf
* HTTP bodies before they are posted to an OTLP collector.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Service for serializing OTLP traces, metrics, and logs into HTTP request
* bodies.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
var OtlpSerialization = class extends (/*#__PURE__*/ Service()("effect/observability/OtlpSerialization")) {};
function jsonReplacer(key, value) {
	if (typeof value === "number" && !Number.isFinite(value)) return String(value);
	if (key === "bytesValue" && this[key] instanceof Uint8Array) return encode(this[key]);
	return value;
}
const jsonBody = (data) => {
	const json = JSON.stringify(data);
	return text(json.includes("null") || json.includes("\"bytesValue\":") ? JSON.stringify(data, jsonReplacer) : json, "application/json");
};
/**
* Provides `OtlpSerialization` using OTLP/HTTP JSON bodies.
*
* **Details**
*
* `NaN`, `Infinity` and `-Infinity` are written as the strings OTLP/JSON
* expects, not as `null`. `bytesValue` data is written as a base64 string.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerJson = /*#__PURE__*/ succeed$1(OtlpSerialization, {
	traces: (spans) => jsonBody(spans),
	metrics: (metrics) => jsonBody(metrics),
	logs: (logs) => jsonBody(logs),
	partialSuccess: (body) => {
		const ack = JSON.parse(new TextDecoder().decode(body)).partialSuccess;
		return {
			rejected: Number(ack?.rejectedSpans ?? ack?.rejectedDataPoints ?? ack?.rejectedLogRecords ?? 0),
			message: ack?.errorMessage ?? ""
		};
	}
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpLogger.js
/**
* Exports Effect log entries over OTLP/HTTP.
*
* The logger turns Effect log entries into OTLP log records and sends them to a
* logs endpoint, such as an OpenTelemetry Collector or vendor OTLP endpoint. It
* includes log levels, messages, annotations, causes, fiber ids, optional log
* spans, and current trace/span ids when they are present.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Creates an Effect `Logger` that exports log records through OTLP.
*
* **Details**
*
* The logger serializes records with the configured resource, sends them
* through the OTLP exporter, and requires `Scope` so pending records can be
* flushed on shutdown.
*
* The first error in a logged `Cause` sets the `exception.*` attributes. When
* that error has a tagged `reason`, as used by `Effect.catchReason`, the
* reason's `_tag` is included as `effect.error.reason`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$2 = /*#__PURE__*/ fnUntraced(function* (options) {
	const serialization = yield* OtlpSerialization;
	const otelResource = yield* fromConfig(options.resource);
	const scope = {
		name: "effect",
		version: getCurrentVersion()
	};
	const exporter = yield* make$4({
		label: "OtlpLogger",
		url: options.url,
		headers: options.headers,
		compression: options.compression,
		maxBatchSize: options.maxBatchSize ?? 1e3,
		maxQueueSize: options.maxQueueSize,
		concurrency: options.concurrency,
		onDrop: options.onDrop,
		exportInterval: options.exportInterval ?? seconds(1),
		body: (data) => [serialization.logs({ resourceLogs: [{
			resource: otelResource,
			scopeLogs: [{
				scope,
				logRecords: data
			}]
		}] }), void_],
		partialSuccess: serialization.partialSuccess,
		shutdownTimeout: options.shutdownTimeout ?? seconds(3)
	});
	const opts = {
		excludeLogSpans: options.excludeLogSpans ?? false,
		clock: yield* Clock
	};
	return make$5((options) => {
		exporter.push(makeLogRecord(options, opts));
	});
});
/**
* Layer that installs the OTLP logger created by `make`.
*
* **Details**
*
* By default the OTLP logger is merged with any existing loggers.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layer$3 = (options) => layer$4([make$2(options)], { mergeWithExisting: options.mergeWithExisting ?? true }).pipe(provideMerge(layerFlusher));
/**
* Creates an OTLP logs layer from OpenTelemetry configuration.
*
* **Details**
*
* Logs are exported only when an endpoint is set, through
* `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` or `OTEL_EXPORTER_OTLP_ENDPOINT`, and
* `OTEL_LOGS_EXPORTER` includes `otlp`. Unlike the OpenTelemetry SDK
* specification, `OTEL_LOGS_EXPORTER` has no default, so leaving it unset
* disables logs.
*
* Compression accepts "gzip" or "none".
* `OTEL_EXPORTER_OTLP_LOGS_COMPRESSION` takes precedence over
* `OTEL_EXPORTER_OTLP_COMPRESSION`, defaulting to "none". Gzip uses
* HttpClientRequest's default minimum body size of 1KB.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerFromConfig$3 = (options) => gen(function* () {
	const { disabled, endpoint: endpoint$3, exporters: exporters$3 } = yield* all({
		disabled: Boolean("OTEL_SDK_DISABLED").pipe(withDefault(false)),
		endpoint: endpoint("LOGS"),
		exporters: exporters("LOGS")
	});
	if (disabled || !endpoint$3 || !exporters$3.includes("otlp")) return layerFlusher;
	const { baseCompression, compression, baseTimeout, logsTimeout, exportTimeout, scheduleDelay, maxBatchSize, maxQueueSize } = yield* all({
		baseCompression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_COMPRESSION")),
		compression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_LOGS_COMPRESSION")),
		baseTimeout: option(Int("OTEL_EXPORTER_OTLP_TIMEOUT")),
		logsTimeout: option(Int("OTEL_EXPORTER_OTLP_LOGS_TIMEOUT")),
		exportTimeout: option(Int("OTEL_BLRP_EXPORT_TIMEOUT")),
		scheduleDelay: option(Int("OTEL_BLRP_SCHEDULE_DELAY")),
		maxBatchSize: option(Int("OTEL_BLRP_MAX_EXPORT_BATCH_SIZE")),
		maxQueueSize: option(Int("OTEL_BLRP_MAX_QUEUE_SIZE"))
	});
	const shutdownTimeout = firstSomeOf([
		logsTimeout,
		baseTimeout,
		exportTimeout
	]).pipe(map$1((_) => millis(_)));
	const exportInterval = map$1(scheduleDelay, (_) => millis(_));
	return layer$3({
		url: endpoint$3.toString(),
		resource: options?.resource,
		headers: options?.headers ?? (yield* headers("LOGS")),
		compression: getOrElse(firstSomeOf([compression, baseCompression]), () => "none"),
		exportInterval: getOrUndefined(exportInterval),
		maxBatchSize: getOrUndefined(maxBatchSize),
		maxQueueSize: getOrUndefined(maxQueueSize),
		concurrency: options?.concurrency,
		onDrop: options?.onDrop,
		shutdownTimeout: getOrUndefined(shutdownTimeout),
		excludeLogSpans: options?.excludeLogSpans,
		mergeWithExisting: options?.mergeWithExisting
	});
}).pipe(orDie, unwrap);
const nanosPerMilli = /*#__PURE__*/ BigInt(1e6);
const makeLogRecord = (options, opts) => {
	const observedTime = opts.clock.currentTimeNanosUnsafe().toString();
	const eventMillis = options.date.getTime();
	const eventTime = (BigInt(eventMillis) * nanosPerMilli).toString();
	const attributes = { ...options.fiber.getRef(CurrentLogAnnotations) };
	attributes["effect.fiberId"] = options.fiber.id;
	if (!opts.excludeLogSpans) for (const [label, startTime] of options.fiber.getRef(CurrentLogSpans)) attributes[`effect.log_span.${label}`] = eventMillis - startTime;
	const errors = prettyErrors(options.cause, { includeCauseInStack: true });
	if (errors.length > 0) {
		attributes["exception.type"] = errors[0].name;
		attributes["exception.message"] = errors[0].message;
		attributes["exception.stacktrace"] = errors.map((error) => error.stack).join("\n");
		const reason = reasonTag(errors[0]);
		if (reason !== void 0) attributes[reasonAttribute] = reason;
	}
	const message = ensure(options.message);
	const logRecord = {
		severityNumber: logLevelToSeverityNumber(options.logLevel),
		severityText: options.logLevel,
		timeUnixNano: eventTime,
		observedTimeUnixNano: observedTime,
		attributes: entriesToAttributes(Object.entries(attributes)),
		body: unknownToAttributeValue(message.length === 1 ? message[0] : message),
		droppedAttributesCount: 0
	};
	const span = filterDisablePropagation(options.fiber.cache.span);
	if (isSome(span)) {
		logRecord.traceId = span.value.traceId.padStart(32, "0");
		logRecord.spanId = span.value.spanId;
	}
	return logRecord;
};
const logLevelToSeverityNumber = (logLevel) => {
	switch (logLevel) {
		case "Trace": return ESeverityNumber.SEVERITY_NUMBER_TRACE;
		case "Debug": return ESeverityNumber.SEVERITY_NUMBER_DEBUG;
		case "Info": return ESeverityNumber.SEVERITY_NUMBER_INFO;
		case "Warn": return ESeverityNumber.SEVERITY_NUMBER_WARN;
		case "Error": return ESeverityNumber.SEVERITY_NUMBER_ERROR;
		case "Fatal": return ESeverityNumber.SEVERITY_NUMBER_FATAL;
		default: return ESeverityNumber.SEVERITY_NUMBER_UNSPECIFIED;
	}
};
/**
* Numerical value of the severity, normalized to values described in Log Data Model.
*/
const ESeverityNumber = {
	/** Unspecified. Do NOT use as default */
	SEVERITY_NUMBER_UNSPECIFIED: 0,
	SEVERITY_NUMBER_TRACE: 1,
	SEVERITY_NUMBER_TRACE2: 2,
	SEVERITY_NUMBER_TRACE3: 3,
	SEVERITY_NUMBER_TRACE4: 4,
	SEVERITY_NUMBER_DEBUG: 5,
	SEVERITY_NUMBER_DEBUG2: 6,
	SEVERITY_NUMBER_DEBUG3: 7,
	SEVERITY_NUMBER_DEBUG4: 8,
	SEVERITY_NUMBER_INFO: 9,
	SEVERITY_NUMBER_INFO2: 10,
	SEVERITY_NUMBER_INFO3: 11,
	SEVERITY_NUMBER_INFO4: 12,
	SEVERITY_NUMBER_WARN: 13,
	SEVERITY_NUMBER_WARN2: 14,
	SEVERITY_NUMBER_WARN3: 15,
	SEVERITY_NUMBER_WARN4: 16,
	SEVERITY_NUMBER_ERROR: 17,
	SEVERITY_NUMBER_ERROR2: 18,
	SEVERITY_NUMBER_ERROR3: 19,
	SEVERITY_NUMBER_ERROR4: 20,
	SEVERITY_NUMBER_FATAL: 21,
	SEVERITY_NUMBER_FATAL2: 22,
	SEVERITY_NUMBER_FATAL3: 23,
	SEVERITY_NUMBER_FATAL4: 24
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpMetrics.js
/**
* Exports Effect metrics over OTLP/HTTP.
*
* This module periodically snapshots metrics from the current Effect context,
* serializes them as OTLP resource metrics, and posts them to a metrics
* endpoint such as an OpenTelemetry Collector or vendor intake. It is meant for
* long-running services that already update `Metric` counters, gauges,
* histograms, frequencies, or summaries. The exporter supports cumulative
* reporting from a fixed start time and delta reporting from the previous
* export.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Starts a scoped OTLP metrics exporter.
*
* **Details**
*
* The exporter snapshots registered Effect metrics on the configured interval, serializes them with the selected aggregation temporality, and flushes during scope finalization up to `shutdownTimeout`.
* Manual flushing also triggers a snapshot. With delta temporality, each
* successful export advances the previous-export state, so frequent successful
* flushes narrow the delta aggregation windows.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$1 = /*#__PURE__*/ fnUntraced(function* (options) {
	const clock = yield* Clock;
	const serialization = yield* OtlpSerialization;
	const startTimeNanos = yield* clock.currentTimeNanos;
	const temporality = options.temporality ?? "cumulative";
	const resource = yield* fromConfig(options.resource);
	const metricsScope = { name: serviceNameUnsafe(resource) };
	const services = yield* context();
	let previous = makeDeltaState(startTimeNanos);
	const makeBody = () => {
		const nowNanos = clock.currentTimeNanosUnsafe();
		const delta = temporality === "delta" ? {
			previous,
			next: makeDeltaState(nowNanos)
		} : void 0;
		const metrics = makeMetrics(snapshotUnsafe(services), startTimeNanos, nowNanos, delta);
		return [serialization.metrics({ resourceMetrics: [{
			resource,
			scopeMetrics: [{
				scope: metricsScope,
				metrics
			}]
		}] }), delta ? sync$1(() => {
			previous = delta.next;
		}) : void_];
	};
	yield* make$4({
		label: "OtlpMetrics",
		url: options.url,
		headers: options.headers,
		compression: options.compression,
		maxBatchSize: "disabled",
		concurrency: 1,
		exportEmpty: true,
		exportInterval: options.exportInterval ?? seconds(10),
		body: makeBody,
		partialSuccess: serialization.partialSuccess,
		shutdownTimeout: options.shutdownTimeout ?? seconds(3)
	});
});
/**
* Layer that starts the OTLP metrics exporter created by `make`.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layer$2 = (options) => effectDiscard(make$1(options)).pipe(provideMerge(layerFlusher));
/**
* Creates an OTLP metrics layer from OpenTelemetry configuration.
*
* **Details**
*
* Metrics are exported only when an endpoint is set, through
* `OTEL_EXPORTER_OTLP_METRICS_ENDPOINT` or `OTEL_EXPORTER_OTLP_ENDPOINT`, and
* `OTEL_METRICS_EXPORTER` includes `otlp`. Unlike the OpenTelemetry SDK
* specification, `OTEL_METRICS_EXPORTER` has no default, so leaving it unset
* disables metrics.
*
* Compression accepts "gzip" or "none".
* `OTEL_EXPORTER_OTLP_METRICS_COMPRESSION` takes precedence over
* `OTEL_EXPORTER_OTLP_COMPRESSION`, defaulting to "none". Gzip uses
* HttpClientRequest's default minimum body size of 1KB.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerFromConfig$2 = (options) => gen(function* () {
	const { disabled, endpoint: endpoint$2, exporters: exporters$2 } = yield* all({
		disabled: Boolean("OTEL_SDK_DISABLED").pipe(withDefault(false)),
		endpoint: endpoint("METRICS"),
		exporters: exporters("METRICS")
	});
	if (disabled || !endpoint$2 || !exporters$2.includes("otlp")) return layerFlusher;
	const { baseCompression, compression, baseTimeout, metricsTimeout, exportTimeout, exportInterval, temporalityPreference } = yield* all({
		baseCompression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_COMPRESSION")),
		compression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_METRICS_COMPRESSION")),
		baseTimeout: option(Int("OTEL_EXPORTER_OTLP_TIMEOUT")),
		metricsTimeout: option(Int("OTEL_EXPORTER_OTLP_METRICS_TIMEOUT")),
		exportTimeout: option(Int("OTEL_METRIC_EXPORT_TIMEOUT")),
		exportInterval: option(Int("OTEL_METRIC_EXPORT_INTERVAL").pipe(map$2(millis))),
		temporalityPreference: option(Literals(["delta", "cumulative"], "OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE"))
	});
	const shutdownTimeout = firstSomeOf([
		metricsTimeout,
		baseTimeout,
		exportTimeout
	]).pipe(map$1((_) => millis(_)));
	return layer$2({
		url: endpoint$2.toString(),
		resource: options?.resource,
		headers: options?.headers ?? (yield* headers("METRICS")),
		compression: getOrElse(firstSomeOf([compression, baseCompression]), () => "none"),
		exportInterval: getOrUndefined(exportInterval),
		shutdownTimeout: getOrUndefined(shutdownTimeout),
		temporality: getOrUndefined(temporalityPreference)
	});
}).pipe(orDie, unwrap);
const makeDeltaState = (time) => ({
	time,
	counters: /* @__PURE__ */ new Map(),
	histograms: /* @__PURE__ */ new Map(),
	frequencies: /* @__PURE__ */ new Map()
});
const makeMetrics = (snapshot, startTimeNanos, nowNanos, delta) => {
	const startTime = String(startTimeNanos);
	const nowTime = String(nowNanos);
	const metricData = [];
	const metricDataByName = /* @__PURE__ */ new Map();
	const addMetricData = (data) => {
		metricData.push(data);
		metricDataByName.set(data.name, data);
	};
	const aggregationTemporalityEnum = delta ? EAggregationTemporality.AGGREGATION_TEMPORALITY_DELTA : EAggregationTemporality.AGGREGATION_TEMPORALITY_CUMULATIVE;
	const intervalStartTime = delta ? String(delta.previous.time) : startTime;
	for (let i = 0, len = snapshot.length; i < len; i++) {
		const state = snapshot[i];
		const unit = toUcumUnit(state.attributes?.unit ?? state.attributes?.time_unit);
		const attributes = state.attributes ? entriesToAttributes(Object.entries(state.attributes)) : [];
		const metricKey = makeMetricKey(state.id, state.attributes);
		switch (state.type) {
			case "Counter": {
				const currentCount = state.state.count;
				let reportValue = currentCount;
				if (delta) {
					const previousCount = delta.previous.counters.get(metricKey);
					if (previousCount !== void 0) {
						if (typeof currentCount === "bigint" && typeof previousCount === "bigint") {
							reportValue = currentCount - previousCount;
							if (state.state.incremental && reportValue < BigInt(0)) reportValue = currentCount;
						} else {
							const curr = Number(currentCount);
							reportValue = curr - Number(previousCount);
							if (state.state.incremental && reportValue < 0) reportValue = curr;
						}
					}
					delta.next.counters.set(metricKey, currentCount);
				}
				const dataPoint = {
					attributes,
					startTimeUnixNano: intervalStartTime,
					timeUnixNano: nowTime
				};
				if (typeof reportValue === "bigint") dataPoint.asInt = bigintToInt64(reportValue);
				else dataPoint.asDouble = reportValue;
				if (metricDataByName.has(state.id)) metricDataByName.get(state.id).sum.dataPoints.push(dataPoint);
				else addMetricData({
					name: state.id,
					description: state.description,
					unit,
					sum: {
						aggregationTemporality: aggregationTemporalityEnum,
						isMonotonic: state.state.incremental,
						dataPoints: [dataPoint]
					}
				});
				break;
			}
			case "Gauge": {
				const dataPoint = {
					attributes,
					startTimeUnixNano: startTime,
					timeUnixNano: nowTime
				};
				if (typeof state.state.value === "bigint") dataPoint.asInt = bigintToInt64(state.state.value);
				else dataPoint.asDouble = state.state.value;
				if (metricDataByName.has(state.id)) metricDataByName.get(state.id).gauge.dataPoints.push(dataPoint);
				else addMetricData({
					name: state.id,
					description: state.description,
					unit,
					gauge: { dataPoints: [dataPoint] }
				});
				break;
			}
			case "Histogram": {
				const currentBuckets = {
					boundaries: [],
					counts: []
				};
				let prev = 0;
				for (const [boundary, value] of state.state.buckets) {
					if (boundary === Number.POSITIVE_INFINITY) break;
					currentBuckets.boundaries.push(boundary);
					currentBuckets.counts.push(value - prev);
					prev = value;
				}
				currentBuckets.counts.push(state.state.count - prev);
				let reportCount = state.state.count;
				let reportSum = state.state.sum;
				let reportBucketCounts = currentBuckets.counts;
				let reportExtrema = true;
				if (delta) {
					const previousState = delta.previous.histograms.get(metricKey);
					if (previousState !== void 0) {
						reportCount = state.state.count - previousState.count;
						reportSum = state.state.sum - previousState.sum;
						reportBucketCounts = currentBuckets.counts.map((c, i) => Math.max(0, c - (previousState.bucketCounts[i] ?? 0)));
						reportExtrema = false;
					}
					delta.next.histograms.set(metricKey, {
						count: state.state.count,
						sum: state.state.sum,
						bucketCounts: currentBuckets.counts.slice()
					});
				}
				const dataPoint = {
					attributes,
					startTimeUnixNano: intervalStartTime,
					timeUnixNano: nowTime,
					count: reportCount,
					...reportExtrema ? {
						min: state.state.min,
						max: state.state.max
					} : void 0,
					sum: reportSum,
					bucketCounts: reportBucketCounts,
					explicitBounds: currentBuckets.boundaries
				};
				if (metricDataByName.has(state.id)) metricDataByName.get(state.id).histogram.dataPoints.push(dataPoint);
				else addMetricData({
					name: state.id,
					description: state.description,
					unit,
					histogram: {
						aggregationTemporality: aggregationTemporalityEnum,
						dataPoints: [dataPoint]
					}
				});
				break;
			}
			case "Frequency": {
				const dataPoints = [];
				const currentOccurrences = /* @__PURE__ */ new Map();
				for (const [freqKey, value] of state.state.occurrences) {
					currentOccurrences.set(freqKey, value);
					let reportValue = value;
					if (delta) {
						const previousOccurrences = delta.previous.frequencies.get(metricKey);
						if (previousOccurrences !== void 0) {
							const previousValue = previousOccurrences.get(freqKey) ?? 0;
							reportValue = Math.max(0, value - previousValue);
						}
					}
					dataPoints.push({
						attributes: [...attributes, {
							key: "key",
							value: { stringValue: freqKey }
						}],
						startTimeUnixNano: intervalStartTime,
						timeUnixNano: nowTime,
						asInt: reportValue
					});
				}
				if (delta) delta.next.frequencies.set(metricKey, currentOccurrences);
				if (metricDataByName.has(state.id)) metricDataByName.get(state.id).sum.dataPoints.push(...dataPoints);
				else addMetricData({
					name: state.id,
					description: state.description,
					unit,
					sum: {
						aggregationTemporality: aggregationTemporalityEnum,
						isMonotonic: true,
						dataPoints
					}
				});
				break;
			}
			case "Summary": {
				const dataPoint = {
					attributes,
					startTimeUnixNano: startTime,
					timeUnixNano: nowTime,
					count: state.state.count,
					sum: state.state.sum,
					quantileValues: state.state.quantiles.flatMap(([quantile, value]) => value === void 0 ? [] : [{
						quantile,
						value
					}])
				};
				if (metricDataByName.has(state.id)) metricDataByName.get(state.id).summary.dataPoints.push(dataPoint);
				else addMetricData({
					name: state.id,
					description: state.description,
					unit,
					summary: { dataPoints: [dataPoint] }
				});
				break;
			}
		}
	}
	return metricData;
};
/** Creates a unique key for a metric including its attributes */
const makeMetricKey = (id, attributes) => {
	if (attributes === void 0 || Object.keys(attributes).length === 0) return id;
	const sortedEntries = Object.entries(attributes).sort((a, b) => a[0].localeCompare(b[0]));
	return `${id}:${JSON.stringify(sortedEntries)}`;
};
const ucumUnits = /*#__PURE__*/ new Map([
	["nanoseconds", "ns"],
	["microseconds", "us"],
	["milliseconds", "ms"],
	["seconds", "s"],
	["bytes", "By"]
]);
const toUcumUnit = (unit = "") => ucumUnits.get(unit) ?? unit;
/** OTLP/JSON accepts int64 as a decimal string, which keeps values beyond 2^53 exact */
const bigintToInt64 = (value) => Number.isSafeInteger(Number(value)) ? Number(value) : value.toString();
/**
* AggregationTemporality defines how a metric aggregator reports aggregated
* values. It describes how those values relate to the time interval over
* which they are aggregated.
*/
const EAggregationTemporality = {
	AGGREGATION_TEMPORALITY_UNSPECIFIED: 0,
	/** DELTA is an AggregationTemporality for a metric aggregator which reports
	changes since last report time. Successive metrics contain aggregation of
	values from continuous and non-overlapping intervals.
	The values for a DELTA metric are based only on the time interval
	associated with one measurement cycle. There is no dependency on
	previous measurements like is the case for CUMULATIVE metrics.
	For example, consider a system measuring the number of requests that
	it receives and reports the sum of these requests every second as a
	DELTA metric:
	1. The system starts receiving at time=t_0.
	2. A request is received, the system measures 1 request.
	3. A request is received, the system measures 1 request.
	4. A request is received, the system measures 1 request.
	5. The 1 second collection cycle ends. A metric is exported for the
	number of requests received over the interval of time t_0 to
	t_0+1 with a value of 3.
	6. A request is received, the system measures 1 request.
	7. A request is received, the system measures 1 request.
	8. The 1 second collection cycle ends. A metric is exported for the
	number of requests received over the interval of time t_0+1 to
	t_0+2 with a value of 2. */
	AGGREGATION_TEMPORALITY_DELTA: 1,
	/** CUMULATIVE is an AggregationTemporality for a metric aggregator which
	reports changes since a fixed start time. This means that current values
	of a CUMULATIVE metric depend on all previous measurements since the
	start time. Because of this, the sender is required to retain this state
	in some form. If this state is lost or invalidated, the CUMULATIVE metric
	values MUST be reset and a new fixed start time following the last
	reported measurement time sent MUST be used.
	For example, consider a system measuring the number of requests that
	it receives and reports the sum of these requests every second as a
	CUMULATIVE metric:
	1. The system starts receiving at time=t_0.
	2. A request is received, the system measures 1 request.
	3. A request is received, the system measures 1 request.
	4. A request is received, the system measures 1 request.
	5. The 1 second collection cycle ends. A metric is exported for the
	number of requests received over the interval of time t_0 to
	t_0+1 with a value of 3.
	6. A request is received, the system measures 1 request.
	7. A request is received, the system measures 1 request.
	8. The 1 second collection cycle ends. A metric is exported for the
	number of requests received over the interval of time t_0 to
	t_0+2 with a value of 5.
	9. The system experiences a fault and loses state.
	10. The system recovers and resumes receiving at time=t_1.
	11. A request is received, the system measures 1 request.
	12. The 1 second collection cycle ends. A metric is exported for the
	number of requests received over the interval of time t_1 to
	t_0+1 with a value of 1.
	Note: Even though, when reporting changes since last report time, using
	CUMULATIVE is valid, it is not recommended. This may cause problems for
	systems that do not use start_time to determine when the aggregation
	value was reset (e.g. Prometheus). */
	AGGREGATION_TEMPORALITY_CUMULATIVE: 2
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/OtlpTracer.js
/**
* Exports Effect tracing spans over OTLP/HTTP.
*
* This module creates a `Tracer.Tracer` backed by the shared OTLP batch
* exporter, so spans created by Effect tracing APIs can be sent to an
* OpenTelemetry Collector, vendor endpoint, or local collector. Exported spans
* include identifiers, parent links, attributes, events, timing, kind, and
* status information. Use the constructor directly or install it through the
* provided layer.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Creates a `Tracer` that exports ended sampled spans to an OTLP traces endpoint.
*
* **Details**
*
* Spans are batched using the configured interval and batch size, serialized
* with `OtlpSerialization`, and flushed when the surrounding `Scope` closes.
*
* Each error in a failed span is recorded as an `exception` event. When the
* error has a tagged `reason`, as used by `Effect.catchReason`, the event
* includes the reason's `_tag` as `effect.error.reason`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make = /*#__PURE__*/ fnUntraced(function* (options) {
	const otelResource = yield* fromConfig(options.resource);
	const serialization = yield* OtlpSerialization;
	const scope = {
		name: "effect",
		version: getCurrentVersion()
	};
	const exporter = yield* make$4({
		label: "OtlpTracer",
		url: options.url,
		headers: options.headers,
		compression: options.compression,
		exportInterval: options.exportInterval ?? seconds(5),
		maxBatchSize: options.maxBatchSize ?? 1e3,
		maxQueueSize: options.maxQueueSize,
		concurrency: options.concurrency,
		onDrop: options.onDrop,
		body(spans) {
			const data = { resourceSpans: [{
				resource: otelResource,
				scopeSpans: [{
					scope,
					spans
				}]
			}] };
			return [serialization.traces(data), void_];
		},
		partialSuccess: serialization.partialSuccess,
		shutdownTimeout: options.shutdownTimeout ?? seconds(3)
	});
	return makeWith({
		onEnd: exporter.push,
		sampler: options.sampler,
		context: options.context
	});
});
/**
* Creates a `Tracer` that passes each sampled span to `onEnd` as an OTLP span.
*
* **When to use**
*
* Use to assert on spans in tests, or to send them through your own transport.
*
* **Details**
*
* Spans have the same shape as those exported by `make`. `onEnd` runs once per
* span, synchronously as the span ends. Nothing is buffered, so the caller
* decides how many spans to keep.
*
* **Gotchas**
*
* `onEnd` runs on the fiber that ends the span, so it should be fast and must
* not throw.
*
* **Example** (Collecting spans)
*
* ```ts import.meta.vitest
* import { Effect, Tracer } from "effect"
* import { OtlpTracer } from "effect/observability"
*
* const spans: Array<OtlpTracer.OtlpSpan> = []
* const tracer = OtlpTracer.makeWith({ onEnd: (span) => spans.push(span) })
*
* const program = Effect.void.pipe(
*   Effect.withSpan("child"),
*   Effect.withSpan("parent"),
*   Effect.provideService(Tracer.Tracer, tracer)
* )
*
* await Effect.runPromise(program)
* spans.map((span) => span.name) // => ["child", "parent"]
* ```
*
* @see {@link make} for exporting spans over HTTP
* @stability unstable
* @category constructors
* @since 4.2.2
*/
const makeWith = (options) => {
	function exportFn(span) {
		if (!span.sampled) return;
		options.onEnd(makeOtlpSpan(span));
	}
	const sampler = options.sampler;
	const parentBased = sampler?.parentBased ?? true;
	const isSampled = sampler === void 0 ? void 0 : (span) => {
		if (parentBased && isSome(span.parent)) return span.parent.value.sampled;
		if (sampler.ratio >= 1) return true;
		if (sampler.ratio <= 0) return false;
		const randomness = Number(`0x${span.traceId.slice(-14, -1)}`);
		return Number.isNaN(randomness) || randomness >= (1 - sampler.ratio) * 2 ** 52;
	};
	return make$6({
		span(options) {
			return new SpanImpl(options, exportFn, isSampled);
		},
		context: options.context ? function(primitive, fiber) {
			if (fiber.cache.span === void 0) return primitive["~effect/Effect/evaluate"](fiber);
			return options.context(primitive, fiber.cache.span);
		} : void 0
	});
};
/**
* Provides `Tracer.Tracer` using the OTLP tracer created by `make`.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layer$1 = /*#__PURE__*/ flow(make, /*#__PURE__*/ effect(Tracer), /*#__PURE__*/ provideMerge(layerFlusher));
/**
* Creates an OTLP traces layer from OpenTelemetry configuration.
*
* **Details**
*
* Traces are exported only when an endpoint is set, through
* `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` or `OTEL_EXPORTER_OTLP_ENDPOINT`, and
* `OTEL_TRACES_EXPORTER` includes `otlp`. Unlike the OpenTelemetry SDK
* specification, `OTEL_TRACES_EXPORTER` has no default, so leaving it unset
* disables traces.
*
* Compression accepts "gzip" or "none".
* `OTEL_EXPORTER_OTLP_TRACES_COMPRESSION` takes precedence over
* `OTEL_EXPORTER_OTLP_COMPRESSION`, defaulting to "none". Gzip uses
* HttpClientRequest's default minimum body size of 1KB.
*
* `OTEL_TRACES_SAMPLER` accepts "always_on", "always_off", "traceidratio",
* "parentbased_always_on", "parentbased_always_off" and
* "parentbased_traceidratio", and sets the `sampler` option of `make`. The
* `traceidratio` samplers keep the share of traces set by
* `OTEL_TRACES_SAMPLER_ARG`, from 0 to 1, defaulting to 1. Other values, such
* as "jaeger_remote", fail the layer. When `OTEL_TRACES_SAMPLER` is unset, no
* sampler is used.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerFromConfig$1 = (options) => gen(function* () {
	const { disabled, endpoint: endpoint$1, exporters: exporters$1 } = yield* all({
		disabled: Boolean("OTEL_SDK_DISABLED").pipe(withDefault(false)),
		endpoint: endpoint("TRACES"),
		exporters: exporters("TRACES")
	});
	if (disabled || !endpoint$1 || !exporters$1.includes("otlp")) return layerFlusher;
	const { baseCompression, compression, baseTimeout, tracesTimeout, exportTimeout, scheduleDelay, maxBatchSize, maxQueueSize, samplerName } = yield* all({
		baseCompression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_COMPRESSION")),
		compression: option(Literals(["gzip", "none"], "OTEL_EXPORTER_OTLP_TRACES_COMPRESSION")),
		baseTimeout: option(Int("OTEL_EXPORTER_OTLP_TIMEOUT")),
		tracesTimeout: option(Int("OTEL_EXPORTER_OTLP_TRACES_TIMEOUT")),
		exportTimeout: option(Int("OTEL_BSP_EXPORT_TIMEOUT")),
		scheduleDelay: option(Int("OTEL_BSP_SCHEDULE_DELAY").pipe(map$2(millis))),
		maxBatchSize: option(Int("OTEL_BSP_MAX_EXPORT_BATCH_SIZE")),
		maxQueueSize: option(Int("OTEL_BSP_MAX_QUEUE_SIZE")),
		samplerName: option(Literals([
			"always_on",
			"always_off",
			"traceidratio",
			"parentbased_always_on",
			"parentbased_always_off",
			"parentbased_traceidratio"
		], "OTEL_TRACES_SAMPLER"))
	});
	const sampler = isNone(samplerName) ? void 0 : {
		ratio: samplerName.value.endsWith("traceidratio") ? yield* schema(Finite.check(isBetween({
			minimum: 0,
			maximum: 1
		})), "OTEL_TRACES_SAMPLER_ARG").pipe(withDefault(1)) : samplerName.value.endsWith("always_on") ? 1 : 0,
		parentBased: samplerName.value.startsWith("parentbased_")
	};
	const shutdownTimeout = firstSomeOf([
		tracesTimeout,
		baseTimeout,
		exportTimeout
	]).pipe(map$1((_) => millis(_)));
	return layer$1({
		url: endpoint$1.toString(),
		resource: options?.resource,
		headers: options?.headers ?? (yield* headers("TRACES")),
		compression: getOrElse(firstSomeOf([compression, baseCompression]), () => "none"),
		exportInterval: getOrUndefined(scheduleDelay),
		maxBatchSize: getOrUndefined(maxBatchSize),
		maxQueueSize: getOrUndefined(maxQueueSize),
		concurrency: options?.concurrency,
		onDrop: options?.onDrop,
		context: options?.context,
		shutdownTimeout: getOrUndefined(shutdownTimeout),
		sampler
	});
}).pipe(orDie, unwrap);
var SpanImpl = class {
	_tag = "Span";
	name;
	parent;
	annotations;
	links;
	kind;
	sampled;
	export;
	status;
	_traceId = void 0;
	_spanId = void 0;
	_attributes = void 0;
	_events = void 0;
	constructor(options, exportFn, isSampled) {
		this.name = options.name;
		this.parent = options.parent;
		this.annotations = options.annotations;
		this.links = options.links;
		this.kind = options.kind;
		this.export = exportFn;
		this.sampled = options.sampled && (isSampled === void 0 || isSampled(this));
		this.status = {
			_tag: "Started",
			startTime: options.startTime
		};
	}
	get traceId() {
		return this._traceId ??= isSome(this.parent) ? this.parent.value.traceId : random(32);
	}
	get spanId() {
		return this._spanId ??= random(16);
	}
	get attributes() {
		return this._attributes ??= /* @__PURE__ */ new Map();
	}
	get events() {
		return this._events ??= [];
	}
	end(endTime, exit) {
		if (this.status._tag === "Ended") return;
		this.status = {
			_tag: "Ended",
			startTime: this.status.startTime,
			endTime,
			exit
		};
		this.export(this);
	}
	attribute(key, value) {
		if (this.status._tag === "Ended") return;
		this.attributes.set(key, value);
	}
	event(name, startTime, attributes) {
		if (this.status._tag === "Ended") return;
		this.events.push([
			name,
			startTime,
			attributes
		]);
	}
	addLinks(links) {
		if (this.status._tag === "Ended") return;
		this.links.push(...links);
	}
};
const makeOtlpSpan = (self) => {
	const status = self.status;
	const attributes = self._attributes === void 0 ? [] : entriesToAttributes(self._attributes);
	const events = [];
	if (self._events !== void 0) for (let i = 0; i < self._events.length; i++) {
		const [name, startTime, attributes] = self._events[i];
		events.push({
			name,
			timeUnixNano: String(startTime),
			attributes: attributes ? entriesToAttributes(Object.entries(attributes)) : [],
			droppedAttributesCount: 0
		});
	}
	let otelStatus;
	if (status.exit._tag === "Success") otelStatus = { code: StatusCode.Unset };
	else if (hasInterruptsOnly(status.exit.cause)) {
		otelStatus = { code: StatusCode.Unset };
		attributes.push({
			key: "effect.fiber.interrupted",
			value: { boolValue: true }
		});
	} else {
		const errors = prettyErrors(status.exit.cause, { includeCauseInStack: true });
		otelStatus = errors.length > 0 ? {
			code: StatusCode.Error,
			message: errors[0].message
		} : { code: StatusCode.Unset };
		for (const error of errors) {
			const exceptionAttributes = [
				{
					"key": "exception.type",
					"value": { "stringValue": error.name }
				},
				{
					"key": "exception.message",
					"value": { "stringValue": error.message }
				},
				{
					"key": "exception.stacktrace",
					"value": { "stringValue": error.stack ?? "No stack trace available" }
				}
			];
			const reason = reasonTag(error);
			if (reason !== void 0) exceptionAttributes.push({
				key: reasonAttribute,
				value: { stringValue: reason }
			});
			events.push({
				name: "exception",
				timeUnixNano: String(status.endTime),
				droppedAttributesCount: 0,
				attributes: exceptionAttributes
			});
		}
	}
	const links = [];
	for (let i = 0; i < self.links.length; i++) {
		const link = self.links[i];
		links.push({
			traceId: link.span.traceId.padStart(32, "0"),
			spanId: link.span.spanId,
			attributes: entriesToAttributes(Object.entries(link.attributes)),
			droppedAttributesCount: 0
		});
	}
	return {
		traceId: self.traceId.padStart(32, "0"),
		spanId: self.spanId,
		parentSpanId: isSome(self.parent) ? self.parent.value.spanId : void 0,
		name: self.name,
		kind: SpanKind[self.kind],
		startTimeUnixNano: String(status.startTime),
		endTimeUnixNano: String(status.endTime),
		attributes,
		droppedAttributesCount: 0,
		events,
		droppedEventsCount: 0,
		status: otelStatus,
		links,
		droppedLinksCount: 0
	};
};
const StatusCode = {
	Unset: 0,
	Ok: 1,
	Error: 2
};
const SpanKind = {
	unspecified: 0,
	internal: 1,
	server: 2,
	client: 3,
	producer: 4,
	consumer: 5
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/observability/Otlp.js
/**
* Creates a combined OTLP layer for logs, metrics, and traces from
* OpenTelemetry configuration.
*
* **Details**
*
* Each signal is exported only when an endpoint is set and its own exporter
* variable includes `otlp`. Unlike the OpenTelemetry SDK specification, the
* exporter variables have no default, so an endpoint alone exports nothing.
* To export all three signals:
*
* ```sh
* export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318
* export OTEL_TRACES_EXPORTER=otlp
* export OTEL_METRICS_EXPORTER=otlp
* export OTEL_LOGS_EXPORTER=otlp
* ```
*
* The layer provides the `OtlpExporter.Flusher` shared by all enabled signals.
* It is provided even when configuration disables every signal, in which case
* `flush` is a no-op.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerFromConfig = (options) => mergeAll(layerFromConfig$3({
	resource: options?.resource,
	headers: options?.headers,
	concurrency: options?.concurrency,
	onDrop: options?.onDrop,
	excludeLogSpans: options?.loggerExcludeLogSpans,
	mergeWithExisting: options?.loggerMergeWithExisting
}), layerFromConfig$2({
	resource: options?.resource,
	headers: options?.headers
}), layerFromConfig$1({
	resource: options?.resource,
	headers: options?.headers,
	concurrency: options?.concurrency,
	onDrop: options?.onDrop,
	context: options?.tracerContext
}));

// src/telemetry.ts
/**
* The CLI's OpenTelemetry exporter: the one file of this package that imports `effect/observability`.
*
* @remarks
* `main.ts` loads this module with a dynamic `import("./telemetry.js")` only when `telemetryRequested` says the
* environment asks for export, so a run with no OTLP endpoint never loads the exporter. Nothing imports it
* statically; `__test__/boundaries.test.ts` holds both rules.
*
* @packageDocumentation
*/
/** The exporter as core builds it: it reads the `OTEL_*` variables through `Config` and dies on a value it cannot read. */
const exporter = layerFromConfig({ resource: {
	serviceName: "okfit",
	serviceVersion: CLI_VERSION
} }).pipe(provide(mergeAll(layerJson, layer$5)));
/**
* The exporter, configured from the standard `OTEL_*` variables: it posts spans to the OTLP endpoint only when
* `OTEL_TRACES_EXPORTER` includes `otlp` beside an endpoint, and installs a flusher and nothing else otherwise.
*
* @remarks
* The service name is `okfit` and the version is this package's own. The layer brings its own `HttpClient` and
* serialization, so `CliRuntime.main` needs no HTTP service on the platform for it. It keeps the CLI's logger: core's
* OTLP logger merges with the loggers already installed.
*
* A telemetry setting that cannot be read (an endpoint that is not a URL, a delay that is not a number) turns
* telemetry off for the run instead of failing it: core builds the exporter with `Effect.orDie`, and `CliRuntime.main`
* builds this layer before the program, so a defect would stop the command. The run proceeds and stderr gets one
* line that names the variable and never its value. `CliRuntime.main` reads nothing from this layer, so the fallback
* is an empty layer. The fallback replaces the whole of `Otlp.layerFromConfig`, so it drops all three signals'
* exporters: a logs or metrics exporter that had already built goes with the traces one.
*
* The kit's `TelemetryRedaction.layer` wraps the whole of it, so a failed span exports the error's tag where it would
* export the message and the stack trace, and the OTLP logger gets the redacted cause. The CLI's own stderr is
* unchanged.
*
* @internal
*/
const layer = TelemetryRedaction.layer(exporter.pipe(catchCause$1((cause) => hasInterruptsOnly(cause) ? empty : effectDiscard(error(telemetryOffLine(cause))))));

export { layer };