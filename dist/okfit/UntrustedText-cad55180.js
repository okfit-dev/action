import { fromInput, getOrUndefined$2 as getOrUndefined, hasProperty, isCause, isDieReason, isExit, isFailReason, isFailure, isFinite, isFunction, isNegative, isString, parts } from "./Effect-6ccf44c2.js";

// ../../node_modules/.pnpm/@effected+telemetry@0.1.1_effect@4.2.2/node_modules/@effected/telemetry/CauseMessage.js
/** How many nodes of a cause chain the walk reads before stopping, so a cyclic chain cannot spin. */
const CAUSE_DEPTH = 8;
/**
* The message a single node carries: a thrown string, or a non-empty string `message` property. A getter or
* proxy trap that throws is a node with no message.
*/
const messageAt = (node) => {
	try {
		const text = isString(node) ? node : hasProperty(node, "message") && isString(node.message) ? node.message : void 0;
		return text === void 0 || text.trim() === "" ? void 0 : text;
	} catch {
		return;
	}
};
/** The next link of the chain: a node's `cause`, or `undefined` when it has none or reading it throws. */
const causeAt = (node) => {
	try {
		return hasProperty(node, "cause") ? node.cause : void 0;
	} catch {
		return;
	}
};
/**
* Every distinct non-empty message a preserved cause chain carries, nearest
* first and joined with a colon and a space, or `undefined` when nothing along
* it has one.
*
* @remarks
* A `Schema.Defect()` field holds whatever was thrown, so the read is guarded
* rather than assumed: `Predicate.hasProperty` + `Predicate.isString` accepts
* an `Error`, a cross-realm `Error` that fails `instanceof`, a plain
* `{ message }` object and a thrown string alike. An empty or whitespace-only
* message counts as none. The walk follows `cause` links because a wrapper's
* text is often the generic summary and the driver's text underneath is the
* actionable detail, yet a wrapper that composes its own context must not
* lose it either; so nothing is dropped, and a deeper text the nearer one
* already contains is not repeated. The walk is bounded, so a cycle terminates.
*
* It never throws: every property read is guarded, so a `message` getter that throws leaves that link
* without text, and a `cause` getter that throws ends the walk with what was found so far.
*
* @public
*/
const causeMessage = (cause) => {
	let message;
	let node = cause;
	for (let depth = 0; depth < CAUSE_DEPTH && node !== void 0 && node !== null; depth++) {
		const text = messageAt(node);
		if (text !== void 0) {
			if (message === void 0 || text.includes(message)) message = text;
			else if (!message.includes(text)) message = `${message}: ${text}`;
		}
		node = causeAt(node);
	}
	return message;
};

// ../../node_modules/.pnpm/@effected+source@0.6.1/node_modules/@effected/source/TerminalText.js
/**
* The characters that are unsafe to print in text from another party, as code-point classes.
*
* @packageDocumentation
*/
/**
* Which code points of a text someone else wrote can act on a terminal or change the order a reader sees, and the two
* operations a caller builds its own escaping from.
*
* @remarks
* This is the table, not a policy. A log line, a workflow command, a commit report and a JSON document each write such
* a character in their own way, and some treat more characters than these. Each takes the classes it needs from here,
* so that no two of them disagree about what a control character or a bidi control is.
*
* An escape sequence is not a class of its own: every one, ANSI or OSC, opens with ESC or a C1 control, so text with
* no control character left holds no sequence that can act.
*
* Every member is pure and linear in the text.
*
* @example
* ```ts
* import { TerminalText } from "@effected/source";
*
* const strip = (text: string) => TerminalText.replaceUnsafe(text, () => "");
* const escape = (text: string) => TerminalText.replaceUnsafe(text, (code) => `U+${code.toString(16)}`);
*
* strip("red \u001b[31malert"); // "red [31malert"
* escape("a\u202eb"); // "aU+202eb"
* ```
*
* @public
*/
var TerminalText = class TerminalText {
	constructor() {}
	/**
	* The controls that are not white space, as the body of a regular-expression character class: C0 without tab, line
	* feed, vertical tab, form feed and carriage return, then DEL, then C1 without next line U+0085.
	*
	* @remarks
	* For a caller that builds a larger class around it: `new RegExp("[" + TerminalText.HIDDEN_CONTROLS + "]", "g")`.
	* It is written in escapes, so it holds no control character itself, and means the same with and without the `u`
	* flag.
	*/
	static HIDDEN_CONTROLS = String.raw`\u0000-\u0008\u000E-\u001F\u007F-\u0084\u0086-\u009F`;
	/**
	* Whether a code point is a control character: C0 (U+0000 to U+001F), DEL (U+007F) or C1 (U+0080 to U+009F). Tab,
	* line feed and carriage return are controls.
	*
	* @param codePoint - the code point
	*/
	static isControl(codePoint) {
		return codePoint >= 0 && codePoint <= 31 || codePoint >= 127 && codePoint <= 159;
	}
	/**
	* Whether a code point is the line separator U+2028 or the paragraph separator U+2029, which end a line without
	* being control characters.
	*
	* @param codePoint - the code point
	*/
	static isLineSeparator(codePoint) {
		return codePoint === 8232 || codePoint === 8233;
	}
	/**
	* Whether a code point is a bidirectional control, by Unicode's `Bidi_Control` property: the Arabic letter mark
	* U+061C, the left-to-right and right-to-left marks U+200E and U+200F, the embeddings and overrides U+202A to
	* U+202E, and the isolates U+2066 to U+2069.
	*
	* @param codePoint - the code point
	*/
	static isBidiControl(codePoint) {
		return codePoint === 1564 || codePoint === 8206 || codePoint === 8207 || codePoint >= 8234 && codePoint <= 8238 || codePoint >= 8294 && codePoint <= 8297;
	}
	/**
	* Whether a code point draws an empty cell without being white space: the braille blank U+2800 and the Hangul
	* fillers U+3164, U+115F, U+1160 and U+FFA0.
	*
	* @remarks
	* Such a character hides, and does nothing else, so {@link TerminalText.isUnsafe} leaves it out.
	*
	* @param codePoint - the code point
	*/
	static isBlankFiller(codePoint) {
		return codePoint === 10240 || codePoint === 12644 || codePoint === 4447 || codePoint === 4448 || codePoint === 65440;
	}
	/**
	* Whether a code point may not reach a terminal as itself from text someone else wrote: a control character, a line
	* or paragraph separator, or a bidirectional control. Tab and line feed are among them.
	*
	* @param codePoint - the code point
	*/
	static isUnsafe(codePoint) {
		return TerminalText.isControl(codePoint) || TerminalText.isLineSeparator(codePoint) || TerminalText.isBidiControl(codePoint);
	}
	/**
	* `text` with each character {@link TerminalText.isUnsafe} names replaced, and everything else exactly as given.
	*
	* @param text - the text
	* @param replacement - what to write for a code point: `""` removes it
	*/
	static replaceUnsafe(text, replacement) {
		let out = "";
		let from = 0;
		for (let index = 0; index < text.length; index++) {
			const unit = text.charCodeAt(index);
			if (!TerminalText.isUnsafe(unit)) continue;
			out += text.slice(from, index) + replacement(unit);
			from = index + 1;
		}
		return from === 0 ? text : out + text.slice(from);
	}
	/**
	* `text` with every UTF-16 code unit spelled as JSON spells one, a backslash, `u` and four lowercase hexadecimal
	* digits, so a character outside the BMP is a surrogate pair of escapes. Inside a JSON string it decodes to `text`.
	*
	* @param text - the characters to spell, usually one
	*/
	static jsonEscape(text) {
		let out = "";
		for (let index = 0; index < text.length; index++) out += `\\u${text.charCodeAt(index).toString(16).padStart(4, "0")}`;
		return out;
	}
};

