import { BaseProto, Class$1 as Class, CurrentLogAnnotations, CurrentLogSpans, CurrentLoggers as CurrentLoggers$1, DisablePropagation, Error as Error$1, IllegalArgumentError, NodeInspectSymbol, PipeInspectableProto, Reference, Service, TaggedError, Tracer, TracerEnabled, TracerTimingEnabled, Tuple, add, addFinalizer$1 as addFinalizer, andThen, array, asEquivalence, assignProperty, cached, callback, causePretty, constFalse, constTrue, contextWith, currentFiberTypeId, dual, effect, empty$3 as empty$5, ensure, ensuring, fail as fail$1, fail$2 as fail$3, fail$3 as fail$2, fail$4 as fail, failCause as failCause$1, failCause$2 as failCause, filterDisablePropagation, flatMap as flatMap$1, flatMap$1 as flatMap, fnUntraced$1 as fnUntraced, forever$1 as forever, format$1 as format, formatJson as formatJson$1, fromIterable as fromIterable$1, fromNullishOr, fromReasons, fromResult, fromStep, fromUndefinedOr, gen, get$1 as get, getOrUndefined$1, getOrUndefined$2 as getOrUndefined, getStackTraceLimit, hasInterrupts$1 as hasInterrupts, hasProperty, identity, interrupt, isEffect$1 as isEffect, isFailReason, isFailure$1 as isFailure, isInterruptReason, isNone, isSchedule, isSuccess, isSuccess$1, isTimeoutError, loggerMake, make$3 as make$8, make$6 as make$7, makeDieReason, makeEquivalence as makeEquivalence$2, makeFailReason, map as map$1, mapError, match$2 as match, matchCauseEffect, max, merge$1 as merge$2, merge$2 as merge$1, millis, nanos, none, onError, onInterrupt, or, pipeArguments, prettyErrors as prettyErrors$1, promise, provideService, provideServiceEffect, redact as redact$2, repeat, result, runSync, scope, seconds, service, setStackTraceLimit, some, strictEqual, structure, structuredMessage, succeed as succeed$1, succeed$5 as succeed, succeedContext, suspend, symbol, symbol$1, symbolRedactable, sync, tapError as tapError$1, toStep, tracerLogger as tracerLogger$1, tryPromise, try_ as try_$1, try_$1 as try_, uninterruptibleMask, unwrap as unwrap$1, updateContext, updateService, useSpan, void_$1 as void_, withFiber as withFiber$1, withFiber$1 as withFiber, withParentSpan } from "./Effect-4c02638a.js";
import { Clock, isNonEmpty$1 as isNonEmpty, isRedacted, make$1 as make$9, makeUnsafe, toEpochMillis, value } from "./Schema-bf825bef.js";
import { ensuring as ensuring$1, fail as fail$4, fromReadableStream, interruptWhen, mkArrayBuffer, suspend as suspend$1, toReadableStream, toReadableStreamEffect } from "./Console-af40d07d.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Tuple.js
/**
* Creates an `Equivalence` for tuples by comparing corresponding elements
* using the provided per-position `Equivalence`s. Two tuples are equivalent
* when all their corresponding elements are equivalent.
*
* **When to use**
*
* Use when you need an `Equivalence` to compare tuples element-by-element.
*
* **Details**
*
* This is an alias of `Equivalence.Tuple`.
*
* **Example** (Comparing tuples for equivalence)
*
* ```ts import.meta.vitest
* import { Equivalence, Tuple } from "effect"
*
* const eq = Tuple.makeEquivalence([
*   Equivalence.strictEqual<string>(),
*   Equivalence.strictEqual<number>()
* ])
*
* eq(["Alice", 30], ["Alice", 30]) // => true
* eq(["Alice", 30], ["Bob", 30]) // => false
* ```
*
* @see {@link makeOrder} – create an `Order` for tuples
* @stability stable
* @category instances
* @since 4.0.0
*/
const makeEquivalence$1 = Tuple;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Record.js
/**
* Checks whether a given `key` exists in a record.
*
* **Example** (Checking key membership)
*
* ```ts import.meta.vitest
* import { Record } from "effect"
*
* Record.has({ a: 1, b: 2 }, "a") // => true
* Record.has(Record.empty<string>(), "c") // => false
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const has = /*#__PURE__*/ dual(2, (self, key) => Object.hasOwn(self, key));
/**
* Retrieves the keys of a given record as an array.
*
* **Example** (Getting record keys)
*
* ```ts import.meta.vitest
* import { Record } from "effect"
*
* Record.keys({ a: 1, b: 2, c: 3 }) // => ["a", "b", "c"]
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const keys = (self) => Object.keys(self);
/**
* Checks whether all the keys and values in one record are also found in another record.
* Uses the provided equivalence function to compare values.
*
* **Example** (Checking subrecords with a custom equivalence)
*
* ```ts import.meta.vitest
* import { Equivalence, Record } from "effect"
*
* const isSubrecord = Record.isSubrecordBy(
*   Equivalence.make<string>((self, that) => self.toLowerCase() === that.toLowerCase())
* )
*
* const required: Record.ReadonlyRecord<string, string> = { role: "Admin" }
* const available: Record.ReadonlyRecord<string, string> = {
*   role: "admin",
*   status: "active"
* }
*
* isSubrecord(required, available) // => true
* isSubrecord({ role: "Admin", status: "inactive" }, available) // => false
* isSubrecord(required, { role: "editor", status: "active" }) // => false
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isSubrecordBy = (equivalence) => dual(2, (self, that) => {
	for (const key of keys(self)) if (!has(that, key) || !equivalence(self[key], that[key])) return false;
	return true;
});
/**
* Create an `Equivalence` for records using the provided `Equivalence` for values.
* Two records are considered equivalent if they have the same keys and their corresponding values are equivalent.
*
* **Example** (Comparing records with a value equivalence)
*
* ```ts import.meta.vitest
* import { Equal, Record } from "effect"
*
* const recordEquivalence = Record.makeEquivalence(Equal.asEquivalence<number>())
*
* recordEquivalence({ a: 1, b: 2 }, { a: 1, b: 2 }) // => true
* recordEquivalence({ a: 1, b: 2 }, { a: 1, b: 3 }) // => false
* ```
*
* @stability stable
* @category instances
* @since 4.0.0
*/
const makeEquivalence = (equivalence) => {
	const is = isSubrecordBy(equivalence);
	return (self, that) => is(self, that) && is(that, self);
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/Cookies.js
const TypeId$8 = "~effect/http/Cookies";
const CookieTypeId = "~effect/http/Cookies/Cookie";
/**
* Error reason describing why cookie construction failed, such as invalid name,
* value, domain, path, or infinite max-age.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var CookiesErrorReason = class extends Error$1 {};
const Proto$5 = {
	[TypeId$8]: TypeId$8,
	...BaseProto,
	toJSON() {
		return {
			_id: "effect/Cookies",
			cookies: this.cookies.map((cookie) => cookie.toJSON())
		};
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const make$6 = (cookies) => {
	const self = Object.create(Proto$5);
	self.cookies = cookies;
	return self;
};
/**
* Create a Cookies object from an Iterable
*
* **Details**
*
* Cookies are added in order, replacing cookies with the same name, domain and
* path.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromIterable = (cookies) => setAllCookie(empty$4, cookies);
/**
* Create a Cookies object from a set of Set-Cookie headers
*
* **Details**
*
* Cookies with the same name but a different `Domain` or `Path` are all kept.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromSetCookie = (headers) => {
	const arrayHeaders = typeof headers === "string" ? [headers] : headers;
	const cookies = [];
	for (const header of arrayHeaders) {
		const cookie = parseSetCookie(header.trim());
		if (cookie) cookies.push(cookie);
	}
	return fromIterable(cookies);
};
const cookieDomain = (cookie) => cookie.options?.domain?.replace(/^\./, "").toLowerCase() || void 0;
function parseSetCookie(header) {
	const parts = header.split(";").map((_) => _.trim()).filter((_) => _ !== "");
	if (parts.length === 0) return;
	const firstEqual = parts[0].indexOf("=");
	if (firstEqual === -1) return;
	const name = parts[0].slice(0, firstEqual).replace(cookieWhitespaceRegExp, "");
	if (!cookieNameRegExp.test(name)) return;
	const valueEncoded = parts[0].slice(firstEqual + 1).replace(cookieWhitespaceRegExp, "");
	const value = tryDecodeURIComponent(valueEncoded);
	if (parts.length === 1) return Object.assign(Object.create(CookieProto), {
		name,
		value,
		valueEncoded
	});
	const options = {};
	for (let i = 1; i < parts.length; i++) {
		const part = parts[i];
		const equalIndex = part.indexOf("=");
		const key = equalIndex === -1 ? part : part.slice(0, equalIndex).trim();
		const value = equalIndex === -1 ? void 0 : part.slice(equalIndex + 1).trim();
		switch (key.toLowerCase()) {
			case "domain": {
				if (value === void 0) break;
				const domain = value.trim().replace(/^\./, "");
				if (domain) options.domain = domain;
				break;
			}
			case "expires": {
				if (value === void 0) break;
				const date = new Date(value);
				if (!isNaN(date.getTime())) options.expires = date;
				break;
			}
			case "max-age":
				if (value === void 0 || !maxAgeRegExp.test(value)) break;
				options.maxAge = seconds(parseInt(value, 10));
				break;
			case "path":
				if (value === void 0) break;
				if (value[0] === "/") options.path = value;
				break;
			case "priority":
				if (value === void 0) break;
				switch (value.toLowerCase()) {
					case "low":
						options.priority = "low";
						break;
					case "medium":
						options.priority = "medium";
						break;
					case "high": options.priority = "high";
				}
				break;
			case "httponly":
				options.httpOnly = true;
				break;
			case "secure":
				options.secure = true;
				break;
			case "partitioned":
				options.partitioned = true;
				break;
			case "samesite":
				if (value === void 0) break;
				switch (value.toLowerCase()) {
					case "lax":
						options.sameSite = "lax";
						break;
					case "strict":
						options.sameSite = "strict";
						break;
					case "none": options.sameSite = "none";
				}
		}
	}
	return Object.assign(Object.create(CookieProto), {
		name,
		value,
		valueEncoded,
		options: Object.keys(options).length > 0 ? options : void 0
	});
}
/**
* An empty Cookies object
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const empty$4 = /*#__PURE__*/ make$6([]);
const cookieNameRegExp = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const cookieWhitespaceRegExp = /^[\t ]+|[\t ]+$/g;
const maxAgeRegExp = /^-?[0-9]+$/;
const CookieProto = {
	[CookieTypeId]: CookieTypeId,
	...BaseProto,
	toJSON() {
		return {
			_id: "effect/Cookies/Cookie",
			name: this.name,
			value: this.value,
			options: this.options
		};
	}
};
/**
* Adds multiple cookies to a Cookies object, replacing cookies with the same
* name, domain and path
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setAllCookie = /*#__PURE__*/ dual(2, (self, cookies) => {
	const result = self.cookies.slice();
	for (const cookie of cookies) {
		const domain = cookieDomain(cookie);
		const path = cookie.options?.path;
		const index = result.findIndex((existing) => existing.name === cookie.name && existing.options?.path === path && cookieDomain(existing) === domain);
		if (index !== -1) result.splice(index, 1);
		result.push(cookie);
	}
	return make$6(result);
});
const tryDecodeURIComponent = (str) => {
	try {
		return decodeURIComponent(str);
	} catch (_) {
		return str;
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/MultipartParser/internal/contentType.js
const defaultContentType = {
	value: "",
	parameters: /*#__PURE__*/ Object.create(null)
};
const extValueRE = /^(utf-8|iso-8859-1)'[a-z0-9-]*'((?:%[0-9a-f]{2}|[!#$&+.^_`|~\w-])*)$/i;
const pctEncodedRE = /%([0-9a-f]{2})/gi;
/**
* Decodes an RFC 8187 ext-value, returning `undefined` when it is malformed.
* ISO-8859-1 is decoded byte by byte because `TextDecoder` treats it as
* windows-1252.
*/
function decodeExtValue(value) {
	const match = extValueRE.exec(value);
	if (match === null) return;
	if (match[1].toLowerCase() === "iso-8859-1") return match[2].replace(pctEncodedRE, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
	try {
		return decodeURIComponent(match[2]);
	} catch {
		return;
	}
}
const defaultContentDisposition = {
	...defaultContentType,
	filename: void 0
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/Headers.js
/**
* Models HTTP headers for the unstable HTTP client and server modules.
*
* `Headers` values are immutable maps keyed by lowercase header name. This
* module converts common header inputs into that shape, provides helpers for
* reading and updating header values, and redacts configured sensitive headers
* when values are inspected.
*
* It also parses and formats the values of standard headers, such as HTTP
* dates, `Retry-After` and `Link`, with the tolerance the RFCs allow and
* nothing more. The string codecs for those values live in `Schema`, for
* example `Schema.DateTimeUtcFromHttpDate`, `Schema.RetryAfterFromString` and
* `Schema.LinkHeaderFromString`.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Runtime type identifier for `Headers` values.
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const TypeId$7 = /*#__PURE__*/ Symbol.for("~effect/http/Headers");
const Proto$4 = /*#__PURE__*/ Object.defineProperties(/*#__PURE__*/ Object.create(null), {
	[TypeId$7]: { value: TypeId$7 },
	[symbolRedactable]: { value(context) {
		return redact$1(this, get(context, CurrentRedactedNames$1));
	} },
	toJSON: { value() {
		return redact$2(this);
	} },
	[symbol]: { value(that) {
		return Equivalence$1(this, that);
	} },
	[symbol$1]: { value() {
		return structure(this);
	} },
	toString: { value: BaseProto.toString },
	[NodeInspectSymbol]: { value: BaseProto[NodeInspectSymbol] }
});
const make$5 = (input) => Object.assign(Object.create(Proto$4), input);
/**
* Provides an `Equivalence` instance that compares `Headers` by header names
* and string values.
*
* @stability unstable
* @category instances
* @since 4.0.0
*/
const Equivalence$1 = /*#__PURE__*/ makeEquivalence(/*#__PURE__*/ strictEqual());
/**
* An empty `Headers` collection.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const empty$3 = /*#__PURE__*/ Object.create(Proto$4);
/**
* Creates `Headers` from a record or iterable of header entries.
*
* **Details**
*
* Header names are normalized to lowercase. Array values in record input and repeated names in iterable input are joined with `", "`, and `undefined` values are omitted.
*
* **Gotchas**
*
* A comma-joined `Set-Cookie` value is not safe to forward as a single header. Use `response.cookies` for structured cookies on HTTP client responses.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromInput$1 = (input) => {
	if (input === void 0) return empty$3;
	else if (Symbol.iterator in input) {
		const out = Object.create(Proto$4);
		for (const [k, v] of input) {
			const key = k.toLowerCase();
			out[key] = key in out ? `${out[key]}, ${v}` : v;
		}
		return out;
	}
	const out = Object.create(Proto$4);
	for (const [k, v] of Object.entries(input)) if (Array.isArray(v)) out[k.toLowerCase()] = v.join(", ");
	else if (v !== void 0) out[k.toLowerCase()] = v;
	return out;
};
/**
* Treats an existing record as `Headers` unsafely.
*
* **Gotchas**
*
* This mutates the record's prototype and does not normalize header names; callers must provide the expected lowercase keys.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromRecordUnsafe = (input) => Object.setPrototypeOf(input, Proto$4);
/**
* Returns a new `Headers` collection with the given header set.
*
* **Details**
*
* The header name is normalized to lowercase.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const set = /*#__PURE__*/ dual(3, (self, key, value) => {
	const out = make$5(self);
	out[key.toLowerCase()] = value;
	return out;
});
/**
* Returns a new `Headers` collection with all provided headers set.
*
* **Details**
*
* Input headers are normalized with `fromInput` and override existing headers with the same lowercase name.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setAll$1 = /*#__PURE__*/ dual(2, (self, headers) => make$5({
	...self,
	...fromInput$1(headers)
}));
/**
* Returns a new `Headers` collection containing headers from both collections.
*
* **Details**
*
* Headers from the second collection override headers from the first collection with the same name.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const merge = /*#__PURE__*/ dual(2, (self, headers) => {
	const out = make$5(self);
	Object.assign(out, headers);
	return out;
});
/**
* Returns a new `Headers` collection with the named header removed.
*
* **Details**
*
* The provided header name is normalized to lowercase before removal.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const remove = /*#__PURE__*/ dual(2, (self, key) => {
	const out = make$5(self);
	delete out[key.toLowerCase()];
	return out;
});
/**
* Returns a new `Headers` collection with each named header removed.
*
* **Details**
*
* Each provided header name is normalized to lowercase before removal.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const removeMany = /*#__PURE__*/ dual(2, (self, keys) => {
	const out = make$5(self);
	for (const key of keys) delete out[key.toLowerCase()];
	return out;
});
/**
* Returns a plain record with selected header values wrapped in `Redacted`.
*
* **Details**
*
* String keys are normalized to lowercase before matching; regular expressions are tested against the stored header names.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const redact$1 = /*#__PURE__*/ dual(2, (self, key) => {
	const out = { ...self };
	const modify = (key) => {
		if (typeof key === "string") {
			const k = key.toLowerCase();
			if (k in self) out[k] = make$9(self[k]);
		} else for (const name in self) if (name.search(key) !== -1) out[name] = make$9(self[name]);
	};
	if (Array.isArray(key)) for (let i = 0; i < key.length; i++) modify(key[i]);
	else modify(key);
	return out;
});
/**
* Checks whether a header name matches one of the redaction patterns.
*
* **Details**
*
* String patterns are compared case-insensitively against the header name;
* regular expressions are tested against it. Use to avoid the record copy of
* `redact` when only a membership check is needed.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const isRedactedName$1 = (name, patterns) => {
	for (let i = 0; i < patterns.length; i++) {
		const pattern = patterns[i];
		if (typeof pattern === "string" ? equalsIgnoreCase(pattern, name) : name.search(pattern) !== -1) return true;
	}
	return false;
};
const equalsIgnoreCase = (a, b) => {
	const length = Math.min(a.length, b.length);
	for (let i = 0; i < length; i++) {
		const x = a.charCodeAt(i);
		const y = b.charCodeAt(i);
		if (x !== y) {
			if ((x | y) > 127) return a.toLowerCase() === b.toLowerCase();
			const lower = x | 32;
			if (lower !== (y | 32) || lower < 97 || lower > 122) return false;
		}
	}
	return a.length === b.length;
};
/**
* Context reference listing header names or patterns that should be redacted when `Headers` are inspected or rendered.
*
* **Details**
*
* Defaults include `authorization`, `cookie`, `set-cookie` and `x-api-key`.
* A custom list replaces the defaults. Matching uses `isRedactedName`.
* Use `UrlParams.CurrentRedactedNames` for query parameters.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const CurrentRedactedNames$1 = /*#__PURE__*/ Reference("effect/Headers/CurrentRedactedNames", { defaultValue: () => [
	"authorization",
	"cookie",
	"set-cookie",
	"x-api-key"
] });
const HeaderParseErrorTypeId = "~effect/http/Headers/HeaderParseError";
/**
* Error reason describing which header value failed to parse.
*
* **Details**
*
* `input` is the raw header value that was rejected.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var HeaderParseErrorReason = class extends Error$1 {};
/**
* Error returned when a header value does not match its grammar.
*
* **Details**
*
* Inspect `reason` to find the header that failed and the rejected input.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var HeaderParseError = class HeaderParseError extends (/*#__PURE__*/ TaggedError("HeaderParseError")) {
	/**
	* Creates a header parse error from a reason tag and the rejected input.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	static fromReason(reason, input) {
		return new HeaderParseError({ reason: new HeaderParseErrorReason({
			_tag: reason,
			input
		}) });
	}
	/**
	* Marks this value as a header parse error for runtime guards.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	[HeaderParseErrorTypeId] = HeaderParseErrorTypeId;
	/**
	* Names the failed header and the rejected input.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		return `${this.reason._tag}: ${JSON.stringify(this.reason.input)}`;
	}
};
const monthNames = [
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug",
	"sep",
	"oct",
	"nov",
	"dec"
];
const httpDateFormats = [
	/^(?:mon|tue|wed|thu|fri|sat|sun), (?<day>\d{2}) (?<month>[a-z]{3}) (?<year>\d{4}) (?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2}) gmt$/i,
	/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday), (?<day>\d{2})-(?<month>[a-z]{3})-(?<year>\d{2}) (?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2}) gmt$/i,
	/^(?:mon|tue|wed|thu|fri|sat|sun) (?<month>[a-z]{3}) (?<day> \d|\d{2}) (?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2}) (?<year>\d{4})$/i
];
const httpDateToMillis = (input) => {
	for (const format of httpDateFormats) {
		const groups = format.exec(input)?.groups;
		if (groups === void 0) continue;
		const month = monthNames.indexOf(groups.month.toLowerCase());
		const hour = Number(groups.hour);
		const minute = Number(groups.minute);
		const second = Number(groups.second);
		if (month === -1 || hour > 23 || minute > 59 || second > 60) return;
		let year = Number(groups.year);
		if (groups.year.length === 2) year += year < 70 ? 2e3 : 1900;
		const day = Number(groups.day);
		const date = /* @__PURE__ */ new Date(0);
		date.setUTCFullYear(year, month, day);
		if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return;
		return date.getTime() + ((hour * 60 + minute) * 60 + second) * 1e3;
	}
};
/**
* Creates a `Retry-After` value from an HTTP date.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const retryAfterDateTime = (dateTime) => ({
	_tag: "DateTime",
	dateTime
});
const wholeSeconds = /^\d+$/;
const nanosPerSecond = /*#__PURE__*/ BigInt(1e9);
/**
* Parses a `Retry-After` header value.
*
* **Details**
*
* Accepts whole non-negative seconds (`120`) of any size, read exactly, or an
* HTTP date in any of the formats {@link parseHttpDate} accepts. Fractional,
* negative, exponent and non-finite numbers are rejected, as are dates in
* other formats.
*
* @stability unstable
* @category header values
* @since 4.0.0
*/
const parseRetryAfter$1 = (input) => {
	const trimmed = input.trim();
	if (wholeSeconds.test(trimmed)) {
		const seconds$1 = Number(trimmed);
		const duration = Number.isSafeInteger(seconds$1 * 1e3) ? seconds(seconds$1) : nanos(BigInt(trimmed) * nanosPerSecond);
		return succeed({
			_tag: "Duration",
			duration
		});
	}
	const millis = httpDateToMillis(trimmed);
	return millis === void 0 ? fail(HeaderParseError.fromReason("InvalidRetryAfter", input)) : succeed(retryAfterDateTime(makeUnsafe(millis)));
};
/**
* Computes how long to wait for a `Retry-After` value, measured from `now`
* in epoch milliseconds.
*
* **Details**
*
* A date that is already in the past yields a zero duration, never a
* negative one. Compute the delay when the retry is scheduled rather than
* when the header is parsed, so the wait reflects the time already spent.
*
* @stability unstable
* @category header values
* @since 4.0.0
*/
const retryAfterDelay$1 = (self, now) => self._tag === "Duration" ? self.duration : millis(Math.max(0, toEpochMillis(self.dateTime) - now));
const isLinkWhitespace = (char) => char === " " || char === "	";
/**
* Parses a `Link` header value into its links.
*
* **Details**
*
* Parsing follows the forgiving algorithm of RFC 8288 Appendix B and never
* fails, so it returns an array rather than a `Result`. When it reaches input
* that is not a link-value, it stops and returns the links read so far.
*
* - Parameter names and relation types are lowercased.
* - For every parameter, including `rel` and extended parameters such as
*   `title*`, the first occurrence wins.
* - An extended parameter such as `title*` is decoded as RFC 8187 and stored
*   under `title`, replacing the plain form. An undecodable value is ignored,
*   leaving the plain form. `rel*` never sets the relation types.
*
* **Gotchas**
*
* Targets are returned as written, and `anchor` is kept as an ordinary
* parameter. `HttpClientResponse.links` resolves targets against the response
* URL and skips links that have an `anchor` parameter.
*
* **Example** (Reading a pagination link)
*
* ```ts import.meta.vitest
* import { Headers } from "effect/http"
*
* const links = Headers.parseLink('</items?page=2>; rel="next last", </items?page=1>; rel="prev"')
* links.find((link) => link.rel.includes("next"))?.target // => "/items?page=2"
* ```
*
* @see {@link formatLink} for the inverse operation
*
* @stability unstable
* @category header values
* @since 4.1.6
*/
const parseLink = (input) => {
	const links = [];
	const length = input.length;
	let i = 0;
	const skipWhitespace = () => {
		while (isLinkWhitespace(input[i])) i++;
	};
	while (true) {
		while (isLinkWhitespace(input[i]) || input[i] === ",") i++;
		if (input[i] !== "<") break;
		const end = input.indexOf(">", i + 1);
		if (end === -1) break;
		const target = input.slice(i + 1, end);
		i = end + 1;
		const plain = /* @__PURE__ */ new Map();
		const extended = /* @__PURE__ */ new Map();
		while (true) {
			skipWhitespace();
			if (input[i] !== ";") break;
			i++;
			skipWhitespace();
			const nameStart = i;
			while (i < length && input[i] !== "=" && input[i] !== ";" && input[i] !== "," && !isLinkWhitespace(input[i])) i++;
			const name = input.slice(nameStart, i).toLowerCase();
			skipWhitespace();
			let paramValue = "";
			if (input[i] === "=") {
				i++;
				skipWhitespace();
				if (input[i] === "\"") {
					i++;
					while (i < length && input[i] !== "\"") {
						if (input[i] === "\\") i++;
						paramValue += input.charAt(i);
						i++;
					}
					i++;
				} else {
					const valueStart = i;
					while (i < length && input[i] !== ";" && input[i] !== ",") i++;
					paramValue = input.slice(valueStart, i).trim();
				}
			}
			if (name.length > 1 && name.endsWith("*")) {
				const baseName = name.slice(0, -1);
				if (!extended.has(baseName)) extended.set(baseName, decodeExtValue(paramValue));
			} else if (name !== "" && !plain.has(name)) plain.set(name, paramValue);
		}
		const rel = plain.get("rel");
		for (const [name, decoded] of extended) if (decoded !== void 0) plain.set(name, decoded);
		plain.delete("rel");
		links.push({
			target,
			rel: rel?.toLowerCase().split(/[ \t]+/).filter(isNonEmpty) ?? [],
			params: Object.fromEntries(plain)
		});
	}
	return links;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/urlParams.js
/** @internal */
const unwrap = (value$1) => typeof value$1 === "string" ? value$1 : value(value$1);
/** @internal */
const stripSearchAndHash = (url) => {
	const queryIndex = url.indexOf("?");
	const hashIndex = url.indexOf("#");
	if (queryIndex === -1) return hashIndex === -1 ? url : url.slice(0, hashIndex);
	if (hashIndex === -1) return url.slice(0, queryIndex);
	return url.slice(0, Math.min(queryIndex, hashIndex));
};
const bodyDecoder = /*#__PURE__*/ new TextDecoder("utf-8", { ignoreBOM: true });
/** @internal */
const fromBody = (bytes) => new URLSearchParams(bodyDecoder.decode(bytes).replace(/^\?/, "%3F"));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/UrlParams.js
/**
* Models URL query parameters as ordered string pairs.
*
* `UrlParams` is used for HTTP client query strings, URL-encoded form bodies,
* and server-side decoding. Values can be built from records, iterables, or
* native `URLSearchParams`, then updated, serialized, converted to a `URL`, or
* decoded with schemas.
*
* @stability unstable
* @since 4.0.0
*/
const TypeId$6 = "~effect/http/UrlParams";
/**
* Returns `true` when a value is a `UrlParams` instance.
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isUrlParams = (u) => hasProperty(u, TypeId$6);
const Proto$3 = {
	...PipeInspectableProto,
	[TypeId$6]: TypeId$6,
	[Symbol.iterator]() {
		return this.params[Symbol.iterator]();
	},
	[symbolRedactable](context) {
		return {
			_id: "UrlParams",
			params: Object.fromEntries(redact(this, get(context, CurrentRedactedNames)))
		};
	},
	toJSON() {
		return redact$2(this);
	},
	[symbol](that) {
		return Equivalence(this, that);
	},
	[symbol$1]() {
		return array(this.params.flat());
	}
};
/**
* Creates `UrlParams` from ordered key-value pairs.
*
* **Details**
*
* The input pairs are used as-is and are not coerced or normalized.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$4 = (params) => {
	const self = Object.create(Proto$3);
	self.params = params;
	return self;
};
/**
* Creates `UrlParams` from a supported input shape.
*
* **Details**
*
* Primitive values are converted to strings, arrays produce repeated parameters,
* nested records use bracket notation, and `undefined` values are omitted.
* `Redacted` values are kept as-is.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromInput = (input) => {
	if (isUrlParams(input)) return input;
	const parsed = fromInputNested(input);
	const out = [];
	for (let i = 0; i < parsed.length; i++) if (Array.isArray(parsed[i][0])) {
		const [keys, value] = parsed[i];
		out.push([`${keys[0]}[${keys.slice(1).join("][")}]`, value]);
	} else out.push(parsed[i]);
	return make$4(out);
};
const fromInputNested = (input) => {
	const entries = typeof input[Symbol.iterator] === "function" ? fromIterable$1(input) : Object.entries(input);
	const out = [];
	for (const [key, value] of entries) if (Array.isArray(value)) {
		for (let i = 0; i < value.length; i++) if (value[i] !== void 0) out.push([key, coerce(value[i])]);
	} else if (value !== null && typeof value === "object" && !isRedacted(value)) {
		const nested = fromInputNested(value);
		for (const [k, v] of nested) out.push([[key, ...typeof k === "string" ? [k] : k], v]);
	} else if (value !== void 0) out.push([key, coerce(value)]);
	return out;
};
const coerce = (value) => isRedacted(value) ? value : String(value);
/**
* Provides an order-sensitive `Equivalence` instance for `UrlParams`.
*
* **Details**
*
* Two values are equivalent when they contain the same key-value pairs in the same
* order.
*
* @stability unstable
* @category instances
* @since 4.0.0
*/
const Equivalence = /*#__PURE__*/ make$7((a, b) => arrayEquivalence(a.params, b.params));
const arrayEquivalence = /*#__PURE__*/ makeEquivalence$2(/*#__PURE__*/ makeEquivalence$1([/*#__PURE__*/ strictEqual(), /*#__PURE__*/ asEquivalence()]));
/**
* An empty `UrlParams` value.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const empty$2 = /*#__PURE__*/ make$4([]);
/**
* Sets multiple query parameters from input.
*
* **Details**
*
* Keys present in the input replace existing values for those keys, while
* unmentioned existing parameters are preserved.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setAll = /*#__PURE__*/ dual(2, (self, input) => {
	const params = fromInput(input).params.slice();
	const keys = /* @__PURE__ */ new Set();
	for (let i = 0; i < params.length; i++) keys.add(params[i][0]);
	for (let i = 0; i < self.params.length; i++) {
		if (keys.has(self.params[i][0])) continue;
		params.push(self.params[i]);
	}
	return make$4(params);
});
/**
* Returns the parameter pairs with selected values wrapped in `Redacted`.
*
* **Details**
*
* Keeps `Redacted` values and wraps values whose names match `isRedactedName`,
* preserving order and repeated names.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const redact = /*#__PURE__*/ dual(2, (self, key) => {
	const patterns = Array.isArray(key) ? key : [key];
	return self.params.map(([name, value]) => [name, typeof value === "string" && isRedactedName(name, patterns) ? make$9(value) : value]);
});
/**
* Checks whether a parameter name matches one of the redaction patterns.
*
* **Details**
*
* String patterns match case-insensitively; regular expressions test the name.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const isRedactedName = isRedactedName$1;
/**
* Redacts URL userinfo and the values of matching query parameters.
*
* **Details**
*
* Replaces userinfo with `REDACTED:REDACTED` and query values with `REDACTED`
* when their decoded names match `isRedactedName`. Preserves all other text.
* When names are omitted, uses the current fiber's `CurrentRedactedNames`,
* falling back to the defaults outside a fiber.
*
* **Example** (Redacting a signed URL)
*
* ```ts import.meta.vitest
* import { UrlParams } from "effect/http"
*
* const url = UrlParams.redactUrl("https://bucket.test/file?Signature=abc&size=1")
* url // => "https://bucket.test/file?Signature=REDACTED&size=1"
* ```
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const redactUrl = (url, redactedNames = currentRedactedNames()) => {
	if (url.includes("@")) url = redactUserinfo(url);
	const queryStart = url.indexOf("?");
	if (queryStart === -1 || redactedNames.length === 0) return url;
	const hashStart = url.indexOf("#");
	if (hashStart !== -1 && hashStart < queryStart) return url;
	const queryEnd = hashStart === -1 ? url.length : hashStart;
	return url.slice(0, queryStart + 1) + redactQuery(url.slice(queryStart + 1, queryEnd), redactedNames) + url.slice(queryEnd);
};
const authorityStart = /^(?:(https?|ftp|wss?):[/\\]*|[a-z][a-z\d+.-]*:\/\/|[/\\]{2,})/i;
const specialAuthorityEnd = /[/\\?#]/;
const authorityEnd = /[/?#]/;
const redactUserinfo = (url) => {
	let normalized = "";
	const offsets = [];
	for (let i = 0; i < url.length; i++) {
		const code = url.charCodeAt(i);
		if (code === 9 || code === 10 || code === 13 || normalized === "" && code <= 32) continue;
		normalized += url[i];
		offsets.push(i);
	}
	const authority = authorityStart.exec(normalized);
	if (authority === null) return url;
	const start = authority[0].length;
	const special = authority[1] !== void 0 || !authority[0].includes(":");
	const rest = normalized.slice(start);
	const end = rest.search(special ? specialAuthorityEnd : authorityEnd);
	const userinfoEnd = (end === -1 ? rest : rest.slice(0, end)).lastIndexOf("@");
	return userinfoEnd === -1 ? url : url.slice(0, offsets[start]) + "REDACTED:REDACTED" + url.slice(offsets[start + userinfoEnd]);
};
const redactQuery = (query, redactedNames) => query.split("&").map((part) => {
	const index = part.indexOf("=");
	return index !== -1 && isRedactedName(decodeQueryKey(part.slice(0, index)), redactedNames) ? part.slice(0, index + 1) + "REDACTED" : part;
}).join("&");
const decodeQueryKey = (key) => {
	if (!key.includes("%") && !key.includes("+")) return key;
	try {
		return decodeURIComponent(key.replace(/\+/g, " "));
	} catch {
		return key;
	}
};
const currentRedactedNames = () => get(globalThis["~effect/Fiber/currentFiber"]?.context ?? empty$5(), CurrentRedactedNames);
/**
* Query parameter names or patterns to redact in inspection, spans and errors.
*
* **Details**
*
* Defaults match the OpenTelemetry `url.full` list: `X-Amz-Signature`,
* `X-Amz-Credential`, `X-Amz-Security-Token`, `AWSAccessKeyId`, `Signature`,
* `sig` and `X-Goog-Signature`.
* A custom list replaces the defaults. Matching uses `isRedactedName`.
* Redaction leaves request URLs and parameter values unchanged. `Redacted`
* values are redacted regardless of this list.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const CurrentRedactedNames = /*#__PURE__*/ Reference("effect/http/UrlParams/CurrentRedactedNames", { defaultValue: () => [
	"X-Amz-Signature",
	"X-Amz-Credential",
	"X-Amz-Security-Token",
	"AWSAccessKeyId",
	"Signature",
	"sig",
	"X-Goog-Signature"
] });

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
const make$3 = loggerMake;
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
const mapSpans = (inner, change) => make$8({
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
const redactLogger = (inner, redact) => make$3((options) => {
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
		return unwrap$1(gen(function* () {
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

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpBody.js
const TypeId$5 = "~effect/http/HttpBody";
var Proto$2 = class {
	[TypeId$5];
	constructor() {
		this[TypeId$5] = TypeId$5;
	}
	[NodeInspectSymbol]() {
		return this.toJSON();
	}
	toString() {
		return format(this, { ignoreToString: true });
	}
};
/**
* HTTP body variant representing the absence of request content.
*
* @stability unstable
* @category models
* @since 4.0.0
*/
var Empty = class extends Proto$2 {
	_tag = "Empty";
	toJSON() {
		return {
			_id: "effect/HttpBody",
			_tag: "Empty"
		};
	}
};
/**
* Provides the singleton empty HTTP body.
*
* **When to use**
*
* Use when you need an HTTP body value that represents no body content.
*
* @stability unstable
* @category constants
* @since 4.0.0
*/
const empty$1 = /*#__PURE__*/ new Empty();
/**
* HTTP body variant backed by a `Uint8Array`.
*
* **Details**
*
* It stores the bytes, content type, and byte length.
*
* @stability unstable
* @category models
* @since 4.0.0
*/
var Uint8Array$1 = class extends Proto$2 {
	_tag = "Uint8Array";
	contentType;
	contentLength;
	/** Original text retained for adapters that can skip encoding. */
	text;
	_body;
	constructor(body, contentType, contentLength, text) {
		super();
		this._body = body;
		this.text = text;
		this.contentType = contentType;
		this.contentLength = contentLength;
	}
	get body() {
		return this._body ??= encodeText(this.text);
	}
	toJSON() {
		return {
			_id: "effect/HttpBody",
			_tag: "Uint8Array",
			body: this.contentType.startsWith("text/") || this.contentType.endsWith("json") ? new TextDecoder().decode(this.body) : `Uint8Array(${this.body.length})`,
			contentType: this.contentType,
			contentLength: this.contentLength
		};
	}
};
/**
* Creates a byte-array HTTP body.
*
* **Details**
*
* The content type defaults to `application/octet-stream`, and the content length is the byte array length.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const uint8Array = (body, contentType) => new Uint8Array$1(body, contentType ?? "application/octet-stream", body.length);
const encoder = /*#__PURE__*/ new TextEncoder();
const buffer = globalThis.Buffer;
const encodeText = buffer !== void 0 ? (body) => buffer.from(body, "utf8") : (body) => encoder.encode(body);
/**
* Creates a UTF-8 encoded text HTTP body.
*
* **Details**
*
* The content type defaults to `text/plain`. Text bodies are encoded lazily.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const text = (body, contentType) => {
	if (typeof body !== "string") body = body === void 0 ? "" : String(body);
	if (buffer !== void 0) return new Uint8Array$1(void 0, contentType ?? "text/plain", buffer.byteLength(body, "utf8"), body);
	const bytes = encoder.encode(body);
	return new Uint8Array$1(bytes, contentType ?? "text/plain", bytes.length, body);
};
/**
* HTTP body variant backed by a stream of `Uint8Array` chunks.
*
* @stability unstable
* @category models
* @since 4.0.0
*/
var Stream = class extends Proto$2 {
	_tag = "Stream";
	stream;
	contentType;
	contentLength;
	constructor(stream, contentType, contentLength) {
		super();
		this.stream = stream;
		this.contentType = contentType;
		this.contentLength = contentLength;
	}
	toJSON() {
		return {
			_id: "effect/HttpBody",
			_tag: "Stream",
			contentType: this.contentType,
			contentLength: this.contentLength
		};
	}
};
/**
* Creates a streaming HTTP body from a stream of byte chunks.
*
* **Details**
*
* The content type defaults to `application/octet-stream`; content length is optional.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const stream = (body, contentType, contentLength) => new Stream(body, contentType ?? "application/octet-stream", contentLength);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/clientPath.js
/** @internal */
const CurrentClientPath = /*#__PURE__*/ Reference("effect/http/internal/clientPath/CurrentClientPath", { defaultValue: () => void 0 });
/** @internal */
const currentClientPath = () => get(globalThis["~effect/Fiber/currentFiber"]?.context ?? empty$5(), CurrentClientPath);
/**
* Replaces the path of a URL with its redacted form. A pathname that does not
* match the expected sent pathname is replaced by `/REDACTED`.
*
* @internal
*/
const redactClientPath = (url, path) => {
	if (path.redacted === void 0) return url;
	const head = stripSearchAndHash(url);
	const origin = /^[a-z][a-z\d+.-]*:\/\/[^/]*/i.exec(head)?.[0] ?? "";
	const pathname = head.slice(origin.length);
	if (pathname === path.redacted) return url;
	const tail = url.slice(head.length);
	return origin + (pathname === path.sent ? path.redacted : "/REDACTED") + tail;
};
/**
* The declared path of a request, while its URL still ends with the path the
* client built. Base URL prefixes keep it, path rewrites drop it.
*
* @internal
*/
const urlTemplate = (url, path) => path?.template !== void 0 && stripSearchAndHash(url).endsWith(path.path) ? path.template : void 0;
/** @internal */
const withoutTemplate = (path) => path?.template === void 0 ? path : {
	sent: path.sent,
	redacted: path.redacted
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpClientError.js
/**
* Typed failure model for Effect HTTP client operations.
*
* HTTP clients wrap request construction, transport, status-code validation, and
* response decoding failures in `HttpClientError`. The wrapper keeps the failed
* request and the specific failure reason together, so callers can handle client
* failures uniformly while still matching on the reason `_tag` for retry
* policy, logging, metrics, and user-facing messages.
*
* @stability unstable
* @since 4.0.0
*/
const TypeId$4 = "~effect/http/HttpClientError";
/**
* Returns `true` when a value is an `HttpClientError`.
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isHttpClientError = (u) => hasProperty(u, TypeId$4);
/**
* Error wrapper for HTTP client failures, exposing the failed request and the optional response through its `reason`.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var HttpClientError = class extends (/*#__PURE__*/ TaggedError("HttpClientError")) {
	constructor(props) {
		if ("cause" in props.reason) super({
			...props,
			cause: props.reason.cause
		});
		else super(props);
	}
	/**
	* Marks this value as an HTTP client error for runtime guards.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	[TypeId$4] = TypeId$4;
	/**
	* HTTP request associated with the client failure.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get request() {
		return this.reason.request;
	}
	/**
	* HTTP response associated with the client failure, when one was received.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get response() {
		return "response" in this.reason ? this.reason.response : void 0;
	}
	get message() {
		return this.reason.message;
	}
	toJSON() {
		const json = super.toJSON();
		if (this.reason._tag === "InvalidUrlError") delete json.cause;
		return json;
	}
};
const formatReason = (tag) => tag.endsWith("Error") ? tag.slice(0, -5) : tag;
const formatMessage = (reason, description, info) => description ? `${reason}: ${description} (${info})` : `${reason} error (${info})`;
const responseRedactedNames = /*#__PURE__*/ new WeakMap();
const responseRedactedPaths = /*#__PURE__*/ new WeakMap();
const redactedUrls = /*#__PURE__*/ new WeakMap();
const addRedactedNames = (reason, names, paths) => {
	let url = redactedUrls.get(reason);
	if (url === void 0) return;
	if (names !== void 0) url = redactUrl(url, names);
	for (const path of paths ?? []) url = redactClientPath(url, path);
	redactedUrls.set(reason, url);
};
/** @internal */
const addResponseRedactedNames = (response, names, path) => {
	const existing = responseRedactedNames.get(response);
	responseRedactedNames.set(response, existing === void 0 ? names : [...existing, ...names]);
	if (path?.redacted !== void 0) responseRedactedPaths.set(response, [...responseRedactedPaths.get(response) ?? [], path]);
};
/**
* Adds the names of the executing fiber to the errors a runner failed with,
* once the failure is back on that fiber.
*
* @internal
*/
const addFailureRedactedNames = (cause, names, path) => {
	for (const reason of cause.reasons) if (isFailReason(reason) && isHttpClientError(reason.error)) addRedactedNames(reason.error.reason, names, path && [path]);
};
const ReasonError = (tag) => {
	class Base extends TaggedError(tag) {
		constructor(props) {
			super(props);
			const url = redactUrl(props.request.url);
			const path = currentClientPath();
			redactedUrls.set(this, path === void 0 ? url : redactClientPath(url, path));
			if (props.response !== void 0) addRedactedNames(this, responseRedactedNames.get(props.response), responseRedactedPaths.get(props.response));
		}
	}
	return Base;
};
const redactedUrl = (reason) => redactUrl(redactedUrls.get(reason) ?? reason.request.url);
const formatMethodAndUrl = (reason) => `${reason.request.method} ${redactedUrl(reason)}`;
const reasonToJSON = (reason, json) => ({
	...json,
	request: {
		_id: "HttpClientRequest",
		method: reason.request.method,
		url: redactedUrl(reason)
	},
	..."response" in reason ? { response: {
		_id: "HttpClientResponse",
		status: reason.response.status
	} } : void 0
});
/**
* Error describing transport-level failures that occur while sending an HTTP request.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var TransportError = class extends (/*#__PURE__*/ ReasonError("TransportError")) {
	/**
	* Formats the request method and URL for transport error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the transport error message from the optional description and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
	}
	toJSON() {
		return reasonToJSON(this, super.toJSON());
	}
};
/**
* Error describing failures while encoding an HTTP request body.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var EncodeError = class extends (/*#__PURE__*/ ReasonError("EncodeError")) {
	/**
	* Formats the request method and URL for request encoding error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the request encoding error message from the optional description and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
	}
	toJSON() {
		return reasonToJSON(this, super.toJSON());
	}
};
/**
* Error describing failures while constructing a URL from an HTTP client request.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var InvalidUrlError = class extends (/*#__PURE__*/ ReasonError("InvalidUrlError")) {
	/**
	* Formats the request method and URL for invalid URL error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the invalid URL error message from the optional description and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
	}
	toJSON() {
		const { cause: _, ...rest } = reasonToJSON(this, super.toJSON());
		return rest;
	}
};
/**
* Response error for HTTP responses rejected because of their status code.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var StatusCodeError = class extends (/*#__PURE__*/ ReasonError("StatusCodeError")) {
	/**
	* Formats the request method and URL for status code error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the status code error message from the response status, optional description, and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		const info = `${this.response.status} ${this.methodAndUrl}`;
		return formatMessage(formatReason(this._tag), this.description, info);
	}
	toJSON() {
		return reasonToJSON(this, super.toJSON());
	}
};
/**
* Response error for failures while decoding an HTTP response, including a
* response with an undeclared status.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var DecodeError = class extends (/*#__PURE__*/ ReasonError("DecodeError")) {
	/**
	* Formats the request method and URL for response decoding error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the response decoding error message from the response status, optional description, and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		const info = `${this.response.status} ${this.methodAndUrl}`;
		return formatMessage(formatReason(this._tag), this.description, info);
	}
	toJSON() {
		return reasonToJSON(this, super.toJSON());
	}
};
/**
* Response error for operations that expected a response body but received an empty body.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var EmptyBodyError = class extends (/*#__PURE__*/ ReasonError("EmptyBodyError")) {
	/**
	* Formats the request method and URL for empty response body error messages.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get methodAndUrl() {
		return formatMethodAndUrl(this);
	}
	/**
	* Builds the empty body error message from the response status, optional description, and request details.
	*
	* @stability unstable
	* @since 4.0.0
	*/
	get message() {
		const info = `${this.response.status} ${this.methodAndUrl}`;
		return formatMessage(formatReason(this._tag), this.description, info);
	}
	toJSON() {
		return reasonToJSON(this, super.toJSON());
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpMethod.js
/**
* Provides a readonly set containing every supported `HttpMethod` literal.
*
* **When to use**
*
* Use when you need to iterate over or test membership against every supported
* HTTP method literal.
*
* @stability unstable
* @category constants
* @since 4.0.0
*/
const all = /*#__PURE__*/ new Set([
	"GET",
	"POST",
	"PUT",
	"DELETE",
	"PATCH",
	"HEAD",
	"OPTIONS",
	"TRACE",
	"QUERY"
]);
/**
* Provides tuples mapping each supported HTTP method to its short
* request-constructor name.
*
* **When to use**
*
* Use when you need the mapping from supported HTTP method literals to their
* short request-constructor names.
*
* @stability unstable
* @category constants
* @since 4.0.0
*/
const allShort = [
	["GET", "get"],
	["POST", "post"],
	["PUT", "put"],
	["DELETE", "del"],
	["PATCH", "patch"],
	["HEAD", "head"],
	["OPTIONS", "options"],
	["TRACE", "trace"],
	["QUERY", "query"]
];
/**
* Checks whether a value is a `HttpMethod`.
*
* **Example** (Checking HTTP method values)
*
* ```ts import.meta.vitest
* import { HttpMethod } from "effect/http"
*
* HttpMethod.isHttpMethod("GET") // => true
* HttpMethod.isHttpMethod("get") // => false
* HttpMethod.isHttpMethod(1) // => false
* ```
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isHttpMethod = (u) => all.has(u);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/compressionBody.js
/**
* @internal
*/
const compressionTransformWeb = (format) => (stream) => stream.pipeThrough(new CompressionStream(format));
/**
* @internal
*/
const singleChunkStream = (data) => new ReadableStream({ start(controller) {
	controller.enqueue(data);
	controller.close();
} });
/**
* @internal
*/
const compressBody$1 = (body, algorithm, options) => {
	if (body._tag !== "Uint8Array" && body._tag !== "Stream") return succeed$1(body);
	if (body.contentLength !== void 0 && body.contentLength < (options?.minSize ?? 1024)) return succeed$1(body);
	if (body._tag === "Uint8Array") return map$1(promise(() => new globalThis.Response(compressionTransformWeb(algorithm)(singleChunkStream(body.body))).arrayBuffer()), (buffer) => uint8Array(new Uint8Array(buffer), body.contentType));
	return succeed$1(stream(fromReadableStream({
		evaluate: () => compressionTransformWeb(algorithm)(toReadableStream(body.stream)),
		onError: identity
	}), body.contentType));
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/httpBody.js
/**
* @internal
*/
const updateHeaders$1 = (headers, body) => {
	if (body._tag === "Empty" || body._tag === "FormData") return remove(remove(headers, "content-type"), "content-length");
	headers = body.contentType === void 0 ? remove(headers, "content-type") : set(headers, "content-type", body.contentType);
	return updateContentLength(headers, body);
};
/**
* @internal
*/
const updateContentLength = (headers, body) => {
	const contentLength = body._tag === "Empty" || body._tag === "FormData" ? void 0 : body.contentLength;
	return contentLength === void 0 ? remove(headers, "content-length") : set(headers, "content-length", contentLength.toString());
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/Url.js
/**
* Parses and edits platform `URL` values.
*
* The HTTP modules use the standard `URL` object as their URL representation.
* This module adds safe parsing and helpers that return updated copies when
* changing credentials, host, path, protocol, query, or hash parts. Query
* strings can also be read or updated through `UrlParams`.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Error returned when constructing a `URL` fails.
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var UrlError = class extends (/*#__PURE__*/ TaggedError("UrlError")) {};
/**
* Creates a `URL` safely by appending `UrlParams` and an optional hash to a URL string.
*
* **Details**
*
* Returns a `Result` that fails with `UrlError` if the URL cannot be constructed.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$2 = (url, params, hash) => try_({
	try: () => {
		const urlInstance = new URL(url, baseUrl());
		for (let i = 0; i < params.params.length; i++) {
			const [key, value] = params.params[i];
			if (value !== void 0) urlInstance.searchParams.append(key, unwrap(value));
		}
		if (hash !== void 0) urlInstance.hash = hash;
		return urlInstance;
	},
	catch: (cause) => new UrlError({ cause })
});
const baseUrl = () => {
	if ("location" in globalThis && globalThis.location !== void 0 && globalThis.location.origin !== void 0 && globalThis.location.pathname !== void 0) {
		const base = location.origin + location.pathname;
		try {
			return new URL(base).href;
		} catch {
			return;
		}
	}
};
/**
* Parses a URL string safely into a `URL` object, returning a `Result` type for
* error handling.
*
* **Details**
*
* This function converts a string into a `URL` object, enabling safe URL
* parsing with built-in error handling. If the string is invalid or fails to
* parse, this function does not throw an error; instead, it wraps the error in
* a `IllegalArgumentError` and returns it as the `Failure` value of an
* `Result`. The `Success` value contains the successfully parsed `URL`.
*
* An optional `base` parameter can be provided to resolve relative URLs. If
* specified, the function interprets the input `url` as relative to this
* `base`. This is especially useful when dealing with URLs that might not be
* fully qualified.
*
* **Example** (Parsing absolute and relative URLs)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
* import { Url } from "effect/http"
*
* // Parse an absolute URL
* //
* //      ┌─── Result<URL, IllegalArgumentError>
* //      ▼
* const parsed = Url.fromString("https://example.com/path")
*
* Result.map(parsed, (url) => url.toString()) // => Result.succeed("https://example.com/path")
*
* // Parse a relative URL with a base
* const relativeParsed = Url.fromString("/relative-path", "https://example.com")
*
* Result.map(relativeParsed, (url) => url.toString()) // => Result.succeed("https://example.com/relative-path")
* ```
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromString = (url, base) => try_({
	try: () => new URL(url, base),
	catch: () => new IllegalArgumentError(`Invalid URL: "${url}"${base !== void 0 ? ` with base "${base}"` : ""}`)
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpClientRequest.js
const TypeId$3 = "~effect/http/HttpClientRequest";
/**
* Returns `true` when a value is an `HttpClientRequest`.
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isHttpClientRequest = (u) => hasProperty(u, TypeId$3);
const Proto$1 = {
	[TypeId$3]: TypeId$3,
	...BaseProto,
	toJSON() {
		return {
			_id: "HttpClientRequest",
			method: this.method,
			url: redactUrl(this.url),
			urlParams: this.urlParams,
			hash: this.hash,
			headers: redact$2(this.headers),
			body: this.body.toJSON()
		};
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Constructs an `HttpClientRequest` from fully normalized request components.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
function makeWith$1(method, url, urlParams, hash, headers, body) {
	const self = Object.create(Proto$1);
	self.method = method;
	self.url = url;
	self.urlParams = urlParams;
	self.hash = hash;
	self.headers = headers;
	self.body = body;
	return self;
}
/**
* An empty `GET` request with no URL, query parameters, hash, headers, or body.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const empty = /*#__PURE__*/ makeWith$1("GET", "", empty$2, /*#__PURE__*/ none(), empty$3, empty$1);
/**
* Creates a request constructor for the specified HTTP method.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$1 = (method) => (url, options) => modify(empty, {
	method,
	url,
	...options ?? void 0
});
/**
* Creates a `POST` request for the specified URL.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const post = /*#__PURE__*/ make$1("POST");
/**
* Applies request options to an `HttpClientRequest`, returning a new request.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const modify = /*#__PURE__*/ dual(2, (self, options) => {
	let result = self;
	if (options.method) result = setMethod(result, options.method);
	if (options.url) result = setUrl(result, options.url);
	if (options.headers) result = setHeaders(result, options.headers);
	if (options.urlParams) result = setUrlParams(result, options.urlParams);
	if (options.hash) result = setHash(result, options.hash);
	if (options.body) result = setBody(result, options.body);
	if (options.accept) result = accept(result, options.accept);
	if (options.acceptJson) result = acceptJson(result);
	return result;
});
/**
* Sets the HTTP method on a request, returning a new request.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setMethod = /*#__PURE__*/ dual(2, (self, method) => makeWith$1(method, self.url, self.urlParams, self.hash, self.headers, self.body));
/**
* Sets a single request header, replacing any existing value for that header.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setHeader = /*#__PURE__*/ dual(3, (self, key, value) => makeWith$1(self.method, self.url, self.urlParams, self.hash, set(self.headers, key, value), self.body));
/**
* Sets multiple request headers from an input collection, replacing existing values with matching names.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setHeaders = /*#__PURE__*/ dual(2, (self, input) => makeWith$1(self.method, self.url, self.urlParams, self.hash, setAll$1(self.headers, input), self.body));
/**
* Transforms the request headers with the provided function, returning a new request.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const updateHeaders = /*#__PURE__*/ dual(2, (self, f) => makeWith$1(self.method, self.url, self.urlParams, self.hash, f(self.headers), self.body));
/**
* Removes a single request header by name, returning a new request.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const removeHeader = /*#__PURE__*/ dual(2, (self, key) => updateHeaders(self, remove(key)));
/**
* Sets the `Accept` header to the specified media type.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const accept = /*#__PURE__*/ dual(2, (self, mediaType) => setHeader(self, "Accept", mediaType));
/**
* Sets the `Accept` header to `application/json`.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const acceptJson = /*#__PURE__*/ accept("application/json");
/**
* Sets the request URL. When given a `URL`, its search parameters and hash are extracted into the request's structured fields.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setUrl = /*#__PURE__*/ dual(2, (self, url) => {
	if (typeof url === "string") return makeWith$1(self.method, url, self.urlParams, self.hash, self.headers, self.body);
	const clone = new URL(url.toString());
	const urlParams = fromInput(clone.searchParams);
	const hash = fromNullishOr(clone.hash === "" ? void 0 : clone.hash.slice(1));
	clone.search = "";
	clone.hash = "";
	return makeWith$1(self.method, clone.toString(), urlParams, hash, self.headers, self.body);
});
/**
* Sets query parameters from an input collection, replacing existing values for matching names.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setUrlParams = /*#__PURE__*/ dual(2, (self, input) => makeWith$1(self.method, self.url, setAll(self.urlParams, input), self.hash, self.headers, self.body));
/**
* Sets the URL fragment on a request without the leading `#`.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setHash = /*#__PURE__*/ dual(2, (self, hash) => makeWith$1(self.method, self.url, self.urlParams, some(hash), self.headers, self.body));
/**
* Sets the request body and updates `Content-Type` and `Content-Length` headers from the body metadata when available.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const setBody = /*#__PURE__*/ dual(2, (self, body) => {
	return makeWith$1(self.method, self.url, self.urlParams, self.hash, updateHeaders$1(self.headers, body), body);
});
/**
* Compresses a request body using Web `CompressionStream` and sets `Content-Encoding`.
*
* **Details**
*
* Byte-array bodies (including text, JSON, and URL-encoded bodies) are compressed
* into a new `Uint8Array` body, preserving the content type and updating
* `Content-Length`. The compressed body does not retain the original lazy text.
* Stream bodies are compressed lazily and have their content length removed.
* They still require a client runtime that supports streaming request bodies
* (stable Safari and Firefox do not; see `FetchHttpClient.StreamBodyFallback`).
*
* Returns the original request unchanged for empty, FormData, and raw bodies,
* bodies with a known length below `options.minSize`, or requests with any
* existing `Content-Encoding` header, including `identity`. Unknown-length
* streams are always compressed. The default minimum is 1024 bytes because
* gzip can make very small bodies larger.
*
* Requires `CompressionStream` (available in browsers, Node 18+, Bun, and Deno).
* There is no typed error channel: byte compression failures are defects;
* stream failures surface when the body is sent.
*
* To compress every request, use
* `HttpClient.mapRequestEffect(HttpClientRequest.compressBody("gzip"))`.
* `HttpClient.retryTransient` re-runs preprocessing, so this recompresses on
* every retry. For large bodies, compress once before calling `client.execute`.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const compressBody = /*#__PURE__*/ dual((args) => isHttpClientRequest(args[0]), (self, algorithm, options) => {
	if (self.headers["content-encoding"] !== void 0) return succeed$1(self);
	return map$1(compressBody$1(self.body, algorithm, options), (body) => body === self.body ? self : makeWith$1(self.method, self.url, self.urlParams, self.hash, set(updateContentLength(self.headers, body), "content-encoding", algorithm), body));
});
/**
* Builds a `URL` from the request URL, query parameters, and hash, returning `Option.none()` if the URL is invalid.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
function toUrl(self) {
	const r = make$2(self.url, self.urlParams, getOrUndefined(self.hash));
	if (isSuccess$1(r)) return some(r.success);
	return none();
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpIncomingMessage.js
/**
* Type identifier for `HttpIncomingMessage` values.
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const TypeId$2 = "~effect/http/HttpIncomingMessage";
/**
* Builds an inspectable object for an incoming message and redacts headers.
* The body is left unread.
*
* @stability unstable
* @category converting
* @since 4.0.0
*/
const inspect = (self, that) => {
	return {
		...that,
		headers: redact$2(self.headers),
		remoteAddress: self.remoteAddress
	};
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/webResponse.js
/**
* Returns the original Web `Response` of a fetch-backed client response.
* Wrappers forward it to the response they wrap.
*
* @internal
*/
const WebSourceSymbol = "~effect/http/HttpClientResponse/WebSource";
/**
* @internal
*/
const getWebSource = (self) => self[WebSourceSymbol]?.();

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpClientResponse.js
/**
* Represents responses returned by the Effect HTTP client.
*
* An `HttpClientResponse` keeps the original request together with the response
* status, headers, cookies, and body accessors from the shared incoming-message
* model. This module includes constructors, schema-based decoders, helpers for
* streaming response bodies, and utilities for matching or filtering by HTTP
* status.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Type identifier for `HttpClientResponse` values.
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const TypeId$1 = "~effect/http/HttpClientResponse";
/**
* Wraps a Web `Response` and its original `HttpClientRequest` as an `HttpClientResponse`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromWeb = (request, source) => new WebHttpClientResponse(request, source);
/**
* Succeeds with the response only when its status is in the 2xx range, otherwise fails with `HttpClientError`.
*
* @stability unstable
* @category filtering
* @since 4.0.0
*/
const filterStatusOk$1 = (self) => self.status >= 200 && self.status < 300 ? succeed$1(self) : fail$1(new HttpClientError({ reason: new StatusCodeError({
	response: self,
	request: self.request,
	description: "non 2xx status code"
}) }));
var WebHttpClientResponse = class extends Class {
	[TypeId$2];
	[TypeId$1];
	request;
	source;
	constructor(request, source) {
		super();
		this.request = request;
		this.source = source;
		this[TypeId$2] = TypeId$2;
		this[TypeId$1] = TypeId$1;
	}
	toJSON() {
		return inspect(this, {
			_id: "HttpClientResponse",
			request: this.request.toJSON(),
			status: this.status
		});
	}
	get status() {
		return this.source.status;
	}
	get url() {
		if (this.source.url) return this.source.url.split("#")[0];
		const url = toUrl(this.request);
		if (isNone(url)) return "";
		url.value.hash = "";
		return url.value.href;
	}
	cachedHeaders;
	get headers() {
		return this.cachedHeaders ??= fromInput$1(this.source.headers);
	}
	cachedCookies;
	get cookies() {
		if (this.cachedCookies) return this.cachedCookies;
		return this.cachedCookies = fromSetCookie(this.source.headers.getSetCookie?.() ?? []);
	}
	get remoteAddress() {
		return none();
	}
	[WebSourceSymbol]() {
		return this.source;
	}
	get stream() {
		return this.source.body ? fromReadableStream({
			evaluate: () => this.source.body,
			onError: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}) : fail$4(new HttpClientError({ reason: new EmptyBodyError({
			request: this.request,
			response: this,
			description: "can not create stream from empty body"
		}) }));
	}
	get json() {
		return flatMap$1(this.text, (text) => try_$1({
			try: () => text === "" ? null : JSON.parse(text),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}));
	}
	textBody;
	get text() {
		return this.textBody ??= map$1(this.arrayBuffer, (_) => new TextDecoder().decode(_));
	}
	get urlParamsBody() {
		return flatMap$1(this.arrayBuffer, (bytes) => try_$1({
			try: () => fromInput(fromBody(bytes)),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}));
	}
	formDataBody;
	get formData() {
		return this.formDataBody ??= tryPromise({
			try: () => this.source.formData(),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}).pipe(cached, runSync);
	}
	arrayBufferBody;
	get arrayBuffer() {
		if (this.arrayBufferBody) return this.arrayBufferBody;
		this.arrayBufferBody = tryPromise({
			try: () => this.source.arrayBuffer(),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}).pipe(cached, runSync);
		return this.arrayBufferBody;
	}
	get upgrade() {
		return fail$1(new HttpClientError({ reason: new StatusCodeError({
			request: this.request,
			response: this,
			description: "fetch cannot hand over the connection of an HTTP upgrade"
		}) }));
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpTraceContext.js
/**
* Encodes a span into HTTP trace propagation headers.
*
* **Details**
*
* The generated headers include both compact B3 (`b3`) and W3C `traceparent`
* formats.
*
* A span created with `Tracer.DisablePropagation` is encoded as its nearest
* propagating ancestor. When it has none, the headers are empty.
*
* @stability unstable
* @category encoding
* @since 4.0.0
*/
const toHeaders = (span) => {
	const propagated = filterDisablePropagation(span);
	if (isNone(propagated)) return empty$3;
	const { sampled, spanId, traceId } = propagated.value;
	const parent = propagated.value._tag === "Span" ? getOrUndefined(propagated.value.parent) : void 0;
	return fromRecordUnsafe({
		b3: `${traceId}-${spanId}-${sampled ? "1" : "0"}${parent === void 0 ? "" : `-${parent.spanId}`}`,
		traceparent: `00-${traceId.padStart(32, "0")}-${spanId}-${sampled ? "01" : "00"}`
	});
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/internal/tracing.js
const defaultPorts = {
	"http:": 80,
	"https:": 443,
	"ws:": 80,
	"wss:": 443
};
/**
* Records `url.*` and `server.*` attributes with URL redaction.
*
* @internal
*/
const addUrlAttributes = (span, url, redactedNames, path) => {
	const redactPath = (url) => path === void 0 ? url : redactClientPath(url, path);
	const query = redactUrl(url.search, redactedNames).slice(1);
	span.attribute("url.full", redactPath(redactUrl(url.href, redactedNames)));
	span.attribute("url.path", redactPath(url.pathname));
	if (query !== "") span.attribute("url.query", query);
	span.attribute("url.scheme", url.protocol.slice(0, -1));
	if (url.hostname !== "") {
		span.attribute("server.address", url.hostname.startsWith("[") ? url.hostname.slice(1, -1) : url.hostname);
		const port = url.port === "" ? defaultPorts[url.protocol] : Number(url.port);
		if (port !== void 0) span.attribute("server.port", port);
	}
};
/**
* Adds the names of `Redacted` parameters to the redacted names.
*
* @internal
*/
const redactedNames = (urlParams, redactedNames) => {
	const keys = urlParams.params.filter(([, value]) => typeof value !== "string").map(([key]) => key);
	return keys.length === 0 ? redactedNames : [...redactedNames, ...new URLSearchParams(keys.map((key) => [key, ""])).keys()];
};
/** @internal */
const addHeaderAttributes = (span, phase, headers, filter, redactedNames) => {
	for (const name in headers) {
		if (!filter(name, phase)) continue;
		span.attribute(`http.${phase}.header.${name}`, isRedactedName$1(name, redactedNames) ? "<redacted>" : headers[name]);
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/http/HttpClient.js
const TypeId = "~effect/http/HttpClient";
/**
* Returns `true` if the provided value is an `HttpClient`.
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isHttpClient = (u) => hasProperty(u, TypeId);
/**
* Service tag for the default outgoing HTTP client service.
*
* **When to use**
*
* Use to provide the default outgoing HTTP client service used by request
* accessors such as `execute`, `get`, and `post`.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const HttpClient = /*#__PURE__*/ Service("effect/HttpClient");
/**
* Transforms a client by wrapping the response effect for each request.
*
* **Details**
*
* The transformation receives both the response effect and the original request, allowing it to change success, error, and environment behavior.
*
* @stability unstable
* @category mapping
* @since 4.0.0
*/
const transform = /*#__PURE__*/ dual(2, (self, f) => makeWith(flatMap$1((request) => f(self.postprocess(succeed$1(request)), request)), self.preprocess));
/**
* Transforms a client by applying an effectful transformation to each response effect.
*
* @stability unstable
* @category mapping
* @since 4.0.0
*/
const transformResponse = /*#__PURE__*/ dual(2, (self, f) => makeWith((request) => f(self.postprocess(request)), self.preprocess));
/**
* Filters responses that return a 2xx status code.
*
* @stability unstable
* @category filtering
* @since 4.0.0
*/
const filterStatusOk = /*#__PURE__*/ transformResponse(/*#__PURE__*/ flatMap$1(filterStatusOk$1));
/**
* Constructs an `HttpClient.With` from a preprocessing function and a postprocessing function.
*
* **Details**
*
* `execute` applies preprocessing to the request and then passes the resulting request effect to postprocessing.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const makeWith = (postprocess, preprocess) => {
	const self = Object.create(Proto);
	self.preprocess = preprocess;
	self.postprocess = postprocess;
	self.execute = function(request) {
		return postprocess(preprocess(request));
	};
	return self;
};
const Proto = {
	[TypeId]: TypeId,
	pipe() {
		return pipeArguments(this, arguments);
	},
	...BaseProto,
	toJSON() {
		return { _id: "effect/HttpClient" };
	},
	.../*#__PURE__*/ Object.fromEntries(/*#__PURE__*/ allShort.map(([fullMethod, method]) => [method, function(url, options) {
		return this.execute(make$1(fullMethod)(url, options));
	}]))
};
/**
* Constructs an `HttpClient` from a low-level request runner.
*
* **Details**
*
* The runner receives the request, resolved URL, abort signal, and current fiber. The client wrapper handles URL construction failures, tracing and propagation, header redaction, aborting the signal when the request is interrupted before a response arrives, and attaching each request to the scope of an enclosing `withScope`.
*
* `HttpClientError` reasons redact their URL with the `UrlParams.CurrentRedactedNames` of the fiber that executed the request, even when a callback outside that fiber creates them. The client adds those names to the errors the runner fails with and to errors built later from the response. Rendering an error then adds the names of the rendering fiber. A runner that returns one response object to several executions gives its errors the names of all of them.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make = (f) => makeWith((effect) => flatMap$1(effect, (request) => withFiber$1((fiber) => {
	const scope = fiber.getRef(RequestScope);
	const controller = new AbortController();
	const urlParamsRedactedNames = fiber.getRef(CurrentRedactedNames);
	const redactedPath = fiber.getRef(CurrentClientPath);
	const urlResult = make$2(request.url, request.urlParams, getOrUndefined(request.hash));
	if (isFailure(urlResult)) {
		const cause = fail$2(new HttpClientError({ reason: new InvalidUrlError({
			request,
			cause: urlResult.failure
		}) }));
		addFailureRedactedNames(cause, urlParamsRedactedNames, redactedPath);
		return failCause$1(cause);
	}
	const url = urlResult.success;
	const send = (request) => scope === void 0 ? f(request, url, controller.signal, fiber) : flatMap$1(addFinalizer(scope, sync(() => abort(controller))), () => f(request, url, controller.signal, fiber));
	const exchange = (request, onResponse) => uninterruptibleMask((restore) => matchCauseEffect(restore(send(request)), {
		onSuccess: (response) => {
			response = trackResponse(response, controller, scope !== void 0, urlParamsRedactedNames, redactedPath);
			onResponse?.(response);
			return succeed$1(response);
		},
		onFailure: (cause) => {
			if (hasInterrupts(cause)) abort(controller);
			addFailureRedactedNames(cause, urlParamsRedactedNames, redactedPath);
			return failCause$1(cause);
		}
	}));
	if (isTracerDisabled(fiber, request)) return exchange(request);
	const template = urlTemplate(request.url, redactedPath);
	return useSpan(fiber.getRef(SpanNameGenerator)(request, { template }), { kind: "client" }, (span) => {
		span.attribute("http.request.method", request.method);
		if (template !== void 0) span.attribute("url.template", template);
		const redactedHeaderNames = fiber.getRef(CurrentRedactedNames$1);
		addUrlAttributes(span, url, redactedNames(request.urlParams, urlParamsRedactedNames), redactedPath);
		const headerFilter = fiber.getRef(TracerHeaderFilter);
		addHeaderAttributes(span, "request", request.headers, headerFilter, redactedHeaderNames);
		request = fiber.getRef(TracerPropagationEnabled) ? setHeaders(request, toHeaders(span)) : request;
		return withParentSpan(exchange(request, (response) => {
			span.attribute("http.response.status_code", response.status);
			addHeaderAttributes(span, "response", response.headers, headerFilter, redactedHeaderNames);
			if (response.status >= 400 && response.status < 600) {
				span.attribute("error.type", String(response.status));
				endSpanWithStatusError(fiber, span, request, response);
			}
		}), span, { captureStackTrace: false });
	});
})), succeed$1);
const endSpanWithStatusError = (fiber, span, request, response) => {
	const stackTraceLimit = getStackTraceLimit();
	setStackTraceLimit(0);
	let exit;
	try {
		exit = fail$3(new HttpClientError({ reason: new StatusCodeError({
			request,
			response
		}) }));
	} finally {
		setStackTraceLimit(stackTraceLimit);
	}
	span.end(fiber.getRef(TracerTimingEnabled) ? fiber.getRef(Clock).currentTimeNanosUnsafe() : BigInt(0), exit);
};
/**
* Retries common transient errors, such as rate limiting, timeouts or network issues.
*
* **When to use**
*
* Use to focus on retrying errors, transient responses, or both.
*
* **Details**
*
* Specifying a `while` predicate allows you to consider other errors as
* transient, and is ignored in "response-only" mode.
*
* Transient responses and errors share one retry budget: `times` and the
* `schedule` count every retry, whichever outcome triggered it. The final
* attempt's outcome is returned, either its response or its error.
*
* A `Retry-After` header on a transient response, or on the response of a
* status code error, sets the minimum delay before the next attempt. `times`
* does not bound that wait; add `Schedule.while(retryAfterAtMost(max))` to the
* `schedule` to stop when the server requests a delay greater than `max`.
*
* @see {@link retryAfterAtMost} for rejecting long server-requested delays
* @stability unstable
* @category error handling
* @since 4.0.0
*/
const retryTransient = /*#__PURE__*/ dual(2, (self, options) => {
	const isOnlySchedule = isSchedule(options);
	const retryOn = isOnlySchedule ? "errors-and-responses" : options.retryOn ?? "errors-and-responses";
	const isRetryableError = retryOn === "response-only" ? constFalse : isOnlySchedule || options.while === void 0 ? isTransientError : or(isTransientError, options.while);
	const isRetryableResponse = retryOn === "errors-only" ? constFalse : isTransientResponse;
	const repeatOptions = {
		schedule: withRetryAfter(isOnlySchedule ? options : options.schedule ?? forever),
		while: match({
			onSuccess: isRetryableResponse,
			onFailure: isRetryableError
		}),
		times: isOnlySchedule ? void 0 : options.times
	};
	return transformResponse(self, (effect) => flatMap$1(repeat(result(effect), repeatOptions), fromResult));
});
const isTracerDisabled = (fiber, request) => !fiber.getRef(TracerEnabled) || fiber.getRef(DisablePropagation) || fiber.getRef(TracerDisabledWhen)(request);
const retryAfterDelay = (nowMillis, value) => {
	if (value === void 0) return;
	const retryAfter = parseRetryAfter$1(value);
	return isSuccess$1(retryAfter) ? retryAfterDelay$1(retryAfter.success, nowMillis) : void 0;
};
const parseRetryAfter = (nowMillis, value) => {
	const delay = retryAfterDelay(nowMillis, value);
	return delay === void 0 ? void 0 : max(delay, millis(1));
};
/**
* Performs an additional effect after an unsuccessful request.
*
* @stability unstable
* @category sequencing
* @since 4.0.0
*/
const tapError = /*#__PURE__*/ dual(2, (self, f) => transformResponse(self, tapError$1(f)));
/**
* Attaches every request the client sends to the current `Scope`, and aborts
* them when the scope closes.
*
* **When to use**
*
* Use when a response body, an upgraded socket or a `toWeb` hand-off must
* stay open after the response effect completes, and close it by closing the
* scope.
*
* **Details**
*
* Ownership follows the execution, not the request value. Each request the
* transport sends while this client executes belongs to the scope: every
* redirect hop, retry attempt and request rewritten by middleware, whichever
* side of `followRedirects`, `withCookiesRef` or `retryTransient` the
* `withScope` is on. Reusing one request, or one response effect,
* concurrently under different scopes gives each execution its own owner.
*
* Closing the scope aborts pending requests and open response bodies. A
* request sent after the scope has closed is aborted before the transport
* starts it. Interrupting a request before its response arrives still aborts
* it, so a `timeout` that fires before then releases the connection. Once a
* response is returned, its body is released only when the scope closes.
*
* **Gotchas**
*
* Requests that middleware sends with another client while this client
* executes, such as a token fetch in `mapRequestEffect`, are also attached to
* the scope. When `withScope` is nested, the innermost one owns the requests,
* so to give a helper request a different lifetime, apply `withScope` to the
* helper client and run its request in its own scope, for example with
* `Effect.scoped`.
*
* @stability unstable
* @category resource management
* @since 4.0.0
*/
const withScope = (self) => transformResponse(self, provideServiceEffect(RequestScope, scope));
const crossOriginHeaders = [
	"authorization",
	"proxy-authorization",
	"cookie",
	"baggage"
];
/**
* Enables following HTTP redirects up to a specified number of times.
*
* **Details**
*
* Follows `3xx` responses that include a `Location` header, up to
* `maxRedirects` (default `10`) times. When the limit is reached or the
* `Location` header is not a valid URL, the last redirect response is returned.
* Redirects to another origin drop the `authorization`,
* `proxy-authorization`, `cookie` and `baggage` headers.
*
* **Gotchas**
*
* This only sees redirects that the underlying client returns. `fetch`
* follows redirects itself by default, so with `FetchHttpClient` provide
* `FetchHttpClient.RequestInit` with `{ redirect: "manual" }`. Browsers return
* an opaque response without a `Location` header for manual redirects, so
* this cannot follow them there.
*
* **Example** (Following redirects with FetchHttpClient)
*
* ```ts
* import { Effect } from "effect"
* import { FetchHttpClient, HttpClient } from "effect/http"
*
* const program = Effect.gen(function*() {
*   const client = (yield* HttpClient.HttpClient).pipe(
*     HttpClient.followRedirects(5)
*   )
*   return yield* client.get("https://example.com/redirect")
* }).pipe(
*   Effect.provide(FetchHttpClient.layer),
*   Effect.provideService(FetchHttpClient.RequestInit, { redirect: "manual" })
* )
* ```
*
* @stability unstable
* @category redirects
* @since 4.0.0
*/
const followRedirects = /*#__PURE__*/ dual((args) => isHttpClient(args[0]), (self, maxRedirects) => makeWith((request) => {
	const loop = (request, redirects) => suspend(() => {
		let currentRequest;
		return flatMap$1(self.postprocess(map$1(request, (request) => {
			currentRequest = request;
			return request;
		})), (response) => {
			if (response.status < 300 || response.status >= 400 || !response.headers.location || redirects >= (maxRedirects ?? 10)) return succeed$1(response);
			const urlResult = fromString(response.headers.location, response.request.url);
			if (isFailure(urlResult)) return succeed$1(response);
			const url = urlResult.success;
			const request = currentRequest ?? response.request;
			let nextRequest = request;
			if ((response.status === 301 || response.status === 302) && request.method === "POST" || response.status === 303 && request.method !== "GET" && request.method !== "HEAD") {
				nextRequest = setMethod(nextRequest, "GET");
				nextRequest = setBody(nextRequest, empty$1);
				nextRequest = removeHeader(nextRequest, "content-encoding");
				nextRequest = removeHeader(nextRequest, "content-language");
				nextRequest = removeHeader(nextRequest, "content-location");
			}
			const hash = url.hash === "" ? none() : some(url.hash.slice(1));
			url.hash = "";
			nextRequest = makeWith$1(nextRequest.method, url.href, empty$2, hash, url.origin === new URL(response.request.url).origin ? nextRequest.headers : removeMany(nextRequest.headers, crossOriginHeaders), nextRequest.body);
			return andThen(sync(() => abort(responseControllers.get(response))), updateService(loop(succeed$1(nextRequest), redirects + 1), CurrentClientPath, withoutTemplate));
		});
	});
	return loop(request, 0);
}, self.preprocess));
/**
* Context reference for a predicate that disables client-side tracing for matching outgoing requests.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const TracerDisabledWhen = /*#__PURE__*/ Reference("effect/http/HttpClient/TracerDisabledWhen", { defaultValue: () => constFalse });
/**
* Context reference for filtering request and response headers added to client spans.
*
* **Details**
*
* Header capture is opt-in: the default filter records no headers. Captured
* headers listed in `Headers.CurrentRedactedNames` are recorded as `<redacted>`.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const TracerHeaderFilter = /*#__PURE__*/ Reference("effect/http/HttpClient/TracerHeaderFilter", { defaultValue: () => constFalse });
/**
* Context reference that controls whether outgoing client spans are propagated to request headers.
*
* **Details**
*
* When this is `true`, the client writes the compact B3 `b3` header and the
* W3C `traceparent` header. The default is on. The client span is still
* created when this is `false`.
*
* **Gotchas**
*
* A browser preflight fails when the target does not list `b3` and
* `traceparent` in `Access-Control-Allow-Headers`. Set this to `false` for
* those requests.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const TracerPropagationEnabled = /*#__PURE__*/ Reference("effect/http/HttpClient/TracerPropagationEnabled", { defaultValue: constTrue });
/**
* Context reference for generating the span name used for outgoing client request spans.
*
* **Details**
*
* The second argument carries the request's `template`, the declared path of
* an `HttpApiClient` endpoint request such as `/users/:id`, or `undefined`
* for other requests. The default returns `GET /users/:id` when there is a
* template and the method otherwise. Provide `(request) => request.method` to
* use method-only names.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const SpanNameGenerator = /*#__PURE__*/ Reference("effect/http/HttpClient/SpanNameGenerator", { defaultValue: () => (request, { template }) => template === void 0 ? request.method : `${request.method} ${template}` });
/**
* Creates an `HttpClient` layer and merges the layer construction context into client response effects.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerMergedContext = (effect$1) => effect(HttpClient)(contextWith((context) => map$1(effect$1, (client) => transformResponse(client, updateContext((input) => merge$1(context, input))))));
const abort = (controller) => {
	if (controller === void 0) return;
	if (typeof DOMException === "undefined") return controller.abort();
	const stackTraceLimit = getStackTraceLimit();
	setStackTraceLimit(0);
	const reason = new DOMException("This operation was aborted", "AbortError");
	setStackTraceLimit(stackTraceLimit);
	controller.abort(reason);
};
const responseRegistry = /*#__PURE__*/ (() => {
	if ("FinalizationRegistry" in globalThis && globalThis.FinalizationRegistry) {
		const registry = /*#__PURE__*/ new FinalizationRegistry((controller) => {
			try {
				abort(controller);
			} catch {}
		});
		return {
			register(response, controller) {
				registry.register(response, controller, response);
			},
			unregister(response) {
				registry.unregister(response);
			}
		};
	}
	const timers = /*#__PURE__*/ new WeakMap();
	return {
		register(response, controller) {
			timers.set(response, setTimeout(() => abort(controller), 5e3));
		},
		unregister(response) {
			const timer = timers.get(response);
			if (timer === void 0) return;
			clearTimeout(timer);
			timers.delete(response);
		}
	};
})();
const RequestScope = /*#__PURE__*/ Reference("effect/http/HttpClient/RequestScope", { defaultValue: () => void 0 });
const responseControllers = /*#__PURE__*/ new WeakMap();
const trackResponse = (response, controller, scoped, urlParamsRedactedNames, redactedPath) => {
	addResponseRedactedNames(response, urlParamsRedactedNames, redactedPath);
	if (!scoped) {
		responseRegistry.register(response, controller);
		response = new InterruptibleResponse(response, controller);
		addResponseRedactedNames(response, urlParamsRedactedNames, redactedPath);
	}
	responseControllers.set(response, controller);
	return response;
};
var InterruptibleResponse = class {
	original;
	controller;
	constructor(original, controller) {
		this.original = original;
		this.controller = controller;
	}
	[TypeId$1] = TypeId$1;
	[TypeId$2] = TypeId$2;
	applyInterrupt(effect) {
		return suspend(() => {
			responseRegistry.unregister(this.original);
			return onInterrupt(effect, () => sync(() => {
				abort(this.controller);
			}));
		});
	}
	get request() {
		return this.original.request;
	}
	get url() {
		return this.original.url;
	}
	get status() {
		return this.original.status;
	}
	get headers() {
		return this.original.headers;
	}
	get cookies() {
		return this.original.cookies;
	}
	get remoteAddress() {
		return this.original.remoteAddress;
	}
	get formData() {
		return this.applyInterrupt(this.original.formData);
	}
	get text() {
		return this.applyInterrupt(this.original.text);
	}
	get json() {
		return this.applyInterrupt(this.original.json);
	}
	get urlParamsBody() {
		return this.applyInterrupt(this.original.urlParamsBody);
	}
	get arrayBuffer() {
		return this.applyInterrupt(this.original.arrayBuffer);
	}
	get upgrade() {
		return this.applyInterrupt(this.original.upgrade);
	}
	[WebSourceSymbol]() {
		const source = getWebSource(this.original);
		if (source !== void 0) responseRegistry.unregister(this.original);
		return source;
	}
	get stream() {
		return suspend$1(() => {
			responseRegistry.unregister(this.original);
			return ensuring$1(this.original.stream, sync(() => {
				abort(this.controller);
			}));
		});
	}
	toJSON() {
		return this.original.toJSON();
	}
	[NodeInspectSymbol]() {
		return this.original[NodeInspectSymbol]();
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Returns `true` for an error that `retryTransient` retries by default: a
* timeout, a transport error, or a status code error with a transient response.
*
* **When to use**
*
* Use to classify failures the same way `retryTransient` does, for example in a
* custom retry policy or a circuit breaker.
*
* **Example** (Classifying client errors)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
* import { HttpClient, HttpClientError, HttpClientRequest } from "effect/http"
*
* const request = HttpClientRequest.get("https://example.com")
* const transportError = new HttpClientError.HttpClientError({
*   reason: new HttpClientError.TransportError({ request })
* })
*
* HttpClient.isTransientError(transportError) // => true
* HttpClient.isTransientError(new Cause.TimeoutError()) // => true
* HttpClient.isTransientError(new Error("boom")) // => false
* ```
*
* @see {@link isTransientResponse} for the response statuses it accepts
* @see {@link retryTransient} for the retry policy that uses it
* @stability unstable
* @category predicates
* @since 4.1.0
*/
const isTransientError = (error) => isTimeoutError(error) || isTransientHttpError(error);
const isTransientHttpError = (error) => isHttpClientError(error) && (error.reason._tag === "TransportError" || error.reason._tag === "StatusCodeError" && isTransientResponse(error.reason.response));
const retryAfterHeaderOf = (input) => {
	return (isHttpClientError(input) ? input.response : hasProperty(input, "~effect/http/HttpClientResponse") ? input : void 0)?.headers["retry-after"];
};
const retryAfterOf = (input, nowMillis) => parseRetryAfter(nowMillis, retryAfterHeaderOf(input));
const withRetryAfter = (schedule) => fromStep(map$1(toStep(schedule), (step) => (now, result) => {
	const input = merge$2(result);
	const retryAfter = retryAfterOf(input, now);
	if (retryAfter === void 0) return step(now, input);
	return map$1(step(now, input), ([output, delay]) => [output, max(delay, retryAfter)]);
}));
/**
* Returns `true` for a response whose status `retryTransient` retries by
* default: 408, 429, 500, 502, 503 or 504.
*
* **When to use**
*
* Use to retry the same responses as `retryTransient` in a custom retry policy.
*
* @see {@link isTransientError} for the matching error predicate
* @see {@link retryTransient} for the retry policy that uses it
* @stability unstable
* @category predicates
* @since 4.1.0
*/
const isTransientResponse = (response) => response.status === 408 || response.status === 429 || response.status === 500 || response.status === 502 || response.status === 503 || response.status === 504;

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
const fetch = /*#__PURE__*/ make((request, url, signal, fiber) => {
	if (request.headers.upgrade !== void 0) return fail$1(new HttpClientError({ reason: new TransportError({
		request,
		description: "fetch cannot send an HTTP upgrade request"
	}) }));
	const fetch = getOrUndefined$1(fiber.context, Fetch);
	const options = getOrUndefined$1(fiber.context, RequestInit) ?? {};
	let headers = options.headers ? merge(fromInput$1(options.headers), request.headers) : request.headers;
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
			if (fiber.getRef(StreamBodyFallback) === "error") return fail$1(new HttpClientError({ reason: new EncodeError({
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
const layer = /*#__PURE__*/ layerMergedContext(/*#__PURE__*/ succeed$1(fetch));

export { CurrentLoggers, DecodeError, EmptyBodyError, EncodeError, HttpClient, HttpClientError, InvalidUrlError, RequestInit, StatusCodeError, TelemetryRedaction, TracerPropagationEnabled, TransportError, TypeId$1 as TypeId, compressBody, empty, empty$1, filterStatusOk, followRedirects, formatJson, fromInput$1 as fromInput, fromWeb, isHttpClientError, isHttpClientRequest, isHttpMethod, isRedactedName, isRedactedName$1, layer, layer$1, make$1 as make, make$3 as make$1, make$4 as make$2, makeWith$1 as makeWith, parseLink, parseRetryAfter$1 as parseRetryAfter, post, redactUrl, removeHeader, retryAfterDelay$1 as retryAfterDelay, retryTransient, set, setBody, setHeaders, tapError, text, transform, transformResponse, uint8Array, withScope };