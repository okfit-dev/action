import { __toESM } from "./rolldown-runtime-f96cd85b.js";
import { acquireRelease, asVoid, flatMap as flatMap$1, flatMap$4 as flatMap, fromInput, isNone, isSome, logWarning, match$3 as match, none, promise, some, succeed, suspend, sync, tap, toMillis, void_ } from "./Effect-6ccf44c2.js";
import { DurationWords, ErrorText, UntrustedText } from "./UntrustedText-cad55180.js";

// ../../node_modules/.pnpm/@effected+source@0.6.1/node_modules/@effected/source/EditDistance.js
/**
* The Levenshtein distance between `a` and `b` when it is at most `limit`, and `limit + 1` otherwise.
*
* Only the diagonal band of the matrix within `limit` of it is computed (a cell outside it is past `limit` already),
* over two rows reused in turn, and a row whose every cell is past `limit` ends the walk, since no later row can come
* back under it: the cost is the length of `a` times `2 * limit + 1`.
*/
const boundedDistance = (a, b, limit) => {
	const over = limit + 1;
	if (Math.abs(a.length - b.length) > limit) return over;
	const n = b.length;
	const at = (row, j) => row[j] ?? over;
	let previous = Array.from({ length: n + 1 }, (_, j) => j <= limit ? j : over);
	let current = new Array(n + 1).fill(over);
	for (let i = 1; i <= a.length; i++) {
		const lo = Math.max(1, i - limit);
		const hi = Math.min(n, i + limit);
		const edge = lo === 1 && i <= limit ? i : over;
		current[lo - 1] = edge;
		let rowMin = edge;
		for (let j = lo; j <= hi; j++) {
			const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
			const cell = Math.min(at(previous, j) + 1, at(current, j - 1) + 1, at(previous, j - 1) + cost, over);
			current[j] = cell;
			if (cell < rowMin) rowMin = cell;
		}
		if (hi < n) current[hi + 1] = over;
		if (rowMin > limit) return over;
		[previous, current] = [current, previous];
	}
	return Math.min(at(previous, n), over);
};
/**
* Edit distance and "did you mean" as plain functions: no Effect, no IO.
*
* The distance is Levenshtein's (one insertion, deletion or substitution per edit), over UTF-16 code units and
* case-sensitive.
*
* @public
*/
var EditDistance = class {
	constructor() {}
	/**
	* The Levenshtein distance between `a` and `b`.
	*
	* @param a - the first text
	* @param b - the second text
	*
	* @public
	*/
	static between(a, b) {
		return boundedDistance(a, b, Math.max(a.length, b.length));
	}
	/**
	* The candidates nearest to `input`, for a "did you mean" hint: those at the smallest edit distance found, up to
	* the maximum (two edits by default), in the order given, each once. No candidate that close is `[]`.
	*
	* @remarks
	* A candidate equal to `input` is at distance zero and is the only one returned. The cost is linear in the
	* candidates' total length: a candidate whose length differs from `input`'s by more than the maximum is skipped
	* unmeasured, and only the band of the edit matrix within the maximum of its diagonal is measured, so a long typed
	* value cannot make it quadratic. A maximum that is not a non-negative integer is a programming mistake and throws
	* a `RangeError`.
	*
	* ```ts
	* EditDistance.suggest("stauts", ["status", "stack", "build"]) // => ["status"]
	* ```
	*
	* @param input - what was typed
	* @param candidates - the names it could have meant
	* @param options - the most edits a suggestion may be away
	*
	* @public
	*/
	static suggest(input, candidates, options) {
		const option = options?.maxDistance ?? 2;
		const max = typeof option === "function" ? option(input) : option;
		if (!Number.isInteger(max) || max < 0) throw new RangeError(`EditDistance.suggest: maxDistance must be a non-negative integer, received ${max}`);
		let best = max + 1;
		let found = [];
		for (const candidate of new Set(candidates)) {
			const distance = boundedDistance(input, candidate, Math.min(max, best));
			if (distance < best) {
				best = distance;
				found = [candidate];
			} else if (distance === best) found.push(candidate);
		}
		return best <= max ? found : [];
	}
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/displayWidth.js
const segmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
const ANSI = /\u001B(?:\[[0-?]*[ -/]*[@-~]|\][^\u0007\u001B]*(?:\u0007|\u001B\\)|[PX^_][^\u001B]*\u001B\\|[()*+\-./][0-~]|\$[()*+\-./]?[@-~]|#[3-68]| [FGLMN]|[0-?@-Z\\^_c])/g;
const EMOJI = /^\p{RGI_Emoji}$/v;
const WIDE2 = /[\p{Emoji_Presentation}\u1100-\u115E\u2329\u232A\u2630-\u2637\u268A-\u268F\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u303E\u3041-\u3096\u3099-\u30FF\u3105-\u312F\u3131-\u3163\u3165-\u318E\u3190-\u31E5\u31EF-\u321E\u3220-\u3247\u3250-\u4DBF\u4DC0-\uA48C\uA490-\uA4C6\uA960-\uA97C\uAC00-\uD7A3\uF900-\uFAFF\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE66\uFE68-\uFE6B\uFF01-\uFF60\uFFE0-\uFFE6\u{16FE0}-\u{16FF6}\u{17000}-\u{191FF}\u{1AFF0}-\u{1AFFF}\u{1B000}-\u{1B2FF}\u{1D300}-\u{1D376}\u{1F200}-\u{1F265}\u{20000}-\u{3FFFD}]/u;
const ZERO2 = /^[\p{Mn}\p{Me}\p{Cf}\p{Cc}\u115F\u1160\u3164\uFFA0]+$/u;
const PREPENDED_MARKS = /^[\u0600-\u0605\u06DD\u0890\u0891\u08E2\u{110BD}\u{110CD}]+/u;
/** One grapheme cluster's width with no leading prepended concatenation marks: 0, 1 or 2. */
const clusterWidth = (segment) => {
	if (segment === "" || ZERO2.test(segment)) return 0;
	return EMOJI.test(segment) || /^\p{RI}{2}/u.test(segment) || WIDE2.test(Array.from(segment)[0] ?? "") ? 2 : 1;
};
/**
* The text without its escape sequences: CSI (including SGR colour), OSC (including OSC-8 hyperlinks), the DCS, SOS,
* PM and APC strings, and every other escape (`ESC c`, `ESC 7`, `ESC ( B`).
*
* @internal
*/
const stripAnsi = (input) => input.replace(ANSI, "");
/**
* Whether `input` is nothing but escape sequences, as {@link stripAnsi} reads them; empty text is not. Every sequence
* starts with ESC, so text that does not is answered without running the strip.
*
* @internal
*/
const isEscapeOnly = (input) => input.charCodeAt(0) === 27 && stripAnsi(input) === "";
/**
* The display width of `input` in terminal columns: graphemes, wide East Asian characters and emoji count two,
* combining marks, control characters and ANSI escapes count none.
*
* @internal
*/
const displayWidth = (input) => {
	let width = 0;
	for (const { segment } of segmenter.segment(stripAnsi(input))) {
		const marks = PREPENDED_MARKS.exec(segment);
		if (marks === null) {
			width += clusterWidth(segment);
			continue;
		}
		const rest = clusterWidth(segment.slice(marks[0].length));
		width += rest === 2 ? 2 : Array.from(marks[0]).length + rest;
	}
	return width;
};
/**
* The grapheme clusters of `input`, in order; a cluster is never split.
*
* @internal
*/
const graphemes = (input) => Array.from(segmenter.segment(input), (s) => s.segment);

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/Fmt.js
/** What the default does first: complete escape sequences removed, a tab a space. With escapes revealed, the tab alone. */
const prepared = (input, options) => (options?.escapes === "reveal" ? input : stripAnsi(input)).replace(/\t/g, " ");
/**
* Text made safe to lay out and print: complete ANSI and OSC sequences removed, a tab turned into a space, and then
* `UntrustedText.block` under the chosen treatment, which handles every other control character and every character
* a reader cannot see or that reorders what a reader sees.
*
* @remarks
* Stripping complete sequences is not enough on its own: a lone ESC survives it, and so does whatever would
* complete a sequence once two adjacent pieces of text are joined (`ESC` in one node, `[31m` in the next). With
* every ESC and C0 or C1 control gone after the strip, nothing can reassemble, so the width of the text equals what
* a terminal shows. A tab counts as no columns but draws up to eight, hence the space.
*
* @internal
*/
const sanitize = (input, options) => UntrustedText.block(prepared(input, options), options);
/**
* {@link sanitize} in pieces: kept text and each marker apart, so a renderer paints the markers. `invisible` is
* `"remove"` when not given, as for `sanitize`.
*
* @internal
*/
const sanitizeRevealed = (input, options) => UntrustedText.revealed(prepared(input, options), {
	...options,
	invisible: options.invisible ?? "remove"
});
/**
* Small, pure formatting primitives for terminal output.
*
* @public
*/
var Fmt = class {
	constructor() {}
	/**
	* Text made safe to lay out and print, exactly as the renderers make it: escape sequences and control characters
	* removed, a tab turned into a space, and every character a reader cannot see, or that reorders what a reader
	* sees, removed unless `options.invisible` says to reveal or keep it.
	*
	* @remarks
	* For a `render` or any other text a program builds by hand from data it does not control: an error message, a
	* file name, a value from the environment. Everything this package draws (a document, a message, a log line, the
	* failure report, a shown path, a widget's rows) has been through it. No space is collapsed or trimmed.
	*
	* Two control characters stay: a line feed, and a carriage return directly before a line feed (a CR LF line
	* end). So the result can hold several lines: split it on `/\r?\n/` if the text must be one. A carriage return
	* anywhere else is not a line end and becomes a space, because a terminal that meets one moves to the start of
	* the line and draws what follows over what came before. Every other control is removed or, for the odd line
	* breaks below, becomes a space.
	*
	* Two steps. Complete ANSI and OSC sequences go first, as {@link Fmt.stripAnsi} removes them, and a tab becomes a
	* space. The rest is `UntrustedText.block` from `@effected/kit`, whose documentation gives the reason for each
	* class:
	*
	* - **removed**: every C0 and C1 control but the ones named here (a stray ESC, BEL, BS, DEL), the bidi
	*   embeddings, overrides and isolates (U+202A to U+202E, U+2066 to U+2069), TAG characters (U+E0000 to U+E007F),
	*   zero-width space, word joiner, U+FEFF, soft hyphen and every other invisible format character, and every
	*   variation selector but an emoji or text selector directly after a character that has an emoji form;
	* - **a space each**: a tab, a carriage return that is not before a line feed, vertical tab, form feed, next
	*   line (U+0085), the line and paragraph separators (U+2028, U+2029) and the Hangul fillers. One space for each
	*   character: a run of three such separators is three spaces, not one space and not a line break, so collapse
	*   runs before sanitising if the text needs them collapsed;
	* - **U+FFFD**: a lone surrogate and a noncharacter;
	* - **kept where they do their work**: a zero-width joiner or non-joiner between letters outside ASCII, marks or
	*   pictographs (an emoji family, Persian and Indic spelling), and a left-to-right, right-to-left or Arabic letter
	*   mark on a line that has a right-to-left letter;
	* - **kept**: private-use code points, which are glyphs a program writes on purpose (a patched font's icons), and
	*   the braille blank U+2800, which draws one blank cell and is what keeps a neutralized workflow command
	*   neutralized.
	*
	* {@link Fmt.width} of the result is what a terminal draws: nothing left in it has a width terminals disagree on
	* for being invisible. Applying it twice gives what applying it once gives.
	*
	* Sanitise first and neutralize workflow commands last, as the renderers do: removing an escape sequence can
	* join two colons that stood apart.
	*
	* That is the default treatment, `invisible: "remove"`. The two others:
	*
	* - `"reveal"` writes each character the default would remove or replace as a marker, `<U+202E>` (four to six
	*   upper-case hexadecimal digits; `<U+000B>`, `<U+E0041>`, a lone surrogate `<U+D83D>`), the ones that would
	*   become a space or U+FFFD included. What the default keeps is not marked. A marker is ASCII, so it counts its
	*   own columns in {@link Fmt.width} and reorders nothing. It is not escaped: text that already reads
	*   `<U+202E>` looks the same in the string, and only a renderer, which paints the markers, shows the
	*   difference. Complete escape sequences are still removed as units, never marked.
	* - `"keep"` is for text the program wrote itself. It exempts the invisible and reordering classes and nothing
	*   else: escape sequences and control characters are still removed, a tab is still a space, and vertical tab,
	*   form feed and next line still become a space. An override or an unclosed isolate in kept text acts on
	*   whatever is drawn after it on the line, and cutting the text can leave one unclosed.
	*
	* Two more choices each name one class and combine with any `invisible`:
	*
	* - `escapes: "reveal"` removes no escape sequence as a unit. Every control character but a line end is written
	*   as a marker and the rest of a sequence stays as text, `<U+001B>[31m`, so a view that shows tampering shows a
	*   colour change or a hyperlink someone added. The default, `"remove"`, takes complete sequences out whole,
	*   under `invisible: "reveal"` too.
	* - `spaces: "reveal"` writes each space that is not U+0020 and draws like one (a no-break space, U+3000, the
	*   typographic spaces) as a marker, `<U+00A0>`. The default, `"keep"`, leaves them: they are visible layout and
	*   `invisible` never touches them.
	*
	* Under each combination a second pass changes nothing, and text `CommandNeutralizer` passed stays neutralized.
	* With `escapes: "reveal"` that holds for text with escape sequences in it too, since nothing is taken out from
	* between two characters.
	*
	* Bidi isolates are removed by the default even as a balanced pair on a right-to-left line (a pair still draws
	* the Latin words and numbers inside it in an order they are not stored in). Right-to-left text keeps its
	* letters, joiners and direction marks; a program whose own strings rely on isolates uses `"keep"` for them.
	*
	* In a document, choose the treatment for one node with `Doc.invisible` or for a whole render with the context's
	* `invisible`, instead of calling this. A `.map(Fmt.sanitize)` passes the index as the options: write
	* `.map((text) => Fmt.sanitize(text))`. For one line handed to an agent or a JSON consumer, use
	* `UntrustedText.line` from `@effected/kit`, which also removes private-use code points and the braille blank,
	* folds line breaks and caps the length.
	*
	* @param text - the text
	* @param options - `invisible`, the treatment: `"remove"` by default, `"reveal"` or `"keep"`; `escapes`,
	*   `"remove"` or `"reveal"`; `spaces`, `"keep"` or `"reveal"`
	*/
	static sanitize = sanitize;
	/**
	* The display width of `text` in terminal columns: wide East Asian characters and emoji count two,
	* combining marks and ANSI escapes count none.
	*
	* @param text - the text to measure
	*/
	static width = (text) => displayWidth(text);
	/**
	* Cut `text` to at most `width` columns, ending in `ellipsis` when it was cut.
	*
	* @remarks
	* Grapheme-safe: a grapheme, such as a wide character or an emoji ZWJ family, is kept whole or dropped
	* whole, so the result is never wider than `width`. Text that already fits is returned unchanged, colour
	* escapes included. Text that must be cut is cut as plain text: its ANSI escapes are dropped rather than cut
	* in half. When the ellipsis cannot fit, it is omitted and the text is cut to `width`; a `width` of 0 or
	* less gives `""`.
	*
	* @param text - the text to truncate
	* @param width - the most columns the result may take
	* @param options - the ellipsis
	*/
	static truncate = (text, width, options) => {
		const limit = Number.isFinite(width) ? Math.floor(width) : width === Number.POSITIVE_INFINITY ? 1e400 : 0;
		if (limit <= 0) return "";
		if (displayWidth(text) <= limit) return text;
		const plain = stripAnsi(text);
		const ellipsis = options?.ellipsis ?? "…";
		const ellipsisWidth = displayWidth(ellipsis);
		const useEllipsis = ellipsisWidth <= limit && ellipsis !== "";
		const budget = useEllipsis ? limit - ellipsisWidth : limit;
		let out = "";
		let used = 0;
		for (const grapheme of graphemes(plain)) {
			const w = displayWidth(grapheme);
			if (used + w > budget) break;
			out += grapheme;
			used += w;
		}
		return useEllipsis ? `${out}${ellipsis}` : out;
	};
	/**
	* A duration as short human text: `250ms`, `1.2s`, `2s`, `1m 3s`, `2m`, `1h 2m`, `2h`.
	*
	* @remarks
	* Under a second it is whole milliseconds; under a minute, seconds to one decimal with a trailing `.0`
	* dropped; under an hour, minutes and whole seconds, with the seconds dropped when zero; from an hour, hours and
	* whole minutes, the seconds dropped. A value that rounds up to the next unit (`999.6` to a second, `59999` to a
	* minute, `3599999` to an hour) is written in that unit, so `1000ms`, `60s` and `60m` never appear. There is no
	* days unit. The format is bespoke: core's `Duration.format` renders differently.
	*
	* The input is anything `Duration.Input` admits. A plain number is milliseconds and is used as given, never
	* converted through a `Duration`, which rounds a fractional millisecond to whole nanoseconds and would move a value
	* such as `999.4999999` across the rounding boundary. A `bigint` is nanoseconds, as in core. A negative, infinite
	* or invalid input (a string `Duration.Input` cannot parse) is `0ms`: a formatter in a render path never throws.
	*
	* @param input - the duration; a number is milliseconds
	*/
	static duration = (input) => {
		const ms = typeof input === "number" ? input : match(fromInput(input), {
			onNone: () => 0,
			onSome: toMillis
		});
		const value = Number.isFinite(ms) ? Math.max(0, ms) : 0;
		const whole = Math.round(value);
		if (whole < 1e3) return `${whole}ms`;
		const tenths = Math.round(value / 100);
		if (tenths < 600) return `${Number((tenths / 10).toFixed(1))}s`;
		const seconds = Math.round(value / 1e3);
		if (seconds >= 3600) {
			const hours = Math.floor(seconds / 3600);
			const remaining = Math.floor(seconds % 3600 / 60);
			return remaining === 0 ? `${hours}h` : `${hours}h ${remaining}m`;
		}
		const minutes = Math.floor(seconds / 60);
		const rest = seconds % 60;
		return rest === 0 ? `${minutes}m` : `${minutes}m ${rest}s`;
	};
	/**
	* A duration in words, for a sentence: `5 minutes`, `1 minute`, `2 hours 30 minutes`, `1 day 4 hours`.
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
	* infinity, and an input `Duration.Input` cannot read (an unparseable string, `NaN`) are treated as zero, as
	* {@link Fmt.duration} treats them: a formatter in a render path never throws on its input. A number is
	* milliseconds and a `bigint` nanoseconds, as in core. For the compact `1m 3s` form, use {@link Fmt.duration}.
	*
	* This IS `@effected/kit`'s `DurationWords.format`, so a library with no CLI dependency writes the same words; a
	* malformed option's `RangeError` names `DurationWords.format`. The option types, `DurationWordsOptions` and
	* `DurationWordsUnit`, are exported by `@effected/kit`.
	*
	* ```ts
	* Fmt.durationWords(Duration.minutes(150)) // => "2 hours 30 minutes"
	* Fmt.durationWords("90 seconds", { parts: 1 }) // => "1 minute"
	* ```
	*
	* @param input - the duration; a number is milliseconds
	* @param options - how many units, and the smallest one written
	*/
	static durationWords = DurationWords.format;
	/**
	* A ratio from 0 to 1 as a percentage, or a number already from 0 to 100 with `scale: 100`: `83.3%`, `50%`,
	* `100%`.
	*
	* @remarks
	* Rounded to `digits` decimal places (one by default) with trailing zeros dropped, so whole values print
	* without a decimal. A value that rounds to zero prints `0%`, never `-0%`. The input is not validated.
	*
	* @param n - the ratio, 0 to 1 (0 to 100 with `scale: 100`)
	* @param options - the decimal places and the scale
	*/
	static percent = (n, options) => {
		const digits = Math.min(10, Math.max(0, Math.floor(options?.digits ?? 1)));
		const percent = options?.scale === 100 ? n : n * 100;
		return `${Number(percent.toFixed(digits))}%`;
	};
	/**
	* A count with its noun: `1 test`, `2 tests`, `0 tests`.
	*
	* @param n - the count
	* @param singular - the noun for exactly one
	* @param plural - the noun otherwise; `singular` with an `s` appended by default
	*/
	static plural = (n, singular, plural) => `${n} ${n === 1 ? singular : plural ?? `${singular}s`}`;
	/**
	* Pad `text` to `width` terminal columns, measured as {@link Fmt.width} measures: a wide character counts two and
	* an escape sequence none, so coloured text pads to the same column as plain text.
	*
	* @remarks
	* Text already `width` columns or wider is returned unchanged: compose with {@link Fmt.truncate} to cut it. A
	* `width` that is not a finite number pads nothing. Never throws.
	*
	* @param text - the text to pad
	* @param width - the columns the result should take
	* @param options - the alignment and the fill
	*/
	static pad = (text, width, options) => {
		const missing = Number.isFinite(width) ? Math.floor(width) - displayWidth(text) : 0;
		if (missing <= 0) return text;
		const fill = options?.fill !== void 0 && displayWidth(options.fill) === 1 && stripAnsi(options.fill) === options.fill ? options.fill : " ";
		switch (options?.align) {
			case "right": return `${fill.repeat(missing)}${text}`;
			case "center": {
				const before = Math.floor(missing / 2);
				return `${fill.repeat(before)}${text}${fill.repeat(missing - before)}`;
			}
			default: return `${text}${fill.repeat(missing)}`;
		}
	};
	/**
	* `text` without its escape sequences: CSI (colour, cursor moves, erases), OSC (titles, OSC 8 hyperlinks) ending in
	* BEL or ST, the DCS, SOS, PM and APC strings, and every other escape, the nF sequences (`ESC ( B`) and the
	* two-byte ones (`ESC 7`, `ESC 8`, `ESC =`, `ESC c`).
	*
	* @remarks
	* The same strip {@link Fmt.width} and {@link Fmt.sanitize} start from. Only complete sequences go: a lone ESC, or
	* any other control character, is kept, and so is an ESC in front of a lowercase letter other than `c`, which a
	* stray ESC before a word would otherwise cost the word its first letter. An unterminated CSI or OSC keeps its `[`
	* or `]`. Use {@link Fmt.sanitize} for text that will be laid out and printed.
	*
	* @param text - the text
	*/
	static stripAnsi = (text) => stripAnsi(text);
	/**
	* Whether `text` is nothing but escape sequences, as {@link Fmt.stripAnsi} reads them: a cursor hide or show, a
	* clear-screen, an erase-scrollback. Empty text is not escape-only, and neither is a bare control character
	* (`\r`, BEL), which is not an escape sequence.
	*
	* @param text - the text
	*/
	static isEscapeOnly = (text) => isEscapeOnly(text);
	/**
	* Integers as compact ranges: `[1, 2, 3, 5, 10, 11]` is `"1-3,5,10-11"`, a run of consecutive numbers written
	* `start-end` and the rest one by one, joined with commas.
	*
	* @remarks
	* The input is sorted and its duplicates dropped first, so order does not matter. Anything that is not a finite
	* integer is left out, and no input is `""`. Never throws.
	*
	* @param numbers - the integers, such as line numbers
	*/
	static ranges = (numbers) => {
		const sorted = [...new Set(Array.from(numbers).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b);
		const parts = [];
		let index = 0;
		while (index < sorted.length) {
			const start = sorted[index];
			let end = start;
			while (index + 1 < sorted.length && sorted[index + 1] === end + 1) end = sorted[++index];
			parts.push(start === end ? `${start}` : `${start}-${end}`);
			index++;
		}
		return parts.join(",");
	};
	/**
	* Any value as text, without ever throwing.
	*
	* @remarks
	* A string is itself; a number, boolean, bigint or symbol is `String(value)`; `undefined` and `null` are
	* `"undefined"` and `"null"`. A value with a string `message` (an `Error`, one from another realm, a plain
	* `{ message }`) is that message. Anything else is its JSON, or `String(value)` when it has none (a cycle, a
	* function), or `"[unprintable value]"` when that throws too. A getter that throws is a value with no message.
	*
	* The text is not sanitised: pass it through {@link Fmt.sanitize} before printing data you do not control. For
	* the messages along an error's `cause` chain, use {@link Fmt.causeMessage}; for the two combined, use
	* {@link Fmt.errorText}.
	*
	* It is `@effected/kit`'s `ErrorText.describe`, the same function, so a front end that cannot depend on this
	* package (an MCP server) describes a value with the same words.
	*
	* @param value - the value
	*/
	static describe = ErrorText.describe;
	/**
	* A failure as text with the output its error chose to keep off `message`: the value's own `messageWithOutput()`
	* when it offers one, otherwise {@link Fmt.describe}.
	*
	* @remarks
	* Some kit errors keep a child process's output off `message`, so a span or a log line never carries it, and offer
	* `messageWithOutput()` for a caller that chose to show it (`@effected/git`'s `GitCommandError`,
	* `@effected/commands`' `CommandFailedError`). This reads that method by its shape, so a CLI's last-resort error
	* line or JSON error envelope can show the output without naming those classes. A method that throws, or answers
	* anything but a string, is ignored. An Effect `Cause` or `Exit` reads each failure and defect inside it the same
	* way, and {@link Fmt.errorText}'s text otherwise.
	*
	* The output is whatever the child wrote and is not sanitised: pass it through {@link Fmt.sanitize} before
	* printing it. Never throws. It is `@effected/kit`'s `ErrorText.withOutput`, the same function.
	*
	* @param value - the error, or whatever was thrown
	*/
	static withOutput = ErrorText.withOutput;
	/**
	* Every distinct non-empty message along a value's `cause` chain, nearest first and joined with `: `, or
	* `undefined` when nothing along it has one.
	*
	* @remarks
	* The kit's one guarded cause-message read, the one its own errors render a preserved cause with. A node's message
	* is a thrown string or a non-empty string `message` property, read without `instanceof Error`, so an error from
	* another realm or a plain `{ message }` object counts. A deeper message the joined text already contains is not
	* repeated, and one that contains the joined text replaces it, so a `SqlError` wrapping SQLite's own text reads
	* `Failed to execute statement: SQLITE_BUSY: database is locked`. It is the whole chain, not the innermost
	* message alone. The walk stops after eight nodes, so a cyclic chain terminates.
	*
	* Never throws: a `message` getter that throws leaves that node without text, and a `cause` getter that throws ends
	* the walk with the text found so far, `undefined` when there is none, so a caller's own fallback
	* (`?? Fmt.describe(value)`, which {@link Fmt.errorText} spells once) applies.
	*
	* It is `@effected/kit`'s `ErrorText.causeMessage`, the same function.
	*
	* @param value - the error, or whatever was thrown
	*/
	static causeMessage = ErrorText.causeMessage;
	/**
	* The text of an unknown failure: {@link Fmt.causeMessage} when the chain carries a message, otherwise
	* {@link Fmt.describe}.
	*
	* @remarks
	* Exactly `Fmt.causeMessage(value) ?? Fmt.describe(value)`, the fallback an I/O site turning a caught value into
	* text would otherwise spell out by hand at every call. An error whose message is empty and whose chain carries none
	* is `""`, as `describe` reads it. Never throws, and not sanitised: pass it through {@link Fmt.sanitize} before
	* printing data you do not control. It is `@effected/kit`'s `ErrorText.of`, the same function.
	*
	* @param value - the error, or whatever was thrown
	*/
	static errorText = ErrorText.of;
	/**
	* The candidates nearest to `input`, for a "did you mean" hint: those at the smallest edit distance found, up to
	* `maxDistance` edits (two by default), in the order given, each once. No candidate that close is `[]`.
	*
	* @remarks
	* The distance is Levenshtein's (one insertion, deletion or substitution per edit), over UTF-16 code units and
	* case-sensitive, with the same two-edit threshold and the same ties-all-kept rule `effect/cli` uses for an unknown
	* subcommand or flag, so a program's own suggestions agree with the parser's. A candidate equal to `input` is at
	* distance zero and is the only one returned.
	*
	* The cost is linear in the candidates' total length: a candidate whose length differs from `input`'s by more than
	* `maxDistance` is skipped unmeasured, and only the band of the edit matrix within `maxDistance` of its diagonal is
	* measured, so a long typed value cannot make it quadratic. A `maxDistance` that is not a non-negative integer is a programming mistake and
	* throws a `RangeError`.
	*
	* ```ts
	* Fmt.suggest("stauts", ["status", "stack", "build"]) // => ["status"]
	* ```
	*
	* @param input - what was typed: an unknown key, a profile name, a phase name
	* @param candidates - the names it could have meant
	* @param options - the most edits a suggestion may be away
	*/
	static suggest = (input, candidates, options) => {
		const max = options?.maxDistance ?? 2;
		if (!Number.isInteger(max) || max < 0) throw new RangeError(`Fmt.suggest: maxDistance must be a non-negative integer, received ${max}`);
		return EditDistance.suggest(input, candidates, { maxDistance: max });
	};
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/internal/inkChalk.js
const isInkChalk = (value) => (typeof value === "function" || typeof value === "object" && value !== null) && typeof value.level === "number";
/**
* The runtime's `import.meta.resolve` for THIS module, when it has one. It resolves relative to the module that owns
* it, so it has to be the kit's own: `ModuleResolver` cannot supply it.
*
* @internal
*/
const esmResolve = typeof import.meta.resolve === "function" ? (specifier) => import.meta.resolve(specifier) : void 0;
/**
* The chalk instance Ink itself imports, resolved from Ink's own location; `None` when it cannot be resolved.
*
* @remarks
* Ink's `exports` has only `"."` and chalk is its own dependency, so the kit cannot import Ink's chalk by name: a
* `chalk` of the kit's own could be a different copy, and setting its level would silently change nothing. So Ink's
* entry is resolved from here (`esm` first, Node's CommonJS resolution where it is missing or throws, as under Vite's
* module runner, which evaluates a Vitest reporter loaded by path), `chalk` is resolved from that entry to its
* realpath, and that file is imported: Node keys ES modules by realpath, so it is the very module Ink imports. The
* resolution is `@effected/commands/node-sync`'s `ModuleResolver`, loaded only when this runs, so importing `./ui`
* loads none of it. A consumer that bundles Ink leaves nothing to resolve, and the answer is `None`; it never rejects.
*
* @param esm - an ESM resolver relative to this module; the runtime's `import.meta.resolve` by default, and a stand-in
*   in a test
*
* @internal
*/
const inkChalk = async (esm = esmResolve) => {
	try {
		const { ModuleResolver } = await import("./node-sync-8be5a145.js");
		const chalkPath = flatMap(ModuleResolver.resolve("ink", {
			from: import.meta.url,
			esm
		}), (entry) => ModuleResolver.resolve("chalk", {
			from: entry,
			realPath: true
		}));
		if (isNone(chalkPath)) return none();
		const chalk = await ModuleResolver.load(chalkPath.value);
		return isInkChalk(chalk.default) ? some(chalk.default) : none();
	} catch {
		return none();
	}
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/internal/ink.js
const MISSING_PEERS = "@effected/cli-kit/ui could not load its optional peers ink and react: install both beside @effected/cli-kit to mount a screen";
const READ_BEFORE_LOAD = "@effected/cli-kit/ui read Ink before loading it: run CliUi.context (or mount a screen with CliUi.run) before rendering UiProvider or a kit component in a tree of your own";
const UNRESOLVED_CHALK = "@effected/cli-kit/ui could not resolve the chalk Ink uses (is ink bundled?), so Ink decides its own colour level";
let modules;
let loading;
const importPeers = async () => {
	const [ink, react] = await Promise.all([import("./build-338897d6.js"), import("./react-66290953.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1))]);
	return {
		ink,
		react: react.default
	};
};
/**
* Load `ink` and `react`, once. The only runtime access the kit has to either package: nothing imports a value
* from them, so importing `./ui` loads neither, and only mounting a screen does.
*
* @remarks
* Concurrent loads share one import, and a failed one is retried by the next call. A missing peer is a defect, not
* a typed failure, because it is an installation error no handler can recover from; its message names both peers.
*
* @internal
*/
const loadInk = suspend(() => {
	if (modules !== void 0) return succeed(modules);
	return promise(() => {
		loading ??= importPeers();
		return loading.catch((cause) => {
			loading = void 0;
			throw new Error(MISSING_PEERS, { cause });
		});
	}).pipe(tap((loaded) => sync(() => {
		modules = loaded;
	})));
});
/**
* The modules {@link loadInk} loaded, read at render time by kit components.
*
* @remarks
* Throws when nothing has loaded them: a kit component rendered outside a screen. Inside a render that throw is
* caught by the screen's error boundary and becomes a defect.
*
* @internal
*/
const inkModules = () => {
	if (modules === void 0) throw new Error(READ_BEFORE_LOAD);
	return modules;
};
/**
* A value built once from the loaded React, such as a class component or a context, which cannot be declared at
* module scope because the kit holds no runtime React until {@link loadInk} runs.
*
* @remarks
* The returned accessor builds on first call and returns the same value thereafter; like {@link inkModules}, it
* throws if called before the load.
*
* @internal
*/
const fromReact = (build) => {
	let built;
	return () => {
		const { react } = inkModules();
		if (built === void 0 || built.react !== react) built = {
			react,
			value: build(react)
		};
		return built.value;
	};
};
const LEVELS = {
	none: 0,
	basic: 1,
	"256": 2,
	truecolor: 3
};
/**
* A stream's colour level as a chalk level: `none` 0, `basic` 1, `256` 2, `truecolor` 3.
*
* @internal
*/
const levelOf = (colour) => LEVELS[colour];
let chalk;
const resolveChalk = promise(() => {
	chalk ??= inkChalk();
	return chalk;
});
let warned = false;
/**
* Hold `chalk` at `colour`'s level for the enclosing scope, restoring the saved level when the scope closes, by
* release or by interruption. With no chalk to hold, warn once and leave Ink's own detection in place.
*
* @internal
*/
const holdChalkLevel = (found, colour) => match(found, {
	onNone: () => suspend(() => {
		if (warned) return void_;
		warned = true;
		return logWarning(UNRESOLVED_CHALK);
	}),
	onSome: (instance) => asVoid(acquireRelease(sync(() => {
		const saved = instance.level;
		instance.level = levelOf(colour);
		return saved;
	}), (saved) => sync(() => {
		instance.level = saved;
	})))
});
/**
* Set Ink's colour level from the stream's `ColorLevel` for the enclosing scope, on Ink's own chalk. The level is process-global while held: the last screen
* mounted wins.
*
* @internal
*/
const withInkColour = (colour) => flatMap$1(resolveChalk, (found) => holdChalkLevel(found, colour));

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/internal/ScreenContext.js
/**
* The React context carrying {@link ScreenContextValue}, built on the loaded React.
*
* @internal
*/
const screenContext = fromReact((react) => react.createContext(void 0));
const ignore = () => void 0;
/**
* The mounted screen's cancel, for a widget whose own key (such as Select's `q`) ends the screen.
*
* @remarks
* A React hook; throws outside a screen mounted by `CliUi.run` or a `UiProvider`. Under a tree that is not a screen
* (a `UiProvider`, a live view) there is nothing to cancel, and it does nothing.
*
* @internal
*/
const useScreenCancel = () => {
	const screen = inkModules().react.useContext(screenContext());
	if (screen === void 0) throw new Error("@effected/cli-kit/ui: a widget was used outside a screen mounted by CliUi.run or a UiProvider");
	return screen.cancel ?? ignore;
};
/**
* Wrap an input handler so a throw ends the screen as a defect instead of escaping.
*
* @remarks
* Ink calls `useInput` and `usePaste` handlers from its stdin listener, outside React's render, so an error boundary
* never sees what they throw: unguarded, it is an uncaught exception (the process dies, Effect finalizers skipped)
* or, where something keeps the process alive, a screen left waiting. Guarded, the screen dies with the error and
* `CliUi.run` unmounts it like any other defect. Outside a screen mounted by `CliUi.run`, a `UiProvider` tree
* included, a handler is called as is.
*
* A React hook.
*
* @internal
*/
const useScreenGuard = () => {
	const die = inkModules().react.useContext(screenContext())?.die;
	return (handler) => (...args) => {
		if (die === void 0) return handler(...args);
		try {
			handler(...args);
		} catch (error) {
			die(error);
		}
	};
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/UiTheme.js
const OUTSIDE = "@effected/cli-kit/ui: a theme hook was used outside a screen mounted by CliUi.run or a UiProvider";
const useScreen = () => {
	const screen = inkModules().react.useContext(screenContext());
	if (screen === void 0) throw new Error(OUTSIDE);
	return screen;
};
/**
* The Ink `Text` props for `style` at `color`.
*
* @remarks
* At `"none"` it gives no styling props at all, not even bold or dim, so a frame is escape-free by construction;
* Ink's colour level held at 0 is the backstop. A flag set to `false` adds no prop.
*
* Omit `color` in an Ink tree the kit did not mount, which has no colour level of its own to pass: every prop is
* emitted, as at any level but `"none"`, and Ink's own chalk gates what reaches the terminal.
*
* @param style - the resolved style
* @param color - the stream's colour level; omitted, every prop is emitted for Ink's chalk to gate
*
* @public
*/
const inkProps = (style, color) => color === "none" ? {} : {
	...style.fg === void 0 ? {} : { color: style.fg },
	...style.bold === true ? { bold: true } : {},
	...style.dim === true ? { dimColor: true } : {},
	...style.italic === true ? { italic: true } : {},
	...style.underline === true ? { underline: true } : {}
};
/**
* The theme of the stream the mounted screen draws on.
*
* @remarks
* A React hook: call it from a component rendered inside a `CliUi.run` screen or a `UiProvider`.
*
* @public
*/
const useTheme = () => useScreen().theme;
/**
* The glyph set of the mounted screen, so a component draws Unicode or ASCII glyphs to match the rest of the output.
*
* @remarks
* A React hook: call it from a component rendered inside a `CliUi.run` screen or a `UiProvider`.
*
* @public
*/
const useGlyphs = () => useScreen().glyphs;
/**
* Text painted with a theme token or style, through the mounted screen's theme.
*
* @remarks
* Its children are drawn as given. The kit's widgets sanitise every string they draw from data (escapes, bidi
* controls and invisible characters removed, line breaks folded) before handing it here; text a consumer passes to `Styled`, or to Ink's own `Text`, is the
* consumer's to sanitise, with `Fmt.sanitize`. Ink keeps the escape sequences it is handed, so text from data drawn
* unsanitised can paint colour at colour `none` or plant a hyperlink, and a line break in it adds a row the screen's
* height budget did not count.
*
* @param props - the token or style, and the text
*
* @public
*/
const Styled = (props) => {
	const theme = useTheme();
	const { ink, react } = inkModules();
	return react.createElement(ink.Text, inkProps(theme.style(props.token), theme.color), props.children);
};
/** A reported size, or `fallback` when it is unknown: absent, or not positive (a pty `script` opens reports 0x0). */
const known = (reported, fallback) => reported !== void 0 && reported > 0 ? reported : fallback;
/** The redraws following each stream's size, and the one `resize` listener that calls them all. */
const resizeFollowers = /* @__PURE__ */ new WeakMap();
/**
* Follow `stdout`'s size with `redraw`, returning the unfollow. However many components follow one stream, it holds
* one `resize` listener, added with the first and removed with the last: one per component passed Node's default
* limit of 10 on any list of `DocView` rows and printed a `MaxListenersExceededWarning` into the frame.
*/
const followResize = (stdout, redraw) => {
	let entry = resizeFollowers.get(stdout);
	if (entry === void 0) {
		const redraws = /* @__PURE__ */ new Set();
		const onResize = () => {
			for (const each of redraws) each();
		};
		entry = {
			redraws,
			onResize
		};
		resizeFollowers.set(stdout, entry);
		stdout.on("resize", onResize);
	}
	const { redraws, onResize } = entry;
	redraws.add(redraw);
	return () => {
		redraws.delete(redraw);
		if (redraws.size === 0 && resizeFollowers.get(stdout) === entry) {
			resizeFollowers.delete(stdout);
			stdout.off("resize", onResize);
		}
	};
};
/**
* The usable terminal size: the stdout Ink draws on, less one column and one row, re-read on every render and when
* the terminal resizes; or, under a `UiProvider` given a `size`, that size less one column and one row.
*
* @remarks
* A width or height the stream does not report, or reports as 0 (a pty that `script` opens says `0 0`), is unknown and
* reads as 80 columns by 24 rows, so a screen never lays itself out at width 0. This is not Ink's own fallback, which
* first asks the process's terminal (`terminal-size`: the tty, `COLUMNS`, `tput`) and only then uses 80x24; the kit
* reads no `process` here. On a 0x0 pty with `COLUMNS=50`, Ink lays out at 50 while these rows are cut at 79.
*
* The override exists for Ink's `renderToString`, whose `useStdout` is the process's own stdout whatever width it
* lays out at; without it, the kit's widgets would cut their rows to the wrong width there.
*
* Never feed `columns` into a `Box`'s `width`. On a resize Ink re-lays out the tree it already has and repaints
* before React re-renders with the new size, so a width taken from this hook is one paint stale. After a shrink,
* that stale, wider frame wraps in the narrower terminal and leaves a copy stranded above the live one. For a
* one-column margin use `marginRight: 1`, which Ink recomputes within its own resize. Text cut to `columns` lags the
* same paint, so give a long row Ink's `wrap: "truncate-end"` too: on a shrink Ink then clips it rather than letting
* the terminal wrap it.
*
* Every component following one stdout shares a single `resize` listener on it, so a screen of many rows (a
* `Viewport` of `DocView`s) holds one listener, not one per row.
*
* A React hook: call it from a component rendered inside an Ink tree; it needs no screen, but reads a `UiProvider`'s
* size when there is one.
*
* @public
*/
const useTerminalSize = () => {
	const { ink, react } = inkModules();
	const { stdout } = ink.useStdout();
	const override = react.useContext(screenContext())?.size;
	const [, redraw] = react.useReducer((count) => count + 1, 0);
	const followsStdout = override === void 0;
	react.useEffect(() => followsStdout ? followResize(stdout, redraw) : void 0, [stdout, followsStdout]);
	const reported = stdout;
	const columns = override?.columns ?? reported.columns;
	const rows = override?.rows ?? reported.rows;
	return {
		columns: Math.max(1, known(columns, 80) - 1),
		rows: Math.max(1, known(rows, 24) - 1)
	};
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/UiKey.js
const named = (name) => ({
	_tag: "Named",
	name
});
const CONTROL = /[\u0000-\u001f\u007f]/;
/**
* Normalising Ink's input into {@link (UiKey:type)}s.
*
* @remarks
* A typed `const` rather than the house static-class form by force, not by
* choice: a class cannot share its name with the {@link (UiKey:type)} union
* (TS2300, duplicate identifier), and that union is the key model itself.
*
* @public
*/
const UiKey = {
	fromInk: (input, key) => {
		if (key.upArrow) return named("up");
		if (key.downArrow) return named("down");
		if (key.leftArrow) return named("left");
		if (key.rightArrow) return named("right");
		if (key.pageUp) return named("pageup");
		if (key.pageDown) return named("pagedown");
		if (key.home) return named("home");
		if (key.end) return named("end");
		if (key.return) return named("enter");
		if (key.escape) return named("escape");
		if (key.ctrl && input === "c") return named("ctrl+c");
		if (key.tab) return named(key.shift ? "shift+tab" : "tab");
		if (key.backspace) return named("backspace");
		if (key.delete) return named("delete");
		if (key.ctrl || key.meta) return void 0;
		if (input === " ") return named("space");
		if (input === "" || CONTROL.test(input)) return void 0;
		return {
			_tag: "Char",
			char: input
		};
	},
	named,
	char: (char) => ({
		_tag: "Char",
		char
	})
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/KeyTable.js
/** DEL, built at run time: a bundler may print a control-character escape into a bundle as a raw byte. */
const DEL = String.fromCodePoint(127);
/** Arrows under a Unicode glyph set; everything else, and everything under ASCII, as words. */
const ARROWS = {
	up: "↑",
	down: "↓",
	left: "←",
	right: "→"
};
const WORDS = {
	up: "up",
	down: "down",
	left: "left",
	right: "right",
	enter: "enter",
	space: "space",
	tab: "tab",
	"shift+tab": "shift+tab",
	backspace: "backspace",
	delete: "del",
	escape: "esc",
	"ctrl+c": "ctrl+c",
	home: "home",
	end: "end",
	pageup: "pgup",
	pagedown: "pgdn"
};
const labelOf = (key, glyphs) => {
	if (typeof key !== "string") return key.char;
	return (glyphs.kind === "unicode" ? ARROWS[key] : void 0) ?? WORDS[key];
};
/** A typed space is only ever reported as the named space key, so a `{ char: " " }` binding means `"space"`. */
const normalise = (key) => typeof key !== "string" && key.char === " " ? "space" : key;
/** Two keys shadow each other in help when they would match the same press, so a char compares in NFC as matching does. */
const identity = (key) => typeof key === "string" ? `named:${key}` : `char:${key.char.normalize("NFC")}`;
const bound = (binding, key) => typeof binding === "string" ? key._tag === "Named" && key.name === binding : key._tag === "Char" && key.char.normalize("NFC") === binding.char.normalize("NFC");
/**
* The keys a widget understands, as data: the one source both for dispatching input and for the help line, so the
* two cannot drift apart.
*
* @remarks
* Read it with {@link useKeys}, whose handler must step from current state, never render-closure state: several keys
* from one stdin read are dispatched before React re-renders.
*
* @public
*/
var KeyTable = class KeyTable {
	/** The bindings, in priority order. */
	bindings;
	constructor(bindings) {
		this.bindings = bindings;
	}
	/**
	* A table from its bindings. When two bindings share a key, the first wins. A `{ char: " " }` key is stored as
	* the named `"space"`, the only form in which Ink reports a space.
	*
	* @param bindings - the bindings, in priority order
	*/
	static make = (bindings) => new KeyTable(bindings.map((binding) => ({
		...binding,
		keys: binding.keys.map(normalise)
	})));
	/**
	* The keys every screen has: Esc cancels with `"escape"` (help: cancel), and Ctrl-C cancels with `"interrupt"`,
	* bound but hidden. `q` is never a root key: it belongs to a widget's own table, so a text input can type it.
	*/
	static root = new KeyTable([{
		keys: ["escape"],
		action: "escape",
		help: "cancel"
	}, {
		keys: ["ctrl+c"],
		action: "interrupt",
		help: "interrupt",
		hidden: true
	}]);
	/**
	* The action of the first binding that holds `key`, or `None`.
	*
	* @param key - the key pressed
	*/
	match = (key) => {
		for (const binding of this.bindings) if (binding.keys.some((candidate) => bound(candidate, key))) return some(binding.action);
		return none();
	};
	/**
	* The help rows of every binding not hidden that can still fire, in order, labelled for `glyphs`: `↑/↓` under
	* Unicode, `up/down` under ASCII.
	*
	* @remarks
	* A key an earlier binding already holds (hidden or not) can never fire a later one, so a later binding is
	* labelled with its remaining keys only, and left out when none remain.
	*
	* @param glyphs - the glyph set the labels are drawn with
	*/
	help = (glyphs) => {
		const taken = /* @__PURE__ */ new Set();
		const rows = [];
		for (const binding of this.bindings) {
			const live = binding.keys.filter((key) => !taken.has(identity(key)));
			for (const key of binding.keys) taken.add(identity(key));
			if (binding.hidden === true || live.length === 0) continue;
			rows.push({
				label: live.map((key) => labelOf(key, glyphs)).join("/"),
				help: binding.help
			});
		}
		return rows;
	};
};
/** What a character of coalesced text is as a key: a line break is enter, and so on; another control is nothing. */
const keyOfCharacter = (character) => {
	if (character === "\r" || character === "\n" || character === "\r\n") return UiKey.named("enter");
	if (character === "	") return UiKey.named("tab");
	if (character === " ") return UiKey.named("space");
	if (character === DEL || character === "\b") return UiKey.named("backspace");
	return UiKey.fromInk(character, PLAIN);
};
/** Ink's key flags for plain typed text: none set. */
const PLAIN = {
	upArrow: false,
	downArrow: false,
	leftArrow: false,
	rightArrow: false,
	pageDown: false,
	pageUp: false,
	home: false,
	end: false,
	return: false,
	escape: false,
	ctrl: false,
	shift: false,
	tab: false,
	backspace: false,
	delete: false,
	meta: false,
	super: false,
	hyper: false,
	capsLock: false,
	numLock: false
};
/**
* The keys in one Ink input. Ink hands text read in one go to `useInput` as one string with no key flag (`"yy"`, or
* `"y\r"` with no `return`), so text of more than one code point is split into a key per code point; a named key,
* or a Ctrl or Meta combination, is the one key it is.
*/
const keysOf = (input, key) => {
	const single = UiKey.fromInk(input, key);
	if (single?._tag === "Named" || key.ctrl || key.meta) return single === void 0 ? [] : [single];
	const characters = graphemes(input);
	if (characters.length <= 1) return single === void 0 ? [] : [single];
	return characters.flatMap((character) => {
		const pressed = keyOfCharacter(character);
		return pressed === void 0 ? [] : [pressed];
	});
};
/**
* Read the keys of `table` and dispatch the action each one matches; keys the table does not bind are ignored.
*
* @remarks
* One Ink `useInput` per call, and nothing else reads input.
*
* Text read in one go (`"yy"`, `"y\r"`) reaches Ink's `useInput` as one string; it is split here into a key per
* grapheme (a decomposed letter or a ZWJ emoji is one key), a line break (CR, LF or CR LF) as one enter, a tab as tab, a
* space as space, so `{ char: "y" }` matches each `y`. A `{ char }` binding matches in NFC, whichever form was typed.
* A bracketed paste never reaches it: the screen takes pastes on Ink's paste channel, so pasted text cannot press a
* widget's keys (a pasted `q` does not cancel); `TextInput` reads pastes as text.
*
* Several keys from one stdin read (a fast typist, a held arrow, a terminal that batches) are each dispatched
* before React re-renders, so `dispatch` must never step from state captured in the render that created it: the
* second key would see the first key's starting point and repeat its move. Step with a functional update
* (`setState((current) => step(current, action))`), a `useReducer` dispatch, or a ref the handler itself advances.
*
* Inside a screen mounted by `CliUi.run`, a `dispatch` that throws ends the screen as a defect carrying the error, as a
* component that throws in render does; it never escapes as an uncaught exception.
*
* @param table - the keys to read
* @param dispatch - receives each matched action
* @param options - whether the keys are read
*
* @public
*/
const useKeys = (table, dispatch, options = {}) => {
	const guard = useScreenGuard();
	inkModules().ink.useInput(guard((input, key) => {
		for (const pressed of keysOf(input, key)) {
			const action = table.match(pressed);
			if (isSome(action)) dispatch(action.value);
		}
	}), { isActive: options.isActive ?? true });
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/internal/lineText.js
/**
* Consumer text made safe for one row of a widget: sanitised as `Fmt.sanitize` does (no escape sequence, no other
* control character, no bidi control and no invisible character), with each line break (CR, LF or CR LF) folded to
* a space.
*
* @remarks
* Every string a kit widget draws from data goes through it before it is measured or cut. Ink keeps SGR and OSC
* sequences it is handed, so unsanitised text would paint colour at colour `none` and could plant a hyperlink whose
* target differs from its label; and a widget's row budget counts one row per line, so a second line would push the
* frame past the terminal, where Ink wipes the screen and its scrollback.
*
* A widget row is never exempt: there is no treatment to choose here, and no widget prop that keeps or reveals an
* invisible or reordering character. A row is cut to its width cell by cell and drawn beside the kit's own glyphs,
* so an override or an isolate kept in a label would act on the pointer, the hint and the cells after the cut. A
* right-to-left label needs none: its letters, its joiners and one direction mark per run are drawn as given. Text
* a program vouches for goes in a document, with `Doc.invisible("keep", …)`.
*
* @internal
*/
const lineText = (text) => sanitize(text).replace(/\r\n|\r|\n/g, " ");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/KeyHelp.js
/** The fewest cells worth giving the widget's own keys when the line is cut; below it they are left out. */
const MIN_OWN = 4;
/**
* A one-line footer naming every visible binding of the given tables, then the root keys:
* `↑/↓ move · space toggle · enter continue · esc cancel`.
*
* @remarks
* Drawn from the same tables that dispatch the keys, so the help cannot name a key the screen ignores. Neighbouring
* rows with the same help share one entry (`↑/↓ move`). It stays one line, cut to the terminal width with the glyph
* set's ellipsis; when it must be cut, the widget's own keys give way and the root hint (`esc cancel`) stays whole at
* the end. Painted with the `muted` token; labels follow the screen's glyph set.
*
* @param props - the tables, and whether to append the root keys
*
* @public
*/
const KeyHelp = (props) => {
	const glyphs = useGlyphs();
	const { columns } = useTerminalSize();
	const separator = glyphs.kind === "unicode" ? " · " : " | ";
	const rowsOf = (tables) => {
		const rows = [];
		for (const drawn of tables.flatMap((table) => table.help(glyphs))) {
			const row = {
				label: lineText(drawn.label),
				help: lineText(drawn.help)
			};
			const previous = rows.at(-1);
			if (previous !== void 0 && previous.help === row.help) previous.label = `${previous.label}/${row.label}`;
			else rows.push({ ...row });
		}
		return rows;
	};
	const ownRows = rowsOf(props.tables);
	const rootRows = props.root === false ? [] : rowsOf([KeyTable.root]);
	const lastOwn = ownRows.at(-1);
	const firstRoot = rootRows[0];
	if (lastOwn !== void 0 && firstRoot !== void 0 && lastOwn.help === firstRoot.help) {
		rootRows[0] = {
			label: `${lastOwn.label}/${firstRoot.label}`,
			help: firstRoot.help
		};
		ownRows.pop();
	}
	const own = ownRows.map((row) => `${row.label} ${row.help}`).join(separator);
	const root = rootRows.map((row) => `${row.label} ${row.help}`).join(separator);
	const whole = [own, root].filter((part) => part !== "").join(separator);
	const ellipsis = { ellipsis: glyphs.ellipsis };
	const room = columns - Fmt.width(separator) - Fmt.width(root);
	const line = Fmt.width(whole) <= columns || root === "" || own === "" ? Fmt.truncate(whole, columns, ellipsis) : room >= MIN_OWN ? `${Fmt.truncate(own, room, ellipsis)}${separator}${root}` : Fmt.truncate(root, columns, ellipsis);
	return inkModules().react.createElement(Styled, { token: "muted" }, line);
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/Viewport.js
/**
* Throws on a repeated item key. Checked before React sees the rows: React reports a duplicate key on
* `console.error`, which under a screen's unpatched console lands on the real stderr, over the frame.
*/
const assertUniqueItemKeys = (rows) => {
	const seen = /* @__PURE__ */ new Set();
	for (const row of rows) {
		if (row._tag !== "Item") continue;
		if (seen.has(row.key)) throw new Error(`@effected/cli-kit/ui: Viewport item keys must be unique; "${row.key}" repeats`);
		seen.add(row.key);
	}
};
const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
/** The offset that keeps `cursor` in view, moving as little as possible, never past the last full window. */
const follow = (cursor, offset, height, count) => {
	if (count === 0) return 0;
	let next = offset;
	if (cursor < next) next = cursor;
	if (cursor >= next + height) next = cursor - height + 1;
	return clamp(next, 0, Math.max(0, count - height));
};
const init = (count, height, cursor = 0) => {
	const items = Math.max(0, Math.floor(count));
	const window = Math.max(1, Math.floor(height));
	const selected = items === 0 ? 0 : clamp(Math.floor(cursor), 0, items - 1);
	return {
		cursor: selected,
		offset: follow(selected, 0, window, items),
		height: window,
		count: items
	};
};
const step = (state, move) => {
	if (state.count === 0) return state;
	const last = state.count - 1;
	const target = move === "up" ? state.cursor - 1 : move === "down" ? state.cursor + 1 : move === "home" ? 0 : move === "end" ? last : move === "pageup" ? state.cursor - state.height : state.cursor + state.height;
	const cursor = clamp(target, 0, last);
	return {
		...state,
		cursor,
		offset: follow(cursor, state.offset, state.height, state.count)
	};
};
const resize = (state, height) => {
	const window = Math.max(1, Math.floor(height));
	return {
		...state,
		height: window,
		offset: follow(state.cursor, state.offset, window, state.count)
	};
};
/** The lines a window of `height` gets on a terminal of `rows` usable rows, `reserved` of them taken: 1 at least. */
const windowLines = (height, rows, reserved = 0) => Math.max(1, Math.min(height, rows - reserved));
/** The depth of the header at `index`; 0 when it has none. */
const depthAt = (rows, index) => {
	const row = rows[index];
	return row?._tag === "Header" ? Math.max(0, row.depth ?? 0) : 0;
};
/**
* The headers enclosing the row at `first`, outermost first: the nearest header above it, then each header further
* up of a smaller depth than the last one taken. At most `limit` are kept, the nearest ones.
*/
const enclosing = (rows, first, limit) => {
	const chain = [];
	let depth = Number.POSITIVE_INFINITY;
	for (let index = first - 1; index >= 0 && chain.length < limit && depth > 0; index--) {
		if (rows[index]?._tag !== "Header") continue;
		const own = depthAt(rows, index);
		if (own >= depth) continue;
		chain.push(index);
		depth = own;
	}
	return chain.reverse();
};
/**
* The rows to draw, as indexes into `rows`, for a window of `budget` lines starting at item `start`: the headers
* enclosing the first item first (re-emitted when they have scrolled off), then rows in order until the budget is
* spent. A window at the first item starts at the first row instead, so headers above it that enclose nothing (a
* section with no items) are drawn too, as long as that leaves a line for the item.
*/
const linesFrom = (rows, items, start, budget) => {
	const first = items[start] ?? 0;
	const lines = start === 0 && first < budget ? Array.from({ length: first }, (_, index) => index) : [...enclosing(rows, first, budget - 1)];
	for (let index = first; index < rows.length && lines.length < budget; index++) lines.push(index);
	return lines;
};
/**
* The visible slice, starting where the window last started (`previous`, or the state's offset on first draw) and
* moving only as far as the selected item needs: back to it when it is above the window, forward until it is drawn
* when it is below. So moving inside the window moves only the highlight, even when headers take lines the
* item-counting reducer does not. The cursor is clamped into the items here, for both the slice and the highlight.
*/
const slice = (rows, state, budget, previous) => {
	const items = rows.flatMap((row, index) => row._tag === "Item" ? [index] : []);
	if (items.length === 0) return {
		lines: rows.slice(0, budget).map((_, index) => index),
		start: 0,
		selected: -1
	};
	const cursor = clamp(state.cursor, 0, items.length - 1);
	const selected = items[cursor] ?? 0;
	const target = cursor === items.length - 1 ? rows.length - 1 : selected;
	let start = clamp(previous ?? state.offset, 0, cursor);
	let lines = linesFrom(rows, items, start, budget);
	while (!lines.includes(target) && start < cursor) {
		start++;
		lines = linesFrom(rows, items, start, budget);
	}
	while (lines.length < budget && start > 0) {
		const earlier = linesFrom(rows, items, start - 1, budget);
		if (!earlier.includes(target) || !earlier.includes(selected)) break;
		start--;
		lines = earlier;
	}
	return {
		lines,
		start,
		selected
	};
};
/**
* A scrolling list: a pure reducer over a window of items, its key table, and a view that draws the window.
*
* @remarks
* The view never draws more lines than fit: its height is `min(state.height, terminal rows - 1 - reserved)`, and
* every row is clipped to one line of `columns - 1` cells, so a frame never fills the terminal and Ink never clears
* the screen and scrollback to redraw it. A section header stays visible: when the header of the first visible item
* has scrolled off, it is drawn again atop the slice, under the headers that enclose it (see `ViewportRow`).
*
* A header is a row of the list, so it scrolls with it. One with no items under it is drawn while the window is at
* the first item (when it leads the list) or once the last item is selected (when it ends it), and is gone
* otherwise; a line that must stay on screen belongs outside the viewport, in the lines `reserved` counts.
*
* @public
*/
var Viewport = class {
	constructor() {}
	/**
	* A viewport over `count` items, `height` of them in view, with `cursor` selected (clamped; 0 by default).
	*
	* @param count - how many items
	* @param height - how many fit (at least 1)
	* @param cursor - the item to select
	*/
	static init = init;
	/**
	* Move the cursor, clamped at both ends with no wrap, keeping it in view. A page is the state's `height`, which
	* the terminal may not have room for: a screen that pages by what is drawn sets it with {@link Viewport.resize}
	* to {@link Viewport.window} before it steps, as `Select` and `MultiSelect` do.
	*
	* @param state - where the viewport is
	* @param move - the move
	*/
	static step = step;
	/**
	* Change the window height, keeping the cursor where it is and in view.
	*
	* @param state - where the viewport is
	* @param height - the new height (at least 1)
	*/
	static resize = resize;
	/**
	* How many lines {@link Viewport.View} draws: `height`, or the rows the terminal has left when that is fewer, and
	* 1 at least. The view computes its own height with it, so the two cannot disagree.
	*
	* @param height - the window height asked for, a state's `height`
	* @param rows - the usable terminal rows, `useTerminalSize().rows`
	* @param reserved - the lines the rest of the screen uses, the view's `reserved`; 0 by default
	*/
	static window = windowLines;
	/** The keys: ↑/↓ move, pgup/pgdn page, home top, end bottom. */
	static keys = KeyTable.make([
		{
			keys: ["up"],
			action: "up",
			help: "move"
		},
		{
			keys: ["down"],
			action: "down",
			help: "move"
		},
		{
			keys: ["pageup"],
			action: "pageup",
			help: "page"
		},
		{
			keys: ["pagedown"],
			action: "pagedown",
			help: "page"
		},
		{
			keys: ["home"],
			action: "home",
			help: "top"
		},
		{
			keys: ["end"],
			action: "end",
			help: "bottom"
		}
	]);
	/**
	* Draw the window: the visible rows, each clipped to one line. A repeated item key is a defect: the view throws, so
	* the screen dies with the reason.
	*
	* @param props - the rows, the state, how to draw a row, and the lines reserved for the rest of the screen
	*/
	static View = (props) => {
		assertUniqueItemKeys(props.rows);
		const { ink, react } = inkModules();
		const size = useTerminalSize();
		const budget = windowLines(props.state.height, size.rows, props.reserved);
		const started = react.useRef(void 0);
		const { lines, start, selected } = slice(props.rows, props.state, budget, started.current);
		started.current = start;
		return react.createElement(ink.Box, {
			flexDirection: "column",
			width: size.columns
		}, ...lines.map((index) => {
			const row = props.rows[index];
			return react.createElement(ink.Box, {
				key: row._tag === "Item" ? `item:${row.key}` : `header:${index}`,
				height: 1,
				width: size.columns,
				overflow: "hidden"
			}, props.renderRow(row, index === selected));
		}));
	};
};

export { EditDistance, Fmt, KeyHelp, KeyTable, Styled, UiKey, Viewport, displayWidth, fromReact, graphemes, inkModules, isEscapeOnly, lineText, loadInk, sanitize, sanitizeRevealed, screenContext, useGlyphs, useKeys, useScreenCancel, useScreenGuard, useTerminalSize, useTheme, withInkColour };