// ../../node_modules/.pnpm/@effected+kit@0.26.1_effect@4.2.2/node_modules/@effected/kit/DurationWords.js
const WORD_UNITS = [
	{
		unit: "days",
		singular: "day",
		part: "days"
	},
	{
		unit: "hours",
		singular: "hour",
		part: "hours"
	},
	{
		unit: "minutes",
		singular: "minute",
		part: "minutes"
	},
	{
		unit: "seconds",
		singular: "second",
		part: "seconds"
	},
	{
		unit: "milliseconds",
		singular: "millisecond",
		part: "millis"
	}
];
const format = (input, options) => {
	const max = options?.parts ?? 2;
	if (max !== Number.POSITIVE_INFINITY && (!Number.isInteger(max) || max < 1)) throw new RangeError(`DurationWords.format: parts must be a positive integer or Infinity, received ${max}`);
	const smallest = options?.smallest ?? "milliseconds";
	const last = WORD_UNITS.findIndex((entry) => entry.unit === smallest);
	if (last === -1) throw new RangeError(`DurationWords.format: smallest must be a duration unit, received ${String(smallest)}`);
	const zero = `0 ${smallest}`;
	const duration = getOrUndefined(fromInput(input));
	if (duration === void 0 || isNegative(duration)) return zero;
	if (!isFinite(duration)) return "infinity";
	const fragments = parts(duration);
	const words = [];
	for (const entry of WORD_UNITS.slice(0, last + 1)) {
		if (words.length >= max) break;
		const n = fragments[entry.part];
		if (n !== 0) words.push(`${n} ${n === 1 ? entry.singular : `${entry.singular}s`}`);
	}
	return words.length === 0 ? zero : words.join(" ");
};
/**
* A duration in words, for a sentence: `5 minutes`, `1 minute`, `2 hours 30 minutes`, `1 day 4 hours`. Pure and
* platform-free, so a library with no CLI dependency writes a tolerance or a timeout the way a CLI does.
*
* @remarks
* `@effected/cli-kit` publishes the same function as `Fmt.durationWords`, which delegates here.
*
* @example
* ```ts
* import { DurationWords } from "@effected/kit"
* import { Duration } from "effect"
*
* DurationWords.format(Duration.minutes(150)) // => "2 hours 30 minutes"
* DurationWords.format("90 seconds", { parts: 1 }) // => "1 minute"
* DurationWords.format(Duration.millis(90_500), { smallest: "seconds" }) // => "1 minute 30 seconds"
* ```
*
* @public
*/
var DurationWords = class {
	constructor() {}
	/**
	* A duration in words: `5 minutes`, `1 minute`, `2 hours 30 minutes`, `1 day 4 hours`.
	*
	* @remarks
	* The units are days (24 hours), hours, minutes, seconds and milliseconds; weeks, months and years are never
	* written, since their length depends on a calendar. The duration is balanced into those units as core's
	* `Duration.parts` balances it, the units that are zero are skipped, and the first `parts` of the rest (two by
	* default) are written, each with its count and its noun, singular for exactly one, joined by spaces with no
	* `and` or commas. So `1 day 0 hours 5 minutes` is `1 day 5 minutes`.
	*
	* Nothing is rounded: whatever is left below the last unit written, or below `smallest`, is dropped, so the text
	* never says more time than there is (`2 hours 59 minutes 59 seconds` with two parts is `2 hours 59 minutes`).
	* Below a millisecond is always dropped.
	*
	* Zero, and anything shorter than one `smallest` unit, is `0` and the plural of `smallest`: `0 milliseconds` by
	* default, `0 seconds` with `smallest: "seconds"`. An infinite duration is `infinity`. A negative duration, negative
	* infinity, and an input `Duration.Input` cannot read (an unparseable string, `NaN`) are treated as zero: a
	* formatter in a render path never throws on its input. A number is milliseconds and a `bigint` nanoseconds, as in
	* core. Core's `Duration.format` is compact only, so this is not a copy of it.
	*
	* Only a malformed option throws: a `parts` that is not a positive integer or `Infinity`, or a `smallest` that is
	* not a {@link DurationWordsUnit}, is a `RangeError`.
	*
	* @param input - the duration; a number is milliseconds
	* @param options - how many units, and the smallest one written
	*/
	static format = format;
};

