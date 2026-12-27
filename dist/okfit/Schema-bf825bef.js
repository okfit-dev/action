import { Class as Class$2, Class$2 as Class$1, ClockRef, EncodingError, Error$1 as Error$2, IllegalArgumentError, NodeInspectSymbol, Number as Number$4, PipeInspectableProto, Prototype$1 as Prototype, TaggedError as TaggedError$1, args, assignProperty, backEdges, catchCause, combine$1 as combine, currentTimeMillis as currentTimeMillis$1, currentTimeNanos as currentTimeNanos$1, dedupe, die, die$2 as die$1, dual, effectIsExit, equals, exit, fail as fail$2, fail$2 as fail$3, fail$4 as fail$1, failCause$2 as failCause, failCauseSync, flatMap, flatMapEager, format$1 as format, formatJson, formatPath, formatPropertyKey, fromInputUnsafe, fromNullOr, fromResult, getOrNull, getStackTraceLimit, hasProperty, hash, identity, infinity, isArrayNonEmpty, isBigInt, isBoolean, isDuration, isError, isFailReason, isFunction, isGreaterThan as isGreaterThan$3, isGreaterThanOrEqualTo$1 as isGreaterThanOrEqualTo$3, isLessThan as isLessThan$2, isLessThanOrEqualTo as isLessThanOrEqualTo$2, isNever as isNever$1, isNone, isNotNullish, isNumber, isObject, isObjectKeyword, isOption, isPropertyKey, isReadonlyArrayNonEmpty, isSome, isString, isSuccess, isUnknown, iterateConcurrent, iterateEager, liftThrowable, make$5 as make$7, make$6, makeCompareMap, map$1 as map$5, map$2, map$3, map$5 as map$4, mapBothEager, mapEager, mapError, mapError$1, mapError$2, mapErrorEager, match$3 as match, max$1 as max$2, memoize, memoizeIdempotent, millis, monotonicTimeNanos as monotonicTimeNanos$1, nanos, negativeInfinity, none, number as number$1, optimize, ownEnumerableKeys, pipe, pipeArguments, resolveConcurrency, runSyncExit, setStackTraceLimit, some, string as string$1, succeed as succeed$3, succeed$3 as succeed$2, succeed$5 as succeed$1, succeedNone, suspend as suspend$1, symbol as symbol$1, symbol$1 as symbol, toJson, toMillis, try_, void_ as void_$1, void_$1 as void_ } from "./Effect-4c02638a.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Clock.js
/**
* Context reference for the active time service. Its default value is a live
* clock backed by the system clock and JavaScript timers.
*
* **When to use**
*
* Use when you need to access or provide the full time service, including sleep
* operations, rather than a single timestamp accessor.
*
* **Example** (Accessing the Clock service)
*
* ```ts import.meta.vitest
* import { Clock, Effect } from "effect"
*
* const testClock: Clock.Clock = {
*   currentTimeMillisUnsafe: () => 1_000,
*   currentTimeMillis: Effect.succeed(1_000),
*   monotonicTimeNanosUnsafe: () => 1_000_000_000n,
*   monotonicTimeNanos: Effect.succeed(1_000_000_000n),
*   currentTimeNanosUnsafe: () => 1_000_000_000n,
*   currentTimeNanos: Effect.succeed(1_000_000_000n),
*   sleep: () => Effect.void
* }
*
* const program = Effect.gen(function*() {
*   const clock = yield* Clock.Clock
*   return clock.currentTimeMillisUnsafe()
* })
*
* await Effect.runPromise(Effect.provideService(program, Clock.Clock, testClock)) // => 1_000
* ```
*
* @see {@link clockWith} for using the current Clock service inside an effect
* @see {@link currentTimeMillis} for reading the current time in milliseconds
* @see {@link currentTimeNanos} for reading the current time in nanoseconds
*
* @stability stable
* @category services
* @since 2.0.0
*/
const Clock = ClockRef;
/**
* Returns an Effect that succeeds with the current Unix time in milliseconds.
*
* **When to use**
*
* Use to create wall-clock timestamps from the active `Clock` service with
* millisecond precision.
*
* **Gotchas**
*
* The value can move backward or forward when the system wall clock is
* corrected, so it is not suitable for measuring elapsed time.
*
* **Example** (Reading milliseconds)
*
* ```ts import.meta.vitest
* import { Clock, Effect } from "effect"
*
* const testClock: Clock.Clock = {
*   currentTimeMillisUnsafe: () => 1_000,
*   currentTimeMillis: Effect.succeed(1_000),
*   monotonicTimeNanosUnsafe: () => 1_000_000_000n,
*   monotonicTimeNanos: Effect.succeed(1_000_000_000n),
*   currentTimeNanosUnsafe: () => 1_000_000_000n,
*   currentTimeNanos: Effect.succeed(1_000_000_000n),
*   sleep: () => Effect.void
* }
*
* await Effect.runPromise(Effect.provideService(Clock.currentTimeMillis, Clock.Clock, testClock)) // => 1_000
* ```
*
* @see {@link currentTimeNanos} for nanosecond precision
* @see {@link monotonicTimeNanos} for measuring elapsed time
* @see {@link clockWith} for accessing the full Clock service
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const currentTimeMillis = currentTimeMillis$1;
/**
* Returns an Effect that succeeds with the current Unix time in nanoseconds.
*
* **When to use**
*
* Use to create wall-clock timestamps from the active `Clock` service with
* nanosecond precision.
*
* **Gotchas**
*
* The value can move backward or forward when the system wall clock is
* corrected, so it is not suitable for measuring elapsed time.
* The live clock allows up to one second of drift from `Date.now()` before
* re-anchoring.
*
* **Example** (Reading nanoseconds)
*
* ```ts import.meta.vitest
* import { Clock, Effect } from "effect"
*
* const testClock: Clock.Clock = {
*   currentTimeMillisUnsafe: () => 1_000,
*   currentTimeMillis: Effect.succeed(1_000),
*   monotonicTimeNanosUnsafe: () => 1_000_000_000n,
*   monotonicTimeNanos: Effect.succeed(1_000_000_000n),
*   currentTimeNanosUnsafe: () => 1_000_000_000n,
*   currentTimeNanos: Effect.succeed(1_000_000_000n),
*   sleep: () => Effect.void
* }
*
* await Effect.runPromise(Effect.provideService(Clock.currentTimeNanos, Clock.Clock, testClock)) // => 1_000_000_000n
* ```
*
* @see {@link monotonicTimeNanos} for measuring elapsed time
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const currentTimeNanos = currentTimeNanos$1;
/**
* Returns an Effect that succeeds with the current monotonic time in
* nanoseconds.
*
* **When to use**
*
* Use to measure elapsed time by subtracting two readings.
*
* **Gotchas**
*
* The value has an arbitrary origin and is unsuitable for serialization. Use
* it only to subtract readings produced by the same clock. Whether it advances
* while the host is suspended depends on the runtime.
*
* @see {@link currentTimeNanos} for Unix wall-clock timestamps
*
* @stability stable
* @category accessors
* @since 4.0.0
*/
const monotonicTimeNanos = monotonicTimeNanos$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/dateTime.js
/** @internal */
const TypeId$6 = "~effect/DateTime";
/** @internal */
const TimeZoneTypeId = "~effect/DateTime/TimeZone";
const Proto$1 = {
	[TypeId$6]: TypeId$6,
	pipe() {
		return pipeArguments(this, arguments);
	},
	[NodeInspectSymbol]() {
		return this.toString();
	},
	toJSON() {
		return toDateUtc(this).toJSON();
	}
};
const ProtoUtc = {
	...Proto$1,
	_tag: "Utc",
	[symbol]() {
		return number$1(this.epochMilliseconds);
	},
	[symbol$1](that) {
		return isDateTime$1(that) && that._tag === "Utc" && this.epochMilliseconds === that.epochMilliseconds;
	},
	toString() {
		return `DateTime.Utc(${toDateUtc(this).toJSON()})`;
	}
};
const ProtoZoned = {
	...Proto$1,
	_tag: "Zoned",
	[symbol]() {
		return combine(number$1(this.epochMilliseconds))(hash(this.zone));
	},
	[symbol$1](that) {
		return isDateTime$1(that) && that._tag === "Zoned" && this.epochMilliseconds === that.epochMilliseconds && equals(this.zone, that.zone);
	},
	toString() {
		return `DateTime.Zoned(${formatIsoZoned(this)})`;
	}
};
const ProtoTimeZone = {
	[TimeZoneTypeId]: TimeZoneTypeId,
	[NodeInspectSymbol]() {
		return this.toString();
	}
};
const ProtoTimeZoneNamed = {
	...ProtoTimeZone,
	_tag: "Named",
	[symbol]() {
		return string$1(`Named:${this.resolvedId}`);
	},
	[symbol$1](that) {
		return isTimeZone(that) && that._tag === "Named" && this.resolvedId === (that.resolvedId ?? that.id);
	},
	toString() {
		return `TimeZone.Named(${this.id})`;
	},
	toJSON() {
		return {
			_id: "TimeZone",
			_tag: "Named",
			id: this.id
		};
	}
};
const ProtoTimeZoneOffset = {
	...ProtoTimeZone,
	_tag: "Offset",
	[symbol]() {
		return string$1(`Offset:${this.offset}`);
	},
	[symbol$1](that) {
		return isTimeZone(that) && that._tag === "Offset" && this.offset === that.offset;
	},
	toString() {
		return `TimeZone.Offset(${offsetToString(this.offset)})`;
	},
	toJSON() {
		return {
			_id: "TimeZone",
			_tag: "Offset",
			offset: this.offset
		};
	}
};
const cacheSlot = {
	value: void 0,
	enumerable: false,
	writable: true
};
const sealedCaches = /*#__PURE__*/ new WeakMap();
const cacheAccessor = (key, slots) => ({
	get() {
		return Object.isExtensible(this) ? void 0 : sealedCaches.get(this)?.[key];
	},
	set(value) {
		if (Object.isExtensible(this)) {
			for (const slot of slots) Object.defineProperty(this, slot, cacheSlot);
			this[key] = value;
		} else {
			let caches = sealedCaches.get(this);
			if (caches === void 0) {
				caches = {};
				sealedCaches.set(this, caches);
			}
			caches[key] = value;
		}
	}
});
const zonedSlots = [
	"partsUtc",
	"adjustedEpochMilliseconds",
	"partsAdjusted"
];
Object.defineProperty(ProtoUtc, "partsUtc", cacheAccessor("partsUtc", ["partsUtc"]));
Object.defineProperties(ProtoZoned, {
	partsUtc: cacheAccessor("partsUtc", zonedSlots),
	adjustedEpochMilliseconds: cacheAccessor("adjustedEpochMilliseconds", zonedSlots),
	partsAdjusted: cacheAccessor("partsAdjusted", zonedSlots)
});
/** @internal */
const makeZonedProto = (epochMillis, zone, partsUtc) => {
	const self = Object.create(ProtoZoned);
	self.epochMilliseconds = epochMillis;
	self.zone = zone;
	if (partsUtc !== void 0) self.partsUtc = partsUtc;
	return self;
};
/** @internal */
const isDateTime$1 = (u) => hasProperty(u, TypeId$6);
const isDateTimeArgs = (args) => isDateTime$1(args[0]);
/** @internal */
const isTimeZone = (u) => hasProperty(u, TimeZoneTypeId);
/** @internal */
const isUtc$1 = (self) => self._tag === "Utc";
/** @internal */
const Equivalence$1 = /*#__PURE__*/ make$6((a, b) => a.epochMilliseconds === b.epochMilliseconds);
/** @internal */
const Order = /*#__PURE__*/ make$7((self, that) => self.epochMilliseconds < that.epochMilliseconds ? -1 : self.epochMilliseconds > that.epochMilliseconds ? 1 : 0);
const makeUtc = (epochMillis) => {
	const self = Object.create(ProtoUtc);
	self.epochMilliseconds = epochMillis;
	return self;
};
/** @internal */
const fromDateUnsafe = (date) => {
	const epochMillis = date.getTime();
	if (Number.isNaN(epochMillis)) throw new IllegalArgumentError("Invalid date");
	return makeUtc(epochMillis);
};
/** @internal */
const makeUnsafe$1 = (input) => {
	if (isDateTime$1(input)) return input;
	else if (input instanceof Date) return fromDateUnsafe(input);
	else if (typeof input === "object") {
		if ("epochMilliseconds" in input) return fromDateUnsafe(new Date(input.epochMilliseconds));
		const date = /* @__PURE__ */ new Date(0);
		setPartsDate(date, input);
		return fromDateUnsafe(date);
	} else if (typeof input === "string" && !hasZone(input) && !dateOnlyRegExp.test(input)) {
		const date = /* @__PURE__ */ new Date(input + "Z");
		const utc = isNaN(date.getTime()) ? /* @__PURE__ */ new Date(input + " UTC") : date;
		return fromDateUnsafe(utc);
	}
	return fromDateUnsafe(new Date(input));
};
const dateOnlyRegExp = /^(?:[+-]\d{6}|\d{4})(?:-\d{2}(?:-\d{2})?)?$/;
const withoutComments = (input) => {
	const first = input.indexOf("(");
	if (first === -1) return input;
	let result = input.slice(0, first) + " ";
	let depth = 1;
	for (let i = first + 1; i < input.length; i++) {
		const c = input[i];
		if (c === "(") {
			if (depth++ === 0) result += " ";
		} else if (depth === 0) result += c;
		else if (c === ")") depth--;
	}
	return result;
};
const offsetSignRegExp = /\+|(?<![a-z\d])-|[ap]m-|\d:\D*\d+(?:\.\d+)?-/i;
const hasZone = (input) => {
	const text = withoutComments(input).trimEnd();
	if (text.endsWith("]")) return true;
	const firstNumber = text.search(/\d/);
	if (firstNumber === -1) return false;
	const date = text.slice(firstNumber);
	return offsetSignRegExp.test(date) || /(?:^|[^a-z])(?:z|gmt|utc?|[ecmp][sd]t)(?![a-z])/i.test(date);
};
/** @internal */
const make$5 = /*#__PURE__*/ liftThrowable(makeUnsafe$1);
/** @internal */
const now$1 = /*#__PURE__*/ map$2(currentTimeMillis, makeUtc);
/** @internal */
const toUtc$1 = (self) => makeUtc(self.epochMilliseconds);
/** @internal */
const distance$1 = /*#__PURE__*/ dual(2, (self, other) => millis(toEpochMillis$1(other) - toEpochMillis$1(self)));
/** @internal */
const max$1 = /*#__PURE__*/ max$2(Order);
/** @internal */
const isGreaterThan$2 = /*#__PURE__*/ isGreaterThan$3(Order);
/** @internal */
const isGreaterThanOrEqualTo$2 = /*#__PURE__*/ isGreaterThanOrEqualTo$3(Order);
/** @internal */
const isLessThan$1 = /*#__PURE__*/ isLessThan$2(Order);
/** @internal */
const isLessThanOrEqualTo$1 = /*#__PURE__*/ isLessThanOrEqualTo$2(Order);
/** @internal */
const toDateUtc = (self) => new Date(self.epochMilliseconds);
/** @internal */
const toDate = (self) => {
	if (self._tag === "Utc") return new Date(self.epochMilliseconds);
	else if (self.zone._tag === "Offset") return new Date(self.epochMilliseconds + self.zone.offset);
	else if (self.adjustedEpochMilliseconds !== void 0) return new Date(self.adjustedEpochMilliseconds);
	let bc = false;
	const parts = self.zone.format.formatToParts(self.epochMilliseconds).filter((_) => {
		if (_.type === "era") {
			bc = _.value === "BC";
			return false;
		}
		return _.type !== "literal";
	});
	const year = Number(parts[2].value);
	const date = /* @__PURE__ */ new Date(0);
	date.setUTCFullYear(bc ? 1 - year : year, Number(parts[0].value) - 1, Number(parts[1].value));
	date.setUTCHours(Number(parts[3].value), Number(parts[4].value), Number(parts[5].value), parts[6]?.type === "fractionalSecond" ? Number(parts[6].value) : (self.epochMilliseconds % 1e3 + 1e3) % 1e3);
	self.adjustedEpochMilliseconds = date.getTime();
	return date;
};
/** @internal */
const zonedOffset = (self) => {
	return toDate(self).getTime() - toEpochMillis$1(self);
};
const offsetToString = (offset) => {
	const abs = Math.abs(offset);
	let hours = Math.floor(abs / 36e5);
	let minutes = Math.round(abs % 36e5 / 6e4);
	if (minutes === 60) {
		hours += 1;
		minutes = 0;
	}
	return `${offset < 0 ? "-" : "+"}${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};
/** @internal */
const zonedOffsetIso = (self) => offsetToString(zonedOffset(self));
/** @internal */
const toEpochMillis$1 = (self) => self.epochMilliseconds;
const setPartsDate = (date, parts) => {
	if (parts.year !== void 0 || parts.month !== void 0 || parts.day !== void 0) date.setUTCFullYear(parts.year ?? date.getUTCFullYear(), parts.month !== void 0 ? parts.month - 1 : date.getUTCMonth(), parts.day ?? date.getUTCDate());
	if (parts.weekDay !== void 0) {
		const diff = parts.weekDay - date.getUTCDay();
		date.setUTCDate(date.getUTCDate() + diff);
	}
	if (parts.hour !== void 0) date.setUTCHours(parts.hour);
	if (parts.minute !== void 0) date.setUTCMinutes(parts.minute);
	if (parts.second !== void 0) date.setUTCSeconds(parts.second);
	if (parts.millisecond !== void 0) date.setUTCMilliseconds(parts.millisecond);
};
const constDayMillis = 864e5;
const clampBeforeGap = (adjustedMillis, lo, hi, zone) => {
	while (lo + 1 < hi) {
		const mid = lo + Math.floor((hi - lo) / 2);
		if (toDate(makeZonedProto(mid, zone)).getTime() <= adjustedMillis) lo = mid;
		else hi = mid;
	}
	return makeZonedProto(lo, zone);
};
const makeZonedFromAdjusted = (adjustedMillis, zone, disambiguation) => {
	if (zone._tag === "Offset") return makeZonedProto(adjustedMillis - zone.offset, zone);
	const beforeOffset = calculateNamedOffset(adjustedMillis - constDayMillis, zone);
	const afterOffset = calculateNamedOffset(adjustedMillis + constDayMillis, zone);
	if (beforeOffset === afterOffset) return makeZonedProto(adjustedMillis - beforeOffset, zone);
	const isForwards = beforeOffset < afterOffset;
	const transitionMillis = beforeOffset - afterOffset;
	if (isForwards) {
		if (calculateNamedOffset(adjustedMillis - afterOffset, zone) === afterOffset) return makeZonedProto(adjustedMillis - afterOffset, zone);
		const before = makeZonedProto(adjustedMillis - beforeOffset, zone);
		if (adjustedMillis !== toDate(before).getTime()) switch (disambiguation) {
			case "reject": {
				const formatted = new Date(adjustedMillis).toISOString();
				throw new RangeError(`Gap time: ${formatted} does not exist in time zone ${zone.id}`);
			}
			case "earlier": return makeZonedProto(adjustedMillis - afterOffset, zone);
			case "endOf": return clampBeforeGap(adjustedMillis, adjustedMillis - afterOffset, adjustedMillis - beforeOffset, zone);
			case "compatible":
			case "later": return before;
		}
		return before;
	}
	if (calculateNamedOffset(adjustedMillis - beforeOffset, zone) === beforeOffset) {
		if (disambiguation === "earlier" || disambiguation === "compatible") return makeZonedProto(adjustedMillis - beforeOffset, zone);
		if (calculateNamedOffset(adjustedMillis - beforeOffset + transitionMillis, zone) === beforeOffset) return makeZonedProto(adjustedMillis - beforeOffset, zone);
		if (disambiguation === "reject") {
			const formatted = new Date(adjustedMillis).toISOString();
			throw new RangeError(`Ambiguous time: ${formatted} occurs twice in time zone ${zone.id}`);
		}
	}
	return makeZonedProto(adjustedMillis - afterOffset, zone);
};
const offsetRegExp = /([+-])([01]\d|2[0-3]):?([0-5]\d)$/;
const parseOffset = (offset, regExp = offsetRegExp) => {
	const match = regExp.exec(offset);
	if (match === null) return null;
	const [, sign, hours, minutes] = match;
	return (sign === "+" ? 1 : -1) * (Number(hours) * 60 + Number(minutes)) * 60 * 1e3;
};
const calculateNamedOffset = (utcMillis, zone) => {
	const offset = zone.format.formatToParts(utcMillis).find((_) => _.type === "timeZoneName")?.value ?? "";
	if (offset === "GMT") return 0;
	const result = parseOffset(offset);
	if (result === null) return zonedOffset(makeZonedProto(utcMillis, zone));
	return result;
};
const mutateInternal = (self, f, disambiguation = "compatible") => {
	if (self._tag === "Utc") {
		const date = toDateUtc(self);
		f(date);
		return makeUtc(date.getTime());
	}
	const date = toDate(self);
	f(date);
	return makeZonedFromAdjusted(date.getTime(), self.zone, disambiguation);
};
const mutateWithOffset = (self, f, disambiguation = "compatible") => {
	if (self._tag === "Utc" || self.zone._tag === "Offset") return mutateInternal(self, f, disambiguation);
	const date = toDate(self);
	const offset = date.getTime() - Math.trunc(self.epochMilliseconds);
	f(date);
	const adjustedMillis = date.getTime();
	const result = makeZonedProto(adjustedMillis - offset, self.zone);
	return zonedOffset(result) === offset ? result : makeZonedFromAdjusted(adjustedMillis, self.zone, disambiguation);
};
/** @internal */
const mapEpochMillis = /*#__PURE__*/ dual(2, (self, f) => {
	const millis = f(toEpochMillis$1(self));
	return self._tag === "Utc" ? makeUtc(millis) : makeZonedProto(millis, self.zone);
});
/** @internal */
const addDuration$1 = /*#__PURE__*/ dual(2, (self, duration) => mapEpochMillis(self, (millis) => millis + toMillis(fromInputUnsafe(duration))));
const mutateRounding = (self, part, f, disambiguation) => part === "day" || part === "week" || part === "month" || part === "year" ? mutateInternal(self, f, disambiguation) : mutateWithOffset(self, f, disambiguation);
const startOfDate = (date, part, options) => {
	switch (part) {
		case "second":
			date.setUTCMilliseconds(0);
			break;
		case "minute":
			date.setUTCSeconds(0, 0);
			break;
		case "hour":
			date.setUTCMinutes(0, 0, 0);
			break;
		case "day":
			date.setUTCHours(0, 0, 0, 0);
			break;
		case "week": {
			const weekStartsOn = options?.weekStartsOn ?? 0;
			const diff = (date.getUTCDay() - weekStartsOn + 7) % 7;
			date.setUTCDate(date.getUTCDate() - diff);
			date.setUTCHours(0, 0, 0, 0);
			break;
		}
		case "month":
			date.setUTCDate(1);
			date.setUTCHours(0, 0, 0, 0);
			break;
		case "year":
			date.setUTCMonth(0, 1);
			date.setUTCHours(0, 0, 0, 0);
	}
};
/** @internal */
const startOf$1 = /*#__PURE__*/ dual(isDateTimeArgs, (self, part, options) => mutateRounding(self, part, (date) => startOfDate(date, part, options)));
/** @internal */
const formatIso$1 = (self) => toDateUtc(self).toISOString();
/** @internal */
const formatIsoDate$1 = (self) => toDate(self).toISOString().split("T")[0];
/** @internal */
const formatIsoOffset = (self) => {
	const date = toDate(self);
	return self._tag === "Utc" ? date.toISOString() : `${date.toISOString().slice(0, -1)}${zonedOffsetIso(self)}`;
};
/** @internal */
const formatIsoZoned = (self) => self.zone._tag === "Offset" ? formatIsoOffset(self) : `${formatIsoOffset(self)}[${self.zone.id}]`;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/String.js
/**
* Checks whether a `string` is non-empty.
*
* **Example** (Checking for non-empty strings)
*
* ```ts import.meta.vitest
* import { String } from "effect"
*
* String.isNonEmpty("") // => false
* String.isNonEmpty("a") // => true
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isNonEmpty$1 = (self) => self.length > 0;
const loneSurrogate = /[\uD800-\uDFFF]/u;
const loneSurrogates = /[\uD800-\uDFFF]/gu;
/**
* Checks whether a `string` has no unpaired UTF-16 surrogates, so that it is
* valid Unicode and can be encoded as UTF-8 without loss.
*
* **Details**
*
* Uses `String.prototype.isWellFormed` (ES2024) when the runtime has it, which
* is much faster than a regular expression on non-ASCII text.
*
* **Example** (Checking for unpaired surrogates)
*
* ```ts import.meta.vitest
* import { String } from "effect"
*
* String.isWellFormed("abc") // => true
* String.isWellFormed("\uD83D\uDE00") // => true
* String.isWellFormed("a\uD800b") // => false
* ```
*
* @see {@link toWellFormed} to replace unpaired surrogates
*
* @stability unstable
* @category predicates
* @since 4.1.5
*/
const isWellFormed = (self) => self.isWellFormed?.() ?? !loneSurrogate.test(self);
/**
* Replaces every unpaired UTF-16 surrogate in a `string` with the replacement
* character U+FFFD, as UTF-8 encoders such as `TextEncoder` do.
*
* **Details**
*
* Uses `String.prototype.toWellFormed` (ES2024) when the runtime has it. A
* string without unpaired surrogates is returned as is.
*
* **Example** (Replacing unpaired surrogates)
*
* ```ts import.meta.vitest
* import { String } from "effect"
*
* String.toWellFormed("a\uD800b") // => "a\uFFFDb"
* String.toWellFormed("\uD83D\uDE00") // => "\uD83D\uDE00"
* ```
*
* @see {@link isWellFormed} to check for unpaired surrogates
*
* @stability unstable
* @category transforming
* @since 4.1.5
*/
const toWellFormed = (self) => self.toWellFormed?.() ?? (isWellFormed(self) ? self : self.replace(loneSurrogates, "�"));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/base64.js
/**
* Decodes `str` with native `Uint8Array.fromBase64`, falling back to `Buffer`.
*
* Returns `undefined` when native decoding is unavailable or skipped for a
* short input, and `null` when native decoding rejected the input. In both
* cases the caller's JS path produces the module's own result or error.
*
* Native decoding also skips ASCII whitespace and accepts missing padding, so
* callers validate the length and padding first and pass the byte length a
* valid input decodes to. Skipped whitespace always yields fewer bytes, so a
* result of any other length counts as rejected.
*
* @internal
*/
const decodeNative = (str, decodedLength, options) => {
	if (str.length < 128) return void 0;
	const NativeUint8Array = Uint8Array;
	if (typeof NativeUint8Array.fromBase64 !== "function") {
		const Buffer = getBuffer();
		if (Buffer === void 0) return void 0;
		const encoding = options?.alphabet ?? "base64";
		const bytes = new Uint8Array(decodedLength);
		const buffer = Buffer.from(bytes.buffer);
		const canonical = options !== void 0 && str.endsWith("=") ? str.slice(0, str.indexOf("=")) : str;
		return buffer.write(str, encoding) === decodedLength && buffer.toString(encoding) === canonical ? bytes : null;
	}
	try {
		const bytes = NativeUint8Array.fromBase64(str, options);
		return bytes.length === decodedLength ? bytes : null;
	} catch {
		return null;
	}
};
const typedArrayGetter = (name) => Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), name).get;
const typedArrayBuffer = /* @__PURE__ */ typedArrayGetter("buffer");
const typedArrayByteOffset = /* @__PURE__ */ typedArrayGetter("byteOffset");
const typedArrayByteLength = /* @__PURE__ */ typedArrayGetter("byteLength");
const getBuffer = () => {
	const global = globalThis;
	return typeof global.process?.versions?.node === "string" && typeof global.Buffer === "function" ? global.Buffer : void 0;
};
/**
* Encodes `bytes` with `Buffer` ("base64" padded, "base64url" unpadded), or returns `undefined` if unavailable.
*
* @internal
*/
const encodeBuffer = (bytes, encoding) => {
	const Buffer = getBuffer();
	if (Buffer === void 0) return void 0;
	const byteLength = typedArrayByteLength.call(bytes);
	if (byteLength < 32) return void 0;
	return Buffer.from(typedArrayBuffer.call(bytes), typedArrayByteOffset.call(bytes), byteLength).toString(encoding);
};
/**
* Encodes `bytes` in JavaScript with a 64-character `alphabet` and its UTF-8
* `alphabetCodes`, appending `=` padding when `pad` is set.
*
* Taking the tables as parameters lets `Base64` and `Base64Url` share one
* implementation. From 128 bytes this is about 10% slower on V8 than a
* module-level table, but only runtimes without native `toBase64` or Node's
* `Buffer` encode inputs that large here.
*
* @internal
*/
const encodeJs = (bytes, alphabet, alphabetCodes, pad) => bytes.length < 128 ? encodeShort(bytes, alphabet, pad) : encodeLong(bytes, alphabetCodes, pad);
const encodeShort = (bytes, alphabet, pad) => {
	const length = bytes.length;
	let result = "";
	let i = 2;
	for (; i < length; i += 3) {
		result += alphabet[bytes[i - 2] >> 2];
		result += alphabet[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
		result += alphabet[(bytes[i - 1] & 15) << 2 | bytes[i] >> 6];
		result += alphabet[bytes[i] & 63];
	}
	if (i === length + 1) {
		result += alphabet[bytes[i - 2] >> 2];
		result += alphabet[(bytes[i - 2] & 3) << 4];
		if (pad) result += "==";
	}
	if (i === length) {
		result += alphabet[bytes[i - 2] >> 2];
		result += alphabet[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
		result += alphabet[(bytes[i - 1] & 15) << 2];
		if (pad) result += "=";
	}
	return result;
};
const encodeLong = (bytes, alphabetCodes, pad) => {
	const length = bytes.length;
	const rest = length % 3;
	const result = new Uint8Array((length - rest) / 3 * 4 + (rest === 0 ? 0 : pad ? 4 : rest + 1));
	let i;
	let j = 0;
	for (i = 2; i < length; i += 3, j += 4) {
		result[j] = alphabetCodes[bytes[i - 2] >> 2];
		result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
		result[j + 2] = alphabetCodes[(bytes[i - 1] & 15) << 2 | bytes[i] >> 6];
		result[j + 3] = alphabetCodes[bytes[i] & 63];
	}
	if (i === length + 1) {
		result[j] = alphabetCodes[bytes[i - 2] >> 2];
		result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4];
		if (pad) {
			result[j + 2] = paddingCode;
			result[j + 3] = paddingCode;
		}
	}
	if (i === length) {
		result[j] = alphabetCodes[bytes[i - 2] >> 2];
		result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
		result[j + 2] = alphabetCodes[(bytes[i - 1] & 15) << 2];
		if (pad) result[j + 3] = paddingCode;
	}
	return decoder.decode(result);
};
const paddingCode = 61;
const decoder = /*#__PURE__*/ new TextDecoder();
/** @internal */
const stripCrlf = (str) => str.indexOf("\n") === -1 && str.indexOf("\r") === -1 ? str : str.replace(/[\n\r]/g, "");

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/encoding/Base64.js
/**
* Base64 encoding and decoding helpers.
*
* @stability stable
* @since 4.0.0
*/
/**
* Encodes the given value into a Base64 (RFC 4648) string.
*
* **When to use**
*
* Use to encode text or bytes as a standard padded Base64 string for storage or
* transport.
*
* **Details**
*
* String inputs are encoded as UTF-8 bytes before Base64 encoding.
* Each unpaired UTF-16 surrogate is replaced with U+FFFD (�).
* `Uint8Array` inputs are encoded directly. The output uses the standard
* RFC 4648 alphabet with `=` padding.
*
* **Example** (Encoding Base64 strings and bytes)
*
* ```ts import.meta.vitest
* import { Base64 } from "effect/encoding"
*
* Base64.encode("hello") // => "aGVsbG8="
*
* const bytes = new Uint8Array([72, 101, 108, 108, 111])
* Base64.encode(bytes) // => "SGVsbG8="
* ```
*
* @see {@link decode} for decoding standard Base64 to bytes
* @see {@link decodeString} for decoding standard Base64 to UTF-8 text
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const encode = (input) => encodeBytes(typeof input === "string" ? encoder.encode(input) : input);
/**
* Decodes a Base64 (RFC 4648) string into bytes safely.
*
* **When to use**
*
* Use to decode a standard padded Base64 string into bytes without throwing on
* invalid input.
*
* **Details**
*
* Returns `Result.succeed` with a `Uint8Array` when decoding succeeds, or
* `Result.fail` with an `EncodingError` when the input is not valid Base64.
*
* **Example** (Decoding Base64 bytes)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
* import { Base64 } from "effect/encoding"
*
* Base64.decode("SGVsbG8=") // => Result.succeed(new Uint8Array([72, 101, 108, 108, 111]))
* ```
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
const decode = (str) => {
	const stripped = stripCrlf(str);
	const length = stripped.length;
	if (length % 4 !== 0) return fail$1(new EncodingError({
		kind: "Decode",
		module: "Base64",
		input: stripped,
		message: `Length must be a multiple of 4, but is ${length}`
	}));
	const index = stripped.indexOf("=");
	if (index !== -1 && (index < length - 2 || index === length - 2 && stripped[length - 1] !== "=")) return fail$1(new EncodingError({
		kind: "Decode",
		module: "Base64",
		input: stripped,
		message: "Found a '=' character, but it is not at the end"
	}));
	const missingOctets = stripped.endsWith("==") ? 2 : stripped.endsWith("=") ? 1 : 0;
	const decodedLength = 3 * (length / 4) - missingOctets;
	const native = decodeNative(stripped, decodedLength, void 0);
	if (native) return succeed$1(native);
	if (native === null) {
		const invalid = invalidCharacter.exec(stripped);
		if (invalid !== null) return fail$1(new EncodingError({
			kind: "Decode",
			module: "Base64",
			input: stripped,
			message: `Invalid character ${invalid[0]}`
		}));
	}
	try {
		const result = new Uint8Array(decodedLength);
		for (let i = 0, j = 0; i < length; i += 4, j += 3) {
			const buffer = getCode(stripped.charCodeAt(i)) << 18 | getCode(stripped.charCodeAt(i + 1)) << 12 | getCode(stripped.charCodeAt(i + 2)) << 6 | getCode(stripped.charCodeAt(i + 3));
			result[j] = buffer >> 16;
			result[j + 1] = buffer >> 8 & 255;
			result[j + 2] = buffer & 255;
		}
		return succeed$1(result);
	} catch (cause) {
		return fail$1(new EncodingError({
			kind: "Decode",
			module: "Base64",
			input: stripped,
			message: cause instanceof Error ? cause.message : "Invalid input"
		}));
	}
};
const encodeBytes = (bytes) => {
	const length = bytes.length;
	const toBase64 = Uint8Array.prototype.toBase64;
	if (length >= 32) {
		if (typeof toBase64 === "function") return toBase64.call(bytes);
		const encoded = encodeBuffer(bytes, "base64");
		if (encoded !== void 0) return encoded;
	}
	return encodeJs(bytes, alphabet, alphabetCodes, true);
};
const encoder = /*#__PURE__*/ new TextEncoder();
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const alphabetCodes = /*#__PURE__*/ encoder.encode(alphabet);
const invalidCharacter = /[^A-Za-z0-9+/=]/;
const codes = /* @__PURE__ */ (() => {
	const codes = /*#__PURE__*/ (/* @__PURE__ */ new Uint8Array(123)).fill(255);
	for (let i = 0; i < 64; i++) codes[/*#__PURE__*/ alphabet.charCodeAt(i)] = i;
	codes[/*#__PURE__*/ "=".charCodeAt(0)] = 0;
	return codes;
})();
const getCode = (charCode) => {
	if (charCode >= codes.length || codes[charCode] === 255) throw new TypeError(`Invalid character ${String.fromCharCode(charCode)}`);
	return codes[charCode];
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/DateTime.js
/**
* Checks whether a value is a `DateTime`.
*
* **When to use**
*
* Use to narrow an unknown value before treating it as a `DateTime`.
*
* @see {@link isUtc} for narrowing a known `DateTime` to UTC
* @see {@link isZoned} for narrowing a known `DateTime` to zoned
*
* @stability stable
* @category guards
* @since 3.6.0
*/
const isDateTime = isDateTime$1;
/**
* Checks whether a `DateTime` is a UTC `DateTime` (no time zone information).
*
* **When to use**
*
* Use to narrow a `DateTime` before passing it to code that requires a UTC
* value without an associated time zone.
*
* @see {@link isZoned} for narrowing to zoned date-times
* @see {@link match} for handling both UTC and zoned cases
*
* @stability stable
* @category guards
* @since 3.6.0
*/
const isUtc = isUtc$1;
/**
* Provides an `Equivalence` for comparing two `DateTime` values for equality.
*
* **Details**
*
* Two `DateTime` values are considered equivalent if they represent the same
* point in time, regardless of their time zone.
*
* **Example** (Comparing DateTime values for equivalence)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const utc = DateTime.makeUnsafe("2024-01-01T12:00:00Z")
* const zoned = DateTime.makeZonedUnsafe("2024-01-01T12:00:00Z", {
*   timeZone: "Europe/London"
* })
*
* DateTime.Equivalence(utc, zoned) // => true
* ```
*
* @stability stable
* @category instances
* @since 3.6.0
*/
const Equivalence = Equivalence$1;
/**
* Create a `DateTime` from supported input values.
*
* **When to use**
*
* Use when creating a `DateTime` from trusted input and construction failures
* should throw an `IllegalArgumentError` instead of returning `Option.none`.
*
* **Details**
*
* - A `DateTime`
* - A `Date` instance (invalid dates will throw an `IllegalArgumentError`)
* - The `number` of milliseconds since the Unix epoch
* - An object with the parts of a date
* - A `string` that can be parsed by `Date.parse`
*
* **Example** (Creating DateTime values unsafely)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* // from Date
* DateTime.makeUnsafe(new Date("2024-01-01T12:00:00Z")) // => DateTime.makeUnsafe("2024-01-01T12:00:00Z")
*
* // from parts
* DateTime.makeUnsafe({ year: 2024 }) // => DateTime.makeUnsafe("2024-01-01T00:00:00Z")
*
* // from string
* DateTime.makeUnsafe("2024-01-01") // => DateTime.makeUnsafe("2024-01-01T00:00:00Z")
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeUnsafe = makeUnsafe$1;
/**
* Creates a `DateTime` safely from supported input values.
*
* **Details**
*
* - A `DateTime`
* - A JavaScript `Date`
* - The number of milliseconds since the Unix epoch
* - An object with date and time parts
* - A string that can be parsed as a date
*
* Returns `Some` with the constructed `DateTime` when the input is valid, or
* `None` when construction would fail, including invalid `Date` instances or
* unparseable strings.
*
* **Example** (Creating optional DateTime values)
*
* ```ts import.meta.vitest
* import { DateTime, Option } from "effect"
*
* // from Date
* DateTime.make(new Date("2024-01-01T12:00:00Z")) // => Option.some(DateTime.makeUnsafe("2024-01-01T12:00:00Z"))
*
* // from parts
* DateTime.make({ year: 2024 }) // => Option.some(DateTime.makeUnsafe("2024-01-01T00:00:00Z"))
*
* // from string
* DateTime.make("2024-01-01") // => Option.some(DateTime.makeUnsafe("2024-01-01T00:00:00Z"))
*
* DateTime.make("not a date") // => Option.none()
* ```
*
* @stability stable
* @category constructors
* @since 3.6.0
*/
const make$4 = make$5;
/**
* Gets the current time using the `Clock` service and converts it to a `DateTime`.
*
* **Example** (Getting the current DateTime)
*
* ```ts import.meta.vitest
* import { DateTime, Effect } from "effect"
* import { TestClock } from "effect/testing"
*
* await Effect.runPromise(Effect.map(DateTime.now, DateTime.isDateTime)) // => true
* ```
*
* @stability stable
* @category constructors
* @since 3.6.0
*/
const now = now$1;
/**
* Converts a `DateTime` to a UTC `DateTime`.
*
* **When to use**
*
* Use to represent the same instant in UTC instead of its current time zone.
*
* **Details**
*
* The returned value keeps the same epoch milliseconds and changes only the
* `DateTime` representation to UTC.
*
* **Example** (Converting DateTime values to UTC)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const now = DateTime.makeZonedUnsafe({ year: 2024 }, {
*   timeZone: "Europe/London"
* })
*
* // set as UTC
* const utc: DateTime.Utc = DateTime.toUtc(now)
* utc // => DateTime.makeUnsafe("2024-01-01T00:00:00Z")
* ```
*
* @stability stable
* @category converting
* @since 3.13.0
*/
const toUtc = toUtc$1;
/**
* Computes the difference between two `DateTime` values, returning a
* `Duration` representing the amount of time between them.
*
* **Details**
*
* If `other` is *after* `self`, the result will be a positive `Duration`. If
* `other` is *before* `self`, the result will be a negative `Duration`. If they
* are equal, the result will be a `Duration` of zero.
*
* **Example** (Measuring distance between DateTime values)
*
* ```ts import.meta.vitest
* import { DateTime, Duration } from "effect"
*
* const start = DateTime.makeUnsafe("2024-01-01T00:00:00Z")
* const end = DateTime.add(start, { minutes: 1 })
*
* DateTime.distance(start, end) // => Duration.minutes(1)
* ```
*
* @stability stable
* @category comparisons
* @since 3.6.0
*/
const distance = distance$1;
/**
* Returns the later of two `DateTime` values.
*
* **Example** (Selecting the later DateTime)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const date1 = DateTime.makeUnsafe("2024-01-01")
* const date2 = DateTime.makeUnsafe("2024-02-01")
*
* DateTime.max(date1, date2) // => DateTime.makeUnsafe("2024-02-01")
* ```
*
* @stability stable
* @category comparisons
* @since 3.6.0
*/
const max = max$1;
/**
* Checks whether the first `DateTime` is after the second `DateTime`.
*
* **Example** (Checking whether a DateTime is later)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const date1 = DateTime.makeUnsafe("2024-02-01")
* const date2 = DateTime.makeUnsafe("2024-01-01")
*
* DateTime.isGreaterThan(date1, date2) // => true
* DateTime.isGreaterThan(date2, date1) // => false
* ```
*
* @stability stable
* @category comparisons
* @since 4.0.0
*/
const isGreaterThan$1 = isGreaterThan$2;
/**
* Checks whether the first `DateTime` is after or equal to the second `DateTime`.
*
* **Example** (Checking whether a DateTime is later or equal)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const date1 = DateTime.makeUnsafe("2024-01-01")
* const date2 = DateTime.makeUnsafe("2024-01-01")
* const date3 = DateTime.makeUnsafe("2024-02-01")
*
* DateTime.isGreaterThanOrEqualTo(date1, date2) // => true
* DateTime.isGreaterThanOrEqualTo(date3, date1) // => true
* DateTime.isGreaterThanOrEqualTo(date1, date3) // => false
* ```
*
* @stability stable
* @category comparisons
* @since 4.0.0
*/
const isGreaterThanOrEqualTo$1 = isGreaterThanOrEqualTo$2;
/**
* Checks whether the first `DateTime` is before the second `DateTime`.
*
* **Example** (Checking whether a DateTime is earlier)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const date1 = DateTime.makeUnsafe("2024-01-01")
* const date2 = DateTime.makeUnsafe("2024-02-01")
*
* DateTime.isLessThan(date1, date2) // => true
* DateTime.isLessThan(date2, date1) // => false
* ```
*
* @stability stable
* @category comparisons
* @since 4.0.0
*/
const isLessThan = isLessThan$1;
/**
* Checks whether the first `DateTime` is before or equal to the second `DateTime`.
*
* **Example** (Checking whether a DateTime is earlier or equal)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const date1 = DateTime.makeUnsafe("2024-01-01")
* const date2 = DateTime.makeUnsafe("2024-01-01")
* const date3 = DateTime.makeUnsafe("2024-02-01")
*
* DateTime.isLessThanOrEqualTo(date1, date2) // => true
* DateTime.isLessThanOrEqualTo(date1, date3) // => true
* DateTime.isLessThanOrEqualTo(date3, date1) // => false
* ```
*
* @stability stable
* @category comparisons
* @since 4.0.0
*/
const isLessThanOrEqualTo = isLessThanOrEqualTo$1;
/**
* Gets the milliseconds since the Unix epoch of a `DateTime`.
*
* **Details**
*
* This returns the UTC timestamp regardless of any time zone information.
*
* **Example** (Reading epoch milliseconds)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const dt = DateTime.makeUnsafe("2024-01-01T00:00:00Z")
* DateTime.toEpochMillis(dt) // => 1704067200000
* ```
*
* @stability stable
* @category converting
* @since 3.6.0
*/
const toEpochMillis = toEpochMillis$1;
/**
* Adds the given `Duration` to a `DateTime`.
*
* **When to use**
*
* Use to move a `DateTime` by an elapsed duration such as minutes, seconds, or
* milliseconds.
*
* **Details**
*
* The duration is converted to milliseconds and added to the epoch
* milliseconds. Zoned values keep their original time zone.
*
* **Gotchas**
*
* This is elapsed-time arithmetic, not calendar-aware local date arithmetic.
* Use `add` when adding days, weeks, months, or years should account for the
* date/time zone rules.
*
* **Example** (Adding durations)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* // add 5 minutes
* DateTime.makeUnsafe(0).pipe(
*   DateTime.addDuration("5 minutes")
* ) // => DateTime.makeUnsafe(300000)
* ```
*
* @see {@link add} for calendar-aware date/time part arithmetic
* @see {@link subtractDuration} for subtracting an elapsed duration
*
* @stability stable
* @category math
* @since 3.6.0
*/
const addDuration = addDuration$1;
/**
* Converts a `DateTime` to the start of the given `part`.
*
* **Details**
*
* If the part is `week`, the `weekStartsOn` option can be used to specify the
* day of the week that the week starts on. The default is 0 (Sunday).
*
* **Example** (Rounding down DateTime values)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* // returns "2024-01-01T00:00:00Z"
* DateTime.makeUnsafe("2024-01-01T12:00:00Z").pipe(
*   DateTime.startOf("day"),
* ) // => DateTime.makeUnsafe("2024-01-01T00:00:00Z")
* ```
*
* @stability stable
* @category math
* @since 3.6.0
*/
const startOf = startOf$1;
/**
* Formats a `DateTime` as a UTC ISO string.
*
* **Details**
*
* Always returns the UTC representation in ISO 8601 format, ignoring any time zone.
*
* **Example** (Formatting DateTime values as ISO strings)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* DateTime.formatIso(DateTime.makeUnsafe("2024-01-01T12:30:45.123Z")) // => "2024-01-01T12:30:45.123Z"
*
* const zoned = DateTime.makeZonedUnsafe("2024-01-01T12:30:45.123Z", {
*   timeZone: "Europe/London"
* })
* DateTime.formatIso(zoned) // => "2024-01-01T12:30:45.123Z"
* ```
*
* @stability stable
* @category formatting
* @since 3.6.0
*/
const formatIso = formatIso$1;
/**
* Formats a `DateTime` as a time zone adjusted ISO date string.
*
* **Details**
*
* Returns only the date part (YYYY-MM-DD) after applying time zone adjustments.
*
* **Example** (Formatting DateTime values as ISO dates)
*
* ```ts import.meta.vitest
* import { DateTime } from "effect"
*
* const dt = DateTime.makeUnsafe("2024-01-01T23:30:00Z")
* DateTime.formatIsoDate(dt) // => "2024-01-01"
*
* const zoned = DateTime.makeZonedUnsafe("2024-01-01T23:30:00Z", {
*   timeZone: "Pacific/Auckland" // UTC+12/13
* })
* DateTime.formatIsoDate(zoned) // => "2024-01-02"
* ```
*
* @stability stable
* @category formatting
* @since 3.6.0
*/
const formatIsoDate = formatIsoDate$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/hashMap.js
/**
* @since 2.0.0
*/
/** @internal */
const HashMapTypeId = "~effect/HashMap";
/** @internal */
const SHIFT = 5;
/** @internal */
const BUCKET_SIZE = 32;
/** @internal */
/** @internal */
const MIN_ARRAY_NODE = BUCKET_SIZE / 4;
/** @internal */
const MAX_INDEX_NODE = BUCKET_SIZE / 2;
/** @internal */
const BITMAP_INDEX_MASK = 31;
/** @internal */
const popcount = (n) => {
	n = n - (n >>> 1 & 0x55555555);
	n = (n & 858993459) + (n >>> 2 & 858993459);
	return (n + (n >>> 4) & 0xf0f0f0f) * 16843009 >>> 24;
};
/** @internal */
const mask = (hash, shift) => hash >>> shift & BITMAP_INDEX_MASK;
const insertAt = (array, index, value) => {
	const out = new Array(array.length + 1);
	let i = 0;
	for (; i < index; i++) out[i] = array[i];
	out[index] = value;
	for (; i < array.length; i++) out[i + 1] = array[i];
	return out;
};
const removeAt = (array, index) => {
	const out = new Array(array.length - 1);
	let i = 0;
	for (; i < index; i++) out[i] = array[i];
	for (i++; i < array.length; i++) out[i - 1] = array[i];
	return out;
};
/** @internal */
const bitpos = (hash, shift) => 1 << mask(hash, shift);
/** @internal */
const index = (bitmap, bit) => popcount(bitmap & bit - 1);
/** @internal */
function mergeLeaves(edit, shift, hash1, node1, hash2, node2) {
	if (shift > 32) throw new Error("HashMap: max depth exceeded");
	const bit1 = bitpos(hash1, shift);
	const bit2 = bitpos(hash2, shift);
	if (bit1 === bit2) {
		const child = mergeLeaves(edit, shift + SHIFT, hash1, node1, hash2, node2);
		return new IndexedNode(edit, bit1, [child]);
	}
	const bitmap = bit1 | bit2;
	const children = bit1 >>> 0 < bit2 >>> 0 ? [node1, node2] : [node2, node1];
	return new IndexedNode(edit, bitmap, children);
}
const hashMapSeed = /*#__PURE__*/ string$1("HashMap");
const entryHash = (key, value) => combine(hash(key), hash(value));
const childrenHash = (children) => {
	let h = 0;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		if (child) h ^= child.subtreeHash();
	}
	return h;
};
/** @internal */
var Node = class {
	canEdit(edit) {
		return this.edit === edit;
	}
	subtreeHash() {
		let h = this._hash;
		if (h === void 0) {
			const seen = backEdges;
			h = this.computeHash();
			if (seen === backEdges) this._hash = h;
		}
		return h;
	}
};
/** @internal */
var EmptyNode = class extends Node {
	_tag = "EmptyNode";
	edit = 0;
	get size() {
		return 0;
	}
	get(_shift, _hash, _key) {
		return none();
	}
	has(_shift, _hash, _key) {
		return false;
	}
	set(edit, _shift, hash, key, value, added) {
		added.value = true;
		return new LeafNode(edit, hash, key, value);
	}
	remove(_edit, _shift, _hash, _key, _removed) {
		return this;
	}
	canEdit(_edit) {
		return false;
	}
	computeHash() {
		return 0;
	}
};
/** @internal */
var LeafNode = class LeafNode extends Node {
	_tag = "LeafNode";
	edit;
	hash;
	key;
	value;
	constructor(edit, hash, key, value) {
		super();
		this.edit = edit;
		this.hash = hash;
		this.key = key;
		this.value = value;
	}
	get size() {
		return 1;
	}
	get(_shift, hash, key) {
		if (this.hash === hash && equals(this.key, key)) return some(this.value);
		return none();
	}
	has(_shift, hash, key) {
		return this.hash === hash && equals(this.key, key);
	}
	set(edit, shift, hash, key, value, added) {
		if (this.canEdit(edit)) this._hash = void 0;
		if (this.hash === hash && equals(this.key, key)) {
			if (Object.is(this.value, value)) return this;
			if (this.canEdit(edit)) {
				this.value = value;
				return this;
			}
			return new LeafNode(edit, hash, key, value);
		}
		added.value = true;
		if (this.hash === hash) return new CollisionNode(edit, hash, [[this.key, this.value], [key, value]]);
		const newBit = bitpos(hash, shift);
		const existingBit = bitpos(this.hash, shift);
		if (newBit === existingBit) return new IndexedNode(edit, newBit, [this.set(edit, shift + SHIFT, hash, key, value, added)]);
		const bitmap = newBit | existingBit;
		const nodes = newBit >>> 0 < existingBit >>> 0 ? [new LeafNode(edit, hash, key, value), this] : [this, new LeafNode(edit, hash, key, value)];
		return new IndexedNode(edit, bitmap, nodes);
	}
	remove(_edit, _shift, hash, key, removed) {
		if (this.hash === hash && equals(this.key, key)) {
			removed.value = true;
			return;
		}
		return this;
	}
	computeHash() {
		return entryHash(this.key, this.value);
	}
};
/** @internal */
var CollisionNode = class CollisionNode extends Node {
	_tag = "CollisionNode";
	edit;
	hash;
	entries;
	constructor(edit, hash, entries) {
		super();
		this.edit = edit;
		this.hash = hash;
		this.entries = entries;
	}
	get size() {
		return this.entries.length;
	}
	get(_shift, hash, key) {
		if (this.hash !== hash) return none();
		for (const [k, v] of this.entries) if (equals(k, key)) return some(v);
		return none();
	}
	has(_shift, hash, key) {
		if (this.hash !== hash) return false;
		for (const [k] of this.entries) if (equals(k, key)) return true;
		return false;
	}
	set(edit, shift, hash, key, value, added) {
		if (this.canEdit(edit)) this._hash = void 0;
		if (this.hash !== hash) {
			added.value = true;
			return mergeLeaves(edit, shift, this.hash, this, hash, new LeafNode(edit, hash, key, value));
		}
		for (let i = 0; i < this.entries.length; i++) if (equals(this.entries[i][0], key)) {
			if (Object.is(this.entries[i][1], value)) return this;
			if (this.canEdit(edit)) {
				this.entries[i] = [key, value];
				return this;
			}
			const newEntries = this.entries.slice();
			newEntries[i] = [key, value];
			return new CollisionNode(edit, this.hash, newEntries);
		}
		added.value = true;
		if (this.canEdit(edit)) {
			this.entries.push([key, value]);
			return this;
		}
		return new CollisionNode(edit, this.hash, [...this.entries, [key, value]]);
	}
	remove(edit, _shift, hash, key, removed) {
		if (this.canEdit(edit)) this._hash = void 0;
		if (this.hash !== hash) return this;
		const idx = this.entries.findIndex(([k]) => equals(k, key));
		if (idx === -1) return this;
		removed.value = true;
		if (this.entries.length === 1) return;
		if (this.entries.length === 2) {
			const remaining = this.entries[idx === 0 ? 1 : 0];
			return new LeafNode(edit, this.hash, remaining[0], remaining[1]);
		}
		if (this.canEdit(edit)) {
			this.entries.splice(idx, 1);
			return this;
		}
		return new CollisionNode(edit, this.hash, removeAt(this.entries, idx));
	}
	computeHash() {
		let h = 0;
		const entries = this.entries;
		for (let i = 0; i < entries.length; i++) h ^= entryHash(entries[i][0], entries[i][1]);
		return h;
	}
};
/** @internal */
var IndexedNode = class IndexedNode extends Node {
	_tag = "IndexedNode";
	edit;
	_size;
	bitmap;
	children;
	constructor(edit, bitmap, children) {
		super();
		this.edit = edit;
		this.bitmap = bitmap;
		this.children = children;
	}
	get size() {
		if (this._size === void 0) this._size = this.children.reduce((acc, child) => acc + child.size, 0);
		return this._size;
	}
	get(shift, hash, key) {
		const bit = bitpos(hash, shift);
		if ((this.bitmap & bit) === 0) return none();
		const idx = index(this.bitmap, bit);
		return this.children[idx].get(shift + SHIFT, hash, key);
	}
	has(shift, hash, key) {
		const bit = bitpos(hash, shift);
		if ((this.bitmap & bit) === 0) return false;
		const idx = index(this.bitmap, bit);
		return this.children[idx].has(shift + SHIFT, hash, key);
	}
	set(edit, shift, hash, key, value, added) {
		if (this.canEdit(edit)) this._hash = void 0;
		const bit = bitpos(hash, shift);
		const idx = index(this.bitmap, bit);
		if ((this.bitmap & bit) !== 0) {
			const child = this.children[idx];
			const newChild = child.set(edit, shift + SHIFT, hash, key, value, added);
			if (child === newChild) return this;
			if (this.canEdit(edit)) {
				this.children[idx] = newChild;
				return this;
			}
			const newChildren = this.children.slice();
			newChildren[idx] = newChild;
			return new IndexedNode(edit, this.bitmap, newChildren);
		} else {
			added.value = true;
			const newChild = new LeafNode(edit, hash, key, value);
			const newBitmap = this.bitmap | bit;
			if (this.canEdit(edit)) {
				this.children.splice(idx, 0, newChild);
				this.bitmap = newBitmap;
				this._size = void 0;
				if (this.children.length > MAX_INDEX_NODE) return this.expand(edit, newBitmap, this.children);
				return this;
			}
			const newChildren = insertAt(this.children, idx, newChild);
			if (newChildren.length > MAX_INDEX_NODE) return this.expand(edit, newBitmap, newChildren);
			return new IndexedNode(edit, newBitmap, newChildren);
		}
	}
	remove(edit, shift, hash, key, removed) {
		if (this.canEdit(edit)) this._hash = void 0;
		const bit = bitpos(hash, shift);
		if ((this.bitmap & bit) === 0) return this;
		const idx = index(this.bitmap, bit);
		const child = this.children[idx];
		const newChild = child.remove(edit, shift + SHIFT, hash, key, removed);
		if (!removed.value) return this;
		if (newChild === void 0) {
			const newBitmap = this.bitmap ^ bit;
			if (newBitmap === 0) return;
			if (this.children.length === 2) {
				const remaining = this.children[idx === 0 ? 1 : 0];
				if (remaining._tag === "LeafNode") return remaining;
			}
			if (this.canEdit(edit)) {
				this.children.splice(idx, 1);
				this.bitmap = newBitmap;
				this._size = void 0;
				return this;
			}
			return new IndexedNode(edit, newBitmap, removeAt(this.children, idx));
		}
		if (child === newChild) return this;
		if (this.canEdit(edit)) {
			this.children[idx] = newChild;
			return this;
		}
		const newChildren = this.children.slice();
		newChildren[idx] = newChild;
		return new IndexedNode(edit, this.bitmap, newChildren);
	}
	expand(edit, bitmap, children) {
		const nodes = new globalThis.Array(BUCKET_SIZE);
		let j = 0;
		for (let i = 0; i < BUCKET_SIZE; i++) if ((bitmap & 1 << i) !== 0) nodes[i] = children[j++];
		return new ArrayNode(edit, children.length, nodes);
	}
	computeHash() {
		return childrenHash(this.children);
	}
};
/** @internal */
var ArrayNode = class ArrayNode extends Node {
	_tag = "ArrayNode";
	edit;
	_size;
	count;
	children;
	constructor(edit, count, children) {
		super();
		this.edit = edit;
		this.count = count;
		this.children = children;
	}
	get size() {
		if (this._size === void 0) this._size = this.children.reduce((acc, child) => acc + (child?.size ?? 0), 0);
		return this._size;
	}
	get(shift, hash, key) {
		const idx = mask(hash, shift);
		const child = this.children[idx];
		return child ? child.get(shift + SHIFT, hash, key) : none();
	}
	has(shift, hash, key) {
		const idx = mask(hash, shift);
		const child = this.children[idx];
		return child ? child.has(shift + SHIFT, hash, key) : false;
	}
	set(edit, shift, hash, key, value, added) {
		if (this.canEdit(edit)) this._hash = void 0;
		const idx = mask(hash, shift);
		const child = this.children[idx];
		if (child) {
			const newChild = child.set(edit, shift + SHIFT, hash, key, value, added);
			if (child === newChild) return this;
			if (this.canEdit(edit)) {
				this.children[idx] = newChild;
				return this;
			}
			const newChildren = this.children.slice();
			newChildren[idx] = newChild;
			return new ArrayNode(edit, this.count, newChildren);
		} else {
			added.value = true;
			const newChild = new LeafNode(edit, hash, key, value);
			if (this.canEdit(edit)) {
				this.children[idx] = newChild;
				this.count++;
				this._size = void 0;
				return this;
			}
			const newChildren = this.children.slice();
			newChildren[idx] = newChild;
			return new ArrayNode(edit, this.count + 1, newChildren);
		}
	}
	remove(edit, shift, hash, key, removed) {
		if (this.canEdit(edit)) this._hash = void 0;
		const idx = mask(hash, shift);
		const child = this.children[idx];
		if (!child) return this;
		const newChild = child.remove(edit, shift + SHIFT, hash, key, removed);
		if (!removed.value) return this;
		const newCount = this.count - (newChild ? 0 : 1);
		if (newCount < MIN_ARRAY_NODE) return this.pack(edit, idx, newChild);
		if (child === newChild) return this;
		if (this.canEdit(edit)) {
			this.children[idx] = newChild;
			if (!newChild) this.count = newCount;
			this._size = void 0;
			return this;
		}
		const newChildren = this.children.slice();
		newChildren[idx] = newChild;
		return new ArrayNode(edit, newCount, newChildren);
	}
	pack(edit, excludeIdx, newChild) {
		const children = [];
		let bitmap = 0;
		let bit = 1;
		for (let i = 0; i < this.children.length; i++) {
			const child = i === excludeIdx ? newChild : this.children[i];
			if (child) {
				children.push(child);
				bitmap |= bit;
			}
			bit <<= 1;
		}
		return new IndexedNode(edit, bitmap, children);
	}
	computeHash() {
		return childrenHash(this.children);
	}
};
var HashMapIterator = class {
	stack;
	project;
	entries = [];
	index = 0;
	constructor(root, project) {
		this.stack = [root];
		this.project = project;
	}
	next() {
		while (true) {
			if (this.index < this.entries.length) {
				const entry = this.entries[this.index++];
				return {
					done: false,
					value: this.project(entry[0], entry[1])
				};
			}
			if (this.stack.length === 0) return {
				done: true,
				value: void 0
			};
			const node = this.stack.pop();
			switch (node._tag) {
				case "LeafNode": {
					const leaf = node;
					return {
						done: false,
						value: this.project(leaf.key, leaf.value)
					};
				}
				case "CollisionNode":
					this.entries = node.entries;
					this.index = 0;
					break;
				case "IndexedNode":
				case "ArrayNode": {
					const children = node.children;
					for (let i = children.length - 1; i >= 0; i--) {
						const child = children[i];
						if (child) this.stack.push(child);
					}
				}
			}
		}
	}
	[Symbol.iterator]() {
		return this;
	}
};
const toEntry = (key, value) => [key, value];
/** @internal */
var HashMapImpl = class {
	[HashMapTypeId] = HashMapTypeId;
	_editable;
	_edit;
	_root;
	_size;
	constructor(editable, edit, root, size) {
		this._editable = editable;
		this._edit = edit;
		this._root = root;
		this._size = size;
	}
	get size() {
		return this._size;
	}
	[Symbol.iterator]() {
		return new HashMapIterator(this._root, toEntry);
	}
	[symbol$1](that) {
		if (isHashMap$1(that)) {
			const thatImpl = that;
			if (this.size !== thatImpl.size) return false;
			for (const [key, value] of this) {
				const otherValue = pipe(that, get(key));
				if (isNone(otherValue) || !equals(value, otherValue.value)) return false;
			}
			return true;
		}
		return false;
	}
	[symbol]() {
		return optimize(hashMapSeed ^ this._root.subtreeHash());
	}
	[NodeInspectSymbol]() {
		return toJson(this);
	}
	toString() {
		return `HashMap(${format(Array.from(this))})`;
	}
	toJSON() {
		return {
			_id: "HashMap",
			values: Array.from(this).map(([k, v]) => [toJson(k), toJson(v)])
		};
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/** @internal */
const emptyNode = /*#__PURE__*/ new EmptyNode();
/** @internal */
const isHashMap$1 = (u) => hasProperty(u, HashMapTypeId);
/** @internal */
const empty = () => new HashMapImpl(false, 0, emptyNode, 0);
/** @internal */
const fromIterable$1 = (entries) => {
	let root = emptyNode;
	let size = 0;
	const added = { value: false };
	for (const [key, value] of entries) {
		const hash$1 = hash(key) | 0;
		added.value = false;
		root = root.set(NaN, 0, hash$1, key, value, added);
		if (added.value) size++;
	}
	return new HashMapImpl(false, 0, root, size);
};
/** @internal */
const get = /*#__PURE__*/ dual(2, (self, key) => {
	return self._root.get(0, hash(key) | 0, key);
});
/** @internal */
const has$1 = /*#__PURE__*/ dual(2, (self, key) => {
	return self._root.has(0, hash(key) | 0, key);
});
const setHash = (self, key, hash, value) => {
	const impl = self;
	const added = { value: false };
	const edit = impl._editable ? impl._edit : NaN;
	const newRoot = impl._root.set(edit, 0, hash | 0, key, value, added);
	if (impl._editable) {
		impl._root = newRoot;
		if (added.value) impl._size++;
		return self;
	}
	if (impl._root === newRoot) return self;
	return new HashMapImpl(false, impl._edit, newRoot, impl._size + (added.value ? 1 : 0));
};
/** @internal */
const set$1 = /*#__PURE__*/ dual(3, (self, key, value) => {
	return setHash(self, key, hash(key), value);
});
/** @internal */
const entries$1 = (self) => self[Symbol.iterator]();
const removeHash = (self, key, hash) => {
	const impl = self;
	const removed = { value: false };
	const edit = impl._editable ? impl._edit : NaN;
	const newRoot = impl._root.remove(edit, 0, hash | 0, key, removed);
	if (!removed.value) return self;
	if (impl._editable) {
		impl._root = newRoot ?? emptyNode;
		impl._size--;
		return self;
	}
	if (newRoot === void 0) return empty();
	return new HashMapImpl(false, impl._edit, newRoot, impl._size - 1);
};
/** @internal */
const remove$1 = /*#__PURE__*/ dual(2, (self, key) => {
	return removeHash(self, key, hash(key));
});
/** @internal */
const map$1 = /*#__PURE__*/ dual(2, (self, f) => {
	let result = empty();
	for (const [key, value] of self) result = set$1(result, key, f(value, key));
	return result;
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/HashMap.js
/**
* Stores key/value entries in an immutable hash map.
*
* A `HashMap<Key, Value>` hashes keys and resolves matches with Effect's
* structural equality rules. Lookup, insertion, removal, and transformation
* operations return new maps, while temporary mutation helpers support efficient
* batch updates. This module also includes constructors, iteration, conversion,
* mapping, filtering, and reducing helpers.
*
* @stability stable
* @since 2.0.0
*/
/**
* Checks whether a value is a HashMap.
*
* **Example** (Checking HashMap values)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const map = HashMap.make(["a", 1], ["b", 2])
* const notMap = { a: 1 }
*
* HashMap.isHashMap(map) // => true
* HashMap.isHashMap(notMap) // => false
* HashMap.isHashMap(null) // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isHashMap = isHashMap$1;
/**
* Creates a new `HashMap` from an iterable collection of key/value pairs.
*
* **Example** (Creating a HashMap from an iterable)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const entries = [["a", 1], ["b", 2], ["c", 3]] as const
* HashMap.fromIterable(entries) // => HashMap.make(["a", 1], ["b", 2], ["c", 3])
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromIterable = fromIterable$1;
/**
* Checks whether the specified key has an entry in the `HashMap`.
*
* **Example** (Checking for keys)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const map = HashMap.make(["a", 1], ["b", 2])
*
* HashMap.has(map, "a") // => true
* HashMap.has(map, "c") // => false
*
* // Using pipe syntax
* HashMap.has("b")(map) // => true
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const has = has$1;
/**
* Sets the specified key to the specified value using the internal hashing
* function.
*
* **Example** (Setting a value)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const map1 = HashMap.make(["a", 1])
* HashMap.set(map1, "b", 2) // => HashMap.make(["a", 1], ["b", 2])
*
* // Original map is unchanged
* map1 // => HashMap.make(["a", 1])
* ```
*
* @stability stable
* @category transforming
* @since 2.0.0
*/
const set = set$1;
/**
* Returns an `IterableIterator` of the entries within the `HashMap`.
*
* **Example** (Iterating entries)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* // Create a configuration map
* const config = HashMap.make(
*   ["database.host", "localhost"],
*   ["database.port", "5432"],
*   ["cache.enabled", "true"]
* )
*
* // Sort the derived array for deterministic output
* const settings = Array.from(HashMap.entries(config))
*   .sort(([left], [right]) => left.localeCompare(right))
*   .map(([key, value]) => `Setting ${key} = ${value}`)
*
* settings // => ["Setting cache.enabled = true", "Setting database.host = localhost", "Setting database.port = 5432"]
*
* // Convert to array when you need all entries at once
* Array.from(HashMap.entries(config)).length // => 3
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const entries = entries$1;
/**
* Returns an `Array<[K, V]>` of the entries within the `HashMap`.
*
* **Example** (Converting entries to an array)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const gameScores = HashMap.make(
*   ["alice", 1250],
*   ["bob", 980],
*   ["charlie", 1100]
* )
*
* // Convert to entries for processing
* const scoreEntries = HashMap.toEntries(gameScores)
*
* // Sort by score (descending)
* const leaderboard = scoreEntries
*   .sort(([, a], [, b]) => b - a)
*   .map(([player, score], rank) => `${rank + 1}. ${player}: ${score}`)
*
* leaderboard // => ["1. alice: 1250", "2. charlie: 1100", "3. bob: 980"]
*
* // Convert back to HashMap if needed
* HashMap.fromIterable(scoreEntries) // => HashMap.make(["alice", 1250], ["charlie", 1100], ["bob", 980])
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const toEntries = (self) => Array.from(entries(self));
/**
* Removes the entry for the specified key in the `HashMap` using the internal
* hashing function.
*
* **Example** (Removing a key)
*
* ```ts import.meta.vitest
* import { HashMap } from "effect"
*
* const map1 = HashMap.make(["a", 1], ["b", 2], ["c", 3])
* const map2 = HashMap.remove(map1, "b")
*
* map2 // => HashMap.make(["a", 1], ["c", 3])
* ```
*
* @stability stable
* @category transforming
* @since 2.0.0
*/
const remove = remove$1;
/**
* Maps over the entries of the `HashMap` using the specified function.
*
* **Example** (Mapping values)
*
* ```ts import.meta.vitest
* import { HashMap, Option } from "effect"
*
* const map1 = HashMap.make(["a", 1], ["b", 2], ["c", 3])
* const map2 = HashMap.map(map1, (value, key) => `${key}:${value * 2}`)
*
* HashMap.get(map2, "a") // => Option.some("a:2")
* HashMap.get(map2, "b") // => Option.some("b:4")
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map = map$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/redacted.js
/** @internal */
const redactedRegistry = /*#__PURE__*/ new WeakMap();
/** @internal */
const value$1 = (self) => {
	if (redactedRegistry.has(self)) return redactedRegistry.get(self);
	else throw new Error("Unable to get redacted value" + (self.label ? ` with label: "${self.label}"` : ""));
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Redacted.js
/**
* Wraps sensitive values so normal output does not reveal them.
*
* A `Redacted<A>` shows a redacted placeholder in string, JSON, and inspection
* output, while still storing the original value for trusted code that needs to
* recover it. This helps reduce accidental leaks in logs and diagnostics. This
* module includes constructors, runtime checks, value recovery, wiping of stored
* values, and comparison helpers that avoid exposing the wrapped value at the
* call site.
*
* @stability stable
* @since 3.3.0
*/
const TypeId$5 = "~effect/Redacted";
/**
* Returns `true` if a value is a `Redacted` wrapper.
*
* **When to use**
*
* Use to validate unknown input and narrow it to `Redacted`.
*
* **Details**
*
* When this function returns `true`, TypeScript narrows the value to
* `Redacted<unknown>`.
*
* **Example** (Checking for redacted values)
*
* ```ts import.meta.vitest
* import { Redacted } from "effect"
*
* const secret = Redacted.make("my-secret")
* const plainString = "not-secret"
*
* Redacted.isRedacted(secret) // => true
* Redacted.isRedacted(plainString) // => false
* ```
*
* @stability stable
* @category guards
* @since 3.3.0
*/
const isRedacted = (u) => hasProperty(u, TypeId$5);
/**
* Creates a `Redacted` wrapper for a sensitive value.
*
* **When to use**
*
* Use to wrap a sensitive value so normal string, JSON, and inspection output
* is redacted.
*
* **Details**
*
* The wrapper redacts string, JSON, and inspection output to reduce accidental
* disclosure. The original value remains retrievable with `Redacted.value`
* until the wrapper is wiped or becomes unreachable.
*
* **Example** (Creating a redacted value)
*
* ```ts import.meta.vitest
* import { Redacted } from "effect"
*
* const API_KEY = Redacted.make("1234567890")
* String(API_KEY) // => "<redacted>"
* ```
*
* @stability stable
* @category constructors
* @since 3.3.0
*/
const make$3 = (value, options) => {
	const self = Object.create(Proto);
	if (options?.label) self.label = options.label;
	redactedRegistry.set(self, value);
	return self;
};
const Proto = {
	[TypeId$5]: { _A: (_) => _ },
	label: void 0,
	...PipeInspectableProto,
	toJSON() {
		return this.toString();
	},
	toString() {
		return `<redacted${isString(this.label) ? ":" + this.label : ""}>`;
	},
	[symbol]() {
		return hash(redactedRegistry.get(this));
	},
	[symbol$1](that) {
		return isRedacted(that) && equals(redactedRegistry.get(this), redactedRegistry.get(that));
	}
};
/**
* Retrieves the original value from a `Redacted` instance. Use this function
* with caution, as it exposes the sensitive data.
*
* **When to use**
*
* Use when you need the underlying sensitive value at a trusted boundary.
*
* **Example** (Retrieving a redacted value)
*
* ```ts import.meta.vitest
* import { Redacted } from "effect"
*
* const API_KEY = Redacted.make("1234567890")
*
* Redacted.value(API_KEY) // => "1234567890"
* ```
*
* @stability stable
* @category getters
* @since 3.3.0
*/
const value = value$1;
/**
* Generates an equivalence relation for `Redacted<A>` values based on an
* equivalence relation for the underlying values `A`. This function is useful
* for comparing `Redacted` instances without exposing their contents.
*
* **When to use**
*
* Use when you need to compare wrapped secrets through an approved equality
* rule without exposing the underlying values at each comparison site.
*
* **Example** (Comparing redacted values)
*
* ```ts import.meta.vitest
* import { Equivalence, Redacted } from "effect"
*
* const API_KEY1 = Redacted.make("1234567890")
* const API_KEY2 = Redacted.make("1-34567890")
* const API_KEY3 = Redacted.make("1234567890")
*
* const equivalence = Redacted.makeEquivalence(Equivalence.strictEqual<string>())
*
* equivalence(API_KEY1, API_KEY2) // => false
* equivalence(API_KEY1, API_KEY3) // => true
* ```
*
* @stability stable
* @category instances
* @since 4.0.0
*/
const makeEquivalence = (isEquivalent) => make$6((x, y) => isEquivalent(value(x), value(y)));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/annotations.js
/** @internal */
function resolve$1(ast) {
	return ast.checks ? ast.checks[ast.checks.length - 1].annotations : ast.annotations;
}
/** @internal */
function resolveAt(key) {
	return (ast) => resolve$1(ast)?.[key];
}
/** @internal */
const STRUCTURAL_ANNOTATION_KEY = "~structural";
/** @internal */
const SENTINELS_ANNOTATION_KEY = "~sentinels";
/** @internal */
const CONSTRUCTOR_ANNOTATION_KEY = "~constructor";
/** @internal */
const resolveDescription$1 = /*#__PURE__*/ resolveAt("description");
/** @internal */
const getExpected = /*#__PURE__*/ memoize((ast) => {
	const identifier = resolve$1(ast)?.identifier;
	if (typeof identifier === "string") return identifier;
	return ast.getExpected(getExpected);
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/parser.js
/** @internal */
const missing = /*#__PURE__*/ Symbol.for("effect/schema/parser/missing");
/** @internal */
const succeed = succeed$2;
/** @internal */
const missingExit = /*#__PURE__*/ succeed(missing);
/** @internal */
const sameExit = /*#__PURE__*/ Object.assign(/*#__PURE__*/ succeed(missing), { [missing]: true });
/** @internal */
const isSameExit = (result) => result[missing] === true;
/** @internal */
const toOption = (value) => value === missing ? none() : some(value);
/** @internal */
const fromOptionExit = (option) => option._tag === "None" ? missingExit : succeed(option.value);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/SchemaIssue.js
/**
* Describes problems found while decoding, encoding, or checking data with
* schemas.
*
* An `Issue` records what failed and, for nested data, where the failure
* happened. The Schema system uses these values for missing keys, unexpected
* keys, invalid types, invalid values, failed filters, failed transformations,
* and alternatives that did not match. This module also formats issues.
*
* @stability stable
* @since 4.0.0
*/
const TypeId$4 = "~effect/SchemaIssue/Issue";
/**
* Returns `true` if the given value is an {@link Issue}.
*
* **When to use**
*
* Use when you need to narrow an `unknown` value to `Issue` in error-handling
* code, such as distinguishing an `Issue` from other error types in a catch-all
* handler.
*
* **Details**
*
* - Checks for the internal `TypeId` brand on the value.
*
* **Example** (Type-guarding an unknown error)
*
* ```ts import.meta.vitest
* import { SchemaIssue } from "effect"
*
* const issue = new SchemaIssue.MissingKey(undefined)
* SchemaIssue.isIssue(issue) // => true
* SchemaIssue.isIssue("not an issue") // => false
* ```
*
* @see {@link Issue}
*
* @stability stable
* @category guards
* @since 4.0.0
*/
function isIssue(u) {
	return hasProperty(u, TypeId$4) && u[TypeId$4] === TypeId$4;
}
/**
* Returns `true` when an issue contains an input reported by the schema parser.
*
* **When to use**
*
* Use when reading `Issue.input`, especially when `undefined` is a valid input
* value.
*
* **Details**
*
* Reported input is stored as an own property. This guard checks for that
* property and narrows `input` from optional to required.
*
* **Example** (Reading a reported input)
*
* ```ts import.meta.vitest
* import { Result, Schema, SchemaIssue } from "effect"
*
* const result = Schema.decodeUnknownResult(Schema.String)(1, { reportInput: true })
* if (Result.isFailure(result) && SchemaIssue.hasInput(result.failure.issue)) {
*   result.failure.issue.input // => 1
* }
* ```
*
* @see {@link Issue} for the complete issue model
*
* @stability stable
* @category guards
* @since 4.0.0
*/
function hasInput(issue) {
	return Object.hasOwn(issue, "input");
}
var IssueNodeImpl = class {
	[TypeId$4] = TypeId$4;
	constructor(input, options) {
		if (options?.reportInput === true && input !== missing) this.input = input;
	}
};
/**
* Constructs a schema issue for a failed refinement check.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Filter$1 = class extends IssueNodeImpl {
	_tag = "Filter";
	/**
	* The filter that failed.
	*/
	filter;
	/**
	* The issue that occurred.
	*/
	issue;
	constructor(
	/**
	* The filter that failed.
	*/
	filter, 
	/**
	* The issue that occurred.
	*/
	issue, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.filter = filter;
		this.issue = issue;
	}
};
/**
* Constructs a schema issue for a failed transformation.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Encoding = class extends IssueNodeImpl {
	_tag = "Encoding";
	/**
	* The schema that caused the issue.
	*/
	ast;
	/**
	* The issue that occurred.
	*/
	issue;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The issue that occurred.
	*/
	issue, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
		this.issue = issue;
	}
};
/**
* Constructs a schema issue that points to a nested location.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Pointer = class extends IssueNodeImpl {
	_tag = "Pointer";
	/**
	* The path to the location in the input that caused the issue.
	*/
	path;
	/**
	* The issue that occurred.
	*/
	issue;
	constructor(
	/**
	* The path to the location in the input that caused the issue.
	*/
	path, 
	/**
	* The issue that occurred.
	*/
	issue) {
		super();
		this.path = path;
		this.issue = issue;
	}
};
/**
* Constructs a schema issue for a missing key or tuple index.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const MissingKey = class extends IssueNodeImpl {
	_tag = "MissingKey";
	/**
	* The metadata for the issue.
	*/
	annotations;
	constructor(
	/**
	* The metadata for the issue.
	*/
	annotations) {
		super();
		this.annotations = annotations;
	}
};
/**
* Constructs a schema issue for an unexpected key or tuple index.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const UnexpectedKey = class extends IssueNodeImpl {
	_tag = "UnexpectedKey";
	/**
	* The schema that caused the issue.
	*/
	ast;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
	}
};
/**
* Constructs a schema issue that groups multiple child issues.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Composite = class extends IssueNodeImpl {
	_tag = "Composite";
	/**
	* The schema that caused the issue.
	*/
	ast;
	/**
	* The issues that occurred.
	*/
	issues;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The issues that occurred.
	*/
	issues, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
		this.issues = issues;
	}
};
/**
* Constructs a schema issue for an input with an invalid runtime type.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const InvalidType = class extends IssueNodeImpl {
	_tag = "InvalidType";
	/**
	* The schema that caused the issue.
	*/
	ast;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
	}
};
/**
* Constructs a schema issue for a value that violates a constraint.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const InvalidValue = class extends IssueNodeImpl {
	_tag = "InvalidValue";
	/**
	* The metadata for the issue.
	*/
	annotations;
	constructor(
	/**
	* The metadata for the issue.
	*/
	annotations, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.annotations = annotations;
	}
};
/** @internal */
function makeCompositeAtKey(compositeAst, pointerKey, pointerIssue, compositeInput, parseOptions) {
	return new Composite(compositeAst, [new Pointer([pointerKey], pointerIssue)], compositeInput, parseOptions);
}
/**
* Constructs a schema issue for a forbidden parsing operation.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Forbidden = class extends IssueNodeImpl {
	_tag = "Forbidden";
	/**
	* The metadata for the issue.
	*/
	annotations;
	constructor(
	/**
	* The metadata for the issue.
	*/
	annotations, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.annotations = annotations;
	}
};
/**
* Constructs a schema issue for a value that matches no union member.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const AnyOf = class extends IssueNodeImpl {
	_tag = "AnyOf";
	/**
	* The schema that caused the issue.
	*/
	ast;
	/**
	* The issues that occurred.
	*/
	issues;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The issues that occurred.
	*/
	issues, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
		this.issues = issues;
	}
};
/**
* Constructs a schema issue for a value that matches multiple union members.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const OneOf = class extends IssueNodeImpl {
	_tag = "OneOf";
	/**
	* The schema that caused the issue.
	*/
	ast;
	/**
	* The schemas that were successful.
	*/
	successes;
	constructor(
	/**
	* The schema that caused the issue.
	*/
	ast, 
	/**
	* The schemas that were successful.
	*/
	successes, 
	/**
	* The present input associated with the issue. It is retained only when
	* `options.reportInput` is `true`.
	*/
	input, 
	/**
	* The effective parse options controlling input retention.
	*/
	options) {
		super(input, options);
		this.ast = ast;
		this.successes = successes;
	}
};
function makeFilterIssue(entry, input, options) {
	if (isIssue(entry)) return entry;
	if (typeof entry === "string") return new InvalidValue({ message: entry }, input, options);
	const inner = typeof entry.issue === "string" ? new InvalidValue({ message: entry.issue }, input, options) : entry.issue;
	return new Pointer(entry.path, inner);
}
/** @internal */
function fromBoolean(out, input, options) {
	return out ? void 0 : new InvalidValue(void 0, input, options);
}
/** @internal */
function makeSingle(out, input, options) {
	if (out === void 0) return;
	if (typeof out === "boolean") return fromBoolean(out, input, options);
	return makeFilterIssue(out, input, options);
}
/** @internal */
function normalizeFilterOutput(ast, out, input, options) {
	if (Array.isArray(out)) {
		if (!isReadonlyArrayNonEmpty(out)) return;
		return out.length === 1 ? makeFilterIssue(out[0], input, options) : new Composite(ast, map$3(out, (entry) => makeFilterIssue(entry, input, options)), input, options);
	}
	return makeSingle(out, input, options);
}
/**
* Returns the built-in {@link LeafHook} used by default formatters.
*
* **When to use**
*
* Use as the default leaf renderer when customizing only the {@link CheckHook}.
*
* **Details**
*
* - Checks for a `message` annotation first; returns it if present.
* - For `InvalidValue`, an `expected` annotation uses the standard expected
*   value message and includes reported input when available.
* - Otherwise generates a default message per `_tag`. When the issue reports
*   input, the message includes its formatted value where applicable:
*   - `InvalidType` → `"Expected <type>"` or `"Expected <type>, got <input>"`
*   - `InvalidValue` → `"Expected a valid value"` or `"Invalid data <input>"`
*   - `MissingKey` → `"Missing key"`
*   - `UnexpectedKey` → `"Expected no excess property"` or
*     `"Unexpected key with value <input>"`
*   - `Forbidden` → `"Forbidden operation"`
*   - `OneOf` → `"Expected exactly one member to match"` or
*     `"Expected exactly one member to match the input <input>"`
*
* **Example** (Formatting Standard Schema issues with defaultLeafHook)
*
* ```ts import.meta.vitest
* import { SchemaIssue } from "effect"
*
* const formatter = SchemaIssue.makeFormatterStandardSchemaV1({
*   leafHook: SchemaIssue.defaultLeafHook
* })
* formatter(new SchemaIssue.MissingKey(undefined)) // => { issues: [{ path: [], message: "Missing key" }] }
* ```
*
* @see {@link LeafHook}
* @see {@link makeFormatterStandardSchemaV1}
*
* @stability stable
* @category formatting
* @since 4.0.0
*/
const defaultLeafHook = (issue) => {
	const message = findMessage(issue);
	if (message !== void 0) return message;
	switch (issue._tag) {
		case "InvalidType": return getExpectedMessage(getExpected(issue.ast), issue);
		case "InvalidValue": {
			const expected = findExpected(issue);
			if (expected !== void 0) return getExpectedMessage(expected, issue);
			const input = formatInput(issue);
			return input === void 0 ? "Expected a valid value" : `Invalid data ${input}`;
		}
		case "MissingKey": return "Missing key";
		case "UnexpectedKey": {
			const input = formatInput(issue);
			return input === void 0 ? "Expected no excess property" : `Unexpected key with value ${input}`;
		}
		case "Forbidden": return "Forbidden operation";
		case "OneOf": {
			const input = formatInput(issue);
			return input === void 0 ? "Expected exactly one member to match" : `Expected exactly one member to match the input ${input}`;
		}
	}
};
/**
* Returns the built-in {@link CheckHook} used by default formatters.
*
* **When to use**
*
* Use as the default filter renderer when customizing only the {@link LeafHook}.
*
* **Details**
*
* - Looks for a `message` annotation on the filter first, then on the inner
*   issue.
* - Returns `undefined` when no annotation is found, causing the formatter to
*   fall back to `"Expected <filter>"` or, when the filter reports input,
*   `"Expected <filter>, got <input>"`.
*
* @see {@link CheckHook}
* @see {@link makeFormatterStandardSchemaV1}
*
* @stability stable
* @category formatting
* @since 4.0.0
*/
const defaultCheckHook = (issue) => findMessage(issue) ?? findMessage(issue.issue);
/**
* Creates a {@link Formatter} that produces a `StandardSchemaV1.FailureResult`.
*
* **When to use**
*
* Use when you need schema parse errors in
* [Standard Schema V1](https://github.com/standard-schema/standard-schema)
* format, optionally customizing leaf or check issue rendering.
*
* **Details**
*
* - Returns a `Formatter<StandardSchemaV1.FailureResult>`.
* - Each leaf issue is flattened into `{ message, path }` entries.
* - `Pointer` paths are accumulated to produce full property paths.
* - Falls back to {@link defaultLeafHook} / {@link defaultCheckHook} when no
*   hooks are provided.
* - Default messages include reported input when the issue that produces the
*   message has an `input` field. The returned Standard Schema issues do not
*   receive an `input` field.
*
* **Gotchas**
*
* Reported input can appear inside the Standard Schema `message` string even
* though it is not exposed as a separate property. Custom hooks control their
* complete message and are not modified.
*
* **Example** (Creating a Standard Schema V1 formatter)
*
* ```ts import.meta.vitest
* import { SchemaIssue } from "effect"
*
* const formatter = SchemaIssue.makeFormatterStandardSchemaV1()
* formatter(new SchemaIssue.MissingKey(undefined)).issues[0].message // => "Missing key"
* ```
*
* @see {@link makeFormatterDefault} — produces a plain string instead
* @see {@link LeafHook}
* @see {@link CheckHook}
*
* @stability stable
* @category formatting
* @since 4.0.0
*/
function makeFormatterStandardSchemaV1(options) {
	return (issue) => ({ issues: toDefaultIssues(issue, [], options?.leafHook ?? defaultLeafHook, options?.checkHook ?? defaultCheckHook) });
}
function formatInput(issue) {
	return hasInput(issue) ? format(issue.input) : void 0;
}
function findExpected(issue) {
	const expected = issue.annotations?.expected;
	return typeof expected === "string" ? expected : void 0;
}
function getExpectedMessage(expected, issue) {
	const input = formatInput(issue);
	return input === void 0 ? `Expected ${expected}` : `Expected ${expected}, got ${input}`;
}
function getFilterMessage(issue, checkHook) {
	const message = checkHook(issue);
	if (message !== void 0 || issue.issue._tag !== "InvalidValue") return message;
	const expected = findExpected(issue.issue);
	return expected === void 0 ? getExpectedMessage(formatCheck(issue.filter), issue) : getExpectedMessage(expected, issue.issue);
}
function toDefaultIssues(issue, path, leafHook, checkHook, messageOverride) {
	switch (issue._tag) {
		case "Filter": return toDefaultIssues(issue.issue, path, leafHook, checkHook, messageOverride ?? getFilterMessage(issue, checkHook));
		case "Encoding": return toDefaultIssues(issue.issue, path, leafHook, checkHook, messageOverride);
		case "Pointer": return toDefaultIssues(issue.issue, [...path, ...issue.path], leafHook, checkHook, messageOverride);
		case "Composite":
		case "AnyOf":
			if (issue._tag === "Composite" || issue.issues.length > 0) return issue.issues.flatMap((issue) => toDefaultIssues(issue, path, leafHook, checkHook, messageOverride));
			return [{
				path,
				message: messageOverride ?? findMessage(issue) ?? getExpectedMessage(getExpected(issue.ast), issue)
			}];
		default: return [{
			path,
			message: messageOverride ?? leafHook(issue)
		}];
	}
}
function formatCheck(check) {
	const expected = check.annotations?.expected;
	if (typeof expected === "string") return expected;
	switch (check._tag) {
		case "Filter": return "<filter>";
		case "FilterGroup": return check.checks.map((check) => formatCheck(check)).join(" & ");
	}
}
/**
* Creates a {@link Formatter} that converts an {@link Issue} into a
* human-readable multi-line string.
*
* **When to use**
*
* Use when you need to format a `SchemaIssue.Issue` as error messages for
* logging, CLI output, or developer-facing diagnostics.
*
* **Details**
*
* - Flattens the issue tree into `{ message, path }` entries using
*   {@link defaultLeafHook} and {@link defaultCheckHook}.
* - Includes reported input in default messages when the node producing the
*   message has an `input` field.
* - Each entry is rendered as `"<message>"` or `"<message>\n  at <path>"`.
* - Multiple entries are joined with newlines.
*
* **Gotchas**
*
* Formatting an issue can disclose input retained with `reportInput: true`.
* Wrapper inputs are not inherited by child messages, and custom messages are
* returned unchanged.
*
* **Example** (Formatting an issue as a string)
*
* ```ts import.meta.vitest
* import { SchemaIssue } from "effect"
*
* const formatter = SchemaIssue.makeFormatterDefault()
* formatter(new SchemaIssue.MissingKey(undefined)) // => "Missing key"
* ```
*
* @see {@link makeFormatterStandardSchemaV1} — produces Standard Schema V1 format instead
* @see {@link Formatter}
*
* @stability stable
* @category formatting
* @since 4.0.0
*/
function makeFormatterDefault() {
	return (issue) => formatIssue(issue, "");
}
/** @internal */
const defaultFormatter = /*#__PURE__*/ makeFormatterDefault();
function formatIssue(issue, path, messageOverride) {
	let message;
	switch (issue._tag) {
		case "Filter": return formatIssue(issue.issue, path, messageOverride ?? getFilterMessage(issue, defaultCheckHook));
		case "Encoding": return formatIssue(issue.issue, path, messageOverride);
		case "Pointer": return formatIssue(issue.issue, path + formatPath(issue.path), messageOverride);
		case "Composite":
		case "AnyOf":
			if (issue._tag === "Composite" || issue.issues.length > 0) return issue.issues.map((issue) => formatIssue(issue, path, messageOverride)).join("\n");
			message = messageOverride ?? findMessage(issue) ?? getExpectedMessage(getExpected(issue.ast), issue);
			break;
		default: message = messageOverride ?? defaultLeafHook(issue);
	}
	return path ? `${message}\n  at ${path}` : message;
}
function findMessage(issue) {
	if (issue._tag === "Pointer" || issue._tag === "Composite") return;
	if (issue._tag === "Encoding") return findMessage(issue.issue);
	const message = (issue._tag === "Filter" ? issue.filter.annotations : "annotations" in issue ? issue.annotations : issue.ast.annotations)?.[issue._tag === "MissingKey" ? "messageMissingKey" : issue._tag === "UnexpectedKey" ? "messageUnexpectedKey" : "message"];
	if (typeof message === "string") return message;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/cause.js
/** @internal */
function getSchemaIssue(cause) {
	let issue;
	for (const reason of cause.reasons) {
		if (!isFailReason(reason) || !isIssue(reason.error)) return;
		issue ??= reason.error;
	}
	return issue;
}
/** @internal */
function getSchemaIssueOrThrow(cause, message) {
	const issue = getSchemaIssue(cause);
	if (issue === void 0) throw new Error(message, { cause });
	return issue;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/templateLiteral.js
function numberStep() {
	let exponentDigits;
	let signedExponentDigits;
	let exponent;
	let fraction;
	let unsigned;
	let finish;
	return (char, suffix) => {
		let match;
		if (char >= "0" && char <= "9") {
			exponentDigits = signedExponentDigits = exponentDigits || finish;
			fraction = fraction || exponent || finish;
			match = unsigned = unsigned || exponent || finish;
			exponent = void 0;
		} else {
			const sign = char === "+" || char === "-";
			const decimal = char === "." ? fraction : void 0;
			match = sign ? unsigned : decimal;
			unsigned = decimal;
			exponent = char === "e" || char === "E" ? signedExponentDigits : void 0;
			signedExponentDigits = sign ? exponentDigits : void 0;
			exponentDigits = fraction = void 0;
		}
		finish = suffix;
		return match;
	};
}
/** Builds fresh state for one right-to-left scan. @internal */
function makeSteps(ast) {
	const steps = [];
	for (let i = ast.encodedParts.length - 1; i >= 0; i--) {
		steps.push((_, next, pos) => next && {
			end: pos,
			next
		});
		const literal = ast.literals[i];
		if (literal !== void 0) {
			const pending = new Array(literal.length);
			steps.push((_, suffix, pos, input) => {
				pending.push(suffix);
				const match = pending.shift();
				return input.startsWith(literal, pos) ? match : void 0;
			});
		} else if (ast.encodedParts[i]._tag === "Number") steps.push(numberStep());
		else {
			let longest;
			steps.push((_, suffix) => longest ??= suffix);
		}
	}
	return steps;
}
/** @internal */
function segment(steps, input) {
	const end = input.length;
	const out = [];
	let start = 0;
	let match;
	for (let pos = end; pos >= start; pos--) {
		match = pos === end ? { end } : void 0;
		const char = input.charAt(pos);
		for (const step of steps) match = step(char, match, pos, input);
	}
	if (!match) return void 0;
	while (match.next) {
		out.push(input.slice(start, match.end));
		start = match.end;
		match = match.next;
	}
	return out;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/SchemaGetter.js
const runGetter = (self, input, options) => {
	switch (self._tag) {
		case "Passthrough": return succeed$3(input);
		case "Transform": return succeed$3(map$4(input, self.transform));
		case "TransformOptional": return succeed$3(self.transform(input));
		case "TransformEffect": return isNone(input) ? succeedNone : mapEager(self.transform(input.value, options), some);
		case "TransformOptionalEffect": return self.transform(input, options);
	}
};
const makeGetter = (fields) => Object.assign(Object.create(Prototype), fields);
const composeOptionalEffect = (first, second) => transformOptionalEffect((input, options) => flatMapEager(runGetter(first, input, options), (output) => runGetter(second, output, options)));
/**
* Composes two getters by passing the output of the first to the second.
*
* **When to use**
*
* Use when a schema conversion requires multiple transformation steps.
*
* **Details**
*
* Composition forwards `Option.none()` to getters that handle optional values
* and skips getters that operate only on present values. Composing with
* {@link passthrough} returns the other getter unchanged. The function supports
* both `compose(first, second)` and `first.pipe(compose(second))`.
*
* **Example** (Parsing and normalizing a number)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const getter = SchemaGetter.compose(
*   SchemaGetter.transform<number, string>(Number),
*   SchemaGetter.transform((n) => Math.max(0, n))
* )
*
* Effect.runSync(SchemaGetter.run(getter, Option.some("-1"), {})) // => Option.some(0)
* ```
*
* @stability stable
* @category combining
* @since 4.0.0
*/
const compose = /*#__PURE__*/ dual(2, (self, other) => {
	if (self._tag === "Passthrough") return other;
	if (other._tag === "Passthrough") return self;
	switch (self._tag) {
		case "Transform": switch (other._tag) {
			case "Transform": return transform$1((input) => other.transform(self.transform(input)));
			case "TransformOptional": return transformOptional((input) => other.transform(map$4(input, self.transform)));
			case "TransformEffect": return transformEffect$1((input, options) => other.transform(self.transform(input), options));
			case "TransformOptionalEffect": return composeOptionalEffect(self, other);
		}
		case "TransformOptional": switch (other._tag) {
			case "Transform": return transformOptional((input) => map$4(self.transform(input), other.transform));
			case "TransformOptional": return transformOptional((input) => other.transform(self.transform(input)));
			case "TransformEffect":
			case "TransformOptionalEffect": return composeOptionalEffect(self, other);
		}
		case "TransformEffect": switch (other._tag) {
			case "Transform": return transformEffect$1((input, options) => mapEager(self.transform(input, options), other.transform));
			case "TransformOptional":
			case "TransformOptionalEffect": return composeOptionalEffect(self, other);
			case "TransformEffect": return transformEffect$1((input, options) => flatMapEager(self.transform(input, options), (output) => other.transform(output, options)));
		}
		case "TransformOptionalEffect": return composeOptionalEffect(self, other);
	}
});
/**
* Creates a getter that always fails with the given issue.
*
* **When to use**
*
* Use when you need a schema getter that unconditionally rejects input.
* - Building custom validation getters that produce specific error types.
*
* **Details**
*
* - Always fails with the `Issue` returned by `f`.
* - The failure function receives the original `Option<E>` input and the
*   effective `ParseOptions` for error context.
*
* **Example** (Defining an always-failing getter)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter, SchemaIssue } from "effect"
*
* const rejectAll = SchemaGetter.fail<string, string>(
*   () => new SchemaIssue.InvalidValue({ message: "not allowed" })
* )
* const issue = await Effect.runPromise(
*   Effect.flip(SchemaGetter.run(rejectAll, Option.some("x"), {}))
* )
* issue._tag // => "InvalidValue"
* ```
*
* @see {@link forbidden} for a convenience helper for `Forbidden` issues
* @see {@link checkEffect} to fail conditionally based on input value
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function fail(f) {
	return transformOptionalEffect((oe, options) => fail$2(f(oe, options)));
}
/**
* Creates a getter that always fails with a `Forbidden` issue.
*
* **When to use**
*
* Use when you need a schema getter to disallow a field or direction
* (encode/decode) entirely.
* - You want a clear "forbidden" error message in schema validation output.
*
* **Details**
*
* - Always fails with `SchemaIssue.Forbidden`.
* - The message function receives the `Option<E>` input for context.
*
* **Example** (Forbidding a decode direction)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const noEncode = SchemaGetter.forbidden<string, number>(
*   () => "encoding is not supported"
* )
* const issue = await Effect.runPromise(
*   Effect.flip(SchemaGetter.run(noEncode, Option.some(1), {}))
* )
* issue._tag // => "Forbidden"
* ```
*
* @see {@link fail} to fail with a custom issue type
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function forbidden(message) {
	return fail((oe, options) => {
		const annotations = { message: message(oe) };
		return isSome(oe) ? new Forbidden(annotations, oe.value, options) : new Forbidden(annotations);
	});
}
/**
* Getter that always fails with a `Forbidden` issue indicating that encoding is unsupported.
*
* **When to use**
*
* Use as the encode side of a decode-only Schema transformation.
*
* **Details**
*
* Its `Getter<never, unknown>` type is assignable to every encoding getter because it accepts any input and never
* produces an output value.
*
* **Example** (Rejecting encoding)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const issue = await Effect.runPromise(
*   Effect.flip(SchemaGetter.run(SchemaGetter.forbiddenEncoding, Option.some("value"), {}))
* )
* issue._tag // => "Forbidden"
* ```
*
* @see {@link forbidden} for a forbidden getter with a custom message
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const forbiddenEncoding = /*#__PURE__*/ forbidden(() => "Encoding is not supported");
const passthrough_$1 = /*#__PURE__*/ makeGetter({ _tag: "Passthrough" });
function passthrough$2() {
	return passthrough_$1;
}
/**
* Creates a getter that applies a pure function to present values.
*
* **When to use**
*
* Use when you need a schema getter for a pure, infallible transformation
* between types.
* - Building encode/decode pairs for `Schema.decodeTo`.
*
* **Details**
*
* - This is the most commonly used constructor.
* - Transforms `Some(e)` to `Some(f(e))` and leaves `None` unchanged.
* - Skips `None` inputs — only called when a value is present.
* - Never fails.
*
* **Example** (Transforming strings to numbers)
*
* ```ts import.meta.vitest
* import { Schema, SchemaGetter } from "effect"
*
* const NumberFromString = Schema.String.pipe(
*   Schema.decodeTo(Schema.Number, {
*     decode: SchemaGetter.transform((s) => Number(s)),
*     encode: SchemaGetter.transform((n) => String(n))
*   })
* )
* Schema.decodeSync(NumberFromString)("42") // => 42
* ```
*
* @see {@link transformEffect} when the transformation returns an `Effect`
* @see {@link transformOptional} when you need to handle `None` inputs
* @see {@link passthrough} when no transformation is needed
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function transform$1(f) {
	return makeGetter({
		_tag: "Transform",
		transform: f
	});
}
/**
* Creates a getter that applies an effectful transformation to present values.
*
* **When to use**
*
* Use when you need a schema getter for a transformation that may fail, require
* Effect services, or run asynchronously.
*
* **Details**
*
* - Skips `None` inputs — only called when a value is present.
* - On success, wraps the result in `Some`.
* - On failure, propagates the `Issue`.
*
* **Example** (Parsing with failure)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter, SchemaIssue } from "effect"
*
* const safeParseInt = SchemaGetter.transformEffect<number, string>(
*   (s, options) => {
*     const n = parseInt(s, 10)
*     return isNaN(n)
*       ? Effect.fail(new SchemaIssue.InvalidValue({ message: "not an integer" }, s, options))
*       : Effect.succeed(n)
*   }
* )
* await Effect.runPromise(SchemaGetter.run(safeParseInt, Option.some("42"), {})) // => Option.some(42)
* ```
*
* @see {@link transform} when transformation cannot fail
* @see {@link transformOptionalEffect} when you need full `Option` control over the output
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function transformEffect$1(f) {
	return makeGetter({
		_tag: "TransformEffect",
		transform: f
	});
}
/**
* Creates a getter that transforms the full `Option` — both present and absent values.
*
* **When to use**
*
* Use when you need a schema getter to handle both `Some` and `None` cases.
*
* **Details**
*
* The getter is pure and never fails. It receives the full `Option<E>` and
* must return `Option<T>`, so it can turn a present value into absent or an
* absent value into present.
*
* **Example** (Filtering out empty strings)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const skipEmpty = SchemaGetter.transformOptional<string, string>((o) =>
*   Option.filter(o, (s) => s.length > 0)
* )
* Effect.runSync(SchemaGetter.run(skipEmpty, Option.some(""), {})) // => Option.none()
* ```
*
* @see {@link transform} when you only need to transform present values
* @see {@link omit} when you always want `None`
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function transformOptional(f) {
	return makeGetter({
		_tag: "TransformOptional",
		transform: f
	});
}
/**
* Creates a getter that effectfully transforms the full `Option`.
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function transformOptionalEffect(f) {
	return makeGetter({
		_tag: "TransformOptionalEffect",
		transform: f
	});
}
/**
* Creates a getter that always returns `None`, effectively omitting the value from output.
*
* **When to use**
*
* Use when you need a schema getter to exclude a field during decoding or
* encoding.
*
* **Details**
*
* - Always returns `Option.None` regardless of input.
* - Never fails.
*
* **Example** (Omitting a field during encoding)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const omitField = SchemaGetter.omit<string>()
* Effect.runSync(SchemaGetter.run(omitField, Option.some("hidden"), {})) // => Option.none()
* ```
*
* @see {@link transformOptional} when you want conditional omission
* @see {@link forbidden} when you want to fail instead of silently omit
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
function omit$1() {
	return transformOptional(() => none());
}
/**
* Coerces any value to a `string` using the global `String()` constructor.
*
* **When to use**
*
* Use when you need a schema getter to coerce a present encoded value to a
* string with `String()`.
*
* **Details**
*
* The getter is pure, never fails, and delegates to `globalThis.String`.
*
* **Example** (Coercing to a string)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const toString = SchemaGetter.String<number>()
* Effect.runSync(SchemaGetter.run(toString, Option.some(42), {})) // => Option.some("42")
* ```
*
* @see {@link transform} for custom string conversions
*
* @stability stable
* @category converting
* @since 4.0.0
*/
function String$3() {
	return transform$1(globalThis.String);
}
/**
* Coerces any value to a `number` using the global `Number()` constructor.
*
* **When to use**
*
* Use when you need a schema getter to coerce a present encoded value to a
* number with `Number()`.
*
* **Details**
*
* The getter is pure, never fails, and delegates to `globalThis.Number`. It may
* produce `NaN` for non-numeric inputs.
*
* **Example** (Coercing to a number)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const toNumber = SchemaGetter.Number<string>()
* Effect.runSync(SchemaGetter.run(toNumber, Option.some("42"), {})) // => Option.some(42)
* ```
*
* @see {@link transformEffect} for effectful or validated number parsing
*
* @stability stable
* @category converting
* @since 4.0.0
*/
function Number$3() {
	return transform$1(globalThis.Number);
}
/**
* Coerces a value to `bigint` using the global `BigInt()` constructor.
*
* **When to use**
*
* Use when you need a schema getter to convert a present string, number, or
* boolean value to `bigint`.
*
* **Details**
*
* - Delegates to `globalThis.BigInt`.
* - Fails with `SchemaIssue.InvalidValue` if the input cannot be converted
*   (e.g. a non-numeric string or a non-integer number).
*
* **Example** (Coercing to a bigint)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const toBigInt = SchemaGetter.BigInt<string>()
* Effect.runSync(SchemaGetter.run(toBigInt, Option.some("42"), {})) // => Option.some(42n)
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
function BigInt$3() {
	return transformEffect$1((input, options) => {
		try {
			return succeed$3(globalThis.BigInt(input));
		} catch {
			return fail$2(new InvalidValue({ expected: "a value that can be converted to a bigint" }, input, options));
		}
	});
}
function parseJson(options) {
	return transformEffect$1((input, parseOptions) => try_({
		try: () => JSON.parse(input, options?.reviver),
		catch: () => new InvalidValue({ expected: "a valid JSON string" }, input, parseOptions)
	}));
}
/**
* Stringifies a present value using `JSON.stringify`.
*
* **When to use**
*
* Use when you need a schema getter to serialize a present decoded value to
* JSON text during encoding.
*
* **Details**
*
* - Skips `None` inputs.
* - If `JSON.stringify` throws or returns `undefined`, fails with
*   `SchemaIssue.InvalidValue`.
* - Supports optional `replacer` and `space` options, matching
*   `JSON.stringify`.
*
* **Example** (Stringifying JSON)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const stringify = SchemaGetter.stringifyJson()
* const result = await Effect.runPromise(SchemaGetter.run(stringify, Option.some({ a: 1 }), {}))
* result // => Option.some("{\"a\":1}")
* ```
*
* @see {@link parseJson} for the inverse operation
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function stringifyJson(options) {
	return transformEffect$1((input, parseOptions) => try_({
		try: () => {
			const output = JSON.stringify(input, options?.replacer, options?.space);
			if (output === void 0) throw new TypeError("Value cannot be represented as JSON");
			return output;
		},
		catch: () => new InvalidValue({ expected: "a JSON-serializable value" }, input, parseOptions)
	}));
}
/**
* Parses a string into a record of key-value pairs.
*
* **When to use**
*
* Use when you need a schema getter to parse a present encoded string that
* contains delimited key-value pairs (e.g. `"a=1,b=2"`).
*
* **Details**
*
* The getter is pure and never fails. It splits the string by `separator`
* (default `,`) and then each pair at the first `keyValueSeparator` (default `=`),
* preserving the rest of the value. An empty `keyValueSeparator` uses the first
* two characters as the key and value. Pairs without a `keyValueSeparator` or
* with an empty key are skipped. Pairs with an empty value are skipped unless
* `keepEmptyValues` is `true`, in which case the value is `""`. When `trim` is
* `true`, keys and values are trimmed before these checks.
*
* **Example** (Parsing a key-value string)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const parse = SchemaGetter.splitKeyValue<string>()
* const result = Effect.runSync(SchemaGetter.run(parse, Option.some("a=1,b=2"), {}))
* result // => Option.some({ a: "1", b: "2" })
* ```
*
* @see {@link joinKeyValue} for the inverse operation
* @see {@link split} to split into an array of strings
*
* @stability stable
* @category splitting
* @since 4.0.0
*/
function splitKeyValue$1(options) {
	const separator = options?.separator ?? ",";
	const keyValueSeparator = options?.keyValueSeparator ?? "=";
	const trim = options?.trim ?? false;
	const keepEmptyValues = options?.keepEmptyValues ?? false;
	return transform$1((input) => input.split(separator).reduce((acc, pair) => {
		let key;
		let value;
		if (keyValueSeparator === "") {
			key = pair.slice(0, 1);
			value = pair.slice(1, 2);
		} else {
			const index = pair.indexOf(keyValueSeparator);
			if (index === -1) return acc;
			key = pair.slice(0, index);
			value = pair.slice(index + keyValueSeparator.length);
		}
		if (trim) {
			key = key.trim();
			value = value.trim();
		}
		if (key === "" || value === "" && !keepEmptyValues) return acc;
		assignProperty(acc, key, value);
		return acc;
	}, {}));
}
/**
* Joins a record of key-value pairs into a delimited string.
*
* **When to use**
*
* Use when you need a schema getter to serialize a present decoded record as a
* delimited key-value string.
*
* **Details**
*
* The getter is pure and never fails. It joins entries with `separator`
* (default `,`) and joins each key and value with `keyValueSeparator` (default
* `=`).
*
* **Example** (Joining key-value records)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const join = SchemaGetter.joinKeyValue()
* const result = Effect.runSync(SchemaGetter.run(join, Option.some({ a: "1", b: "2" }), {}))
* result // => Option.some("a=1,b=2")
* ```
*
* @see {@link splitKeyValue} for the inverse operation
*
* @stability stable
* @category combining
* @since 4.0.0
*/
function joinKeyValue(options) {
	const separator = options?.separator ?? ",";
	const keyValueSeparator = options?.keyValueSeparator ?? "=";
	return transform$1((input) => Object.entries(input).map(([key, value]) => `${key}${keyValueSeparator}${value}`).join(separator));
}
/**
* Splits a string into an array of strings by a separator.
*
* **When to use**
*
* Use when you need a schema getter to split a present encoded string
* containing a delimited list, such as CSV values.
*
* **Details**
*
* The getter is pure and never fails. It splits by `separator` (default `,`).
* An empty string produces an empty array, not `[""]`.
*
* **Example** (Splitting a comma-separated string)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const splitComma = SchemaGetter.split<string>()
* const result = Effect.runSync(SchemaGetter.run(splitComma, Option.some("a,b,c"), {}))
* result // => Option.some(["a", "b", "c"])
* ```
*
* @see {@link splitKeyValue} when values are key-value pairs
*
* @stability stable
* @category splitting
* @since 4.0.0
*/
function split(options) {
	const separator = options?.separator ?? ",";
	return transform$1((input) => input === "" ? [] : input.split(separator));
}
function encodeWithWellFormedString(encode) {
	return transformEffect$1((input, options) => typeof input === "string" && !isWellFormed(input) ? fail$2(new InvalidValue({ expected: "a well-formed Unicode string" }, input, options)) : succeed$3(encode(input)));
}
/**
* Encodes a `Uint8Array` or string to a Base64 string.
*
* **Details**
*
* Fails with `SchemaIssue.InvalidValue` if a string contains an unpaired UTF-16 surrogate.
*
* **Example** (Encoding to Base64)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const encode = SchemaGetter.encodeBase64<Uint8Array>()
* const result = Effect.runSync(SchemaGetter.run(encode, Option.some(new Uint8Array([1, 2, 3])), {}))
* result // => Option.some("AQID")
* ```
*
* @see {@link decodeBase64} for the inverse operation to `Uint8Array`
* @see {@link decodeBase64String} for the inverse operation to `string`
* @see {@link encodeBase64Url} for the URL-safe variant
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeBase64() {
	return encodeWithWellFormedString(encode);
}
/**
* Decodes a Base64 string to a `Uint8Array`.
*
* **Details**
*
* - Fails with `SchemaIssue.InvalidValue` if the input is not valid Base64.
*
* **Example** (Decoding Base64 to bytes)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const decode = SchemaGetter.decodeBase64<string>()
* const result = await Effect.runPromise(SchemaGetter.run(decode, Option.some("AQID"), {}))
* Option.map(result, Array.from) // => Option.some([1, 2, 3])
* ```
*
* @see {@link decodeBase64String} to decode to `string` instead
* @see {@link encodeBase64} for the inverse operation
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeBase64() {
	return transformEffect$1((input, options) => mapErrorEager(fromResult(decode(input)), () => new InvalidValue({ expected: "a valid Base64 string" }, input, options)));
}
/**
* Encodes a present string using `encodeURIComponent`.
*
* **Details**
*
* - Skips `None` inputs.
* - Fails with `SchemaIssue.InvalidValue` if the input contains an unpaired UTF-16 surrogate.
*
* **Example** (Encoding a URI component)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const encode = SchemaGetter.encodeUriComponent<string>()
* const result = Effect.runSync(SchemaGetter.run(encode, Option.some("hello world"), {}))
* result // => Option.some("hello%20world")
* ```
*
* @see {@link decodeUriComponent} for the inverse operation
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUriComponent() {
	return encodeWithWellFormedString(encodeURIComponent);
}
/**
* Decodes a URI component encoded string using `decodeURIComponent`.
*
* **Details**
*
* - Fails with `SchemaIssue.InvalidValue` if the input contains malformed percent-encoding sequences.
*
* **Example** (Decoding a URI component)
*
* ```ts import.meta.vitest
* import { Effect, Option, SchemaGetter } from "effect"
*
* const decode = SchemaGetter.decodeUriComponent<string>()
* const result = await Effect.runPromise(SchemaGetter.run(decode, Option.some("hello%20world"), {}))
* result // => Option.some("hello world")
* ```
*
* @see {@link encodeUriComponent} for the inverse operation
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUriComponent() {
	return transformEffect$1((input, options) => {
		try {
			return succeed$3(globalThis.decodeURIComponent(input));
		} catch {
			return fail$2(new InvalidValue({ expected: "a valid URI component" }, input, options));
		}
	});
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/content.js
const ContentTypeId = /*#__PURE__*/ Symbol.for("~effect/Schema/content");
/** @internal */
function setContent(operation, content) {
	Object.defineProperty(operation, ContentTypeId, { value: content });
	return operation;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/SchemaTransformation.js
/**
* Constructs schema middleware from its decode and encode functions.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Middleware = class extends Class$1 {
	_tag = "Middleware";
	decode;
	encode;
	constructor(decode, encode) {
		super();
		this.decode = decode;
		this.encode = encode;
	}
	flip() {
		return new Middleware(this.encode, this.decode);
	}
};
const TypeId$3 = "~effect/SchemaTransformation/Transformation";
/**
* Constructs a bidirectional schema transformation from its decode and encode getters.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Transformation = class extends Class$1 {
	[TypeId$3] = TypeId$3;
	_tag = "Transformation";
	decode;
	encode;
	constructor(decode, encode) {
		super();
		this.decode = decode;
		this.encode = encode;
	}
	flip() {
		return new Transformation(this.encode, this.decode);
	}
};
/**
* Returns `true` if `u` is a `Transformation` instance.
*
* **When to use**
*
* Use to check whether a value is already a schema transformation before
* wrapping it.
*
* **Details**
*
* - Pure predicate, no side effects.
* - Acts as a TypeScript type guard.
*
* **Example** (Checking a value)
*
* ```ts import.meta.vitest
* import { SchemaTransformation } from "effect"
*
* SchemaTransformation.isTransformation(SchemaTransformation.trim()) // => true
* SchemaTransformation.isTransformation({ decode: null, encode: null }) // => false
* ```
*
* @see {@link Transformation}
* @see {@link makeTransformation}
*
* @stability stable
* @category guards
* @since 4.0.0
*/
function isTransformation(u) {
	return hasProperty(u, TypeId$3) && u[TypeId$3] === TypeId$3;
}
/**
* Constructs a `Transformation` from an object with `decode` and `encode`
* `Getter`s. If the input is already a `Transformation`, returns it as-is.
*
* **When to use**
*
* Use when you already have schema getter instances and want to pair them into
* a schema transformation.
* - You want idempotent wrapping (won't double-wrap).
*
* **Details**
*
* - Returns the input unchanged if it is already a `Transformation`.
*
* **Example** (Wrapping existing getters)
*
* ```ts import.meta.vitest
* import { SchemaGetter, SchemaTransformation } from "effect"
*
* const t = SchemaTransformation.makeTransformation({
*   decode: SchemaGetter.transform<number, string>((s) => Number(s)),
*   encode: SchemaGetter.transform<string, number>((n) => String(n))
* })
* t._tag // => "Transformation"
* ```
*
* @see {@link transform} — simpler constructor from pure functions
* @see {@link transformEffect} — constructor from effectful functions
* @see {@link Transformation}
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const makeTransformation = (options) => {
	if (isTransformation(options)) return options;
	return new Transformation(options.decode, options.encode);
};
/**
* Creates a `Transformation` from effectful decode and encode functions.
*
* **When to use**
*
* Use when you need a schema transformation that may fail or require Effect
* services.
*
* **Details**
*
* - Each function receives the input value and `ParseOptions`.
* - Must return an `Effect` that succeeds with the output or fails with `Issue`.
* - Skips `None` inputs (missing keys) — functions are only called on present values.
*
* **Example** (Parsing a date string that can fail)
*
* ```ts import.meta.vitest
* import { Effect, Option, Schema, SchemaIssue, SchemaTransformation } from "effect"
*
* const DateFromString = Schema.String.pipe(
*   Schema.decodeTo(
*     Schema.Date,
*     SchemaTransformation.transformEffect({
*       decode: (s, options) => {
*         const d = new Date(s)
*         return isNaN(d.getTime())
*           ? Effect.fail(new SchemaIssue.InvalidValue({ message: "Invalid date" }, s, options))
*           : Effect.succeed(d)
*       },
*       encode: (d) => Effect.succeed(d.toISOString())
*     })
*   )
* )
* Schema.decodeSync(DateFromString)("2024-01-01").toISOString() // => "2024-01-01T00:00:00.000Z"
* ```
*
* @see {@link transform} — for infallible, pure transformations
* @see {@link transformOptional} — for transformations that handle missing keys
* @see {@link makeTransformation} — for transformations from existing Getters
*
* @stability stable
* @category transforming
* @since 3.10.0
*/
function transformEffect(options) {
	return new Transformation(transformEffect$1(options.decode), transformEffect$1(options.encode));
}
/**
* Creates a `Transformation` from pure (sync, infallible) decode and encode
* functions.
*
* **When to use**
*
* Use when you need an infallible schema transformation that does not require
* Effect services.
*
* **Details**
*
* - Each function receives the input and returns the output directly.
* - Skips `None` inputs (missing keys) — functions are only called on present values.
* - Does not allocate Effects internally; uses optimized sync path.
*
* **Example** (Converting between cents and dollars)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const CentsFromDollars = Schema.Number.pipe(
*   Schema.decodeTo(
*     Schema.Number,
*     SchemaTransformation.transform({
*       decode: (dollars) => dollars * 100,
*       encode: (cents) => cents / 100
*     })
*   )
* )
* Schema.decodeSync(CentsFromDollars)(2.5) // => 250
* ```
*
* @see {@link transformEffect} — for fallible or effectful transformations
* @see {@link transformOptional} — for transformations that handle missing keys
* @see {@link passthrough} — when no conversion is needed
*
* @stability stable
* @category transforming
* @since 3.10.0
*/
function transform(options) {
	return new Transformation(transform$1(options.decode), transform$1(options.encode));
}
/**
* Transforms a string into a record of key-value pairs and
* encodes a record of key-value pairs into a string.
*
* **When to use**
*
* Use when you need a schema transformation to parse query-string-like or
* config-file-like strings into records.
*
* **Details**
*
* Decoding splits the string by `separator` (default `","`) into pairs, then
* splits each pair by `keyValueSeparator` (default `"="`). Set `trim` to trim
* keys and values, and `keepEmptyValues` to keep pairs with an empty value as
* `""` instead of skipping them (see {@link SchemaGetter.splitKeyValue}).
* Encoding joins the record back into a string using the same separators. The
* transformation is round-trippable when keys and values do not contain the
* separators and, with `trim`, have no surrounding whitespace.
*
* **Example** (Parsing key-value pairs)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const Config = Schema.String.pipe(
*   Schema.decodeTo(
*     Schema.Record(Schema.String, Schema.String),
*     SchemaTransformation.splitKeyValue({ separator: ";", keyValueSeparator: ":" })
*   )
* )
* Schema.decodeSync(Config)("host:localhost;port:3000") // => { host: "localhost", port: "3000" }
* ```
*
* @see {@link trim}
* @see {@link snakeToCamel}
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function splitKeyValue(options) {
	return new Transformation(splitKeyValue$1(options), joinKeyValue(options));
}
const passthrough_ = /*#__PURE__*/ new Transformation(/*#__PURE__*/ passthrough$2(), /*#__PURE__*/ passthrough$2());
function passthrough$1() {
	return passthrough_;
}
/**
* Decodes a `string` into a `number` and encodes a `number` back to a
* `string`.
*
* **When to use**
*
* Use when you need a schema transformation to parse numeric strings from APIs,
* form data, or URL parameters.
*
* **Details**
*
* Decoding coerces the string to a number like `Number(s)`. Encoding coerces
* the number to a string like `String(n)`, except that negative zero is
* preserved as `"-0"`. This does not validate that the result is finite;
* combine with `Schema.Finite` or `Schema.Int` for stricter checks.
*
* **Example** (Converting a string to a number)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.Number, SchemaTransformation.numberFromString)
* )
* Schema.decodeSync(schema)("42") // => 42
* ```
*
* @see {@link bigintFromString}
* @see {@link transform}
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const numberFromString = /*#__PURE__*/ new Transformation(/*#__PURE__*/ Number$3(), /*#__PURE__*/ transform$1((n) => Object.is(n, -0) ? "-0" : globalThis.String(n)));
/**
* Decodes a `string` into a `bigint` and encodes a `bigint` back to a
* `string`.
*
* **When to use**
*
* Use when you need a schema transformation to parse large integer strings
* (e.g. database IDs, blockchain values).
*
* **Details**
*
* Decoding coerces the string to a bigint like `BigInt(s)`. Encoding coerces
* the bigint to a string like `String(n)`. Decoding fails if the string is not
* a valid bigint representation.
*
* **Example** (Converting a string to a BigInt)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.BigInt, SchemaTransformation.bigintFromString)
* )
* Schema.decodeSync(schema)("42") // => 42n
* ```
*
* @see {@link numberFromString}
* @see {@link transform}
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const bigintFromString = /*#__PURE__*/ new Transformation(/*#__PURE__*/ BigInt$3(), /*#__PURE__*/ String$3());
const isJsonError = (input) => isObject(input) && typeof input["message"] === "string";
const decodeJsonError = (input) => {
	const err = Object.hasOwn(input, "cause") ? new Error(input.message, { cause: decodeDefect(input.cause) }) : new Error(input.message);
	if (typeof input.name === "string" && input.name !== "Error") err.name = input.name;
	if (typeof input.stack === "string") err.stack = input.stack;
	return err;
};
const encodeUnknownAsJson = (input) => {
	try {
		const json = formatJson(input);
		return json === void 0 ? format(input) : JSON.parse(json);
	} catch {
		return format(input);
	}
};
const encodeJsonError = (input, options, encodeDefect) => {
	const encoded = {
		name: input.name,
		message: typeof input.message === "string" ? input.message : ""
	};
	if (options?.includeStack && typeof input.stack === "string") encoded.stack = input.stack;
	if (!options?.excludeCause && input.cause !== void 0) encoded.cause = encodeDefect(input.cause);
	return encoded;
};
const makeEncodeDefect = (options) => {
	const seen = /* @__PURE__ */ new WeakSet();
	const encode = (input) => {
		if (isError(input)) {
			if (seen.has(input)) return "[Circular]";
			seen.add(input);
			const encoded = encodeJsonError(input, options, encode);
			seen.delete(input);
			return encoded;
		}
		return encodeUnknownAsJson(input);
	};
	return encode;
};
const decodeDefect = (input) => isJsonError(input) ? decodeJsonError(input) : input;
/** @internal */
const defectFromJson = (options) => transform({
	decode: decodeDefect,
	encode: makeEncodeDefect(options)
});
/**
* Decodes `T | null` into `Option<T>` and encodes `Option<T>` back to
* `T | null`.
*
* **When to use**
*
* Use when you need a schema transformation to convert nullable API fields to
* `Option`.
*
* **Details**
*
* Decoding maps `null` to `Option.none()` and non-null values to
* `Option.some(value)`. Encoding maps `Option.none()` to `null` and
* `Option.some(value)` to `value`. The transformation is pure and synchronous.
*
* **Example** (Converting nullable values to an Option)
*
* ```ts import.meta.vitest
* import { Option, Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.NullOr(Schema.String).pipe(
*   Schema.decodeTo(
*     Schema.Option(Schema.String),
*     SchemaTransformation.optionFromNullOr()
*   )
* )
* Schema.decodeSync(schema)(null) // => Option.none()
* ```
*
* @see {@link optionFromNullishOr}
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function optionFromNullOr$1() {
	return transform({
		decode: fromNullOr,
		encode: getOrNull
	});
}
/**
* Decodes a `string` into a `URL` and encodes a `URL` back to its `href`
* string.
*
* **When to use**
*
* Use when you need a schema transformation to parse URL strings from user
* input or API responses.
*
* **Details**
*
* Decoding checks `URL.canParse(s)` and fails with `InvalidValue` if the string
* is not a valid URL. Encoding returns `url.href`.
*
* **Example** (Converting a string to a URL)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.URL, SchemaTransformation.urlFromString)
* )
* Schema.decodeSync(schema)("https://example.com/path").href // => "https://example.com/path"
* ```
*
* @see {@link numberFromString}
* @see {@link transformEffect}
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
const urlFromString = /*#__PURE__*/ transformEffect({
	decode: (s, options) => URL.canParse(s) ? succeed$3(new URL(s)) : fail$2(new InvalidValue({ expected: "a valid URL string" }, s, options)),
	encode: (url) => succeed$3(url.href)
});
/**
* Decodes a Base64-encoded `string` into a `Uint8Array` and encodes a
* `Uint8Array` back to a Base64 string.
*
* **When to use**
*
* Use when you need a schema transformation for binary data transmitted as
* Base64 strings (e.g. file uploads, API payloads).
*
* **Details**
*
* Decoding parses the Base64 string into bytes. Encoding writes the byte array
* as a Base64 string.
*
* **Example** (Converting Base64 to a Uint8Array)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.Uint8Array, SchemaTransformation.uint8ArrayFromBase64String)
* )
* Array.from(Schema.decodeSync(schema)("AQID")) // => [1, 2, 3]
* ```
*
* @see {@link fromJsonString}
* @see `Schema.Uint8ArrayFromBase64` - a ready-made schema wrapping this transformation.
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const uint8ArrayFromBase64String = /*#__PURE__*/ new Transformation(/*#__PURE__*/ decodeBase64(), /*#__PURE__*/ encodeBase64());
/**
* Decodes a URI component encoded string into a UTF-8 string and encodes a
* UTF-8 string into a URI component encoded string.
*
* **When to use**
*
* Use when you need a schema transformation to store structured data in URL
* query parameters or fragments, such as composing with `Schema.fromJsonString` to
* round-trip JSON through a URL.
*
* **Details**
*
* Decoding calls `decodeURIComponent` and fails if the input contains malformed
* percent-encoding sequences. Encoding fails with `SchemaIssue.InvalidValue` if
* the text contains an unpaired UTF-16 surrogate.
*
* **Example** (Defining a URI component schema)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.String, SchemaTransformation.stringFromUriComponent)
* )
* Schema.decodeSync(schema)("hello%20world") // => "hello world"
* ```
*
* @see {@link stringFromBase64String}
* @see `Schema.StringFromUriComponent` - a ready-made schema wrapping this transformation.
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const stringFromUriComponent = /*#__PURE__*/ new Transformation(/*#__PURE__*/ decodeUriComponent(), /*#__PURE__*/ encodeUriComponent());
/**
* Decodes a JSON string with `JSON.parse` and encodes a value with
* `JSON.stringify`.
*
* **When to use**
*
* Use when you need a schema transformation to decode JSON stored or
* transmitted as a string, usually before composing with another schema that
* validates the parsed structure.
*
* **Details**
*
* The `reviver` option is passed to `JSON.parse` during decoding. The
* `replacer` and `space` options are passed to `JSON.stringify` during
* encoding. Decode fails with `InvalidValue` for invalid JSON, and encode can
* fail with `InvalidValue` when `JSON.stringify` cannot serialize the value.
*
* **Example** (Parsing JSON)
*
* ```ts import.meta.vitest
* import { Schema, SchemaTransformation } from "effect"
*
* const schema = Schema.String.pipe(
*   Schema.decodeTo(Schema.Unknown, SchemaTransformation.fromJsonString())
* )
* Schema.decodeSync(schema)("{\"ok\":true}") // => { ok: true }
* ```
*
* @see {@link uint8ArrayFromBase64String}
* @see {@link fromFormData}
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function fromJsonString$1(options) {
	return new Transformation(parseJson(options ?? {}), setContent(stringifyJson(options), {
		mediaType: "application/json",
		preserveSchema: options?.reviver === void 0 && options?.replacer === void 0
	}));
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/SchemaAST.js
/**
* Represents Effect schemas as runtime trees.
*
* Every `Schema` has an AST made from nodes for declarations, primitives,
* literals, arrays, objects, unions, suspended schemas, checks, annotations,
* encoding links, and parsing context. Most users work with the higher-level
* `Schema` module. Use `SchemaAST` when you need to inspect schema nodes, build
* ASTs programmatically, change encoded or decoded views, collect issues, or
* run low-level schema checks.
*
* @stability stable
* @since 4.0.0
*/
function makeGuard(tag) {
	return (ast) => ast._tag === tag;
}
/**
* Narrows an {@link AST} to {@link Declaration}.
*
* **When to use**
*
* Use to recognize declaration AST nodes before running declaration-specific
* handling.
*
* @see {@link Declaration} for the AST node type narrowed by this guard
*
* @stability stable
* @category guards
* @since 3.10.0
*/
const isDeclaration = /*#__PURE__*/ makeGuard("Declaration");
/**
* Narrows an {@link AST} to {@link Never}.
*
* **When to use**
*
* Use to detect the AST node for a schema that can never match before handling
* other schema variants.
*
* @see {@link Never} for the AST node type narrowed by this guard
* @see {@link never} for the singleton `Never` AST instance
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isNever = /*#__PURE__*/ makeGuard("Never");
/**
* Narrows an {@link AST} to {@link Literal}.
*
* **When to use**
*
* Use to recognize exact string, number, boolean, or bigint literal AST nodes.
*
* @see {@link Literal} for the AST node type narrowed by this guard
* @see {@link LiteralValue} for the values stored by literal nodes
*
* @stability stable
* @category guards
* @since 3.10.0
*/
const isLiteral = /*#__PURE__*/ makeGuard("Literal");
/**
* Narrows an {@link AST} to {@link UniqueSymbol}.
*
* @stability stable
* @category guards
* @since 3.10.0
*/
const isUniqueSymbol = /*#__PURE__*/ makeGuard("UniqueSymbol");
/**
* Narrows an {@link AST} to {@link Arrays}.
*
* **When to use**
*
* Use to recognize array-like AST nodes before reading their element, rest, or
* mutability metadata.
*
* @see {@link Arrays} for the AST node type narrowed by this guard
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isArrays = /*#__PURE__*/ makeGuard("Arrays");
/**
* Narrows an {@link AST} to {@link Objects}.
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isObjects = /*#__PURE__*/ makeGuard("Objects");
/**
* Narrows an {@link AST} to {@link Suspend}.
*
* @stability stable
* @category guards
* @since 3.10.0
*/
const isSuspend = /*#__PURE__*/ makeGuard("Suspend");
/**
* Constructs a {@link Link}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Link = class {
	to;
	transformation;
	constructor(to, transformation) {
		this.to = to;
		this.transformation = transformation;
	}
};
/** @internal */
const defaultParseOptions = {};
/**
* Constructs a {@link Context}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Context = class {
	isOptional;
	isMutable;
	/** Used for constructor default values (e.g. `withConstructorDefault` API) */
	constructorDefault;
	annotations;
	constructor(isOptional, isMutable, constructorDefault = void 0, annotations = void 0) {
		this.isOptional = isOptional;
		this.isMutable = isMutable;
		this.constructorDefault = constructorDefault;
		this.annotations = annotations;
	}
};
const TypeId$2 = "~effect/Schema";
var BaseNode = class {
	toString() {
		return `<${this._tag}>`;
	}
};
var ASTNodeImpl = class extends BaseNode {
	[TypeId$2] = TypeId$2;
	annotations;
	checks;
	encoding;
	context;
	constructor(annotations, checks, encoding, context) {
		super();
		this.annotations = annotations;
		this.checks = checks;
		this.encoding = encoding;
		this.context = context;
	}
};
function flipChecks(ast) {
	return ast.checks === ast.encodingChecks ? ast : copy(ast, {
		checks: ast.encodingChecks,
		encodingChecks: ast.checks,
		encoding: void 0
	});
}
/**
* Constructs a {@link Declaration}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Declaration = class extends ASTNodeImpl {
	_tag = "Declaration";
	typeParameters;
	run;
	encodingChecks;
	/**
	* Parser factory {@link flip} swaps in, so a declaration can behave
	* differently when encoding. `undefined` reuses `run`.
	*/
	encodingRun;
	constructor(typeParameters, run, annotations, checks, encoding, context, encodingChecks, encodingRun) {
		super(annotations, checks, encoding, context);
		this.typeParameters = typeParameters;
		this.run = run;
		this.encodingChecks = encodingChecks;
		this.encodingRun = encodingRun;
	}
	/** @internal */
	getParser() {
		let run;
		return (input, options) => {
			if (input === missing) return missingExit;
			run ??= this.run(this.typeParameters);
			try {
				return run(input, this, options);
			} catch (error) {
				return die(error);
			}
		};
	}
	/** @internal */
	recur(recur) {
		const typeParameters = mapOrSame(this.typeParameters, recur);
		return typeParameters === this.typeParameters ? this : copy(this, {
			typeParameters,
			encoding: void 0
		});
	}
	/** @internal */
	flip(recur) {
		const out = flipChecks(this.recur(recur));
		return this.run === this.encodingRun ? out : copy(out, {
			run: this.encodingRun ?? this.run,
			encodingRun: this.run,
			encoding: void 0
		});
	}
	/** @internal */
	getExpected() {
		const expected = this.annotations?.expected;
		if (typeof expected === "string") return expected;
		return "<Declaration>";
	}
};
/**
* Constructs a {@link Null}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Null$1 = class extends ASTNodeImpl {
	_tag = "Null";
	/** @internal */
	getParser() {
		return fromConst(this, null);
	}
	/** @internal */
	getExpected() {
		return "null";
	}
};
const null_ = /*#__PURE__*/ new Null$1();
/**
* Constructs a {@link Undefined}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Undefined$1 = class extends ASTNodeImpl {
	_tag = "Undefined";
	/** @internal */
	getParser() {
		return fromConst(this, void 0);
	}
	/** @internal */
	toCodecJson() {
		return replaceEncoding(this, [undefinedToNull]);
	}
	/** @internal */
	getExpected() {
		return "undefined";
	}
};
const undefinedToNull = /*#__PURE__*/ new Link(null_, /*#__PURE__*/ new Transformation(/*#__PURE__*/ transform$1(() => void 0), /*#__PURE__*/ transform$1(() => null)));
const undefined_ = /*#__PURE__*/ new Undefined$1();
/**
* Constructs a {@link Never}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Never$1 = class extends ASTNodeImpl {
	_tag = "Never";
	/** @internal */
	getParser() {
		return fromRefinement(this, isNever$1);
	}
	/** @internal */
	getExpected() {
		return "never";
	}
};
/**
* Provides the singleton {@link Never} AST instance.
*
* **When to use**
*
* Use to reuse the canonical bottom-type AST node when constructing,
* comparing, or returning ASTs.
*
* @see {@link Never} for the AST node class
* @see {@link isNever} for narrowing an AST to a `Never` node
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const never = /*#__PURE__*/ new Never$1();
/**
* Constructs a {@link Unknown}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Unknown$1 = class extends ASTNodeImpl {
	_tag = "Unknown";
	/** @internal */
	getParser() {
		return fromRefinement(this, isUnknown);
	}
	/** @internal */
	getExpected() {
		return "unknown";
	}
};
/**
* Provides the singleton {@link Unknown} AST instance.
*
* **When to use**
*
* Use when you need the reusable AST singleton for a schema node that accepts
* every value while keeping parsed values opaque.
*
* @see {@link any} for the singleton that accepts every value as `any`
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const unknown = /*#__PURE__*/ new Unknown$1();
function isTemplateLiteralPart(ast, path, validated) {
	if (validated.has(ast)) return true;
	if (ast.encoding) throw new Error(`TemplateLiteral parts cannot have an encoding at ${path}`);
	switch (ast._tag) {
		case "String":
		case "Number":
		case "BigInt": break;
		case "Literal":
		case "Enum":
			if (ast.checks) return false;
			break;
		case "TemplateLiteral":
			if (ast.checks || !ast.parts.every((part, index) => isTemplateLiteralPart(part, `${path}.parts[${index}]`, validated))) return false;
			break;
		case "Union":
			if (ast.checks || !ast.types.every((part, index) => isTemplateLiteralPart(part, `${path}.types[${index}]`, validated))) return false;
			break;
		default: return false;
	}
	validated.add(ast);
	return true;
}
/**
* Constructs a {@link TemplateLiteral}.
*
* **Gotchas**
*
* Throws if a part contains an encoding, including inside unions or nested
* template literals. Parts must describe their values without transformations.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const TemplateLiteral$1 = class extends ASTNodeImpl {
	_tag = "TemplateLiteral";
	constructor(parts, annotations, checks, encoding, context) {
		super(annotations, checks, encoding, context);
		const encodedParts = [];
		const literals = [];
		const validated = /* @__PURE__ */ new Set();
		for (let index = 0; index < parts.length; index++) {
			const part = parts[index];
			if (!isTemplateLiteralPart(part, `parts[${index}]`, validated)) throw new Error(`Invalid TemplateLiteral part ${part._tag}`);
			encodedParts.push(part);
			literals.push(part._tag === "Literal" ? globalThis.String(part.literal) : void 0);
		}
		const suffixLengths = new Array(encodedParts.length + 1).fill(0);
		for (let i = encodedParts.length - 1; i >= 0; i--) suffixLengths[i] = suffixLengths[i + 1] + (literals[i]?.length ?? 0);
		this.parts = encodedParts;
		this.encodedParts = encodedParts;
		this.literals = literals;
		this.suffixLengths = suffixLengths;
	}
	/** @internal */
	getParser(compile) {
		const link = new Link(string, templateLiteralTransformation(this));
		const parser = compile(new Arrays(false, this.encodedParts.map(plainPartFromString), [], void 0, void 0, [link]));
		return (input, options) => {
			if (input === missing) return missingExit;
			const result = parser(input, options);
			if (result._tag === "Success") return sameExit;
			return mapEager(mapErrorEager(result, (issue) => new Composite(this, [issue], input, options)), () => input);
		};
	}
	/** @internal */
	getExpected() {
		return "string";
	}
	/** @internal */
	matchPart(s, options) {
		return segmentTemplateLiteralParts(this, s, options) === void 0 ? void 0 : s;
	}
};
function templateLiteralTransformation(template) {
	return new Transformation(transformEffect$1((s, options) => {
		const segments = segmentTemplateLiteralParts(template, s, options);
		if (segments) return succeed$3(segments);
		return fail$2(new InvalidValue({ expected: "a string matching template literal parts" }, s, options));
	}), transform$1((parts) => parts.join("")));
}
/**
* Constructs a {@link Literal}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Literal$1 = class extends BaseNode {
	[TypeId$2] = TypeId$2;
	annotations;
	checks;
	encoding;
	context;
	_tag = "Literal";
	constructor(literal, annotations, checks, encoding, context) {
		super();
		this.annotations = annotations;
		this.checks = checks;
		this.encoding = encoding;
		this.context = context;
		if (typeof literal === "number" && !globalThis.Number.isFinite(literal)) throw new Error(`A numeric literal must be finite, got ${format(literal)}`);
		this.literal = literal;
	}
	/** @internal */
	getParser() {
		const literal = this.literal;
		return fromRefinement(this, (input) => input === literal);
	}
	/** @internal */
	matchPart(s, _options) {
		return s === globalThis.String(this.literal) ? this.literal : void 0;
	}
	/** @internal */
	toCodecJson() {
		return typeof this.literal === "bigint" ? literalToString(this) : this;
	}
	/** @internal */
	toCodecStringTree() {
		return typeof this.literal === "string" ? this : literalToString(this);
	}
	/** @internal */
	getExpected() {
		return typeof this.literal === "string" ? JSON.stringify(this.literal) : globalThis.String(this.literal);
	}
};
function literalToString(ast) {
	const literalAsString = globalThis.String(ast.literal);
	return replaceEncoding(ast, [new Link(new Literal$1(literalAsString), new Transformation(transform$1(() => ast.literal), transform$1(() => literalAsString)))]);
}
/**
* Constructs a {@link String}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const String$2 = class extends ASTNodeImpl {
	_tag = "String";
	/** @internal */
	getParser() {
		return fromRefinement(this, isString);
	}
	/** @internal */
	matchPart(s, options) {
		const checks = this.checks;
		return checks && !options.disableChecks && collectIssues(checks, s, void 0, this, options) ? void 0 : s;
	}
	/** @internal */
	getExpected() {
		return "string";
	}
};
/**
* Provides the singleton {@link String} AST instance.
*
* **When to use**
*
* Use as the shared `SchemaAST` node for unconstrained JavaScript strings.
*
* @see {@link String} for the AST node class
* @see {@link isString} for narrowing an AST to a string node
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const string = /*#__PURE__*/ new String$2();
/**
* Constructs a {@link Number}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Number$2 = class extends ASTNodeImpl {
	_tag = "Number";
	/** @internal */
	getParser() {
		return fromRefinement(this, isNumber);
	}
	/** @internal */
	matchKey(s, options) {
		return this._match(isStringNumberRegExp, s, options);
	}
	/** @internal */
	matchPart(s, options) {
		return this._match(isStringFiniteRegExp, s, options);
	}
	/** @internal */
	getPrefixEnd(input, pos) {
		templateNumberPrefix.lastIndex = pos;
		return templateNumberPrefix.test(input) ? templateNumberPrefix.lastIndex : pos - 1;
	}
	_match(regexp, s, options) {
		if (!regexp.test(s)) return void 0;
		const value = globalThis.Number(s);
		if (options.disableChecks || !this.checks) return value;
		return collectIssues(this.checks, value, void 0, this, options) ? void 0 : value;
	}
	/** @internal */
	toCodecJson() {
		if (this.checks && (hasCheck(this.checks, "effect/schema/isFinite") || hasCheck(this.checks, "effect/schema/isInt"))) return this;
		return replaceEncoding(this, [numberToJson]);
	}
	/** @internal */
	toCodecStringTree() {
		if (this.toCodecJson() === this) return replaceEncoding(this, [finiteToString]);
		return replaceEncoding(this, [numberToString]);
	}
	/** @internal */
	getExpected() {
		return "number";
	}
};
function hasCheck(checks, id) {
	return checks.some((check) => check.annotations?.representation?.id === id || check._tag === "FilterGroup" && hasCheck(check.checks, id));
}
/**
* Provides the singleton {@link Number} AST instance.
*
* **When to use**
*
* Use when you need the canonical `SchemaAST` node for schemas that accept any
* JavaScript number value.
*
* @see {@link Number} for the AST node class and serialization behavior
* @see {@link Literal} for exact finite numeric literal AST nodes
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const number = /*#__PURE__*/ new Number$2();
/**
* Constructs a {@link Boolean}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Boolean$1 = class extends ASTNodeImpl {
	_tag = "Boolean";
	/** @internal */
	getParser() {
		return fromRefinement(this, isBoolean);
	}
	/** @internal */
	getExpected() {
		return "boolean";
	}
};
/**
* Provides the singleton {@link Boolean} AST instance.
*
* **When to use**
*
* Use to reuse the standard AST node that accepts either `true` or `false` when
* constructing schema ASTs directly.
*
* @see {@link Boolean} for the AST node class
* @see {@link Literal} for exact boolean literal AST nodes
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const boolean = /*#__PURE__*/ new Boolean$1();
/**
* Constructs a {@link BigInt}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const BigInt$2 = class extends ASTNodeImpl {
	_tag = "BigInt";
	/** @internal */
	getParser() {
		return fromRefinement(this, isBigInt);
	}
	/** @internal */
	matchPart(s, options) {
		if (!isStringBigIntRegExp.test(s)) return void 0;
		const value = globalThis.BigInt(s);
		if (options.disableChecks || !this.checks) return value;
		return collectIssues(this.checks, value, void 0, this, options) ? void 0 : value;
	}
	/** @internal */
	toCodecStringTree() {
		return replaceEncoding(this, [bigIntToString]);
	}
	/** @internal */
	getExpected() {
		return "bigint";
	}
};
/**
* Provides the singleton {@link BigInt} AST instance.
*
* **When to use**
*
* Use to reuse the canonical `BigInt` AST node when constructing, inspecting,
* or transforming schemas at the AST level.
*
* @see {@link BigInt} for the AST node class and string-codec behavior
* @see {@link isBigInt} for narrowing an AST to a `BigInt` node
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const bigInt = /*#__PURE__*/ new BigInt$2();
/**
* Constructs a {@link Arrays}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Arrays = class extends ASTNodeImpl {
	_tag = "Arrays";
	isMutable;
	elements;
	rest;
	encodingChecks;
	constructor(isMutable, elements, rest, annotations, checks, encoding, context, encodingChecks) {
		super(annotations, checks, encoding, context);
		this.isMutable = isMutable;
		this.elements = elements;
		this.rest = rest;
		this.encodingChecks = encodingChecks;
		let hasOptional = false;
		for (let i = 0; i < elements.length; i++) if (isOptional(elements[i])) hasOptional = true;
		else if (hasOptional) throw new Error("A required element cannot follow an optional element. ts(1257)");
		if (hasOptional && rest.length > 1) throw new Error("A required element cannot follow an optional element. ts(1257)");
		for (let i = 1; i < rest.length; i++) if (isOptional(rest[i])) throw new Error("An optional element cannot follow a rest element. ts(1266)");
	}
	/** @internal */
	getParser(compile, compileField = compile) {
		const ast = this;
		let elements;
		let rest;
		let itemRefinement;
		const elementLen = ast.elements.length;
		const tailLen = Math.max(0, ast.rest.length - 1);
		function getParser(tailThreshold, index) {
			if (index < elementLen) return elements[index];
			else if (index >= tailThreshold) return rest[index - tailThreshold + 1];
			return rest[0];
		}
		const finish = (state) => {
			const { input, len, options } = state;
			if (ast.rest.length === 0 && len > elementLen) for (let i = elementLen; i < len; i++) {
				const unexpected = new UnexpectedKey(ast, input[i], options);
				const failure = addIssue(state, i, unexpected);
				if (failure) return failure;
			}
			if (state.issues) return fail$2(new Composite(ast, state.issues, input, options));
			return state.mode === false ? void_ : succeed(state.output);
		};
		const parse = (input, options, mode) => {
			const len = input.length;
			const concurrency = options.concurrency === void 0 ? 1 : resolveConcurrency(options.concurrency);
			const output = [];
			const refinement = concurrency === 1 ? itemRefinement : void 0;
			let start = 0;
			let item;
			if (refinement !== void 0) {
				while (start < len && refinement(item = input[start])) {
					if (mode !== false) output[start] = item;
					start++;
				}
				if (start === len) return mode === false ? void_ : succeed(output);
			}
			const state = {
				ast,
				getParser,
				input,
				len,
				tailThreshold: Math.max(elementLen, len - tailLen),
				output,
				mode,
				issues: void 0,
				options
			};
			if (refinement !== void 0) {
				const exit = rest[0].parser(item, options);
				const terminal = stepArray(state, item, exit, start++);
				if (terminal) return terminal;
			}
			const end = ast.rest.length === 0 ? elementLen : Math.max(len, elementLen + tailLen);
			const eff = concurrency === 1 ? parseArray(state, input, start, end) : parseArrayConcurrent(state, input, {
				concurrency,
				end
			});
			if (!eff || effectIsExit(eff)) return eff?._tag === "Failure" ? eff : finish(state);
			return resumeTraversal(state, eff, finish, parse);
		};
		return (input, options, mode) => {
			if (input === missing) return missingExit;
			try {
				if (!Array.isArray(input)) return fail$2(new InvalidType(ast, input, options));
				if (!elements) {
					elements = ast.elements.map((ast) => ({
						ast,
						parser: compileField(ast)
					}));
					rest = ast.rest.map((ast) => ({
						ast,
						parser: compileField(ast)
					}));
					if (elementLen === 0 && rest.length === 1) itemRefinement = refinements.get(rest[0].parser);
				}
				return parse(input, options, mode);
			} catch (error) {
				return die(error);
			}
		};
	}
	/** @internal */
	recur(recur) {
		const elements = mapOrSame(this.elements, recur);
		const rest = mapOrSame(this.rest, recur);
		return elements === this.elements && rest === this.rest ? this : new Arrays(this.isMutable, elements, rest, this.annotations, this.checks, void 0, this.context, this.encodingChecks);
	}
	/** @internal */
	flip(recur) {
		return flipChecks(this.recur(recur));
	}
	/** @internal */
	getExpected() {
		return "array";
	}
};
/** @internal */
function stepArray(s, item, exit, i) {
	if (exit._tag === "Failure") return wrapPropertyKeyIssue(s, i, exit);
	const value = isSameExit(exit) ? item : exit[args];
	if (value !== missing) {
		if (s.mode !== false) s.output[i] = value;
	} else {
		const p = s.getParser(s.tailThreshold, i);
		if (isOptional(p.ast)) return;
		return addIssue(s, i, new MissingKey(p.ast.context?.annotations));
	}
}
const parseArrayOptions = {
	onItem(s, item, i) {
		const value = i < s.len ? item : missing;
		return s.getParser(s.tailThreshold, i).parser(value, s.options, s.mode);
	},
	step: stepArray
};
/** @internal */
const parseArray = /*#__PURE__*/ iterateEager()(parseArrayOptions);
const parseArrayConcurrent = /*#__PURE__*/ iterateConcurrent()(parseArrayOptions);
function completeTraversal(state, pending, finish, restart) {
	if (!pending) return finish(state);
	if (effectIsExit(pending)) return pending._tag === "Failure" ? pending : finish(state);
	return resumeTraversal(state, pending, finish, restart);
}
function resumeTraversal(state, pending, finish, restart) {
	let first = true;
	return suspend$1(() => {
		if (!first) return restart(state.input, state.options);
		first = false;
		return flatMap(pending, () => finish(state));
	});
}
const wrapPropertyKeyIssue = (s, key, exit) => {
	if (exit.cause.reasons.length === 0) return exit;
	const issue = getSchemaIssue(exit.cause);
	if (issue === void 0) return failCause(map$5(exit.cause, (issue) => new Composite(s.ast, [new Pointer([key], issue)], s.input, s.options)));
	return s.mode === false ? exit : addIssue(s, key, issue);
};
const addIssue = (s, key, cause) => {
	if (s.mode === false) return fail$3(cause);
	const issue = new Pointer([key], cause);
	if (s.options.errors !== "all") return fail$3(new Composite(s.ast, [issue], s.input, s.options));
	if (s.issues) s.issues.push(issue);
	else s.issues = [issue];
};
/**
* floating point or integer, with optional exponent
*
* The mantissa alternation keeps rejection linear: `\d*\.?\d+` retries
* every split of a long digit run.
* @internal
*/
const FINITE_PATTERN = "[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[Ee][+-]?\\d+)?";
/**
* Returns the object keys that match the index signature parameter schema.
* @internal
*/
function getIndexSignatureKeys(input, parameter, options = defaultParseOptions) {
	if (parameter === string) return Object.keys(input);
	let stringKeys;
	let symbolKeys;
	function go(parameter) {
		switch (parameter._tag) {
			case "String":
			case "TemplateLiteral": return (stringKeys ??= Object.keys(input)).filter((k) => parameter.matchPart(k, options) !== void 0);
			case "Number": return (stringKeys ??= Object.keys(input)).filter((k) => parameter.matchKey(k, options) !== void 0);
			case "Symbol": return (symbolKeys ??= Object.getOwnPropertySymbols(input)).filter((k) => Object.prototype.propertyIsEnumerable.call(input, k) && parameter.matchKey(k, options) !== void 0);
			case "Union": return [...new Set(parameter.types.flatMap(go))];
			default: return [];
		}
	}
	return go(parameterFromPropertyKey(toEncoded$1(parameter)));
}
/**
* Constructs a {@link PropertySignature}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const PropertySignature = class {
	name;
	type;
	constructor(name, type) {
		this.name = name;
		this.type = type;
	}
};
function isIndexSignatureParameterSide(ast, encoded) {
	const side = encoded ? getLastEncoding(ast) : ast;
	switch (side._tag) {
		case "String":
		case "Number":
		case "Symbol":
		case "TemplateLiteral": return true;
		case "Union": return side.types.every((member) => isIndexSignatureParameterSide(member, encoded));
		default: return false;
	}
}
function isIndexSignatureParameter(ast) {
	return isIndexSignatureParameterSide(ast, false) && isIndexSignatureParameterSide(ast, true);
}
/**
* Constructs a {@link IndexSignature}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const IndexSignature = class {
	parameter;
	type;
	constructor(parameter, type) {
		if (!isIndexSignatureParameter(parameter)) throw new Error(`Invalid index signature parameter ${parameter._tag}`);
		this.parameter = parameter;
		this.type = type;
		if (isOptional(type) || type.encoding !== void 0 && isOptional(toEncoded$1(type))) throw new Error("Cannot use `Schema.optionalKey` or `Schema.optional` with index signatures. Index signatures already allow keys to be absent; use `Schema.UndefinedOr` to allow `undefined` values.");
	}
};
/**
* Constructs a {@link Objects}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Objects = class extends BaseNode {
	[TypeId$2] = TypeId$2;
	annotations;
	checks;
	encoding;
	context;
	_tag = "Objects";
	propertySignatures;
	indexSignatures;
	encodingChecks;
	constructor(propertySignatures, indexSignatures, annotations, checks, encoding, context, encodingChecks) {
		super();
		this.annotations = annotations;
		this.checks = checks;
		this.encoding = encoding;
		this.context = context;
		this.propertySignatures = propertySignatures;
		this.indexSignatures = indexSignatures;
		this.encodingChecks = encodingChecks;
	}
	/** @internal */
	getParser(compile, compileField = compile) {
		const ast = this;
		const hasProperties = ast.propertySignatures.length;
		const indexCount = ast.indexSignatures.length;
		if (!hasProperties && !indexCount) return fromRefinement(ast, isNotNullish);
		const stringRecord = !hasProperties && indexCount === 1 && ast.indexSignatures[0].parameter === string;
		let recordRefinement;
		let properties;
		let indexes;
		const compileMembers = () => {
			if (!properties) {
				const props = ast.propertySignatures.map((ps) => {
					const parser = compileField(ps.type);
					return {
						parser,
						refinement: refinements.get(parser),
						name: ps.name,
						type: ps.type,
						ownOnly: requiresOwnProperty(ps.name)
					};
				});
				indexes = indexCount ? ast.indexSignatures.map((is) => ({
					is,
					parserKey: compile(parameterFromPropertyKey(is.parameter)),
					parserValue: compileField(is.type)
				})) : void 0;
				if (stringRecord) recordRefinement = refinements.get(indexes[0].parserValue);
				properties = props;
			}
			return properties;
		};
		const makeState = (input, options, mode, out = {}) => ({
			ast,
			input,
			out,
			mode,
			issues: void 0,
			options,
			value: void 0
		});
		const makeObjectParser = () => {
			const expectedKeys = new Set(ast.propertySignatures.map((ps) => normalizeKey(ps.name)));
			const finishIndex = (s, key, outputKey, inputValue, exitValue) => {
				if (exitValue._tag === "Failure") return wrapPropertyKeyIssue(s, key, exitValue);
				const value = isSameExit(exitValue) ? inputValue : exitValue[args];
				if (s.mode !== false && outputKey !== missing && value !== missing) {
					if (hasProperties && (expectedKeys.has(key) || expectedKeys.has(normalizeKey(outputKey)))) return;
					assignProperty(s.out, outputKey, value);
				}
			};
			const resumeValue = (s, key, outputKey, inputValue, result) => flatMap(exit(result), (exit) => finishIndex(s, key, outputKey, inputValue, exit) ?? void_);
			const parseIndex = (s, key, index, parsedKey) => {
				let outputKey = key;
				if (index.is.parameter !== string) {
					parsedKey ??= index.parserKey(key, s.options);
					if (!effectIsExit(parsedKey)) return flatMap(exit(parsedKey), parseIndex.bind(null, s, key, index));
					if (parsedKey._tag === "Failure") return wrapPropertyKeyIssue(s, key, parsedKey) ?? void_;
					if (!isSameExit(parsedKey)) outputKey = parsedKey[args];
				}
				const inputValue = s.input[key];
				const result = index.parserValue(inputValue, s.options, s.mode);
				return effectIsExit(result) ? finishIndex(s, key, outputKey, inputValue, result) ?? void_ : resumeValue(s, key, outputKey, inputValue, result);
			};
			const parseValues = iterateEager()({
				onItem(s, key) {
					s.value = s.input[key];
					return indexes[0].parserValue(s.value, s.options, s.mode);
				},
				step: (s, key, exit) => finishIndex(s, key, key, s.value, exit)
			});
			const keysFor = (s, index, i) => s.indexKeys?.[i] ?? getIndexSignatureKeys(s.input, index.is.parameter, s.options);
			const concurrent = iterateConcurrent()({
				onItem: (s, [key, index]) => parseIndex(s, key, index),
				step: (_s, _item, exit) => exit._tag === "Failure" ? exit : void 0
			});
			const parseIndexes = (s, concurrency, i = 0, keys, j = 0) => {
				if (!indexes) return;
				if (concurrency === 1) {
					if (stringRecord) return parseValues(s, keysFor(s, indexes[0], 0));
					for (; i < indexCount; i++) {
						const index = indexes[i];
						keys ??= keysFor(s, index, i);
						for (; j < keys.length; j++) {
							const result = parseIndex(s, keys[j], index);
							if (result !== void_) return flatMapEager(result, () => parseIndexes(s, 1, i, keys, j + 1) ?? void_);
						}
						keys = void 0;
						j = 0;
					}
					return;
				}
				const pairs = [];
				for (let i = 0; i < indexCount; i++) {
					const index = indexes[i];
					for (const key of keysFor(s, index, i)) pairs.push([key, index]);
				}
				return concurrent(s, pairs, { concurrency });
			};
			const finish = (s) => s.issues ? fail$2(new Composite(ast, s.issues, s.input, s.options)) : s.mode === false ? void_ : succeed(s.out);
			const parse = (input, options, mode) => {
				if (input === missing) return missingExit;
				try {
					if (!isObject(input)) return fail$2(new InvalidType(ast, input, options));
					const props = compileMembers();
					const state = makeState(input, options, mode);
					if (options.onExcessProperty === "error") {
						const coveredKeys = indexCount ? new Set(expectedKeys) : expectedKeys;
						if (indexCount) state.indexKeys = ast.indexSignatures.map((index) => {
							const keys = getIndexSignatureKeys(input, index.parameter, options);
							for (const key of keys) coveredKeys.add(key);
							return keys;
						});
						for (const key of ownEnumerableKeys(input)) if (!coveredKeys.has(key)) {
							const unexpected = new UnexpectedKey(ast, input[key], options);
							const failure = addIssue(state, key, unexpected);
							if (failure) return failure;
						}
					} else if (recordRefinement) {
						const keys = Object.keys(input);
						for (let i = 0; i < keys.length; i++) {
							const key = keys[i];
							const value = input[key];
							if (value === missing) continue;
							if (recordRefinement(value)) {
								if (mode !== false) assignProperty(state.out, key, value);
							} else {
								const failure = invalidProperty(state, key, value, indexes[0].is.type);
								if (failure) return failure;
							}
						}
						return finish(state);
					}
					const concurrency = resolveConcurrency(options.concurrency);
					const fields = hasProperties ? concurrency === 1 ? parseProperties(state, props) : parsePropertiesConcurrent(state, props, { concurrency }) : void 0;
					return completeTraversal(state, fields && indexCount ? flatMapEager(fields, () => parseIndexes(state, concurrency) ?? void_) : fields ?? parseIndexes(state, concurrency), finish, parse);
				} catch (error) {
					return die(error);
				}
			};
			return parse;
		};
		if (indexCount) return makeObjectParser();
		let fallback;
		const resume = (snapshot, index, pending) => {
			const property = properties[index];
			return flatMap(exit(pending), (exit) => {
				const state = {
					...snapshot,
					out: { ...snapshot.out }
				};
				const terminal = stepProperty(state, property, exit);
				if (terminal) return terminal;
				const done = () => succeed(state.out);
				const eff = parseProperties(state, properties, index + 1);
				return eff ? flatMapEager(eff, done) : done();
			});
		};
		return (input, options, mode) => {
			if (input === missing) return missingExit;
			if (options.errors === "all" || options.onExcessProperty !== void 0 || isConcurrent(options)) return (fallback ??= makeObjectParser())(input, options);
			if (!isObject(input)) return fail$2(new InvalidType(ast, input, options));
			const props = compileMembers();
			const record = input;
			const out = mode === false ? void 0 : {};
			try {
				for (let index = 0; index < props.length; index++) {
					const property = props[index];
					const name = property.name;
					const hasKey = property.ownOnly ? Object.hasOwn(record, name) : name in record;
					if (!hasKey && mode !== void 0 && isOptional(property.type) && !property.type.encoding && !isSuspend(property.type) && (!out || !(name in out))) continue;
					let value = hasKey ? record[name] : missing;
					if (property.refinement && value !== missing) {
						if (!property.refinement(value)) return invalidProperty(makeState(record, options, mode, out), name, value, property.type);
					} else {
						const exit = property.parser(value, options, mode);
						if (!effectIsExit(exit)) return resume(makeState(record, options, mode, out), index, exit);
						if (!isSameExit(exit)) {
							if (exit._tag === "Success") value = exit[args];
							if (exit._tag === "Failure" || value === missing) {
								const terminal = stepProperty(makeState(record, options, mode, out), property, exit);
								if (terminal) return terminal;
								continue;
							}
						} else if (!hasKey) continue;
					}
					if (out) assignProperty(out, name, value);
				}
				return out ? succeed(out) : void_;
			} catch (error) {
				return die(error);
			}
		};
	}
	/** @internal */
	recur(recur, recurParameter = recur) {
		const props = mapOrSame(this.propertySignatures, (ps) => {
			const t = recur(ps.type);
			return t === ps.type ? ps : new PropertySignature(ps.name, t);
		});
		const indexes = mapOrSame(this.indexSignatures, (is) => {
			const p = recurParameter(is.parameter);
			const t = recur(is.type);
			return p === is.parameter && t === is.type ? is : new IndexSignature(p, t);
		});
		return props === this.propertySignatures && indexes === this.indexSignatures ? this : copy(this, {
			propertySignatures: props,
			indexSignatures: indexes,
			encoding: void 0
		});
	}
	/** @internal */
	flip(recur) {
		return flipChecks(this.recur(recur));
	}
	/** @internal */
	getExpected() {
		if (this.propertySignatures.length === 0 && this.indexSignatures.length === 0) return "object | array";
		return "object";
	}
};
function normalizeKey(key) {
	return typeof key === "number" ? globalThis.String(key) : key;
}
function isConcurrent(options) {
	return options.concurrency !== void 0 && resolveConcurrency(options.concurrency) !== 1;
}
function invalidProperty(s, key, value, type) {
	return addIssue(s, key, new InvalidType(type, value, s.options));
}
/** @internal */
function stepProperty(s, p, exit) {
	if (exit._tag === "Failure") return wrapPropertyKeyIssue(s, p.name, exit);
	if (isSameExit(exit)) return;
	const value = exit[args];
	if (value !== missing) {
		assignProperty(s.out, p.name, value);
		return;
	}
	delete s.out[p.name];
	if (!isOptional(p.type)) return addIssue(s, p.name, new MissingKey(p.type.context?.annotations));
}
const parsePropertiesOptions = {
	onItem(s, p) {
		if (!(p.ownOnly ? Object.hasOwn(s.input, p.name) : p.name in s.input)) return p.parser(missing, s.options);
		const value = s.input[p.name];
		assignProperty(s.out, p.name, value);
		return p.parser(value, s.options);
	},
	step: stepProperty
};
/** @internal */
const parseProperties = /*#__PURE__*/ iterateEager()(parsePropertiesOptions);
const parsePropertiesConcurrent = /*#__PURE__*/ iterateConcurrent()(parsePropertiesOptions);
function combineChecks(a, b) {
	if (!a) return b;
	if (!b) return a;
	return [...a, ...b];
}
const emptyChildren = [];
/** @internal */
function struct(fields, checks, annotations) {
	return new Objects(ownEnumerableKeys(fields).map((key) => {
		return new PropertySignature(key, fields[key].ast);
	}), emptyChildren, annotations, checks);
}
/** @internal */
function getAST(self) {
	return self.ast;
}
/** @internal */
function tuple(elements, checks) {
	return new Arrays(false, elements.map(getAST), emptyChildren, void 0, checks);
}
/** @internal */
function union(members, options, checks) {
	return new Union$1(members.map(getAST), options, void 0, checks);
}
function checkDuplicatePropertyNames(properties) {
	const seen = /* @__PURE__ */ new Set();
	for (const property of properties) {
		const name = property.name;
		const key = typeof name === "symbol" ? name : globalThis.String(name);
		if (seen.has(key)) throw new Error(`Duplicate identifier: ${formatPropertyKey(name)}. ts(2300)`);
		seen.add(key);
	}
	return properties;
}
/** @internal */
function structWithRest(ast, records) {
	if (ast.encoding || records.some((r) => r.encoding)) throw new Error("StructWithRest does not support encodings");
	let propertySignatures = ast.propertySignatures;
	let indexSignatures = ast.indexSignatures;
	let checks = ast.checks;
	for (const record of records) {
		propertySignatures = propertySignatures.concat(record.propertySignatures);
		indexSignatures = indexSignatures.concat(record.indexSignatures);
		checks = combineChecks(checks, record.checks);
	}
	return new Objects(checkDuplicatePropertyNames(propertySignatures), indexSignatures, void 0, checks);
}
/** @internal */
const toCandidate = /*#__PURE__*/ memoizeIdempotent((ast) => {
	while (true) {
		if (isSuspend(ast)) return unknown;
		const encoding = ast.encoding;
		if (!encoding) return ast.recur?.(toCandidate, identity) ?? ast;
		if (encoding.some((link) => link.transformation._tag === "Middleware" && link.transformation.decode !== identity)) return unknown;
		ast = encoding[encoding.length - 1].to;
	}
});
function getCandidateTypes(ast) {
	switch (ast._tag) {
		case "Null": return ["null"];
		case "Undefined": return ["undefined"];
		case "String":
		case "TemplateLiteral": return ["string"];
		case "Number": return ["number"];
		case "Boolean": return ["boolean"];
		case "Symbol":
		case "UniqueSymbol": return ["symbol"];
		case "BigInt": return ["bigint"];
		case "Arrays": return ["array"];
		case "ObjectKeyword": return [
			"object",
			"array",
			"function"
		];
		case "Objects": return ast.propertySignatures.length || ast.indexSignatures.length ? ["object"] : [
			"string",
			"number",
			"boolean",
			"symbol",
			"bigint",
			"object",
			"array",
			"function"
		];
		case "Enum": return Array.from(new Set(ast.enums.map(([, v]) => typeof v)));
		case "Literal": return [typeof ast.literal];
		case "Union": return Array.from(new Set(ast.types.flatMap(getCandidateTypes)));
		default: return [
			"null",
			"undefined",
			"string",
			"number",
			"boolean",
			"symbol",
			"bigint",
			"object",
			"array",
			"function"
		];
	}
}
function appendSentinel(out, key, type) {
	if (isOptional(type)) return;
	if (isLiteral(type)) out.push({
		key,
		literal: type.literal
	});
	else if (isUniqueSymbol(type)) out.push({
		key,
		literal: type.symbol
	});
}
/** @internal */
function collectSentinels(ast) {
	switch (ast._tag) {
		default: return [];
		case "Declaration": {
			const s = ast.annotations?.[SENTINELS_ANNOTATION_KEY];
			return Array.isArray(s) ? s : [];
		}
		case "Objects": {
			const out = [];
			ast.propertySignatures.forEach((ps) => appendSentinel(out, ps.name, ps.type));
			return out;
		}
		case "Arrays": {
			const out = [];
			ast.elements.forEach((element, i) => appendSentinel(out, i, element));
			return out;
		}
		case "Union": {
			if (ast.types.length === 0) return [];
			const members = ast.types.map((type) => collectSentinels(toCandidate(type)));
			return members[0].filter((s) => members.every((sentinels) => sentinels.some((o) => o.key === s.key && o.literal === s.literal)));
		}
		case "Suspend": return collectSentinels(ast.thunk());
	}
}
const candidateIndexCache = /*#__PURE__*/ new WeakMap();
const emptyCandidates = /*#__PURE__*/ Object.freeze([]);
function mergeCandidates(matches, fallback) {
	const out = [];
	let j = 0;
	for (const i of matches) {
		while (j < fallback.length && fallback[j] < i) out.push(fallback[j++]);
		out.push(i);
	}
	while (j < fallback.length) out.push(fallback[j++]);
	return out;
}
const getRuntimeType = (input) => input === null ? "null" : Array.isArray(input) ? "array" : typeof input;
const objectPrototypeKeys = /*#__PURE__*/ new Set(Reflect.ownKeys(Object.prototype)).add("__proto__");
/**
* Fields named after `Object.prototype` members must be own properties.
*
* @internal
*/
const requiresOwnProperty = (key) => objectPrototypeKeys.has(normalizeKey(key));
const hasPropertySignature = (input, key) => Object.hasOwn(input, key) || key in input && !requiresOwnProperty(key);
function matchSentinel(input, key, byValue, isConstructor) {
	if (!hasPropertySignature(input, key)) return;
	const value = input[key];
	if (!isConstructor || value !== void 0) return byValue.get(value) ?? null;
}
/** @internal */
function getCandidateIndex(types) {
	let index = candidateIndexCache.get(types);
	if (index) return index;
	let bySentinel;
	let sentinelCandidateCount = 0;
	let otherwise;
	let literalCandidates;
	let onlyLiterals = true;
	const literalOf = [];
	for (let i = 0; i < types.length; i++) {
		const a = types[i];
		const encoded = toCandidate(a);
		if (isNever(encoded)) continue;
		if (isLiteral(encoded) || isUniqueSymbol(encoded)) {
			literalCandidates ??= /* @__PURE__ */ new Map();
			const literal = isLiteral(encoded) ? encoded.literal : encoded.symbol;
			literalOf[i] = literal;
			let arr = literalCandidates.get(literal);
			if (!arr) literalCandidates.set(literal, arr = []);
			arr.push(i);
		} else onlyLiterals = false;
		const sentinels = collectSentinels(encoded);
		if (sentinels.length) {
			bySentinel ??= /* @__PURE__ */ new Map();
			sentinelCandidateCount++;
			for (const { key, literal } of sentinels) {
				let entry = bySentinel.get(key);
				if (!entry) bySentinel.set(key, entry = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Set()]);
				entry[1].add(i);
				let indexes = entry[0].get(literal);
				if (!indexes) entry[0].set(literal, indexes = /* @__PURE__ */ new Set());
				indexes.add(i);
			}
		} else {
			otherwise ??= {};
			const candidateTypes = getCandidateTypes(encoded);
			for (const t of candidateTypes) (otherwise[t] ??= []).push(i);
		}
	}
	const fallbacks = {};
	const getFallback = (type) => fallbacks[type] ??= Object.freeze(otherwise?.[type] ?? emptyCandidates);
	if (onlyLiterals && literalCandidates) {
		literalCandidates.forEach(Object.freeze);
		index = (input) => literalCandidates.get(input) ?? emptyCandidates;
	} else if (bySentinel?.size === 1 && !otherwise) {
		const [key, [byValue]] = bySentinel.entries().next().value;
		const candidates = /* @__PURE__ */ new Map();
		for (const [literal, indexes] of byValue) candidates.set(literal, Object.freeze(Array.from(indexes)));
		const all = Object.freeze(types.map((_, i) => i));
		index = (input, isConstructor) => {
			if (!isObjectKeyword(input)) return emptyCandidates;
			const match = matchSentinel(input, key, candidates, isConstructor);
			return match === void 0 && isConstructor ? all : match ?? emptyCandidates;
		};
	} else if (bySentinel) {
		let commonSentinel;
		for (const entry of bySentinel) if ((!commonSentinel || entry[1][0].size > commonSentinel[1][0].size) && entry[1][1].size === sentinelCandidateCount) commonSentinel = entry;
		index = (input, isConstructor) => {
			const runtimeType = getRuntimeType(input);
			if (!isObjectKeyword(input)) return getFallback(runtimeType);
			let direct;
			let directKey;
			if (commonSentinel) {
				const [key, [byValue]] = commonSentinel;
				const match = matchSentinel(input, key, byValue, isConstructor);
				if (match === null) return getFallback(runtimeType);
				if (match) {
					if (bySentinel.size === 1) return mergeCandidates(match, otherwise?.[runtimeType] ?? emptyCandidates);
					direct = match;
					directKey = key;
				}
			}
			const selected = new Set(direct ?? otherwise?.[runtimeType]);
			if (!direct) for (const [key, [byValue, all]] of bySentinel) {
				const match = matchSentinel(input, key, byValue, isConstructor);
				if (match) for (const i of match) selected.add(i);
				else if (match === void 0 && isConstructor) for (const i of all) selected.add(i);
			}
			for (const [key, [byValue, all]] of bySentinel) {
				if (key === directKey) continue;
				const match = matchSentinel(input, key, byValue, isConstructor);
				if (match !== void 0) {
					for (const i of selected) if (all.has(i) && !match?.has(i)) selected.delete(i);
				}
			}
			if (direct) return mergeCandidates(selected, otherwise?.[runtimeType] ?? emptyCandidates);
			return Array.from(selected).sort((a, b) => a - b);
		};
	} else {
		if (literalCandidates && otherwise) for (const type of Object.keys(otherwise)) otherwise[type] = otherwise[type].filter((i) => literalOf[i] === void 0);
		index = (input) => {
			const fallback = getFallback(getRuntimeType(input));
			const matches = literalCandidates?.get(input);
			return matches ? mergeCandidates(matches, fallback) : fallback;
		};
	}
	candidateIndexCache.set(types, index);
	return index;
}
/**
* Constructs a {@link Union}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Union$1 = class extends BaseNode {
	[TypeId$2] = TypeId$2;
	annotations;
	checks;
	encoding;
	context;
	_tag = "Union";
	types;
	options;
	encodingChecks;
	constructor(types, options, annotations, checks, encoding, context, encodingChecks) {
		super();
		this.annotations = annotations;
		this.checks = checks;
		this.encoding = encoding;
		this.context = context;
		this.types = types;
		this.options = options;
		this.encodingChecks = encodingChecks;
	}
	/** @internal */
	getParser(compile, compileField) {
		const ast = this;
		const isConstructor = compileField !== void 0;
		const parsers = [];
		const parser = (i) => parsers[i] ??= compile(ast.types[i]);
		let index;
		return (input, options) => {
			if (input === missing) return missingExit;
			const candidates = (index ??= getCandidateIndex(ast.types))(input, isConstructor);
			if (candidates.length === 0) return fail$2(new AnyOf(ast, [], input, options));
			if (candidates.length === 1) {
				const result = parser(candidates[0])(input, options);
				if (result._tag === "Success") return result;
				return effectIsExit(result) ? failSingleUnionCandidate(ast, result.cause, input, options) : catchSingleUnionCandidate(ast, result, input, options);
			}
			return parseUnionCandidates(ast, parser, candidates, input, options);
		};
	}
	/** @internal */
	recur(recur) {
		const types = mapOrSame(this.types, recur);
		return types === this.types ? this : copy(this, {
			types,
			encoding: void 0
		});
	}
	/** @internal */
	flip(recur) {
		return flipChecks(this.recur(recur));
	}
	/** @internal */
	matchPart(s, options) {
		for (const type of this.types) {
			const out = type.matchPart(s, options);
			if (out !== void 0) return out;
		}
	}
	/** @internal */
	getExpected(getExpected) {
		const expected = this.annotations?.expected;
		if (typeof expected === "string") return expected;
		if (this.types.length === 0) return "never";
		const types = this.types.map((type) => {
			const encoded = toEncoded$1(type);
			switch (encoded._tag) {
				case "Arrays": {
					const literals = encoded.elements.filter(isLiteral);
					if (literals.length > 0) return `${formatIsMutable(encoded.isMutable)}[ ${literals.map((e) => getExpected(e) + formatIsOptional(e.context?.isOptional)).join(", ")}, ... ]`;
					break;
				}
				case "Objects": {
					const literals = encoded.propertySignatures.filter((ps) => isLiteral(ps.type));
					if (literals.length > 0) return `{ ${literals.map((ps) => `${formatIsMutable(ps.type.context?.isMutable)}${formatPropertyKey(ps.name)}${formatIsOptional(ps.type.context?.isOptional)}: ${getExpected(ps.type)}`).join(", ")}, ... }`;
					break;
				}
			}
			return getExpected(encoded);
		});
		return Array.from(new Set(types)).join(" | ");
	}
};
function failSingleUnionCandidate(ast, cause, input, options) {
	const issue = getSchemaIssue(cause);
	if (!issue) return failCause(cause);
	return fail$3(new AnyOf(ast, [issue], input, options));
}
function catchSingleUnionCandidate(ast, result, input, options) {
	return catchCause(result, (cause) => failSingleUnionCandidate(ast, cause, input, options));
}
function parseUnionCandidates(ast, parser, candidates, input, options) {
	const state = {
		ast,
		parser,
		input,
		out: void 0,
		successes: ast.options?.mode === "oneOf" ? [] : void 0,
		issues: void 0,
		options
	};
	const eff = parseUnion(state, candidates);
	if (!eff) return state.out ?? finishUnion(state);
	return completeTraversal(state, eff, finishUnion, parseUnionCandidates.bind(null, ast, parser, candidates));
}
function finishUnion(state) {
	if (state.out) return isSameExit(state.out) ? succeed$3(state.input) : state.out;
	return fail$2(new AnyOf(state.ast, state.issues ?? [], state.input, state.options));
}
const parseUnion = /*#__PURE__*/ iterateEager()({
	onItem(s, i) {
		return s.parser(i)(s.input, s.options);
	},
	step(s, i, exit) {
		if (exit._tag === "Failure") {
			const issue = getSchemaIssue(exit.cause);
			if (issue === void 0) return exit;
			if (s.issues) s.issues.push(issue);
			else s.issues = [issue];
		} else {
			if (s.out && s.successes) {
				s.successes.push(s.ast.types[i]);
				return fail$3(new OneOf(s.ast, s.successes, s.input, s.options));
			}
			s.out = exit;
			if (s.successes) s.successes.push(s.ast.types[i]);
			else return void_;
		}
	}
});
const nonFiniteLiterals = /*#__PURE__*/ new Union$1([
	/*#__PURE__*/ new Literal$1("Infinity"),
	/*#__PURE__*/ new Literal$1("-Infinity"),
	/*#__PURE__*/ new Literal$1("NaN")
]);
function formatIsMutable(isMutable) {
	return isMutable ? "" : "readonly ";
}
function formatIsOptional(isOptional) {
	return isOptional ? "?" : "";
}
/**
* Constructs a {@link Suspend}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Suspend = class extends ASTNodeImpl {
	_tag = "Suspend";
	thunk;
	constructor(thunk, annotations, checks, encoding, context) {
		if (checks) throw new Error("Cannot add checks to Suspend");
		super(annotations, void 0, encoding, context);
		this.thunk = memoizeThunk(thunk);
	}
	/** @internal */
	getParser(compile) {
		let parser;
		return (input, options, mode) => (parser ??= compile(this.thunk()))(input, options, mode);
	}
	/** @internal */
	recur(recur) {
		return new Suspend(() => recur(this.thunk()), this.annotations, void 0, void 0, this.context);
	}
	/** @internal */
	getExpected(getExpected) {
		return getExpected(this.thunk());
	}
};
function memoizeThunk(thunk) {
	let ast;
	return () => ast ??= thunk();
}
/**
* Constructs a {@link Filter}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Filter = class extends Class$1 {
	_tag = "Filter";
	run;
	annotations;
	/**
	* Whether the parsing process should be aborted after this check has failed.
	*/
	aborted;
	constructor(run, annotations = void 0, 
	/**
	* Whether the parsing process should be aborted after this check has failed.
	*/
	aborted = false) {
		super();
		this.run = run;
		this.annotations = annotations;
		this.aborted = aborted;
	}
	annotate(annotations) {
		return new Filter(this.run, {
			...this.annotations,
			...annotations
		}, this.aborted);
	}
	abort() {
		return new Filter(this.run, this.annotations, true);
	}
	and(other, annotations) {
		return new FilterGroup([this, other], annotations);
	}
};
/**
* Constructs a {@link FilterGroup}.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const FilterGroup = class extends Class$1 {
	_tag = "FilterGroup";
	checks;
	annotations;
	constructor(checks, annotations = void 0) {
		super();
		this.checks = checks;
		this.annotations = annotations;
	}
	annotate(annotations) {
		return new FilterGroup(this.checks, {
			...this.annotations,
			...annotations
		});
	}
	and(other, annotations) {
		return new FilterGroup([this, other], annotations);
	}
};
/** @internal */
function makeFilter$1(filter, annotations, aborted = false) {
	return new Filter((input, ast, options) => normalizeFilterOutput(ast, filter(input, ast, options), input, options), annotations, aborted);
}
/** @internal */
function isFinite(annotations) {
	return new Filter((n, _, options) => fromBoolean(globalThis.Number.isFinite(n), n, options), {
		expected: "a finite number",
		representation: {
			id: "effect/schema/isFinite",
			payload: null
		},
		toJsonSchema: () => ({ type: "number" }),
		arbitraryConstraint: { number: "finite" },
		...annotations
	});
}
/** @internal */
const finite = /*#__PURE__*/ appendChecks(number, [/*#__PURE__*/ isFinite()]);
const numberToJson = /*#__PURE__*/ new Link(/*#__PURE__*/ new Union$1([finite, nonFiniteLiterals]), /*#__PURE__*/ new Transformation(/*#__PURE__*/ Number$3(), /*#__PURE__*/ transform$1((n) => globalThis.Number.isFinite(n) ? n : globalThis.String(n))));
/**
* Creates a {@link Filter} that validates strings by running `RegExp.test`.
*
* **When to use**
*
* Use when string validation should be represented as a schema `Filter` backed
* by a regular expression.
*
* **Details**
*
* The filter can be used with `Schema.check` or attached directly to a
* `String` AST node through checks. The regular expression is cloned and its
* `lastIndex` is reset before each test, so global and sticky expressions are
* deterministic and the provided regular expression is not mutated. The
* regular expression source is stored in annotations for serialization and
* arbitrary generation.
*
* **Gotchas**
*
* Arbitrary metadata preserves both `regExp.source` and `regExp.flags`.
* Implementations that cannot consume all flags may still use the source as a
* generation hint because the Schema filter validates every generated value.
* JSON Schema has no way to carry JavaScript regular-expression flags. Unless
* annotations provide `toJsonSchema`, the RegExp constraint is omitted from
* JSON Schema export.
*
* **Example** (Validating an email pattern)
*
* ```ts import.meta.vitest
* import { SchemaAST } from "effect"
*
* const emailFilter = SchemaAST.isPattern(/^[^@]+@[^@]+$/)
* emailFilter.run("alice@example.com", SchemaAST.string, {}) // => undefined
* emailFilter.run("invalid", SchemaAST.string, {})?._tag // => "InvalidValue"
* ```
*
* @see {@link Filter}
* @stability stable
* @category constructors
* @since 4.0.0
*/
function isPattern$1(regExp, annotations) {
	const copy = new globalThis.RegExp(regExp);
	const payload = {
		source: copy.source,
		flags: copy.flags
	};
	return new Filter((s, _, options) => {
		copy.lastIndex = 0;
		return fromBoolean(copy.test(s), s, options);
	}, {
		expected: `a string matching the RegExp ${payload.source}`,
		representation: {
			id: "effect/schema/isPattern",
			payload
		},
		toJsonSchema: () => [{}, true],
		arbitraryConstraint: { patterns: [payload] },
		...annotations
	});
}
const bodyOwners = /*#__PURE__*/ new WeakMap();
function copy(ast, changes) {
	return Object.assign(Object.create(Object.getPrototypeOf(ast)), ast, changes);
}
function copyBody(ast, changes) {
	const out = copy(ast, changes);
	bodyOwners.set(out, getContextOwner(ast));
	return out;
}
/** @internal */
function getContextOwner(ast) {
	const existing = bodyOwners.get(ast);
	if (existing !== void 0) return existing;
	if (ast.encoding === void 0) return ast;
	const owner = copy(ast, { encoding: void 0 });
	bodyOwners.set(ast, owner);
	return owner;
}
/** @internal */
function replaceEncoding(ast, encoding) {
	return ast.encoding === encoding ? ast : copyBody(ast, { encoding });
}
/** @internal */
function replaceContext(ast, context) {
	if (ast.context === context) return ast;
	const owner = getContextOwner(ast);
	if (owner.context === context && owner.encoding === ast.encoding) return owner;
	return copyBody(ast, { context });
}
/** @internal */
function getLastEncoding(ast) {
	return ast.encoding ? getLastEncoding(ast.encoding[ast.encoding.length - 1].to) : ast;
}
/** @internal */
function annotate(ast, annotations) {
	if (ast.checks) return replaceChecks(ast, mapLast(ast.checks, (check) => check.annotate(annotations)));
	return copy(ast, { annotations: {
		...ast.annotations,
		...annotations
	} });
}
/** @internal */
function replaceChecks(ast, checks) {
	if (ast._tag === "Suspend" && checks) throw new Error("Cannot add checks to Suspend");
	if (ast.checks === checks) return ast;
	return copy(ast, { checks });
}
/** @internal */
function appendChecks(ast, checks) {
	return replaceChecks(ast, combineChecks(ast.checks, checks));
}
/** @internal */
function mapLink(link, f) {
	const to = f(link.to);
	return to === link.to ? link : new Link(to, link.transformation);
}
function mapLast(items, f) {
	const last = items[items.length - 1];
	const out = f(last);
	if (last === out) return items;
	const copy = [...items];
	copy[copy.length - 1] = out;
	return copy;
}
function updateLastLink(encoding, f) {
	return mapLast(encoding, (link) => mapLink(link, f));
}
/** @internal */
function applyToLastLink(f) {
	return (ast) => ast.encoding ? replaceEncoding(ast, updateLastLink(ast.encoding, f)) : ast;
}
/** @internal */
function replaceContextLastLink(ast, context) {
	return applyToLastLink((ast) => replaceContext(ast, context))(ast);
}
/** @internal */
function applyToSelfOrLastLinkEncoding(f) {
	function out(ast) {
		return ast.encoding ? replaceEncoding(ast, updateLastLink(ast.encoding, out)) : f(ast);
	}
	return memoize(out);
}
/** @internal */
function applyToSelfOrLastLinkEncodingIdempotent(f, options) {
	function out(ast) {
		if (ast.encoding) {
			const last = ast.encoding[ast.encoding.length - 1];
			return options?.stopAt?.(last) ? ast : replaceEncoding(ast, updateLastLink(ast.encoding, out));
		}
		return f(ast);
	}
	return memoizeIdempotent(out);
}
function appendTransformation(from, transformation, to) {
	const link = new Link(from, transformation);
	return replaceEncoding(to, to.encoding ? [...to.encoding, link] : [link]);
}
function mapOrSame(as, f) {
	let out;
	for (let i = 0; i < as.length; i++) {
		const a = as[i];
		const fa = f(a);
		if (out) out[i] = fa;
		else if (fa !== a) {
			out = new Array(as.length);
			for (let j = 0; j < i; j++) out[j] = as[j];
			out[i] = fa;
		}
	}
	return out ?? as;
}
function updateContext(ast, flag, encoding = ast.encoding, constructorDefault = ast.context?.constructorDefault, annotations = ast.context?.annotations) {
	const previous = ast.context;
	return copyBody(ast, {
		context: new Context(flag === "isOptional" || !!previous?.isOptional, flag === "isMutable" || !!previous?.isMutable, constructorDefault, annotations),
		encoding
	});
}
function setContextFlag(key) {
	const set = memoize((ast) => {
		const encoding = ast.encoding && updateLastLink(ast.encoding, set);
		return ast.context?.[key] ? replaceEncoding(ast, encoding) : updateContext(ast, key, encoding);
	});
	return set;
}
/** @internal */
function annotateKey(ast, annotations) {
	return updateContext(ast, void 0, void 0, void 0, ast.context ? {
		...ast.context.annotations,
		...annotations
	} : annotations);
}
/** @internal */
const optionalKey$1 = /*#__PURE__*/ setContextFlag("isOptional");
/** @internal */
const optional$1 = /*#__PURE__*/ memoize((ast) => optionalKey$1(new Union$1([ast, undefined_])));
/** @internal */
function tag$1(inner) {
	const context = new Context(false, false, succeed$3(inner.literal));
	const out = new Literal$1(inner.literal, void 0, void 0, void 0, context);
	bodyOwners.set(out, inner);
	return out;
}
/** @internal */
function withConstructorDefault$1(ast, defaultValue) {
	return updateContext(ast, void 0, void 0, defaultValue);
}
/**
* Attaches a `Transformation` to the `to` AST, making it decode from the
* `from` AST and encode back to it.
*
* **Details**
*
* This is the low-level primitive behind `Schema.decodeTo`. It appends a
* {@link Link} to the `to` node's encoding chain.
*
* - Returns a new AST with the same type as `to`.
*
* @see {@link Link}
* @see {@link Encoding}
* @see {@link flip}
* @stability stable
* @category transforming
* @since 4.0.0
*/
function decodeTo$1(from, to, transformation) {
	return appendTransformation(from, transformation, to);
}
/** @internal */
function record(key, value) {
	if (key._tag !== "Union" && isIndexSignatureParameterSide(key, false)) return new Objects([], [new IndexSignature(key, value)]);
	const literals = [];
	const parameters = [];
	function addLiteral(literal) {
		if (!literals.includes(literal)) literals.push(literal);
	}
	function go(ast) {
		switch (ast._tag) {
			case "Literal":
				if (isPropertyKey(ast.literal)) addLiteral(ast.literal);
				return;
			case "UniqueSymbol":
				addLiteral(ast.symbol);
				return;
			case "Enum":
				for (const [, value] of ast.enums) addLiteral(value);
				return;
			case "Never": return;
			case "Union":
				for (let i = 0; i < ast.types.length; i++) go(ast.types[i]);
				return;
			default: parameters.push(ast);
		}
	}
	go(key);
	return new Objects(checkDuplicatePropertyNames(literals.map((literal) => new PropertySignature(literal, value))), parameters.map((parameter) => new IndexSignature(parameter, value)));
}
/**
* Returns `true` if the AST node represents an optional property.
*
* **Details**
*
* Checks `ast.context?.isOptional`. Defaults to `false` when no
* {@link Context} is set.
*
* @see `Schema.optionalKey`
* @see {@link Context}
* @stability stable
* @category predicates
* @since 4.0.0
*/
function isOptional(ast) {
	return ast.context?.isOptional ?? false;
}
function isStructuralCheck(check) {
	return check.annotations?.["~structural"] === true || check._tag === "FilterGroup" && check.checks.every(isStructuralCheck);
}
function extractStructuralChecks(checks) {
	function extract(check) {
		if (isStructuralCheck(check)) return [check];
		return check._tag === "FilterGroup" ? check.checks.flatMap(extract) : [];
	}
	const out = checks.flatMap(extract);
	return isArrayNonEmpty(out) ? out : void 0;
}
function everyNode(root, predicate, proven) {
	const nodes = /* @__PURE__ */ new Set([root]);
	for (const ast of nodes) {
		if (proven?.has(ast)) continue;
		if (!predicate(ast)) return false;
		if (!isSuspend(ast) && "recur" in ast) ast.recur(visit);
	}
	if (proven) for (const ast of nodes) proven.add(ast);
	return true;
	function visit(child) {
		nodes.add(child);
		return child;
	}
}
const preservesShape = /*#__PURE__*/ new WeakSet();
function projectChecks(ast, checks) {
	const structural = isArrays(ast) || isObjects(ast) || isDeclaration(ast) && ast.typeParameters.length > 0;
	if (structural && checks.every(isStructuralCheck) || everyNode(ast, (node) => !node.encoding && !isSuspend(node), preservesShape)) return checks;
	if (structural) return extractStructuralChecks(checks);
}
function hasDirectionalParser(ast) {
	return isDeclaration(ast) && ast.encodingRun !== void 0 && ast.encodingRun !== ast.run;
}
function canReuse(root, edge) {
	function same(ast) {
		if (isSuspend(ast)) return ast.thunk === edge;
		return !hasDirectionalParser(ast) && !("encodingChecks" in ast && ast.checks && projectChecks(ast, ast.checks) !== ast.checks);
	}
	return everyNode(root, same);
}
const types = /*#__PURE__*/ new WeakMap();
const reversed = /*#__PURE__*/ new WeakMap();
const encoded = /*#__PURE__*/ new WeakSet();
const reprojected = /*#__PURE__*/ new WeakSet();
const flippedFrom = /*#__PURE__*/ new WeakMap();
const flippedThunks = /*#__PURE__*/ new WeakMap();
/**
* Strips all encoding transformations from an AST, returning the decoded
* (type-level) representation.
*
* **Details**
*
* - Memoized: same input reference → same output reference.
* - Recursively walks into composite nodes ({@link Arrays}, {@link Objects},
*   {@link Union}, {@link Suspend}).
*
* **Example** (Getting the type AST)
*
* ```ts import.meta.vitest
* import { Schema, SchemaAST } from "effect"
*
* const schema = Schema.NumberFromString
* const typeAst = SchemaAST.toType(schema.ast)
* typeAst._tag // => "Number"
* ```
*
* @see {@link toEncoded}
* @see {@link flip}
* @stability stable
* @category transforming
* @since 4.0.0
*/
const toType$1 = (ast) => flippedFrom.has(ast) ? toFlippedType(ast) : stripEncoding(ast);
const toFlippedType = /*#__PURE__*/ memoize((ast) => {
	const source = flippedFrom.get(ast);
	if (source && encoded.has(source)) return source;
	const out = stripEncoding(ast);
	if (source) encoded.add(out);
	return out;
});
function stripEncoding(ast) {
	const cached = types.get(ast);
	if (cached) return cached;
	const source = flippedFrom.get(ast);
	const wasProjected = source && types.get(source) === source;
	const out = source && reversed.get(source) || projectType(ast);
	if (wasProjected) reversed.set(source, out);
	types.set(ast, out);
	if (out !== ast) types.set(out, out);
	return out;
}
function projectOwner(ast, project) {
	const owner = getContextOwner(ast);
	if (owner !== ast) {
		const out = project(owner);
		return out === owner && !ast.encoding ? ast : replaceContext(out, ast.context);
	}
}
function projectType(ast) {
	const owned = projectOwner(ast, stripEncoding);
	if (owned) return owned;
	if (isSuspend(ast)) return flippedThunks.get(ast.thunk)?.project(ast) ?? ast.recur(stripEncoding);
	const type = "recur" in ast ? ast.recur(stripEncoding) : ast;
	if ("encodingChecks" in type && type.encodingChecks) return copy(type, {
		encodingChecks: void 0,
		checks: combineChecks(projectChecks(ast, type.encodingChecks), type.checks)
	});
	return type === ast && hasDirectionalParser(type) && flippedFrom.has(ast) ? copy(type, {}) : type;
}
/**
* Returns the encoded (wire-format) AST by flipping and then stripping
* encodings.
*
* **Details**
*
* Equivalent to `toType(flip(ast))`. This gives you the AST that describes
* the shape of the serialized/encoded data.
*
* - Memoized: same input reference → same output reference.
*
* **Example** (Getting the encoded AST)
*
* ```ts import.meta.vitest
* import { Schema, SchemaAST } from "effect"
*
* const schema = Schema.NumberFromString
* const encodedAst = SchemaAST.toEncoded(schema.ast)
* encodedAst._tag // => "String"
* ```
*
* @see {@link toType}
* @see {@link flip}
* @stability stable
* @category transforming
* @since 4.0.0
*/
const toEncoded$1 = (ast) => toType$1(flip$1(ast));
function flipEncoding(ast, encoding) {
	let from = replaceEncoding(ast, void 0);
	const reversed = encoding.map((link) => {
		const out = new Link(flip$1(from), link.transformation.flip());
		from = link.to;
		return out;
	}).reverse();
	const to = flip$1(from);
	return replaceEncoding(to, to.encoding ? [...to.encoding, ...reversed] : reversed);
}
/**
* Swaps the decode and encode directions of an AST's {@link Encoding} chain.
*
* **Details**
*
* After flipping, what was decoding becomes encoding and vice versa. This is
* the core operation behind `Schema.encodeEffect` — encoding a value is decoding
* with a flipped SchemaAST.
*
* - Memoized: same input reference → same output reference.
* - Recursively walks composite nodes.
*
* @see {@link toType}
* @see {@link toEncoded}
* @stability stable
* @category transforming
* @since 4.0.0
*/
const flip$1 = /*#__PURE__*/ memoize((ast) => {
	const out = flipAST(ast);
	if (out !== ast) flippedFrom.set(out, ast);
	return out;
});
function flipAST(ast) {
	if (ast.encoding) return flipEncoding(ast, ast.encoding);
	const owned = projectOwner(ast, flip$1);
	if (owned) return owned;
	if (isSuspend(ast)) {
		const previous = flippedThunks.get(ast.thunk);
		if (previous) return copy(ast, { thunk: previous.source.thunk });
		const flipped = ast.recur(flip$1);
		flippedThunks.set(flipped.thunk, {
			source: ast,
			project(node) {
				const thunk = memoizeThunk(() => reverseBody(ast.thunk(), thunk));
				return copy(node, { thunk });
			}
		});
		return flipped;
	}
	return "flip" in ast ? ast.flip(flip$1) : ast;
}
function reverseBody(body, edge) {
	if (types.get(body) !== body) return stripEncoding(flip$1(body));
	const existing = reversed.get(body);
	if (existing) return existing;
	if (canReuse(body, edge)) {
		reversed.set(body, body);
		return body;
	}
	const out = stripEncoding(flip$1(body));
	if (reprojected.has(body) && !reversed.has(out)) reversed.set(out, body);
	reprojected.add(out);
	return out;
}
function fromConst(ast, value) {
	const succeed$4 = succeed(value);
	return (input, options) => {
		if (input === missing) return missingExit;
		if (input === value) return succeed$4;
		return fail$2(new InvalidType(ast, input, options));
	};
}
const refinements = /*#__PURE__*/ new WeakMap();
function fromRefinement(ast, refinement) {
	const parser = (input, options) => {
		if (input === missing) return missingExit;
		if (refinement(input)) return sameExit;
		return fail$2(new InvalidType(ast, input, options));
	};
	refinements.set(parser, refinement);
	return parser;
}
const templateNumberPrefix = /*#__PURE__*/ new globalThis.RegExp(FINITE_PATTERN, "y");
function segmentTemplateLiteralParts(ast, input, options) {
	const parts = ast.encodedParts;
	const literals = ast.literals;
	const inputLength = input.length;
	for (const literal of literals) if (literal && !input.includes(literal)) return void 0;
	if (ast.suffixLengths[0] > inputLength) return void 0;
	const out = new Array(parts.length);
	let failures;
	let untried;
	let attemptsLeft = parts.length * 2;
	function canMatch() {
		if (--attemptsLeft < 0 && parts.some((part) => part.checks || part._tag !== "String" && part._tag !== "Number" && part._tag !== "Literal")) attemptsLeft = 1e400;
		return attemptsLeft >= 0;
	}
	function go(i, pos) {
		if (i === parts.length) return pos === inputLength;
		if (failures?.has(i * (inputLength + 1) + pos)) return false;
		const part = parts[i];
		const anyString = part._tag === "String" && !part.checks;
		if (part._tag === "Literal") {
			const s = literals[i];
			if (input.startsWith(s, pos) && go(i + 1, pos + s.length)) {
				out[i] = s;
				return true;
			}
		} else if (i === parts.length - 1) {
			const s = input.slice(pos);
			if (anyString || canMatch() && part.matchPart(s, options) !== void 0) {
				out[i] = s;
				return true;
			}
		} else {
			let maximumEnd = inputLength - ast.suffixLengths[i + 1];
			if (part._tag === "Number" && parts[i + 1]._tag === "String" && part.getPrefixEnd) {
				if (!canMatch()) return false;
				maximumEnd = Math.min(maximumEnd, part.getPrefixEnd(input, pos));
			}
			const anchor = literals[i + 1];
			let end = (anyString ? untried?.[i] : void 0) ?? (anchor === void 0 ? maximumEnd : input.lastIndexOf(anchor, maximumEnd));
			while (end >= pos && attemptsLeft >= 0) {
				if ((anyString || canMatch() && part.matchPart(input.slice(pos, end), options) !== void 0) && go(i + 1, end)) {
					out[i] = input.slice(pos, end);
					return true;
				}
				end = end === 0 || anchor === void 0 ? end - 1 : input.lastIndexOf(anchor, end - 1);
			}
			if (anyString) (untried ??= [])[i] = end;
		}
		failures ??= /* @__PURE__ */ new Set();
		failures.add(i * (inputLength + 1) + pos);
		return false;
	}
	if (go(0, 0)) return out;
	if (attemptsLeft < 0) return segment(makeSteps(ast), input);
}
/** @internal */
const parameterFromPropertyKey = /*#__PURE__*/ applyToSelfOrLastLinkEncodingIdempotent((ast) => {
	switch (ast._tag) {
		default: return ast;
		case "Number": return ast.toCodecStringTree();
		case "Union": return ast.recur(parameterFromPropertyKey);
	}
});
/** @internal */
const parameterFromString = /*#__PURE__*/ applyToSelfOrLastLinkEncodingIdempotent((ast) => {
	switch (ast._tag) {
		default: return ast;
		case "Symbol":
		case "UniqueSymbol": return ast.toCodecStringTree();
		case "Union": return ast.recur(parameterFromString);
	}
});
const plainPartFromString = /*#__PURE__*/ memoize((part) => {
	if ("toCodecStringTree" in part) return part.toCodecStringTree();
	return "recur" in part ? part.recur(plainPartFromString) : part;
});
const isStringFiniteRegExp = /*#__PURE__*/ new globalThis.RegExp(`^${FINITE_PATTERN}$`);
const isStringNumberRegExp = /*#__PURE__*/ new globalThis.RegExp(`^(?:${FINITE_PATTERN}|Infinity|-Infinity|NaN)$`);
/** @internal */
function isStringFinite(annotations) {
	return isPattern$1(isStringFiniteRegExp, {
		expected: "a string representing a finite number",
		representation: {
			id: "effect/schema/isStringFinite",
			payload: null
		},
		toJsonSchema: () => ({ pattern: isStringFiniteRegExp.source }),
		...annotations
	});
}
const finiteString = /*#__PURE__*/ appendChecks(string, [/*#__PURE__*/ isStringFinite()]);
const finiteToString = /*#__PURE__*/ new Link(finiteString, numberFromString);
const numberToString = /*#__PURE__*/ new Link(/*#__PURE__*/ new Union$1([finiteString, nonFiniteLiterals]), numberFromString);
const isStringBigIntRegExp = /*#__PURE__*/ new globalThis.RegExp(`^-?\\d+$`);
/** @internal */
function isStringBigInt(annotations) {
	return isPattern$1(isStringBigIntRegExp, {
		expected: "a string representing a bigint",
		representation: {
			id: "effect/schema/isStringBigInt",
			payload: null
		},
		toJsonSchema: () => ({ pattern: isStringBigIntRegExp.source }),
		...annotations
	});
}
/** @internal */
const bigIntString = /*#__PURE__*/ appendChecks(string, [/*#__PURE__*/ isStringBigInt({ expected: "a string representing a bigint" })]);
const bigIntToString = /*#__PURE__*/ new Link(bigIntString, bigintFromString);
/** @internal */
function collectIssues(checks, value, issues, ast, options) {
	for (let i = 0; i < checks.length; i++) {
		const check = checks[i];
		if (check._tag === "FilterGroup") {
			issues = collectIssues(check.checks, value, issues, ast, options);
			if (issues && (options.errors !== "all" || issues[issues.length - 1].filter.aborted)) return issues;
		} else {
			const issue = check.run(value, ast, options);
			if (issue) {
				const filter = new Filter$1(check, issue, value, options);
				if (issues) issues.push(filter);
				else issues = [filter];
				if (options.errors !== "all" || check.aborted) return issues;
			}
		}
	}
	return issues;
}
/** @internal */
function getConstructorDescriptor(ast) {
	if (!isDeclaration(ast)) return void 0;
	const getDescriptor = ast.annotations?.[CONSTRUCTOR_ANNOTATION_KEY];
	return isFunction(getDescriptor) ? getDescriptor(ast.typeParameters) : void 0;
}
/**
* Returns the `description` annotation from the AST node, if set.
*
* @see {@link resolve}
* @see {@link resolveTitle}
* @see {@link resolveIdentifier}
*
* @stability stable
* @category annotations
* @since 4.0.0
*/
const resolveDescription = resolveDescription$1;
function isJsonLeaf(u) {
	return u === null || typeof u === "string" || typeof u === "boolean" || typeof u === "number" && globalThis.Number.isFinite(u);
}
function isStringTreeLeaf(u) {
	return u === void 0 || typeof u === "string";
}
function isTree(u, isLeaf) {
	const cache = /* @__PURE__ */ new WeakMap();
	const stack = [];
	outer: while (true) {
		if (typeof u !== "object" || u === null) {
			if (!isLeaf(u)) return false;
		} else {
			const value = u;
			const cached = cache.get(value);
			if (cached === false) return false;
			if (cached === void 0) {
				const isArray = Array.isArray(value);
				if (!isArray) {
					const prototype = Object.getPrototypeOf(value);
					if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) return false;
				}
				cache.set(value, false);
				stack.push({
					value,
					keys: isArray ? value.length : Object.keys(value),
					index: 0
				});
			}
		}
		while (stack.length > 0) {
			const frame = stack[stack.length - 1];
			const keys = frame.keys;
			if (typeof keys === "number") {
				if (frame.index < keys) {
					u = frame.value[frame.index++];
					continue outer;
				}
			} else if (frame.index < keys.length) {
				u = frame.value[keys[frame.index++]];
				continue outer;
			}
			cache.set(frame.value, true);
			stack.pop();
		}
		return true;
	}
}
/**
* Returns true if the value is a JSON value.
*
* When a cyclic reference is detected, returns false.
*
* @internal
*/
function isJson(u) {
	return isTree(u, isJsonLeaf);
}
/** @internal */
const Json$1 = /*#__PURE__*/ new Declaration([], () => (input, ast, options) => isJson(input) ? sameExit : fail$2(new InvalidType(ast, input, options)), {
	representation: {
		id: "effect/schema/Json",
		payload: null
	},
	expected: "JSON value",
	toCodecJson: () => void 0,
	toCodecStringTree: () => unknownToStringTree
});
/** @internal */
const unknownToJson = /*#__PURE__*/ new Link(Json$1, /*#__PURE__*/ passthrough$1());
/** @internal */
const objectKeywordToJson = /*#__PURE__*/ new Link(/*#__PURE__*/ new Union$1([/*#__PURE__*/ new Arrays(false, [], [Json$1]), /*#__PURE__*/ new Objects([], [/*#__PURE__*/ new IndexSignature(string, Json$1)])]), /*#__PURE__*/ passthrough$1());
/**
* Returns true if the value is a StringTree value.
*
* When a cyclic reference is detected, returns false.
*
* @internal
*/
function isStringTree(u) {
	return isTree(u, isStringTreeLeaf);
}
const StringTree = /*#__PURE__*/ new Declaration([], () => (input, ast, options) => isStringTree(input) ? sameExit : fail$2(new InvalidType(ast, input, options)), {
	expected: "StringTree",
	toCodecStringTree: () => void 0
});
/** @internal */
const unknownToStringTree = /*#__PURE__*/ new Link(StringTree, /*#__PURE__*/ passthrough$1());

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/interpreter.js
const passthrough = (result, current) => isSameExit(result) ? succeed(current) : result;
function fromGetter(apply) {
	return (result, current, options) => {
		try {
			if (isSameExit(result)) return apply(current, options);
			if (effectIsExit(result)) return result._tag === "Failure" ? result : apply(result.value, options);
			return flatMap(result, (value) => apply(value, options));
		} catch (error) {
			return die(error);
		}
	};
}
function compileTransformation({ transformation }) {
	if (transformation._tag === "Middleware") return (result, current, options) => {
		try {
			const wrapped = isSameExit(result) ? succeed(toOption(current)) : mapEager(result, toOption);
			return fromOptionalEffect(transformation.decode(wrapped, options));
		} catch (error) {
			return die(error);
		}
	};
	const getter = transformation.decode;
	switch (getter._tag) {
		case "Passthrough": return passthrough;
		case "Transform": return fromGetter((value) => value === missing ? missingExit : succeed(getter.transform(value)));
		case "TransformOptional": return fromGetter((value) => fromOptionExit(getter.transform(toOption(value))));
		case "TransformEffect": return fromGetter((value, options) => value === missing ? missingExit : getter.transform(value, options));
		case "TransformOptionalEffect": return fromGetter((value, options) => fromOptionalEffect(getter.transform(toOption(value), options)));
	}
}
const fromOptionalEffect = (effect) => flatMapEager(effect, fromOptionExit);
/** @internal */
const wrapEncoding = (ast, input, options, effect, mode) => (mode || mapError)(effect, (issue) => new Encoding(ast, issue, input, options));
function makeConstructorParser(descriptor, compile) {
	const transform = compileTransformation(descriptor.link);
	let sourceParser;
	return (input, options) => {
		if (input === missing) return missingExit;
		if (descriptor.isConstructed(input)) return sameExit;
		const result = (sourceParser ??= compile(descriptor.link.to))(input, options);
		return transform(result, input, options);
	};
}
function parsePending(result, parser, options) {
	return flatMapEager(result, (value) => passthrough(parser(value, options), value, options));
}
function parseTransformed(ast, input, options, result, parser, mode) {
	if (effectIsExit(result) && result._tag === "Success") {
		const local = parser(result[args], options);
		return isSameExit(local) ? result : local;
	}
	return parsePending(wrapEncoding(ast, input, options, result, mode), parser, options);
}
/** @internal */
function compileField(ast, compile) {
	const parser = compile(ast);
	const defaultValue = ast.context?.constructorDefault;
	if (defaultValue === void 0) return parser;
	return (input, options) => input === missing || input === void 0 ? parseTransformed(ast, input, options, defaultValue, parser) : parser(input, options);
}
/** @internal */
function compile(ast, compile, compileField, base, specialize) {
	if (ast._tag === "Declaration") for (const parameter of ast.typeParameters) compile(parameter);
	const descriptor = compileField ? getConstructorDescriptor(ast) : void 0;
	const parser = descriptor ? makeConstructorParser(descriptor, compile) : base ?? ast.getParser(compile, compileField);
	const checks = ast.checks;
	const links = ast.encoding;
	const encodingChecks = ast.encodingChecks;
	if (!links && !checks && !encodingChecks) return parser;
	let encodingParsers;
	const singleCheck = !encodingChecks && checks?.length === 1 && checks[0]._tag === "Filter" ? checks[0] : void 0;
	const validate = singleCheck ? (_, value, options) => {
		if (value === missing) return;
		const issue = singleCheck.run(value, ast, options);
		if (!issue) return;
		const filter = new Filter$1(singleCheck, issue, value, options);
		return fail$2(new Composite(ast, [filter], value, options));
	} : (input, value, options) => {
		if (value === missing) return;
		if (encodingChecks && input !== missing) {
			const issues = collectIssues(encodingChecks, input, void 0, ast, options);
			if (issues) return fail$2(new Composite(ast, issues, input, options));
		}
		if (checks) {
			const issues = collectIssues(checks, value, void 0, ast, options);
			if (issues) return fail$2(new Composite(ast, issues, value, options));
		}
	};
	const parseChecks = checks || encodingChecks ? (input, options) => {
		const result = parser(input, options);
		try {
			if (options.disableChecks) return result;
			if (result === sameExit) return validate(input, input, options) ?? result;
			if (!effectIsExit(result)) return flatMap(result, (value) => validate(input, value, options) ?? succeed$3(value));
			return result._tag === "Failure" ? result : validate(input, isSameExit(result) ? input : result.value, options) ?? result;
		} catch (error) {
			return die(error);
		}
	} : parser;
	const parseLocal = specialize === void 0 ? parseChecks : specialize(parseChecks);
	if (!links) return parseLocal;
	const transformations = links.map(compileTransformation);
	return (input, options, mode) => {
		const parsers = encodingParsers ??= links.map((link) => compile(link.to));
		let current = input;
		let result = parsers[parsers.length - 1](input, options);
		for (let i = links.length - 1; i > 0; i--) {
			const next = parsers[i - 1];
			const transformation = transformations[i];
			if (result === sameExit && transformation === passthrough) {
				result = next(current, options);
				continue;
			}
			result = transformation(result, current, options);
			if (result._tag === "Success") {
				current = result[args];
				result = next(current, options);
			} else result = parsePending(result, next, options);
		}
		return parseTransformed(ast, input, options, transformations[0](result, current, options), parseLocal, mode);
	};
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/compilerRegistry.js
/** @internal */
const invalid = /*#__PURE__*/ Symbol();
const cache = /*#__PURE__*/ new WeakMap();
let compiler;
/** @internal */
let compilerAdaptersEnabled = false;
/** @internal */
let hasCustomDecoders = false;
const decodeChild = (ast) => compilerAdaptersEnabled ? lazyParser(resolve, ast, "parser") : resolve(ast).parser;
const makeChild = (ast) => compilerAdaptersEnabled ? lazyParser(resolve, ast, "makeEffect") : resolve(ast).makeEffect;
const makeField = (ast) => compileField(ast, makeChild);
var InterpretedEntry = class {
	ast;
	constructor(ast) {
		this.ast = ast;
	}
	get decodeEffect() {
		return this.cachedDecodeEffect ??= compile(this.ast, decodeChild);
	}
	get parser() {
		return this.decodeEffect;
	}
	get makeEffect() {
		return this.cachedMakeEffect ??= compile(this.ast, makeChild, makeField);
	}
};
var CompilerEntry = class extends InterpretedEntry {
	compiled;
	resolve;
	constructor(ast, compiled, resolve) {
		super(ast);
		this.compiled = compiled;
		this.resolve = resolve;
	}
	save(key, value) {
		Object.defineProperty(this, key, { value });
		return value;
	}
	operation(key) {
		const compiled = this.compiled;
		return typeof compiled === "function" ? compiled(this.ast, this.resolve, key) : compiled?.[key];
	}
	get is() {
		return this.save("is", this.operation("is"));
	}
	get decode() {
		return this.save("decode", this.operation("decode"));
	}
	get make() {
		return this.save("make", this.operation("make"));
	}
	get compiledMakeEffect() {
		return this.save("compiledMakeEffect", this.operation("makeEffect"));
	}
	get decodeEffect() {
		return this.save("decodeEffect", this.operation("decodeEffect") ?? compile(this.ast, (ast) => lazyParser(this.resolve, ast, "parser")));
	}
	get parser() {
		const decode = this.decode;
		return decode === void 0 ? this.decodeEffect : this.save("parser", withDecode(decode, () => this.decodeEffect));
	}
	get makeEffect() {
		const makeEffect = this.compiledMakeEffect;
		if (makeEffect !== void 0) return this.save("makeEffect", makeEffect);
		const child = (ast) => lazyParser(this.resolve, ast, "makeEffect");
		return this.save("makeEffect", compile(this.ast, child, (ast) => compileField(ast, child)));
	}
};
/** @internal */
function withDecode(fastDecode, decodeEffect) {
	let detailed;
	return (input, options) => {
		if (input !== missing) try {
			const value = fastDecode(input, options);
			if (value !== invalid) return value === input ? sameExit : succeed(value);
		} catch (error) {
			return die(error);
		}
		return (detailed ??= decodeEffect())(input, options);
	};
}
/** @internal */
function lazyParser(resolve, ast, operation) {
	const entry = resolve(ast);
	if (entry.compiled === void 0 || Object.hasOwn(entry, operation)) return entry[operation];
	let parser;
	return (input, options, mode, output, index) => (parser ??= entry[operation])(input, options, mode, output, index);
}
/** @internal */
function resolve(ast) {
	const cached = cache.get(ast);
	if (cached !== void 0) return cached;
	const entry = compiler === void 0 ? new InterpretedEntry(ast) : new CompilerEntry(ast, compiler(ast, resolve), resolve);
	cache.set(ast, entry);
	return entry;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/SchemaParser.js
/**
* Runs schemas against real values.
*
* Schema parsers construct values from schema input, check whether a value
* matches a schema, decode encoded input, and encode decoded values back to
* their external form. This module exposes those operations through several
* result styles, including `Effect`, `Promise`, `Exit`, `Option`, `Result`, and
* synchronous functions that throw. It also contains the lower-level runner that
* walks a schema AST and reports schema failures as `SchemaIssue.Issue` values.
*
* @stability stable
* @since 4.0.0
*/
/**
* Creates an effectful maker for the schema's decoded type side.
*
* **When to use**
*
* Use to construct decoded schema values in `Effect` while preserving
* construction failures as `SchemaIssue.Issue` values in the error channel.
*
* **Details**
*
* The returned function accepts constructor input, applies constructor defaults,
* runs type-side validation unless checks are disabled, and fails with a
* `SchemaIssue.Issue` when construction fails.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeEffect(schema) {
	const ast = schema.ast;
	let entry;
	return (input, options) => constructEffect(entry ??= resolve(toType$1(ast)), input, constructorParseOptions(options));
}
/**
* Creates a synchronous maker that returns `Option.some` with the constructed
* value on success, or `Option.none` when construction fails with schema issues.
*
* **When to use**
*
* Use when you need to validate schema constructor input and only care whether
* construction succeeds, without exposing `SchemaIssue.Issue` details.
*
* **Gotchas**
*
* Only causes made entirely of schema issues are converted to `Option.none`.
* Causes that contain defects, interruptions, or asynchronous work at this
* synchronous boundary throw an `Error` whose cause is the underlying `Cause`.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeOption(schema) {
	const parser = makeEffect(schema);
	return (input, options) => exitToOption(runSyncExit(parser(input, options)));
}
/**
* Creates a synchronous maker for the schema's decoded type side.
*
* **When to use**
*
* Use to construct decoded schema values synchronously when invalid input
* should throw an `Error` whose cause is `SchemaIssue.Issue`.
*
* **Details**
*
* The returned function constructs a value from constructor input and throws an
* `Error` with the `SchemaIssue.Issue` in its `cause` when construction fails.
* Schema validation failures use the generic message `"Schema validation failed"`.
* Format the `cause` explicitly with `SchemaIssue.makeFormatterDefault()` when
* human-readable details are needed.
*
* **Gotchas**
*
* Causes that contain defects, interruptions, or asynchronous work at this
* synchronous boundary throw an `Error` whose cause is the underlying `Cause`,
* instead of being converted to a schema validation error.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function make$2(schema) {
	return makeConstructorSync(toType$1(schema.ast));
}
/**
* Creates a type guard that checks whether an input satisfies the schema's decoded
* type side.
*
* **When to use**
*
* Use to build a type guard for checking the decoded side of a schema without
* exposing issue details.
*
* **Details**
*
* The guard returns `true` on successful validation and `false` when validation
* fails only with schema issues, without exposing issue details.
*
* **Gotchas**
*
* Only causes made entirely of schema issues are converted to `false`. Causes
* that contain defects, interruptions, or asynchronous work at this synchronous
* boundary throw an `Error` whose cause is the underlying `Cause`.
*
* @stability stable
* @category guards
* @since 3.10.0
*/
function is$1(schema) {
	return _is(schema.ast);
}
/** @internal */
function makeIs(ast) {
	const entry = compilerAdaptersEnabled ? resolve(ast) : void 0;
	const guard = entry?.is;
	if (guard !== void 0) return (input) => {
		try {
			return guard(input, defaultParseOptions);
		} catch (error) {
			getSchemaIssueOrThrow(die$1(error), "Type guard adapter can only return false for schema issues");
			return false;
		}
	};
	const parse = run(ast, false, entry?.parser);
	return (input) => {
		const exit = runSyncExit(parse(input));
		if (isSuccess(exit)) return true;
		getSchemaIssueOrThrow(exit.cause, "Type guard adapter can only return false for schema issues");
		return false;
	};
}
/** @internal */
function _is(ast) {
	const typeAST = toType$1(ast);
	let guard = (input) => {
		guard = makeIs(typeAST);
		return guard(input);
	};
	return (input) => guard(input);
}
/** @internal */
function _issue(ast) {
	const parser = run(ast);
	return (input, options) => {
		const exit = runSyncExit(parser(input, options));
		if (isSuccess(exit)) return;
		return getSchemaIssueOrThrow(exit.cause, "Issue adapter can only return schema issues");
	};
}
/**
* Creates an effectful decoder for `unknown` input.
*
* **When to use**
*
* Use when you need to decode untyped boundary input in an `Effect` whose
* failure channel is `SchemaIssue.Issue`, while preserving transformations
* and service requirements.
*
* **Details**
*
* The returned function succeeds with the schema's decoded `Type` or fails with a
* `SchemaIssue.Issue`. Decoding service requirements are preserved in the returned
* `Effect`. Parse options may be provided when creating the decoder and overridden
* when applying it.
*
* @see {@link decodeEffect} for input already typed as the schema's `Encoded` type
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownEffect$1(schema, options) {
	return withParseOptions(run(schema.ast), options);
}
/**
* Creates a synchronous decoder for `unknown` input that reports failure safely
* as an `Exit`.
*
* **When to use**
*
* Use when you need to decode unknown input synchronously into an `Exit` whose
* failure contains `SchemaIssue.Issue`.
*
* **Details**
*
* The returned function produces `Exit.Success` with the decoded `Type`.
* Schema issues are represented by an `Exit.Failure` cause containing a
* `SchemaIssue.Issue`.
*
* **Gotchas**
*
* Because this adapter runs synchronously, async decoding work can produce an
* `Exit.Failure` with a defect cause. When the cause contains both schema
* issues and non-schema reasons, all reasons remain in the returned `Cause`.
*
* @see {@link decodeExit} for input already typed as the schema's `Encoded` type
* @see {@link decodeUnknownEffect} for preserving decoding services and failures in `Effect`
* @see {@link decodeUnknownResult} for returning schema issues as data
* @see {@link decodeUnknownSync} for throwing on decoding failure
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownExit$1(schema, options) {
	return makeExit(schema.ast, options);
}
/** @internal */
function decodeUnknownOption$1(schema, options) {
	return asOption(syncParser(schema.ast, options));
}
/**
* Creates a decoder for `unknown` input that reports failure safely as a
* `Result`.
*
* **When to use**
*
* Use when decoding untyped boundary input and you want `SchemaIssue.Issue`
* failures returned as data in a `Result`.
*
* **Details**
*
* The returned function produces `Result.succeed` with the decoded `Type` on
* success or `Result.fail` with a `SchemaIssue.Issue` on decoding failure.
*
* **Gotchas**
*
* This adapter runs synchronously. Causes made entirely of schema issues become
* `Result.fail`, but causes that contain defects, interruptions, or asynchronous
* work at this synchronous boundary throw instead.
*
* @see {@link decodeResult} for input already typed as the schema's `Encoded` type
* @see {@link decodeUnknownEffect} for effectful or service-requiring decoding
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownResult$1(schema, options) {
	return asResult(decodeUnknownExit$1(schema, options));
}
/**
* Creates an effectful encoder for `unknown` input.
*
* **When to use**
*
* Use when you need to encode untyped boundary input in an `Effect` whose
* failure channel is `SchemaIssue.Issue`, while preserving service
* requirements.
*
* **Details**
*
* The returned function succeeds with the schema's `Encoded` value or fails with a
* `SchemaIssue.Issue`. Encoding service requirements are preserved in the returned
* `Effect`. Parse options may be provided when creating the encoder and overridden
* when applying it.
*
* @see {@link encodeEffect} for the typed-input variant when the value is already typed as the schema's decoded `Type`
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUnknownEffect$1(schema, options) {
	return withParseOptions(run(flip$1(schema.ast)), options);
}
/**
* Creates a synchronous encoder for `unknown` input that reports failure safely
* as an `Exit`.
*
* **When to use**
*
* Use when you need synchronous encoding of unknown input into an `Exit` whose
* failure contains `SchemaIssue.Issue`.
*
* **Details**
*
* The returned function produces `Exit.Success` with the schema's `Encoded` value
* or `Exit.Failure` with a `SchemaIssue.Issue`.
*
* **Gotchas**
*
* Because this adapter runs synchronously, async encoding work can produce an
* `Exit.Failure` with a defect cause. When the cause contains both schema
* issues and non-schema reasons, all reasons remain in the returned `Cause`.
*
* @see {@link encodeExit} for input already typed as the schema's decoded `Type`
* @see {@link encodeUnknownEffect} for effectful encoding that preserves service requirements
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUnknownExit$1(schema, options) {
	return makeExit(flip$1(schema.ast), options);
}
function withParseOptions(parse, options) {
	return options === void 0 ? parse : (input, overrides) => parse(input, overrides ? {
		...options,
		...overrides
	} : options);
}
const getValue = (value) => {
	if (value === missing) return fail$2(new InvalidValue());
	return succeed$3(value);
};
/** @internal */
function run(ast, mode, parser) {
	return (input, options) => {
		parser ??= resolve(ast).parser;
		return parserResult(mode !== void 0 && options === void 0 && !hasCustomDecoders ? parser(input, defaultParseOptions, mode) : parser(input, options ?? defaultParseOptions), input);
	};
}
function parserResult(result, input) {
	if (isSameExit(result)) return succeed$3(input);
	if (!effectIsExit(result)) return flatMapEager(result, getValue);
	return result["~effect/Effect/args"] === missing ? getValue(missing) : result;
}
function syncParser(ast, options) {
	return withParseOptions(run(ast, mapErrorEager), options);
}
function makeExit(ast, options) {
	const parser = syncParser(ast, options);
	return (input, overrides) => runSyncExit(parser(input, overrides));
}
/** @internal */
function asOption(parser) {
	return (input, options) => exitToOption(runSyncExit(parser(input, options)));
}
function exitToOption(exit) {
	if (isSuccess(exit)) return some(exit.value);
	getSchemaIssueOrThrow(exit.cause, "Option adapter can only return none for schema issues");
	return none();
}
function asResult(parser) {
	return (input, options) => {
		const exit = parser(input, options);
		if (isSuccess(exit)) return succeed$1(exit.value);
		return fail$1(getSchemaIssueOrThrow(exit.cause, "Result adapter can only return schema issues"));
	};
}
function runSync(effect, message) {
	const exit = runSyncExit(effect);
	if (isSuccess(exit)) return exit.value;
	const issue = getSchemaIssueOrThrow(exit.cause, message);
	throw new Error("Schema validation failed", { cause: issue });
}
const constructorDefectMessage = "Constructor adapter can only throw schema issues";
function throwConstructorDefect(error) {
	throw new Error(constructorDefectMessage, { cause: die$1(error) });
}
function makeConstructorSync(ast) {
	let entry;
	return (input, options) => constructSync(entry ??= resolve(ast), input, options);
}
function constructorParseOptions(options) {
	return options?.disableChecks ? {
		...options.parseOptions,
		disableChecks: true
	} : options?.parseOptions ?? defaultParseOptions;
}
function constructEffect(entry, input, options) {
	return parserResult(entry.makeEffect(input, options), input);
}
function constructSync(entry, input, options) {
	const parseOptions = constructorParseOptions(options);
	const make = compilerAdaptersEnabled ? entry.make : void 0;
	if (make !== void 0 && input !== missing) {
		let output;
		try {
			output = make(input, parseOptions);
		} catch (error) {
			throwConstructorDefect(error);
		}
		if (output !== invalid && output !== missing) return output;
	}
	return runSync(constructEffect(entry, input, parseOptions), constructorDefectMessage);
}
/**
* Constructs a class instance from its type-side declaration.
*
* When the declaration has no compiled constructor, the fields are validated first
* and the instance is built outside the parser, so stacks captured by the
* class constructor keep the caller's frames.
*
* @internal
*/
function makeClassSync(ast, input, options, construct) {
	const entry = resolve(ast);
	const descriptor = getConstructorDescriptor(ast);
	if (descriptor === void 0 || entry.make !== void 0 || entry.compiledMakeEffect !== void 0) return constructSync(entry, input, options);
	if (descriptor.isConstructed(input)) return input;
	const fields = constructSync((entry.resolve ?? resolve)(descriptor.link.to), input, options);
	try {
		return construct(fields);
	} catch (error) {
		throwConstructorDefect(error);
	}
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/make.js
/** @internal */
const TypeId$1 = "~effect/Schema/Schema";
const RebuildInput = /*#__PURE__*/ Symbol();
const SchemaProto = {
	[TypeId$1]: TypeId$1,
	get make() {
		const value = make$2(this);
		Object.defineProperty(this, "make", {
			value,
			enumerable: true
		});
		return value;
	},
	get makeEffect() {
		const value = makeEffect(this);
		Object.defineProperty(this, "makeEffect", {
			value,
			enumerable: true
		});
		return value;
	},
	get makeOption() {
		const value = makeOption(this);
		Object.defineProperty(this, "makeOption", {
			value,
			enumerable: true
		});
		return value;
	},
	pipe() {
		return pipeArguments(this, arguments);
	},
	annotate(annotations) {
		return this.rebuild(annotate(this.ast, annotations));
	},
	annotateKey(annotations) {
		return this.rebuild(annotateKey(this.ast, annotations));
	},
	check(...checks) {
		return this.rebuild(appendChecks(this.ast, checks));
	}
};
function makeBuilder(initialize) {
	const proto = {
		__proto__: SchemaProto,
		rebuild(ast) {
			return make(ast, this[RebuildInput]);
		}
	};
	function make(ast, input) {
		function Schema() {}
		const self = Object.setPrototypeOf(Schema, proto);
		if (input != null) self[RebuildInput] = initialize(self, input);
		self.ast = ast;
		return self;
	}
	return make;
}
/** @internal */
const makeLiteral$1 = /*#__PURE__*/ makeBuilder((self, options) => {
	self.literal = options.literal;
	self.transform = options.transform;
	return self;
});
function mapFields(f, options) {
	const fields = f(this.fields);
	return makeStruct(struct(fields, options?.unsafePreserveChecks ? this.ast.checks : void 0), fields);
}
/** @internal */
const makeStruct = /*#__PURE__*/ makeBuilder((self, fields) => {
	self.fields = fields;
	self.mapFields = mapFields;
	return fields;
});
/** @internal */
const makeWrapper = /*#__PURE__*/ makeBuilder((self, schema) => {
	self.schema = schema;
	return schema;
});
const schemaDescriptor = {
	configurable: true,
	enumerable: true,
	get() {
		const state = this[RebuildInput];
		return state.value ??= state.make(state.ast, state.input);
	}
};
/** @internal */
const makeLazyWrapper = /*#__PURE__*/ makeBuilder((self, state) => {
	Object.defineProperty(self, "schema", schemaDescriptor);
	return state;
});
/** @internal */
const makeArray = /*#__PURE__*/ makeBuilder((self, value) => {
	self.value = value;
	return value;
});
function mapElements(f, options) {
	const elements = f(this.elements);
	return makeTuple(tuple(elements, options?.unsafePreserveChecks ? this.ast.checks : void 0), elements);
}
/** @internal */
const makeTuple = /*#__PURE__*/ makeBuilder((self, elements) => {
	self.elements = elements;
	self.mapElements = mapElements;
	return elements;
});
function mapMembers(f, options) {
	const members = f(this.members);
	return makeUnion(union(members, this.ast.options, options?.unsafePreserveChecks ? this.ast.checks : void 0), members);
}
/** @internal */
const makeUnion = /*#__PURE__*/ makeBuilder((self, members) => {
	self.members = members;
	self.mapMembers = mapMembers;
	return members;
});
/** @internal */
const makeDecodeTo = /*#__PURE__*/ makeBuilder((self, options) => {
	self.from = options.from;
	self.to = options.to;
	return self;
});
/** @internal */
const makeLazyTo = /*#__PURE__*/ makeBuilder((self, state) => {
	self.from = state.from;
	Object.defineProperty(self, "to", schemaDescriptor);
	return state;
});
/** @internal */
const makeSchema = /*#__PURE__*/ makeBuilder((self, fields) => {
	Object.assign(self, fields);
	return fields;
});
/** @internal */
const make$1 = /*#__PURE__*/ makeBuilder((self, options) => {
	if (Object.hasOwn(options, "name") || Object.hasOwn(options, "length") || Object.hasOwn(options, "__proto__")) Object.defineProperties(self, Object.getOwnPropertyDescriptors({ ...options }));
	else Object.assign(self, options);
	return options;
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schema/toCodec.js
/** @internal */
function toCodecJson$1(schema) {
	return makeWrapper(toCodecJsonAST(schema.ast), schema);
}
/** @internal */
const toCodecJsonAST = /*#__PURE__*/ makeCodecDerivation(toCodecJsonASTStep);
function makeCodecDerivation(step, options) {
	const deriveBody = memoize((owner) => {
		const body = replaceContext(owner, void 0);
		const out = step(body, recur);
		return out === body ? null : out;
	});
	const recur = applyToSelfOrLastLinkEncodingIdempotent((ast) => {
		const derived = deriveBody(getContextOwner(ast));
		if (derived === null) return ast;
		const out = replaceContext(derived, ast.context);
		return ast.context === void 0 ? out : replaceContextLastLink(out, withoutConstructorDefault(ast.context));
	}, options);
	return recur;
}
function withoutConstructorDefault(context) {
	return context.constructorDefault === void 0 ? context : new Context(context.isOptional, context.isMutable, void 0, context.annotations);
}
function validateCanonicalObjectPropertyNames(ast) {
	if (ast.propertySignatures.some((ps) => typeof ps.name !== "string")) throw new globalThis.Error("Objects property names must be strings", { cause: ast });
}
function makeReorder(getPriority) {
	return (types) => {
		const sortedTypes = [...types].sort((a, b) => getPriority(toEncoded$1(a)) - getPriority(toEncoded$1(b)));
		if (!sortedTypes.some((ast, index) => ast !== types[index])) return types;
		return sortedTypes;
	};
}
const toCodecJsonReorder = /*#__PURE__*/ makeReorder((ast) => {
	switch (ast._tag) {
		case "BigInt":
		case "Symbol":
		case "UniqueSymbol": return 0;
		default: return 1;
	}
});
function toCodecJsonASTStep(ast, recur) {
	switch (ast._tag) {
		case "Declaration": {
			const getLink = ast.annotations?.toCodecJson ?? ast.annotations?.toCodec;
			if (!isFunction(getLink)) return replaceEncoding(ast, [unknownToJson]);
			const link = getLink(ast.typeParameters.map((tp) => makeSchema(toEncoded$1(tp))));
			return link === void 0 ? ast : replaceEncoding(ast, [mapLink(link, recur)]);
		}
		case "Unknown": return replaceEncoding(ast, [unknownToJson]);
		case "ObjectKeyword": return replaceEncoding(ast, [objectKeywordToJson]);
		case "Undefined":
		case "Void":
		case "Literal":
		case "Number": return ast.toCodecJson();
		case "UniqueSymbol":
		case "Symbol":
		case "BigInt": return ast.toCodecStringTree();
		case "Objects":
			validateCanonicalObjectPropertyNames(ast);
			return ast.recur(recur, parameterFromString);
		case "Union": {
			const sortedTypes = toCodecJsonReorder(ast.types);
			if (sortedTypes !== ast.types) return new Union$1(sortedTypes, ast.options, ast.annotations, ast.checks, ast.encoding, ast.context, ast.encodingChecks).recur(recur);
			return ast.recur(recur);
		}
		case "Arrays":
		case "Suspend": return ast.recur(recur);
	}
	return ast;
}
/** @internal */
function toCodecStringTree$1(schema) {
	return makeWrapper(toCodecStringTreeAST(schema.ast), schema);
}
const toStringTreeReorder = /*#__PURE__*/ makeReorder((ast) => {
	switch (ast._tag) {
		case "Null":
		case "Boolean":
		case "Number":
		case "BigInt":
		case "Symbol":
		case "UniqueSymbol": return 0;
		default: return 1;
	}
});
function toCodecStringTreeASTStep(ast, recur, onMissingAnnotation) {
	switch (ast._tag) {
		case "Declaration": {
			const typeParameters = ast.typeParameters.map((tp) => makeSchema(recur(toEncoded$1(tp))));
			const getStringTreeLink = ast.annotations?.toCodecStringTree;
			if (isFunction(getStringTreeLink)) {
				const link = getStringTreeLink(typeParameters);
				if (link === void 0) return ast;
				return replaceEncoding(ast, [mapLink(link, recur)]);
			}
			const getJsonLink = ast.annotations?.toCodecJson;
			const jsonLink = isFunction(getJsonLink) ? getJsonLink(typeParameters) : void 0;
			const getLink = jsonLink === void 0 ? ast.annotations?.toCodec : void 0;
			const link = jsonLink ?? (isFunction(getLink) ? getLink(typeParameters) : void 0);
			return link === void 0 ? onMissingAnnotation(ast) : replaceEncoding(ast, [mapLink(link, recur)]);
		}
		case "Null": return replaceEncoding(ast, [nullToString]);
		case "Boolean": return replaceEncoding(ast, [booleanToString]);
		case "Unknown":
		case "ObjectKeyword": return replaceEncoding(ast, [unknownToStringTree]);
		case "Enum":
		case "Number":
		case "Literal":
		case "UniqueSymbol":
		case "Symbol":
		case "BigInt": return ast.toCodecStringTree();
		case "Objects":
			validateCanonicalObjectPropertyNames(ast);
			return ast.recur(recur, parameterFromString);
		case "Union": {
			const sortedTypes = toStringTreeReorder(ast.types);
			if (sortedTypes !== ast.types) return new Union$1(sortedTypes, ast.options, ast.annotations, ast.checks, ast.encoding, ast.context, ast.encodingChecks).recur(recur);
			return ast.recur(recur);
		}
		case "Arrays":
		case "Suspend": return ast.recur(recur);
	}
	return ast;
}
const nullToString = /*#__PURE__*/ new Link(/*#__PURE__*/ new Literal$1("null"), /*#__PURE__*/ new Transformation(/*#__PURE__*/ transform$1(() => null), /*#__PURE__*/ transform$1(() => "null")));
const booleanToString = /*#__PURE__*/ new Link(/*#__PURE__*/ new Union$1([/*#__PURE__*/ new Literal$1("true"), /*#__PURE__*/ new Literal$1("false")]), /*#__PURE__*/ new Transformation(/*#__PURE__*/ transform$1((s) => s === "true"), /*#__PURE__*/ String$3()));
const arrayFromSingleTransformation = /*#__PURE__*/ new Transformation(/*#__PURE__*/ transform$1((input) => typeof input === "string" ? [input] : input), /*#__PURE__*/ passthrough$2());
const isCodecArrayFromSingleLink = (link) => link.transformation === arrayFromSingleTransformation;
const toCodecStringTreeAST = /*#__PURE__*/ makeCodecDerivation((ast, recur) => toCodecStringTreeASTStep(ast, recur, (ast) => {
	throw new globalThis.Error("Missing structural codec for StringTree", { cause: ast });
}), { stopAt: isCodecArrayFromSingleLink });

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Struct.js
/**
* Creates a new struct with the specified keys removed.
*
* **When to use**
*
* Use to exclude sensitive or irrelevant fields from a struct.
*
* **Details**
*
* Copies only own enumerable string and symbol properties of the input, except
* for the specified keys. Non-enumerable and inherited properties are ignored.
*
* **Gotchas**
*
* Keys not present in the struct are silently ignored.
*
* **Example** (Removing a property)
*
* ```ts import.meta.vitest
* import { pipe, Struct } from "effect"
*
* const user = { name: "Alice", age: 30, password: "secret" }
* pipe(user, Struct.omit(["password"])) // => { name: "Alice", age: 30 }
* ```
*
* @see {@link pick} – the inverse (keep only specified keys)
* @stability stable
* @category filtering
* @since 2.0.0
*/
const omit = /*#__PURE__*/ dual(2, (self, keys) => {
	return buildStruct(self, (k, v) => !hasPropertyKey(keys, k) ? [k, v] : void 0);
});
/**
* Wraps a plain function as a {@link Lambda} value so it can be used with
* {@link map}, {@link mapPick}, and {@link mapOmit}.
*
* **When to use**
*
* Use to create a typed lambda for struct mapping APIs that need type-level
* input and output tracking.
*
* **Details**
*
* The type parameter `L` encodes both the input and output types at the type
* level, allowing the compiler to track how struct value types change. At
* runtime, the returned value is the same function; `lambda` only adjusts the
* type.
*
* **Example** (Wrapping values in arrays)
*
* ```ts import.meta.vitest
* import { pipe, Struct } from "effect"
*
* interface AsArray extends Struct.Lambda {
*   <A>(self: A): Array<A>
*   readonly "~lambda.out": Array<this["~lambda.in"]>
* }
*
* const asArray = Struct.lambda<AsArray>((a) => [a])
* const result = pipe({ x: 1, y: "hello" }, Struct.map(asArray))
* result // => { x: [1], y: ["hello"] }
* ```
*
* @see {@link Lambda} – the type-level interface
* @see {@link map} – apply a lambda to all struct values
* @stability stable
* @category constructors
* @since 4.0.0
*/
const lambda = (f) => f;
function hasPropertyKey(keys, key) {
	return keys.some((candidate) => candidate === key || typeof candidate === "number" && String(candidate) === key);
}
/**
* Walk `source`; for each key decide what to emit via the small callback.
*
* The callback returns either
*   • `undefined`  → nothing is copied, or
*   • `[newKey, newVal]`
*
* so every public API just supplies a different callback.
*/
function buildStruct(source, f) {
	const out = {};
	for (const k of ownEnumerableKeys(source)) {
		const res = f(k, source[k]);
		if (res) {
			const [nk, nv] = res;
			assignProperty(out, nk, nv);
		}
	}
	return out;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schemaError.js
const SchemaErrorTypeId = "~effect/Schema/SchemaError";
function isSchemaError$1(u) {
	return hasProperty(u, "~effect/Schema/SchemaError") && u["~effect/Schema/SchemaError"] === "~effect/Schema/SchemaError";
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Schema.js
/**
* Describes data shapes and how unknown input becomes trusted values.
*
* A schema can validate input, decode it into an application type, and encode
* that value back to another representation. This module contains the main
* schema, codec, decoder, and encoder APIs, together with schemas for common
* JavaScript values and Effect data types. It also supports refinements,
* transformations, defaults, classes, JSON Schema generation, test data
* generation, formatting, equivalence, optics, and differs derived from schema
* definitions.
*
* @stability stable
* @since 4.0.0
*/
const TypeId = TypeId$1;
function makeDeclaration(typeParameters, run, annotations, fields) {
	return makeSchema(new Declaration(typeParameters.map(getAST), (typeParameters) => run(typeParameters.map((ast) => makeSchema(ast))), annotations), fields);
}
/**
* Creates a schema for a **non-parametric** opaque type using a type-guard
* function. The schema accepts any unknown value and succeeds when `is` returns
* `true`, failing with an `InvalidType` issue otherwise.
*
* **When to use**
*
* Use when you are defining a schema for an opaque type with no type parameters
* and validation can be expressed as a type guard.
*
* **Example** (Defining a schema for a custom `UserId` branded type)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* type UserId = string & { readonly _tag: "UserId" }
*
* const isUserId = (u: unknown): u is UserId =>
*   typeof u === "string" && u.startsWith("user_")
*
* const UserId = Schema.declare<UserId>(isUserId, {
*   title: "UserId",
*   description: "A user identifier starting with 'user_'"
* })
* Schema.decodeUnknownSync(UserId)("user_123") // => "user_123"
* ```
*
* @see {@link declareConstructor} for creating schemas for parametric types.
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function declare(is, annotations) {
	return makeDeclaration([], () => (input, ast, options) => is(input) ? succeed$3(input) : fail$2(new InvalidType(ast, input, options)), annotations);
}
/**
* Adds metadata annotations to the **encoded** side of a schema without
* changing its runtime behavior. This is the encoded-side counterpart of
* `annotate`, which targets the decoded (Type) side.
*
* **Details**
*
* Internally the schema is flipped so that `Encoded` becomes `Type`,
* annotated, and then flipped back.
*
* **Example** (Adding a title to the encoded representation)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.NumberFromString.pipe(
*   Schema.annotateEncoded({
*     title: "my title"
*   })
* )
*
* Schema.toEncoded(schema).ast.annotations?.title // => "my title"
* ```
*
* @see {@link annotate} to annotate the type side instead.
*
* @stability stable
* @category annotations
* @since 4.0.0
*/
function annotateEncoded(annotations) {
	return (self) => flip(flip(self).annotate(annotations));
}
/**
* Error thrown or returned when schema decoding or encoding fails.
*
* **Details**
*
* The `issue` field contains a structured {@link SchemaIssue.Issue} tree describing
* every validation failure, including the path to the problematic value and
* the expected type or constraint. The `message` field renders the issue tree
* with the default formatter.
*
* **Gotchas**
*
* Parsing with `reportInput: true` adds an enumerable `input` field to
* value-bearing issues. Built-in messages may include reported input, and
* custom annotations or messages are not sanitized.
*
* **Example** (Inspecting a SchemaError)
*
* ```ts import.meta.vitest
* import { Result, Schema } from "effect"
*
* const result = Schema.decodeUnknownResult(Schema.Number)("not a number")
* const message = Result.isFailure(result) ? result.failure.message : ""
* message // => "Expected number"
* ```
*
* @see {@link isSchemaError} for narrowing unknown values
* @stability stable
* @category errors
* @since 4.0.0
*/
var SchemaError = class extends (/*#__PURE__*/ TaggedError$1("SchemaError")) {
	issue;
	[SchemaErrorTypeId] = SchemaErrorTypeId;
	constructor(issue) {
		const stackTraceLimit = getStackTraceLimit();
		setStackTraceLimit(0);
		try {
			super();
			this.issue = issue;
		} finally {
			setStackTraceLimit(stackTraceLimit);
		}
	}
	get message() {
		return defaultFormatter(this.issue);
	}
	toJSON() {
		return {
			_tag: this._tag,
			message: this.message
		};
	}
	[NodeInspectSymbol]() {
		return this.toJSON();
	}
	toString() {
		return `SchemaError(${this.message})`;
	}
};
/**
* Returns `true` if `u` is a {@link SchemaError}.
*
* **When to use**
*
* Use when you need to narrow an unknown value to `SchemaError`.
*
* **Example** (Narrowing Schema errors)
*
* ```ts import.meta.vitest
* import { Result, Schema } from "effect"
*
* const result = Result.try(() => Schema.decodeUnknownSync(Schema.Number)("oops"))
* const error: unknown = Result.isFailure(result) ? result.failure : undefined
* Schema.isSchemaError(error) // => true
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
function isSchemaError(u) {
	return isSchemaError$1(u);
}
function makeSchemaError(issue) {
	return new SchemaError(issue);
}
function getSchemaErrorOrThrow(cause, message) {
	let schemaError;
	for (const reason of cause.reasons) {
		if (!isFailReason(reason) || !isSchemaError(reason.error)) throw new globalThis.Error(message, { cause });
		schemaError ??= reason.error;
	}
	if (schemaError === void 0) throw new globalThis.Error(message, { cause });
	return schemaError;
}
function runSchemaErrorSync(exit) {
	if (isSuccess(exit)) return exit.value;
	throw getSchemaErrorOrThrow(exit.cause, "Sync adapter can only throw schema errors");
}
/**
* Creates a type guard function that checks if a value conforms to a given
* schema.
*
* **Details**
*
* This function returns a predicate that performs a type-safe check, narrowing
* the type of the input value if the check passes. The predicate returns `false`
* for schema mismatches.
*
* **Gotchas**
*
* Only causes made entirely of schema issues are converted to `false`. Causes
* that contain defects, interruptions, or other non-schema reasons throw
* instead.
*
* **Example** (Defining a basic type guard)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const isString = Schema.is(Schema.String)
*
* isString("hello") // => true
* isString(42) // => false
*
* // Type narrowing in action
* const value: unknown = "hello"
* if (isString(value)) {
*   // value is now typed as string
*   value.toUpperCase() // => "HELLO"
* }
* ```
*
* @stability stable
* @category guards
* @since 3.10.0
*/
const is = is$1;
/**
* Decodes an `unknown` input against a schema, returning an `Effect` that
* succeeds with the decoded value or fails with a {@link SchemaError}.
*
* **When to use**
*
* Use when you need to decode unknown input in an `Effect` whose failure
* channel is `SchemaError`.
*
* **Details**
*
* Prefer {@link decodeEffect} when the input is already typed as the schema's
* `Encoded` type.
* Options may be provided either when creating the decoder or when applying it;
* application options override creation options.
*
* @see {@link SchemaParser.decodeUnknownEffect} for the adapter that fails with `SchemaIssue.Issue` directly
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownEffect(schema, options) {
	const parser = decodeUnknownEffect$1(schema, options);
	return (input, options) => {
		return mapErrorEager(parser(input, options), makeSchemaError);
	};
}
/**
* Decodes a typed input (the schema's `Encoded` type) against a schema,
* returning an `Effect` that succeeds with the decoded value or fails with a
* {@link SchemaError}.
*
* **When to use**
*
* Use when you need to decode input already typed as the schema's `Encoded`
* type in an `Effect` whose failure channel is `SchemaError`.
*
* **Details**
*
* For `unknown` input use {@link decodeUnknownEffect}.
* Options may be provided either when creating the decoder or when applying it;
* application options override creation options.
*
* @see {@link SchemaParser.decodeEffect} for the adapter that fails with `SchemaIssue.Issue` directly
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
const decodeEffect = decodeUnknownEffect;
/**
* Decodes an `unknown` input against a schema synchronously, returning an
* `Exit` that is either a `Success` with the decoded value or a `Failure`.
*
* **When to use**
*
* Use when you need to decode unknown input into an `Exit` and capture schema
* mismatches as `SchemaError`.
*
* **Details**
*
* Only usable with schemas that have no `DecodingServices` requirement. Prefer
* {@link decodeExit} when the input is already typed as the schema's `Encoded`
* type.
* Options may be provided either when creating the decoder or when applying it;
* application options override creation options.
* Schema mismatches are represented by a `Failure` cause containing
* `SchemaError`.
*
* **Gotchas**
*
* Schema issue fail reasons are wrapped as `SchemaError`. Defects,
* interruptions, and other non-schema reasons remain in the returned `Cause`,
* including when they are mixed with schema issues.
*
* @see {@link SchemaParser.decodeUnknownExit} for the adapter whose failure contains `SchemaIssue.Issue` directly
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownExit(schema, options) {
	const parser = decodeUnknownExit$1(schema, options);
	return (input, options) => {
		return mapError$1(parser(input, options), makeSchemaError);
	};
}
/**
* Decodes an `unknown` input against a schema, returning an `Option` that is
* `Some` with the decoded value on success or `None` for schema mismatches.
*
* **When to use**
*
* Use when you do not know the input type statically and only need to know
* whether decoding succeeded.
*
* **Details**
*
* Prefer this over {@link decodeUnknownExit} or {@link decodeUnknownEffect}
* when you don't need error details. For input already typed as the schema's
* `Encoded` type use {@link decodeOption}.
* Options may be provided either when creating the decoder or when applying it;
* application options override creation options.
*
* **Gotchas**
*
* Only causes made entirely of schema issues are converted to `None`. Causes
* that contain defects, interruptions, or other non-schema reasons throw
* instead.
*
* @stability stable
* @category decoding
* @since 3.10.0
*/
const decodeUnknownOption = decodeUnknownOption$1;
/**
* Decodes an `unknown` input against a schema, returning a `Result` that
* succeeds with the decoded value or fails with a {@link SchemaError} for schema
* mismatches.
*
* **When to use**
*
* Use when you do not know the input type statically and want schema mismatches
* returned as `Result.fail` with `SchemaError`.
*
* **Details**
*
* For input already typed as the schema's `Encoded` type use
* {@link decodeResult}.
* Options may be provided either when creating the decoder or when applying it;
* application options override creation options.
* Schema mismatches are returned as `Result.fail` with `SchemaError`.
*
* **Gotchas**
*
* Only causes made entirely of schema issues are returned as `Result.fail`.
* Causes that contain defects, interruptions, or other non-schema reasons throw
* instead.
*
* @see {@link SchemaParser.decodeUnknownResult} for the adapter that fails with `SchemaIssue.Issue` directly
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownResult(schema, options) {
	const parser = decodeUnknownResult$1(schema, options);
	return (input, options) => {
		return mapError$2(parser(input, options), makeSchemaError);
	};
}
/**
* Decodes an `unknown` input against a schema synchronously, returning the
* decoded value or throwing a {@link SchemaError} for schema mismatches.
*
* **When to use**
*
* Use when you need to validate unknown data at a synchronous boundary and want
* schema mismatches to throw `SchemaError`.
*
* **Details**
*
* For input already typed as the schema's `Encoded` type use `decodeSync`.
* Only service-free schemas can be decoded synchronously. For alternatives that
* do not throw on schema mismatches, see `decodeUnknownOption`,
* `decodeUnknownExit`, or `decodeUnknownEffect`. Options may be provided either
* when creating the decoder or when applying it; application options override
* creation options.
*
* **Gotchas**
*
* Non-schema failures may throw a runtime failure instead of `SchemaError`.
*
* **Example** (Decoding with a transformation schema)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const NumberFromString = Schema.NumberFromString
*
* Schema.decodeUnknownSync(NumberFromString)("42") // => 42
* ```
*
* @see {@link SchemaParser.decodeUnknownSync} for the adapter that throws an `Error` whose cause is `SchemaIssue.Issue`
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
function decodeUnknownSync(schema, options) {
	const parser = decodeUnknownExit(schema, options);
	return (input, options) => {
		return runSchemaErrorSync(parser(input, options));
	};
}
/**
* Decodes a typed input (the schema's `Encoded` type) against a schema
* synchronously, returning the decoded value or throwing a {@link SchemaError}
* for schema mismatches.
*
* **When to use**
*
* Use when you already have input typed as the schema's `Encoded` type and
* want schema mismatches to throw `SchemaError` synchronously.
*
* **Details**
*
* For `unknown` input use `decodeUnknownSync`.
* Only service-free schemas can be decoded synchronously. Options may be
* provided either when creating the decoder or when applying it; application
* options override creation options.
*
* **Gotchas**
*
* Non-schema failures may throw a runtime failure instead of `SchemaError`.
*
* @see {@link SchemaParser.decodeSync} for the adapter that throws an `Error` whose cause is `SchemaIssue.Issue`
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
const decodeSync = decodeUnknownSync;
/**
* Encodes an `unknown` input against a schema, returning an `Effect` that
* succeeds with the encoded value or fails with a {@link SchemaError}.
*
* **When to use**
*
* Use when you need to encode unknown input in an `Effect` whose failure
* channel is `SchemaError`.
*
* **Details**
*
* Prefer {@link encodeEffect} when the value is already typed as the schema's
* `Type`.
* Options may be provided either when creating the encoder or when applying it;
* application options override creation options.
*
* **Example** (Encoding a value to a string)
*
* ```ts import.meta.vitest
* import { Effect, Schema } from "effect"
*
* const NumberFromString = Schema.NumberFromString
*
* await Effect.runPromise(Schema.encodeUnknownEffect(NumberFromString)(42)) // => "42"
* ```
*
* @see {@link SchemaParser.encodeUnknownEffect} for the adapter that fails with `SchemaIssue.Issue` directly
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUnknownEffect(schema, options) {
	const parser = encodeUnknownEffect$1(schema, options);
	return (input, options) => {
		return mapErrorEager(parser(input, options), makeSchemaError);
	};
}
/**
* Encodes a typed input (the schema's `Type`) against a schema, returning an
* `Effect` that succeeds with the encoded value or fails with a
* {@link SchemaError}.
*
* **When to use**
*
* Use when you need to encode input already typed as the schema's `Type` in
* an `Effect` whose failure channel is `SchemaError`.
*
* **Details**
*
* For `unknown` input use {@link encodeUnknownEffect}.
* Options may be provided either when creating the encoder or when applying it;
* application options override creation options.
*
* @see {@link SchemaParser.encodeEffect} for the adapter that fails with `SchemaIssue.Issue` directly
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const encodeEffect = encodeUnknownEffect;
/**
* Encodes an `unknown` input against a schema synchronously, returning an
* `Exit` that is either a `Success` with the encoded value or a `Failure`.
*
* **When to use**
*
* Use when you need to encode unknown input into an `Exit` and capture schema
* mismatches as `SchemaError`.
*
* **Details**
*
* Only usable with schemas that have no `EncodingServices` requirement. Prefer
* {@link encodeExit} when the value is already typed as the schema's `Type`.
* Options may be provided either when creating the encoder or when applying it;
* application options override creation options.
* Schema mismatches are represented by a `Failure` cause containing
* `SchemaError`.
*
* **Gotchas**
*
* Schema issue fail reasons are wrapped as `SchemaError`. Defects,
* interruptions, and other non-schema reasons remain in the returned `Cause`,
* including when they are mixed with schema issues.
*
* @see {@link SchemaParser.encodeUnknownExit} for the adapter whose failure contains `SchemaIssue.Issue` directly
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUnknownExit(schema, options) {
	const parser = encodeUnknownExit$1(schema, options);
	return (input, options) => {
		return mapError$1(parser(input, options), makeSchemaError);
	};
}
/**
* Encodes an `unknown` input against a schema synchronously, throwing a
* {@link SchemaError} for schema mismatches.
*
* **When to use**
*
* Use when you need to serialize unknown data at a synchronous boundary and
* want schema mismatches to throw `SchemaError`.
*
* **Details**
*
* For alternatives that do not throw on schema mismatches, see
* {@link encodeUnknownOption}, {@link encodeUnknownExit}, or
* {@link encodeUnknownEffect}. For values already typed as the schema's `Type`
* use {@link encodeSync}. Options may be provided either when creating the
* encoder or when applying it; application options override creation options.
*
* **Gotchas**
*
* Non-schema failures may throw a runtime failure instead of `SchemaError`.
*
* @see {@link SchemaParser.encodeUnknownSync} for the adapter that throws an `Error` whose cause is `SchemaIssue.Issue`
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
function encodeUnknownSync(schema, options) {
	const parser = encodeUnknownExit(schema, options);
	return (input, options) => {
		return runSchemaErrorSync(parser(input, options));
	};
}
/**
* Encodes a typed input (the schema's `Type`) against a schema synchronously,
* throwing a {@link SchemaError} for schema mismatches.
*
* **When to use**
*
* Use when you already have a value typed as the schema's `Type` and want
* schema mismatches to throw `SchemaError` synchronously.
*
* **Details**
*
* For `unknown` input use {@link encodeUnknownSync}.
* Options may be provided either when creating the encoder or when applying it;
* application options override creation options.
*
* **Gotchas**
*
* Non-schema failures may throw a runtime failure instead of `SchemaError`.
*
* @see {@link SchemaParser.encodeSync} for the adapter that throws an `Error` whose cause is `SchemaIssue.Issue`
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const encodeSync = encodeUnknownSync;
/**
* Creates a schema from an AST (Abstract Syntax Tree) node.
*
* **Details**
*
* Wraps the node with the same schema methods as built-in schemas like
* `String`, `Number` and `Boolean`. The optional object supplies additional
* fields that are preserved when the schema is rebuilt.
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const make = make$1;
/**
* Checks whether a value is a `Schema`.
*
* @stability stable
* @category guards
* @since 3.10.0
*/
function isSchema(u) {
	return hasProperty(u, TypeId) && u[TypeId] === TypeId;
}
/**
* Creates an exact optional key schema for struct fields. Unlike `optional`,
* this creates exact optional properties (not `| undefined`) that can be
* completely omitted from the object.
*
* **Example** (Creating a struct with optional key)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Struct({
*   name: Schema.String,
*   age: Schema.optionalKey(Schema.Number)
* })
*
* // Type: { readonly name: string; readonly age?: number }
* type Person = typeof schema["Type"]
* ```
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
const optionalKey = /*#__PURE__*/ lambda((schema) => makeWrapper(optionalKey$1(schema.ast), schema));
/**
* Marks a struct field as optional, allowing the key to be absent or
* `undefined`.
*
* **Details**
*
* The resulting property may be absent or explicitly set to `undefined`.
* Equivalent to `optionalKey(UndefinedOr(S))`.
*
* Use {@link optionalKey} instead if you want exact optional semantics (absent
* only, not `undefined`).
*
* **Example** (Defining an optional field accepting undefined)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Struct({
*   name: Schema.String,
*   age: Schema.optional(Schema.Number)
* })
*
* // { readonly name: string; readonly age?: number | undefined }
* type Person = typeof schema.Type
* ```
*
* @stability stable
* @category combinators
* @since 3.10.0
*/
const optional = /*#__PURE__*/ lambda((self) => {
	const ast = optional$1(self.ast);
	return makeLazyWrapper(ast, {
		ast,
		input: self,
		make: makeOptionalUnion,
		value: void 0
	});
});
function makeOptionalUnion(ast, self) {
	return makeUnion(replaceContext(ast, void 0), [self, Undefined]);
}
/**
* Extracts the type-side schema: sets `Encoded` to equal the decoded `Type`,
* discarding the encoding transformation path.
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
const toType = /*#__PURE__*/ lambda((schema) => makeWrapper(toType$1(schema.ast), schema));
/**
* Extracts the encoded-side schema: sets `Type` to equal the `Encoded`,
* discarding the decoding transformation path.
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
const toEncoded = /*#__PURE__*/ lambda((schema) => makeWrapper(toEncoded$1(schema.ast), schema));
const FlipTypeId = "~effect/Schema/flip";
function isFlip$(schema) {
	return hasProperty(schema, FlipTypeId) && schema[FlipTypeId] === FlipTypeId;
}
function flip(schema) {
	if (isFlip$(schema)) return schema.schema.rebuild(flip$1(schema.ast));
	return makeSchema(flip$1(schema.ast), {
		[FlipTypeId]: FlipTypeId,
		schema
	});
}
/**
* Creates a schema for a single literal value (string, number, bigint, boolean, or null).
*
* **Example** (Defining a string literal)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Literal("hello")
* // Type: Schema.Literal<"hello">
* Schema.decodeSync(schema)("hello") // => "hello"
* ```
*
* @see {@link Literals} for a schema that represents a union of literals.
* @see {@link tag} for a schema that represents a literal value that can be
* used as a discriminator field in tagged unions and has a constructor default.
* @stability stable
* @category constructors
* @since 3.10.0
*/
function Literal(literal) {
	return makeLiteral(new Literal$1(literal), literal);
}
function makeLiteral(ast, literal) {
	const out = makeLiteral$1(ast, {
		literal,
		transform(to) {
			return out.pipe(decodeTo(Literal(to), {
				decode: transform$1(() => to),
				encode: transform$1(() => literal)
			}));
		}
	});
	return out;
}
function templateLiteralParts(parts) {
	return parts.map((part) => isSchema(part) ? part.ast : new Literal$1(part));
}
/**
* Creates a schema that validates strings against a fixed-length tuple of
* template literal parts.
*
* **When to use**
*
* Use when the decoded value should remain the matched string and you do not
* need the individual template parts parsed into a tuple.
*
* **Details**
*
* Each part can be a literal `string`, `number`, or `bigint`, or a schema whose
* encoded type is `string`, `number`, or `bigint`. Checks on string, number,
* and bigint schema parts are applied while matching each segment.
*
* **Gotchas**
*
* Use an inline tuple or `as const` for `parts`. Widened arrays and open-ended
* tuples are unsupported despite being accepted by the signature.
*
* Parts must not contain encodings, including inside unions or nested templates.
* Construction throws for transformed parts even when their decoded and encoded
* types are the same. Use {@link TemplateLiteralParser} to decode transformed parts.
* Brands and supported checks without encodings remain valid.
*
* **Example** (Defining a URL path pattern)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.TemplateLiteral(["/user/", Schema.Number])
* Schema.is(schema)("/user/123") // => true
* ```
*
* @see {@link TemplateLiteralParser} for a schema that also parses matched parts into a tuple.
* @stability stable
* @category constructors
* @since 3.10.0
*/
function TemplateLiteral(parts) {
	return makeSchema(new TemplateLiteral$1(templateLiteralParts(parts)), { parts });
}
/**
* Schema for the `never` type. Always fails validation — no value satisfies it.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Never = /*#__PURE__*/ makeSchema(never);
/**
* Schema for the `unknown` type. Accepts any value without validation.
*
* **When to use**
*
* Use as a top schema when you need to accept any input while preserving
* TypeScript's `unknown` safety at use sites.
*
* @see {@link Any} for the `any` variant.
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Unknown = /*#__PURE__*/ makeSchema(unknown);
/**
* Schema for the `null` literal. Validates that the input is strictly `null`.
*
* @see {@link NullOr} for a union with another schema.
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Null = /*#__PURE__*/ makeSchema(null_);
/**
* Schema for the `undefined` literal. Validates that the input is strictly `undefined`.
*
* @see {@link UndefinedOr} for a union with another schema.
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Undefined = /*#__PURE__*/ makeSchema(undefined_);
/**
* Schema for `string` values. Validates that the input is `typeof` `"string"`.
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const String$1 = /*#__PURE__*/ makeSchema(string);
/**
* Schema for `number` values, including `NaN`, `Infinity`, and `-Infinity`.
*
* **Details**
*
* Default JSON serializer:
*
* - Finite numbers are serialized as numbers.
* - Non-finite values are serialized as strings (`"NaN"`, `"Infinity"`, `"-Infinity"`).
*
* **Gotchas**
*
* JSON Schema generation describes the serialized form, so checks such as
* `isBetween` or `isMultipleOf` on this schema are enforced when decoding but
* do not appear in the generated JSON Schema. Add them to {@link Finite} instead
* to include them.
*
* @see {@link Finite} for a schema that excludes non-finite values.
* @stability stable
* @category schemas
* @since 4.0.0
*/
const Number$1 = /*#__PURE__*/ makeSchema(number);
/**
* Schema for `boolean` values. Validates that the input is `typeof` `"boolean"`.
*
* **When to use**
*
* Use to validate values that are already JavaScript booleans.
*
* @see {@link BooleanFromBit} for a schema that decodes bit literals `0` or `1` into a boolean
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const Boolean = /*#__PURE__*/ makeSchema(boolean);
/**
* Schema for `bigint` values. Validates that the input is `typeof` `"bigint"`.
*
* **When to use**
*
* Use when the input is already a bigint and the schema should validate and
* preserve bigint values without parsing from another representation.
*
* @see {@link BigIntFromString} for parsing string input into a bigint
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const BigInt$1 = /*#__PURE__*/ makeSchema(bigInt);
/**
* Defines a struct schema from a map of field schemas.
*
* **Details**
*
* Each field value is a schema. Use {@link optionalKey} or {@link optional} to
* mark fields as optional, and {@link mutableKey} to mark them as mutable.
* Field definitions are discovered from own enumerable string and symbol
* properties of `fields`. Non-enumerable and inherited definitions are ignored.
*
* The resulting schema's `Type` is a readonly object type with the fields'
* decoded types. The `Encoded` form mirrors the field schemas' encoded types.
* Declared fields on the input may be non-enumerable or inherited and are copied
* to own properties in the output. The `__proto__` field is accepted only when
* it is an own property.
* Parsing does not guarantee that output keys retain their input order.
*
* **Example** (Defining a basic struct)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const Person = Schema.Struct({
*   name: Schema.String,
*   age: Schema.Number,
*   email: Schema.optionalKey(Schema.String)
* })
*
* // { readonly name: string; readonly age: number; readonly email?: string }
* type Person = typeof Person.Type
*
* Schema.decodeUnknownSync(Person)({ name: "Alice", age: 30 }) // => { name: "Alice", age: 30 }
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function Struct(fields) {
	return makeStruct(struct(fields), fields);
}
/**
* Defines a record schema whose dynamic properties are selected by a key schema
* and decoded with a value schema.
*
* **Details**
*
* For dynamic keys, the key schema selects matching own properties and the
* value schema decodes or encodes only those selected properties. Checks on
* string, number, symbol, and template literal key schemas narrow which
* properties are selected.
*
* For transformed key schemas, property selection is based on encoded property
* names before the selected key is decoded.
*
* **Gotchas**
*
* Dynamic records reject value schemas wrapped with {@link optionalKey} or
* {@link optional}. Index signatures already allow keys to be absent; use
* {@link UndefinedOr} when existing entries may contain `undefined`. Optional
* value schemas remain valid for finite literal keys, which become declared
* properties.
*
* When decoded or encoded key transformations produce the same property key,
* sequential parsing applies selected own properties in selection order, so
* the later selected property overwrites the earlier value. Dynamic key
* selection always examines own properties. Finite literal and enum keys are
* declared fields and may therefore be inherited. Output key order is not
* guaranteed.
*
* **Example** (Defining a string-keyed record of numbers)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Record(Schema.String, Schema.Number)
*
* // { readonly [x: string]: number }
* type R = typeof schema.Type
*
* Schema.decodeUnknownSync(schema)({ a: 1, b: 2 }) // => { a: 1, b: 2 }
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function Record(key, value) {
	return makeSchema(record(key.ast, value.ast), {
		key,
		value
	});
}
/**
* Extends a struct schema with a fixed-length tuple of record schemas, producing
* a schema whose decoded type intersects the struct and all records.
*
* **Gotchas**
*
* Keep `records` as a tuple using an inline literal or `as const`. Widened arrays
* and open-ended tuples are unsupported and can lose inferred index signatures.
*
* The base schema must have an object-shaped encoded type. Whole-object
* transformations are not supported, even with an empty rest array. Apply
* transformations such as `Schema.fromJsonString` to the completed
* `StructWithRest` schema instead. Object-shaped encoded types alone do not
* guarantee compatibility: unsupported encodings are still rejected at runtime.
* Transformations on individual fields remain supported.
*
* TypeScript index signatures also apply to fixed keys. `StructWithRest` does
* not reject incompatible fixed fields at the call site; use
* `StructWithRest.ValidateRecords` when you want an explicit type-level
* compatibility check.
*
* **Example** (Defining structs with string-indexed extra keys)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.StructWithRest(
*   Schema.Struct({ id: Schema.Number }),
*   [Schema.Record(Schema.String, Schema.Number)]
* )
*
* // { readonly id: number, readonly [x: string]: number }
* type T = typeof schema.Type
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function StructWithRest(schema, records) {
	return makeSchema(structWithRest(schema.ast, records.map(getAST)), {
		schema,
		records
	});
}
/**
* Defines a tuple schema from a fixed-length tuple of element schemas.
*
* **Gotchas**
*
* Use an inline tuple or `as const`. Widened arrays and open-ended tuples are
* unsupported despite being accepted by the signature.
*
* **Example** (Defining a pair of string and number)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Tuple([Schema.String, Schema.Number])
*
* Schema.decodeUnknownSync(schema)(["hello", 42]) // => ["hello", 42]
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function Tuple(elements) {
	return makeTuple(tuple(elements), elements);
}
const noElements = [];
/**
* @category constructors
* @since 4.0.0
*/
const ArraySchema = /*#__PURE__*/ lambda((schema) => makeArray(new Arrays(false, noElements, [schema.ast]), schema));
/** @internal */
function withArrayLengthConstraints(self, minimum, maximum) {
	if (minimum !== void 0 && maximum !== void 0) return self.check(isBetweenLength(minimum, maximum));
	if (minimum !== void 0) return self.check(isMinLength(minimum));
	if (maximum !== void 0) return self.check(isMaxLength(maximum));
	return self;
}
/**
* Defines a non-empty `ReadonlyArray` schema — at least one element required.
* Type is `readonly [T, ...T[]]`.
*
* **Example** (Defining a non-empty array of numbers)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.NonEmptyArray(Schema.Number)
*
* Schema.decodeUnknownSync(schema)([1, 2, 3]) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const NonEmptyArray = /*#__PURE__*/ lambda((schema) => makeSchema(new Arrays(false, [schema.ast], [schema.ast]), { value: schema }));
/**
* Creates a union schema from a fixed-length tuple of member schemas. Members
* are tested in order; the first match is returned.
*
* **Details**
*
* Optionally, specify `mode`:
* - `"anyOf"` (default) — matches if any member matches.
* - `"oneOf"` — matches if exactly one member matches.
*
* **Gotchas**
*
* Use an inline tuple or `as const`. Widened arrays, such as `Object.values(...)`
* or `.map(...)` results, and open-ended tuples are unsupported despite being
* accepted by the signature.
*
* **Example** (Defining a string or number union)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Union([Schema.String, Schema.Number])
*
* Schema.decodeUnknownSync(schema)("hello") // => "hello"
* Schema.decodeUnknownSync(schema)(42) // => 42
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function Union(members, options) {
	return makeUnion(union(members, options), members);
}
/**
* Creates a union schema from a fixed-length tuple of literal values.
*
* **Gotchas**
*
* Use an inline tuple or `as const` to preserve positions for `mapMembers` and
* `transform`. Widened arrays and open-ended tuples are unsupported.
*
* **Example** (Defining status codes)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Literals(["active", "inactive", "pending"])
* Schema.decodeSync(schema)("active") // => "active"
* ```
*
* @see {@link Literal} for a schema that represents a single literal.
* @stability stable
* @category constructors
* @since 4.0.0
*/
function Literals(literals) {
	const members = literals.map(Literal);
	return makeSchema(union(members), {
		literals,
		members,
		mapMembers: mapLiterals,
		pick: Literals,
		transform(to) {
			return Union(members.map((member, index) => member.transform(to[index])));
		}
	});
}
function mapLiterals(f) {
	return Union(f(this.members));
}
/**
* Creates a union schema of `S | null`.
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const NullOr = /*#__PURE__*/ lambda((self) => Union([self, Null]));
/**
* Creates a union schema of `S | undefined`.
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const UndefinedOr = /*#__PURE__*/ lambda((self) => Union([self, Undefined]));
/**
* Creates a suspended schema that defers evaluation until needed. This is
* essential for creating recursive schemas where a schema references itself,
* preventing infinite recursion during schema definition.
*
* **Example** (Defining recursive tree schemas)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* interface Tree {
*   readonly value: number
*   readonly children: ReadonlyArray<Tree>
* }
*
* const Tree = Schema.Struct({
*   value: Schema.Number,
*   children: Schema.Array(Schema.suspend((): Schema.Codec<Tree> => Tree))
* })
* Schema.decodeSync(Tree)({ value: 1, children: [] }) // => { value: 1, children: [] }
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function suspend(f) {
	return makeSchema(new Suspend(() => f().ast));
}
/**
* Attaches one or more filter checks to a schema without changing the
* TypeScript type.
*
* **Example** (Adding checks to a schema)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const AgeSchema = Schema.Finite.pipe(
*   Schema.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(120))
* )
* Schema.is(AgeSchema)(42) // => true
* Schema.is(AgeSchema)(121) // => false
* ```
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
function check(...checks) {
	return (self) => self.check(...checks);
}
/**
* Intersects a schema's output type with `Brand.Brand<B>` to prevent accidental
* mixing of structurally identical types.
*
* **When to use**
*
* Use to make values decoded by an existing schema nominally distinct when the
* schema already carries the runtime validation you need.
*
* **Gotchas**
*
* - `identifier` must be a single concrete string literal. Widened strings,
*   unions, and open template literal types are rejected.
* - `brand` only narrows the TypeScript output type. It does not change the
*   schema's runtime AST or add runtime checks.
* - Schema representations and generated schema code omit the brand. Reapply
*   `brand` after rebuilding or generating a schema when the nominal type is
*   still required.
*
* @see {@link fromBrand} for applying a Brand constructor's checks along with its branded type
*
* @stability stable
* @category branding
* @since 3.10.0
*/
function brand(identifier) {
	return (schema) => makeSchema(schema.ast, {
		schema,
		identifier
	});
}
function decodeTo(to, transformation) {
	return (from) => {
		return makeDecodeTo(decodeTo$1(from.ast, to.ast, transformation ? makeTransformation(transformation) : passthrough$1()), {
			from,
			to
		});
	};
}
/**
* Constructs a decode-only `SchemaAST.Link`.
*
* @internal
*/
function linkDecoding() {
	return (to, decode) => link()(to, {
		decode,
		encode: forbiddenEncoding
	});
}
/** @internal */
const TrueLiterals = /*#__PURE__*/ Literals([
	"true",
	"yes",
	"on",
	"1",
	"y"
]);
/** @internal */
const FalseLiterals = /*#__PURE__*/ Literals([
	"false",
	"no",
	"off",
	"0",
	"n"
]);
/** @internal */
const BooleanLiterals = /*#__PURE__*/ Literals([...TrueLiterals.literals, ...FalseLiterals.literals]).pipe(/*#__PURE__*/ decodeTo(Boolean, /*#__PURE__*/ transform({
	decode: (value) => value === "true" || value === "yes" || value === "on" || value === "1" || value === "y",
	encode: (value) => value ? "true" : "false"
})));
/**
* Attaches a constructor default value to a schema field.
*
* **Details**
*
* Constructor defaults are applied only during `make*`, not during decoding or
* encoding. Failures are represented directly as `SchemaIssue.Issue` values.
*
* **Example** (Defining an optional field with a static default)
*
* ```ts import.meta.vitest
* import { Effect, Schema } from "effect"
*
* const MySchema = Schema.Struct({
*   name: Schema.String.pipe(
*     Schema.optionalKey,
*     Schema.withConstructorDefault(Effect.succeed("anonymous"))
*   )
* })
*
* MySchema.make({}).name // => "anonymous"
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function withConstructorDefault(defaultValue) {
	return (schema) => makeWrapper(withConstructorDefault$1(schema.ast, defaultValue), schema);
}
function toIssueEffect(self) {
	if (effectIsExit(self) && self._tag === "Success") return self;
	return catchCause(self, (cause) => failCauseSync(() => map$5(cause, (error) => error.issue)));
}
/**
* Makes a struct key optional on the `Encoded` side and provides a default
* `Encoded` value when the key is missing during decoding.
*
* **Details**
*
* The key uses `optionalKey` on the encoded side. A present value, including
* `undefined` when the field's encoded schema accepts it, follows the field's
* usual decoding. The default is specified as an `Encoded` value and is
* applied before the field's decoding transformations.
*
* Options:
*
* - `encodingStrategy`:
*   - `"passthrough"` (default): include the value in the encoded output.
*   - `"omit"`: omit the key from the encoded output.
*
* **Example** (Providing a default for a missing struct key)
*
* ```ts import.meta.vitest
* import { Effect, Schema } from "effect"
*
* const MySchema = Schema.Struct({
*   name: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed("anonymous")))
* })
*
* Schema.decodeUnknownSync(MySchema)({}).name // => "anonymous"
* ```
*
* @see {@link withDecodingDefault} for the value-level variant (key absent **or** `undefined`)
* @see {@link withDecodingDefaultTypeKey} for the variant where the default is a `Type` value
* @stability stable
* @category decoding
* @since 4.0.0
*/
function withDecodingDefaultKey(defaultValue, options) {
	const fallback = mapEager(toIssueEffect(defaultValue), some);
	const decode = transformOptionalEffect((input) => isSome(input) ? succeed$3(input) : fallback);
	const encode = options?.encodingStrategy === "omit" ? omit$1() : passthrough$2();
	return (self) => decodeTo(self, {
		decode,
		encode
	})(optionalKey(toEncoded(self)));
}
/**
* Makes a struct key optional on the `Encoded` side and provides a default
* `Type` value when the key is still missing after the field's decoding
* transformations.
*
* **Details**
*
* Unlike {@link withDecodingDefaultKey}, the default value is specified in
* terms of the `Type` (decoded) representation, so it does not need to go
* through the decoding transformation.
*
* A present decoded value, including `undefined`, is preserved. If the field's
* decoding transformations turn a missing input key into a present value, the
* default is not applied.
*
* Options:
*
* - `encodingStrategy`:
*   - `"passthrough"` (default): include the value in the encoded output.
*   - `"omit"`: omit the key from the encoded output.
*
* @see {@link withDecodingDefaultKey} for the variant where the default is an `Encoded` value
* @see {@link withDecodingDefaultType} for the value-level variant
* @stability stable
* @category decoding
* @since 4.0.0
*/
function withDecodingDefaultTypeKey(defaultValue, options) {
	return (self) => {
		return decodeTo(withDecodingDefaultKey(defaultValue, options)(toType(self)))(optionalKey(self));
	};
}
/**
* Combines a {@link Literal} schema with {@link withConstructorDefault}, making it ideal
* for discriminator fields in tagged unions. When constructing via `make`, the
* `_tag` field can be omitted and will be filled automatically.
*
* **Example** (Defining a discriminated union tag)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const A = Schema.Struct({ _tag: Schema.tag("A"), value: Schema.Number })
*
* // _tag is optional in make, auto-filled to "A"
* const a = A.make({ value: 42 })
* a // => { _tag: "A", value: 42 }
* ```
*
* @see {@link tagDefaultOmit} to also omit the tag during encoding
* @see {@link TaggedStruct} for a shorthand that adds `_tag` automatically
* @stability stable
* @category constructors
* @since 3.10.0
*/
function tag(literal) {
	const inner = new Literal$1(literal);
	return makeLazyWrapper(tag$1(inner), {
		ast: inner,
		input: literal,
		make: makeLiteral,
		value: void 0
	});
}
/**
* Creates a struct schema with an automatically populated `_tag` field.
*
* **When to use**
*
* Use to define a tagged union case from a literal tag and a set of fields.
*
* **Details**
*
* When using the `make` method, the `_tag` field is optional and will be
* added automatically. However, when decoding or encoding, the `_tag` field
* must be present in the input.
*
* **Example** (Defining a tagged struct shorthand)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* // Defines a struct with a fixed `_tag` field
* const tagged = Schema.TaggedStruct("A", {
*   a: Schema.String
* })
*
* // This is the same as writing:
* const equivalent = Schema.Struct({
*   _tag: Schema.tag("A"),
*   a: Schema.String
* })
* void tagged
* void equivalent
* ```
*
* **Example** (Accessing the literal value of the tag)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const tagged = Schema.TaggedStruct("A", {
*   a: Schema.String
* })
*
* tagged.fields._tag.schema.literal // => "A"
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function TaggedStruct(value, fields) {
	return Struct({
		_tag: tag(value),
		...fields
	});
}
/**
* Creates a schema that validates values using `instanceof`.
* Decoding and encoding pass the value through unchanged.
*
* **Example** (Defining a schema for a built-in class)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const DateSchema = Schema.instanceOf(Date)
*
* const decoded = Schema.decodeUnknownSync(DateSchema)(new Date("2024-01-01"))
* decoded.toISOString() // => "2024-01-01T00:00:00.000Z"
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
function instanceOf(constructor, annotations) {
	return declare((u) => u instanceof constructor, annotations);
}
/**
* Constructs an `SchemaAST.Link` that describes how a value of type `T` encodes to and decodes from a `To` schema.
* Used when building low-level AST transformations that bridge two schema types.
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
function link() {
	return (encodeTo, transformation) => {
		return new Link(encodeTo.ast, makeTransformation(transformation));
	};
}
/**
* Creates a custom validation filter from a predicate function.
*
* **Details**
*
* The predicate receives the decoded input value, the schema AST, and parse
* options, and returns a `FilterOutput`. Non-success outputs are normalized into
* schema issues. The `annotations` parameter annotates the filter itself; with
* the default formatter, failures use `message` first, `expected` second, and
* `<filter>` when neither is provided.
*
* When `abort` is `true`, parsing stops after this filter fails instead of
* collecting later check failures.
*
* **Example** (Reporting failure at a nested path)
*
* ```ts import.meta.vitest
* import { Result, Schema } from "effect"
*
* const schema = Schema.Struct({ password: Schema.String, confirmPassword: Schema.String }).check(
*   Schema.makeFilter((o) =>
*     o.password === o.confirmPassword
*       ? undefined
*       : { path: ["password"], issue: "password and confirmPassword must match" }
*   )
* )
*
* const result = Schema.decodeUnknownResult(schema)({ password: "123456", confirmPassword: "1234567" })
* const message = Result.isFailure(result) ? result.failure.message : ""
* message // => "password and confirmPassword must match\n  at [\"password\"]"
* ```
*
* **Example** (Reporting multiple failures at once)
*
* ```ts import.meta.vitest
* import { Result, Schema } from "effect"
*
* const schema = Schema.Struct({ a: Schema.Finite, b: Schema.Finite, c: Schema.Finite }).check(
*   Schema.makeFilter((o) => {
*     const issues: Array<Schema.FilterIssue> = []
*     if (o.a > 0) {
*       if (o.b <= 0) issues.push({ path: ["b"], issue: "b must be greater than 0" })
*       if (o.c <= 0) issues.push({ path: ["c"], issue: "c must be greater than 0" })
*     }
*     return issues
*   })
* )
*
* const result = Schema.decodeUnknownResult(schema)({ a: 1, b: 0, c: 0 })
* const message = Result.isFailure(result) ? result.failure.message : ""
* message // => "b must be greater than 0\n  at [\"b\"]\nc must be greater than 0\n  at [\"c\"]"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeFilter = makeFilter$1;
function makeFilterByPredicate(predicate, annotations) {
	return new Filter((input, _, options) => fromBoolean(predicate(input), input, options), annotations);
}
/**
* Validates that a string matches the specified regular expression pattern.
*
* **Details**
*
* JSON Schema:
*
* Unless annotations override `toJsonSchema`, JSON Schema receives a `pattern`
* only when the JavaScript RegExp uses the Unicode flag and its other flags are
* `d`, `g`, or `y`. Sticky patterns are anchored at the start of the string.
*
* Arbitrary:
*
* During arbitrary generation, this applies a `patterns`
* constraint to ensure generated strings match the specified RegExp pattern.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isPattern(regExp, annotations) {
	const source = regExp.source;
	const flags = regExp.flags;
	const canExport = /^[dg]*uy?$/.test(flags);
	return isPattern$1(regExp, {
		toJsonSchema: () => canExport ? { pattern: flags.endsWith("y") ? `^(?:${source})` : source } : [{}, true],
		...annotations
	});
}
/**
* Schema for finite numbers, rejecting `NaN`, `Infinity`, and `-Infinity`.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Finite = /*#__PURE__*/ makeSchema(finite);
/**
* Creates an inclusive or exclusive range check for any ordered type from an
* `Order.Order` instance.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function makeIsBetween(deriveOptions) {
	const greaterThanOrEqualTo = isGreaterThanOrEqualTo$3(deriveOptions.order);
	const greaterThan = isGreaterThan$3(deriveOptions.order);
	const lessThanOrEqualTo = isLessThanOrEqualTo$2(deriveOptions.order);
	const lessThan = isLessThan$2(deriveOptions.order);
	const formatter = deriveOptions.formatter ?? format;
	return (options, annotations) => {
		const gte = options.exclusiveMinimum ? greaterThan : greaterThanOrEqualTo;
		const lte = options.exclusiveMaximum ? lessThan : lessThanOrEqualTo;
		return makeFilterByPredicate((input) => gte(input, options.minimum) && lte(input, options.maximum), {
			expected: `a value between ${formatter(options.minimum)}${options.exclusiveMinimum ? " (excluded)" : ""} and ${formatter(options.maximum)}${options.exclusiveMaximum ? " (excluded)" : ""}`,
			arbitraryConstraint: {
				order: deriveOptions.order,
				minimum: options.minimum,
				maximum: options.maximum,
				...options.exclusiveMinimum && { exclusiveMinimum: true },
				...options.exclusiveMaximum && { exclusiveMaximum: true }
			},
			...deriveOptions.annotate?.(options),
			...annotations
		});
	};
}
function encodeNumberPayload(number) {
	if (!globalThis.Number.isFinite(number)) throw new globalThis.RangeError(`Expected a finite number, got ${format(number)}`);
	return number;
}
/**
* Validates that a number is greater than the specified value (exclusive).
*
* **Details**
*
* JSON Schema:
*
* This check corresponds to the `exclusiveMinimum` constraint in JSON Schema.
*
* Arbitrary:
*
* During arbitrary generation, this applies an
* `exclusiveMinimum` constraint to ensure generated numbers are greater than
* the specified value.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
const isGreaterThan = (exclusiveMinimum, annotations) => new Filter((input, _, options) => fromBoolean(Number$4(input, exclusiveMinimum) === 1, input, options), {
	expected: `a value greater than ${exclusiveMinimum}`,
	arbitraryConstraint: {
		order: Number$4,
		minimum: exclusiveMinimum,
		exclusiveMinimum: true
	},
	representation: {
		id: "effect/schema/isGreaterThan",
		payload: { exclusiveMinimum: encodeNumberPayload(exclusiveMinimum) }
	},
	toJsonSchema: () => ({ exclusiveMinimum }),
	...annotations
});
/**
* Validates that a number is greater than or equal to the specified value
* (inclusive).
*
* **Details**
*
* JSON Schema:
*
* This check corresponds to the `minimum` constraint in JSON Schema.
*
* Arbitrary:
*
* During arbitrary generation, this applies a `minimum` constraint
* to ensure generated numbers are greater than or equal to the specified value.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
const isGreaterThanOrEqualTo = (minimum, annotations) => new Filter((input, _, options) => fromBoolean(Number$4(input, minimum) !== -1, input, options), {
	expected: `a value greater than or equal to ${minimum}`,
	arbitraryConstraint: {
		order: Number$4,
		minimum
	},
	representation: {
		id: "effect/schema/isGreaterThanOrEqualTo",
		payload: { minimum: encodeNumberPayload(minimum) }
	},
	toJsonSchema: () => ({ minimum }),
	...annotations
});
/**
* Validates that a number is within a specified range. The range boundaries can
* be inclusive or exclusive based on the provided options.
*
* **Details**
*
* JSON Schema:
*
* This check corresponds to `minimum`/`maximum` or `exclusiveMinimum`/`exclusiveMaximum`
* constraints in JSON Schema, depending on the options provided.
*
* Arbitrary:
*
* During arbitrary generation, this applies `minimum` and
* `maximum` constraints with optional `exclusiveMinimum` and
* `exclusiveMaximum` flags to ensure generated numbers fall within the
* specified range.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
const isBetween = /*#__PURE__*/ makeIsBetween({
	order: Number$4,
	formatter: globalThis.String,
	annotate: (options) => {
		const exclusiveMinimum = options.exclusiveMinimum ? true : void 0;
		const exclusiveMaximum = options.exclusiveMaximum ? true : void 0;
		return {
			representation: {
				id: "effect/schema/isBetween",
				payload: {
					minimum: encodeNumberPayload(options.minimum),
					maximum: encodeNumberPayload(options.maximum),
					...exclusiveMinimum && { exclusiveMinimum },
					...exclusiveMaximum && { exclusiveMaximum }
				}
			},
			toJsonSchema: () => ({
				[exclusiveMinimum ? "exclusiveMinimum" : "minimum"]: options.minimum,
				[exclusiveMaximum ? "exclusiveMaximum" : "maximum"]: options.maximum
			})
		};
	}
});
/**
* Validates that a number is a safe integer (within the safe integer range
* that can be exactly represented in JavaScript).
*
* **Details**
*
* JSON Schema:
*
* This check corresponds to `type: "integer"` with `minimum: Number.MIN_SAFE_INTEGER`
* and `maximum: Number.MAX_SAFE_INTEGER` in JSON Schema.
*
* Arbitrary:
*
* During arbitrary generation, this applies an integer constraint.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isInt(annotations) {
	return makeFilterByPredicate(globalThis.Number.isSafeInteger, {
		expected: "an integer",
		representation: {
			id: "effect/schema/isInt",
			payload: null
		},
		toJsonSchema: () => ({
			type: "integer",
			minimum: globalThis.Number.MIN_SAFE_INTEGER,
			maximum: globalThis.Number.MAX_SAFE_INTEGER
		}),
		arbitraryConstraint: { number: "integer" },
		...annotations
	});
}
/**
* Schema for integers, rejecting `NaN`, `Infinity`, and `-Infinity`.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const Int = /*#__PURE__*/ Number$1.check(/*#__PURE__*/ isInt());
/**
* Schema for non-negative safe integers, including zero.
*
* **When to use**
*
* Use when you need a count, index, or size that cannot be negative.
*
* @see {@link Int} for safe integers that may be negative
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const Natural = /*#__PURE__*/ Int.check(/*#__PURE__*/ isGreaterThanOrEqualTo(0));
/**
* Validates that a value has at least the specified length. Works with strings
* and arrays.
*
* **Details**
*
* JSON Schema:
*
* The bound must be finite; it is rounded down and clamped to zero. For arrays,
* this check corresponds to `minItems`. JavaScript counts UTF-16 code units
* while JSON Schema counts Unicode code points, so strings use
* `minLength: Math.ceil(minLength / 2)`, the tightest lower bound that cannot
* reject a string accepted by this check.
*
* Arbitrary:
*
* During arbitrary generation, this applies a `minLength`
* constraint to ensure generated strings or arrays have at least the required
* length.
*
* **Example** (Checking minimum length)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const NonEmptyStringSchema = Schema.String.check(Schema.isMinLength(1))
* const NonEmptyArraySchema = Schema.Array(Schema.Number).check(Schema.isMinLength(1))
* Schema.is(NonEmptyStringSchema)("a") // => true
* Schema.is(NonEmptyArraySchema)([1]) // => true
* ```
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isMinLength(minLength, annotations) {
	minLength = normalizeCardinality(minLength);
	return makeIsMinLength(minLength, Math.ceil(minLength / 2), annotations);
}
function makeIsMinLength(minLength, minCodePoints, annotations) {
	return new Filter((input, _, options) => fromBoolean(input.length >= minLength, input, options), {
		expected: `a value with a length of at least ${minLength}`,
		representation: {
			id: "effect/schema/isMinLength",
			payload: { minLength }
		},
		toJsonSchema: ({ type }) => type === "string" ? minLength <= 1 ? { minLength: minCodePoints } : [{ minLength: minCodePoints }, true] : type === "array" ? { minItems: minLength } : type === void 0 ? [{
			minLength: minCodePoints,
			minItems: minLength
		}, true] : [{}, true],
		[STRUCTURAL_ANNOTATION_KEY]: true,
		arbitraryConstraint: { minLength },
		...annotations
	});
}
/**
* Validates that a value has at least one element. Works with strings and arrays.
* This is equivalent to `isMinLength(1)`.
*
* **Details**
*
* JSON Schema:
*
* This check corresponds to the `minLength: 1` constraint for strings or the
* `minItems: 1` constraint for arrays in JSON Schema.
*
* Arbitrary:
*
* During arbitrary generation, this applies a `minLength: 1`
* constraint to ensure generated strings or arrays are non-empty.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isNonEmpty(annotations) {
	return makeIsMinLength(1, 1, annotations);
}
/**
* Validates that a value has at most the specified length. Works with strings
* and arrays.
*
* **Details**
*
* JSON Schema:
*
* The bound must be finite; it is rounded down and clamped to zero. This check
* corresponds to `maxItems` for arrays. Strings use the same bound for
* `maxLength`, which cannot reject a string accepted by this check because a
* string has no more code points than UTF-16 code units.
*
* Arbitrary:
*
* During arbitrary generation, this applies a `maxLength`
* constraint to ensure generated strings or arrays have at most the required
* length.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isMaxLength(maxLength, annotations) {
	maxLength = normalizeCardinality(maxLength);
	return new Filter((input, _, options) => fromBoolean(input.length <= maxLength, input, options), {
		expected: `a value with a length of at most ${maxLength}`,
		representation: {
			id: "effect/schema/isMaxLength",
			payload: { maxLength }
		},
		toJsonSchema: ({ type }) => type === "string" ? maxLength === 0 ? { maxLength } : [{ maxLength }, true] : type === "array" ? { maxItems: maxLength } : type === void 0 ? [{
			maxLength,
			maxItems: maxLength
		}, true] : [{}, true],
		[STRUCTURAL_ANNOTATION_KEY]: true,
		arbitraryConstraint: { maxLength },
		...annotations
	});
}
/**
* Validates that a value's length is within the specified range. Works with
* strings and arrays.
*
* **Details**
*
* JSON Schema:
*
* Both bounds must be finite; they are rounded down and clamped to zero. Arrays
* use the same bounds for `minItems` and `maxItems`. JavaScript counts UTF-16
* code units while JSON Schema counts Unicode code points, so strings use
* `Math.ceil(minimum / 2)` for `minLength` and `maximum` for `maxLength`. These
* are the tightest bounds that cannot reject a string accepted by this check.
*
* Arbitrary:
*
* During arbitrary generation, this applies `minLength` and
* `maxLength` constraints to ensure generated strings or arrays have a length
* within the specified range.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isBetweenLength(minimum, maximum, annotations) {
	minimum = normalizeCardinality(minimum);
	maximum = normalizeCardinality(maximum);
	return makeFilterByPredicate((input) => input.length >= minimum && input.length <= maximum, {
		expected: minimum === maximum ? `a value with a length of ${minimum}` : `a value with a length between ${minimum} and ${maximum}`,
		representation: {
			id: "effect/schema/isBetweenLength",
			payload: {
				minimum,
				maximum
			}
		},
		toJsonSchema: ({ type }) => type === "string" ? maximum === 0 || Math.ceil(minimum / 2) > maximum ? {
			minLength: Math.ceil(minimum / 2),
			maxLength: maximum
		} : [{
			minLength: Math.ceil(minimum / 2),
			maxLength: maximum
		}, true] : type === "array" ? {
			minItems: minimum,
			maxItems: maximum
		} : type === void 0 ? [{
			minLength: Math.ceil(minimum / 2),
			maxLength: maximum,
			minItems: minimum,
			maxItems: maximum
		}, true] : [{}, true],
		[STRUCTURAL_ANNOTATION_KEY]: true,
		arbitraryConstraint: {
			minLength: minimum,
			maxLength: maximum
		},
		...annotations
	});
}
function normalizeCardinality(value) {
	if (!globalThis.Number.isFinite(value)) throw new globalThis.RangeError(`Expected a finite number, got ${value}`);
	return Math.max(0, Math.floor(value));
}
/**
* Validates that every own enumerable property key of an object satisfies the encoded side
* of the provided key schema.
*
* **Details**
*
* Checks both string and symbol keys. Non-enumerable and inherited properties
* are ignored.
*
* JSON Schema:
* This check corresponds to `propertyNames` in JSON Schema. Effect checks the
* decoded object's keys, including symbols, while JSON Schema checks the string
* names in the original input. Property transformations and excess-property
* handling can therefore produce different results.
*
* @stability stable
* @category validation
* @since 4.0.0
*/
function isPropertyNames(keySchema, annotations) {
	const propertyNames = toEncoded$1(keySchema.ast);
	const parser = _issue(propertyNames);
	return new Filter((input, ast, options) => {
		const keys = ownEnumerableKeys(input);
		const issues = [];
		for (const key of keys) {
			const issue = parser(key, options);
			if (issue !== void 0) {
				issues.push(new Pointer([key], issue));
				if (options.errors === "first") break;
			}
		}
		return isArrayNonEmpty(issues) ? new Composite(ast, issues, input, options) : void 0;
	}, {
		expected: "an object with property names matching the schema",
		representation: {
			id: "effect/schema/isPropertyNames",
			payload: null,
			schemas: [propertyNames]
		},
		toJsonSchema: ({ schemas, type }) => type === "object" ? { propertyNames: schemas[0] } : [{ propertyNames: schemas[0] }, true],
		[STRUCTURAL_ANNOTATION_KEY]: true,
		...annotations
	});
}
/**
* Validates that all first elements in an array of key-value tuples are unique according to Effect equality.
*
* **Details**
*
* Arbitrary:
* During arbitrary generation, this projects each entry to its key for constructive uniqueness.
*
* JSON Schema:
* JSON Schema has no equivalent constraint, so this check is omitted from generated documents.
*
* @see {@link isUnique} for validating uniqueness of complete array elements
* @stability stable
* @category validation
* @since 4.0.0
*/
function isUniqueKey(annotations) {
	return makeFilterByPredicate((input) => dedupe(input.map(([key]) => key)).length === input.length, {
		expected: "an array with unique keys",
		representation: {
			id: "effect/schema/isUniqueKey",
			payload: null
		},
		arbitraryConstraint: { uniqueBy: (entry) => entry[0] },
		...annotations
	});
}
/**
* Schema for non-empty strings. Validates that a string has at least one
* character.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const NonEmptyString = /*#__PURE__*/ String$1.check(/*#__PURE__*/ isNonEmpty());
const getErrorOptionsKey = (options) => (options?.includeStack === true ? 1 : 0) | (options?.excludeCause === true ? 2 : 0);
const getErrorOptions = (key) => {
	switch (key) {
		case 0: return;
		case 1: return { includeStack: true };
		case 2: return { excludeCause: true };
		case 3: return {
			includeStack: true,
			excludeCause: true
		};
	}
};
const defectSchemaCache = [];
/**
* Schema for unexpected defect values represented as `unknown` with a JSON
* encoded form.
*
* **When to use**
*
* Use when you need a schema for `Cause` defects or other unexpected failures
* whose runtime value may be any value.
*
* **Details**
*
* The encoded side is {@link Json}. During decoding, JSON objects with a string
* `message` property are decoded into JavaScript `Error` values, preserving a
* non-default `name` and any string `stack`. Other JSON values decode
* unchanged.
*
* During encoding, JavaScript `Error` values encode to JSON objects with
* `name`, `message`, and optional `cause` properties. Pass
* `{ includeStack: true }` to include string stack traces in encoded `Error`
* defects, or `{ excludeCause: true }` to omit causes. Other values are
* serialized through Effect's JSON formatter and then parsed back into JSON
* when possible.
*
* **Gotchas**
*
* This schema is for carrying defects across JSON boundaries, not for
* preserving every JavaScript value exactly. Some values cannot round-trip
* unchanged:
*
* - A non-`Error` object such as `{ message: "boom" }` encodes as an
*   error-shaped JSON object and decodes back as an `Error`.
* - JSON serialization normalizes unsupported values. For example,
*   `undefined` array elements encode as `null`, unsupported object properties
*   are omitted, and circular references are dropped.
* - Values that cannot be represented as JSON fall back to Effect's formatted
*   string representation.
*
* @see {@link ErrorInstance} for a schema that only accepts JavaScript `Error` values.
* @stability stable
* @category schemas
* @since 4.0.0
*/
function Defect(options) {
	const key = getErrorOptionsKey(options);
	const cached = defectSchemaCache[key];
	if (cached !== void 0) return cached;
	const schema = Json.pipe(decodeTo(Unknown, defectFromJson(getErrorOptions(key))));
	defectSchemaCache[key] = schema;
	return schema;
}
/**
* Schema for readonly maps whose keys and values conform to the provided
* schemas.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
function ReadonlyMap(key, value) {
	return makeDeclaration([key, value], ([key, value]) => {
		const array = ArraySchema(Tuple([key, value]));
		return (input, ast, options) => {
			if (input instanceof globalThis.Map) return mapBothEager(decodeUnknownEffect$1(array)([...input], options), {
				onSuccess: (array) => new globalThis.Map(array),
				onFailure: (issue) => makeCompositeAtKey(ast, "entries", issue, input, options)
			});
			return fail$2(new InvalidType(ast, input, options));
		};
	}, {
		representation: {
			id: "effect/schema/ReadonlyMap",
			payload: null
		},
		expected: "ReadonlyMap",
		toCodec: ([key, value]) => link()(ArraySchema(Tuple([key, value])), transform({
			decode: (entries) => new globalThis.Map(entries),
			encode: (map) => [...map.entries()]
		}))
	}, {
		key,
		value
	});
}
const URLString = /*#__PURE__*/ String$1.annotate({ expected: "a string that will be decoded as a URL" });
/**
* Schema for JavaScript `URL` objects.
*
* **Details**
*
* Default JSON serializer:
*
* - encodes `URL` as a `string`
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const URL$1 = /*#__PURE__*/ declare((u) => u instanceof globalThis.URL, {
	representation: {
		id: "effect/schema/URL",
		payload: null
	},
	expected: "URL",
	toCodecJson: () => link()(URLString, urlFromString)
});
const JsonString = /*#__PURE__*/ String$1.annotate({ expected: "a string that will be decoded as JSON" });
/**
* Returns a schema that decodes a JSON string and then decodes the parsed value
* using the given schema.
*
* **Details**
*
* This is useful when working with JSON-encoded strings where the actual
* structure of the value is known and described by an existing schema.
*
* During decoding, the resulting schema first parses the input string as JSON,
* using `reviver` when provided, and then runs the provided schema on the
* parsed result. During encoding, it first encodes with the provided schema and
* then passes the result to `JSON.stringify` with the optional `replacer` and
* `space`.
*
* **Example** (Formatting encoded JSON)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const schema = Schema.Struct({ a: Schema.Number })
* const schemaFromJsonString = Schema.fromJsonString(schema, { space: 2 })
*
* Schema.encodeSync(schemaFromJsonString)({ a: 1 }) // => "{\n  \"a\": 1\n}"
* ```
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
function fromJsonString(schema, options) {
	return JsonString.pipe(decodeTo(schema, fromJsonString$1(options)));
}
/**
* Schema that parses a string into a finite number.
*
* **Details**
*
* Decoding:
* - A `string` is decoded as a finite number, rejecting `NaN`, `Infinity`, and
*   `-Infinity` values.
*
* Encoding:
* - A finite number is encoded as a `string`, preserving negative zero as `"-0"`.
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const FiniteFromString = /*#__PURE__*/ String$1.annotate({ expected: "a string that will be decoded as a finite number" }).pipe(/*#__PURE__*/ decodeTo(Finite, numberFromString));
/**
* Decodes a URI component encoded string into a UTF-8 string.
* Can be used to store data in a URL.
*
* **Details**
*
* Decoding:
* - A **valid** URI component encoded string is decoded as a UTF-8 `string`.
*
* Encoding:
* - A `string` is encoded as a URI component encoded string.
* - Encoding fails if the string contains an unpaired UTF-16 surrogate.
*
* **Example** (Decoding URI component strings)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* const PaginationSchema = Schema.Struct({
*   maxItemPerPage: Schema.Number,
*   page: Schema.Number
* })
*
* const UrlSchema = Schema.StringFromUriComponent.pipe(
*   Schema.decodeTo(Schema.fromJsonString(PaginationSchema))
* )
*
* Schema.encodeSync(UrlSchema)({ maxItemPerPage: 10, page: 1 }) // => "%7B%22maxItemPerPage%22%3A10%2C%22page%22%3A1%7D"
* ```
*
* @stability stable
* @category schemas
* @since 3.12.0
*/
const StringFromUriComponent = /*#__PURE__*/ String$1.annotate({ expected: "a URI component encoded string that will be decoded as a UTF-8 string" }).pipe(/*#__PURE__*/ decodeTo(String$1, stringFromUriComponent));
const Base64String = /*#__PURE__*/ String$1.annotate({
	expected: "a base64 encoded string that will be decoded as Uint8Array",
	format: "byte",
	contentEncoding: "base64"
});
/**
* Schema for JavaScript `Uint8Array` objects.
*
* **Details**
*
* Default JSON serializer:
*
* The default JSON serializer encodes Uint8Array as a Base64 encoded string.
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const Uint8Array$1 = /*#__PURE__*/ declare((u) => u instanceof globalThis.Uint8Array, {
	representation: {
		id: "effect/schema/Uint8Array",
		payload: null
	},
	expected: "Uint8Array",
	toCodecJson: () => link()(Base64String, uint8ArrayFromBase64String)
});
const dateTimeUtcFromString = /*#__PURE__*/ transformEffect({
	decode: (s, options) => {
		return match(make$4(s), {
			onNone: () => fail$2(new InvalidValue({ expected: "a valid UTC DateTime string" }, s, options)),
			onSome: (result) => succeed$3(toUtc(result))
		});
	},
	encode: (utc) => succeed$3(formatIso(utc))
});
const arbitraryMinimumDateTimestamp = -864e13;
const arbitraryMaximumDateTimestamp = 864e13;
function dateTimeArbitraryBounds(constraint, domainMinimum, domainMaximum) {
	const minimum = Math.max(domainMinimum, constraint?.minimum === void 0 ? domainMinimum : constraint.minimum.epochMilliseconds + (constraint.exclusiveMinimum === true ? 1 : 0));
	const maximum = Math.min(domainMaximum, constraint?.maximum === void 0 ? domainMaximum : constraint.maximum.epochMilliseconds - (constraint.exclusiveMaximum === true ? 1 : 0));
	return minimum <= maximum ? [minimum, maximum] : [domainMinimum, domainMaximum];
}
function dateTimeArbitraryInteger(minimum, maximum) {
	return Int.check(isBetween({
		minimum,
		maximum
	}));
}
/**
* Schema for `DateTime.Utc` values.
*
* **When to use**
*
* Use to validate existing `DateTime.Utc` schema values and use the default JSON
* codec that represents them as UTC ISO strings.
*
* **Details**
*
* The default JSON codec decodes UTC ISO strings into `DateTime.Utc` values and
* encodes `DateTime.Utc` values as UTC ISO strings.
*
* @see {@link DateTimeUtcFromString} for decoding date-time strings into UTC values
* @see {@link DateTimeUtcFromDate} for decoding JavaScript Date values into UTC values
* @see {@link DateTimeUtcFromMillis} for decoding epoch milliseconds into UTC values
* @see {@link DateTimeZoned} for preserving zoned DateTime values
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const DateTimeUtc = /*#__PURE__*/ declare((u) => isDateTime(u) && isUtc(u), {
	representation: {
		id: "effect/schema/DateTimeUtc",
		payload: null
	},
	expected: "DateTime.Utc",
	toCodecArbitrary: ({ constraint }) => {
		const [minimum, maximum] = dateTimeArbitraryBounds(constraint, arbitraryMinimumDateTimestamp, arbitraryMaximumDateTimestamp);
		return linkDecoding()(dateTimeArbitraryInteger(minimum, maximum), transform$1(makeUnsafe));
	},
	toCodecJson: () => link()(String$1, dateTimeUtcFromString),
	toFormatter: () => (utc) => utc.toString()
});
/**
* Schema that decodes a date-time string into a `DateTime.Utc`.
*
* **Details**
*
* Decoding:
*
* - A string accepted by `DateTime.make` is parsed and normalized to UTC. Strings
*   without an explicit zone are interpreted as UTC.
*
* Encoding:
*
* - A `DateTime.Utc` is encoded as a UTC ISO 8601 string.
*
* @see {@link DateTimeUtcFromDate} for decoding JavaScript Date values into UTC values
* @see {@link DateTimeUtcFromMillis} for decoding epoch milliseconds into UTC values
* @see {@link DateFromString} for decoding strings into JavaScript Date instances
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const DateTimeUtcFromString = /*#__PURE__*/ String$1.annotate({ expected: "a string that will be decoded as a DateTime.Utc" }).pipe(/*#__PURE__*/ decodeTo(DateTimeUtc, dateTimeUtcFromString));
const durationFromMillis = /*#__PURE__*/ transform({
	decode: (i) => millis(i),
	encode: (a) => toMillis(a)
});
/**
* Schema for `Duration` values.
*
* **Details**
*
* The default JSON serializer encodes `Duration` as a tagged object with the
* duration type and value.
*
* **Example** (Defining a Duration schema)
*
* ```ts import.meta.vitest
* import { Duration, Schema } from "effect"
*
* Schema.decodeUnknownSync(Schema.Duration)(Duration.seconds(5)) // => Duration.seconds(5)
* ```
*
* @stability stable
* @category schemas
*
* @since 3.10.0
*/
const Duration = /*#__PURE__*/ declare(isDuration, {
	representation: {
		id: "effect/schema/Duration",
		payload: null
	},
	expected: "Duration",
	toCodecJson: () => link()(Union([
		Struct({ _tag: Literal("Infinity") }),
		Struct({ _tag: Literal("NegativeInfinity") }),
		Struct({
			_tag: Literal("Nanos"),
			value: BigInt$1
		}),
		Struct({
			_tag: Literal("Millis"),
			value: Int
		})
	]), transform({
		decode: (e) => {
			switch (e._tag) {
				case "Infinity": return infinity;
				case "NegativeInfinity": return negativeInfinity;
				case "Nanos": return nanos(e.value);
				case "Millis": return millis(e.value);
			}
		},
		encode: (duration) => {
			switch (duration.value._tag) {
				case "Infinity": return { _tag: "Infinity" };
				case "NegativeInfinity": return { _tag: "NegativeInfinity" };
				case "Nanos": return {
					_tag: "Nanos",
					value: duration.value.nanos
				};
				case "Millis": return {
					_tag: "Millis",
					value: duration.value.millis
				};
			}
		}
	}))
});
/**
* Schema that decodes a number into a `Duration`, treating the number as
* milliseconds.
*
* **Details**
*
* Decoding:
* - A finite or infinite number is decoded as a `Duration`
*
* Encoding:
* - A `Duration` is encoded to a finite or infinite number of milliseconds
*
* **Gotchas**
*
* `NaN` is decoded as `Duration.zero`, matching `Duration.millis`.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
const DurationFromMillis = /*#__PURE__*/ Number$1.pipe(/*#__PURE__*/ decodeTo(Duration, durationFromMillis));
function hashMapLink(entries) {
	return link()(entries, transform({
		decode: fromIterable,
		encode: toEntries
	}));
}
/**
* Schema for hash maps whose keys and values conform to the provided schemas.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
function HashMap(key, value) {
	return makeDeclaration([key, value], ([key, value]) => {
		const entries = ArraySchema(Tuple([key, value]));
		return (input, ast, options) => {
			if (isHashMap(input)) return mapBothEager(decodeUnknownEffect$1(entries)(toEntries(input), options), {
				onSuccess: fromIterable,
				onFailure: (issue) => makeCompositeAtKey(ast, "entries", issue, input, options)
			});
			return fail$2(new InvalidType(ast, input, options));
		};
	}, {
		representation: {
			id: "effect/schema/HashMap",
			payload: null
		},
		expected: "HashMap",
		toCodec: ([key, value]) => hashMapLink(ArraySchema(Tuple([key, value]))),
		toCodecArbitrary: ({ constraint, typeParameters: [key, value] }) => hashMapLink(withArrayLengthConstraints(ArraySchema(Tuple([key, value])).check(isUniqueKey()), constraint?.minSize, constraint?.maxSize)),
		toEquivalence: ([key, value]) => makeCompareMap(key, value)
	}, {
		key,
		value
	});
}
/**
* Schema for `Option<A>` values.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
function Option(value) {
	return makeSchema(makeOptionAST(value.ast), { value });
}
function makeOptionAST(child, encoding) {
	return new Declaration([child], ([field]) => {
		const value = makeSchema(field);
		return (input, ast, options) => {
			if (isOption(input)) {
				if (isNone(input)) return succeedNone;
				return mapBothEager(decodeUnknownEffect$1(value)(input.value, options), {
					onSuccess: some,
					onFailure: (issue) => makeCompositeAtKey(ast, "value", issue, input, options)
				});
			}
			return fail$2(new InvalidType(ast, input, options));
		};
	}, {
		representation: {
			id: "effect/schema/Option",
			payload: null
		},
		expected: "Option",
		toCodec: ([value]) => link()(Union([Struct({
			_tag: Literal("Some"),
			value
		}), Struct({ _tag: Literal("None") })]), transform({
			decode: (e) => e._tag === "None" ? none() : some(e.value),
			encode: (o) => isSome(o) ? {
				_tag: "Some",
				value: o.value
			} : { _tag: "None" }
		}))
	}, void 0, encoding);
}
function optionFrom(schema, from, transformation) {
	const ast = makeOptionAST(toType$1(schema.ast), [new Link(from.ast, transformation)]);
	return makeLazyTo(ast, {
		from,
		ast,
		input: schema,
		make: makeValueTarget,
		value: void 0
	});
}
function makeValueTarget(ast, schema) {
	return makeSchema(getContextOwner(ast), { value: makeWrapper(ast.typeParameters[0], schema) });
}
let optionFromNullOr;
/**
* Decodes a nullable, required value `T` to a required `Option<T>` value.
*
* **Details**
*
* Decoding maps `null` to `None` and all other values to `Some`. Encoding maps
* `None` to `null` and maps `Some` to its value.
*
* @stability stable
* @category schemas
* @since 3.10.0
*/
function OptionFromNullOr(schema) {
	return optionFrom(schema, NullOr(schema), optionFromNullOr ??= optionFromNullOr$1());
}
/**
* Schema for `Redacted` values, which hide their contents from inspection.
*
* **Details**
*
* Options:
*
* - `label`: When provided, the schema will behave as follows:
*   - Values will be validated against the label in addition to the wrapped schema
*   - The default JSON serializer will deserialize into a `Redacted` instance with the label
*   - The arbitrary generator will produce a `Redacted` instance with the label
*   - The formatter will return the label
* - `disallowJsonEncode`: When set to `true`, when attempting to encode a `Redacted` instance
*   into JSON, it will fail with an error. This is useful when the wrapped schema is
*   sensitive and should not be exposed in JSON.
*
* @see {@link RedactedFromValue} for decoding raw values and wrapping them in `Redacted`.
* @stability stable
* @category schemas
* @since 3.10.0
*/
function Redacted(value, options) {
	return makeSchema(makeRedactedAST(value.ast, options), { value });
}
function makeRedactedAST(child, options, encoding) {
	const label = typeof options?.label === "string" ? options.label : void 0;
	const disallowJsonEncode = options?.disallowJsonEncode === true;
	const normalizedOptions = label !== void 0 ? disallowJsonEncode ? {
		label,
		disallowJsonEncode: true
	} : { label } : disallowJsonEncode ? { disallowJsonEncode: true } : void 0;
	return new Declaration([child], ([field]) => {
		const decodeValue = run(field);
		const decodeLabel = label !== void 0 ? run(new Literal$1(label)) : void 0;
		return (input, ast, poptions) => {
			if (isRedacted(input)) {
				const checkLabel = decodeLabel !== void 0 ? mapErrorEager(decodeLabel(input.label, poptions), (issue) => new Pointer(["label"], issue)) : void_$1;
				return flatMapEager(checkLabel, () => mapBothEager(decodeValue(value(input), poptions), {
					onSuccess: (value) => make$3(value, { label: input.label }),
					onFailure: () => {
						return new Composite(ast, [new Pointer(["value"], new InvalidValue(void 0, input, poptions))], input, poptions);
					}
				}));
			}
			return fail$2(new InvalidType(ast, input, poptions));
		};
	}, {
		representation: {
			id: "effect/schema/Redacted",
			payload: normalizedOptions ?? null
		},
		expected: "Redacted",
		toCodecJson: ([value$3]) => link()(value$3, {
			decode: transform$1((e) => make$3(e, { label })),
			encode: disallowJsonEncode ? forbidden((oe) => "Cannot serialize Redacted" + (isSome(oe) && typeof oe.value.label === "string" ? ` with label: "${oe.value.label}"` : "")) : transform$1(value)
		}),
		toEquivalence: ([value]) => makeEquivalence(value)
	}, void 0, encoding);
}
const immerable = /*#__PURE__*/ globalThis.Symbol.for("immer-draftable");
const payloadToken = {};
function makeClass(Inherited, identifier, struct$1, annotations, proto) {
	const ClassTypeId = `~effect/Schema/Class/${identifier}`;
	let node;
	let schema;
	function getClassAST(self) {
		return node ??= makeClassAST(self, struct$1, identifier, ClassTypeId, annotations);
	}
	function getClassSchema(self) {
		const ast = getClassAST(self);
		return schema ??= makeDecodeTo(ast, {
			from: struct$1,
			to: makeSchema(getContextOwner(ast))
		});
	}
	const out = class extends Inherited {
		constructor(...[input, options]) {
			const payload = options?.["~payload"];
			const value = payload?.token === payloadToken ? payload.value : struct$1.make(input ?? {}, options);
			super(value, {
				...options,
				disableChecks: true,
				"~payload": {
					token: payloadToken,
					value
				}
			});
		}
		static [TypeId] = TypeId;
		get [ClassTypeId]() {
			return ClassTypeId;
		}
		static [immerable] = true;
		static identifier = identifier;
		static fields = struct$1.fields;
		static get ast() {
			return getClassAST(this);
		}
		static pipe() {
			return pipeArguments(this, arguments);
		}
		static rebuild(ast) {
			return getClassSchema(this).rebuild(ast);
		}
		static make(input, options) {
			return makeClassSync(toType$1(getClassAST(this)), input ?? {}, options, (fields) => makeClassTrusted(this, fields));
		}
		static makeOption(input, options) {
			return makeOption(getClassSchema(this))(input ?? {}, options);
		}
		static makeEffect(input, options) {
			return getClassSchema(this).makeEffect(input ?? {}, options);
		}
		static annotate(annotations) {
			return this.rebuild(annotate(this.ast, annotations));
		}
		static annotateKey(annotations) {
			return this.rebuild(annotateKey(this.ast, annotations));
		}
		static check(...checks) {
			return this.rebuild(appendChecks(this.ast, checks));
		}
		static extend(identifier) {
			return (schema, annotations) => {
				const isStructExtension = isStruct(schema);
				const fields = {
					...struct$1.fields,
					...isStructExtension ? schema.fields : schema
				};
				const ast = struct(fields, struct$1.ast.checks, { identifier });
				return makeClass(this, identifier, makeStruct(isStructExtension ? appendChecks(ast, schema.ast.checks) : ast, fields), annotations, proto);
			};
		}
		static mapFields(f, options) {
			return struct$1.mapFields(f, options);
		}
	};
	Object.defineProperties(out.prototype, proto(identifier));
	return out;
}
/**
* Constructs a class instance from fields that were already validated against
* the class struct, without running the constructor's schema pass.
*
* @internal
*/
function makeClassTrusted(self, fields) {
	return new self(fields, { "~payload": {
		token: payloadToken,
		value: fields
	} });
}
function getClassTransformation(self) {
	return new Transformation(transform$1((input) => makeClassTrusted(self, input)), passthrough$2());
}
function makeClassAST(self, from, identifier, ClassTypeId, annotations) {
	const isClassValue = (input) => input instanceof self || hasProperty(input, ClassTypeId);
	const transformation = getClassTransformation(self);
	return new Declaration([from.ast], () => (input, ast, options) => {
		return isClassValue(input) ? succeed$3(input) : fail$2(new InvalidType(ast, input, options));
	}, {
		identifier,
		[CONSTRUCTOR_ANNOTATION_KEY]: ([from]) => ({
			isConstructed: isClassValue,
			link: new Link(from, transformation)
		}),
		toCodec: ([from]) => new Link(from.ast, transformation),
		toEquivalence: ([from]) => from,
		toFormatter: ([from]) => (t) => `${self.identifier}(${from(t)})`,
		[SENTINELS_ANNOTATION_KEY]: collectSentinels(from.ast),
		...annotations
	}, void 0, [new Link(from.ast, transformation)]);
}
function isStruct(schema) {
	return isSchema(schema);
}
/**
* Creates a schema-backed class whose constructor validates input against a
* {@link Struct} schema. Construction throws an `Error` with a
* `SchemaIssue.Issue` in its `cause` on invalid input.
*
* **When to use**
*
* Use when you need a schema-backed data class with validated construction,
* schema-derived decoding/encoding, and class-style methods or inheritance.
*
* **Details**
*
* Pass the desired class type as the first type parameter. The second optional
* type parameter can be used to add nominal brands.
*
* The `identifier` is the schema's stable runtime name. It is exposed on the
* class, stored in the schema AST, and used to label diagnostics and generated
* references as well as to format class instances.
*
* It also derives a runtime marker that recognizes instances across hot module
* reloads, where `instanceof` can fail because the constructor has been
* replaced. The identifier is explicit because the outer JavaScript class name
* is not available while the `extends` expression is evaluated and may change
* through renaming or minification.
*
* **Gotchas**
*
* To subclass a `Schema.Class`, use `Base.extend<Self>(...)`, even when only
* adding methods or getters. Pass `{}` for the fields when none are added.
* Plain `class Child extends Base` is unsupported.
*
* Passing `disableChecks: true` skips filters and checks, not parsing of types
* and structure. Wrong types and shapes are still rejected, and constructor
* defaults still apply.
*
* **Example** (Defining a basic class)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* class Person extends Schema.Class<Person>("Person")({
*   name: Schema.String,
*   age: Schema.Number
* }) {}
*
* const alice = new Person({ name: "Alice", age: 30 })
* alice.name // => "Alice"
* String(alice) // => "Person({\"name\":\"Alice\",\"age\":30})"
* ```
*
* **Example** (Extending a class)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* class Animal extends Schema.Class<Animal>("Animal")({
*   name: Schema.String
* }) {}
*
* class Dog extends Animal.extend<Dog>("Dog")({
*   breed: Schema.String
* }) {}
*
* const dog = new Dog({ name: "Rex", breed: "Labrador" })
* dog.name // => "Rex"
* dog.breed // => "Labrador"
* ```
*
* @see {@link TaggedClass} for adding a `_tag` literal field to the class schema
* @see {@link Error} for defining schema-backed error classes
* @see {@link TaggedError} for defining tagged schema-backed error classes
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const Class = (identifier) => (schema, annotations) => {
	const struct = isStruct(schema) ? schema : Struct(schema);
	return makeClass(Class$2, identifier, struct, annotations, (identifier) => ({ toString: {
		value() {
			return `${identifier}(${format({ ...this })})`;
		},
		writable: true,
		configurable: true
	} }));
};
/**
* Defines a schema-backed class with an automatically populated `_tag` field.
*
* **When to use**
*
* Use to define class instances that are validated by a schema and participate
* in tagged union matching.
*
* **Details**
*
* The optional `identifier` parameter overrides the schema identifier;
* it defaults to the `tag` value.
*
* **Example** (Defining a tagged class)
*
* ```ts import.meta.vitest
* import { Schema } from "effect"
*
* class Circle extends Schema.TaggedClass<Circle>()("Circle", {
*   radius: Schema.Number
* }) {}
*
* const c = new Circle({ radius: 5 })
* c._tag // => "Circle"
* c.radius // => 5
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const TaggedClass = (identifier) => {
	return (tagValue, schema, annotations) => {
		const struct = isStruct(schema) ? schema.mapFields((fields) => ({
			_tag: tag(tagValue),
			...fields
		}), { unsafePreserveChecks: true }) : TaggedStruct(tagValue, schema);
		return Class(identifier ?? tagValue)(struct, annotations);
	};
};
/**
* Creates a schema-backed error class that can be used as a typed,
* yieldable error in Effect programs. Combines {@link Class} validation with
* the `YieldableError` interface so instances can be yielded directly inside
* `Effect.gen`.
*
* **Example** (Schema-backed error)
*
* ```ts import.meta.vitest
* import { Effect, Schema } from "effect"
*
* class NotFound extends Schema.Error<NotFound>("NotFound")({
*   id: Schema.Number
* }) {}
*
* const program = Effect.gen(function*() {
*   yield* new NotFound({ id: 1 })
* })
* const error = await Effect.runPromise(Effect.flip(program))
* error.id // => 1
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Error$1 = (identifier) => (schema, annotations) => {
	const struct = isStruct(schema) ? schema : Struct(schema);
	return makeClass(Error$2, identifier, struct, annotations, (identifier) => ({ name: {
		value: identifier,
		writable: true,
		configurable: true
	} }));
};
/**
* Defines a schema-backed yieldable error class with an automatically populated
* `_tag` field.
*
* **When to use**
*
* Use to define typed errors that are schema validated, yielded in `Effect.gen`,
* and matched as tagged union members.
*
* **Example** (Defining a tagged error class)
*
* ```ts import.meta.vitest
* import { Effect, Schema } from "effect"
*
* class NotFound extends Schema.TaggedError<NotFound>()("NotFound", {
*   id: Schema.Number
* }) {}
*
* const program = Effect.gen(function*() {
*   yield* new NotFound({ id: 42 })
* })
* const error = await Effect.runPromise(Effect.flip(program))
* error._tag // => "NotFound"
* error.id // => 42
* ```
*
* @stability stable
* @category constructors
* @since 3.10.0
*/
const TaggedError = (identifier) => {
	return (tagValue, schema, annotations) => {
		const struct = isStruct(schema) ? schema.mapFields((fields) => ({
			_tag: tag(tagValue),
			...fields
		}), { unsafePreserveChecks: true }) : TaggedStruct(tagValue, schema);
		return Error$1(identifier ?? tagValue)(struct, annotations);
	};
};
/**
* Derives a canonical JSON codec from a schema. The encoded form is `Json`, and
* decoding produces the schema's `Type`.
*
* **Details**
*
* Derivation does not run transformations. Annotation links may be asynchronous,
* may fail, and may use optional services; the consuming parser chooses the
* execution and failure handling. Because hooks do not widen the returned
* service types, links cannot require services not declared by the input schema.
*
* **Gotchas**
*
* Declarations without a `toCodecJson` or `toCodec` annotation use `Json` as
* their encoded schema. This keeps codec construction total, but encoding or
* decoding can still fail when declaration values are not JSON values. A
* `toCodecJson` callback can return `undefined` when the declaration is already
* in canonical JSON form. When derivation adds an artificial transformation,
* checks and annotations remain on its source node rather than being copied to
* the JSON target. Source checks still run after the transformation.
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const toCodecJson = toCodecJson$1;
/**
* Converts a schema to the StringTree canonical codec, where every leaf value
* becomes a string while preserving the original structure.
*
* **Details**
*
* Derivation does not run transformations. Annotation links may be asynchronous,
* may fail, and may use optional services; the consuming parser chooses the
* execution and failure handling. Links cannot require services not declared by
* the input schema because hooks do not widen the returned service types.
*
* **Gotchas**
*
* Declarations must provide a structural `toCodecStringTree`, `toCodecJson`, or
* `toCodec` encoding. A callback can return `undefined` when the declaration is
* already in canonical StringTree form.
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const toCodecStringTree = toCodecStringTree$1;
/**
* Schema that accepts and validates any immutable JSON-compatible value.
*
* **Example** (Validating a JSON value)
*
* ```ts import.meta.vitest
* import { Option, Schema } from "effect"
*
* Schema.decodeUnknownOption(Schema.Json)({ key: [1, true, null] }) // => Option.some({ key: [1, true, null] })
* ```
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
const Json = /*#__PURE__*/ makeSchema(Json$1);

export { ArraySchema, BigInt$1 as BigInt, Boolean, BooleanLiterals, Class, Clock, DateTimeUtc, DateTimeUtcFromString, Defect, Duration, DurationFromMillis, Equivalence, Error$1 as Error, FalseLiterals, Finite, FiniteFromString, HashMap, Int, InvalidValue, Literal, Literals, Natural, Never, NonEmptyArray, NonEmptyString, NullOr, Number$1 as Number, Option, OptionFromNullOr, Pointer, ReadonlyMap, Record, Redacted, SchemaError, String$1 as String, StringFromUriComponent, Struct, StructWithRest, TaggedClass, TaggedError, TaggedStruct, TemplateLiteral, Transformation, TrueLiterals, Tuple, URL$1 as URL, Uint8Array$1 as Uint8Array, UndefinedOr, Union, Unknown, addDuration, annotateEncoded, applyToSelfOrLastLinkEncoding, brand, check, compose, currentTimeMillis, currentTimeNanos, declare, decodeEffect, decodeSync, decodeTo, decodeTo$1, decodeUnknownEffect, decodeUnknownEffect$1, decodeUnknownExit, decodeUnknownOption, decodeUnknownResult, defaultLeafHook, distance, encode, encodeEffect, encodeSync, encodeUnknownEffect, encodeUnknownSync, entries, formatIso, formatIsoDate, fromIterable, fromJsonString, getIndexSignatureKeys, has, instanceOf, is, isBetween, isGreaterThan, isGreaterThan$1, isGreaterThanOrEqualTo, isGreaterThanOrEqualTo$1, isInt, isIssue, isLessThan, isLessThanOrEqualTo, isMaxLength, isMinLength, isNonEmpty, isNonEmpty$1, isObjects, isPattern, isPropertyNames, isRedacted, isSchemaError, make, make$3 as make$1, make$4 as make$2, makeFilter, makeFormatterStandardSchemaV1, makeUnsafe, map, max, monotonicTimeNanos, now, omit, optional, optionalKey, passthrough$2 as passthrough, remove, resolveDescription, set, split, splitKeyValue, startOf, suspend, tag, toCodecJson, toCodecStringTree, toEncoded$1 as toEncoded, toEntries, toEpochMillis, toType, toUtc, toWellFormed, transform, transform$1, transformEffect, transformEffect$1, unknown, value, withConstructorDefault, withDecodingDefaultKey, withDecodingDefaultTypeKey };