// ../../node_modules/.pnpm/@effected+kit@0.26.1_effect@4.2.2/node_modules/@effected/kit/ErrorText.js
/** One value as error text: its cause chain's messages, else `describe`. */
const text = (value) => causeMessage(value) ?? describe(value);
/**
* The string a value's own `messageWithOutput()` answers, or `undefined` when it has no such method, the method
* throws, or it answers anything but a string. Duck-typed, so the kit names no error class of git, lsp or commands.
*/
const ownOutputMessage = (value) => {
	try {
		if (!hasProperty(value, "messageWithOutput") || !isFunction(value.messageWithOutput)) return;
		const message = value.messageWithOutput();
		return isString(message) ? message : void 0;
	} catch {
		return;
	}
};
/** One value as error text with its output: its `messageWithOutput()`, else what `text` reads. */
const textWithOutput = (value) => ownOutputMessage(value) ?? text(value);
/**
* A `Cause` by its reasons, in order: a failure as its error's text, a defect as the defect's text, an interruption
* as `interrupted`, joined with `; `. A `Cause` has no message of its own and its JSON drops an `Error` defect's
* message (an `Error` has no enumerable fields), so the generic branches below would lose exactly what matters.
* `read` is how one error or defect becomes text: `text`, or `textWithOutput` for `withOutput`.
*/
const describeCause = (cause, read) => {
	if (cause.reasons.length === 0) return "[empty cause]";
	return cause.reasons.map((reason) => isFailReason(reason) ? read(reason.error) : isDieReason(reason) ? read(reason.defect) : "interrupted").join("; ");
};
/**
* An `Exit`: a failure exactly as its `Cause`, so a defect's message survives where the `Exit`'s JSON drops it; a
* success as `succeeded`, or `succeeded: ` and the value's text, so it never reads as a failure's message.
*/
const describeExit = (exit, read) => {
	if (isFailure(exit)) return describeCause(exit.cause, read);
	return exit.value === void 0 ? "succeeded" : `succeeded: ${read(exit.value)}`;
};
/** `describe`, except that a value offering `messageWithOutput()` is that text, inside a `Cause` or `Exit` too. */
const withOutput = (value) => {
	if (isCause(value)) return describeCause(value, textWithOutput);
	if (isExit(value)) return describeExit(value, textWithOutput);
	return ownOutputMessage(value) ?? describe(value);
};
const describe = (value) => {
	if (isString(value)) return value;
	if (value === void 0 || value === null) return String(value);
	if (typeof value !== "object" && typeof value !== "function") return String(value);
	if (isCause(value)) return describeCause(value, text);
	if (isExit(value)) return describeExit(value, text);
	try {
		if (hasProperty(value, "message") && isString(value.message)) {
			if (value.message === "" && hasProperty(value, "_tag") && isString(value._tag)) return value._tag;
			return value.message;
		}
	} catch {}
	try {
		const json = JSON.stringify(value);
		if (json !== void 0) return json;
	} catch {}
	try {
		return String(value);
	} catch {
		return "[unprintable value]";
	}
};
/**
* Any value as error text, without ever throwing: the one implementation every front end of a tool uses, so a CLI and
* an MCP server describe the same failure with the same words.
*
* @remarks
* Every member is pure and total. None sanitises its result: text read from a value you do not control may carry
* escape sequences, so sanitise it before printing it to a terminal. `@effected/cli-kit` publishes the same functions as
* `Fmt.describe`, `Fmt.causeMessage` and `Fmt.errorText`, which delegate here.
*
* The anti-pattern this replaces is the per-site fallback `error instanceof Error ? error.message : String(error)`:
* it misses an error from another realm and a plain `{ message }` object, reads nothing along the `cause` chain, and
* throws on a value whose `toString` throws or which has no prototype.
*
* @example
* ```ts
* import { ErrorText } from "@effected/kit"
*
* const failure = new Error("Failed to execute statement", { cause: new Error("SQLITE_BUSY: database is locked") })
* console.log(ErrorText.of(failure))
* // => "Failed to execute statement: SQLITE_BUSY: database is locked"
* console.log(ErrorText.of({ code: 7 }))
* // => "{\"code\":7}"
* ```
*
* @public
*/
var ErrorText = class {
	constructor() {}
	/**
	* Any value as text, without ever throwing.
	*
	* @remarks
	* A string is itself; a number, boolean, bigint or symbol is `String(value)`; `undefined` and `null` are
	* `"undefined"` and `"null"`. A value with a string `message` (an `Error`, one from another realm, a plain
	* `{ message }`) is that message, even an empty one, except that an empty message beside a string `_tag` (a
	* `Data.TaggedError` or `Schema.TaggedError` declared with no message) is the tag. Anything else is its JSON, or `String(value)` when it has none
	* (a cycle, a function), or `"[unprintable value]"` when that throws too. A getter that throws is a value with no
	* message.
	*
	* A defect needs no handling of its own, so drop any `defect instanceof Error ? defect.message : …` at the call
	* site. Whatever `Effect.catchDefect` hands you is described by the rules above: an `Error` defect (a `TypeError`, a
	* cross-realm one) is its message, never its stack or its `name`; a thrown string is itself; any other value is its
	* JSON or string form. Its `cause` chain is not read; {@link ErrorText.of} reads it.
	*
	* An Effect `Cause` (from `Effect.catchCause`, `Exit.Failure`'s `cause`, or `Cause.die`) is described by its
	* reasons in order, joined with `; `: a failure as its error's text, a defect as the defect's text, both read with
	* {@link ErrorText.of} so a wrapped error keeps its cause chain, and an interruption as `interrupted`. A cause with
	* no reasons is `"[empty cause]"`. So `Cause.die(new Error("boom"))` is `boom`, where its JSON would be
	* `{"_id":"Cause","reasons":[{"_tag":"Die","defect":{}}]}` and lose the message.
	*
	* An Effect `Exit` (from `Effect.exit`, `Fiber.await` or `Effect.runSyncExit`) is described by what it holds. A
	* failure reads exactly as its `Cause` does, so `Exit.die(new Error("boom"))` is `boom`. A success reads
	* `succeeded`, or `succeeded: ` followed by the value's text (read as {@link ErrorText.of} reads it) when the value
	* is not `undefined`: `Exit.succeed(3)` is `succeeded: 3`, `Exit.void` is `succeeded`. The prefix is there so a
	* success holding a string is never mistaken for a failure's message.
	*
	* For the messages along an error's `cause` chain, use {@link ErrorText.causeMessage}; for the two combined, use
	* {@link ErrorText.of}.
	*
	* @param value - the value
	*/
	static describe = describe;
	/**
	* Every distinct non-empty message along a value's `cause` chain, nearest first and joined with `: `, or
	* `undefined` when nothing along it has one.
	*
	* @remarks
	* The kit's one guarded cause-message read, the one its own errors render a preserved cause with. A node's message
	* is a thrown string or a non-empty string `message` property, read without `instanceof Error`, so an error from
	* another realm or a plain `{ message }` object counts. A deeper message the joined text already contains is not
	* repeated, and one that contains the joined text replaces it, so a `SqlError` wrapping SQLite's own text reads
	* `Failed to execute statement: SQLITE_BUSY: database is locked`. It is the whole chain, not the innermost message
	* alone. The walk stops after eight nodes, so a cyclic chain terminates.
	*
	* Never throws: a `message` getter that throws leaves that node without text, and a `cause` getter that throws ends
	* the walk with the text found so far, `undefined` when there is none.
	*
	* @param value - the error, or whatever was thrown
	*/
	static causeMessage = causeMessage;
	/**
	* The text of an unknown failure: {@link ErrorText.causeMessage} when the chain carries a message, otherwise
	* {@link ErrorText.describe}.
	*
	* @remarks
	* Exactly `ErrorText.causeMessage(value) ?? ErrorText.describe(value)`, the fallback every I/O site would otherwise
	* spell out by hand. An error whose message is empty and whose chain carries none is `""`, or its `_tag` when it
	* has one, as `describe` reads it. A `Cause` or an `Exit` has no chain of its own, so it is `describe`'s reading of it.
	* Never throws.
	*
	* @param value - the error, or whatever was thrown
	*/
	static of = text;
	/**
	* A failure as text with the output its error chose to keep off `message`: the value's own `messageWithOutput()`
	* when it offers one, otherwise {@link ErrorText.describe}.
	*
	* @remarks
	* Some kit errors keep a child process's output off `message`, so a span or a log line never carries it, and offer
	* `messageWithOutput()` for a caller that chose to show it: `@effected/git`'s `GitCommandError` and
	* `SigningFailedError`, `@effected/commands`' `CommandFailedError`, and `@effected/lsp`'s `LspTestFailure`. This
	* reads that method by its shape, without naming any of those classes, so it serves an edge that renders an unknown
	* failure (a CLI's last-resort error line, a JSON error envelope, an MCP tool's failure text) and wants the output.
	*
	* The method is used when it is a function that answers a string. One that throws, or answers anything else, is
	* ignored, and the value reads as `describe` reads it. An Effect `Cause` or `Exit` reads as `describe` reads it,
	* except that each failure and defect inside it is its own `messageWithOutput()` when it offers one, and
	* {@link ErrorText.of}'s text otherwise.
	*
	* The output is whatever the child wrote. It can quote paths, arguments or a server's reply, and it is not
	* sanitised, so show it only where the caller chose to put it. {@link ErrorText.of} and
	* {@link ErrorText.causeMessage} take no such option: they join the one-line messages of a cause chain with `: `,
	* and multi-line output inside that join would bury the chain. Never throws.
	*
	* @example
	* ```ts
	* import { ErrorText } from "@effected/kit"
	*
	* const failure = {
	*   message: "git fetch failed (exit 128)",
	*   messageWithOutput: () => "git fetch failed (exit 128):\nfatal: no remote",
	* }
	* console.log(ErrorText.withOutput(failure))
	* // => "git fetch failed (exit 128):\nfatal: no remote"
	* console.log(ErrorText.withOutput(new Error("boom")))
	* // => "boom"
	* ```
	*
	* @param value - the error, or whatever was thrown
	*/
	static withOutput = withOutput;
};

// ../../node_modules/.pnpm/@effected+kit@0.26.1_effect@4.2.2/node_modules/@effected/kit/UntrustedText.js
/** What a cut line ends with. One code unit, counted in the limit, and left alone by a second pass. */
const ELLIPSIS = "…";
/** A lone surrogate: in a `u` pattern a paired one is read as its code point and is no match. */
const LONE_SURROGATE = /\p{Cs}/gu;
/**
* Format characters that draw a glyph and so are text, not something hidden: the Arabic, Syriac and Kaithi number
* and verse signs (Unicode's prepended concatenation marks). They are general category Cf with the invisible ones.
*/
const VISIBLE_FORMAT = "\\u0600-\\u0605\\u06DD\\u070F\\u0890\\u0891\\u08E2\\u{110BD}\\u{110CD}";
/** The joiners and the two presentation selectors, judged where they stand instead of by class. */
const CONTEXTUAL = "\\u200C\\u200D\\uFE0E\\uFE0F";
/** Characters that draw a blank cell and are not white space: the braille blank and the Hangul fillers. */
const BLANK_FILLER = "\\u2800\\u3164\\u115F\\u1160\\uFFA0";
/**
* One character `line` removes wherever it stands: every format character (bidi controls, zero-width space, word
* joiner, soft hyphen, BOM, interlinear annotation controls), every default-ignorable code point (the TAG block,
* variation selectors other than the two presentation selectors, the combining grapheme joiner), private-use code
* points, noncharacters and the object replacement character. Each class is a one-character test, so a replace over
* it is one pass.
*/
const INVISIBLE_ONE = `(?![${VISIBLE_FORMAT}${CONTEXTUAL}${BLANK_FILLER}])[\\p{Cf}\\p{Default_Ignorable_Code_Point}\\p{Co}\\p{Noncharacter_Code_Point}\\uFFFC]`;
const INVISIBLE = new RegExp(INVISIBLE_ONE, "gu");
const IS_INVISIBLE = new RegExp(`^${INVISIBLE_ONE}$`, "u");
/** One control, line break or blank filler: each becomes a space, one for one, before white space collapses. */
const TO_SPACE = new RegExp(`[\\p{Cc}\\u2028\\u2029${BLANK_FILLER}]`, "gu");
/** A presentation selector that does not directly follow a character with an emoji form. */
const STRAY_SELECTOR = /(?<!\p{Emoji})[\uFE0E\uFE0F]/gu;
/**
* What a kept joiner stands between: a letter outside ASCII, a combining mark, a pictograph or a skin-tone modifier
* before it (or the emoji selector, as in a heart on fire), and a letter outside ASCII, a mark or a pictograph after.
* A joiner next to anything else, another joiner included, is removed.
*/
const JOINABLE = "\\p{L}\\p{M}\\p{Extended_Pictographic}";
const NOT_ASCII_LETTER = "(?![A-Za-z])";
const STRAY_JOINER = new RegExp(`(?<!${NOT_ASCII_LETTER}[${JOINABLE}\\p{Emoji_Modifier}\\uFE0F])[\\u200C\\u200D]|[\\u200C\\u200D](?!${NOT_ASCII_LETTER}[${JOINABLE}])`, "gu");
/**
* What `line` does to a text before it folds white space, in the order that keeps it idempotent: each pattern matches
* one code point, which is removed or replaced by one code unit. `line` and `hazards` both run this list, so what the
* one changes is what the other reports.
*/
const LINE_PASSES = [
	{
		pattern: LONE_SURROGATE,
		otherwise: "�"
	},
	{
		pattern: INVISIBLE,
		otherwise: ""
	},
	{
		pattern: TO_SPACE,
		otherwise: " "
	},
	{
		pattern: STRAY_SELECTOR,
		otherwise: ""
	},
	{
		pattern: STRAY_JOINER,
		otherwise: ""
	}
];
const WHITE_SPACE = /\s+/gu;
/** One white-space character that is not U+0020. By the time it runs the controls are spaces already. */
const WHITE_SPACE_NOT_SPACE = /[^\S ]/gu;
/** The TAG block, which {@link UntrustedText.verbatim} removes beside what is unsafe on a terminal. */
const TAG = /[\u{E0000}-\u{E007F}]/gu;
/** The three bidi marks: zero-width, and able to move only the neutral characters beside them. */
const BIDI_MARK = "\\u061C\\u200E\\u200F";
/** The controls `block` removes: all of them but tab, line feed, carriage return and the three it turns to a space. */
const BLOCK_CONTROL = TerminalText.HIDDEN_CONTROLS;
/**
* One character {@link UntrustedText.block} removes wherever it stands: a control, or a format or default-ignorable
* code point other than the ones it judges where they stand (the joiners, the presentation selectors, the bidi
* marks), the ones that draw a glyph, and the Hangul fillers, which become a space.
*/
const HIDDEN = new RegExp(`(?![${VISIBLE_FORMAT}${CONTEXTUAL}${BLANK_FILLER}${BIDI_MARK}])[${BLOCK_CONTROL}\\p{Cf}\\p{Default_Ignorable_Code_Point}]`, "gu");
/** What `block` writes U+FFFD for: a lone surrogate (a paired one is read as its code point) and a noncharacter. */
const UNENCODABLE = /[\p{Cs}\p{Noncharacter_Code_Point}]/gu;
/**
* What `block` turns to one space: the line breaks a layout does not split at (vertical tab, form feed, next line,
* the line and paragraph separators) and the Hangul fillers. Not the braille blank, which it keeps.
*/
const BLOCK_TO_SPACE = /[\u000B\u000C\u0085\u2028\u2029\u3164\u115F\u1160\uFFA0]/g;
/** What `block` does under `invisible: "keep"`: the control rule alone. */
const KEEP_CONTROL = new RegExp(`[${BLOCK_CONTROL}]`, "g");
const KEEP_TO_SPACE = /[\u000B\u000C\u0085]/g;
/**
* A carriage return that is not the first half of a CR LF line end. It is never layout: a terminal moves to the
* start of the line and what follows overwrites what was drawn.
*/
const LONE_CR = /\r(?!\n)/g;
/** Every control `block` acts on, for `escapes: "reveal"`: the removed ones, the three spaced ones and a lone CR. */
const EVERY_CONTROL = new RegExp(`[${BLOCK_CONTROL}\\u000B\\u000C\\u0085]|\\r(?!\\n)`, "g");
/** The spaces that are not U+0020 and draw like it, for `spaces: "reveal"`. */
const SPACE_LOOKALIKE = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g;
const CONTROL_OR_SPACE_LOOKALIKE = new RegExp(`${EVERY_CONTROL.source}|${SPACE_LOOKALIKE.source}`, "g");
/** Text `block` returns as given without a pass: printable ASCII, tab, line feed and a CR LF line end. */
const PLAIN = /^(?:[\t\n -~]|\r\n)*$/;
/** Text `hazards` finds nothing in without a pass: printable ASCII. */
const PRINTABLE = /^[ -~]*$/;
const HAS_BIDI_MARK = new RegExp(`[${BIDI_MARK}]`);
const BIDI_MARKS = new RegExp(`[${BIDI_MARK}]`, "g");
const BIDI_MARK_RUN = new RegExp(`([${BIDI_MARK}])[${BIDI_MARK}]+`, "g");
/**
* A letter of a right-to-left script: a letter in the ranges Unicode gives the right-to-left bidi classes (Hebrew,
* Arabic, Syriac, Thaana, N'Ko, Adlam and the rest, with their presentation forms). JavaScript has no
* `\p{Bidi_Class}`, hence the ranges.
*/
const RTL_LETTER = /(?=\p{L})[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]/u;
const LINE = /[^\n\r]+/g;
const isHighSurrogate = (unit) => unit >= 55296 && unit <= 56319;
const isLowSurrogate = (unit) => unit >= 56320 && unit <= 57343;
const isCodePoint = (value) => Number.isInteger(value) && value >= 0 && value <= 1114111;
/** How far back a cut looks for the start of the grapheme it falls in, in code units, and how far ahead it reads. */
const GRAPHEME_LOOK_BACK = 64;
const GRAPHEME_LOOK_AHEAD = 8;
let graphemes;
/**
* `end` moved back to the start of the grapheme it falls inside, or `end` itself when it is already on a boundary,
* when the runtime has no `Intl.Segmenter`, or when the grapheme starts further back than the look-back (a base with
* a long stack of marks is then cut inside, never dropped whole). Only a window around the cut is segmented, so the
* cost does not grow with the text; a window that opens inside a long run of regional indicators can pair them one
* off, and the cut may then fall between the two halves of a flag.
*/
const graphemeStart = (text, end) => {
	if (typeof Intl === "undefined" || typeof Intl.Segmenter !== "function") return end;
	graphemes ??= new Intl.Segmenter("und", { granularity: "grapheme" });
	let from = Math.max(0, end - GRAPHEME_LOOK_BACK);
	if (from > 0 && isLowSurrogate(text.charCodeAt(from))) from += 1;
	const window = text.slice(from, end + GRAPHEME_LOOK_AHEAD);
	const segment = graphemes.segment(window).containing(end - from);
	return segment === void 0 || segment.index === 0 ? end : from + segment.index;
};
/** The marker of one character: its code point, or the surrogate's own value for a lone one. */
const markerOf = (char) => UntrustedText.marker(char.codePointAt(0));
/** The longest marker, `<U+10FFFF>`, in code units. */
const MARKER_MAX = 10;
const MARKER_AT = /^<U\+[0-9A-F]{4,6}>/;
const swap = (text, pattern, mark, otherwise) => mark === void 0 ? text.replace(pattern, otherwise) : text.replace(pattern, mark);
/** The bidi marks of one line: one per run where the line has a right-to-left letter, none where it has not. */
const bidiMarksOf = (mark) => (line) => RTL_LETTER.test(line) ? mark === void 0 ? line.replace(BIDI_MARK_RUN, "$1") : line.replace(BIDI_MARK_RUN, (run) => `${run.charAt(0)}${Array.from(run.slice(1), mark).join("")}`) : swap(line, BIDI_MARKS, mark, "");
const marksOf = (invisible, options, write) => ({
	invisible: invisible === "reveal" ? write : void 0,
	controls: invisible === "reveal" || options?.escapes === "reveal" ? write : void 0,
	spaces: options?.spaces === "reveal" ? write : void 0
});
/**
* {@link UntrustedText.block}'s passes, in the order that keeps them idempotent: with a mark for a class, every
* character of it a pass would remove or replace is written through the mark instead. A marker is ASCII, so no
* later pass reads it as anything but text, and a joiner or selector beside one is a stray.
*/
const blockWith = (text, marks) => {
	let clean = swap(text, UNENCODABLE, marks.invisible, "�");
	if (marks.controls !== void 0) clean = clean.replace(EVERY_CONTROL, marks.controls);
	if (marks.spaces !== void 0) clean = clean.replace(SPACE_LOOKALIKE, marks.spaces);
	clean = swap(clean, HIDDEN, marks.invisible, "");
	clean = swap(clean, BLOCK_TO_SPACE, marks.invisible, " ");
	clean = swap(clean, LONE_CR, marks.invisible, " ");
	clean = swap(clean, STRAY_SELECTOR, marks.invisible, "");
	clean = swap(clean, STRAY_JOINER, marks.invisible, "");
	return HAS_BIDI_MARK.test(clean) ? clean.replace(LINE, bidiMarksOf(marks.invisible)) : clean;
};
/** `invisible: "keep"` with nothing revealed: the control rule alone. */
const keepClean = (text) => text.replace(KEEP_CONTROL, "").replace(KEEP_TO_SPACE, " ").replace(LONE_CR, " ");
/**
* `invisible: "keep"` in pieces. Kept text can hold any code point, the two a marker is bracketed with elsewhere
* included, so the markers are found in one scan of the text instead.
*/
const keepPieces = (text, options) => {
	const controls = options?.escapes === "reveal";
	const spaces = options?.spaces === "reveal";
	const kept = controls ? text : keepClean(text);
	if (!controls && !spaces) return kept === "" ? [] : [{ text: kept }];
	const pattern = controls && spaces ? CONTROL_OR_SPACE_LOOKALIKE : controls ? EVERY_CONTROL : SPACE_LOOKALIKE;
	const pieces = [];
	const markers = /* @__PURE__ */ new Map();
	let from = 0;
	for (const match of kept.matchAll(pattern)) {
		if (match.index > from) pieces.push({ text: kept.slice(from, match.index) });
		const codePoint = match[0].codePointAt(0);
		let marker = markers.get(codePoint);
		if (marker === void 0) {
			marker = {
				text: UntrustedText.marker(codePoint),
				codePoint
			};
			markers.set(codePoint, marker);
		}
		pieces.push(marker);
		from = match.index + match[0].length;
	}
	if (from < kept.length) pieces.push({ text: kept.slice(from) });
	return pieces;
};
/**
* The two noncharacters {@link UntrustedText.revealed} brackets a marker with while the passes run. The first pass
* writes every noncharacter of the text itself as a marker or as U+FFFD, so afterwards these two can only be
* brackets.
*/
const OPEN = String.fromCodePoint(64976);
const CLOSE = String.fromCodePoint(64977);
const BRACKETED = new RegExp(`${OPEN}<U\\+([0-9A-F]+)>${CLOSE}`, "g");
/** A line break or a tab: what `line` folds to a space even when it reveals. */
const isFolded = (char) => char === "	" || UntrustedText.isLineBreak(char.charCodeAt(0));
const PRIVATE_USE = /\p{Co}/u;
const NONCHARACTER = /\p{Noncharacter_Code_Point}/u;
const VARIATION_SELECTOR = /\p{Variation_Selector}/u;
/** The class of a code point one of {@link LINE_PASSES} matched. */
const hazardKind = (codePoint, char) => {
	if (UntrustedText.isLineBreak(codePoint)) return "line-break";
	if (UntrustedText.isControl(codePoint)) return "control";
	if (codePoint >= 55296 && codePoint <= 57343) return "lone-surrogate";
	if (HAS_BIDI_MARK.test(char)) return "bidi-mark";
	if (UntrustedText.isBidiControl(codePoint)) return "bidi";
	if (UntrustedText.isTag(codePoint)) return "tag";
	if (UntrustedText.isJoiner(codePoint)) return "joiner";
	if (UntrustedText.isBlankFiller(codePoint)) return "filler";
	if (VARIATION_SELECTOR.test(char)) return "variation-selector";
	if (PRIVATE_USE.test(char)) return "private-use";
	return NONCHARACTER.test(char) ? "noncharacter" : "invisible";
};
/**
* A `1` at the offset in `text` of every code point {@link LINE_PASSES} changes. A pass reads what the passes before
* it left, so each code unit that is left carries its offset in `text` along.
*/
const changedOffsets = (text) => {
	const changed = new Uint8Array(text.length);
	const origin = Uint32Array.from({ length: text.length }, (_, index) => index);
	let clean = text;
	for (const { pattern, otherwise } of LINE_PASSES) {
		const end = clean.length;
		let kept = 0;
		let from = 0;
		clean = clean.replace(pattern, (char, index) => {
			changed[origin[index]] = 1;
			if (otherwise === "") {
				origin.copyWithin(kept, from, index);
				kept += index - from;
				from = index + char.length;
			}
			return otherwise;
		});
		if (from > 0) origin.copyWithin(kept, from, end);
	}
	return changed;
};
/**
* `end`, or the start of the marker it falls inside. A marker is at most ten code units, so only a `<` that close
* before the cut can open one.
*/
const markerStart = (text, end) => {
	const from = Math.max(0, end - MARKER_MAX + 1);
	const open = text.slice(from, end).lastIndexOf("<");
	if (open === -1) return end;
	const start = from + open;
	const marker = MARKER_AT.exec(text.slice(start, start + MARKER_MAX));
	return marker !== null && start + marker[0].length > end ? start : end;
};
/** `end` moved back off the second half of a surrogate pair. */
const pairStart = (text, end) => end > 0 && isHighSurrogate(text.charCodeAt(end - 1)) ? end - 1 : end;
/**
* `text`, already one clean line, cut to `limit` code units with the ellipsis as its last one. `keepSpaces` leaves
* the spaces before the ellipsis where they are, and `markers` moves a cut that falls inside a marker to its start.
*/
const capped = (text, limit, keepSpaces, markers) => {
	if (text.length <= limit) return text;
	let end = graphemeStart(text, pairStart(text, limit - 1));
	if (markers) end = markerStart(text, end);
	while (end > 0) {
		const unit = text.charCodeAt(end - 1);
		if ((keepSpaces || unit !== 32) && unit !== 8204 && unit !== 8205) break;
		end -= 1;
	}
	return `${text.slice(0, end)}${ELLIPSIS}`;
};
/**
* Text from another party made safe to hand to an agent or a JSON consumer: a tool result, a refusal reason, a
* diagnostic.
*
* @remarks
* Audience: code that quotes text it did not write (a third party's config file, front matter, a file name from a
* checkout) into output a model or another program reads. `JSON.stringify` escapes neither a bidi control nor a TAG
* character, so such text otherwise reaches its reader with instructions a person reviewing it cannot see.
*
* Three forms clean a text. {@link UntrustedText.line} is for prose: one clean, capped line.
* {@link UntrustedText.block} is for text shown as several lines: it removes what cannot be seen or reorders what is seen
* and keeps the layout. Both can write such a character as a visible marker instead of removing it (`invisible: "reveal"`), and can mark
* control characters and space look-alikes on their own (`escapes`, `spaces`).
* {@link UntrustedText.verbatim} is for a path or an id the reader passes back: it removes only what is never part
* of a usable name, so an unusual real file name still matches the file.
*
* None assumes a terminal, and none escapes anything: this is not a Markdown, HTML or shell quoter, and it
* removes no ANSI sequence as a unit (an escape sequence loses its ESC and keeps its visible text, `[31m`); for a
* terminal, `Fmt.sanitize` in `@effected/cli-kit` removes the sequences and then applies `block`. All are pure,
* synchronous, never throw, and take time linear in the text.
*
* Two more are for text that is refused or shown rather than cleaned. {@link UntrustedText.hazards} locates what
* `line` would change in the text as given, with the class of each character, and {@link UntrustedText.marked} writes
* the ones a caller selects as markers.
*
* The predicates are the character classes the forms are built from, one code point at a time, for code that
* needs the same classes in its own scan.
*
* @example
* ```ts
* import { UntrustedText } from "@effected/kit";
*
* UntrustedText.line("first\nsecond \u202Ereversed"); // "first second reversed"
* UntrustedText.line(description, { limit: 200 });
* UntrustedText.verbatim("docs/My  notes\u202E.md"); // "docs/My  notes.md"
* ```
*
* @public
*/
var UntrustedText = class UntrustedText {
	constructor() {}
	/** The default cap of {@link UntrustedText.line}, in UTF-16 code units. */
	static LINE_LIMIT = 500;
	/**
	* `text` as one plain line of prose: invisible, bidi and TAG characters removed, every control character, line
	* break and blank filler turned into a space, runs of white space collapsed to one space, the ends trimmed, and
	* the result cut to `limit` code units with a last character of `…` when it is longer.
	*
	* @remarks
	* Applying it twice gives what applying it once gives. For text that keeps its lines and its spacing, use
	* {@link UntrustedText.block}, which removes less: it keeps private-use code points, the braille blank, and a bidi
	* mark in right-to-left prose. What each class of character becomes here:
	*
	* - **C0 and C1 controls and every line break** (LF, CR, VT, FF, U+0085, U+2028, U+2029, tab included): a space.
	* - **Bidi controls** (U+061C, U+200E, U+200F, U+202A to U+202E, U+2066 to U+2069): removed. A left-to-right or
	*   right-to-left mark that fixed where a punctuation mark sits in mixed-direction prose is lost with them; no
	*   letter changes.
	* - **TAG characters** (U+E0000 to U+E007F): removed, all of them. They spell ASCII a reader cannot see, and an
	*   emoji tag sequence cannot be told from one carrying a payload, so a subdivision flag (England, Scotland, Wales)
	*   becomes its base, the plain black flag.
	* - **Zero-width joiner and non-joiner** (U+200D, U+200C): kept only where they do their work, as a single joiner
	*   directly between two of: a letter outside ASCII, a combining mark, a pictograph (with its skin tone or emoji
	*   selector). That keeps an emoji family or profession sequence, Persian and Indic spelling. Any other one is
	*   removed: a run of them, one at an edge, one beside a space, punctuation or an ASCII letter. This narrows the
	*   hidden channel a run of joiners gives and does not close it.
	* - **Variation selectors**: U+FE0F and U+FE0E are kept directly after a character that has an emoji form (a red
	*   heart, a keycap digit), one at most, and removed anywhere else. Every other selector is removed (U+FE00 to
	*   U+FE0D, U+E0100 to U+E01EF, the Mongolian ones): 256 of them encode a byte each. An ideographic or
	*   mathematical variant then shows its base glyph.
	* - **Other invisible characters**: removed. Zero-width space, word joiner, U+FEFF (a byte order mark, or a
	*   zero-width no-break space), soft hyphen U+00AD, the invisible operators, the combining grapheme joiner, the
	*   interlinear annotation controls U+FFF9 to U+FFFB (the annotation text between them stays, now in plain view),
	*   the object replacement character U+FFFC, and every other format or default-ignorable code point. The format
	*   characters that draw a glyph (the Arabic number and verse signs) are kept.
	* - **Blank fillers** (braille blank U+2800, Hangul fillers U+3164, U+115F, U+1160, U+FFA0): a space. They draw
	*   an empty cell and are not white space, so they would survive trimming.
	* - **Lone surrogates**: U+FFFD each, so the result is well-formed Unicode. A valid pair is never touched.
	* - **Private-use code points and noncharacters**: removed. They have no meaning to a reader who shares no
	*   private agreement with the writer. An unassigned code point is kept: it draws a missing-glyph box, and
	*   removing it would drop characters newer than the runtime's Unicode tables.
	* - **White space of any kind** (no-break space, the wide spaces): one ASCII space per run.
	*
	* `whitespace: "preserve"` is for a row padded into columns, and changes the white-space rule alone: every space
	* is kept, each other white-space character, control, line break and blank filler is one space, and neither end
	* is trimmed. Every removal above is the same, and so is the cap, which counts the padding and keeps the spaces
	* before its `…`. Columns stay aligned when the text is padded with spaces; a tab is one space, not a tab stop,
	* and a wide space (U+3000) is one space, not two cells.
	*
	* The cut never splits a surrogate pair. Where the runtime has `Intl.Segmenter` it also falls back to the start
	* of the grapheme it lands in (an emoji sequence, a letter with its marks), unless that grapheme is longer than
	* 64 code units. Stacked combining marks are visible text and are kept.
	*
	* @param text - the text to clean
	* @param options - the cap, and whether white space collapses
	*
	* @example
	* ```ts
	* import { UntrustedText } from "@effected/kit";
	*
	* UntrustedText.line("  name      status  "); // "name status"
	* UntrustedText.line("  name      status  ", { whitespace: "preserve" }); // "  name      status  "
	* ```
	*/
	static line(text, options) {
		const limit = options?.limit;
		const cap = limit === void 0 || Number.isNaN(limit) ? UntrustedText.LINE_LIMIT : Math.max(1, Math.floor(limit));
		const preserve = options?.whitespace === "preserve";
		const mark = options?.invisible === "reveal" ? markerOf : void 0;
		const controls = mark !== void 0 || options?.escapes === "reveal";
		const spaces = options?.spaces === "reveal";
		const spaced = controls ? (char) => isFolded(char) || char.charCodeAt(0) > 159 && mark === void 0 ? " " : markerOf(char) : void 0;
		let clean = spaces ? text.replace(SPACE_LOOKALIKE, markerOf) : text;
		for (const { pattern, otherwise } of LINE_PASSES) clean = swap(clean, pattern, pattern === TO_SPACE ? spaced : mark, otherwise);
		const line = preserve ? clean.replace(WHITE_SPACE_NOT_SPACE, " ") : clean.replace(WHITE_SPACE, " ").trim();
		return capped(line, cap, preserve, controls || spaces);
	}
	/**
	* `text` with its layout kept and nothing in it that a reader cannot see or that reorders what a reader sees:
	* bidi controls, TAG characters and other invisible characters removed, and every line, space and indent left
	* where it stands.
	*
	* @remarks
	* For text shown as several lines: a table, a diff, a block of output. Nothing is collapsed, trimmed or cut, a
	* line feed, a CR LF line end and a tab are kept, and every space of any kind stays as it is. It is the pass
	* `Fmt.sanitize` in `@effected/cli-kit` runs after it has removed escape sequences, so everything that package
	* draws on a terminal has been through it. {@link UntrustedText.line} is the stronger form for one line of prose
	* handed to an agent: it also removes private-use code points and the braille blank, folds every line break and
	* caps the length.
	*
	* What each class of character becomes, and why:
	*
	* - **Bidi embeddings, overrides and isolates** (U+202A to U+202E, U+2066 to U+2069): removed. They reorder
	*   whole runs of text, so a reader approves one thing and the program holds another. A balanced, properly
	*   nested pair of isolates is removed too, on a line with right-to-left letters as on any other: inside a
	*   right-to-left isolate a number is drawn before the Latin word that follows it in the text, and nested
	*   isolates are drawn in the opposite order, so a balanced pair still shows text in an order it is not stored
	*   in, and no rule short of the bidi algorithm tells an honest pair from that. Right-to-left text keeps its
	*   letters, joiners and marks without them; a program that needs isolates in its own strings passes
	*   `invisible: "keep"` for those strings.
	* - **Bidi marks** (U+200E, U+200F, U+061C): kept on a line that has a right-to-left letter, one per run, and
	*   removed from any other line. A mark moves only the neutral characters next to it, which is how
	*   right-to-left prose puts a full stop or a bracket on the correct side; on a line with no right-to-left
	*   letter it has no honest work.
	* - **TAG characters** (U+E0000 to U+E007F): removed, all of them. They spell ASCII nobody can see, and a
	*   subdivision flag cannot be told from a payload, so the flag of England becomes its base, the black flag.
	* - **Zero-width joiner and non-joiner** (U+200D, U+200C): kept only where they do their work, by the rule of
	*   {@link UntrustedText.line}: one joiner directly between letters outside ASCII, combining marks or
	*   pictographs. An emoji family, a profession and Persian or Indic spelling draw as written.
	* - **Variation selectors**: U+FE0F and U+FE0E are kept directly after a character that has an emoji form, one at
	*   most. Every other selector is removed (U+FE00 to U+FE0D, U+E0100 to U+E01EF, the Mongolian ones): each
	*   encodes a value nobody sees, and the base glyph is then drawn.
	* - **Other invisible characters**: removed. Zero-width space, word joiner, U+FEFF, soft hyphen (a terminal
	*   draws it or not, so its width is unknown), the invisible operators, the combining grapheme joiner, the
	*   interlinear annotation controls and every other format or default-ignorable code point. The format
	*   characters that draw a glyph (the Arabic number and verse signs) are kept.
	* - **Control characters**: tab and line feed are kept, and so is a carriage return directly before a line feed,
	*   the two being one line end. Any other carriage return becomes a space: on its own it ends no line, it moves
	*   a terminal to the start of the line, where the text after it overwrites the text before it
	*   (`safe text` CR `EVIL`). Vertical tab, form feed and next line (U+0085) become a space, one each, and every
	*   other C0 or C1 control is removed.
	* - **Line and paragraph separators** (U+2028, U+2029): a space each. Nothing that lays text out splits a line
	*   at one, and a terminal draws them as nothing or as a box, so a space is the one answer every reader agrees on.
	*   A space and not a line feed, because turning one into a line break would start a line the caller did not
	*   write.
	* - **Hangul fillers** (U+3164, U+115F, U+1160, U+FFA0): a space each. They draw an empty cell of a width
	*   terminals disagree on.
	* - **The braille blank** (U+2800): kept. It draws one blank cell, exactly as wide as it measures, and hides
	*   nothing a space would not. It is also the character `CommandNeutralizer` in `@effected/github-commands` puts
	*   in front of a workflow command, so text that was neutralized stays neutralized when it passes through here.
	* - **Private-use code points**: kept. They are glyphs a program writes on purpose (the icons of a patched
	*   terminal font) and are seen, not hidden.
	* - **Lone surrogates and noncharacters**: U+FFFD each, so the result is well-formed Unicode and still shows that
	*   something stood there. An unassigned code point is kept, and so is the object replacement character U+FFFC,
	*   which draws a glyph.
	*
	* That list is the default, `invisible: "remove"`. With `"reveal"` every character the list removes or replaces
	* is written as a marker instead ({@link UntrustedText.marker}): the removed classes, a stray joiner, selector
	* or bidi mark, and also what would become a space or U+FFFD, so `<U+2028>`, `<U+000B>`, `<U+3164>`, `<U+D83D>`
	* and `<U+FFFF>` are shown as what they are. What the list keeps is not marked: a joiner or a selector doing its
	* work, a bidi mark on a right-to-left line, tab, line feed and a CR LF line end, private-use glyphs, the braille
	* blank. Two details follow from the markers being text: a joiner whose neighbour was itself marked is marked
	* (it no longer stands between two letters), and two bidi marks with a marker between them are both kept. With
	* `"keep"` only the control-character rule applies and everything else is returned as given, for text the
	* caller wrote itself; an unclosed override then acts on whatever follows it on the line.
	*
	* Two more choices name a class each and work under every `invisible`. `escapes: "reveal"` writes every control
	* character as a marker, the ESC of an escape sequence included, so a sequence reads `<U+001B>[31m`; a lone
	* carriage return reads `<U+000D>`. `spaces: "reveal"` writes each space that is not U+0020 and draws like one
	* (U+00A0, U+3000, U+1680, U+2000 to U+200A, U+202F, U+205F) as a marker; without it they are kept as the
	* visible layout they are, by `"reveal"` too.
	*
	* Under each treatment, applying it twice gives what applying it once gives, and the time is linear in the
	* text. An escape sequence is not removed as a unit: its ESC goes (or is marked) and its visible text (`[31m`)
	* stays.
	*
	* Under each treatment, no single character it removes, replaces or marks can turn text `CommandNeutralizer`
	* passed into a workflow command: what is removed outright the runner already reads as absent, a space, U+FFFD
	* or a marker stands where the character stood, and `"keep"` removes control characters alone.
	*
	* @param text - the text to clean
	* @param options - `invisible`, the treatment: `"remove"` by default, `"reveal"` or `"keep"`; `escapes` and
	*   `spaces`, which reveal control characters and space look-alikes whatever `invisible` is
	*
	* @example
	* ```ts
	* import { UntrustedText } from "@effected/kit";
	*
	* UntrustedText.block("name\tstatus\n  first \u202Edesrever"); // "name\tstatus\n  first desrever"
	* UntrustedText.block("first \u202Edesrever", { invisible: "reveal" }); // "first <U+202E>desrever"
	* ```
	*/
	static block(text, options) {
		if (PLAIN.test(text)) return text;
		const invisible = options?.invisible ?? "remove";
		if (invisible !== "keep") return blockWith(text, marksOf(invisible, options, markerOf));
		if (options?.escapes !== "reveal" && options?.spaces !== "reveal") return keepClean(text);
		return keepPieces(text, options).map((piece) => piece.text).join("");
	}
	/**
	* {@link UntrustedText.block} in pieces: the kept text and each marker apart, in order, so a caller can paint the
	* markers. Joining every piece's `text` gives exactly what `block` returns for the same options, with
	* `invisible` taken as `"reveal"` when it is not given.
	*
	* @remarks
	* It is how a marker is told from the same characters in the text itself: a literal `<U+202E>` someone typed is
	* kept text here, with no `codePoint`, where in the joined string the two read alike. No piece is empty, text
	* with nothing to reveal is one piece, and text that cleans to nothing is no piece.
	*
	* @param text - the text to clean
	* @param options - as for `block`; `invisible` is `"reveal"` by default here
	*/
	static revealed(text, options) {
		if (text === "") return [];
		if (PLAIN.test(text)) return [{ text }];
		const invisible = options?.invisible ?? "reveal";
		if (invisible === "keep") return keepPieces(text, options);
		const bracketed = blockWith(text, marksOf(invisible, options, (char) => `${OPEN}${markerOf(char)}${CLOSE}`));
		const spans = [];
		let from = 0;
		for (const match of bracketed.matchAll(BRACKETED)) {
			if (match.index > from) spans.push({ text: bracketed.slice(from, match.index) });
			spans.push({
				text: match[0].slice(1, -1),
				codePoint: Number.parseInt(match[1], 16)
			});
			from = match.index + match[0].length;
		}
		if (from < bracketed.length) spans.push({ text: bracketed.slice(from) });
		return spans;
	}
	/**
	* How a revealed code point is written: `<U+` and its number in upper-case hexadecimal, at least four digits, then
	* `>`. `<U+202E>`, `<U+000B>`, `<U+E0041>`; a lone surrogate is its own value, `<U+D83D>`.
	*
	* @remarks
	* A marker is ASCII, four to six digits and ten code units at most, so it is as wide as it is long, cannot reorder
	* anything, and holds no character a second pass would mark: revealing revealed text changes nothing. It is not
	* escaped against the text around it. Text that already says `<U+202E>` reads the same as a marker in the
	* string; {@link UntrustedText.revealed} tells them apart.
	*
	* @param codePoint - the code point
	*/
	static marker(codePoint) {
		return `<U+${codePoint.toString(16).toUpperCase().padStart(4, "0")}>`;
	}
	/**
	* `text` as a name, a path or an id that can be passed back: line breaks, C0 and C1 control characters, bidi
	* controls and TAG characters removed (to nothing, never to a space), and everything else exactly as given.
	*
	* @remarks
	* No white space is collapsed or trimmed, nothing is cut, and joiners, variation selectors, U+FEFF, soft hyphens,
	* fillers and private-use code points all stay: each can be part of a real file name, and a name rewritten here
	* would no longer match the file. A lone surrogate stays too, since a Windows file name can hold one;
	* `JSON.stringify` writes it as an escape.
	*
	* A name that does hold a removed character (POSIX allows a tab or a line feed in one) comes back without it and
	* no longer names the file. Compare the result with the input to detect that. Cap a long value separately: a
	* cut name is not a name.
	*
	* Applying it twice gives what applying it once gives.
	*
	* @param text - the name, path or id
	*/
	static verbatim(text) {
		return TerminalText.replaceUnsafe(text, () => "").replace(TAG, "");
	}
	/**
	* Each code point of `text` that {@link UntrustedText.line} removes or replaces with another character, in order:
	* where it stands in `text` as given, how long it is and what it is. For a check that refuses or points at such
	* text instead of cleaning it.
	*
	* @remarks
	* The entries are relative to `line` with its default options, and come from the same passes. `line` replaces a
	* `"control"`, a `"line-break"` and a `"filler"` with a space and a `"lone-surrogate"` with U+FFFD, and removes
	* every other kind; doing that to exactly the reported spans, and then folding white space and cutting, gives what
	* `line` gives. What `verbatim` removes is exactly the entries whose `verbatim` is `true`.
	*
	* Not reported, because it is layout and not a hidden character: white space that `line` only folds (a run of
	* spaces, the ends it trims, a no-break or wide space it writes as a plain one) and the text its `limit` cuts off.
	* A tab and a line feed are reported, since `line` replaces each; filter on `codePoint` or `kind` where they are
	* allowed.
	*
	* A joiner or a presentation selector that does its work is kept by `line` and is no entry, so a Persian word with
	* a U+200C and an emoji sequence have none. Each is judged beside the characters that are left once the invisible
	* ones are removed, as `line` judges it. To refuse even those, as in a file name, scan with
	* {@link UntrustedText.isJoiner} and {@link UntrustedText.isPresentationSelector}; to allow more, leave out a kind:
	* `"bidi-mark"`, `"joiner"` and `"variation-selector"` are the ones honest prose holds. Leave out `"private-use"`
	* too where a glyph of an icon font is welcome, as `block` keeps it: the kind covers more than 137,000 code points.
	*
	* {@link UntrustedText.block} keeps some of what is reported here, such as line feeds, private-use glyphs and a
	* bidi mark in right-to-left prose; {@link UntrustedText.revealed} shows what it changes.
	*
	* @param text - the text to examine
	*
	* @example
	* ```ts
	* import { UntrustedText } from "@effected/kit";
	*
	* UntrustedText.hazards("ab\u202Ec");
	* // [{ offset: 2, length: 1, codePoint: 0x202e, kind: "bidi", verbatim: true }]
	*
	* const ORTHOGRAPHIC = new Set(["bidi-mark", "joiner", "variation-selector"]);
	* const refused = UntrustedText.hazards(title).filter((hazard) => !ORTHOGRAPHIC.has(hazard.kind));
	* ```
	*/
	static hazards(text) {
		if (PRINTABLE.test(text)) return [];
		const changed = changedOffsets(text);
		const hazards = [];
		for (let offset = changed.indexOf(1); offset !== -1; offset = changed.indexOf(1, offset + 1)) {
			const codePoint = text.codePointAt(offset);
			const char = String.fromCodePoint(codePoint);
			hazards.push({
				offset,
				length: char.length,
				codePoint,
				kind: hazardKind(codePoint, char),
				verbatim: TerminalText.isUnsafe(codePoint) || UntrustedText.isTag(codePoint)
			});
		}
		return hazards;
	}
	/**
	* `text` with each of its {@link UntrustedText.hazards} written as a marker, `<U+202E>`, and everything else
	* exactly as given. For quoting a refused value so that a reader sees what is in it.
	*
	* @remarks
	* `select` chooses which hazards are marked; every one by default. `(hazard) => hazard.verbatim` marks exactly what
	* {@link UntrustedText.verbatim} removes, so two names that differ only by a bidi mark read differently. A hazard
	* that is not selected stays in the text as it is.
	*
	* Nothing is folded, trimmed or cut. A line break is a hazard and is marked too, so the result of the default or of
	* the `verbatim` selection is one line. A `<U+202E>` already typed in the text reads like a marker; the offsets of
	* `hazards` tell them apart. Cap the result with {@link UntrustedText.cutAt}, which splits no marker.
	*
	* @param text - the text to mark
	* @param select - whether to mark a hazard; all of them when it is not given
	*
	* @example
	* ```ts
	* import { UntrustedText } from "@effected/kit";
	*
	* UntrustedText.marked("key\u200E", (hazard) => hazard.verbatim); // "key<U+200E>"
	* ```
	*/
	static marked(text, select) {
		let out = "";
		let from = 0;
		for (const hazard of UntrustedText.hazards(text)) {
			if (select !== void 0 && !select(hazard)) continue;
			out += text.slice(from, hazard.offset) + UntrustedText.marker(hazard.codePoint);
			from = hazard.offset + hazard.length;
		}
		return out + text.slice(from);
	}
	/**
	* Where to cut `text` so that at most `limit` UTF-16 code units are kept and neither a surrogate pair nor a marker
	* is split: `limit`, or the start of the pair or the marker it falls inside, or the length of a text within it.
	*
	* @remarks
	* For a caller with a cap and an ellipsis of its own; {@link UntrustedText.line} cuts for itself. It changes no
	* text and does not look at graphemes. Anything written like a marker counts as one, a `<U+202E>` typed in the text
	* included. A fraction is rounded down, and a negative limit or `NaN` is `0`.
	*
	* @param text - the text to cut
	* @param limit - the most code units to keep
	*
	* @example
	* ```ts
	* import { UntrustedText } from "@effected/kit";
	*
	* const marked = "ab<U+202E>cd";
	* marked.slice(0, UntrustedText.cutAt(marked, 6)); // "ab"
	* ```
	*/
	static cutAt(text, limit) {
		if (text.length <= limit) return text.length;
		return markerStart(text, pairStart(text, Number.isNaN(limit) ? 0 : Math.max(0, Math.floor(limit))));
	}
	/**
	* Whether a code point is a C0 or C1 control character: U+0000 to U+001F, U+007F, and U+0080 to U+009F
	* (general category Cc). Tab, line feed and carriage return are controls.
	*/
	static isControl(codePoint) {
		return TerminalText.isControl(codePoint);
	}
	/**
	* Whether a code point ends a line: line feed, vertical tab, form feed, carriage return, next line U+0085, and
	* the line and paragraph separators U+2028 and U+2029.
	*/
	static isLineBreak(codePoint) {
		return codePoint >= 10 && codePoint <= 13 || codePoint === 133 || TerminalText.isLineSeparator(codePoint);
	}
	/**
	* Whether a code point is a bidirectional control: the Arabic letter mark U+061C, the left-to-right and
	* right-to-left marks U+200E and U+200F, the embeddings and overrides U+202A to U+202E, and the isolates U+2066
	* to U+2069.
	*/
	static isBidiControl(codePoint) {
		return TerminalText.isBidiControl(codePoint);
	}
	/** Whether a code point is in the Unicode TAG block, U+E0000 to U+E007F. */
	static isTag(codePoint) {
		return codePoint >= 917504 && codePoint <= 917631;
	}
	/**
	* Whether a code point is one {@link UntrustedText.line} removes wherever it stands: a format or default-ignorable
	* code point (bidi controls and TAG characters among them), a private-use code point, a noncharacter or U+FFFC.
	*
	* @remarks
	* `false` for the joiners and the two presentation selectors, which `line` judges by their neighbours, for the
	* blank fillers and the control characters, which become a space, and for a surrogate. Slower than the other
	* predicates: it reads the runtime's Unicode tables.
	*/
	static isInvisible(codePoint) {
		return isCodePoint(codePoint) && IS_INVISIBLE.test(String.fromCodePoint(codePoint));
	}
	/**
	* Whether a code point draws an empty cell without being white space: the braille blank U+2800 and the Hangul
	* fillers U+3164, U+115F, U+1160 and U+FFA0.
	*/
	static isBlankFiller(codePoint) {
		return TerminalText.isBlankFiller(codePoint);
	}
	/** Whether a code point is the zero-width non-joiner U+200C or the zero-width joiner U+200D. */
	static isJoiner(codePoint) {
		return codePoint === 8204 || codePoint === 8205;
	}
	/** Whether a code point is the text or the emoji presentation selector, U+FE0E or U+FE0F. */
	static isPresentationSelector(codePoint) {
		return codePoint === 65038 || codePoint === 65039;
	}
};

export { DurationWords, ErrorText, TerminalText, UntrustedText, causeMessage };