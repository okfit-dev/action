import { __exportAll } from "./rolldown-runtime-1b6cd553.js";
import { Error as Error$1, NodeInspectSymbol, Prototype, Reference, Service, String as String$2, TaggedError, _await, all, as, cached, catchDone, catchIf, catchReason, catchTag, catch_, contains, die, done$1, doneUnsafe, dual, effect, empty$1 as empty$2, empty$2 as empty$1, ensuring, exists as exists$2, fail, failCause, filter$1 as filter, findFirst$1 as findFirst, findFirstIndex, findLast, flatMap as flatMap$1, flatMap$4 as flatMap$2, fnUntraced, forEach as forEach$1, forever, forkChild, format$1, fresh, fromNullishOr, fromUndefinedOr, gen, getOrElse$1 as getOrElse, getOrUndefined$2 as getOrUndefined, hasProperty, identity as identity$1, isEffect, isNone, isNotUndefined, isReadonlyArrayNonEmpty, isSome, logWarning, makeUnsafe$1 as makeUnsafe, map as map$1, map$3 as map$2, map$5 as map$3, mapError, mapInput, match as match$3, match$1 as match$2, match$3 as match$1, none as none$1, of, onError, orDie, orElseSucceed, pipe, pipeArguments, provideService, raceFirst, reduce, scoped, serviceOption, some, sort, succeed as succeed$1, succeed$1 as succeed$2, suspend, sync, taggedEnum, try_, zipWith } from "./Effect-4c02638a.js";
import { ArraySchema, Class, Error as Error$2, Literals, OptionFromNullOr, String as String$3, Struct, make$1 as make$9, tag, toWellFormed, withConstructorDefault, withDecodingDefaultTypeKey } from "./Schema-bf825bef.js";
import { ConfigProvider, String as String$4, error, fromInputUnsafe, fromPull, fromTransform as fromTransform$1, join as join$1, log, option, take, toTransform, unwrap as unwrap$2, unwrap$1 } from "./Console-af40d07d.js";
import { Fmt, KeyHelp, KeyTable, Styled, TerminalText, Viewport, displayWidth, graphemes, inkModules, lineText, sanitize, sanitizeRevealed, useGlyphs, useKeys, useScreenCancel, useTerminalSize } from "./Viewport-f02694fd.js";
import { oneLine as oneLine$1 } from "./text-a6876936.js";
import { moreLine, pinnedFit } from "./pinnedLines-48038676.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Number.js
/**
* Exposes the global number constructor.
*
* **When to use**
*
* Use to access native JavaScript numeric coercion from the Effect module
* namespace.
*
* **Gotchas**
*
* This follows native `Number` coercion rules, including empty strings
* becoming `0` and invalid numeric strings becoming `NaN`.
*
* @see {@link parse} for parsing strings into an `Option`
*
* **Example** (Coercing values to numbers)
*
* ```ts import.meta.vitest
* import { Number as N } from "effect"
*
* N.Number("42") // => 42
* N.Number("3.14") // => 3.14
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Number$2 = globalThis.Number;
/**
* Returns the number rounded with the given precision.
*
* **When to use**
*
* Use to round a number to a fixed number of decimal places.
*
* **Example** (Rounding with precision)
*
* ```ts import.meta.vitest
* import { Number } from "effect"
*
* Number.round(1.1234, 2) // => 1.12
* Number.round(1.567, 2) // => 1.57
* ```
*
* @stability stable
* @category math
* @since 3.8.0
*/
const round = /*#__PURE__*/ dual(2, (self, precision) => {
	if (precision > 0 && Number$2.isInteger(precision) && Number$2.isInteger(self)) return self;
	const factor = Math.pow(10, precision);
	return Math.round(self * factor) / factor;
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/pathFilter.js
/** @internal */
const TypeId$8 = "~effect/PathFilter";
/** @internal */
const isFilter = (u) => hasProperty(u, TypeId$8);
/**
* Splits a `/`-separated scope into segments; an empty, `.` or `..` segment
* is a defect.
*
* @internal
*/
const splitScope = (scope) => {
	if (scope === "") return [];
	const segments = scope.split("/");
	for (const segment of segments) if (segment === "" || segment === "." || segment === "..") throw new Error(`PathFilter scope must not contain empty, "." or ".." segments: ${scope}`);
	return segments;
};
const incrementals = /*#__PURE__*/ new WeakMap();
/**
* Registers how to evaluate `matcher` incrementally. The incremental form
* must agree with `match` and `matchesBelow`.
*
* @internal
*/
const register = (matcher, incremental) => {
	incrementals.set(matcher, incremental);
	return matcher;
};
/**
* Evaluates a matcher against scope-relative path strings.
*
* @internal
*/
const fromMatcher = (matcher, directory = true) => ({
	initial: "",
	step: (path, name) => path === "" ? name : `${path}/${name}`,
	accepts: (path, isDirectory) => matcher.match(path, isDirectory),
	matchesBelow: (path) => matcher.matchesBelow === void 0 || matcher.matchesBelow(path),
	directory
});
var Pending = class {
	depth;
	constructor(depth) {
		this.depth = depth;
	}
};
const outside = /*#__PURE__*/ new Pending(-1);
const linkBaseline = -2;
const compileRule = (rule) => {
	const pending = [];
	for (let depth = 0; depth <= rule.scope.length; depth++) pending.push(new Pending(depth));
	return {
		include: rule._tag === "Include",
		inherit: rule.subtree === "inherit",
		barrier: rule.subtree === "barrier",
		directoryOnly: rule.directoryOnly,
		scope: rule.scope,
		incremental: incrementals.get(rule.matcher) ?? fromMatcher(rule.matcher),
		pending
	};
};
const advance = (rule, state, name, explicit) => {
	const step = explicit ? rule.incremental.stepExplicit : rule.incremental.step;
	if (!(state instanceof Pending)) return step === void 0 ? outside : step(state, name);
	if (state === outside) return outside;
	if (state.depth < rule.scope.length) return rule.scope[state.depth] === name ? rule.pending[state.depth + 1] : outside;
	return step === void 0 ? outside : step(rule.incremental.initial, name);
};
const accepted$1 = (rule, state, directory) => !(state instanceof Pending) && (directory || !rule.directoryOnly) && rule.incremental.accepts(state, directory);
const reachable = (rule, state) => {
	if (!(state instanceof Pending)) return rule.incremental.matchesBelow(state);
	if (state === outside) return false;
	return state.depth < rule.scope.length || rule.incremental.matchesBelow(rule.incremental.initial);
};
const literals = (rule, state) => {
	if (state instanceof Pending && state.depth < rule.scope.length) return [rule.scope[state.depth]];
	return rule.incremental.literals?.(state instanceof Pending ? rule.incremental.initial : state);
};
const isUnlisted = (name) => name === "." || name === "..";
const prunedBelow = {
	prune: true,
	reached: false,
	candidates: []
};
const make$8 = (rules, defaultExcluded) => {
	const compiled = rules.map(compileRule);
	const excluded = (decision) => decision >= 0 ? !compiled[decision].include : decision === linkBaseline || defaultExcluded;
	const below = (states, inherited) => {
		if (!excluded(inherited)) return {
			prune: false,
			reached: inherited >= 0,
			candidates: void 0
		};
		let reached = false;
		let candidates = [];
		for (let i = Math.max(inherited + 1, 0); i < compiled.length; i++) {
			const rule = compiled[i];
			if (!rule.include || !reachable(rule, states[i])) continue;
			reached = true;
			const names = candidates && literals(rule, states[i]);
			candidates = names && candidates.concat(names.filter((name) => !isUnlisted(name)));
		}
		return {
			prune: !reached,
			reached,
			candidates: reached ? candidates : []
		};
	};
	const step = (state, name, directory, link) => {
		if (state.barrier !== -1) return {
			state,
			decision: state.barrier,
			excluded: true,
			...prunedBelow
		};
		const next = new Array(compiled.length);
		let decision = state.inherited;
		let inherited = state.inherited;
		for (let i = 0; i < compiled.length; i++) {
			const rule = compiled[i];
			const value = advance(rule, state.rules[i], name, false);
			next[i] = value;
			if (accepted$1(rule, value, directory)) {
				if (rule.inherit && i > inherited && rule.include === excluded(decision)) inherited = i;
				if (i > decision) decision = i;
			}
		}
		const rule = compiled[decision];
		const isExcluded = excluded(decision);
		if (isExcluded && rule?.barrier) return {
			state: {
				rules: next,
				inherited,
				barrier: decision
			},
			decision,
			excluded: true,
			...prunedBelow
		};
		let children = next;
		if (link) {
			children = compiled.map((rule, i) => rule.include ? advance(rule, state.rules[i], name, true) : next[i]);
			if (inherited >= 0 && compiled[inherited].include && !(inherited !== state.inherited && accepted$1(compiled[inherited], children[inherited], directory))) inherited = linkBaseline;
		}
		return {
			state: {
				rules: children,
				inherited,
				barrier: -1
			},
			decision,
			excluded: isExcluded,
			...below(children, inherited)
		};
	};
	const initial = {
		rules: compiled.map((rule) => rule.pending[0]),
		inherited: -1,
		barrier: -1
	};
	return {
		initial,
		root: below(initial.rules, -1),
		needsDirectory: compiled.some((rule) => rule.directoryOnly || rule.incremental.directory),
		step,
		excluded
	};
};
const evaluators = /*#__PURE__*/ new WeakMap();
/**
* The evaluator for a rule filter, built once per filter. Restrictions are
* evaluated as separate filters.
*
* @internal
*/
const evaluator = (filter) => {
	let evaluator = evaluators.get(filter);
	if (evaluator === void 0) {
		evaluator = make$8(filter.rules, filter.default === "exclude");
		evaluators.set(filter, evaluator);
	}
	return evaluator;
};
/**
* The rule filters a path must pass: the filter itself, then its
* restrictions.
*
* @internal
*/
const leaves = (filter) => [filter, ...filter.restrictions];
/**
* Evaluates root-relative segments, treating every ancestor as a directory,
* and returns the deciding rule's index, or a negative number for none.
*
* @internal
*/
const evaluate = (evaluator, segments, directory) => {
	let state = evaluator.initial;
	let decision = -1;
	for (let i = 0; i < segments.length; i++) {
		const visit = evaluator.step(state, segments[i], i < segments.length - 1 || directory, false);
		decision = visit.decision;
		if (visit.state.barrier !== -1) return decision;
		state = visit.state;
	}
	return decision;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/glob.js
const maxExpansions = 1e4;
const maxExpandedLength = 2 ** 22;
const maxBraceDepth = 64;
/** @internal */
const compile = (patterns, dot) => {
	const nodes = [];
	const starts = /* @__PURE__ */ new Set();
	for (const pattern of patterns) for (const expanded of expandBraces(pattern)) {
		const start = nodes.length;
		if (compilePattern(expanded, nodes)) starts.add(start);
	}
	return fromNodes(nodes, starts, dot);
};
/**
* Builds an automaton from nodes laid out as `compile` does, starting at
* `starts`.
*
* @internal
*/
const fromNodes = (nodes, starts, dot) => {
	const initial = closure(nodes, starts);
	return {
		nodes,
		initial,
		dot,
		masks: nodes.length <= 32 ? compileMasks(nodes, initial) : void 0
	};
};
const compileMasks = (nodes, initial) => {
	let start = 0;
	for (const state of initial) start |= 1 << state;
	let globstar = 0;
	let end = 0;
	let endFile = 0;
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const bit = 1 << i;
		if (node._tag === "Globstar") globstar |= bit;
		else if (node._tag === "End") {
			end |= bit;
			if (!node.directoryOnly) endFile |= bit;
		}
	}
	return {
		initial: start,
		globstar,
		end,
		endFile
	};
};
const isUnc = (path) => path.startsWith("//") && path[2] !== void 0 && path[2] !== "/";
const compilePattern = (pattern, nodes) => {
	if (pattern === "" || isUnc(pattern)) return false;
	const raw = splitSegments(pattern);
	const globstar = raw.indexOf("**");
	if (globstar !== -1 && raw.some((segment, i) => i > globstar && (segment === "." || segment === ".."))) return false;
	const { directory, segments } = normalize(raw);
	if (segments.length === 0) return false;
	for (const segment of segments) if (segment !== "**") nodes.push(compileSegment(Array.from(segment)));
	else if (nodes[nodes.length - 1] !== globstarNode) nodes.push(globstarNode);
	nodes.push({
		_tag: "End",
		directoryOnly: directory
	});
	return true;
};
const globstarNode = { _tag: "Globstar" };
const splitSegments = (pattern) => {
	const segments = [];
	let start = 0;
	for (let i = 0; i < pattern.length; i++) if (pattern[i] === "\\") i++;
	else if (pattern[i] === "/") {
		segments.push(pattern.slice(start, i));
		start = i + 1;
	}
	segments.push(pattern.slice(start));
	return segments;
};
const drive = /^[A-Za-z]:/;
const isDrive = (segment) => segment.length === 2 && drive.test(segment);
const isRoot = (name) => name === "" || name.length === 3 && name[2] === "/" && drive.test(name);
const isAbsolute = (path) => path.startsWith("/") || path[2] === "/" && drive.test(path);
const normalize = (raw) => {
	const segments = [];
	let i = 0;
	if (raw.length > 1 && (raw[0] === "" || isDrive(raw[0]))) {
		segments.push(raw[0] === "" ? "" : `${raw[0]}/`);
		i = 1;
	}
	let directory = false;
	for (; i < raw.length; i++) {
		const segment = raw[i];
		if (segment === "" || segment === ".") directory = i === raw.length - 1 && segments.length > 0;
		else {
			segments.push(segment);
			directory = false;
		}
	}
	if (segments.length === 0 && raw.includes(".")) segments.push(".");
	return {
		segments,
		directory
	};
};
const compileSegment = (chars) => {
	const tokens = [];
	let literal = "";
	let magic = false;
	let classes = true;
	for (let i = 0; i < chars.length; i++) {
		const char = chars[i];
		if (char === "\\" && i + 1 < chars.length) {
			literal += chars[++i];
			tokens.push({
				_tag: "Char",
				code: chars[i].codePointAt(0)
			});
		} else if (char === "*") {
			magic = true;
			if (tokens[tokens.length - 1]?._tag !== "Star") tokens.push({ _tag: "Star" });
		} else if (char === "?") {
			magic = true;
			tokens.push({ _tag: "Any" });
		} else if (char === "[" && classes) {
			const parsed = parseClass(chars, i);
			if (parsed === void 0) {
				classes = false;
				literal += char;
				tokens.push({
					_tag: "Char",
					code: char.codePointAt(0)
				});
			} else {
				magic = true;
				tokens.push(parsed.token);
				i = parsed.end;
			}
		} else {
			literal += char;
			tokens.push({
				_tag: "Char",
				code: char.codePointAt(0)
			});
		}
	}
	return magic ? makeWildcard(tokens) : {
		_tag: "Literal",
		value: literal
	};
};
/** @internal */
const makeWildcard = (tokens) => {
	const first = tokens[0];
	return {
		_tag: "Wildcard",
		tokens,
		leadingDot: first?._tag === "Char" && first.code === 46,
		affixes: compileAffixes(tokens)
	};
};
const compileAffixes = (tokens) => {
	let prefix = "";
	let suffix;
	for (const token of tokens) if (token._tag === "Star" && suffix === void 0) suffix = "";
	else if (token._tag === "Char" && (token.code < 55296 || token.code > 57343)) {
		const char = String.fromCodePoint(token.code);
		if (suffix === void 0) prefix += char;
		else suffix += char;
	} else return;
	return suffix === void 0 ? void 0 : {
		prefix,
		suffix
	};
};
/** @internal */
const range = (from, to) => [from.codePointAt(0), to.codePointAt(0)];
const posixClasses = {
	alnum: [
		.../*#__PURE__*/ range("0", "9"),
		.../*#__PURE__*/ range("A", "Z"),
		.../*#__PURE__*/ range("a", "z")
	],
	alpha: [.../*#__PURE__*/ range("A", "Z"), .../*#__PURE__*/ range("a", "z")],
	blank: [
		9,
		9,
		32,
		32
	],
	cntrl: [
		0,
		31,
		127,
		127
	],
	digit: /*#__PURE__*/ range("0", "9"),
	graph: [33, 126],
	lower: /*#__PURE__*/ range("a", "z"),
	print: [32, 126],
	punct: [
		33,
		47,
		58,
		64,
		91,
		96,
		123,
		126
	],
	space: [
		9,
		13,
		32,
		32
	],
	upper: /*#__PURE__*/ range("A", "Z"),
	word: [
		.../*#__PURE__*/ range("0", "9"),
		.../*#__PURE__*/ range("A", "Z"),
		95,
		95,
		.../*#__PURE__*/ range("a", "z")
	],
	xdigit: [
		.../*#__PURE__*/ range("0", "9"),
		.../*#__PURE__*/ range("A", "F"),
		.../*#__PURE__*/ range("a", "f")
	]
};
const parsePosixClass = (chars, open) => {
	for (let i = open + 2; i < chars.length && i <= open + 8; i++) if (chars[i] === ":" && chars[i + 1] === "]") {
		const ranges = posixClasses[chars.slice(open + 2, i).join("")];
		return ranges === void 0 ? void 0 : {
			ranges,
			end: i + 1
		};
	}
};
const parseClass = (chars, open) => {
	let i = open + 1;
	const negated = chars[i] === "!" || chars[i] === "^";
	if (negated) i++;
	const ranges = [];
	for (let first = true; i < chars.length; i++, first = false) {
		let char = chars[i];
		if (char === "/") return;
		if (char === "]" && !first) return {
			token: {
				_tag: "Class",
				ranges,
				negated
			},
			end: i
		};
		if (char === "[" && chars[i + 1] === ":") {
			const posix = parsePosixClass(chars, i);
			if (posix !== void 0) {
				ranges.push(...posix.ranges);
				i = posix.end;
				continue;
			}
		}
		if (char === "\\" && i + 1 < chars.length) char = chars[++i];
		if (chars[i + 1] === "-" && i + 2 < chars.length && chars[i + 2] !== "]") {
			let next = i + 2;
			if (chars[next] === "/") return;
			if (chars[next] === "\\" && next + 1 < chars.length) next++;
			ranges.push(...range(char, chars[next]));
			i = next;
			continue;
		}
		ranges.push(...range(char, char));
	}
};
const expandBraces = (pattern) => {
	const chars = Array.from(pattern);
	const groups = matchBraceGroups(chars);
	if (groups.size === 0) return [pattern];
	const sequence = parseBraceSequence(chars, 0, chars.length, groups, 0);
	if (sequence === void 0) return [pattern];
	const count = countExpansions(sequence);
	return count > maxExpansions || count * pattern.length > maxExpandedLength ? [pattern] : expandSequence(sequence);
};
const matchBraceGroups = (chars) => {
	const groups = /* @__PURE__ */ new Map();
	const stack = [];
	let classes = true;
	for (let i = 0; i < chars.length; i++) {
		const char = chars[i];
		if (char === "\\") i++;
		else if (char === "/") classes = true;
		else if (char === "[" && classes) {
			const parsed = parseClass(chars, i);
			if (parsed === void 0) classes = false;
			else i = parsed.end;
		} else if (char === "{") stack.push({
			open: i,
			commas: []
		});
		else if (char === ",") stack[stack.length - 1]?.commas.push(i);
		else if (char === "}") {
			const group = stack.pop();
			if (group === void 0) continue;
			const body = group.commas.length > 0 ? group.commas : parseRange(chars, group.open + 1, i);
			if (body !== void 0) groups.set(group.open, {
				close: i,
				body
			});
		}
	}
	return groups;
};
const numericRange = /^(0|[1-9]\d*)\.\.(0|[1-9]\d*)$/;
const parseRange = (chars, start, end) => {
	const match = end - start <= 34 ? numericRange.exec(chars.slice(start, end).join("")) : null;
	if (match === null) return;
	const from = Number(match[1]);
	const to = Number(match[2]);
	return Number.isSafeInteger(from) && Number.isSafeInteger(to) ? {
		from,
		to
	} : void 0;
};
const parseBraceSequence = (chars, start, end, groups, depth) => {
	const parts = [];
	let text = "";
	for (let i = start; i < end; i++) {
		const group = groups.get(i);
		if (group === void 0) {
			if (chars[i] === "\\" && i + 1 < end) text += chars[i++];
			text += chars[i];
			continue;
		}
		if (text !== "") {
			parts.push(text);
			text = "";
		}
		if (depth === maxBraceDepth) return;
		if ("from" in group.body) parts.push(group.body);
		else {
			const alternatives = [];
			let from = i + 1;
			for (const to of [...group.body, group.close]) {
				const alternative = parseBraceSequence(chars, from, to, groups, depth + 1);
				if (alternative === void 0) return;
				alternatives.push(alternative);
				from = to + 1;
			}
			parts.push(alternatives);
		}
		i = group.close;
	}
	if (text !== "") parts.push(text);
	return parts;
};
const countExpansions = (sequence) => {
	let count = 1;
	for (const part of sequence) if (typeof part !== "string") {
		let sum = 0;
		if ("from" in part) sum = Math.abs(part.to - part.from) + 1;
		else for (const alternative of part) sum += countExpansions(alternative);
		count *= sum;
		if (count > maxExpansions) return 1e400;
	}
	return count;
};
const expandSequence = (sequence) => {
	let out = [""];
	for (const part of sequence) if (typeof part === "string") out = out.map((prefix) => prefix + part);
	else {
		const alternatives = "from" in part ? expandRange(part) : part.flatMap(expandSequence);
		out = out.flatMap((prefix) => alternatives.map((alternative) => prefix + alternative));
	}
	return out;
};
const expandRange = ({ from, to }) => {
	const step = from <= to ? 1 : -1;
	const out = [];
	for (let n = from; n !== to + step; n += step) out.push(String(n));
	return out;
};
/** @internal */
const matchToken = (token, code) => {
	switch (token._tag) {
		case "Char": return token.code === code;
		case "Any": return true;
		case "Star": return false;
		case "Class": {
			let found = false;
			for (let i = 0; i < token.ranges.length && !found; i += 2) found = code >= token.ranges[i] && code <= token.ranges[i + 1];
			return found !== token.negated;
		}
	}
};
const width = (code) => code > 65535 ? 2 : 1;
const matchWildcard = (node, name, dot) => {
	if (name === "." || name === ".." || name.startsWith(".") && !dot && !node.leadingDot) return false;
	if (node.affixes !== void 0) {
		const { prefix, suffix } = node.affixes;
		return name.length >= prefix.length + suffix.length && name.startsWith(prefix) && name.endsWith(suffix);
	}
	const { tokens } = node;
	let t = 0;
	let c = 0;
	let star = -1;
	let resume = 0;
	while (c < name.length) {
		if (tokens[t]?._tag === "Star") {
			star = t++;
			resume = c;
			continue;
		}
		const code = name.codePointAt(c);
		if (t < tokens.length && matchToken(tokens[t], code)) {
			t++;
			c += width(code);
		} else if (star !== -1) {
			t = star + 1;
			resume += width(name.codePointAt(resume));
			c = resume;
		} else return false;
	}
	while (tokens[t]?._tag === "Star") t++;
	return t === tokens.length;
};
const closure = (nodes, states) => {
	for (const state of states) if (nodes[state]._tag === "Globstar") states.add(state + 1);
	return states;
};
const step$1 = (compiled, states, name) => {
	const explicit = /* @__PURE__ */ new Set();
	const viaGlobstar = /* @__PURE__ */ new Set();
	const root = isRoot(name);
	for (const state of states) {
		const node = compiled.nodes[state];
		switch (node._tag) {
			case "Globstar":
				if (!root && name !== "." && name !== ".." && (compiled.dot || !name.startsWith("."))) viaGlobstar.add(state);
				break;
			case "Literal":
				if (node.value === name) explicit.add(state + 1);
				break;
			case "Wildcard": if (!root && matchWildcard(node, name, compiled.dot)) explicit.add(state + 1);
		}
	}
	return {
		explicit: closure(compiled.nodes, explicit),
		globstar: closure(compiled.nodes, viaGlobstar)
	};
};
const union = (step) => {
	if (step.globstar.size === 0) return step.explicit;
	const states = new Set(step.explicit);
	for (const state of step.globstar) states.add(state);
	return states;
};
const accepts = (compiled, states, isDirectory) => {
	for (const state of states) {
		const node = compiled.nodes[state];
		if (node._tag === "End" && (isDirectory || !node.directoryOnly)) return true;
	}
	return false;
};
const canDescend = (compiled, states) => {
	for (const state of states) if (compiled.nodes[state]._tag !== "End") return true;
	return false;
};
const stepMasks = (compiled, masks, states, name, root, explicit = false) => {
	let next = !explicit && !root && name !== "." && name !== ".." && (compiled.dot || !name.startsWith(".")) ? states & masks.globstar : 0;
	let segments = states & ~(masks.globstar | masks.end);
	while (segments !== 0) {
		const bit = segments & -segments;
		segments ^= bit;
		const node = compiled.nodes[31 - Math.clz32(bit)];
		if (node._tag === "Literal" ? node.value === name : node._tag === "Wildcard" && !root && matchWildcard(node, name, compiled.dot)) next |= bit << 1;
	}
	return next | (next & masks.globstar) << 1;
};
const literalNames = (compiled, states) => {
	const names = [];
	for (const state of states) {
		const node = compiled.nodes[state];
		if (node._tag === "Literal") names.push(node.value);
		else if (node._tag !== "End") return;
	}
	return names;
};
const bits = function* (mask) {
	while (mask !== 0) {
		const bit = mask & -mask;
		mask ^= bit;
		yield 31 - Math.clz32(bit);
	}
};
const incremental = (compiled) => {
	const { masks } = compiled;
	if (masks !== void 0) return {
		initial: masks.initial,
		step: (states, name) => stepMasks(compiled, masks, states, name, false),
		stepExplicit: (states, name) => stepMasks(compiled, masks, states, name, false, true),
		accepts: (states, directory) => (states & (directory ? masks.end : masks.endFile)) !== 0,
		matchesBelow: (states) => (states & ~masks.end) !== 0,
		literals: (states) => literalNames(compiled, bits(states)),
		directory: masks.end !== masks.endFile
	};
	return {
		initial: compiled.initial,
		step: (states, name) => union(step$1(compiled, states, name)),
		stepExplicit: (states, name) => step$1(compiled, states, name).explicit,
		accepts: (states, directory) => accepts(compiled, states, directory),
		matchesBelow: (states) => canDescend(compiled, states),
		literals: (states) => literalNames(compiled, states),
		directory: compiled.nodes.some((node) => node._tag === "End" && node.directoryOnly)
	};
};
/**
* A `PathMatcher` backed by an automaton, which a filter steps one segment
* at a time and whose `matchesBelow` answers from the live states.
*
* @internal
*/
const pathMatcher = (compiled) => {
	const machine = incremental(compiled);
	const run = (path) => {
		let state = machine.initial;
		let empty = true;
		for (const name of path.split("/")) if (name !== "" && name !== ".") {
			state = machine.step(state, name);
			empty = false;
		}
		return {
			state,
			empty
		};
	};
	return register({
		match: (path, directory) => {
			const { empty, state } = run(path);
			return !empty && machine.accepts(state, directory);
		},
		matchesBelow: (directory) => machine.matchesBelow(run(directory).state)
	}, machine);
};
/**
* Whether every brace expansion of `pattern` is relative, so that it names one
* path segment per entry below the root.
*
* @internal
*/
const isRelativePattern = (pattern) => namesSegments(pattern, false);
const namesSegments = (pattern, absolute) => expandBraces(pattern).every((expanded) => (absolute || !isAbsolute(expanded)) && splitSegments(expanded).every((segment) => {
	const decoded = segment.replace(/\\(.)/gsu, "$1");
	return decoded !== ".." && !decoded.includes("/");
}));
const join = (parent, name) => {
	if (parent === "") return name === "" ? "/" : name;
	return parent.endsWith("/") ? parent + name : `${parent}/${name}`;
};
const isMissing = (error) => error.reason._tag === "NotFound" || error.reason._tag === "BadResource";
const isIgnorable = (error) => isMissing(error) || error.reason._tag === "PermissionDenied";
const isNotLink = (error) => isIgnorable(error) || error.reason._tag === "Unknown";
const DIRECTORY_CONCURRENCY = 16;
const byName = /*#__PURE__*/ mapInput(String$2, (entry) => entry.name);
/** @internal */
const make$7 = (fs, filters) => (input, options) => {
	let filter;
	let absolute;
	try {
		absolute = compileAbsolute(input);
		filter = absolute === void 0 ? filters.fromInput(input) : filters.select([filters.include(absolute.matcher)]);
	} catch (error) {
		return die(error);
	}
	if (absolute === void 0) return walk(fs, filter, options?.root ?? "");
	const { includesRoot, root } = absolute;
	const paths = map$1(walk(fs, filter, root), map$2((path) => join(root, path)));
	if (!includesRoot) return paths;
	return zipWith(fs.stat(root).pipe(as(true), catchIf(isMissing, () => succeed$1(false))), paths, (exists, paths) => exists ? [root, ...paths] : paths);
};
const compileAbsolute = (input) => {
	if (typeof input !== "string" || !isAbsolute(input) || isUnc(input)) return;
	if (!namesSegments(input, true)) throw new Error(`FileSystem.glob patterns must not contain ".." segments or escaped "/": ${input}`);
	const root = input.startsWith("/") ? "/" : input.slice(0, 3);
	const compiled = compile([input], false);
	const states = union(step$1(compiled, compiled.initial, root === "/" ? "" : root));
	return {
		root,
		matcher: pathMatcher(fromNodes(compiled.nodes, new Set(states), false)),
		includesRoot: accepts(compiled, states, true)
	};
};
const candidatesOf = (belows) => {
	for (const below of belows) if (below.candidates !== void 0) return below.candidates;
};
const walk = /*#__PURE__*/ fnUntraced(function* (fs, filter, root) {
	const evaluators = leaves(filter).map(evaluator);
	const roots = evaluators.map((evaluator) => evaluator.root);
	if (roots.some((below) => below.prune)) return [];
	const needsDirectory = evaluators.some((evaluator) => evaluator.needsDirectory);
	const toFsPath = (relative) => relative === "" ? root === "" ? "." : root : join(root, relative);
	const probe = (parent, name) => {
		const path = toFsPath(join(parent, name));
		return fs.stat(path).pipe(map$1((info) => info.type), catchReason("PlatformError", "NotFound", () => fs.readLink(path).pipe(as("SymbolicLink"), catchIf(isNotLink, () => succeed$1(void 0)))), catchIf(isMissing, () => succeed$1(void 0)), flatMap$1((type) => type === "Directory" ? fs.readLink(path).pipe(as("SymbolicLink"), catchIf(isNotLink, () => succeed$1(type))) : succeed$1(type)), map$1((type) => type === void 0 ? void 0 : {
			name,
			type
		}));
	};
	const entries = (relative, candidates, named) => named && candidates !== void 0 ? map$1(forEach$1(new Set(candidates), (name) => probe(relative, name), { concurrency: 16 }), (found) => ({
		entries: sort(found.filter(isNotUndefined), byName),
		named: true
	})) : map$1(catchIf(fs.readDirectoryEntries(toFsPath(relative)), named ? isMissing : isIgnorable, () => succeed$1([])), (listing) => ({
		entries: sort(listing, byName),
		named: false
	}));
	const visit = ({ name, type }, parent, states) => {
		const relative = join(parent, name);
		const step = (own, link) => evaluators.map((evaluator, i) => evaluator.step(states[i], name, own, link));
		const child = (visits, isDirectory, link) => {
			const accepted = visits.every((visit) => !visit.excluded);
			const descend = isDirectory && visits.every((visit) => !visit.prune) && (!link || visits.some((visit) => visit.reached));
			if (!accepted && !descend) return;
			return {
				relative,
				accepted,
				states: visits.map((visit) => visit.state),
				descend,
				candidates: descend ? candidatesOf(visits) : void 0
			};
		};
		if (type === "Directory" || type === "File") return child(step(type === "Directory", false), type === "Directory", false);
		if (!needsDirectory) {
			const visits = step(false, false);
			if (visits.some((visit) => visit.prune)) return child(visits, false, false);
		}
		const path = toFsPath(relative);
		return fs.stat(path).pipe(map$1((info) => info.type === "Directory"), catchIf(isIgnorable, () => succeed$1(false)), flatMap$1((isDirectory) => {
			if (!isDirectory) return succeed$1(child(step(false, false), false, false));
			if (type === "SymbolicLink") return succeed$1(child(step(false, true), true, true));
			return fs.readLink(path).pipe(as(child(step(false, true), true, true)), catchIf(isNotLink, () => succeed$1(child(step(true, false), true, false))));
		}));
	};
	let slots = DIRECTORY_CONCURRENCY;
	let finishing = false;
	const failed = makeUnsafe();
	const fork = (walk) => walk.pipe(onError((cause) => sync(() => {
		if (!finishing) doneUnsafe(failed, failCause(cause));
	})), ensuring(sync(() => {
		slots++;
	})), forkChild);
	const directory = fnUntraced(function* (relative, states, candidates, named) {
		const listing = yield* entries(relative, candidates, named);
		const children = [];
		const pending = [];
		for (const entry of listing.entries) {
			const child = visit(entry, relative, states);
			if (isEffect(child)) {
				const index = children.push(void 0) - 1;
				pending.push(map$1(child, (child) => {
					children[index] = child;
				}));
			} else children.push(child);
		}
		if (pending.length > 0) yield* all(pending, {
			concurrency: 16,
			discard: true
		});
		const subtrees = [];
		for (const child of children) if (child?.descend) {
			const walk = directory(child.relative, child.states, child.candidates, listing.named);
			if (slots > 0) {
				slots--;
				subtrees.push(join$1(yield* fork(walk)));
			} else subtrees.push(succeed$1(yield* walk));
		}
		const out = [];
		let index = 0;
		for (const child of children) {
			if (child === void 0) continue;
			if (child.accepted) out.push(child.relative);
			if (child.descend) for (const path of yield* subtrees[index++]) out.push(path);
		}
		return out;
	});
	return yield* raceFirst(ensuring(directory("", evaluators.map((evaluator) => evaluator.initial), candidatesOf(roots), true), sync(() => {
		finishing = true;
	})), _await(failed));
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/PathFilter.js
/**
* Decides which `/`-separated, root-relative paths to keep with an ordered
* list of exclusion and inclusion rules, without accessing the file system.
* Pass a `PathFilter`, a pattern or a list of patterns and rules to
* `FileSystem.glob` to find the paths it keeps, or build one from ignore files
* with `IgnoreFile`.
*
* **Details**
*
* Every rule applies to the paths strictly below its `scope` directory and
* matches them relative to it. When several rules match a path, the last one
* wins, except that nothing inside a directory decided by a `barrier`
* exclusion can be included again. A rule's `subtree` says what matching a
* directory means for the paths inside it:
*
* - `barrier`: if the rule decides the directory, every path inside is
*   excluded by it, as with Git exclusions.
* - `inherit`: if the match changed the directory's result at that point in
*   rule order, it also counts for every path inside, and later rules can
*   still override it, as with Docker rules. A match that repeats the result
*   so far, such as the second `d` in `d`, `!d/keep`, `d`, does not.
* - `self`: the paths inside are left to their own rules, as with Git `!`
*   inclusions.
*
* A path no rule decides gets the filter's `default`. Filters built from
* rules or ignore files keep such paths; {@link select} builds a selection,
* which drops them. {@link restrict} combines a selection with ignore rules,
* so that a path must pass both.
*
* **Gotchas**
*
* {@link match} treats every ancestor of a path as a directory. `FileSystem.glob`
* uses each entry's own type instead, so there a link to a directory never
* matches a `directoryOnly` rule.
*
* @stability unstable
* @since 4.0.0
*/
var PathFilter_exports = /* @__PURE__ */ __exportAll({
	concat: () => concat,
	empty: () => empty,
	exclude: () => exclude,
	excludes: () => excludes,
	fromInput: () => fromInput,
	include: () => include,
	isPathFilter: () => isPathFilter,
	make: () => make$6,
	match: () => match,
	restrict: () => restrict,
	select: () => select
});
const TypeId$7 = TypeId$8;
const PathFilterProto = {
	[TypeId$7]: TypeId$7,
	toJSON() {
		return {
			_id: "PathFilter",
			rules: this.rules.map(({ _tag, directoryOnly, scope, subtree }) => ({
				_tag,
				directoryOnly,
				scope,
				subtree
			})),
			default: this.default,
			restrictions: this.restrictions.map((restriction) => restriction.toJSON())
		};
	},
	toString() {
		return `PathFilter(${format$1(this.toJSON())})`;
	},
	[NodeInspectSymbol]() {
		return this.toJSON();
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Checks whether a value is a {@link PathFilter}.
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isPathFilter = (u) => isFilter(u);
/**
* Creates a filter from rules, with later rules taking precedence.
*
* **Details**
*
* Paths no rule decides are kept.
*
* **Example** (Including a file inside an excluded directory)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const filter = PathFilter.make([
*   PathFilter.exclude("dist", { subtree: "inherit" }),
*   PathFilter.include("dist/index.d.ts")
* ])
*
* PathFilter.excludes(filter, "dist/index.js") // => true
* PathFilter.excludes(filter, "dist/index.d.ts") // => false
* ```
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$6 = (rules) => makeFilter(Array.from(rules), "include", []);
const makeFilter = (rules, defaultResult, restrictions) => {
	const self = Object.create(PathFilterProto);
	self.rules = rules;
	self.default = defaultResult;
	self.restrictions = restrictions;
	return self;
};
/**
* A filter without rules, which keeps every path.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const empty = /*#__PURE__*/ make$6([]);
/**
* Converts an {@link Input} into a `PathFilter`.
*
* **Details**
*
* Filters are returned unchanged, keeping their default. Strings become
* {@link include} rules, whose wildcards skip names that start with `.`, or
* {@link exclude} rules after a leading `!`, which match those names; write
* `\!` for a literal `!`. An input with at least one including string drops
* the paths no rule decides, as with {@link select}. Any other input keeps
* them, as with {@link make}.
*
* **Gotchas**
*
* An invalid pattern is a defect, as in {@link exclude}.
*
* **Example** (Converting patterns and rules)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const sources = PathFilter.fromInput(["src/**\/*.ts", "!**\/*.test.ts"])
* const ignored = PathFilter.fromInput([PathFilter.exclude("dist")])
*
* PathFilter.excludes(sources, "README.md") // => true
* PathFilter.excludes(ignored, "README.md") // => false
* PathFilter.fromInput(ignored) === ignored // => true
* ```
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromInput = (input) => {
	if (isPathFilter(input)) return input;
	const items = typeof input === "string" ? [input] : Array.from(input);
	const selects = items.some((item) => typeof item === "string" && !item.startsWith("!"));
	return makeFilter(toRules(items, false), selects ? "exclude" : "include", []);
};
/**
* Creates a filter that keeps only the paths its rules include.
*
* **Details**
*
* A path no rule decides is excluded. Strings are patterns that include
* paths, or exclude them after a leading `!`; write `\!` for a literal `!`.
* `dot` says whether the wildcards of include strings match names that start
* with `.`, and defaults to `false`. `!` strings and rules match those names
* unless built with `dot: false`.
*
* **Example** (Selecting source files)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const sources = PathFilter.select(["src/**\/*.ts", "!**\/*.test.ts"])
*
* PathFilter.excludes(sources, "src/index.ts") // => false
* PathFilter.excludes(sources, "src/index.test.ts") // => true
* PathFilter.excludes(sources, "README.md") // => true
* PathFilter.excludes(sources, "src/.cache/x.ts") // => true
* ```
*
* @see {@link restrict} for removing ignored paths from a selection
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const select = (rules, options) => makeFilter(toRules(typeof rules === "string" ? [rules] : Array.from(rules), options?.dot ?? false), "exclude", []);
const toRules = (items, dot) => items.map((item) => typeof item !== "string" ? item : item.startsWith("!") ? exclude(item.slice(1)) : include(item, { dot }));
const toMatcher = (pattern, dot) => {
	if (typeof pattern !== "string") return pattern;
	if (!isRelativePattern(pattern)) throw new Error(`PathFilter patterns must be relative, without ".." segments or escaped "/": ${pattern}`);
	return pathMatcher(compile([pattern], dot ?? true));
};
/**
* Creates a rule that excludes the paths matching a pattern.
*
* **Details**
*
* A string pattern uses `Glob` syntax and is anchored at the scope, so
* `*.log` matches only directly inside it and `**\/*.log` at any depth.
* Wildcards match names that start with `.` unless `dot` is `false`. A
* `PathMatcher` is used as is, and `dot` does not apply to it.
*
* `scope` is a `/`-separated directory relative to the root, defaulting to
* the root. `subtree` defaults to `"barrier"`, so nothing inside an excluded
* directory can be included again; use `"inherit"` to allow later inclusions
* there, or `"self"` to leave the paths inside undecided.
*
* **Gotchas**
*
* An absolute pattern, a pattern with a `..` segment or an escaped `/`, and a
* scope with an empty, `.` or `..` segment are defects. A pattern naming only
* the root, such as `.`, never matches.
*
* **Example** (Choosing what an excluded directory means for its contents)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const keep = PathFilter.include("logs/keep.log")
* const barrier = PathFilter.make([PathFilter.exclude("logs"), keep])
* const inherit = PathFilter.make([PathFilter.exclude("logs", { subtree: "inherit" }), keep])
*
* PathFilter.excludes(barrier, "logs/keep.log") // => true
* PathFilter.excludes(inherit, "logs/keep.log") // => false
* PathFilter.excludes(inherit, "logs/debug.log") // => true
* ```
*
* @see {@link include} for the opposite rule
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const exclude = (pattern, options) => ({
	_tag: "Exclude",
	matcher: toMatcher(pattern, options?.dot),
	directoryOnly: options?.directoryOnly ?? false,
	scope: splitScope(options?.scope ?? ""),
	subtree: options?.subtree ?? "barrier"
});
/**
* Creates a rule that includes the paths matching a pattern, overriding
* earlier rules.
*
* **Details**
*
* Patterns, `scope` and `dot` work as in {@link exclude}. `subtree` defaults
* to `"self"`, so including a directory does not include the paths inside it.
* With `"inherit"`, they are included too if the inclusion changed the
* directory's result, unless a later rule overrides it; including a directory
* that was already included passes nothing down.
*
* **Gotchas**
*
* An inclusion cannot override a `barrier` exclusion of an ancestor
* directory. An absolute pattern, a pattern with a `..` segment or an escaped
* `/`, and a scope with an empty, `.` or `..` segment are defects.
*
* @see {@link exclude} for the opposite rule
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const include = (pattern, options) => ({
	_tag: "Include",
	matcher: toMatcher(pattern, options?.dot),
	directoryOnly: options?.directoryOnly ?? false,
	scope: splitScope(options?.scope ?? ""),
	subtree: options?.subtree ?? "self"
});
/**
* Combines the rules of two filters, with the rules of `that` taking
* precedence.
*
* **Details**
*
* Either side may be any {@link Input}. Both must have the same `default`,
* which the result keeps, so two selections combine into one selection.
*
* **Gotchas**
*
* Combining filters with different defaults, or a filter that has
* restrictions, is a defect. Use {@link restrict} to remove ignored paths from
* a selection; in a single list, an ignore file's `!` lines would add paths to
* it.
*
* **Example** (Layering a nested filter)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const root = PathFilter.make([PathFilter.exclude("**\/*.log")])
* const nested = PathFilter.make([PathFilter.include("keep.log", { scope: "logs" })])
* const filter = PathFilter.concat(root, nested)
*
* PathFilter.excludes(filter, "logs/keep.log") // => false
* PathFilter.excludes(filter, "keep.log") // => true
* ```
*
* @stability unstable
* @category combining
* @since 4.0.0
*/
const concat = /*#__PURE__*/ dual(2, (self, that) => {
	const left = fromInput(self);
	const right = fromInput(that);
	if (left.restrictions.length > 0 || right.restrictions.length > 0) throw new Error("PathFilter.concat cannot combine restricted filters; restrict the combined rules instead");
	if (left.default !== right.default) throw new Error(`PathFilter.concat requires filters with the same default, not ${left.default} and ${right.default}`);
	return makeFilter([...left.rules, ...right.rules], left.default, []);
});
/**
* Keeps the paths that `self` keeps and `by` does not exclude.
*
* **Details**
*
* Either side may be any {@link Input}. The two are evaluated separately, so
* an inclusion in `by`, such as a `!keep.log` line in an ignore file, cannot
* add a path `self` drops. Restrictions nest: every one of them must keep a
* path. The curried form is `restrict(by)(self)`.
*
* **Example** (Selecting files that are not ignored)
*
* ```ts import.meta.vitest
* import { IgnoreFile, PathFilter } from "effect"
*
* const ignored = IgnoreFile.gitignore("*.log\n!keep.log\n")
* const filter = PathFilter.restrict("**\/*.ts", ignored)
*
* PathFilter.excludes(filter, "src/index.ts") // => false
* PathFilter.excludes(filter, "keep.log") // => true
* ```
*
* @see {@link select} for building a selection
*
* @stability unstable
* @category combining
* @since 4.0.0
*/
const restrict = /*#__PURE__*/ dual(2, (self, by) => {
	const left = fromInput(self);
	const right = fromInput(by);
	const head = right.restrictions.length === 0 ? right : makeFilter(right.rules, right.default, []);
	return makeFilter(left.rules, left.default, [
		...left.restrictions,
		head,
		...right.restrictions
	]);
});
const none = { _tag: "None" };
const segmentsOf$1 = (path) => {
	const segments = [];
	for (const segment of path.split("/")) {
		if (segment === "..") throw new Error(`PathFilter paths must not contain ".." segments: ${path}`);
		if (segment !== "" && segment !== ".") segments.push(segment);
	}
	return segments;
};
/**
* Evaluates a `/`-separated path relative to the root and returns the rule
* that decides it.
*
* **Details**
*
* `None` means no rule decided the path, which then gets the filter's
* `default`. For a restricted filter, the last restriction that excludes the
* path decides it, even through its default, and otherwise the filter itself
* does.
*
* Empty and `.` segments are dropped, so a trailing `/` does not mark a
* directory; pass `directory: true` instead. Every ancestor of the path is
* treated as a directory.
*
* **Gotchas**
*
* A path with a `..` segment is a defect.
*
* **Example** (Finding the deciding rule)
*
* ```ts import.meta.vitest
* import { PathFilter } from "effect"
*
* const logs = PathFilter.exclude("**\/*.log")
* const keep = PathFilter.include("logs/keep.log")
* const filter = PathFilter.make([logs, keep])
*
* PathFilter.match(filter, "logs/debug.log") // => { _tag: "Exclude", rule: logs }
* PathFilter.match(filter, "logs/keep.log") // => { _tag: "Include", rule: keep }
* PathFilter.match(filter, "src/index.ts") // => { _tag: "None" }
* ```
*
* @see {@link excludes} for a boolean result
*
* @stability unstable
* @category getters
* @since 4.0.0
*/
const match = /*#__PURE__*/ dual((args) => isPathFilter(args[0]), (self, path, options) => {
	const segments = segmentsOf$1(path);
	const directory = options?.directory ?? false;
	for (let i = self.restrictions.length - 1; i >= 0; i--) {
		const restriction = self.restrictions[i];
		const evaluator$1 = evaluator(restriction);
		const decision = evaluate(evaluator$1, segments, directory);
		if (evaluator$1.excluded(decision)) return toMatch(restriction, decision);
	}
	return toMatch(self, evaluate(evaluator(self), segments, directory));
});
const toMatch = (filter, decision) => {
	if (decision < 0) return none;
	const rule = filter.rules[decision];
	return rule._tag === "Exclude" ? {
		_tag: "Exclude",
		rule
	} : {
		_tag: "Include",
		rule
	};
};
/**
* Tests whether a filter excludes a `/`-separated path relative to the root.
*
* **Details**
*
* A path is excluded when the filter or one of its restrictions excludes it,
* applying each one's `default` to paths no rule decides. Paths are read as
* in {@link match}: pass `directory: true` for a directory, and every
* ancestor is treated as a directory.
*
* **Example** (Testing directories)
*
* ```ts import.meta.vitest
* import { PathFilter, pipe } from "effect"
*
* const filter = PathFilter.make([PathFilter.exclude("build", { directoryOnly: true })])
*
* PathFilter.excludes(filter, "build") // => false
* PathFilter.excludes(filter, "build", { directory: true }) // => true
* pipe(filter, PathFilter.excludes("build/out.js")) // => true
* ```
*
* @see {@link match} for the deciding rule
*
* @stability unstable
* @category predicates
* @since 4.0.0
*/
const excludes = /*#__PURE__*/ dual((args) => isPathFilter(args[0]), (self, path, options) => {
	const segments = segmentsOf$1(path);
	const directory = options?.directory ?? false;
	return leaves(self).some((leaf) => {
		const evaluator$2 = evaluator(leaf);
		return evaluator$2.excluded(evaluate(evaluator$2, segments, directory));
	});
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/PlatformError.js
/**
* Normalized errors for platform APIs.
*
* Platform services such as file systems, terminals, and sockets use
* `PlatformError` to report host-level failures in a consistent shape. The
* wrapper records whether the problem came from an invalid argument or from the
* operating system, while preserving useful details such as the module, method,
* path, descriptor, description, and original cause when available.
*
* @stability unstable
* @since 4.0.0
*/
const TypeId$6 = "~effect/PlatformError";
/**
* Error data for an invalid argument passed to a platform API.
*
* **When to use**
*
* Use when you need to model caller input rejected before a platform operation
* runs, including invalid-argument reason data.
*
* **Details**
*
* The error records the module and method that rejected the argument, with an
* optional description and cause. It is usually wrapped in `PlatformError`.
*
* @see {@link badArgument} for creating a wrapped `PlatformError` whose reason is `BadArgument`
* @see {@link SystemError} for failures reported by the host platform or operating system
* @see {@link PlatformError} for the wrapper used by most platform APIs
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var BadArgument = class extends (/*#__PURE__*/ TaggedError("BadArgument")) {
	/**
	* Formats the module, method, and optional description that rejected the argument.
	*
	* **When to use**
	*
	* Use to read the formatted error message for a rejected platform argument.
	*
	* @since 4.0.0
	*/
	get message() {
		return `${this.module}.${this.method}${this.description ? `: ${this.description}` : ""}`;
	}
};
/**
* Error data for a platform or system operation failure.
*
* **When to use**
*
* Use when you need normalized reason data for a platform or system operation
* failure, including the operation details.
*
* **Details**
*
* The error records a normalized `_tag`, the module and method that failed,
* and optional details such as the syscall, path or descriptor, description,
* and original cause. It is usually wrapped in `PlatformError`.
*
* @see {@link systemError} for creating the usual `PlatformError` wrapper from this reason data
* @see {@link BadArgument} for platform API failures caused by rejected caller input before an operation runs
* @see {@link SystemErrorTag} for the normalized tag values stored in `_tag`
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var SystemError = class extends Error$1 {
	/**
	* Formats the normalized system error tag with operation and path details.
	*
	* **When to use**
	*
	* Use to read the formatted error message for a normalized system failure.
	*
	* @since 4.0.0
	*/
	get message() {
		return `${this._tag}: ${this.module}.${this.method}${this.pathOrDescriptor !== void 0 ? ` (${this.pathOrDescriptor})` : ""}${this.description ? `: ${this.description}` : ""}`;
	}
};
/**
* Tagged error used by platform APIs to report either invalid arguments or
* system-level failures.
*
* **When to use**
*
* Use as the shared error type for platform APIs that expose invalid arguments
* and host or operating-system failures through a single `Effect` error
* channel.
*
* **Details**
*
* The `reason` field contains the underlying `BadArgument` or `SystemError`.
* When that reason has a cause, the cause is preserved on the wrapper.
*
* @see {@link BadArgument} for invalid inputs rejected before an operation runs
* @see {@link SystemError} for failures reported by the host platform or operating system
* @see {@link badArgument} for creating this wrapper from rejected caller input
* @see {@link systemError} for creating this wrapper from a host or operating-system failure
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var PlatformError = class extends (/*#__PURE__*/ TaggedError("PlatformError")) {
	constructor(reason) {
		if ("cause" in reason) super({
			reason,
			cause: reason.cause
		});
		else super({ reason });
	}
	/**
	* Marks this value as a platform error wrapper for runtime guards.
	*
	* **When to use**
	*
	* Use to identify `PlatformError` values through their runtime type marker.
	*
	* @since 4.0.0
	*/
	[TypeId$6] = TypeId$6;
	get message() {
		return this.reason.message;
	}
};
/**
* Returns `true` if a value is a `PlatformError`.
*
* **When to use**
*
* Use to narrow a caught defect, or an error channel typed more loosely than
* the platform APIs, to `PlatformError`.
*
* **Example** (Checking a caught value)
*
* ```ts import.meta.vitest
* import { PlatformError } from "effect"
*
* const error = PlatformError.badArgument({
*   module: "FileSystem",
*   method: "readFile"
* })
*
* PlatformError.isPlatformError(error) // => true
* PlatformError.isPlatformError(new Error("boom")) // => false
* ```
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isPlatformError = (u) => hasProperty(u, TypeId$6);
/**
* Creates a `PlatformError` whose reason is a `SystemError`.
*
* **When to use**
*
* Use to adapt an operating-system or platform failure into the normalized
* platform error model.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const systemError = (options) => new PlatformError(new SystemError(options));
/**
* Creates a `PlatformError` whose reason is a `BadArgument`.
*
* **When to use**
*
* Use to report a platform API rejecting caller input before performing the
* underlying operation.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const badArgument = (options) => new PlatformError(new BadArgument(options));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Sink.js
const TypeId$5 = "~effect/Sink";
const endVoid = /*#__PURE__*/ succeed$1([void 0]);
const sinkVariance = {
	_A: identity$1,
	_In: identity$1,
	_L: identity$1,
	_E: identity$1,
	_R: identity$1
};
const SinkProto = {
	[TypeId$5]: sinkVariance,
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Checks whether a value is a Sink.
*
* **Example** (Checking for a sink)
*
* ```ts import.meta.vitest
* import { Sink } from "effect"
*
* const sink = Sink.never
* const notStream = { data: [1, 2, 3] }
*
* Sink.isSink(sink) // => true
* Sink.isSink(notStream) // => false
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isSink = (u) => hasProperty(u, TypeId$5);
/**
* Creates a sink from a `Channel`.
*
* **When to use**
*
* Use to create a `Sink` from a `Channel` that processes non-empty arrays of
* input values.
*
* **Example** (Using channel completion as the sink result)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Sink, Stream } from "effect"
*
* const channel = Channel.identity<readonly [number, ...Array<number>], never, void>().pipe(
*   Channel.drain,
*   Channel.mapDone(() => ["consumed"] as const)
* )
* const sink = Sink.fromChannel(channel)
*
* await Effect.runPromise(Stream.run(Stream.make(1, 2, 3), sink)) // => "consumed"
* ```
*
* @see {@link toChannel} for converting a `Sink` back to a `Channel`
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromChannel = (channel) => fromTransform((upstream, scope) => toTransform(channel)(upstream, scope).pipe(flatMap$1(forever({ disableYield: true })), catchDone(succeed$1)));
/**
* Creates a `Sink` from a low-level transform function.
*
* **Details**
*
* The transform receives the upstream pull of non-empty input arrays and the
* active scope, and returns an effect that completes with the sink's `End`
* value.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromTransform = (transform) => {
	const self = Object.create(SinkProto);
	self.transform = transform;
	return self;
};
/**
* Creates a `Channel` from a Sink.
*
* **Example** (Running a sink as a channel)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Sink, Stream } from "effect"
*
* const channel = Stream.toChannel(Stream.make(1, 2, 3)).pipe(
*   Channel.pipeTo(Sink.toChannel(Sink.sum))
* )
*
* await Effect.runPromise(Channel.runDrain(channel)) // => [6]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const toChannel = (self) => fromTransform$1((upstream, scope) => succeed$1(flatMap$1(self.transform(upstream, scope), done$1)));
/**
* Consumes and ignores all stream inputs.
*
* **When to use**
*
* Use to consume all upstream input and complete with void when the input
* values and any aggregate result are not needed.
*
* @see {@link count} for consuming all input while returning the number of elements
* @see {@link forEach} for consuming all input while running an effect for each element
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const drain = /*#__PURE__*/ fromTransform((upstream) => catchDone(forever(upstream, { disableYield: true }), () => endVoid));
/**
* A sink that executes the provided effectful function for every item fed
* to it.
*
* **Example** (Running effects for each item)
*
* ```ts import.meta.vitest
* import { Effect, Sink, Stream } from "effect"
*
* const processed: Array<number> = []
* const sink = Sink.forEach((item: number) => Effect.sync(() => processed.push(item)))
*
* // Use it with a stream
* const stream = Stream.make(1, 2, 3)
* await Effect.runPromise(Stream.run(stream, sink))
* processed // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const forEach = (f) => forEachArray(forEach$1((_) => f(_), { discard: true }));
/**
* A sink that executes the provided effectful function for every Chunk fed
* to it.
*
* **Example** (Running effects for each chunk)
*
* ```ts import.meta.vitest
* import { Effect, Sink, Stream } from "effect"
*
* const processed: Array<Array<number>> = []
* const sink = Sink.forEachArray((chunk: ReadonlyArray<number>) => Effect.sync(() => processed.push([...chunk])))
*
* // Use it with a stream
* const stream = Stream.make(1, 2, 3, 4, 5)
* await Effect.runPromise(Stream.run(stream, sink))
* processed // => [[1, 2, 3, 4, 5]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const forEachArray = (f) => fromTransform((upstream) => upstream.pipe(flatMap$1(f), forever({ disableYield: true }), catchDone(() => endVoid)));
/**
* Creates a sink produced from a scoped effect.
*
* **Example** (Unwrapping a sink effect)
*
* ```ts import.meta.vitest
* import { Effect, Sink, Stream } from "effect"
*
* // Create a sink from an effect that produces a sink
* const processed: Array<number> = []
* const sinkEffect = Effect.succeed(
*   Sink.forEach((item: number) => Effect.sync(() => processed.push(item)))
* )
* const sink = Sink.unwrap(sinkEffect)
*
* // Use it with a stream
* const stream = Stream.make(1, 2, 3)
* await Effect.runPromise(Stream.run(stream, sink))
* processed // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const unwrap = (effect) => fromChannel(unwrap$1(map$1(effect, toChannel)));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/FileSystem.js
/**
* Defines the portable file system service for Effect programs.
*
* `FileSystem` is the boundary between Effect code and the host file system.
* Platform packages provide concrete layers, while this module defines the
* operations for reading, writing, inspecting, streaming, and watching files.
* Operations return `Effect`, `Stream`, or `Sink` values and fail with
* `PlatformError`. The module also includes file handles, open flags, watch
* events, and the watch backend service.
*
* @stability unstable
* @since 4.0.0
*/
const TypeId$4 = "~effect/FileSystem";
/**
* Service tag for platform file-system operations.
*
* **When to use**
*
* Use to access or provide operations for files, directories, permissions,
* streams, and sinks through the Effect context.
*
* **Details**
*
* This key is used to provide and access the FileSystem service in the Effect context.
*
* **Example** (Accessing and providing FileSystem)
*
* ```ts import.meta.vitest
* import { Effect, FileSystem } from "effect"
*
* const customFs = FileSystem.makeNoop({
*   exists: () => Effect.succeed(true),
*   readFileString: () => Effect.succeed("contents")
* })
*
* // Access the FileSystem service
* const program = Effect.gen(function*() {
*   const fs = yield* FileSystem.FileSystem
*
*   const exists = yield* fs.exists("./data.txt")
*   return exists ? yield* fs.readFileString("./data.txt") : undefined
* })
*
* const withCustomFs = Effect.provideService(
*   program,
*   FileSystem.FileSystem,
*   customFs
* )
* Effect.runSync(withCustomFs) // => "contents"
* ```
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const FileSystem = /*#__PURE__*/ Service("effect/FileSystem");
/**
* Creates a FileSystem implementation from a partial implementation.
*
* **When to use**
*
* Use to build a concrete `FileSystem` service from platform-specific core
* operations while deriving the convenience methods that can be implemented
* from them.
*
* **Details**
*
* This function takes a partial FileSystem implementation and automatically provides
* default implementations for `exists`, `glob`, `readFileString`, `stream`, `sink`,
* and `writeFileString` methods based on the provided core methods. `glob` walks
* the tree with `readDirectoryEntries`, using `stat` and `readLink` for entries
* whose type is `"Unknown"`.
*
* @see {@link makeNoop} for a testing stub that accepts method overrides without requiring a complete implementation
* @see {@link layerNoop} for providing a no-op `FileSystem` as a `Layer` in tests
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$5 = (impl) => FileSystem.of({
	...impl,
	[TypeId$4]: TypeId$4,
	glob: make$7(impl, PathFilter_exports),
	exists: (path) => pipe(impl.access(path), as(true), catchTag("PlatformError", (e) => e.reason._tag === "NotFound" ? succeed$1(false) : fail(e))),
	readFileString: (path, encoding) => flatMap$1(impl.readFile(path), (_) => try_({
		try: () => new TextDecoder(encoding).decode(_),
		catch: (cause) => badArgument({
			module: "FileSystem",
			method: "readFileString",
			description: "invalid encoding",
			cause
		})
	})),
	stream: fnUntraced(function* (path, options) {
		const file = yield* impl.open(path, { flag: "r" });
		const offset = options?.offset === void 0 ? void 0 : fromInputUnsafe(options.offset);
		if (offset) yield* file.seek(offset, "start");
		const bytesToRead = options?.bytesToRead === void 0 ? void 0 : fromInputUnsafe(options.bytesToRead);
		let totalBytesRead = BigInt(0);
		const chunkSize = Number(BigInt(options?.chunkSize ?? 65536));
		const readChunk = file.readAlloc(chunkSize);
		return fromPull(succeed$1(flatMap$1(suspend(() => {
			if (bytesToRead !== void 0 && bytesToRead <= totalBytesRead) return done$1();
			return bytesToRead !== void 0 && bytesToRead - totalBytesRead < chunkSize ? file.readAlloc(Number(bytesToRead - totalBytesRead)) : readChunk;
		}), match$1({
			onNone: () => done$1(),
			onSome: (buf) => {
				totalBytesRead += BigInt(buf.length);
				return succeed$1(of(buf));
			}
		}))));
	}, unwrap$2),
	sink: (path, options) => pipe(impl.open(path, {
		...options,
		flag: options?.flag ?? "w"
	}), map$1((file) => forEach((_) => file.writeAll(_))), unwrap),
	writeFileString: (path, data, options) => flatMap$1(try_({
		try: () => new TextEncoder().encode(data),
		catch: (cause) => badArgument({
			module: "FileSystem",
			method: "writeFileString",
			description: "could not encode string",
			cause
		})
	}), (_) => impl.writeFile(path, _, options))
});
/**
* Runtime type identifier attached to `FileSystem.File` handles and used by
* `isFile` to recognize them.
*
* **Details**
*
* This marker is part of the runtime representation of file handles. Prefer
* `isFile` when narrowing unknown values.
*
* @see {@link File} for the open file handle shape that carries this marker
* @see {@link isFile} for the public guard that checks this marker
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const FileTypeId = "~effect/FileSystem/File";
/**
* Service key for file system watch backend implementations.
*
* **Details**
*
* This service provides the low-level file watching capabilities that can be
* implemented differently on various platforms (e.g., inotify on Linux,
* FSEvents on macOS, etc.).
*
* **Example** (Providing a custom watch backend)
*
* ```ts import.meta.vitest
* import { Effect, FileSystem, Option, Stream } from "effect"
*
* // Custom watch backend implementation
* const customWatchBackend = {
*   register: (path: string, stat: FileSystem.File.Info) => {
*     // Implementation would depend on platform
*     return Option.some(Stream.empty) // Placeholder implementation
*   }
* }
*
* const program = Effect.gen(function*() {
*   const backend = yield* FileSystem.WatchBackend
*   return Option.isSome(
*     backend.register("./directory", { type: "Directory" } as FileSystem.File.Info)
*   )
* })
*
* const withCustomBackend = Effect.provideService(
*   program,
*   FileSystem.WatchBackend,
*   customWatchBackend
* )
* Effect.runSync(withCustomBackend) // => true
* ```
*
* @stability unstable
* @category services
* @since 4.0.0
*/
var WatchBackend = class extends (/*#__PURE__*/ Service()("effect/FileSystem/WatchBackend")) {};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Path.js
/**
* Provides path operations through the Effect environment.
*
* The `Path` service works with file system paths without tying code to one
* concrete platform module. It exposes common operations such as joining,
* normalizing, parsing, formatting, resolving, and converting paths to or from
* file URLs. This module includes the service interface, parsed path type,
* service tag, runtime marker, and built-in POSIX path layer.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Runtime type identifier used to mark implementations of the `Path` service.
*
* **Details**
*
* The marker is the exact string stored on `Path` service implementations.
* Most code should depend on the `Path` service instead of inspecting this
* value directly.
*
* @see {@link layer} for the built-in POSIX `Path` service layer
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const TypeId$3 = "~effect/Path";
/**
* Service tag for accessing the current `Path` implementation.
*
* **When to use**
*
* Use when you need path operations supplied by an effect's environment.
*
* **Example** (Providing a custom Path service)
*
* ```ts import.meta.vitest
* import { Effect, Layer, Path } from "effect"
*
* // Create a custom path implementation
* const customPath = Path.make({
*   sep: "/",
*   basename: (path: string, suffix?: string) => {
*     const base = path.split("/").pop() || ""
*     return suffix && base.endsWith(suffix)
*       ? base.slice(0, -suffix.length)
*       : base
*   },
*   dirname: (path: string) => path.split("/").slice(0, -1).join("/") || "/",
*   extname: (path: string) => {
*     const match = path.match(/\.[^.]*$/)
*     return match ? match[0] : ""
*   },
*   format: (pathObject) => {
*     const dir = pathObject.dir || ""
*     const name = pathObject.name || ""
*     const ext = pathObject.ext || ""
*     return dir ? `${dir}/${name}${ext}` : `${name}${ext}`
*   },
*   fromFileUrl: (url: URL) => Effect.succeed(url.pathname),
*   isAbsolute: (path: string) => path.startsWith("/"),
*   join: (...paths: ReadonlyArray<string>) => paths.join("/"),
*   normalize: (path: string) => path.replace(/\/+/g, "/"),
*   parse: (path: string) => ({
*     root: path.startsWith("/") ? "/" : "",
*     dir: path.split("/").slice(0, -1).join("/") || "/",
*     base: path.split("/").pop() || "",
*     ext: path.match(/\.[^.]*$/)?.[0] || "",
*     name: path.split("/").pop()?.replace(/\.[^.]*$/, "") || ""
*   }),
*   relative: (from: string, to: string) => to.replace(from, ""),
*   resolve: (...pathSegments: ReadonlyArray<string>) => pathSegments.join("/"),
*   toFileUrl: (path: string) => Effect.succeed(new URL(`file://${path}`)),
*   toNamespacedPath: (path: string) => path
* })
*
* // Provide the path service
* const customPathLayer = Layer.succeed(Path.Path)(customPath)
*
* const program = Effect.gen(function*() {
*   const path = yield* Path.Path
*   return path.join("home", "user", "file.txt")
* })
*
* // Run with custom path implementation
* Effect.runSync(Effect.provide(program, customPathLayer)) // => "home/user/file.txt"
* ```
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const Path = /*#__PURE__*/ Service("effect/Path");
/**
* Creates a `Path` service from platform path operations.
*
* **When to use**
*
* Use to build a `Path` implementation, such as a platform layer or a test
* double, without implementing the operations that can be derived from the
* others.
*
* **Details**
*
* Adds the `Path` type marker and derives `resolveWithin` from the provided
* `parse`, `resolve`, `relative`, `isAbsolute`, and `sep`, so containment
* follows the same platform rules as those operations.
*
* @see {@link layer} for the built-in POSIX `Path` service layer
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$4 = (impl) => Path.of({
	...impl,
	[TypeId$3]: TypeId$3,
	resolveWithin(root, input) {
		if (impl.parse(input).root !== "") return none$1();
		const base = impl.resolve(root);
		const candidate = impl.resolve(base, input);
		const relative = impl.relative(base, candidate);
		return relative === ".." || relative.startsWith(`..${impl.sep}`) || impl.isAbsolute(relative) ? none$1() : some(candidate);
	}
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Stdio.js
/**
* Service contract for command-line arguments and standard input, output, and
* error output. It lets programs depend on standard I/O through the Effect
* environment instead of reading from or writing to global process handles
* directly.
*
* The service exposes arguments as an `Effect`, stdout and stderr as `Sink`s
* that accept strings or bytes, and stdin as a byte `Stream`. This module also
* provides a constructor for service values and a small test layer with
* overridable defaults.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Runtime identifier stored on `Stdio` service implementations.
*
* **Details**
*
* This marker is part of the runtime representation of `Stdio` service
* implementations.
*
* @stability unstable
* @category type IDs
* @since 4.0.0
*/
const TypeId$2 = "~effect/Stdio";
/**
* Service tag for process standard I/O.
*
* **When to use**
*
* Use when you need command-line arguments or standard I/O streams supplied by
* an effect's environment.
*
* @see {@link make} for constructing a `Stdio` service directly
* @see {@link layerTest} for a test layer with defaults and overrides
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const Stdio = /*#__PURE__*/ Service(TypeId$2);
/**
* Creates a `Stdio` service implementation from the provided fields and
* attaches the `Stdio` type identifier.
*
* **When to use**
*
* Use when you need to assemble a concrete `Stdio` service from command-line
* arguments and standard I/O implementations.
*
* **Details**
*
* The returned service reuses the supplied fields unchanged and adds the
* `Stdio` type identifier. Omitted terminal-detection fields default to
* effects that succeed with `false`.
*
* @see {@link layerTest} for a test layer with default fields that can be overridden
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$3 = (options) => ({
	[TypeId$2]: TypeId$2,
	stdinIsTerminal: succeed$1(false),
	stdoutIsTerminal: succeed$1(false),
	stderrIsTerminal: succeed$1(false),
	...options
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Terminal.js
const TypeId$1 = "~effect/Terminal";
const QuitErrorTypeId = "~effect/Terminal/QuitError";
/**
* Represents an error that occurs when a user attempts to
* quit out of a `Terminal` prompt for input (usually by entering `ctrl`+`c`).
*
* **When to use**
*
* Use when implementing terminal input or prompts that need to signal
* user-requested cancellation through the typed error channel.
*
* @see {@link isQuitError} for checking unknown errors when handling terminal cancellation
*
* @stability unstable
* @category errors
* @since 4.0.0
*/
var QuitError = class extends (/*#__PURE__*/ Error$2("QuitError")({ _tag: /*#__PURE__*/ tag("QuitError") })) {
	/**
	* Marks this value as a terminal quit error for runtime guards.
	*
	* @since 4.0.0
	*/
	[QuitErrorTypeId] = QuitErrorTypeId;
};
/**
* Returns `true` if the provided value is a `Terminal.QuitError`.
*
* **When to use**
*
* Use to narrow unknown failures to `QuitError` when handling terminal input
* cancellation.
*
* **Details**
*
* Returns `true` when the value carries the `QuitError` runtime marker and
* narrows it to `QuitError`.
*
* @see {@link QuitError} for the error value produced when terminal input is quit
*
* @stability unstable
* @category guards
* @since 4.0.0
*/
const isQuitError = (u) => hasProperty(u, QuitErrorTypeId);
/**
* Service tag for command-line input and output services.
*
* **When to use**
*
* Use to access or provide platform terminal capabilities such as reading
* input, writing output, and inspecting terminal dimensions.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const Terminal = /*#__PURE__*/ Service("effect/Terminal");
/**
* Creates a `Terminal` service implementation.
*
* **When to use**
*
* Use to construct a custom `Terminal` service implementation from concrete
* terminal capabilities when writing a platform adapter, test implementation,
* or custom runtime service.
*
* **Details**
*
* The implementation object supplies `columns`, `rows`, `size`, `readInput`,
* `readLine`, and `display`; `make` attaches the `Terminal` service marker so
* the result can be provided through the `Terminal` context service.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const make$2 = (impl) => Terminal.of({
	...impl,
	[TypeId$1]: TypeId$1
});

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/agentCi.js
const matches = (value, pattern) => !!value && pattern.test(value);
const AGENT_RULES = [
	["claude", ["CLAUDECODE", "CLAUDE_CODE"]],
	["replit", ["REPL_ID"]],
	["gemini", ["GEMINI_CLI"]],
	["codex", ["CODEX_SANDBOX", "CODEX_THREAD_ID"]],
	["opencode", ["OPENCODE"]],
	["pi", (env) => matches(env.PATH, /\.pi[\\/]agent/)],
	["auggie", ["AUGMENT_AGENT"]],
	["goose", ["GOOSE_PROVIDER"]],
	["junie", ["JUNIE_DATA", "JUNIE_SHIM_PATH"]],
	["copilot", ["COPILOT_AGENT", "COPILOT_CLI"]],
	["devin", (env) => matches(env.EDITOR, /devin/)],
	["cursor", ["CURSOR_AGENT"]]
];
const AGENT_FAMILIES = [...AGENT_RULES.map(([name]) => name), "kiro"];
/** The family a lower-cased `AI_AGENT` value belongs to: equal to it, or starting with it then `-` or `_`. */
const familyOf = (value) => AGENT_FAMILIES.find((family) => value === family || value.startsWith(`${family}-`) || value.startsWith(`${family}_`)) ?? value;
/**
* The name of the AI agent running this process, if any, as its family: `claude`, not the
* `claude-code_2-1-285_agent` Claude Code puts in `AI_AGENT`.
*
* @remarks
* `AI_AGENT` wins over every table row. It is lower-cased, the two `github_copilot_*` names collapse to
* `copilot`, and a value that is a known family or starts with one followed by `-` or `_` becomes that family.
* Any other value is returned as it was lower-cased.
*
* @internal
*/
const detectAgent = (env) => {
	if (env.AI_AGENT) {
		const name = env.AI_AGENT.toLowerCase();
		return some(name === "github_copilot_vscode_agent" || name === "github_copilot_cloud_agent" ? "copilot" : familyOf(name));
	}
	for (const [name, rule] of AGENT_RULES) if (typeof rule === "function" ? rule(env) : rule.some((key) => !!env[key])) return some(name);
	return none$1();
};
/**
* Every agent family whose markers are present, without duplicates: {@link detectAgent}'s answer first, then each
* further table row that matches, in table order.
*
* @remarks
* More than one entry means one agent host started another, and the environment does not record which is inner:
* each host overwrites its own variables and leaves every other host's in place. The order after the first entry is
* the table's, not the nesting's.
*
* @internal
*/
const detectAgents = (env) => {
	const found = [];
	const first = detectAgent(env);
	if (isSome(first)) found.push(first.value);
	for (const [name, rule] of AGENT_RULES) {
		if (found.includes(name)) continue;
		if (typeof rule === "function" ? rule(env) : rule.some((key) => !!env[key])) found.push(name);
	}
	return found;
};
/**
* Every environment variable name the agent detector reads.
*
* @internal
*/
const agentKeys = [
	"AI_AGENT",
	...AGENT_RULES.flatMap(([, rule]) => typeof rule === "function" ? [] : rule),
	"PATH",
	"EDITOR"
];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/agentSession.js
/**
* The agent hosts known to export a session id into the shells they start, each with the one variable that carries
* it, keyed by the agent family `detectAgent` reports.
*
* Measured, not taken from documentation:
* - Claude Code 2.1.336 sets `CLAUDE_CODE_SESSION_ID` to the conversation's session id, in the main agent's shell and
*   a subagent's alike.
* - GitHub Copilot CLI 1.0.117 and 1.0.120 set `COPILOT_AGENT_SESSION_ID` to the session id `copilot --resume`
*   takes. Its own `copilot help environment` does not list the variable.
*
* Each host overwrites its own variable when started inside itself and leaves every other host's in place, so a
* family's variable always names the nearest instance of that family.
*
* @internal
*/
const AGENT_SESSION_RULES = [["claude", "CLAUDE_CODE_SESSION_ID"], ["copilot", "COPILOT_AGENT_SESSION_ID"]];
/**
* The session id `family`'s own host exported, with the variable's name and raw value, or `None` when the family has
* no row or its variable is unset.
*
* @internal
*/
const sessionOf = (env, family) => {
	const row = AGENT_SESSION_RULES.find(([source]) => source === family);
	if (row === void 0) return none$1();
	const id = env[row[1]];
	return id === void 0 ? none$1() : some({
		variable: row[1],
		id
	});
};
/**
* The session id the detected agent's own host exported, with the variable's name and raw value.
*
* @remarks
* Only the row for `agent` is read. A host started from another host's shell inherits that host's variable (a
* Copilot CLI run from a Claude Code shell sees `CLAUDE_CODE_SESSION_ID`), so reading any set row would pair one
* host's session with another's agent. Reading the detected family's row keeps `agent` and `agentSession` about the
* same host.
*
* @internal
*/
const detectAgentSession = (env, agent) => {
	if (isNone(agent)) return none$1();
	for (const [source] of AGENT_SESSION_RULES) if (source === agent.value) return map$3(sessionOf(env, source), (session) => ({
		source,
		...session
	}));
	return none$1();
};
/**
* Every environment variable name the agent session detector reads.
*
* @internal
*/
const agentSessionKeys = AGENT_SESSION_RULES.map(([, variable]) => variable);

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/ci.js
const PROVIDERS = [
	{
		name: "github-actions",
		detect: ["GITHUB_ACTIONS"],
		runId: ["GITHUB_RUN_ID"],
		attempt: ["GITHUB_RUN_ATTEMPT"],
		jobId: ["GITHUB_JOB"],
		sha: ["GITHUB_SHA"],
		refName: ["GITHUB_REF_NAME"],
		os: ["RUNNER_OS"],
		arch: ["RUNNER_ARCH"]
	},
	{
		name: "appveyor",
		detect: ["APPVEYOR"],
		runId: ["APPVEYOR_BUILD_ID"],
		jobId: ["APPVEYOR_JOB_ID"],
		sha: ["APPVEYOR_REPO_COMMIT"],
		refName: ["APPVEYOR_REPO_BRANCH"]
	},
	{
		name: "aws-amplify",
		detect: ["AWS_APP_ID"],
		runId: ["AWS_JOB_ID"],
		sha: ["AWS_COMMIT_ID"],
		refName: ["AWS_BRANCH"],
		shaPlaceholders: ["HEAD"]
	},
	{
		name: "azure-pipelines",
		detect: ["SYSTEM_TEAMFOUNDATIONCOLLECTIONURI"],
		runId: ["BUILD_BUILDID"],
		attempt: ["SYSTEM_JOBATTEMPT"],
		jobId: ["SYSTEM_JOBID"],
		sha: ["BUILD_SOURCEVERSION"],
		refName: ["BUILD_SOURCEBRANCHNAME"],
		os: ["AGENT_OS"],
		arch: ["AGENT_OSARCHITECTURE"]
	},
	{
		name: "azure-static",
		detect: ["INPUT_AZURE_STATIC_WEB_APPS_API_TOKEN"]
	},
	{
		name: "appcircle",
		detect: ["AC_APPCIRCLE"],
		runId: ["AC_BUILD_NUMBER"],
		sha: ["AC_GIT_COMMIT"],
		refName: ["AC_GIT_BRANCH"]
	},
	{
		name: "bamboo",
		detect: ["bamboo_planKey"],
		runId: ["bamboo_buildNumber"],
		sha: ["bamboo_planRepository_revision"]
	},
	{
		name: "bitbucket",
		detect: ["BITBUCKET_COMMIT"],
		runId: ["BITBUCKET_BUILD_NUMBER"],
		jobId: ["BITBUCKET_STEP_UUID"],
		sha: ["BITBUCKET_COMMIT"],
		refName: ["BITBUCKET_BRANCH", "BITBUCKET_TAG"]
	},
	{
		name: "bitrise",
		detect: ["BITRISE_IO"],
		runId: ["BITRISE_BUILD_SLUG"],
		sha: ["BITRISE_GIT_COMMIT"],
		refName: ["BITRISE_GIT_BRANCH"]
	},
	{
		name: "buddy",
		detect: ["BUDDY_WORKSPACE_ID"],
		runId: ["BUDDY_RUN_ID", "BUDDY_EXECUTION_ID"],
		sha: ["BUDDY_RUN_COMMIT", "BUDDY_EXECUTION_REVISION"],
		refName: ["BUDDY_RUN_BRANCH", "BUDDY_EXECUTION_BRANCH"]
	},
	{
		name: "buildkite",
		detect: ["BUILDKITE"],
		runId: ["BUILDKITE_BUILD_ID"],
		attempt: ["BUILDKITE_RETRY_COUNT"],
		jobId: ["BUILDKITE_JOB_ID"],
		sha: ["BUILDKITE_COMMIT"],
		refName: ["BUILDKITE_BRANCH"]
	},
	{
		name: "circleci",
		detect: ["CIRCLECI"],
		runId: ["CIRCLE_WORKFLOW_ID"],
		jobId: ["CIRCLE_BUILD_NUM"],
		sha: ["CIRCLE_SHA1"],
		refName: ["CIRCLE_BRANCH", "CIRCLE_TAG"]
	},
	{
		name: "cirrus",
		detect: ["CIRRUS_CI"],
		runId: ["CIRRUS_BUILD_ID"],
		jobId: ["CIRRUS_TASK_ID"],
		sha: ["CIRRUS_CHANGE_IN_REPO"],
		refName: ["CIRRUS_BRANCH", "CIRRUS_TAG"],
		os: ["CIRRUS_OS"],
		arch: ["CIRRUS_ARCH"]
	},
	{
		name: "cloudflare-pages",
		detect: ["CF_PAGES"],
		sha: ["CF_PAGES_COMMIT_SHA"],
		refName: ["CF_PAGES_BRANCH"]
	},
	{
		name: "cloudflare-workers",
		detect: ["WORKERS_CI"],
		runId: ["WORKERS_CI_BUILD_UUID"],
		sha: ["WORKERS_CI_COMMIT_SHA"],
		refName: ["WORKERS_CI_BRANCH"]
	},
	{
		name: "codebuild",
		detect: ["CODEBUILD_BUILD_ARN"],
		runId: ["CODEBUILD_BUILD_ID"],
		sha: ["CODEBUILD_RESOLVED_SOURCE_VERSION"]
	},
	{
		name: "codefresh",
		detect: ["CF_BUILD_ID"],
		runId: ["CF_BUILD_ID"],
		sha: ["CF_REVISION"],
		refName: ["CF_BRANCH"]
	},
	{
		name: "drone",
		detect: ["DRONE", "DRONE_BUILD_EVENT"],
		runId: ["DRONE_BUILD_NUMBER"],
		sha: ["DRONE_COMMIT_SHA"],
		refName: ["DRONE_BRANCH"],
		os: ["DRONE_STAGE_OS"],
		arch: ["DRONE_STAGE_ARCH"]
	},
	{
		name: "dsari",
		detect: ["DSARI"]
	},
	{
		name: "gitlab",
		detect: ["GITLAB_CI", "CI_MERGE_REQUEST_ID"],
		runId: ["CI_PIPELINE_ID"],
		jobId: ["CI_JOB_ID"],
		sha: ["CI_COMMIT_SHA"],
		refName: ["CI_COMMIT_REF_NAME"]
	},
	{
		name: "gocd",
		detect: ["GO_PIPELINE_LABEL"],
		runId: ["GO_PIPELINE_COUNTER"],
		jobId: ["GO_JOB_NAME"]
	},
	{
		name: "layerci",
		detect: ["LAYERCI"]
	},
	{
		name: "jenkins",
		detect: ["JENKINS_URL"],
		runId: ["BUILD_ID"],
		jobId: ["JOB_NAME"],
		sha: ["GIT_COMMIT"],
		refName: ["BRANCH_NAME", "GIT_BRANCH"]
	},
	{
		name: "hudson",
		detect: ["HUDSON_URL"],
		runId: ["BUILD_ID"],
		jobId: ["JOB_NAME"],
		sha: ["GIT_COMMIT"],
		refName: ["GIT_BRANCH"]
	},
	{
		name: "magnum",
		detect: ["MAGNUM"]
	},
	{
		name: "netlify",
		detect: ["NETLIFY"],
		runId: ["BUILD_ID"],
		sha: ["COMMIT_REF"],
		refName: ["BRANCH"]
	},
	{
		name: "nevercode",
		detect: ["NEVERCODE"]
	},
	{
		name: "sail",
		detect: ["SAILCI"]
	},
	{
		name: "semaphore",
		detect: ["SEMAPHORE"],
		runId: ["SEMAPHORE_WORKFLOW_ID"],
		jobId: ["SEMAPHORE_JOB_ID"],
		sha: ["SEMAPHORE_GIT_SHA"],
		refName: ["SEMAPHORE_GIT_BRANCH"]
	},
	{
		name: "screwdriver",
		detect: ["SCREWDRIVER"],
		runId: ["SD_BUILD_ID"],
		jobId: ["SD_JOB_ID"],
		sha: ["SD_BUILD_SHA"]
	},
	{
		name: "shippable",
		detect: ["SHIPPABLE"]
	},
	{
		name: "solano",
		detect: ["TDDIUM"]
	},
	{
		name: "strider",
		detect: ["STRIDER"]
	},
	{
		name: "teamcity",
		detect: ["TEAMCITY_VERSION"],
		runId: ["BUILD_NUMBER"],
		sha: ["BUILD_VCS_NUMBER"]
	},
	{
		name: "travis",
		detect: ["TRAVIS"],
		runId: ["TRAVIS_BUILD_ID"],
		jobId: ["TRAVIS_JOB_ID"],
		sha: ["TRAVIS_COMMIT"],
		refName: ["TRAVIS_BRANCH"],
		os: ["TRAVIS_OS_NAME"],
		arch: ["TRAVIS_CPU_ARCH"]
	},
	{
		name: "vercel",
		detect: ["NOW_BUILDER"],
		sha: ["VERCEL_GIT_COMMIT_SHA"],
		refName: ["VERCEL_GIT_COMMIT_REF"]
	},
	{
		name: "appcenter",
		detect: ["APPCENTER_BUILD_ID"],
		runId: ["APPCENTER_BUILD_ID"],
		refName: ["APPCENTER_BRANCH"]
	},
	{
		name: "cleavr",
		detect: ["CLEAVR"]
	},
	{
		name: "edgeone-pages",
		detect: ["EO_PAGES_CI"]
	}
];
/**
* Every {@link CiName}, in detection order, with `generic` last: the literal set `RuntimeEnv.ci` decodes.
*
* @internal
*/
const ciNames = [...PROVIDERS.map((provider) => provider.name), "generic"];
const FALSY = /* @__PURE__ */ new Set([
	"false",
	"0",
	"off",
	"no"
]);
const isSet$1 = (env, key) => {
	const value = env[key];
	return value !== void 0 && !FALSY.has(value.toLowerCase());
};
const first = (env, keys) => {
	for (const key of keys ?? []) {
		const value = env[key];
		if (value !== void 0) return some(value);
	}
	return none$1();
};
/** The provider row whose detection variable is set, in detection order. */
const providerOf = (env) => PROVIDERS.find((provider) => provider.detect.some((key) => isSet$1(env, key)));
const noRun = {
	runId: none$1(),
	attempt: none$1(),
	jobId: none$1(),
	sha: none$1(),
	refName: none$1(),
	runner: none$1()
};
/**
* The CI this process runs in and its run coordinates, from one scan of the provider table: the first provider whose
* detection variable is set (GitHub Actions first, then std-env's order, a provider signal winning even under
* `CI=false`), else `generic` when `CI` or `CONTINUOUS_INTEGRATION` is set. A value is set unless it is `false`, `0`, `off` or `no` (any case): as in std-env
* otherwise, but `CI=false` is not CI, a deliberate departure so a user can turn CI output off. `ciRun` is `Some` exactly when `ci` is, with every coordinate the provider
* does not document (and every coordinate of `generic`) `None`. The record must be normalized.
*
* @internal
*/
const detectCiState = (env) => {
	const provider = providerOf(env);
	if (provider === void 0) return isSet$1(env, "CI") || isSet$1(env, "CONTINUOUS_INTEGRATION") ? {
		ci: some("generic"),
		ciRun: some(noRun)
	} : {
		ci: none$1(),
		ciRun: none$1()
	};
	const placeholders = provider.shaPlaceholders ?? [];
	return {
		ci: some(provider.name),
		ciRun: some({
			runId: first(env, provider.runId),
			attempt: first(env, provider.attempt),
			jobId: first(env, provider.jobId),
			sha: filter(first(env, provider.sha), (sha) => !placeholders.includes(sha)),
			refName: first(env, provider.refName),
			runner: map$3(first(env, provider.os), (os) => ({
				os,
				arch: first(env, provider.arch)
			}))
		})
	};
};
/**
* The variable names that decide whether a CI is present, and which: every provider's detection variables plus `CI`
* and `CONTINUOUS_INTEGRATION`. Read these first, then {@link ciCoordinateKeys} for the matched provider only.
*
* @internal
*/
const ciDetectKeys = [.../* @__PURE__ */ new Set([
	...PROVIDERS.flatMap((provider) => provider.detect),
	"CI",
	"CONTINUOUS_INTEGRATION"
])];
/**
* The variable names a matched provider's run coordinates are read from.
*
* @internal
*/
const ciCoordinateKeys = (provider) => [.../* @__PURE__ */ new Set([
	...provider.runId ?? [],
	...provider.attempt ?? [],
	...provider.jobId ?? [],
	...provider.sha ?? [],
	...provider.refName ?? [],
	...provider.os ?? [],
	...provider.arch ?? []
])];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/envRecord.js
/**
* Drop an absent or empty value from a plain record, so it carries non-empty values only: the normalisation
* {@link readEnv} applies to what it reads, for a record a caller already holds.
*
* @internal
*/
const normalizeEnv = (record) => Object.fromEntries(Object.entries(record).filter(([, value]) => value !== void 0 && value !== ""));
/**
* Read a fixed key set from the ambient `ConfigProvider` into a plain {@link Env} record.
*
* @remarks
* A key that is absent, or whose read fails for any reason, is left out of the record, so the record carries
* non-empty values only. An empty string is normalized to absent here, under every provider, including one built
* with `preserveEmptyStrings: true`, so `FORCE_COLOR=""` reads as unset whichever provider is ambient.
*
* @internal
*/
const readEnv = (keys) => forEach$1(keys, (key) => option(String$4(key)).pipe(orElseSucceed(() => none$1()), map$1((value) => [key, value]))).pipe(map$1((entries) => Object.fromEntries(entries.flatMap(([key, value]) => isSome(value) && value.value !== "" ? [[key, value.value]] : []))));
/**
* Whether a record-or-provider source is the `ConfigProvider`: a record's values are strings, so a function-valued
* `load` identifies a provider.
*
* @internal
*/
const isProvider = (source) => typeof source.load === "function";

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/colorDepth.js
const TERM_ENVS = /* @__PURE__ */ new Map([
	["eterm", "basic"],
	["cons25", "basic"],
	["console", "basic"],
	["cygwin", "basic"],
	["dtterm", "basic"],
	["gnome", "basic"],
	["hurd", "basic"],
	["jfbterm", "basic"],
	["konsole", "basic"],
	["kterm", "basic"],
	["mlterm", "basic"],
	["mosh", "truecolor"],
	["putty", "basic"],
	["st", "basic"],
	["rxvt-unicode-24bit", "truecolor"],
	["terminator", "truecolor"],
	["xterm-kitty", "truecolor"]
]);
const CI_ENVS = [
	["APPVEYOR", "256"],
	["BUILDKITE", "256"],
	["CIRCLECI", "truecolor"],
	["DRONE", "256"],
	["GITEA_ACTIONS", "truecolor"],
	["GITHUB_ACTIONS", "truecolor"],
	["GITLAB_CI", "256"],
	["TRAVIS", "256"]
];
const TERM_ENVS_REG_EXP = [
	/ansi/,
	/color/,
	/linux/,
	/direct/,
	/^con[0-9]*x[0-9]/,
	/^rxvt/,
	/^screen/,
	/^xterm/,
	/^vt100/,
	/^vt220/
];
const isSet = (value) => value !== void 0 && value !== "";
/**
* The table: Node's getColorDepth with the FORCE_COLOR branch and warning removed, and its win32 branch keyed on
* `OS=Windows_NT`.
*
* @remarks
* Node's win32 branch reads `process.platform` and the OS release: truecolor from Windows 10 build 14931, 256 colours
* from build 10586, 16 before. Here the environment is read only through `Config`, so `OS=Windows_NT`, which Windows
* sets system-wide and Git Bash keeps, stands in for the platform, and the branch gives truecolor. That approximates
* Node on Windows 10 build 14931 and later; an older build gets more colour than Node would give it.
*/
const fromTable = (env) => {
	if (isSet(env.NODE_DISABLE_COLORS) || isSet(env.NO_COLOR) || env.TERM === "dumb") return "none";
	if (env.OS === "Windows_NT") return "truecolor";
	if (env.TMUX) return "truecolor";
	if (env.TF_BUILD !== void 0 && env.AGENT_NAME !== void 0) return "basic";
	if (env.CI !== void 0) {
		for (const [name, level] of CI_ENVS) if (env[name] !== void 0) return level;
		if (env.CI_NAME === "codeship") return "256";
		return "none";
	}
	if (env.TEAMCITY_VERSION !== void 0) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(env.TEAMCITY_VERSION) ? "basic" : "none";
	switch (env.TERM_PROGRAM) {
		case "iTerm.app":
			if (!env.TERM_PROGRAM_VERSION || /^[0-2]\./.test(env.TERM_PROGRAM_VERSION)) return "256";
			return "truecolor";
		case "HyperTerm":
		case "MacTerm": return "truecolor";
		case "Apple_Terminal": return "256";
	}
	if (env.COLORTERM === "truecolor" || env.COLORTERM === "24bit") return "truecolor";
	if (env.TERM) {
		if (/truecolor/.test(env.TERM)) return "truecolor";
		if (/^xterm-256/.test(env.TERM)) return "256";
		const term = env.TERM.toLowerCase();
		const known = TERM_ENVS.get(term);
		if (known !== void 0) return known;
		if (TERM_ENVS_REG_EXP.some((re) => re.test(term))) return "basic";
	}
	if (env.COLORTERM) return "basic";
	return "none";
};
/**
* The colour level of one stream. `FORCE_COLOR`, when present, decides alone (it beats `NO_COLOR`, as in
* Node); otherwise a stream that is not a TTY has none; otherwise the terminal table decides, which gives a Windows
* terminal (`OS=Windows_NT`) truecolor unless colour is disabled.
*
* @internal
*/
const colorDepth = (env, isTTY) => {
	if (env.FORCE_COLOR !== void 0) switch (env.FORCE_COLOR) {
		case "":
		case "1":
		case "true": return "basic";
		case "2": return "256";
		case "3": return "truecolor";
		default: return "none";
	}
	if (!isTTY) return "none";
	return fromTable(env);
};
/**
* Every environment variable name {@link colorDepth} reads, including the CI provider table.
*
* @internal
*/
const colorKeys = [
	"FORCE_COLOR",
	"NO_COLOR",
	"NODE_DISABLE_COLORS",
	"OS",
	"TERM",
	"TMUX",
	"TF_BUILD",
	"AGENT_NAME",
	"CI",
	"CI_NAME",
	"TEAMCITY_VERSION",
	"TERM_PROGRAM",
	"TERM_PROGRAM_VERSION",
	"COLORTERM",
	...CI_ENVS.map(([name]) => name)
];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/osc8/env.js
const DEFAULT_FALSY = /* @__PURE__ */ new Set([
	"0",
	"false",
	"off",
	"no"
]);
/**
* Evaluate whether an env-var value should be considered truthy.
*
* @param value - The env-var value (commonly `process.env.SOMETHING`).
* @param spec - Which semantics to apply. Default: "default".
*/
const envIsTruthy = (value, spec = "default") => {
	if (value === void 0 || value === "") return false;
	if (spec === "no-color") return true;
	return !DEFAULT_FALSY.has(value.toLowerCase());
};

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/osc8/semver.js
const SEMVER_RE = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?/;
/**
* Compare two semver-like strings (`MAJOR[.MINOR[.PATCH]]`). Prerelease tags
* (e.g. `-beta`, `-rc.1`) are stripped and ignored. Malformed inputs are
* treated as equal — this is a permissive helper, not a strict parser.
*
* @returns negative if `a` is less than `b`, positive if `a` is greater than `b`, 0 if equal or malformed.
*/
const compareSemver = (a, b) => {
	const parsed = (s) => {
		const m = SEMVER_RE.exec(s);
		if (!m) return null;
		return [
			Number(m[1] ?? 0),
			Number(m[2] ?? 0),
			Number(m[3] ?? 0)
		];
	};
	const aa = parsed(a);
	const bb = parsed(b);
	if (!aa || !bb) return 0;
	for (let i = 0; i < 3; i++) {
		const diff = (aa[i] ?? 0) - (bb[i] ?? 0);
		if (diff !== 0) return diff;
	}
	return 0;
};
/**
* Parse a VTE_VERSION env value. VTE encodes versions as
* `MAJOR * 10000 + MINOR * 100 + PATCH`. So `5202` means `0.52.2`.
*/
const parseVteVersion = (raw) => {
	if (!raw) return null;
	const n = Number.parseInt(raw, 10);
	if (!Number.isFinite(n) || n < 0) return null;
	return `${Math.floor(n / 1e4)}.${Math.floor(n % 1e4 / 100)}.${n % 100}`;
};
/**
* Parse a KONSOLE_VERSION env value. Konsole uses calendar versioning
* packed identically to VTE: `YY * 10000 + MM * 100 + PATCH`.
*/
const parseKonsoleVersion = parseVteVersion;

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/osc8/terminals.js
const NO_CAPS = {
	params: false,
	fileUrls: false,
	fileUrlsRemoteUnsafe: false
};
const TERMINALS = [
	{
		name: "iTerm.app",
		identify: (env) => env.TERM_PROGRAM === "iTerm.app" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: "3.1.0",
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Apple_Terminal",
		identify: (env) => env.TERM_PROGRAM === "Apple_Terminal" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: false,
		minVersion: null,
		capabilities: NO_CAPS
	},
	{
		name: "VTE",
		identify: (env) => env.VTE_VERSION ? {
			version: parseVteVersion(env.VTE_VERSION),
			rawIdentifier: env.VTE_VERSION
		} : null,
		supported: true,
		minVersion: "0.50.0",
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Konsole",
		identify: (env) => env.KONSOLE_VERSION ? {
			version: parseKonsoleVersion(env.KONSOLE_VERSION),
			rawIdentifier: env.KONSOLE_VERSION
		} : null,
		supported: true,
		minVersion: "22.4.0",
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "WezTerm",
		identify: (env) => env.TERM_PROGRAM === "WezTerm" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "kitty",
		identify: (env) => {
			if (env.TERM === "xterm-kitty") return {
				version: null,
				rawIdentifier: env.TERM
			};
			if (env.KITTY_WINDOW_ID) return {
				version: null,
				rawIdentifier: env.KITTY_WINDOW_ID
			};
			return null;
		},
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "vscode",
		identify: (env) => env.TERM_PROGRAM === "vscode" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: "1.71.0",
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: true
		}
	},
	{
		name: "Hyper",
		identify: (env) => env.TERM_PROGRAM === "Hyper" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: "3.0.0",
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "mintty",
		identify: (env) => env.TERM_PROGRAM === "mintty" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: "3.6.0",
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "WindowsTerminal",
		identify: (env) => env.WT_SESSION ? {
			version: null,
			rawIdentifier: env.WT_SESSION
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Alacritty",
		identify: (env) => env.TERM === "alacritty" ? {
			version: null,
			rawIdentifier: env.TERM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Ghostty",
		identify: (env) => env.TERM_PROGRAM === "ghostty" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "JediTerm",
		identify: (env) => env.TERMINAL_EMULATOR === "JetBrains-JediTerm" ? {
			version: null,
			rawIdentifier: env.TERMINAL_EMULATOR
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Tabby",
		identify: (env) => env.TERM_PROGRAM === "Tabby" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Foot",
		identify: (env) => env.TERM === "foot" || env.TERM === "foot-extra" ? {
			version: null,
			rawIdentifier: env.TERM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Rio",
		identify: (env) => env.TERM_PROGRAM === "rio" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Contour",
		identify: (env) => env.TERMINAL_NAME === "contour" ? {
			version: null,
			rawIdentifier: env.TERMINAL_NAME
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: true,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "ConEmu",
		identify: (env) => env.ConEmuPID ? {
			version: null,
			rawIdentifier: env.ConEmuPID
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "WarpTerminal",
		identify: (env) => env.TERM_PROGRAM === "WarpTerminal" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "WaveTerminal",
		identify: (env) => env.TERM_PROGRAM === "WaveTerminal" ? {
			version: env.TERM_PROGRAM_VERSION ?? null,
			rawIdentifier: env.TERM_PROGRAM
		} : null,
		supported: true,
		minVersion: null,
		capabilities: {
			params: false,
			fileUrls: true,
			fileUrlsRemoteUnsafe: false
		}
	},
	{
		name: "Terminology",
		identify: (env) => env.TERMINOLOGY === "1" ? {
			version: null,
			rawIdentifier: env.TERMINOLOGY
		} : null,
		supported: false,
		minVersion: null,
		capabilities: NO_CAPS
	}
];
/**
* Find the first allowlist entry whose `identify()` returns non-null.
*/
const lookupTerminal = (env) => {
	for (const entry of TERMINALS) {
		const id = entry.identify(env);
		if (id) return {
			entry,
			identify: id
		};
	}
	return null;
};

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/osc8/wrappers.js
/**
* Detect a multiplexer wrapper from the env. Conservative — `passesThrough`
* is always `false` because we cannot verify version or config without
* spawning a subprocess, which this package never does.
*
* Users who know their tmux ≥ 3.4 has `set -g allow-passthrough on` can
* opt back in via FORCE_HYPERLINK=1.
*/
const detectWrapper = (env) => {
	if (env.TMUX) return {
		name: "tmux",
		passesThrough: false
	};
	if (env.STY) return {
		name: "screen",
		passesThrough: false
	};
	return null;
};

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/osc8/detect.js
const explanationFor = (reason, terminal, terminalVersion, wrapper) => {
	switch (reason) {
		case "force-env": return "FORCE_HYPERLINK env var is set";
		case "no-hyperlink-env": return "NO_HYPERLINK env var is set";
		case "no-color-env": return "NO_COLOR env var is set";
		case "not-a-tty": return "stdout is not a TTY";
		case "wrapper-strips": return `inside ${wrapper?.name ?? "wrapper"}; passthrough not verifiable without subprocess`;
		case "terminal-known-supported": return `detected ${terminal}${terminalVersion ? ` ${terminalVersion}` : ""}`;
		case "terminal-known-unsupported": return `detected ${terminal}; terminal does not support OSC8`;
		case "terminal-known-too-old": return `detected ${terminal} ${terminalVersion ?? ""}; below minimum version`;
		case "terminal-unknown": return "no identifying signal matched";
	}
};
/**
* Run the 7-rule precedence ladder for a single stream's TTY state.
* Shared by stdout and stderr so the two paths cannot drift.
*/
const evaluateGate = (isTTY, force, noHyperlink, noColor, wrapper, match) => {
	if (force) return {
		supported: true,
		reason: "force-env",
		override: "force-hyperlink"
	};
	if (noHyperlink) return {
		supported: false,
		reason: "no-hyperlink-env",
		override: "no-hyperlink"
	};
	if (noColor) return {
		supported: false,
		reason: "no-color-env",
		override: "no-color"
	};
	if (!isTTY) return {
		supported: false,
		reason: "not-a-tty",
		override: null
	};
	if (wrapper) return {
		supported: false,
		reason: "wrapper-strips",
		override: null
	};
	if (!match) return {
		supported: false,
		reason: "terminal-unknown",
		override: null
	};
	if (!match.entry.supported) return {
		supported: false,
		reason: "terminal-known-unsupported",
		override: null
	};
	if (match.entry.minVersion && (match.identify.version === null || compareSemver(match.identify.version, match.entry.minVersion) < 0)) return {
		supported: false,
		reason: "terminal-known-too-old",
		override: null
	};
	return {
		supported: true,
		reason: "terminal-known-supported",
		override: null
	};
};
/**
* Determine OSC8 support from a process snapshot. Pure: same input ⇒ same
* output.
*/
const detect = (snap) => {
	const { env, isStdoutTTY, isStderrTTY } = snap;
	const wrapper = detectWrapper(env);
	const force = envIsTruthy(env.FORCE_HYPERLINK);
	const noHyperlink = envIsTruthy(env.NO_HYPERLINK);
	const noColor = envIsTruthy(env.NO_COLOR, "no-color");
	const match = lookupTerminal(env);
	const terminal = match?.entry.name ?? null;
	const terminalRaw = match?.identify.rawIdentifier ?? null;
	const terminalVersion = match?.identify.version ?? null;
	const stdout = evaluateGate(isStdoutTTY, force, noHyperlink, noColor, wrapper, match);
	const stderr = evaluateGate(isStderrTTY, force, noHyperlink, noColor, wrapper, match);
	const capabilities = match?.entry.capabilities ?? NO_CAPS;
	return {
		supported: stdout.supported,
		supportedForStderr: stderr.supported,
		reason: stdout.reason,
		explanation: explanationFor(stdout.reason, terminal, terminalVersion, wrapper),
		terminal,
		terminalRaw,
		terminalVersion,
		wrapper,
		isStdoutTTY,
		isStderrTTY,
		override: stdout.override,
		capabilities
	};
};
/**
* Project {@link detect} onto {@link Osc8Detection}: `supported` becomes
* `stdout`, `supportedForStderr` becomes `stderr`, and the terminal name and
* version become an `Option`.
*/
const detectOsc8 = (env, isStdoutTTY, isStderrTTY) => {
	const info = detect({
		env,
		isStdoutTTY,
		isStderrTTY
	});
	return {
		stdout: info.supported,
		stderr: info.supportedForStderr,
		terminal: map$3(fromNullishOr(info.terminal), (name) => ({
			name,
			version: fromNullishOr(info.terminalVersion)
		}))
	};
};
/**
* Every environment variable name the ported detectors read. A caller that
* builds an {@link Env} from `Config` reads exactly these keys.
*/
const terminalKeys = [
	"FORCE_HYPERLINK",
	"NO_HYPERLINK",
	"NO_COLOR",
	"TMUX",
	"STY",
	"TERM",
	"TERM_PROGRAM",
	"TERM_PROGRAM_VERSION",
	"VTE_VERSION",
	"KONSOLE_VERSION",
	"WT_SESSION",
	"KITTY_WINDOW_ID",
	"TERMINAL_EMULATOR",
	"TERMINAL_NAME",
	"ConEmuPID",
	"TERMINOLOGY"
];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/session.js
/**
* The session sources, in priority order, each with the one variable that carries its id. A multiplexer comes first:
* its pane outlives the terminal window it is attached to.
*
* @internal
*/
const SESSION_RULES = [
	["tmux", "TMUX_PANE"],
	["screen", "STY"],
	["windows-terminal", "WT_SESSION"],
	["wezterm", "WEZTERM_PANE"],
	["kitty", "KITTY_WINDOW_ID"],
	["term-session", "TERM_SESSION_ID"]
];
/**
* The multiplexer the process runs inside, with its variable's raw value: `TMUX` (socket path, server pid and session
* index, unparsed) before `STY`.
*
* @internal
*/
const detectMultiplexer = (env) => {
	if (env.TMUX !== void 0) return some({
		name: "tmux",
		value: env.TMUX
	});
	if (env.STY !== void 0) return some({
		name: "screen",
		value: env.STY
	});
	return none$1();
};
/**
* The first session source in {@link SESSION_RULES} whose variable is set, with the variable's name and raw value.
*
* @internal
*/
const detectSession = (env) => {
	for (const [source, variable] of SESSION_RULES) {
		const id = env[variable];
		if (id !== void 0) return some({
			source,
			variable,
			id,
			multiplexer: detectMultiplexer(env)
		});
	}
	return none$1();
};
/** No `TERM_PROGRAM` pair: both halves unset. */
const noTermProgram = {
	name: none$1(),
	version: none$1()
};
/**
* `TERM_PROGRAM` and `TERM_PROGRAM_VERSION`, verbatim and independent of each other.
*
* @internal
*/
const detectTermProgram = (env) => ({
	name: fromNullishOr(env.TERM_PROGRAM),
	version: fromNullishOr(env.TERM_PROGRAM_VERSION)
});
/**
* Every environment variable name the session and term-program detectors read.
*
* @internal
*/
const sessionKeys = [
	...SESSION_RULES.map(([, variable]) => variable),
	"TMUX",
	"TERM_PROGRAM",
	"TERM_PROGRAM_VERSION"
];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/internal/keys.js
/**
* The variables a `RuntimeEnv` snapshot reads up front: the agent, CI detection, session and terminal key lists,
* without duplicates. The matched CI provider's run coordinates are read after, by `ciCoordinateKeys`.
*
* @internal
*/
const runtimeKeys = [.../* @__PURE__ */ new Set([
	...agentKeys,
	...agentSessionKeys,
	...ciDetectKeys,
	...sessionKeys,
	...terminalKeys
])];
/**
* The variables `TerminalEnv` reads: the colour and terminal detectors' keys and `COLUMNS`, without duplicates.
*
* @internal
*/
const terminalEnvKeys = [.../* @__PURE__ */ new Set([
	...colorKeys,
	...terminalKeys,
	"COLUMNS"
])];

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/RuntimeEnv.js
/**
* An `Option` field that encodes `None` as `null` and decodes when its key is absent, so a persisted snapshot keeps
* decoding after a field is added.
*/
const optionField = (schema) => OptionFromNullOr(schema).pipe(withDecodingDefaultTypeKey(succeed$1(none$1())));
/**
* A field added after 0.1.0: an {@link optionField} that also defaults to `None` in `make`, so a caller written
* against an older field set keeps constructing.
*/
const addedOptionField = (schema) => optionField(schema).pipe(withConstructorDefault(succeed$1(none$1())));
const TerminalSessionSchema = Struct({
	source: Literals(SESSION_RULES.map(([source]) => source)),
	variable: String$3,
	id: String$3,
	multiplexer: optionField(Struct({
		name: Literals(["tmux", "screen"]),
		value: String$3
	}))
});
const AgentSessionSchema = Struct({
	source: Literals(AGENT_SESSION_RULES.map(([source]) => source)),
	variable: String$3,
	id: String$3
});
const AgentHostSchema = Struct({
	name: String$3,
	session: optionField(Struct({
		variable: String$3,
		id: String$3
	}))
});
const CiRunSchema = Struct({
	runId: optionField(String$3),
	attempt: optionField(String$3),
	jobId: optionField(String$3),
	sha: optionField(String$3),
	refName: optionField(String$3),
	runner: optionField(Struct({
		os: String$3,
		arch: optionField(String$3)
	}))
});
const TermProgramSchema = Struct({
	name: optionField(String$3),
	version: optionField(String$3)
});
/**
* A snapshot of who is running the program: the agent and its session, the CI and its run, the terminal, and the
* terminal session.
*
* @remarks
* Each field is an `Option` in memory and `null` when absent on the wire, so the snapshot persists as plain JSON
* through `Schema.fromJsonString(RuntimeEnv)`. Every field decodes when its key is absent, so a persisted snapshot
* keeps decoding after a field is added. Built from `Config` only (no stream is consulted), so it is safe inside a
* stdio MCP server.
*
* @public
*/
var RuntimeEnv = class RuntimeEnv extends Class("@effected/env/RuntimeEnv")({
	/**
	* The AI agent running the process, as its family (`claude` for Claude Code, whatever `AI_AGENT` says it is
	* beyond that), or `None`.
	*/
	agent: optionField(String$3),
	/**
	* The CI the process runs in: {@link CiName}, so a consumer can match it exhaustively, or `None`.
	*
	* @remarks
	* Unlike std-env, a detection variable (`CI` or a provider's own) set to `false`, `0`, `off` or `no` (any case)
	* reads as unset, so a user can set `CI=false` to get interactive output back.
	*/
	ci: optionField(Literals(ciNames)),
	/** The identified terminal program and its version when it exposes one, or `None`. */
	terminal: optionField(Struct({
		name: String$3,
		version: optionField(String$3)
	})),
	/** The terminal or multiplexer session: see {@link TerminalSession}. Defaults to `None` in `make`. */
	session: addedOptionField(TerminalSessionSchema),
	/** The coordinates of the CI run: see {@link CiRun}. Defaults to `None` in `make`. */
	ciRun: addedOptionField(CiRunSchema),
	/**
	* The raw `TERM_PROGRAM` pair: see {@link TermProgram}. Both halves default to `None`, when the key is absent on
	* decode and in `make`.
	*/
	termProgram: TermProgramSchema.pipe(withDecodingDefaultTypeKey(succeed$1(noTermProgram)), withConstructorDefault(succeed$1(noTermProgram))),
	/**
	* The agent session: see {@link AgentSession}. `None` when no agent is detected, or its host exported no session
	* id. Defaults to `None` in `make`.
	*/
	agentSession: addedOptionField(AgentSessionSchema),
	/**
	* Every agent host whose markers are present: see {@link AgentHost}. The first entry is `agent`; the rest follow
	* the detection table's order. Empty when no agent is detected, when the key is absent on decode, and in `make`.
	*
	* @remarks
	* More than one entry means one agent host started another, and the environment does not record which one is
	* inner: each host overwrites its own variables and leaves every other host's in place, so `agent` is a guess
	* there (`AI_AGENT` wins, and only Claude Code sets it). `InnermostAgent` settles it from the process tree.
	*/
	agents: ArraySchema(AgentHostSchema).pipe(withDecodingDefaultTypeKey(succeed$1([])), withConstructorDefault(succeed$1([])))
}) {
	/**
	* The snapshot of an environment record, as a pure function: no `Config`, no `process`, no service.
	*
	* @remarks
	* It is what {@link CurrentRuntimeEnv.layer} computes from the variables it reads, so the two agree on the same
	* record. An `undefined` or empty value reads as unset, under every caller. Use it where a service is in the
	* way: a long-lived host that holds its own environment record, or a renderer with no Effect context.
	*
	* @param env - variable name to value
	*/
	static fromRecord(env) {
		const clean = normalizeEnv(env);
		const agent = detectAgent(clean);
		return RuntimeEnv.make({
			agent,
			agentSession: detectAgentSession(clean, agent),
			agents: detectAgents(clean).map((name) => ({
				name,
				session: sessionOf(clean, name)
			})),
			...detectCiState(clean),
			terminal: detectOsc8(clean, false, false).terminal,
			session: detectSession(clean),
			termProgram: detectTermProgram(clean)
		});
	}
};
/**
* Reads the keys every detector needs, then only the matched CI provider's run coordinates: about sixty
* configuration reads instead of every provider's.
*/
const readRuntimeEnv = gen(function* () {
	const base = yield* readEnv(runtimeKeys);
	const provider = providerOf(base);
	return provider === void 0 ? base : {
		...base,
		...yield* readEnv(ciCoordinateKeys(provider))
	};
});
/**
* The {@link RuntimeEnv} of the running process, as a service.
*
* @remarks
* The service's whole shape is one immutable value, so it is provided with `Layer.succeed` rather than mocked.
* `layer` reads the ambient `ConfigProvider` once when it is built; `layerTest` is the only way a test changes the
* environment.
*
* @example
* ```ts
* import { CurrentRuntimeEnv } from "@effected/env"
* import { Effect, Option } from "effect"
*
* const program = Effect.gen(function* () {
* 	const env = yield* CurrentRuntimeEnv
* 	return Option.getOrElse(env.agent, () => "no agent")
* }).pipe(Effect.provide(CurrentRuntimeEnv.layerTest({ agent: Option.some("claude") })))
* ```
*
* @public
*/
var CurrentRuntimeEnv = class CurrentRuntimeEnv extends Service()("@effected/env/CurrentRuntimeEnv") {
	/**
	* Reads the environment through `Config` once, when the layer is built. Requires nothing: the provider is read
	* from the ambient `ConfigProvider`.
	*
	* @remarks
	* Two things make this a frozen read, and a long-lived host (an MCP server, a watch-mode runner) trips on both.
	* Core's default `ConfigProvider.fromEnv()` snapshots `process.env` once per process, so a change after the
	* first read is never seen; and this is one static layer, memoized by reference, so two consumers that provide
	* different providers in one graph share the first snapshot. Use {@link CurrentRuntimeEnv.layerFrom}, which is
	* a fresh layer per call and per use, or provide a fresh `ConfigProvider` for every read.
	*/
	static layer = effect(this, map$1(readRuntimeEnv, (env) => RuntimeEnv.fromRecord(env)));
	/**
	* A snapshot of an explicit source: an environment record, or a `ConfigProvider` read instead of the ambient
	* one.
	*
	* @remarks
	* Each call returns a new layer, and the layer is `Layer.fresh`, so it is built again for every use rather
	* than shared through the build's memo: two calls with different sources in one graph see different values,
	* and a provider is read again each time the layer is used. A record is read when the layer is built, never
	* at the call.
	*
	* @param source - a variable-name-to-value record, or a `ConfigProvider`
	*/
	static layerFrom = (source) => fresh(effect(CurrentRuntimeEnv, isProvider(source) ? map$1(readRuntimeEnv.pipe(provideService(ConfigProvider, source)), (env) => RuntimeEnv.fromRecord(env)) : sync(() => RuntimeEnv.fromRecord(source))));
	/**
	* A fixed snapshot that never touches `Config`: every field is `None` unless `overrides` sets it.
	*
	* @param overrides - the fields to set
	*/
	static layerTest = (overrides = {}) => succeed$2(CurrentRuntimeEnv, RuntimeEnv.make({
		agent: none$1(),
		ci: none$1(),
		terminal: none$1(),
		...overrides
	}));
};

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/Audience.js
const KINDS = [
	"human",
	"agent",
	"ci"
];
/**
* Who the output is for, decided once.
*
* @remarks
* Precedence: a valid override environment variable, then an agent, then CI, then a human, so an agent inside a
* CI job gets agent output. A human typing a command inside an agent-detected shell is still detected as an
* agent, never refused: the override variable flips it back. The shape is one immutable value, so the service is
* provided with `Layer.succeed` and there is no `Layer.mock` to reach for.
*
* @example
* ```ts
* import { Audience, CurrentRuntimeEnv } from "@effected/env"
* import { Effect, Layer } from "effect"
*
* const AudienceLive = Audience.layer({ envVar: "MYTOOL_AUDIENCE" }).pipe(Layer.provide(CurrentRuntimeEnv.layer))
*
* const program = Effect.gen(function* () {
* 	const { kind, source } = yield* Audience
* 	return `${kind} (${source})`
* }).pipe(Effect.provide(AudienceLive))
* ```
*
* @public
*/
var Audience = class Audience extends Service()("@effected/env/Audience") {
	/**
	* Decide the audience from `CurrentRuntimeEnv`, and from the override variable named by `options.envVar`.
	*
	* @remarks
	* The variable is read through `Config`, lower-cased and matched against `human`, `agent` and `ci`. An empty
	* or absent variable is unset. An invalid value logs one warning through `Effect.logWarning` and falls back to
	* detection; it never fails the run. That warning is once per layer build, so building the layer a second time
	* warns again. The warning goes through `Effect.logWarning`, and Effect's default logger writes to stdout unless
	* `References.LogToStderr` is set: an MCP server or any stdio-sensitive host must route logs to stderr (the `cli`
	* package's `CliLogger` does). Without `options.envVar` the audience is always detected. A layer-returning function
	* mints a fresh layer per call: call it once and bind the result to a constant.
	*
	* @param options - `envVar` names the override variable
	*/
	static layer(options) {
		return effect(Audience, gen(function* () {
			const runtimeEnv = yield* CurrentRuntimeEnv;
			const detected = {
				kind: Audience.detect(runtimeEnv),
				source: "detected"
			};
			const envVar = options?.envVar;
			if (envVar === void 0) return detected;
			const raw = yield* option(String$4(envVar)).pipe(orElseSucceed(() => none$1()));
			if (isNone(raw) || raw.value === "") return detected;
			const value = raw.value.toLowerCase();
			const kind = KINDS.find((candidate) => candidate === value);
			if (kind !== void 0) return {
				kind,
				source: "override"
			};
			yield* logWarning(`${envVar}=${raw.value} is not one of ${KINDS.join("|")}; ignoring it`);
			return detected;
		}));
	}
	/**
	* A fixed audience that touches neither `CurrentRuntimeEnv` nor `Config`.
	*
	* @remarks
	* `source` defaults to `override`, since a test that fixes the kind has decided it. Pass `detected` to test a
	* layer stacked on top, such as a CLI flag that only applies when the environment variable did not decide, or
	* `flag` to test a consumer of that layer's result.
	*
	* @param kind - the audience to fix
	* @param source - what decided it: `override` (the default), `detected`, or `flag`
	*/
	static layerTest = (kind, source = "override") => succeed$2(Audience, {
		kind,
		source
	});
	/**
	* The audience a {@link RuntimeEnv} implies, ignoring any override: an agent, else CI, else a human.
	*
	* @param env - the runtime snapshot to decide from
	*/
	static detect = (env) => isSome(env.agent) ? "agent" : isSome(env.ci) ? "ci" : "human";
};

// ../../node_modules/.pnpm/@effected+env@0.16.1_effect@4.2.2/node_modules/@effected/env/TerminalEnv.js
const make$1 = (env, isTTY, columns) => {
	const links = detectOsc8(env, isTTY.stdout, isTTY.stderr);
	const fromEnv = /^\d+$/.test(env.COLUMNS ?? "") ? Number(env.COLUMNS) : 0;
	return {
		stdinIsTerminal: isTTY.stdin,
		stdout: {
			isTerminal: isTTY.stdout,
			color: colorDepth(env, isTTY.stdout),
			hyperlinks: links.stdout,
			columns
		},
		stderr: {
			isTerminal: isTTY.stderr,
			color: colorDepth(env, isTTY.stderr),
			hyperlinks: links.stderr,
			columns
		},
		width: (fallback = 80) => getOrElse(columns, () => fromEnv || fallback)
	};
};
/** Read the TTY facts from `Stdio` and the environment from `Config`, with the width the caller already knows. */
const snapshot = (options, columns) => gen(function* () {
	const stdio = yield* Stdio;
	const stdin = yield* stdio.stdinIsTerminal;
	const stdout = yield* stdio.stdoutIsTerminal;
	const stderr = yield* options?.stderrIsTerminal ?? stdio.stderrIsTerminal;
	const env = yield* readEnv(terminalEnvKeys);
	return make$1(env, {
		stdin,
		stdout,
		stderr
	}, columns);
});
/** The quiet terminal {@link TerminalEnv.layerTest} starts from: not a terminal, no colour, no links, no width. */
const quiet = {
	isTerminal: false,
	color: "none",
	hyperlinks: false,
	columns: none$1()
};
/**
* What the terminal can do: per-stream colour level, hyperlink support and columns, and the width to lay out at.
*
* @remarks
* `layer` reads the environment through `Config` and the TTY state through `Stdio` and `Terminal` once, when it
* is built. `layerTest` is the only way a test changes it, and defaults to a quiet terminal so a test opts into
* colour. `colorLevel` needs `Stdio` alone, so a caller that only decides colour never requires `Terminal`.
*
* @example
* ```ts
* import { TerminalEnv } from "@effected/env"
* import { Effect, Option } from "effect"
*
* const program = Effect.gen(function* () {
* 	const terminal = yield* TerminalEnv
* 	return { color: terminal.stdout.color, width: terminal.width() }
* }).pipe(Effect.provide(TerminalEnv.layerTest({ stdout: { color: "256", columns: Option.some(100) } })))
* ```
*
* @public
*/
var TerminalEnv = class TerminalEnv extends Service()("@effected/env/TerminalEnv") {
	/**
	* Build the snapshot from `Stdio`, `Terminal` and the ambient `ConfigProvider`.
	*
	* @remarks
	* Every stream's terminal check comes from `Stdio`; `options.stderrIsTerminal` replaces stderr's alone.
	* A layer-returning function mints a fresh layer per call: call it once and bind the result to a constant.
	*
	* @param options - `stderrIsTerminal` overrides the stderr TTY check
	*/
	static layer(options) {
		return effect(TerminalEnv, gen(function* () {
			const width = yield* (yield* Terminal).columns;
			return yield* snapshot(options, width > 0 ? some(width) : none$1());
		}));
	}
	/**
	* The snapshot from `Stdio` and the ambient `ConfigProvider` alone: it never requires or builds `Terminal`, and
	* reports no columns.
	*
	* @remarks
	* Everything else is what {@link TerminalEnv.layer} reports: the TTY facts come from `Stdio`, the colour and
	* hyperlink decisions from the environment, and `width()` falls back to `COLUMNS`, then the fallback, since no
	* terminal width is known. Use it where building the platform `Terminal` has a cost, for example a long-lived
	* host, where `NodeTerminal` listens on `process.stdin`. A layer-returning function mints a fresh layer per
	* call: call it once and bind the result to a constant.
	*
	* @param options - `stderrIsTerminal` overrides the stderr TTY check
	*/
	static layerStdio(options) {
		return effect(TerminalEnv, snapshot(options, none$1()));
	}
	/**
	* A fixed snapshot that touches neither `Stdio`, `Terminal` nor `Config`. Everything is quiet unless a field of
	* `partial` sets it.
	*
	* @param partial - the fields to set; `stdout` and `stderr` are merged over the quiet stream
	*/
	static layerTest = (partial) => {
		const stdout = {
			...quiet,
			...partial?.stdout
		};
		return succeed$2(TerminalEnv, {
			stdinIsTerminal: partial?.stdinIsTerminal ?? false,
			stdout,
			stderr: {
				...quiet,
				...partial?.stderr
			},
			width: (fallback = 80) => getOrElse(stdout.columns, () => fallback)
		});
	};
	/**
	* The colour level of a stream, as a pure function of an environment record and whether the stream is a terminal:
	* no `Config`, no `Stdio`, no service.
	*
	* @remarks
	* It is the rule {@link TerminalEnv.layer} applies to each stream, so the two agree on the same record. A
	* `FORCE_COLOR` that is present decides alone and beats `NO_COLOR` (`1` or `true` is `basic`, `2` is `256`, `3` is
	* `truecolor`, anything else is `none`); otherwise a stream that is not a terminal has none, and a terminal is
	* decided by `NODE_DISABLE_COLORS`, `NO_COLOR`, `TERM=dumb` and the terminal table. An `undefined` or empty value
	* reads as unset, as the layer reads it. Use it where a service is in the way: synchronous code that decides
	* whether to colour a log, with the TTY fact it already holds.
	*
	* @example
	* ```ts
	* import { TerminalEnv } from "@effected/env"
	*
	* const level = TerminalEnv.colorLevelFrom({ TERM: "xterm-256color" }, true) // "256"
	* ```
	*
	* @param env - variable name to value
	* @param isTTY - whether the stream is attached to a terminal
	*/
	static colorLevelFrom(env, isTTY) {
		return colorDepth(normalizeEnv(env), isTTY);
	}
	/**
	* Core's `TerminalCapabilities` value for a terminal snapshot, as a pure function.
	*
	* @remarks
	* `canColor` is stdout's colour level under the kit's rule (see {@link TerminalEnv.colorLevelFrom}): it is not
	* `none`. That rule differs from core's own detection in two places: a present `FORCE_COLOR` beats `NO_COLOR`, as in
	* Node, and the terminal table can answer `none` for a terminal it does not know. `canAnimate` is stdout being a
	* terminal, and `canPrompt` is stdin and stdout both being terminals. A `TERM` of `dumb` clears both, as it does in
	* core: a terminal that cannot move the cursor can neither redraw a frame nor a prompt. It leaves `canColor` to the
	* colour rule, where a `FORCE_COLOR` still wins.
	*
	* The snapshot does not carry `TERM`, so it is passed alongside. This package installs no layer for core's
	* reference: `effect/cli` exports it only through its barrel, and a value import here would load that barrel for
	* every consumer of this package. `@effected/cli-kit`'s `CliEnv.layer` installs it, reading `TERM` through `Config`.
	*
	* @param terminal - the terminal snapshot
	* @param term - the value of `TERM`, or `undefined` when it is unset
	*/
	static capabilities(terminal, term) {
		const cursor = term !== "dumb";
		return {
			canColor: terminal.stdout.color !== "none",
			canAnimate: cursor && terminal.stdout.isTerminal,
			canPrompt: cursor && terminal.stdinIsTerminal && terminal.stdout.isTerminal
		};
	}
	/**
	* The colour level of a stream.
	*
	* @remarks
	* An ambient `TerminalEnv`, when one is provided, answers with its stdout colour, so a test that fixes the
	* terminal with `layerTest` also fixes this. Without one it is decided from `Config` and `Stdio` alone. It
	* requires only `Stdio`, never `Terminal` or `TerminalEnv`, so a caller that only decides colour (a CLI's
	* output formatter) keeps a `Stdio`-only requirement.
	*
	* @param _stream - the stream to decide for; only `stdout` is offered, the stream an output formatter paints
	*/
	static colorLevel(_stream) {
		return gen(function* () {
			const ambient = yield* serviceOption(TerminalEnv);
			if (isSome(ambient)) return ambient.value.stdout.color;
			const isTTY = yield* (yield* Stdio).stdoutIsTerminal;
			return colorDepth(yield* readEnv(colorKeys), isTTY);
		});
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/cli/internal/ansi.js
/**
* Internal ANSI escape sequence helpers used by the unstable CLI rendering
* implementation. This module centralizes the control codes for text styling,
* cursor movement, line erasing, and terminal notifications so renderers can
* compose terminal output without scattering raw escape sequences throughout
* the CLI internals.
*
* The helpers deliberately work with plain strings because terminal rendering
* is sensitive to ordering: style codes must be reset after annotated text,
* cursor operations must account for one-based terminal coordinates, and line
* clearing usually needs to preserve the cursor position expected by the next
* frame.
*/
const ESC$2 = "\x1B[";
const BEL = "\x07";
const SEP = ";";
/**
* @internal
*/
const reset = `${ESC$2}0m`;
/**
* @internal
*/
const bold = `${ESC$2}1m`;
/**
* @internal
*/
const italicized = `${ESC$2}3m`;
/**
* @internal
*/
const underlined = `${ESC$2}4m`;
/**
* @internal
*/
const strikethrough = `${ESC$2}9m`;
/**
* @internal
*/
const cursorShow = `${ESC$2}?25h`;
/**
* @internal
*/
const cursorHide = `${ESC$2}?25l`;
/**
* @internal
*/
const cursorLeft = `${ESC$2}G`;
/**
* @internal
*/
const cursorSavePosition = `${ESC$2}s`;
/**
* @internal
*/
const cursorRestorePosition = `${ESC$2}u`;
/**
* @internal
*/
const eraseLine = `${ESC$2}2K`;
/**
* @internal
*/
const beep = BEL;
/**
* @internal
*/
const red = `${ESC$2}31m`;
/**
* @internal
*/
const green = `${ESC$2}32m`;
/**
* @internal
*/
const magenta = `${ESC$2}35m`;
/**
* @internal
*/
const white = `${ESC$2}37m`;
/**
* @internal
*/
const blackBright = `${ESC$2}90m`;
/**
* @internal
*/
const cyanBright = `${ESC$2}96m`;
/**
* Wraps `text` in the given styles followed by a reset. When `colors` is
* `false` the text is returned unchanged, so callers gate color and style
* escapes in one place while cursor and erase controls stay untouched.
*
* @internal
*/
const annotate = (colors, text, ...styles) => {
	if (!colors) return text;
	return `${styles.flat().join("")}${text}${reset}`;
};
/**
* Detects whether CLI output should use color and style escapes: stdout must
* be a TTY and `NO_COLOR` must be unset or empty.
*
* @internal
*/
const detectColors = () => {
	const globalProcess = globalThis.process;
	return typeof globalProcess === "object" && globalProcess !== null && typeof globalProcess.stdout === "object" && globalProcess.stdout !== null && globalProcess.stdout.isTTY === true && !globalProcess.env?.NO_COLOR;
};
const combine = (...styles) => styles;
/**
* @internal
*/
const cursorTo = (column, row) => {
	if (row === void 0) return `${ESC$2}${Math.max(column + 1, 0)}G`;
	return `${ESC$2}${row + 1}${SEP}${Math.max(column + 1, 0)}H`;
};
/**
* @internal
*/
const cursorDown = (lines = 1) => {
	return `${ESC$2}${lines}B`;
};
/**
* @internal
*/
const cursorMove = (column, row = 0) => {
	let command = "";
	if (row < 0) command += `${ESC$2}${-row}A`;
	if (row > 0) command += `${ESC$2}${row}B`;
	if (column > 0) command += `${ESC$2}${column}C`;
	if (column < 0) command += `${ESC$2}${-column}D`;
	return command;
};
/**
* @internal
*/
const eraseLines = (rows) => {
	let command = "";
	for (let i = 0; i < rows; i++) command += `${ESC$2}2K` + (i < rows - 1 ? `${ESC$2}1A` : "");
	if (rows > 0) command += `${ESC$2}G`;
	return command;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/cli/Prompt.js
/**
* Builds interactive terminal prompts for CLI applications.
*
* A `Prompt<A>` describes a small terminal UI that renders frames, reads
* keyboard input, validates responses, and eventually produces an `A`. Prompts
* can ask for simple values, selections, lists, files, hidden text, or custom
* interactions. This module includes prompt constructors, tools for combining
* and transforming prompt output, and support for running prompts through the
* `Terminal` service.
*
* @stability unstable
* @since 4.0.0
*/
const TypeId = "~effect/cli/Prompt";
const defaultTheme = {
	prefix: "?",
	arrowUp: "↑",
	arrowDown: "↓",
	checkboxOn: "☒",
	checkboxOff: "☐",
	tick: "✔",
	ellipsis: "…",
	pointerSmall: "›",
	pointer: "❯",
	descriptionSeparator: "- ",
	passwordMask: "*",
	toggleSeparator: "/",
	primaryColor: cyanBright,
	mutedColor: blackBright,
	successColor: green,
	errorColor: red,
	submittedColor: white
};
const windowsTheme = {
	...defaultTheme,
	checkboxOn: "[*]",
	checkboxOff: "[ ]",
	tick: "√",
	ellipsis: "...",
	pointerSmall: "»",
	pointer: ">"
};
/**
* Creates a prompt theme using the current platform defaults.
*
* **Details**
*
* Unless `colors` is provided, it is detected when the theme is created:
* colors are enabled when stdout is a TTY and `NO_COLOR` is unset or empty.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const makeTheme = (options) => ({
	...process.platform === "win32" ? windowsTheme : defaultTheme,
	...options,
	colors: options?.colors ?? detectColors()
});
/**
* Context reference for the theme used by built-in prompts.
*
* **Details**
*
* Provide this reference once to theme every prompt in an application. A
* prompt's `theme` option takes precedence over the context value. The
* command wizard also reads `colors` from this reference, so provide a theme
* with `colors: false` to disable wizard styling.
*
* The default value is created with `makeTheme` the first time it is read,
* so color detection runs once per process. Changes to `NO_COLOR` after the
* first prompt do not affect the default theme.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const Theme = /*#__PURE__*/ Reference("effect/cli/Prompt/Theme", { defaultValue: makeTheme });
const getTheme = (options) => map$1(Theme, (theme) => ({
	...theme,
	...options.theme
}));
const annotateErrorLine = (theme, line) => annotate(theme.colors, line, combine(italicized, theme.errorColor));
const annotateSymbol = (theme, symbol, ...styles) => symbol.length === 0 ? "" : annotate(theme.colors, symbol, ...styles);
const separateSymbol = (symbol, text) => symbol.length === 0 ? text : symbol + " " + text;
const renderPagingPrefix = (theme, showArrowUp, showArrowDown) => {
	const width = Math.max(theme.arrowUp.length, theme.arrowDown.length);
	if (showArrowUp) return theme.arrowUp.padEnd(width);
	if (showArrowDown) return theme.arrowDown.padEnd(width);
	return " ".repeat(width);
};
/**
* Creates a confirmation prompt that asks the user to choose a boolean yes/no
* value.
*
* **When to use**
*
* Use to ask for a yes/no answer that can be submitted directly.
*
* **Details**
*
* `initial` defaults to `false`. Enter submits the current default, yes-style
* input submits `true`, no-style input submits `false`, and other input beeps.
*
* @see {@link Toggle} for an interactive switch-before-submit boolean prompt
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Confirm = (options) => {
	const opts = {
		initial: false,
		...options,
		label: {
			confirm: "yes",
			deny: "no",
			...options.label
		},
		placeholder: {
			defaultConfirm: "(Y/n)",
			defaultDeny: "(y/N)",
			...options.placeholder
		}
	};
	const initialState = { value: opts.initial };
	return Custom(initialState, {
		render: handleConfirmRender(opts),
		process: (input) => handleConfirmProcess(input, opts.initial),
		clear: handleConfirmClear(opts)
	});
};
/**
* Creates a custom `Prompt` from the specified initial state and handlers.
*
* **Details**
*
* The initial state can either be a pure value or an `Effect`. This is
* particularly useful when the initial state of the `Prompt` must be computed
* by performing an effectful computation, such as reading data from the file
* system. A `Prompt` runs as a render loop: `render` returns ANSI output for
* the current frame, the `Terminal` obtains user input, `process` returns the
* next prompt action, and `clear` returns ANSI output used to clear the previous
* frame.
*
* Optionally, an external `events` dequeue can be provided as the third
* argument. When present, the render loop will race user input against events
* from the dequeue, allowing background events to trigger re-renders without
* waiting for a keypress. When an event is received from the dequeue, the
* `receive` handler is called instead of `process`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Custom = (initialState, ...args) => {
	const [events, handlers] = args.length === 1 ? [void 0, args[0]] : [args[0], args[1]];
	const op = Object.create(proto);
	op._tag = "Loop";
	op.initialState = initialState;
	op.render = handlers.render;
	op.process = handlers.process;
	op.clear = handlers.clear;
	op.events = events;
	return op;
};
/**
* Creates a date prompt that lets the user edit a formatted date value and
* validates the final `Date` before submission.
*
* **Details**
*
* `initial` defaults to the current `Date`, `dateMask` defaults to
* `YYYY-MM-DD HH:mm:ss`, mask parsing creates editable date parts plus literal
* tokens, `locales` customizes month and weekday labels, and `validate` runs on
* submission.
*
* **Gotchas**
*
* A supplied `initial` `Date` is edited in place during prompt interaction.
* Date edits use JavaScript `Date` setters, so out-of-range typed values can
* normalize before validation. If the prompt is meant to be editable,
* `dateMask` should contain at least one editable date token.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Date = (options) => {
	const opts = {
		initial: new globalThis.Date(),
		dateMask: "YYYY-MM-DD HH:mm:ss",
		validate: succeed$1,
		...options,
		locales: {
			...defaultLocales,
			...options.locales
		}
	};
	const dateParts = makeDateParts(opts.dateMask, opts.initial, opts.locales);
	const initialState = {
		dateParts,
		typed: "",
		cursor: dateParts.findIndex((part) => !part.isToken()),
		value: opts.initial,
		error: none$1()
	};
	return Custom(initialState, {
		render: handleDateRender(opts),
		process: handleDateProcess(opts),
		clear: handleDateClear(opts)
	});
};
/**
* Composes prompts by using the output of this prompt to create the next prompt.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const flatMap = /*#__PURE__*/ dual(2, (self, f) => {
	const op = Object.create(proto);
	op._tag = "OnSuccess";
	op.prompt = self;
	op.onSuccess = f;
	return op;
});
/**
* Creates a floating-point number prompt.
*
* **Details**
*
* The prompt supports minimum and maximum bounds, keyboard step sizes, display
* precision, and additional validation before submission.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Number$1 = (options) => {
	const opts = {
		default: 0,
		min: globalThis.Number.NEGATIVE_INFINITY,
		max: globalThis.Number.POSITIVE_INFINITY,
		incrementBy: 1,
		decrementBy: 1,
		precision: 2,
		validate: (n) => {
			if (n < opts.min) return fail(`${n} must be greater than or equal to ${opts.min}`);
			if (n > opts.max) return fail(`${n} must be less than or equal to ${opts.max}`);
			return succeed$1(n);
		},
		...options
	};
	const initialValue = options.default === void 0 ? "" : `${opts.default}`;
	const initialState = {
		cursor: initialValue.length,
		value: initialValue,
		error: none$1()
	};
	return Custom(initialState, {
		render: handleRenderFloat(opts),
		process: handleProcessFloat(opts),
		clear: handleNumberClear(opts)
	});
};
/**
* Creates an integer prompt.
*
* **Details**
*
* The prompt supports minimum and maximum bounds, keyboard step sizes, and
* additional validation before submission.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Int = (options) => {
	const opts = {
		default: 0,
		min: globalThis.Number.NEGATIVE_INFINITY,
		max: globalThis.Number.POSITIVE_INFINITY,
		incrementBy: 1,
		decrementBy: 1,
		validate: (n) => {
			if (n < opts.min) return fail(`${n} must be greater than or equal to ${opts.min}`);
			if (n > opts.max) return fail(`${n} must be less than or equal to ${opts.max}`);
			return succeed$1(n);
		},
		...options
	};
	const initialValue = options.default === void 0 ? "" : `${opts.default}`;
	const initialState = {
		cursor: initialValue.length,
		value: initialValue,
		error: none$1()
	};
	return Custom(initialState, {
		render: handleRenderInteger(opts),
		process: handleProcessInteger(opts),
		clear: handleNumberClear(opts)
	});
};
/**
* Transforms the output value produced by a prompt.
*
* @stability unstable
* @category combinators
* @since 4.0.0
*/
const map = /*#__PURE__*/ dual(2, (self, f) => flatMap(self, (a) => succeed(f(a))));
/**
* Creates a password prompt that masks typed input and returns the submitted
* value wrapped in `Redacted`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Password = (options) => basePrompt(options, "password").pipe(map(make$9));
/**
* Runs a prompt by reading terminal input and rendering prompt frames until the
* prompt submits a value.
*
* **Gotchas**
*
* The returned effect may fail with `Terminal.QuitError` if terminal input ends
* or the prompt is quit.
*
* @stability unstable
* @category running
* @since 4.0.0
*/
const run = /*#__PURE__*/ fnUntraced(function* (self) {
	const terminal = yield* Terminal;
	const input = yield* cached(terminal.readInput);
	return yield* runWithInput(self, terminal, input);
}, /*#__PURE__*/ mapError(() => new QuitError({})), scoped);
const getSelectInitialIndex = (choices) => {
	let initialIndex = 0;
	let seenSelected = -1;
	for (let i = 0; i < choices.length; i++) if (choices[i].selected === true) {
		if (seenSelected !== -1) throw new Error("InvalidArgumentException: only a single choice can be selected by default for Prompt.Select");
		seenSelected = i;
	}
	if (seenSelected !== -1) initialIndex = seenSelected;
	return initialIndex;
};
/**
* Creates a prompt that lets the user select a single value from a list of
* choices.
*
* **Gotchas**
*
* At most one choice may be marked as selected by default.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Select = (options) => {
	const opts = {
		maxPerPage: 10,
		...options
	};
	const initialIndex = getSelectInitialIndex(opts.choices);
	return Custom(initialIndex, {
		render: handleSelectRender(opts),
		process: handleSelectProcess(opts),
		clear: handleSelectClear(opts)
	});
};
/**
* Creates a `Prompt` which immediately succeeds with the specified value.
*
* **Details**
*
* This prompt does not attempt to obtain user input or render anything to the
* screen.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const succeed = (value) => {
	const op = Object.create(proto);
	op._tag = "Succeed";
	op.value = value;
	return op;
};
/**
* Creates a text-entry prompt that echoes input and returns the submitted
* string after validation.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const String$1 = (options) => basePrompt(options, "text");
/**
* Creates a toggle prompt that lets the user switch between active and inactive
* states and returns the selected boolean value.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const Toggle = (options) => {
	const opts = {
		initial: false,
		active: "on",
		inactive: "off",
		...options
	};
	return Custom(opts.initial, {
		render: handleToggleRender(opts),
		process: handleToggleProcess,
		clear: () => handleToggleClear(opts)
	});
};
const proto = {
	.../*#__PURE__*/ Prototype({
		label: "Prompt",
		evaluate() {
			return run(this);
		}
	}),
	[TypeId]: { _Output: (_) => _ }
};
const runWithInput = (prompt, terminal, input) => suspend(() => {
	const op = prompt;
	switch (op._tag) {
		case "Loop": return flatMap$1(input, (queue) => runLoop(op, terminal, queue));
		case "OnSuccess": return flatMap$1(runWithInput(op.prompt, terminal, input), (a) => runWithInput(op.onSuccess(a), terminal, input));
		case "Succeed": return succeed$1(op.value);
	}
});
const runLoop = /*#__PURE__*/ fnUntraced(function* (loop, terminal, input) {
	let state = isEffect(loop.initialState) ? yield* loop.initialState : loop.initialState;
	let action = Action.NextFrame({ state });
	let clear = "";
	while (true) {
		const msg = yield* loop.render(state, action);
		yield* orDie(terminal.display(clear + msg));
		clear = "";
		if (loop.events) {
			const takeInput = take(input).pipe(map$1((input) => ({
				_tag: "Input",
				input
			})));
			const result = yield* raceFirst(takeInput, take(loop.events).pipe(map$1((value) => ({
				_tag: "Event",
				value
			}))));
			action = yield* loop.process(result, state);
		} else {
			const result = yield* take(input);
			action = yield* loop.process(result, state);
		}
		switch (action._tag) {
			case "Beep": continue;
			case "NextFrame":
				clear = yield* loop.clear(state, action);
				state = action.state;
				continue;
			case "Submit": {
				clear = yield* loop.clear(state, action);
				const msg = yield* loop.render(state, action);
				yield* orDie(terminal.display(clear + msg));
				return action.value;
			}
		}
	}
}, (effect, _, terminal) => ensuring(effect, orDie(terminal.display(cursorShow))));
const Action = /*#__PURE__*/ taggedEnum();
/**
* Clears all lines taken up by the specified `text`.
*/
const eraseText = (text, columns) => {
	if (columns === 0) return eraseLine + cursorTo(0);
	let rows = 0;
	const lines = text.split(NEWLINE_REGEXP);
	for (const line of lines) rows += 1 + Math.floor(Math.max(line.length - 1, 0) / columns);
	return eraseLines(rows);
};
const lines = (prompt, columns) => {
	const lines = prompt.split(NEWLINE_REGEXP);
	return columns === 0 ? lines.length : pipe(map$2(lines, (line) => Math.ceil(line.length / columns)), reduce(0, (left, right) => left + right));
};
const clearOutputWithError = (outputText, columns, errorText) => {
	if (errorText !== void 0 && errorText.length > 0) return cursorDown(lines(errorText, columns)) + eraseText(`\n${errorText}`, columns) + eraseText(outputText, columns);
	return eraseText(outputText, columns);
};
const renderBeep = "\x07";
const NEWLINE_REGEXP = /\r?\n/;
const handleConfirmClear = (options) => {
	return fnUntraced(function* (state, _) {
		const columns = yield* (yield* Terminal).columns;
		const figures = yield* getTheme(options);
		const confirmMessage = state.value ? options.placeholder.defaultConfirm : options.placeholder.defaultDeny;
		const promptText = renderPrompt(confirmMessage, options.message, figures.prefix, figures.pointerSmall, figures, { plain: true });
		return eraseText(promptText, columns) + (eraseLine + "\x1B[G");
	});
};
const renderConfirmNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const confirmMessage = state.value ? options.placeholder.defaultConfirm : options.placeholder.defaultDeny;
	const confirm = annotate(figures.colors, confirmMessage, figures.mutedColor);
	const promptMsg = renderPrompt(confirm, options.message, leadingSymbol, trailingSymbol, figures);
	return cursorHide + promptMsg;
});
const renderConfirmSubmission = /*#__PURE__*/ fnUntraced(function* (value, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	const confirmMessage = value ? options.label.confirm : options.label.deny;
	return renderPrompt(confirmMessage, options.message, leadingSymbol, trailingSymbol, figures) + "\n";
});
const handleConfirmRender = (options) => {
	return (_, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderConfirmNextFrame(state, options),
			Submit: ({ value }) => renderConfirmSubmission(value, options)
		});
	};
};
const TRUE_VALUE_REGEXP = /^y|t$/;
const FALSE_VALUE_REGEXP = /^n|f$/;
const handleConfirmProcess = (input, defaultValue) => {
	const value = getOrElse(input.input, () => "");
	if (input.key.name === "enter" || input.key.name === "return") return succeed$1(Action.Submit({ value: defaultValue }));
	if (TRUE_VALUE_REGEXP.test(value.toLowerCase())) return succeed$1(Action.Submit({ value: true }));
	if (FALSE_VALUE_REGEXP.test(value.toLowerCase())) return succeed$1(Action.Submit({ value: false }));
	return succeed$1(Action.Beep());
};
const handleDateClear = (options) => {
	return fnUntraced(function* (state, _) {
		const columns = yield* (yield* Terminal).columns;
		const figures = yield* getTheme(options);
		const resetCurrentLine = eraseLine + "\x1B[G";
		const parts = reduce(state.dateParts, "", (doc, part) => doc + part.toString());
		const promptText = renderPrompt(parts, options.message, figures.prefix, figures.pointerSmall, figures, { plain: true });
		const errorText = isSome(state.error) ? match$2(state.error.value.split(NEWLINE_REGEXP), {
			onEmpty: () => "",
			onNonEmpty: (errorLines) => separateSymbol(figures.pointerSmall, errorLines.join("\n"))
		}) : "";
		return clearOutputWithError(promptText, columns, errorText) + resetCurrentLine;
	});
};
const renderDateError = (state, pointer, theme) => {
	if (isSome(state.error)) {
		const errorLines = state.error.value.split(NEWLINE_REGEXP);
		if (isReadonlyArrayNonEmpty(errorLines)) {
			const prefix = annotateSymbol(theme, pointer, theme.errorColor);
			const lines = map$2(errorLines, (str) => annotateErrorLine(theme, str));
			return "\x1B[s" + "\n" + separateSymbol(prefix, lines.join("\n")) + "\x1B[u";
		}
	}
	return "";
};
const renderParts = (state, theme, submitted = false) => {
	return reduce(state.dateParts, "", (doc, part, currentIndex) => {
		const partDoc = part.toString();
		if (currentIndex === state.cursor && !submitted) {
			const annotation = combine(underlined, theme.primaryColor);
			return doc + annotate(theme.colors, partDoc, annotation);
		}
		return doc + partDoc;
	});
};
const renderDateNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const parts = renderParts(state, figures);
	const promptMsg = renderPrompt(parts, options.message, leadingSymbol, trailingSymbol, figures);
	const errorMsg = renderDateError(state, figures.pointerSmall, figures);
	return cursorHide + promptMsg + errorMsg;
});
const renderDateSubmission = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	const parts = renderParts(state, figures, true);
	return renderPrompt(parts, options.message, leadingSymbol, trailingSymbol, figures) + "\n";
});
const processUp = (state) => {
	state.dateParts[state.cursor].increment();
	return Action.NextFrame({ state: {
		...state,
		typed: ""
	} });
};
const processDown = (state) => {
	state.dateParts[state.cursor].decrement();
	return Action.NextFrame({ state: {
		...state,
		typed: ""
	} });
};
const processDateCursorLeft = (state) => {
	const previous = state.dateParts[state.cursor].previousPart();
	if (isSome(previous)) return Action.NextFrame({ state: {
		...state,
		typed: "",
		cursor: state.dateParts.indexOf(previous.value)
	} });
	return Action.Beep();
};
const processDateCursorRight = (state) => {
	const next = state.dateParts[state.cursor].nextPart();
	if (isSome(next)) return Action.NextFrame({ state: {
		...state,
		typed: "",
		cursor: state.dateParts.indexOf(next.value)
	} });
	return Action.Beep();
};
const processDateNext = (state) => {
	const next = state.dateParts[state.cursor].nextPart();
	const cursor = match$1(next, {
		onNone: () => state.dateParts.findIndex((part) => !part.isToken()),
		onSome: (next) => state.dateParts.indexOf(next)
	});
	return Action.NextFrame({ state: {
		...state,
		typed: "",
		cursor
	} });
};
const defaultDateProcessor = (value, state) => {
	if (/\d/.test(value)) {
		const typed = state.typed + value;
		state.dateParts[state.cursor].setValue(typed);
		return Action.NextFrame({ state: {
			...state,
			typed
		} });
	}
	return Action.Beep();
};
const defaultLocales = {
	months: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	monthsShort: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	],
	weekdays: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	weekdaysShort: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	]
};
const handleDateRender = (options) => {
	return (state, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderDateNextFrame(state, options),
			Submit: () => renderDateSubmission(state, options)
		});
	};
};
const handleDateProcess = (options) => {
	return (input, state) => {
		switch (input.key.name) {
			case "left": return succeed$1(processDateCursorLeft(state));
			case "right": return succeed$1(processDateCursorRight(state));
			case "k":
			case "up": return succeed$1(processUp(state));
			case "j":
			case "down": return succeed$1(processDown(state));
			case "tab": return succeed$1(processDateNext(state));
			case "enter":
			case "return": return match$3(options.validate(state.value), {
				onFailure: (error) => Action.NextFrame({ state: {
					...state,
					error: some(error)
				} }),
				onSuccess: (value) => Action.Submit({ value })
			});
			default: return succeed$1(defaultDateProcessor(getOrElse(input.input, () => ""), state));
		}
	};
};
const DATE_PART_REGEXP = /\\(.)|"((?:\\["\\]|[^"])+)"|(D[Do]?|d{3,4}|d)|(M{1,4})|(YY(?:YY)?)|([aA])|([Hh]{1,2})|(m{1,2})|(s{1,2})|(S{1,4})|./g;
const regExpGroups = {
	1: ({ token, ...opts }) => new Token$1({
		token: token.replace(/\\(.)/g, "$1"),
		...opts
	}),
	2: (opts) => new Day(opts),
	3: (opts) => new Month(opts),
	4: (opts) => new Year(opts),
	5: (opts) => new Meridiem(opts),
	6: (opts) => new Hours(opts),
	7: (opts) => new Minutes(opts),
	8: (opts) => new Seconds(opts),
	9: (opts) => new Milliseconds(opts)
};
const makeDateParts = (dateMask, date, locales) => {
	const parts = [];
	let result = null;
	while (result = DATE_PART_REGEXP.exec(dateMask)) {
		const match = result.shift();
		const index = result.findIndex((group) => group !== void 0);
		if (index in regExpGroups) {
			const token = result[index] || match;
			parts.push(regExpGroups[index]({
				token,
				date,
				parts,
				locales
			}));
		} else parts.push(new Token$1({
			token: result[index] || match,
			date,
			parts,
			locales
		}));
	}
	const orderedParts = parts.reduce((array, element) => {
		const lastElement = array[array.length - 1];
		if (element.isToken() && lastElement !== void 0 && lastElement.isToken()) lastElement.setValue(element.token);
		else array.push(element);
		return array;
	}, empty$1());
	parts.splice(0, parts.length, ...orderedParts);
	return parts;
};
var DatePart = class {
	token;
	date;
	parts;
	locales;
	constructor(params) {
		this.token = params.token;
		this.locales = params.locales;
		this.date = params.date || new globalThis.Date();
		this.parts = params.parts || [this];
	}
	/**
	* Returns `true` if this `DatePart` is a `Token`, `false` otherwise.
	*/
	isToken() {
		return false;
	}
	/**
	* Retrieves the next date part in the list of parts.
	*/
	nextPart() {
		const currentPartIndex = getOrElse(findFirstIndex(this.parts, (part) => part === this), () => 0);
		return findFirst(this.parts.slice(currentPartIndex + 1), (part) => !part.isToken());
	}
	/**
	* Retrieves the previous date part in the list of parts.
	*/
	previousPart() {
		const currentPartIndex = findFirstIndex(this.parts, (part) => part === this);
		if (isSome(currentPartIndex)) return findLast(this.parts.slice(0, currentPartIndex.value), (part) => !part.isToken());
		return none$1();
	}
	toString() {
		return globalThis.String(this.date);
	}
};
var Token$1 = class extends DatePart {
	increment() {}
	decrement() {}
	setValue(value) {
		this.token = this.token + value;
	}
	isToken() {
		return true;
	}
	toString() {
		return this.token;
	}
};
var Milliseconds = class extends DatePart {
	increment() {
		this.date.setMilliseconds(this.date.getMilliseconds() + 1);
	}
	decrement() {
		this.date.setMilliseconds(this.date.getMilliseconds() - 1);
	}
	setValue(value) {
		this.date.setMilliseconds(globalThis.Number.parseInt(value.slice(-this.token.length)));
	}
	toString() {
		return `${this.date.getMilliseconds()}`.padStart(4, "0").substring(0, this.token.length);
	}
};
var Seconds = class extends DatePart {
	increment() {
		this.date.setSeconds(this.date.getSeconds() + 1);
	}
	decrement() {
		this.date.setSeconds(this.date.getSeconds() - 1);
	}
	setValue(value) {
		this.date.setSeconds(globalThis.Number.parseInt(value.slice(-2)));
	}
	toString() {
		const seconds = `${this.date.getSeconds()}`;
		return this.token.length > 1 ? seconds.padStart(2, "0") : seconds;
	}
};
var Minutes = class extends DatePart {
	increment() {
		this.date.setMinutes(this.date.getMinutes() + 1);
	}
	decrement() {
		this.date.setMinutes(this.date.getMinutes() - 1);
	}
	setValue(value) {
		this.date.setMinutes(globalThis.Number.parseInt(value.slice(-2)));
	}
	toString() {
		const minutes = `${this.date.getMinutes()}`;
		return this.token.length > 1 ? minutes.padStart(2, "0") : minutes;
	}
};
var Hours = class extends DatePart {
	increment() {
		this.date.setHours(this.date.getHours() + 1);
	}
	decrement() {
		this.date.setHours(this.date.getHours() - 1);
	}
	setValue(value) {
		this.date.setHours(globalThis.Number.parseInt(value.slice(-2)));
	}
	toString() {
		const hours = /h/.test(this.token) ? this.date.getHours() % 12 || 12 : this.date.getHours();
		return this.token.length > 1 ? `${hours}`.padStart(2, "0") : `${hours}`;
	}
};
var Day = class extends DatePart {
	increment() {
		this.date.setDate(this.date.getDate() + 1);
	}
	decrement() {
		this.date.setDate(this.date.getDate() - 1);
	}
	setValue(value) {
		this.date.setDate(globalThis.Number.parseInt(value.slice(-2)));
	}
	toString() {
		const date = this.date.getDate();
		const day = this.date.getDay();
		switch (this.token) {
			case "DD": return `${date}`.padStart(2, "0");
			case "Do": return `${date}${this.ordinalIndicator(date)}`;
			case "d": return `${day + 1}`;
			case "ddd": return this.locales.weekdaysShort[day];
			case "dddd": return this.locales.weekdays[day];
			default: return `${date}`;
		}
	}
	ordinalIndicator(day) {
		if (day >= 11 && day <= 13) return "th";
		switch (day % 10) {
			case 1: return "st";
			case 2: return "nd";
			case 3: return "rd";
			default: return "th";
		}
	}
};
var Month = class extends DatePart {
	increment() {
		this.date.setMonth(this.date.getMonth() + 1);
	}
	decrement() {
		this.date.setMonth(this.date.getMonth() - 1);
	}
	setValue(value) {
		const month = globalThis.Number.parseInt(value.slice(-2)) - 1;
		this.date.setMonth(month < 0 ? 0 : month);
	}
	toString() {
		const month = this.date.getMonth();
		switch (this.token.length) {
			case 2: return `${month + 1}`.padStart(2, "0");
			case 3: return this.locales.monthsShort[month];
			case 4: return this.locales.months[month];
			default: return `${month + 1}`;
		}
	}
};
var Year = class extends DatePart {
	increment() {
		this.date.setFullYear(this.date.getFullYear() + 1);
	}
	decrement() {
		this.date.setFullYear(this.date.getFullYear() - 1);
	}
	setValue(value) {
		this.date.setFullYear(globalThis.Number.parseInt(value.slice(-4)));
	}
	toString() {
		const year = `${this.date.getFullYear()}`.padStart(4, "0");
		return this.token.length === 2 ? year.slice(-2) : year;
	}
};
var Meridiem = class extends DatePart {
	increment() {
		this.date.setHours((this.date.getHours() + 12) % 24);
	}
	decrement() {
		this.increment();
	}
	setValue(_value) {}
	toString() {
		const meridiem = this.date.getHours() >= 12 ? "pm" : "am";
		return /A/.test(this.token) ? meridiem.toUpperCase() : meridiem;
	}
};
const renderPrompt = (confirm, message, leadingSymbol, trailingSymbol, theme, options) => {
	const prefix = leadingSymbol.length === 0 ? "" : leadingSymbol + " ";
	const renderLine = (line) => {
		let output = prefix + line;
		if (trailingSymbol.length > 0) output += " " + trailingSymbol;
		if (confirm.length > 0) output += " " + confirm;
		else if (trailingSymbol.length > 0) output += " ";
		return output;
	};
	return match$2(message.split(NEWLINE_REGEXP), {
		onEmpty: () => renderLine(""),
		onNonEmpty: (promptLines) => {
			const lines = options?.plain === true ? promptLines : map$2(promptLines, (line) => annotate(theme.colors, line, bold));
			return renderLine(lines.join("\n"));
		}
	});
};
const renderChoiceDescription = (choice, isActive, theme, renderOptions) => {
	if (!choice.disabled && choice.description && isActive) {
		const text = theme.descriptionSeparator + choice.description;
		return renderOptions?.plain === true ? text : annotate(theme.colors, text, theme.mutedColor);
	}
	return "";
};
const handleNumberClear = (options) => {
	return fnUntraced(function* (state, _) {
		const columns = yield* (yield* Terminal).columns;
		const figures = yield* getTheme(options);
		const resetCurrentLine = eraseLine + "\x1B[G";
		const errorText = renderNumberError(state, figures.pointerSmall, figures, { plain: true });
		const promptText = renderNumberOutput(state, figures.prefix, figures.pointerSmall, options, figures, { plain: true });
		return clearOutputWithError(promptText, columns, errorText) + resetCurrentLine;
	});
};
const renderNumberInput = (state, submitted, theme, renderOptions) => {
	const value = state.value === "" ? "" : `${state.value}`;
	if (submitted || renderOptions?.plain === true) return value;
	const annotation = isSome(state.error) ? theme.errorColor : combine(underlined, theme.primaryColor);
	return annotate(theme.colors, value, annotation);
};
const renderNumberError = (state, pointer, theme, renderOptions) => {
	if (isSome(state.error)) return match$2(state.error.value.split(NEWLINE_REGEXP), {
		onEmpty: () => "",
		onNonEmpty: (errorLines) => {
			if (renderOptions?.plain === true) return separateSymbol(pointer, errorLines.join("\n"));
			const prefix = annotateSymbol(theme, pointer, theme.errorColor);
			const lines = map$2(errorLines, (str) => annotateErrorLine(theme, str));
			return "\x1B[s" + "\n" + separateSymbol(prefix, lines.join("\n")) + "\x1B[u";
		}
	});
	return "";
};
const renderNumberOutput = (state, leadingSymbol, trailingSymbol, options, theme, renderOptions, submitted = false) => {
	const value = renderNumberInput(state, submitted, theme, renderOptions);
	return renderPrompt(value, options.message, leadingSymbol, trailingSymbol, theme, renderOptions);
};
const renderNumberNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const errorMsg = renderNumberError(state, figures.pointerSmall, figures);
	return renderNumberOutput(state, leadingSymbol, trailingSymbol, options, figures) + errorMsg;
});
const renderNumberSubmission = /*#__PURE__*/ fnUntraced(function* (nextState, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	return renderNumberOutput(nextState, leadingSymbol, trailingSymbol, options, figures, void 0, true) + "\n";
});
const processNumberBackspace = (state) => {
	if (state.value.length <= 0) return succeed$1(Action.Beep());
	const value = state.value.slice(0, state.value.length - 1);
	return succeed$1(Action.NextFrame({ state: {
		...state,
		value,
		error: none$1()
	} }));
};
const processNumberClear = (state) => succeed$1(Action.NextFrame({ state: {
	...state,
	cursor: 0,
	value: "",
	error: none$1()
} }));
const formatNumberInput = (value) => Object.is(value, -0) ? "-0" : `${value}`;
const defaultIntProcessor = (input, state) => {
	if (state.value.length === 0 && input === "-") return succeed$1(Action.NextFrame({ state: {
		...state,
		value: "-",
		error: none$1()
	} }));
	const parsed = globalThis.Number.parseInt(state.value + input);
	if (globalThis.Number.isNaN(parsed)) return succeed$1(Action.Beep());
	else return succeed$1(Action.NextFrame({ state: {
		...state,
		value: formatNumberInput(parsed),
		error: none$1()
	} }));
};
const defaultFloatProcessor = (input, state) => {
	if (input === "." && state.value.includes(".")) return succeed$1(Action.Beep());
	if (state.value.length === 0 && input === "-") return succeed$1(Action.NextFrame({ state: {
		...state,
		value: "-",
		error: none$1()
	} }));
	const parsed = globalThis.Number.parseFloat(state.value + input);
	if (globalThis.Number.isNaN(parsed)) return succeed$1(Action.Beep());
	else return succeed$1(Action.NextFrame({ state: {
		...state,
		value: input === "." ? `${formatNumberInput(parsed)}.` : state.value.includes(".") && /^\d$/.test(input) ? state.value + input : formatNumberInput(parsed),
		error: none$1()
	} }));
};
const handleRenderInteger = (options) => {
	return (state, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderNumberNextFrame(state, options),
			Submit: () => renderNumberSubmission(state, options)
		});
	};
};
const handleProcessInteger = (options) => {
	return (input, state) => {
		if (input.key.ctrl && input.key.name === "u") return processNumberClear(state);
		switch (input.key.name) {
			case "backspace": return processNumberBackspace(state);
			case "k":
			case "up": return succeed$1(Action.NextFrame({ state: {
				...state,
				value: state.value === "" || state.value === "-" ? `${options.incrementBy}` : `${globalThis.Number.parseInt(state.value) + options.incrementBy}`,
				error: none$1()
			} }));
			case "j":
			case "down": return succeed$1(Action.NextFrame({ state: {
				...state,
				value: state.value === "" || state.value === "-" ? `-${options.decrementBy}` : `${globalThis.Number.parseInt(state.value) - options.decrementBy}`,
				error: none$1()
			} }));
			case "enter":
			case "return": {
				const parsed = globalThis.Number.parseInt(state.value);
				if (globalThis.Number.isNaN(parsed)) return succeed$1(Action.NextFrame({ state: {
					...state,
					error: some("Must provide an integer value")
				} }));
				else return match$3(options.validate(parsed), {
					onFailure: (error) => Action.NextFrame({ state: {
						...state,
						error: some(error)
					} }),
					onSuccess: (value) => Action.Submit({ value })
				});
			}
			default: return defaultIntProcessor(getOrElse(input.input, () => ""), state);
		}
	};
};
const handleRenderFloat = (options) => {
	return (state, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderNumberNextFrame(state, options),
			Submit: () => renderNumberSubmission(state, options)
		});
	};
};
const handleProcessFloat = (options) => {
	return (input, state) => {
		if (input.key.ctrl && input.key.name === "u") return processNumberClear(state);
		switch (input.key.name) {
			case "backspace": return processNumberBackspace(state);
			case "k":
			case "up": return succeed$1(Action.NextFrame({ state: {
				...state,
				value: state.value === "" || state.value === "-" ? `${options.incrementBy}` : `${globalThis.Number.parseFloat(state.value) + options.incrementBy}`,
				error: none$1()
			} }));
			case "j":
			case "down": return succeed$1(Action.NextFrame({ state: {
				...state,
				value: state.value === "" || state.value === "-" ? `-${options.decrementBy}` : `${globalThis.Number.parseFloat(state.value) - options.decrementBy}`,
				error: none$1()
			} }));
			case "enter":
			case "return": {
				const parsed = globalThis.Number.parseFloat(state.value);
				if (globalThis.Number.isNaN(parsed)) return succeed$1(Action.NextFrame({ state: {
					...state,
					error: some("Must provide a floating point value")
				} }));
				else return flatMap$1(sync(() => round(parsed, options.precision)), (rounded) => match$3(options.validate(rounded), {
					onFailure: (error) => Action.NextFrame({ state: {
						...state,
						error: some(error)
					} }),
					onSuccess: (value) => Action.Submit({ value })
				}));
			}
			default: return defaultFloatProcessor(getOrElse(input.input, () => ""), state);
		}
	};
};
const renderSelectOutput = (leadingSymbol, trailingSymbol, options, theme, renderOptions) => options.message === void 0 ? void 0 : renderPrompt("", options.message, leadingSymbol, trailingSymbol, theme, renderOptions);
const withSelectHeader = (header, body) => header === void 0 ? body : header + "\n" + body;
const renderChoicePrefix = (state, choices, toDisplay, currentIndex, figures, renderOptions) => {
	const prefix = renderPagingPrefix(figures, currentIndex === toDisplay.startIndex && toDisplay.startIndex > 0, currentIndex === toDisplay.endIndex - 1 && toDisplay.endIndex < choices.length);
	if (renderOptions?.plain === true) return state === currentIndex ? figures.pointer + prefix : prefix + " ".repeat(figures.pointer.length);
	if (choices[currentIndex].disabled) {
		const annotation = combine(bold, figures.mutedColor);
		return state === currentIndex ? annotateSymbol(figures, figures.pointer, annotation) + prefix : prefix + " ".repeat(figures.pointer.length);
	}
	return state === currentIndex ? annotateSymbol(figures, figures.pointer, figures.primaryColor) + prefix : prefix + " ".repeat(figures.pointer.length);
};
const renderChoiceTitle = (choice, isSelected, theme, renderOptions) => {
	if (renderOptions?.plain === true) return choice.title;
	const title = choice.title;
	if (isSelected) return choice.disabled ? annotate(theme.colors, title, combine(underlined, theme.mutedColor)) : annotate(theme.colors, title, combine(underlined, theme.primaryColor));
	return choice.disabled ? annotate(theme.colors, title, combine(strikethrough, theme.mutedColor)) : title;
};
const renderSelectChoices = (state, options, figures, renderOptions) => {
	const choices = options.choices;
	const toDisplay = entriesToDisplay(state, choices.length, options.maxPerPage);
	const documents = [];
	for (let index = toDisplay.startIndex; index < toDisplay.endIndex; index++) {
		const choice = choices[index];
		const isSelected = state === index;
		const prefix = renderChoicePrefix(state, choices, toDisplay, index, figures, renderOptions);
		const title = renderChoiceTitle(choice, isSelected, figures, renderOptions);
		const description = renderChoiceDescription(choice, isSelected, figures, renderOptions);
		documents.push(prefix + title + " " + description);
	}
	return documents.join("\n");
};
const renderSelectNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const choices = renderSelectChoices(state, options, figures);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const promptMsg = renderSelectOutput(leadingSymbol, trailingSymbol, options, figures);
	return cursorHide + withSelectHeader(promptMsg, choices);
});
const renderSelectSubmission = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const selected = options.choices[state].title;
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	return (renderSelectOutput(leadingSymbol, trailingSymbol, options, figures) ?? leadingSymbol) + " " + annotate(figures.colors, selected, figures.submittedColor) + "\n";
});
const processSelectCursorUp = (state, choices) => {
	if (state === 0) return succeed$1(Action.NextFrame({ state: choices.length - 1 }));
	return succeed$1(Action.NextFrame({ state: state - 1 }));
};
const processSelectCursorDown = (state, choices) => {
	if (state === choices.length - 1) return succeed$1(Action.NextFrame({ state: 0 }));
	return succeed$1(Action.NextFrame({ state: state + 1 }));
};
const processSelectNext = (state, choices) => {
	return succeed$1(Action.NextFrame({ state: (state + 1) % choices.length }));
};
const handleSelectRender = (options) => {
	return (state, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderSelectNextFrame(state, options),
			Submit: () => renderSelectSubmission(state, options)
		});
	};
};
const handleSelectClear = (options) => fnUntraced(function* (state, _) {
	const columns = yield* (yield* Terminal).columns;
	const figures = yield* getTheme(options);
	const clearPrompt = eraseLine + "\x1B[G";
	const promptText = renderSelectOutput(figures.prefix, figures.pointerSmall, options, figures, { plain: true });
	const choicesText = renderSelectChoices(state, options, figures, { plain: true });
	return eraseText(withSelectHeader(promptText, choicesText), columns) + clearPrompt;
});
const handleSelectProcess = (options) => {
	return (input, state) => {
		switch (input.key.name) {
			case "k":
			case "up": return processSelectCursorUp(state, options.choices);
			case "j":
			case "down": return processSelectCursorDown(state, options.choices);
			case "tab": return processSelectNext(state, options.choices);
			case "enter":
			case "return": {
				const selected = options.choices[state];
				if (selected.disabled) return succeed$1(Action.Beep());
				return succeed$1(Action.Submit({ value: selected.value }));
			}
			default: return succeed$1(Action.Beep());
		}
	};
};
const renderClearScreen = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const columns = yield* (yield* Terminal).columns;
	const figures = yield* getTheme(options);
	const resetCurrentLine = eraseLine + "\x1B[G";
	const errorText = renderTextError(state, figures.pointerSmall, figures, { plain: true });
	return clearOutputWithError(renderTextOutput(state, figures.prefix, figures.pointerSmall, options, figures, { plain: true }), columns, errorText) + resetCurrentLine;
});
const renderTextInput = (nextState, options, theme, submitted, renderOptions) => {
	const text = nextState.value;
	if (renderOptions?.plain === true) switch (options.type) {
		case "hidden": return "";
		case "password": return theme.passwordMask.repeat(text.length);
		case "text": return text;
	}
	if (text.length === 0) return "";
	const annotation = isSome(nextState.error) ? theme.errorColor : submitted ? theme.submittedColor : combine(underlined, theme.primaryColor);
	switch (options.type) {
		case "hidden": return "";
		case "password": return annotateSymbol(theme, theme.passwordMask.repeat(text.length), annotation);
		case "text": return annotate(theme.colors, text, annotation);
	}
};
const renderTextError = (nextState, pointer, theme, renderOptions) => {
	if (isSome(nextState.error)) return match$2(nextState.error.value.split(NEWLINE_REGEXP), {
		onEmpty: () => "",
		onNonEmpty: (errorLines) => {
			if (renderOptions?.plain === true) return separateSymbol(pointer, errorLines.join("\n"));
			const prefix = annotateSymbol(theme, pointer, theme.errorColor);
			const lines = map$2(errorLines, (str) => annotateErrorLine(theme, str));
			return "\x1B[s" + "\n" + separateSymbol(prefix, lines.join("\n")) + "\x1B[u";
		}
	});
	return "";
};
const renderTextOutput = (nextState, leadingSymbol, trailingSymbol, options, theme, renderOptions, submitted = false) => {
	const value = renderTextInput(nextState, options, theme, submitted, renderOptions);
	return renderPrompt(value, options.message, leadingSymbol, trailingSymbol, theme, renderOptions);
};
const renderTextNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const promptMsg = renderTextOutput(state, leadingSymbol, trailingSymbol, options, figures);
	const errorMsg = renderTextError(state, figures.pointerSmall, figures);
	const cursorWidth = options.type === "password" ? figures.passwordMask.length : 1;
	const offset = (state.cursor - state.value.length) * cursorWidth;
	return promptMsg + errorMsg + cursorMove(offset);
});
const renderTextSubmission = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	return renderTextOutput(state, leadingSymbol, trailingSymbol, options, figures, void 0, true) + "\n";
});
const processTextBackspace = (state) => {
	if (state.cursor <= 0) return succeed$1(Action.Beep());
	const beforeCursor = state.value.slice(0, state.cursor - 1);
	const afterCursor = state.value.slice(state.cursor);
	const cursor = state.cursor - 1;
	const value = `${beforeCursor}${afterCursor}`;
	return succeed$1(Action.NextFrame({ state: {
		...state,
		cursor,
		value,
		error: none$1()
	} }));
};
const processTextClear = (state) => succeed$1(Action.NextFrame({ state: {
	...state,
	cursor: 0,
	value: "",
	error: none$1()
} }));
const processTextCursorLeft = (state) => {
	if (state.cursor <= 0) return succeed$1(Action.Beep());
	const cursor = state.cursor - 1;
	return succeed$1(Action.NextFrame({ state: {
		...state,
		cursor,
		error: none$1()
	} }));
};
const processTextCursorRight = (state) => {
	if (state.cursor >= state.value.length) return succeed$1(Action.Beep());
	const cursor = Math.min(state.cursor + 1, state.value.length);
	return succeed$1(Action.NextFrame({ state: {
		...state,
		cursor,
		error: none$1()
	} }));
};
const processTextCursorStart = (state) => succeed$1(Action.NextFrame({ state: {
	...state,
	cursor: 0,
	error: none$1()
} }));
const processTextCursorEnd = (state) => succeed$1(Action.NextFrame({ state: {
	...state,
	cursor: state.value.length,
	error: none$1()
} }));
const processTab = (state, options) => {
	if (state.value === options.default) return succeed$1(Action.Beep());
	const value = state.value.length === 0 ? options.default : state.value;
	return succeed$1(Action.NextFrame({ state: {
		...state,
		value,
		cursor: value.length,
		error: none$1()
	} }));
};
const defaultTextProcessor = (input, state) => {
	const value = `${state.value.slice(0, state.cursor)}${input}${state.value.slice(state.cursor)}`;
	const cursor = state.cursor + input.length;
	return succeed$1(Action.NextFrame({ state: {
		...state,
		cursor,
		value,
		error: none$1()
	} }));
};
const handleTextRender = (options) => {
	return (state, action) => {
		return Action.$match(action, {
			Beep: () => succeed$1(renderBeep),
			NextFrame: ({ state }) => renderTextNextFrame(state, options),
			Submit: () => renderTextSubmission(state, options)
		});
	};
};
const handleTextProcess = (options) => {
	return (input, state) => {
		if (input.key.ctrl) switch (input.key.name) {
			case "u": return processTextClear(state);
			case "a": return processTextCursorStart(state);
			case "e": return processTextCursorEnd(state);
			default: return succeed$1(Action.Beep());
		}
		switch (input.key.name) {
			case "backspace": return processTextBackspace(state);
			case "left": return processTextCursorLeft(state);
			case "right": return processTextCursorRight(state);
			case "home": return processTextCursorStart(state);
			case "end": return processTextCursorEnd(state);
			case "enter":
			case "return": {
				const value = state.value;
				return match$3(options.validate(value), {
					onFailure: (error) => Action.NextFrame({ state: {
						...state,
						value,
						error: some(error)
					} }),
					onSuccess: (value) => Action.Submit({ value })
				});
			}
			case "tab": return processTab(state, options);
			default: return defaultTextProcessor(getOrElse(input.input, () => ""), state);
		}
	};
};
const handleTextClear = (options) => {
	return (state, _) => {
		return renderClearScreen(state, options);
	};
};
const basePrompt = (options, type) => {
	const opts = {
		default: "",
		type,
		validate: succeed$1,
		...options
	};
	const initialState = {
		cursor: opts.default.length,
		value: opts.default,
		error: none$1()
	};
	return Custom(initialState, {
		render: handleTextRender(opts),
		process: handleTextProcess(opts),
		clear: handleTextClear(opts)
	});
};
const handleToggleClear = /*#__PURE__*/ fnUntraced(function* (options) {
	const columns = yield* (yield* Terminal).columns;
	const figures = yield* getTheme(options);
	const clearPrompt = eraseLine + "\x1B[G";
	const toggleText = options.active + " " + separateSymbol(figures.toggleSeparator, options.inactive);
	const promptText = renderPrompt(toggleText, options.message, figures.prefix, figures.pointerSmall, figures, { plain: true });
	return eraseText(promptText, columns) + clearPrompt;
});
const renderToggle = (value, options, theme, submitted = false) => {
	const separator = annotateSymbol(theme, theme.toggleSeparator, theme.mutedColor);
	const selectedAnnotation = combine(underlined, submitted ? theme.submittedColor : theme.primaryColor);
	const inactive = value ? options.inactive : annotate(theme.colors, options.inactive, selectedAnnotation);
	return (value ? annotate(theme.colors, options.active, selectedAnnotation) : options.active) + " " + separateSymbol(separator, inactive);
};
const renderToggleNextFrame = /*#__PURE__*/ fnUntraced(function* (state, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.prefix, figures.primaryColor);
	const trailingSymbol = annotateSymbol(figures, figures.pointerSmall, figures.mutedColor);
	const toggle = renderToggle(state, options, figures);
	const promptMsg = renderPrompt(toggle, options.message, leadingSymbol, trailingSymbol, figures);
	return cursorHide + promptMsg;
});
const renderToggleSubmission = /*#__PURE__*/ fnUntraced(function* (value, options) {
	const figures = yield* getTheme(options);
	const leadingSymbol = annotateSymbol(figures, figures.tick, figures.successColor);
	const trailingSymbol = annotateSymbol(figures, figures.ellipsis, figures.mutedColor);
	const toggle = renderToggle(value, options, figures, true);
	return renderPrompt(toggle, options.message, leadingSymbol, trailingSymbol, figures) + "\n";
});
const activate = /*#__PURE__*/ succeed$1(/*#__PURE__*/ Action.NextFrame({ state: true }));
const deactivate = /*#__PURE__*/ succeed$1(/*#__PURE__*/ Action.NextFrame({ state: false }));
const handleToggleRender = (options) => {
	return (state, action) => {
		switch (action._tag) {
			case "Beep": return succeed$1(renderBeep);
			case "NextFrame": return renderToggleNextFrame(state, options);
			case "Submit": return renderToggleSubmission(state, options);
		}
	};
};
const handleToggleProcess = (input, state) => {
	switch (input.key.name) {
		case "0":
		case "j":
		case "delete":
		case "right":
		case "down": return deactivate;
		case "1":
		case "k":
		case "left":
		case "up": return activate;
		case " ":
		case "tab": return state ? deactivate : activate;
		case "enter":
		case "return": return succeed$1(Action.Submit({ value: state }));
		default: return succeed$1(Action.Beep());
	}
};
const entriesToDisplay = (cursor, total, maxVisible) => {
	const max = maxVisible === void 0 ? total : maxVisible;
	let startIndex = Math.min(total - max, cursor - Math.floor(max / 2));
	if (startIndex < 0) startIndex = 0;
	const endIndex = Math.min(startIndex + max, total);
	return {
		startIndex,
		endIndex
	};
};

// ../../node_modules/.pnpm/@effected+github-commands@0.11.2/node_modules/@effected/github-commands/CommandNeutralizer.js
/**
* What the runner's string comparisons skip. The runner matches `::` and `##[` with .NET's culture-sensitive
* `StartsWith` and `IndexOf` under ICU, which treat about 960 code points as if absent: controls, format characters,
* most combining marks, variation selectors and tag characters. So `":\u200b:"` starts with `::` to the runner and
* `"##\u200b["` contains `##[`. This class is a superset of the set ICU ignores (measured on .NET 8, the runner's
* runtime, by scanning every code point): every control but the whitespace ones (tab, line breaks, U+0085), every
* format character, mark and default-ignorable code point,
* plus the five letters and separators ICU also ignores (U+0640, U+07FA, U+180A, U+1CD3, U+FE73). A superset only
* neutralizes more lines than strictly needed, never fewer.
*
* The root `__test__/invisible-character-tables.test.ts` pins how this relates to `QUOTE_ESCAPED` and `UntrustedText`.
*/
const IGNORED_SET = String.raw`${TerminalText.HIDDEN_CONTROLS}\p{Cf}\p{Mn}\p{Me}\p{Mc}\p{Default_Ignorable_Code_Point}\u0640\u07FA\u180A\u1CD3\uFE73`;
const IGNORED = `[${IGNORED_SET}]`;
/**
* V2: after leading .NET whitespace (JavaScript's `\s` plus U+0085) and anything ICU skips, the line starts `::`. The
* leading run is ONE character class, never an alternation of two: U+FEFF is both `\s` and `\p{Cf}`, and
* `(?:[\s]|[\p{Cf}])*` over a run of a character both branches accept backtracks exponentially on a failed match.
*/
const V2 = new RegExp(String.raw`^[\s\u0085${IGNORED_SET}]*:${IGNORED}*:`, "u");
/** Legacy: `##[` anywhere, with anything ICU skips between its three characters. */
const LEGACY = new RegExp(String.raw`(#${IGNORED}*#${IGNORED}*)\[`, "gu");
/** The runner's line breaks: it splits at a lone CR as well as at LF and CRLF. */
const LINE_BREAK = /\r\n|\r|\n/;
/**
* U+2800 BRAILLE PATTERN BLANK, written by code point so the source carries no invisible character. It is not .NET
* whitespace (`TrimStart` keeps it), ICU gives it a weight of its own (so `StartsWith("::")` and `IndexOf("##[")` no
* longer match across it), it is not a default-ignorable code point (so a renderer that drops those, Ink among them,
* keeps it), and it draws as one blank cell.
*/
const MARKER = String.fromCodePoint(10240);
/**
* What {@link CommandNeutralizer.quote} spells as an escape beyond what `JSON.stringify` already does: every control
* (DEL and the C1 set, NEL included, which JSON leaves raw), the line and paragraph separators, every format character
* (the bidi embeddings, overrides, isolates and marks, the zero-width space, joiner and non-joiner, the word joiner,
* U+FEFF, the soft hyphen, the TAG characters), every other default-ignorable code point (the variation selectors, the
* Hangul fillers, the combining grapheme joiner), private-use, unassigned and noncharacter code points, the braille
* blank, and every space that is not U+0020. A single-character class, so the match is linear.
*
* The root `__test__/invisible-character-tables.test.ts` pins how this relates to `IGNORED_SET` and `UntrustedText`.
*/
const QUOTE_ESCAPED = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\p{Co}\p{Cn}\u2800\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/gu;
/**
* A combining mark straight after the opening quote: the first code point of the quoted text, which would otherwise
* draw over that quote.
*/
const LEADING_MARK = /^"(\p{M})/u;
const neutralize = (line) => {
	const legacy = line.replace(LEGACY, `$1${MARKER}[`);
	return V2.test(legacy) ? `${MARKER}${legacy}` : legacy;
};
/**
* Make text safe to write to a GitHub Actions log: no line of it can be read by the runner as a workflow command.
*
* @remarks
* The runner has TWO command parsers, and a line is a command if either accepts it
* (`actions/runner`, `src/Runner.Common/ActionCommand.cs` and `src/Runner.Worker/ActionCommandManager.cs`, where
* `TryProcessCommand` tries `TryParseV2` and then `TryParse`):
*
* - **V2** (`TryParseV2`): `message.TrimStart()` with .NET's whitespace, which includes U+0085, then
*   `StartsWith("::")`. A line like that gets a braille pattern blank (U+2800) in front of it, so it no longer starts
*   with `::`.
* - **Legacy** (`TryParse`): `message.IndexOf("##[")`, so `##[` is a command WHEREVER it occurs in the line, not only
*   at its start. Every occurrence gets a braille pattern blank before the `[`.
*
* Both comparisons are .NET's culture-sensitive ones, and the runner runs on ICU, which skips controls, format
* characters, most combining marks and other default-ignorable code points as if they were absent. So a zero-width
* space is NO defence: `"\u200b::add-mask::x"` is a command to the runner, and so is `":\u200b:add-mask::x"`. Lines are
* matched with those characters skipped, and the marker is a character ICU does weigh. Text that already carries a
* zero-width space in front of a command is a command, and is neutralized like any other.
*
* A bare `##` with no `[` straight after it is not a command and is left alone, so a markdown heading is untouched.
* Input is split at CR, LF and CRLF, as the runner splits a stream, so a lone CR starts a line.
*
* The result is **idempotent**: a line this has neutralized matches neither rule, so neutralizing it again changes
* nothing. That is what lets a renderer that neutralizes as it builds and a facade that neutralizes the finished text
* both apply it without a second marker.
*
* The marker is one blank cell wide, so neutralized text is one column wider per marker: a line with a V2 prefix and
* two `##[` occurrences gains three.
*
* Matching is linear in the line's length for any input, so a hostile line (a long run of BOMs, say) cannot stall the
* job that logs it.
*
* This does not escape a command you mean to write: that is {@link WorkflowCommand}, whose message and property
* escaping is a different protocol. There is no detector here either, on purpose: a function that decided what is a
* command, shipped beside the code that neutralizes it, would be the implementation's own opinion, and a test using it
* would pin the output as its own oracle.
*
* @example
* ```ts
* import { CommandNeutralizer } from "@effected/github-commands";
*
* CommandNeutralizer.text("note\n::add-mask::secret\nprefix ##[error]x");
* // the `::` line starts with U+2800 and the `##[` has one before its `[`; "note" is untouched
* ```
*
* @public
*/
var CommandNeutralizer = class CommandNeutralizer {
	constructor() {}
	/**
	* Split `text` at the runner's line breaks and neutralize each line.
	*
	* @param text - text that is data, not a command
	* @returns one entry per line, in order
	*/
	static lines(text) {
		return text.split(LINE_BREAK).map(neutralize);
	}
	/**
	* Neutralize `text` and join the lines with a line feed.
	*
	* @remarks
	* Line breaks come back as LF whatever they were, which is what the runner reads them as.
	*
	* @param text - text that is data, not a command
	*/
	static text(text) {
		return CommandNeutralizer.lines(text).join("\n");
	}
	/**
	* `text` as a JSON string literal of visible characters on one line: a name a person must read exactly, such as a
	* key from an untrusted document, shown in a log line, an error message or a code span.
	*
	* @remarks
	* {@link CommandNeutralizer.text} keeps the runner from reading text as a command and leaves every character a
	* reader cannot see where it was, which is right for prose. A name is different: `id` and `i` + U+200B + `d` are
	* different keys that read alike, a right-to-left override can make one key read as another, and an empty name or
	* a trailing space shows as nothing at all. So this escapes instead of removing, and the reader sees what is there:
	*
	* - The result is `JSON.stringify(text)`, quotes included, so `""` and `" x "` are visible and a backslash, a quote,
	*   a C0 control (line feed and carriage return among them) and a lone surrogate are JSON's own escapes.
	* - Every character JSON leaves raw that a reader cannot see, or that changes what a reader sees, is spelled
	*   `\uXXXX` (a surrogate pair of them above U+FFFF): DEL and the C1 controls (U+0085 included), U+2028 and
	*   U+2029, every format character (bidi controls and marks, zero-width space, joiner and non-joiner, word joiner,
	*   U+FEFF, soft hyphen, the TAG characters), every other default-ignorable code point (variation selectors, the
	*   Hangul fillers), private-use, unassigned and noncharacter code points, the braille blank U+2800, and every
	*   space other than U+0020 (no-break, the wide spaces).
	* - A combining mark (`\p{M}`) that is the first code point of `text` is spelled `\uXXXX`, so it cannot draw over the
	*   opening quote. A combining mark anywhere later is kept raw and combines with the character before it, which may
	*   be the last character of an escape: `a` + U+0301 and the precomposed `á` (U+00E1) read alike but quote to
	*   different strings, so compare names by their quoted form, never by how they look.
	* - The `[` of every `##[` is spelled `\u005b`, with anything the runner skips allowed between the three
	*   characters as in {@link CommandNeutralizer.text}, so no line holding the result is a legacy command whatever
	*   surrounds it. The result starts with `"`, which the runner weighs, so it cannot start a `::` command either.
	*
	* The result is therefore one line, every character of it visible, and `JSON.parse` of it gives back `text`
	* exactly. Letters, digits, punctuation, combining marks after the first code point and emoji of any script are kept
	* as written; only an emoji
	* written with a variation selector or a joiner shows that selector or joiner as an escape, because exactness wins
	* over appearance here. It is not idempotent: quoting a quoted name quotes it again, as `JSON.stringify` does.
	*
	* **Budget 12 characters per input code point.** A code point is kept as written (one or two UTF-16 code units),
	* spelled as a two-character JSON escape (`\"`, `\\`, `\n`), or spelled as one `\uXXXX` (six characters, a lone
	* surrogate or the `[` of a `##[` among them), and the widest case is a code point above U+FFFF that is escaped, such
	* as a TAG character or a supplementary private-use one: a surrogate pair of escapes, twelve characters. So a name of
	* `n` code points quotes to at most `12n + 2` characters, quotes included: 770 for 64 code points. Every character
	* an escape writes is ASCII, so an escape is as many columns wide as it is characters long.
	*
	* Safe in a log line (no line break, no command; the kit's logger still neutralizes the line it writes), in an
	* error message (one line, so `Action.run`'s failure line stays one line), and in a Markdown code span such as
	* `GitHubMarkdown.code` in `@effected/github-actions`, which picks a backtick delimiter longer than any run in the
	* text. Outside a code span a Markdown renderer still reads `*`, `_` or `<` in the name, and GitHub still links a
	* `@mention` or `#123` in it: put it in a code span.
	*
	* @param text - a name that is data, read exactly
	* @returns a JSON string literal, quotes included
	*
	* @example
	* ```ts
	* import { CommandNeutralizer } from "@effected/github-commands";
	*
	* CommandNeutralizer.quote("i\u200bd"); // => "\"i\\u200bd\"", which reads `"i\u200bd"`
	* CommandNeutralizer.quote("x##[error]"); // => "\"x##\\u005berror]\""
	* ```
	*/
	static quote(text) {
		return JSON.stringify(text).replace(QUOTE_ESCAPED, TerminalText.jsonEscape).replace(LEADING_MARK, (_, mark) => `"${TerminalText.jsonEscape(mark)}`).replace(LEGACY, "$1\\u005b");
	}
};

// ../../node_modules/.pnpm/@effected+github-commands@0.11.2/node_modules/@effected/github-commands/WorkflowCommand.js
/**
* Escape a command's message.
*
* @remarks
* The percent sign is replaced **first**, and the order is load-bearing: doing
* it last would re-escape the `%` of an escape sequence this function just
* produced, turning `%0A` into `%250A`.
*/
const escapeMessage = (value) => value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
/**
* Escape a property value.
*
* @remarks
* Everything a message escapes, plus `:` and `,` — the two characters that
* delimit the property list and terminate it. An unescaped one truncates the
* command or lets a value be read as a new property.
*/
const escapeProperty = (value) => escapeMessage(value).replaceAll(":", "%3A").replaceAll(",", "%2C");
/**
* The GitHub Actions workflow-command wire protocol: `::name key=value::message`.
*
* @remarks
* **Pure.** This module renders strings and nothing else — it performs no IO
* and holds no service — which is what makes the escaping rules testable
* without a runner, and what lets a non-Actions consumer reuse the protocol.
* Writing a rendered command to stdout is the caller's job (`@effected/github-actions` does it).
*
* The escaping is the whole point of the module. A message carrying a raw
* newline does not merely render oddly: the runner reads the text after it as
* a **new command**, so an unescaped log line is a command-injection vector.
*
* @example
* ```ts
* import { WorkflowCommand } from "@effected/github-commands";
*
* WorkflowCommand.error("build failed", { file: "src/main.ts", startLine: 12 });
* // "::error file=src/main.ts,line=12::build failed"
* ```
*
* @public
*/
var WorkflowCommand = class WorkflowCommand {
	constructor() {}
	/**
	* Render an arbitrary command: `::name key=value::message`, with the message and
	* property values escaped. The primitive every other member uses.
	*
	* @remarks
	* Properties whose value is `undefined` are omitted.
	*
	* Use a name the runner registers (`error`, `warning`, `notice`, `debug`, `group`, `endgroup`, `add-mask` and the
	* rest of its list). The runner tries its V2 parser first and, if the name is not registered, rejects the line, and
	* its legacy parser then reads the line for `##[` ANYWHERE in it: a `##[` in the data of a command with an
	* unregistered name is therefore a command. {@link CommandNeutralizer} is the tool for text that is only data.
	*
	* @privateRemarks
	* The property type is written out structurally rather than as the module's
	* `CommandProperties` alias: an internal named type on a `@public` signature
	* fails the API Extractor gate, and neither an `@internal` tag nor a second
	* alias helps — only inlining does.
	*/
	static render(name, properties, message) {
		const rendered = Object.entries(properties).filter((entry) => entry[1] !== void 0).map(([key, value]) => `${key}=${escapeProperty(String(value))}`).join(",");
		return `${rendered === "" ? `::${name}::` : `::${name} ${rendered}::`}${escapeMessage(message)}`;
	}
	/** `::debug::` — shown only when `ACTIONS_STEP_DEBUG` is enabled. */
	static debug(message) {
		return WorkflowCommand.render("debug", {}, message);
	}
	/** `::notice::` with optional source annotation. */
	static notice(message, properties = {}) {
		return WorkflowCommand.render("notice", WorkflowCommand.annotation(properties), message);
	}
	/** `::warning::` with optional source annotation. */
	static warning(message, properties = {}) {
		return WorkflowCommand.render("warning", WorkflowCommand.annotation(properties), message);
	}
	/** `::error::` with optional source annotation. */
	static error(message, properties = {}) {
		return WorkflowCommand.render("error", WorkflowCommand.annotation(properties), message);
	}
	/**
	* `::group::` — opens a collapsible section in the runner log.
	*
	* @remarks
	* **The runner does not nest groups.** A second `::group::` written while
	* one is open implicitly ends the first, leaving an empty outer header and
	* a stray `::endgroup::` below it. This function renders the command and
	* knows nothing about what is already open; for nesting-aware grouping use
	* `ActionLogger.group` from `@effected/github-actions`, which writes the
	* command only at the outermost level, and reads what is open through the
	* fiber-local keyed by {@link WorkflowCommand.groupDepthKey}.
	*/
	static group(name) {
		return WorkflowCommand.render("group", {}, name);
	}
	/**
	* The key of the fiber-local that counts the groups open around the current
	* fiber: `"@effected/github-commands/GroupDepth"`.
	*
	* @remarks
	* The runner has one log stream and one open group at a time, so every kit
	* surface that writes a `::group::` must know whether one is already open,
	* whoever opened it. This package holds the key, not the fiber-local
	* itself: it is pure and imports no `effect`. Each writer builds an
	* Effect `Context.Reference<number>` with this key and a default of `0`,
	* and Effect looks a reference up by its key, so every reference built
	* from it reads and writes one slot. `ActionLogger.group` in
	* `@effected/github-actions` provides `depth + 1` around a group's body
	* and writes the command only at `0`; `Render.context` in `@effected/cli-kit`
	* reads it into `RenderContext.groupDepth`, so `Render.githubLog` renders
	* a collapsible as a group only when none is open. A consumer's own group
	* wrapper joins by doing the same: read the depth, write the command only
	* at `0`, and provide `depth + 1` around the body.
	*/
	static groupDepthKey = "@effected/github-commands/GroupDepth";
	/** `::endgroup::` — closes the open group (the runner does not nest groups; see {@link WorkflowCommand.group}). */
	static endGroup() {
		return WorkflowCommand.render("endgroup", {}, "");
	}
	/** `::add-mask::` — registers a value for redaction in the runner log. */
	static addMask(value) {
		return WorkflowCommand.render("add-mask", {}, value);
	}
	/** Map readable annotation fields onto GitHub's abbreviated wire names. */
	static annotation(properties) {
		return {
			title: properties.title,
			file: properties.file,
			line: properties.startLine,
			endLine: properties.endLine,
			col: properties.startColumn,
			endColumn: properties.endColumn
		};
	}
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/autoFormat.js
/**
* Whether the environment says the program runs under GitHub Actions, whose runner reads workflow commands out of
* the log.
*
* @remarks
* `CurrentRuntimeEnv` is read if the environment has it and is not required: without it, the answer is no.
*
* @internal
*/
const underGithubActions = gen(function* () {
	const runtime = yield* serviceOption(CurrentRuntimeEnv);
	return contains(flatMap$2(runtime, (env) => env.ci), "github-actions");
});
/**
* The renderer an audience gets when nothing says otherwise: a person is painted, a machine reads plain text.
*
* @remarks
* A CI gets GitHub's log format only where `CurrentRuntimeEnv` says it is GitHub Actions; that service is read if the
* environment has it and is not required. Shared by `Doc.print` and the failure report.
*
* @internal
*/
const autoFormat = (audience) => gen(function* () {
	if (audience === "human") return "ansi";
	if (audience === "agent") return "plain";
	return (yield* underGithubActions) ? "githubLog" : "plain";
});

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/counts.js
/**
* The label a counter shows for a count: its one label, or `one` when the count is exactly 1 and `other` otherwise.
* The count is the counter's own `n`, except in a share headline (`1/3 repos`), which reads by the denominator, the
* total, and passes it.
*
* @internal
*/
const counterLabel = (counter, count = counter.n) => typeof counter.label === "string" ? counter.label : count === 1 ? counter.label.one : counter.label.other;
/**
* The label a counter's column is headed with in a `CountsTable`: its one label, or its plural form, since a column
* holds every row's count.
*
* @internal
*/
const columnLabel = (counter) => typeof counter.label === "string" ? counter.label : counter.label.other;
/**
* The total of a `Counts` block: the caller's rule when it has one, otherwise the sum of `n` over every counter.
*
* @remarks
* Lives here, not on `Doc`, so a renderer needs nothing from `Doc` at runtime: `Doc.print` imports the renderers, and
* a renderer importing `Doc` back would make a cycle. `Doc.total` is this function.
*
* @internal
*/
const totalOf = (block) => block.total === void 0 ? block.counters.reduce((sum, counter) => sum + counter.n, 0) : block.total(block.counters);
/**
* The counters a renderer shows: every one except a zero counter that does not ask for `showZero`. `Doc.visibleCounters`
* is this function.
*
* @internal
*/
const visibleCountersOf = (block) => block.counters.filter((counter) => counter.n !== 0 || counter.showZero === true);
/**
* A `CountsTable` as the `Table` it renders as: a label column, then a column per counter key in the order the keys
* first appear, headed by that counter's label; a cell is the count painted with its status token, empty where a row
* has no counter for the key; a duration column, when some row has a `durationMs`, formatted with `Fmt.duration`; and,
* with `totalRow`, a last row summing each column (a missing count or duration is zero).
*
* @remarks
* Plain literals, not `Doc` constructors: a renderer needs nothing from `Doc` at runtime (see {@link totalOf}).
*
* @internal
*/
const countsTableOf = (block) => {
	const keys = [];
	for (const row of block.rows) for (const counter of row.counters) if (!keys.some((known) => known.key === counter.key)) keys.push(counter);
	const text = (value, token) => token === void 0 ? {
		_tag: "Text",
		value
	} : {
		_tag: "Text",
		value,
		token
	};
	const countCell = (counter) => counter === void 0 ? [] : [text(String(counter.n), counter.status.def.token)];
	const timed = block.rows.some((row) => row.durationMs !== void 0);
	const durationCell = (ms) => timed ? [ms === void 0 ? [] : [text(Fmt.duration(ms))]] : [];
	const rows = block.rows.map((row) => [
		row.label,
		...keys.map((key) => countCell(row.counters.find((counter) => counter.key === key.key))),
		...durationCell(row.durationMs)
	]);
	const totalLabel = block.totalRow === void 0 || block.totalRow === false ? void 0 : block.totalRow === true ? [text("Total")] : block.totalRow;
	const total = totalLabel === void 0 ? [] : [[
		totalLabel,
		...keys.map((key) => [text(String(block.rows.reduce((sum, row) => sum + (row.counters.find((counter) => counter.key === key.key)?.n ?? 0), 0)))]),
		...durationCell(block.rows.reduce((sum, row) => sum + (row.durationMs ?? 0), 0))
	]];
	return {
		_tag: "Table",
		columns: [
			{ header: block.labelHeader ?? [] },
			...keys.map((key) => ({ header: [text(columnLabel(key))] })),
			...timed ? [{ header: block.durationHeader ?? [text("duration")] }] : []
		],
		rows: [...rows, ...total]
	};
};

// ../../node_modules/.pnpm/@effected+walker@0.41.1_@effected+glob@0.28.1_effect@4.2.2__effect@4.2.2/node_modules/@effected/walker/internal/trimTrailing.js
/**
* `text` without its trailing run of characters `isTrailing` accepts, in time linear in the run.
*
* @internal
*/
const trimTrailing = (text, isTrailing) => {
	let end = text.length;
	while (end > 0 && isTrailing(text.charAt(end - 1))) end -= 1;
	return end === text.length ? text : text.slice(0, end);
};

// ../../node_modules/.pnpm/@effected+walker@0.41.1_@effected+glob@0.28.1_effect@4.2.2__effect@4.2.2/node_modules/@effected/walker/internal/absolute.js
/**
* A win32 path rooted on the CURRENT drive: one leading separator, not two
* (`\\server\share` and `\\?\C:\x` are UNC and device paths, which name their
* root). `path.win32.isAbsolute` calls `\repo` absolute, yet which drive it
* names depends on the process working directory — exactly like the
* drive-relative `C:x`.
*/
const CURRENT_DRIVE_ROOT = /^[\\/](?![\\/])/;
/** Whether `path` is rooted on the current drive under win32 path rules. */
const isCurrentDriveRooted = (path, sep) => sep === "\\" && CURRENT_DRIVE_ROOT.test(path);
/**
* Whether `path` names one location whatever the process working directory:
* absolute to the injected implementation, and on win32 not rooted on the
* current drive.
*/
const isPinnedAbsolute = (path, ops) => ops.isAbsolute(path) && !isCurrentDriveRooted(path, ops.sep);

// ../../node_modules/.pnpm/@effected+walker@0.41.1_@effected+glob@0.28.1_effect@4.2.2__effect@4.2.2/node_modules/@effected/walker/internal/upwardMachine.js
/** Whether `value` is an exact integer: a `number` past the safe range stands for many inodes. */
const isExact = (value) => typeof value === "bigint" || Number.isSafeInteger(value);
/** The `id` of an entry. An absent or rounded half names nothing, and nor does inode `0`, the usual "none". */
const entryId = (dev, ino) => isExact(dev) && isExact(ino) && BigInt(ino) !== 0n ? `${dev}:${ino}` : void 0;
/** Asks for the real path at `path`. */
function* realPath(path) {
	return yield {
		_tag: "RealPath",
		path
	};
}
/** Asks whether anything — a dangling link included — lives at `path` itself. */
function* present(path) {
	return yield {
		_tag: "Present",
		path
	};
}
/** Asks whether `path` exists. */
function* exists$1(path) {
	return yield {
		_tag: "Exists",
		path
	};
}
/** Asks whether the caller accepts the `marker` that exists in `dir`. A driver with no predicate accepts it. */
function* accepted(dir, marker) {
	return yield {
		_tag: "Accept",
		dir,
		marker
	};
}
/** Asks what — a dangling link included — lives at `path` itself. */
function* entryAt(path) {
	return yield {
		_tag: "Entry",
		path
	};
}
/** Asks for the text of the link at `path`. */
function* readLink(path) {
	return yield {
		_tag: "ReadLink",
		path
	};
}
const done = (value) => ({
	_tag: "Done",
	value
});
const defect = (message) => ({
	_tag: "Defect",
	message
});
/**
* The lexical chain from `start` toward the root, nearest first — `ascend`'s
* whole algorithm. Pure: it reads no filesystem, so it is not a generator.
* `name` prefixes the defect messages, so each public form reports itself.
*/
const ascendChain = (name, start, options, path) => {
	const maxDepth = options?.maxDepth ?? 256;
	if (!Number.isInteger(maxDepth) || maxDepth < 1) return defect(`${name}: maxDepth must be a positive integer, received ${maxDepth}`);
	if (options?.stopAt !== void 0 && !isPinnedAbsolute(options.stopAt, path)) return defect(`${name}: stopAt must be an absolute path, received ${JSON.stringify(options.stopAt)} (ascending from ${JSON.stringify(start)})`);
	const ceiling = options?.stopAt === void 0 ? void 0 : path.resolve(options.stopAt);
	const dirs = [];
	let current = start;
	for (let depth = 0; depth < maxDepth; depth++) {
		dirs.push(current);
		if (ceiling !== void 0 && (current === ceiling || path.resolve(current) === ceiling)) break;
		const parent = path.dirname(current);
		if (parent === current) break;
		current = parent;
	}
	return done(dirs);
};
/** The real path at `path`, or `undefined` when it cannot be resolved for any reason. */
function* realPathOrUndefined(path) {
	const answer = yield* realPath(path);
	return answer._tag === "Ok" ? answer.value : void 0;
}
/**
* `ascendWithin`: the lexical chain, stopped at the nearest ancestor whose real
* path is the ceiling's. `ceiling === undefined` is `Option.none()` — the chain
* runs to the root exactly as `ascend` gives it.
*/
function* ascendWithinMachine(name, start, ceiling, options, path) {
	const maxDepth = options?.maxDepth === void 0 ? {} : { maxDepth: options.maxDepth };
	if (ceiling === void 0) return ascendChain(name, start, maxDepth, path);
	if (!isPinnedAbsolute(ceiling, path)) return defect(`${name}: ceiling must be an absolute path, received ${JSON.stringify(ceiling)} (ascending from ${JSON.stringify(start)})`);
	const lexical = ascendChain(name, start, {
		...maxDepth,
		stopAt: ceiling
	}, path);
	if (lexical._tag === "Defect") return lexical;
	const dirs = lexical.value;
	const last = dirs.at(-1);
	if (last !== void 0 && path.resolve(last) === path.resolve(ceiling)) return lexical;
	const physical = yield* realPathOrUndefined(ceiling);
	if (physical === void 0) return lexical;
	for (let index = 0; index < dirs.length; index += 1) if ((yield* realPathOrUndefined(dirs[index] ?? "")) === physical) return done(dirs.slice(0, index + 1));
	return lexical;
}
/**
* `ascendToMarker`: the lexical chain, stopped at the nearest directory that
* holds any of `markers` the caller accepts, inclusive. Probes stop at the hit —
* nothing above it is ever touched. A refused marker is as good as an absent
* one: the directory's next marker is tried, then the next directory, and the
* refused directory stays in the chain.
*/
function* ascendToMarkerMachine(name, start, markers, options, path) {
	if (markers.length === 0) return defect(`${name}: markers must name at least one entry (ascending from ${JSON.stringify(start)})`);
	if (markers.find((marker) => marker === "") !== void 0) return defect(`${name}: a marker must be a non-empty entry name (ascending from ${JSON.stringify(start)})`);
	const chain = ascendChain(name, start, options?.maxDepth === void 0 ? {} : { maxDepth: options.maxDepth }, path);
	if (chain._tag === "Defect") return chain;
	const dirs = chain.value;
	for (let index = 0; index < dirs.length; index += 1) {
		const dir = dirs[index] ?? "";
		for (const marker of markers) if ((yield* exists$1(path.join(dir, marker))) && (yield* accepted(dir, marker))) return done(dirs.slice(0, index + 1));
	}
	return chain;
}
/** `findUpward`: the first existing candidate, directory-major, or `undefined`. */
function* findUpwardMachine(dirs, candidatesFor) {
	const candidates = [];
	for (const dir of dirs) candidates.push(...candidatesFor(dir));
	for (const candidate of candidates) if (yield* exists$1(candidate)) return done(candidate);
	return done(void 0);
}
/**
* `findUpwardAll`: every existing candidate of the nearest directory with any
* hit, in candidate order — that directory's candidates are ALL probed, so a
* second hit (an ambiguity) is never hidden; nothing above it is probed.
*/
function* findUpwardAllMachine(dirs, candidatesFor) {
	const expanded = dirs.map((dir) => ({
		dir,
		candidates: candidatesFor(dir)
	}));
	for (const { dir, candidates } of expanded) {
		const found = [];
		for (const candidate of candidates) if (yield* exists$1(candidate)) found.push(candidate);
		const [first, ...rest] = found;
		if (first !== void 0) return done({
			dir,
			found: [first, ...rest]
		});
	}
	return done(void 0);
}
/** A segment of dots and spaces only, which win32 trims to nothing or to `..`. */
const DOTS_AND_SPACES = /^[. ]+$/;
/** A win32 reserved device name, with or without an extension, in any case. */
const DEVICE_NAME = /^(?:con|prn|aux|nul|com[0-9\u00b9\u00b2\u00b3]|lpt[0-9\u00b9\u00b2\u00b3]|conin\$|conout\$) *(?:\..*)?$/i;
/** A win32 drive designator at the start of a path: `C:`, `C:x`, `C:\x`. */
const DRIVE$1 = /^[A-Za-z]:/;
/** Whether win32 reads a segment as something other than a plain entry (`.` and `..` are handled before). */
const isWin32Reserved = (segment) => segment.includes(":") || DOTS_AND_SPACES.test(segment) || DEVICE_NAME.test(segment);
/** Whether a character separates segments: the platform's separator, and `/` on win32 too. */
const separatorOf = (path) => (character) => character === path.sep || path.sep === "\\" && character === "/";
/** The non-empty segments of a path or a link's text, `.` and `..` kept. */
const segmentsOf = (text, path) => text.split(path.sep === "\\" ? /[\\/]/ : "/").filter((segment) => segment !== "");
/** An absolute path as its root and the segments under it. */
const splitRoot = (absolute, path) => {
	let root = absolute;
	for (let parent = path.dirname(root); parent !== root; parent = path.dirname(root)) root = parent;
	return {
		root,
		segments: segmentsOf(absolute.startsWith(root) ? absolute.slice(root.length) : absolute, path)
	};
};
/** `segment` as an entry of `directory`, by concatenation: `path.join` would fold a `..`. */
const childOf = (directory, segment, path) => `${trimTrailing(directory, separatorOf(path))}${path.sep}${segment}`;
/**
* Resolve `absolute` physically, segment by segment, the way the operating
* system would: a `..` after a link climbs out of the link's TARGET, never
* lexically out of the link. A first `RealPath` on the whole path settles the
* common case in one request when no `..` is present (a lexical-first
* `realpath` — node's JS `fs.realpath` — would otherwise collapse `link/..`
* before resolving the link). A path, or tail, that does not exist yet is
* resolved lexically from its real existing ancestor — but `NotFound` from a
* real-path request is NOT proof of absence: a dangling link answers it too,
* and a write through one creates its target wherever it points. So every
* `NotFound` segment is checked with `Present`, and only "nothing lives here"
* continues lexically; a dangling link (or an entry that appeared between the
* two requests) is unresolvable, its target unverified. Any failure other
* than `NotFound` makes the path unresolvable too. Fail closed throughout.
*/
function* resolvePhysical(absolute, path, win32, checkSegments, requireExisting = false) {
	const { root, segments } = splitRoot(absolute, path);
	if (checkSegments && win32) {
		for (const segment of segments) if (segment !== "." && segment !== ".." && isWin32Reserved(segment)) return {
			_tag: "Refused",
			reason: "reservedName"
		};
	}
	const real = (target) => realPath(target);
	if (!segments.includes("..")) {
		const whole = yield* real(absolute);
		if (whole._tag === "Ok") return whole;
		if (whole._tag === "Failed") return {
			_tag: "Unresolvable",
			cause: whole.cause
		};
	}
	const rootAnswer = yield* real(root);
	if (rootAnswer._tag === "Failed") return {
		_tag: "Unresolvable",
		cause: rootAnswer.cause
	};
	let current = rootAnswer._tag === "Ok" ? rootAnswer.value : root;
	for (const segment of segments) {
		if (segment === ".") continue;
		if (segment === "..") {
			current = path.dirname(current);
			continue;
		}
		const next = childOf(current, segment, path);
		const answer = yield* real(next);
		if (answer._tag === "Failed") return {
			_tag: "Unresolvable",
			cause: answer.cause
		};
		if (answer._tag === "Ok") {
			current = answer.value;
			continue;
		}
		const entry = yield* present(next);
		if (entry._tag === "Failed") return {
			_tag: "Unresolvable",
			cause: entry.cause
		};
		if (entry._tag === "Present") return {
			_tag: "Unresolvable",
			cause: answer.cause
		};
		if (requireExisting) return {
			_tag: "Refused",
			reason: "outside"
		};
		current = next;
	}
	return {
		_tag: "Ok",
		value: current
	};
}
/**
* `confineReal`: the candidate's real path when it lies strictly inside the
* base's real path — or, under `allowBase`, is the base's real path — or why
* not. A relative `base` is a wiring defect.
*/
function* confineRealMachine(name, base, candidate, path, within = false, allowBase = false) {
	if (base.includes("\0") || !isPinnedAbsolute(base, path)) return defect(`${name}: base must be an absolute path, received ${JSON.stringify(base)}`);
	const refuse = (reason) => done({
		_tag: "Refused",
		reason
	});
	if (candidate.includes("\0")) return refuse("nulByte");
	if (candidate === "" && !allowBase) return refuse("empty");
	if (within && !path.isAbsolute(candidate)) return refuse("absolute");
	const win32 = path.sep === "\\";
	const isSep = separatorOf(path);
	if (win32 && DRIVE$1.test(candidate) && !path.isAbsolute(candidate)) return refuse("absolute");
	if (isCurrentDriveRooted(candidate, path.sep)) return refuse("absolute");
	const full = path.isAbsolute(candidate) ? candidate : childOf(base, candidate, path);
	const baseReal = yield* resolvePhysical(base, path, win32, false);
	if (baseReal._tag === "Unresolvable") return done({
		_tag: "BaseUnresolvable",
		cause: baseReal.cause
	});
	if (baseReal._tag !== "Ok") return done(baseReal);
	const candidateReal = yield* resolvePhysical(full, path, win32, true, within !== false && within.requireExisting);
	if (candidateReal._tag !== "Ok") return done(candidateReal);
	const root = trimTrailing(baseReal.value, isSep);
	const resolved = trimTrailing(candidateReal.value, isSep);
	if (within && resolved === root) return done({
		_tag: "Ok",
		value: ""
	});
	if (resolved === root) return allowBase ? done({
		_tag: "Ok",
		value: candidateReal.value
	}) : refuse("empty");
	if (!resolved.startsWith(`${root}${path.sep}`)) return refuse("outside");
	if (within) return done({
		_tag: "Ok",
		value: resolved.slice(root.length + 1).split(path.sep).join("/")
	});
	return done({
		_tag: "Ok",
		value: candidateReal.value
	});
}

// ../../node_modules/.pnpm/@effected+walker@0.41.1_@effected+glob@0.28.1_effect@4.2.2__effect@4.2.2/node_modules/@effected/walker/internal/upwardDrivers.js
const codeOf = (error) => typeof error === "object" && error !== null ? error.code : void 0;
const isNotFound = (error) => codeOf(error) === "ENOENT";
/** A path that runs through a file. Core's `BadResource` covers other codes too, so the code decides in both forms. */
const isThroughFile = (error) => codeOf(error) === "ENOTDIR";
/**
* Runs a machine against core's `FileSystem`. A machine's `Defect` dies.
* `accept` answers the machine's `Accept` requests, its failure ending the run;
* without one every marker is accepted.
*/
const runUpward = (machine, accept) => gen(function* () {
	const fs = yield* FileSystem;
	const answer = (request) => {
		if (request._tag === "Accept") return accept === void 0 ? succeed$1(true) : accept(request.dir, request.marker);
		if (request._tag === "Exists") return fs.exists(request.path).pipe(orElseSucceed(() => false));
		if (request._tag === "Present") return fs.lstat(request.path).pipe(map$1(() => ({ _tag: "Present" })), catch_((error) => succeed$1(error.reason._tag === "NotFound" ? { _tag: "NotFound" } : {
			_tag: "Failed",
			cause: error
		})));
		if (request._tag === "Entry") return fs.lstat(request.path).pipe(map$1((info) => ({
			_tag: "Entry",
			kind: info.type === "Directory" || info.type === "SymbolicLink" ? info.type : "Other",
			id: entryId(info.dev, getOrUndefined(info.ino))
		})), catch_((error) => succeed$1(error.reason._tag === "NotFound" || isThroughFile(error.reason.cause) ? {
			_tag: "NotFound",
			cause: error
		} : {
			_tag: "Failed",
			cause: error
		})));
		if (request._tag === "ReadLink") return fs.readLink(request.path).pipe(map$1((value) => ({
			_tag: "Ok",
			value
		})), catch_((cause) => succeed$1({
			_tag: "Failed",
			cause
		})));
		return fs.realPath(request.path).pipe(map$1((value) => ({
			_tag: "Ok",
			value
		})), catch_((error) => succeed$1(error.reason._tag === "NotFound" ? {
			_tag: "NotFound",
			cause: error
		} : {
			_tag: "Failed",
			cause: error
		})));
	};
	let step = machine.next();
	while (step.done !== true) step = machine.next(yield* answer(step.value));
	const result = step.value;
	if (result._tag === "Defect") return yield* die(new Error(result.message));
	return result.value;
});
/** Runs a machine against a synchronous port. A machine's `Defect` throws, and so does a throwing `accept`. */
const runUpwardSync = (machine, fileSystem, accept) => {
	const answer = (request) => {
		if (request._tag === "Accept") return accept === void 0 || accept(request.dir, request.marker);
		if (request._tag === "Exists") try {
			fileSystem.stat(request.path);
			return true;
		} catch {
			return false;
		}
		if (request._tag === "Present") try {
			fileSystem.lstat(request.path);
			return { _tag: "Present" };
		} catch (cause) {
			return isNotFound(cause) ? { _tag: "NotFound" } : {
				_tag: "Failed",
				cause
			};
		}
		if (request._tag === "Entry") try {
			const stats = fileSystem.lstat(request.path);
			return {
				_tag: "Entry",
				kind: stats.isSymbolicLink() ? "SymbolicLink" : stats.isDirectory() ? "Directory" : "Other",
				id: entryId(stats.dev, stats.ino)
			};
		} catch (cause) {
			return isNotFound(cause) || isThroughFile(cause) ? {
				_tag: "NotFound",
				cause
			} : {
				_tag: "Failed",
				cause
			};
		}
		if (request._tag === "ReadLink") try {
			return {
				_tag: "Ok",
				value: fileSystem.readLink?.(request.path) ?? ""
			};
		} catch (cause) {
			return {
				_tag: "Failed",
				cause
			};
		}
		try {
			return {
				_tag: "Ok",
				value: fileSystem.realPath(request.path)
			};
		} catch (cause) {
			return isNotFound(cause) ? {
				_tag: "NotFound",
				cause
			} : {
				_tag: "Failed",
				cause
			};
		}
	};
	let step = machine.next();
	while (step.done !== true) step = machine.next(answer(step.value));
	const result = step.value;
	if (result._tag === "Defect") throw new Error(result.message);
	return result.value;
};

// ../../node_modules/.pnpm/@effected+walker@0.41.1_@effected+glob@0.28.1_effect@4.2.2__effect@4.2.2/node_modules/@effected/walker/Walker.js
/**
* Upward path traversal primitives: the directory chain from a start path to the
* root, and first-match scans over it.
*
* @public
*/
var Walker = class Walker {
	constructor() {}
	/**
	* Ascend from `start` toward the filesystem root, yielding each directory,
	* nearest first.
	*
	* @remarks
	* Lexical, not physical: `Path.dirname` does not resolve symlinks, so ascending
	* out of a symlinked directory follows the path you were given rather than the
	* real filesystem parent. That is deliberate — config discovery wants the file
	* nearest the path the user named.
	*
	* Bounded twice over: `dirname` is a fixpoint at the root, and `maxDepth` guards
	* a pathological `Path` implementation that never reaches one.
	*
	* `stopAt` is compared in normalized form — see {@link AscendOptions.stopAt}.
	* Comparing raw strings would let an unnormalized ceiling match nothing and
	* the ascent run silently to the filesystem root, which is the unbounded walk
	* the option exists to prevent. A relative ceiling **dies** for the same
	* reason — resolving one against `process.cwd()` would reintroduce the
	* silent-wrong-walk failure through a different door. See
	* {@link AscendOptions.stopAt} for why that is a defect rather than a typed
	* error; the error channel stays `never`.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { Effect } from "effect";
	*
	* const program = Effect.gen(function* () {
	* 	// => ["/repo/packages/app", "/repo/packages", "/repo"]
	* 	return yield* Walker.ascend("/repo/packages/app", { stopAt: "/repo" });
	* });
	* // Requires `Path` from the platform layer.
	* ```
	*/
	static ascend(start, options) {
		return gen(function* () {
			const path = yield* Path;
			const chain = ascendChain("Walker.ascend", start, options, path);
			if (chain._tag === "Defect") return yield* die(new Error(chain.message));
			return chain.value;
		});
	}
	/**
	* {@link Walker.ascend} bounded by a PHYSICAL ceiling: stops at the nearest
	* directory whose real path is the ceiling's real path, inclusive.
	*
	* @remarks
	* Use this when the ceiling came from something that resolves symlinks —
	* `Git.repoRoot` (`git rev-parse --show-toplevel`) above all. `ascend`
	* compares `stopAt` lexically, so when `start` is reached through a symlink
	* (every macOS tmpdir: `/var` → `/private/var`; any symlinked checkout) the
	* chain never spells git's root, the ceiling never matches, and the walk
	* runs silently to the filesystem root.
	*
	* The chain is still the lexical one derived from `start`, exactly as
	* `ascend` yields it; only the stopping test is physical. A ceiling the
	* chain already spells stops without touching the filesystem. Otherwise each
	* ancestor's `realPath` is compared with the ceiling's, and a failed probe
	* is absorbed as "not the ceiling", as {@link Walker.firstMatch} absorbs
	* one. A ceiling that names no ancestor, or cannot itself be resolved,
	* leaves the chain running to the filesystem root, as `ascend` does.
	*
	* The ceiling is an `Option` so "no ceiling" is spelled explicitly:
	* `Option.none()` ascends to the filesystem root exactly as `ascend(start)`
	* does, which is the natural answer outside any repository —
	* `Walker.ascendWithin(start, yield* Effect.option(git.repoRoot(start)))`.
	* A present ceiling must be absolute; a relative one **dies**, for the
	* reasons {@link AscendOptions.stopAt} gives.
	*/
	static ascendWithin(start, ceiling, options) {
		return gen(function* () {
			const path = yield* Path;
			return yield* runUpward(ascendWithinMachine("Walker.ascendWithin", start, getOrUndefined(ceiling), options, path));
		});
	}
	/**
	* The first candidate whose `predicate` reports true, or `Option.none()`.
	*
	* @remarks
	* Each predicate is absorbed **individually**: a failure on one candidate is
	* treated as "this candidate did not match" and the scan continues. One
	* unreadable ancestor must never abort the walk, or a permission error deep in
	* the tree would hide a valid root above it. Not-found and cannot-look are
	* therefore indistinguishable to the caller; discovery is best-effort.
	*
	* `Effect.catch` catches failures, **not defects**. A predicate that throws is
	* programmer error and surfaces as a defect. Do not change this to
	* `Effect.catchCause` — the distinction is load-bearing.
	*/
	static firstMatch(candidates, predicate) {
		return gen(function* () {
			for (const candidate of candidates) if (yield* catch_(predicate(candidate), () => succeed$1(false))) return some(candidate);
			return none$1();
		});
	}
	/**
	* The first existing path among the candidates `candidatesFor` produces for each
	* directory in `dirs`, scanned in order. Nearer directories win.
	*
	* @remarks
	* Candidates materialize up front, bounded by `dirs.length × candidatesFor`'s
	* output — a few hundred strings under the default `maxDepth`.
	*/
	static findUpward(dirs, candidatesFor) {
		return map$1(runUpward(findUpwardMachine(dirs, candidatesFor)), fromUndefinedOr);
	}
	/**
	* The first directory in `dirs` that `isRoot` accepts.
	*
	* @remarks
	* `firstMatch` over the directories themselves — the candidate expansion is the
	* identity. `isRoot` is a caller-supplied marker test (a `.git` entry, a
	* `pnpm-workspace.yaml`), and its failures are absorbed per directory.
	*/
	static findRoot(dirs, isRoot) {
		return Walker.firstMatch(dirs, isRoot);
	}
	/**
	* {@link Walker.ascend} stopped at the nearest directory that holds any of
	* `markers`, inclusive: the chain from `start` up to and including the
	* first directory with a `.git` (or whatever the markers name) entry.
	*
	* @remarks
	* A marker is an entry NAME probed with `FileSystem.exists` in each
	* directory, nearest first, so any entry kind counts — a `.git` directory,
	* or the `.git` FILE of a worktree or submodule — and a link counts when it
	* resolves. The probes stop at the hit: nothing above the directory that
	* holds a marker is ever touched. With no marker anywhere the chain runs to
	* the filesystem root, exactly as `ascend(start)` gives it.
	*
	* A failed probe is absorbed as "no marker here", as
	* {@link Walker.firstMatch} absorbs one, so one unreadable directory never
	* hides a marker above it. An empty `markers` list, or an empty marker
	* name, is a **defect**: the first would silently ask for the unbounded
	* walk and the second would match every directory, and both are
	* statically wrong at the call site. An invalid `maxDepth` dies exactly as
	* `ascend`'s does.
	*
	* There is no `stopAt` here: a marker stop and a lexical ceiling answer the
	* same question two ways. To bound a marker walk by a ceiling as well,
	* take the shorter of the two chains.
	*
	* `options.accept` judges each marker found, and one it refuses does not
	* stop the walk: see {@link AscendToMarkerOptions.accept} for the order,
	* for several markers in one directory, and for a predicate that fails.
	* The chain stays contiguous. A directory whose marker was refused is
	* still in it, because refusing the marker only says the walk does not end
	* there. When every marker is refused the chain runs to the filesystem
	* root, exactly as when there is none, so the chain's last element is not
	* proof that a marker was accepted.
	*
	* To find the accepted directory itself, such as a repository root that
	* another user cannot plant and that needs no `git` process, give the same
	* predicate to {@link Walker.findRoot}, which answers `Option.none()` when
	* there is none. The second example does this. It reads owners with
	* `FileSystem.lstat`, which describes a link itself, where `stat` would
	* answer the owner of the link's target. It is a check of ownership, not
	* of the repository: it reads no git configuration, so it does not honour
	* `safe.directory`, and it climbs past a repository it refuses, where git
	* stops with an error. Windows has no `process.getuid` and no uid to
	* compare.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { Effect } from "effect";
	*
	* const program = Effect.gen(function* () {
	* 	// With `.git` in /repo: ["/repo/packages/app", "/repo/packages", "/repo"]
	* 	return yield* Walker.ascendToMarker("/repo/packages/app", [".git"]);
	* });
	* // Requires `FileSystem` and `Path` from the platform layer.
	* ```
	*
	* @example
	* An ownership-aware repository root that spawns nothing.
	*
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { Effect, FileSystem, Option, Path } from "effect";
	*
	* // The directory and the marker entry are both `uid`'s, and the entry is no link.
	* const ownedBy = (uid: number) => (dir: string, marker: string) =>
	* 	Effect.gen(function* () {
	* 		const fs = yield* FileSystem.FileSystem;
	* 		const path = yield* Path.Path;
	* 		const directory = yield* fs.stat(dir);
	* 		const entry = yield* fs.lstat(path.join(dir, marker));
	* 		return entry.type !== "SymbolicLink" && [directory, entry].every((info) => Option.contains(info.uid, uid));
	* 	});
	*
	* // `uid` is `process.getuid()` at the application's edge.
	* const repositoryRoot = (start: string, uid: number) =>
	* 	Effect.gen(function* () {
	* 		const dirs = yield* Walker.ascend(start);
	* 		return yield* Walker.findRoot(dirs, (dir) => ownedBy(uid)(dir, ".git"));
	* 	});
	*
	* // The same predicate, bounding a chain.
	* const withinRepository = (start: string, uid: number) =>
	* 	Walker.ascendToMarker(start, [".git"], { accept: ownedBy(uid) });
	* ```
	*/
	static ascendToMarker(start, markers, options) {
		return gen(function* () {
			const path = yield* Path;
			return yield* runUpward(ascendToMarkerMachine("Walker.ascendToMarker", start, markers, options, path), options?.accept);
		});
	}
	/**
	* Every existing candidate of the NEAREST directory in `dirs` that has any,
	* or `Option.none()` — {@link Walker.findUpward} for a caller that must see
	* a second hit (an ambiguity) rather than have the first one chosen.
	*
	* @remarks
	* Directories are scanned in order, and every candidate of a directory is
	* probed before the scan ascends; the scan stops after the first directory
	* with a hit, so nothing above it is probed. `found` keeps the order
	* `candidatesFor` produced and is never empty. A failed probe is absorbed
	* as "not there", as in `findUpward`, so not-found and cannot-look are
	* indistinguishable here too.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { Effect, Option } from "effect";
	*
	* const program = Effect.gen(function* () {
	* 	const dirs = yield* Walker.ascend("/repo/packages/app");
	* 	const hits = yield* Walker.findUpwardAll(dirs, (dir) => [`${dir}/tool.config.ts`, `${dir}/tool.config.js`]);
	* 	// Two config files in one directory is the caller's ambiguity to report.
	* 	return Option.map(hits, ({ found }) => found.length > 1);
	* });
	* ```
	*/
	static findUpwardAll(dirs, candidatesFor) {
		return map$1(runUpward(findUpwardAllMachine(dirs, candidatesFor)), fromUndefinedOr);
	}
	/**
	* {@link Walker.ascend}, synchronously, over a caller-supplied path
	* implementation.
	*
	* @remarks
	* The same chain from the same code: lexical, nearest first, `stopAt`
	* inclusive and compared in resolved form. A relative `stopAt` or an
	* invalid `maxDepth` is a defect, which here THROWS, since there is no
	* error channel to die through. For a caller with no Effect runtime (a CLI
	* helper that runs before one, a bundler-plugin hook); inside Effect, use
	* `ascend`.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerPath } from "@effected/walker/node-sync";
	*
	* const dirs = Walker.ascendSync("/repo/packages/app", { stopAt: "/repo", path: nodeWalkerPath });
	* // => ["/repo/packages/app", "/repo/packages", "/repo"]
	* ```
	*/
	static ascendSync(start, options) {
		const chain = ascendChain("Walker.ascendSync", start, options, options.path);
		if (chain._tag === "Defect") throw new Error(chain.message);
		return chain.value;
	}
	/**
	* {@link Walker.ascendWithin}, synchronously, over a caller-supplied port:
	* the lexical chain stopped at the nearest directory whose `realPath` is
	* the ceiling's.
	*
	* @remarks
	* The same walk from the same code as `ascendWithin`: `Option.none()` is
	* exactly `ascendSync(start)`, a ceiling the chain already spells costs no
	* `realPath`, a `realPath` that throws is absorbed as "not the ceiling",
	* and an unresolvable ceiling leaves the lexical chain standing. A
	* relative ceiling or an invalid `maxDepth` throws.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerSyncOps } from "@effected/walker/node-sync";
	* import { Option } from "effect";
	*
	* const dirs = Walker.ascendWithinSync("/repo/packages/app", Option.some("/repo"), nodeWalkerSyncOps);
	* ```
	*/
	static ascendWithinSync(start, ceiling, options) {
		return runUpwardSync(ascendWithinMachine("Walker.ascendWithinSync", start, getOrUndefined(ceiling), options, options.path), options.fileSystem);
	}
	/**
	* {@link Walker.ascendToMarker}, synchronously, over a caller-supplied port.
	*
	* @remarks
	* The same walk from the same code. A marker exists when the port's `stat`
	* (links followed) answers for it; a `stat` that throws, for any reason,
	* is "no marker here", as the `Effect` form absorbs a failed probe. An
	* empty `markers` list, an empty marker name or an invalid `maxDepth`
	* throws. `options.accept` judges each marker found, as in the `Effect`
	* form, and a throw from it propagates.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerSyncOps } from "@effected/walker/node-sync";
	*
	* const dirs = Walker.ascendToMarkerSync("/repo/packages/app", [".git"], nodeWalkerSyncOps);
	* ```
	*/
	static ascendToMarkerSync(start, markers, options) {
		return runUpwardSync(ascendToMarkerMachine("Walker.ascendToMarkerSync", start, markers, options, options.path), options.fileSystem, options.accept);
	}
	/**
	* {@link Walker.findUpward}, synchronously, over a caller-supplied port: the
	* first existing candidate, directory-major, or `Option.none()`.
	*
	* @remarks
	* The same scan from the same code. A candidate exists when the port's
	* `stat` (links followed) answers for it; a `stat` that throws is "not
	* there". A throwing `candidatesFor` throws before any probe.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerSyncOps } from "@effected/walker/node-sync";
	*
	* const dirs = Walker.ascendSync("/repo/packages/app", { path: nodeWalkerSyncOps.path });
	* const workspace = Walker.findUpwardSync(dirs, (dir) => [`${dir}/pnpm-workspace.yaml`], nodeWalkerSyncOps);
	* ```
	*/
	static findUpwardSync(dirs, candidatesFor, ops) {
		return fromUndefinedOr(runUpwardSync(findUpwardMachine(dirs, candidatesFor), ops.fileSystem));
	}
	/**
	* The nearest directory in `dirs` that `accept` takes, with the value it
	* answered, or `Option.none()` — an upward search that validates what it
	* finds, synchronously.
	*
	* @remarks
	* Directories are tried in order, nearest first, and the scan stops at the
	* first `Option.some`: nothing above it is asked. `accept` does the
	* reading, so "the nearest VALID `package.json`" is an accept that reads
	* and parses the candidate (through the port's `readFile`) and answers
	* `Option.none()` for one that is missing or does not parse, and the scan
	* keeps climbing. Walker itself touches no filesystem here.
	*
	* Take `dirs` from {@link Walker.ascendSync}, {@link Walker.ascendWithinSync}
	* or {@link Walker.ascendToMarkerSync}, so the search stops where they stop:
	* a lexical or physical ceiling, or a marker. `accept` is never asked about
	* a directory outside `dirs`.
	*
	* With `options.cache`, each directory's answer is memoized — an
	* `Option.none()` as much as an `Option.some` — and a cached directory is
	* not asked again, so repeated searches under one tree read each ancestor
	* once. Invalidation is the caller's; see
	* {@link FindUpwardSyncWithOptions.cache}.
	*
	* `accept` should answer, not throw: a throw propagates as the caller's
	* defect, and nothing is cached for that directory. Wrap a parse in
	* `try`/`catch` and answer `Option.none()`.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerSyncOps } from "@effected/walker/node-sync";
	* import { Option } from "effect";
	*
	* const ops = nodeWalkerSyncOps;
	* const cache = new Map<string, Option.Option<string>>();
	* const packageName = (dir: string): Option.Option<string> => {
	* 	try {
	* 		const manifest: unknown = JSON.parse(ops.fileSystem.readFile(ops.path.join(dir, "package.json")));
	* 		const name = typeof manifest === "object" && manifest !== null ? Reflect.get(manifest, "name") : undefined;
	* 		return typeof name === "string" ? Option.some(name) : Option.none();
	* 	} catch {
	* 		return Option.none();
	* 	}
	* };
	* const dirs = Walker.ascendSync("/repo/packages/app/src", { path: ops.path });
	* const owner = Walker.findUpwardSyncWith(dirs, packageName, { cache });
	* // => Option.some({ dir: "/repo/packages/app", value: "app" })
	* ```
	*/
	static findUpwardSyncWith(dirs, accept, options) {
		const cache = options?.cache;
		for (const dir of dirs) {
			let answer = cache?.get(dir);
			if (answer === void 0) {
				answer = accept(dir);
				cache?.set(dir, answer);
			}
			if (isSome(answer)) return some({
				dir,
				value: answer.value
			});
		}
		return none$1();
	}
	/**
	* {@link Walker.findUpwardSyncWith}, with an effectful `accept` — the nearest
	* directory in `dirs` that `accept` takes, with the value it answered.
	*
	* @remarks
	* The same scan and the same cache contract: directories are tried in
	* order, nearest first, and the scan stops at the first `Option.some`.
	* `accept` answers `Effect<Option<A>, E, R>`; its failure `E` is not
	* absorbed — it fails the search, and nothing is cached for that
	* directory. To treat a read failure as "not valid", recover inside
	* `accept` (`Effect.catch(() => Effect.succeed(Option.none()))`). With
	* `options.cache`, each directory's answer is memoized, `Option.none()`
	* included, and a cached directory is not asked again; invalidation is the
	* caller's. Take `dirs` from {@link Walker.ascend}, {@link Walker.ascendWithin}
	* or {@link Walker.ascendToMarker} so the search stops where they stop.
	*
	* @example
	* ```ts
	* import { Effect, FileSystem, Option } from "effect";
	* import { Walker } from "@effected/walker";
	*
	* const packageName = (dir: string) =>
	* 	Effect.gen(function* () {
	* 		const fs = yield* FileSystem.FileSystem;
	* 		const text = yield* fs.readFileString(`${dir}/package.json`);
	* 		const name: unknown = Reflect.get(JSON.parse(text), "name");
	* 		return typeof name === "string" ? Option.some(name) : Option.none();
	* 	}).pipe(Effect.catch(() => Effect.succeed(Option.none<string>())));
	*
	* const owner = (dirs: ReadonlyArray<string>) => Walker.findUpwardWith(dirs, packageName);
	* ```
	*/
	static findUpwardWith(dirs, accept, options) {
		const cache = options?.cache;
		return gen(function* () {
			for (const dir of dirs) {
				let answer = cache?.get(dir);
				if (answer === void 0) {
					answer = yield* accept(dir);
					cache?.set(dir, answer);
				}
				if (isSome(answer)) return some({
					dir,
					value: answer.value
				});
			}
			return none$1();
		});
	}
	/**
	* {@link Walker.findUpwardAll}, synchronously, over a caller-supplied port.
	*
	* @remarks
	* The same scan from the same code: every existing candidate of the
	* nearest directory with any, in candidate order, and nothing above it
	* probed. A candidate exists when the port's `stat` answers for it.
	*
	* @example
	* ```ts
	* import { Walker } from "@effected/walker";
	* import { nodeWalkerSyncOps } from "@effected/walker/node-sync";
	*
	* const dirs = Walker.ascendSync("/repo/packages/app", { path: nodeWalkerSyncOps.path });
	* const hits = Walker.findUpwardAllSync(dirs, (dir) => [`${dir}/a.config.ts`, `${dir}/a.config.js`], nodeWalkerSyncOps);
	* ```
	*/
	static findUpwardAllSync(dirs, candidatesFor, ops) {
		return fromUndefinedOr(runUpwardSync(findUpwardAllMachine(dirs, candidatesFor), ops.fileSystem));
	}
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/linkScheme.js
/** The URL schemes a link may have, besides a relative URL. */
const ALLOWED = /* @__PURE__ */ new Set([
	"http",
	"https",
	"mailto",
	"file",
	"vscode",
	"vscode-insiders"
]);
/**
* Whether a link may point at this URL: its scheme is one of `http`, `https`, `mailto`, `file`, `vscode` and
* `vscode-insiders`, or it has none (a relative URL or a fragment).
*
* @remarks
* The scheme is read from a normalised copy, with control characters and whitespace removed and the case folded,
* because a browser ignores them inside a scheme (`java<tab>script:`). One list serves every renderer that writes a
* link, so `javascript:`, `data:` and the like are refused the same way in markdown and in a terminal's OSC 8.
*
* @internal
*/
const isAllowedLinkUrl = (url) => {
	const scheme = /^([a-z][a-z0-9+.-]*):/.exec(sanitize(url).replace(/\s/g, "").toLowerCase());
	return scheme === null || ALLOWED.has(scheme[1]);
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/linkTarget.js
/**
* A Windows drive path (`C:\x`, `C:/x`): absolute whatever the `Path` flavour, so never resolved against a directory.
*
* The one false positive is a relative POSIX path whose first directory is a single letter followed by a colon, such
* as `a:/b.txt`, which reads as drive `a`. Such a filename is vanishingly rare, and recognising a drive is what makes
* `C:\x` work on a POSIX `Path`, where it is otherwise a relative filename. A colon anywhere else (`/a/C:b`,
* `./C:x`, `src/C:/x.ts`) is data and stays encoded.
*
* @internal
*/
const DRIVE = /^[A-Za-z]:[\\/]/;
/**
* A UNC path (`\\server\share\a.ts`, `//server/share/a.ts`): neither a drive nor a path on this machine, so it has no
* link target. Left to a POSIX `Path` it would be read as a relative filename and linked to a file that does not exist.
*
* @internal
*/
const UNC = /^(?:\\\\|\/\/)/;
/**
* RFC 3986: everything but the unreserved characters is percent-encoded, in each segment, and `/` is kept.
*
* @internal
*/
const encodePath = (path) => toWellFormed(path).split("/").map((segment) => encodeURIComponent(segment).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)).join("/");
/**
* The encoded path part of a `file:` URL for an absolute path (the part after `file://`), or `undefined` for a UNC
* path. One builder, so `CliLinks` and `Render.markdown` link a file the same way.
*
* @remarks
* A drive path keeps its drive and becomes `/C:/x/y.ts`: the colon is part of the URL's path, not data to encode.
*
* @internal
*/
const fileUrlPath = (absolute) => {
	if (UNC.test(absolute)) return void 0;
	if (DRIVE.test(absolute)) return `/${absolute.slice(0, 2)}${encodePath(absolute.slice(2).replace(/\\/g, "/"))}`;
	return encodePath(absolute.startsWith("/") ? absolute : `/${absolute.replace(/\\/g, "/")}`);
};
/**
* A URL for an OSC 8 sequence: every character outside printable ASCII (32 to 126) is percent-encoded as its UTF-8
* bytes, as the OSC 8 convention asks, and nothing already encoded is touched, so `%C3%A9` is not encoded twice.
*
* @internal
*/
const encodeForOsc8 = (url) => toWellFormed(url).replace(/[^\x20-\x7e]/gu, (char) => encodeURIComponent(char));

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/paths.js
const SLASH = 47;
const BACKSLASH = 92;
const isSeparator = (code) => code === SLASH || code === BACKSLASH;
/** A path spelled as only Windows spells an absolute one: a drive and a separator, or two leading backslashes. */
const isWin32Absolute = (path) => DRIVE.test(path) || path.charCodeAt(0) === BACKSLASH && path.charCodeAt(1) === BACKSLASH;
/**
* The flavour the paths are read in: the one `separator` names, else win32 when any path is spelled as a Windows
* absolute path, else POSIX. It depends on the arguments alone.
*/
const flavourOf = (separator, paths) => separator === "/" ? "posix" : separator === "\\" || paths.some(isWin32Absolute) ? "win32" : "posix";
const parse = (path, flavour) => {
	let root = "";
	let drive = "";
	let rest = path;
	if (flavour === "win32") {
		if (DRIVE.test(path)) {
			drive = path.slice(0, 2);
			root = drive.toLowerCase();
			rest = path.slice(2);
		} else if (isSeparator(path.charCodeAt(0))) root = isSeparator(path.charCodeAt(1)) ? "//" : "/";
	} else if (path.charCodeAt(0) === SLASH) root = "/";
	const segments = [];
	let up = 0;
	for (const part of flavour === "win32" ? rest.split(/[\\/]/) : rest.split("/")) {
		if (part === "" || part === ".") continue;
		if (part !== "..") segments.push(part);
		else if (segments.length > 0) segments.pop();
		else if (root === "") up += 1;
	}
	return {
		root,
		drive,
		up,
		segments
	};
};
/** `climb` `..` segments, then `names`. */
const climbing = (climb, names) => [...Array.from({ length: climb }, () => ".."), ...names];
const format = (parsed, flavour) => {
	const sep = flavour === "win32" ? "\\" : "/";
	const body = climbing(parsed.up, parsed.segments).join(sep);
	if (parsed.root === "") return body === "" ? "." : body;
	if (parsed.root === "/") return `${sep}${body}`;
	if (parsed.root === "//") return `${sep}${sep}${body}`;
	return `${parsed.drive}${sep}${body}`;
};
/**
* The `/`-joined path from `base` to `path`, `.` when they are the same place, or `None` when no relative path can be
* named or it climbs more than `climb` directories.
*
* @internal
*/
const relative = (base, path, options) => {
	const flavour = flavourOf(options?.separator, [base, path]);
	const from = parse(base, flavour);
	const to = parse(path, flavour);
	if (from.root !== to.root) return none$1();
	let climb;
	let rest;
	if (from.up === to.up) {
		let shared = 0;
		while (shared < from.segments.length && shared < to.segments.length && from.segments[shared] === to.segments[shared]) shared += 1;
		climb = from.segments.length - shared;
		rest = to.segments.slice(shared);
	} else if (to.up > from.up && from.segments.length === 0) {
		climb = to.up - from.up;
		rest = to.segments;
	} else return none$1();
	const requested = options?.climb;
	if (climb > (requested === void 0 ? Number.POSITIVE_INFINITY : Number.isNaN(requested) ? 0 : Math.max(requested, 0))) return none$1();
	const joined = climbing(climb, rest).join("/");
	return some(joined === "" ? "." : joined);
};
/**
* `path` itself when it is absolute, and `path` under `base` otherwise, normalized, in the flavour's own separator.
*
* @internal
*/
const resolve = (base, path, options) => {
	const flavour = flavourOf(options?.separator, [base, path]);
	const to = parse(path, flavour);
	if (to.root !== "") return format(to, flavour);
	const from = parse(base, flavour);
	const kept = Math.max(0, from.segments.length - to.up);
	const up = from.root === "" ? from.up + (to.up - (from.segments.length - kept)) : 0;
	return format({
		...from,
		up,
		segments: [...from.segments.slice(0, kept), ...to.segments]
	}, flavour);
};
/**
* The file a link target names: `file` as it is, or `file` under `base` when the target has one. `undefined` when a
* target with a `base` names a file that is not at or under it (an absolute path elsewhere, a `..` that climbs out),
* which has no link, and so has any file under a UNC `base`, which a POSIX reading would take for a local directory.
*
* @internal
*/
const linkedFile = (target) => {
	if (target.base === void 0) return target.file;
	if (UNC.test(target.base)) return void 0;
	const resolved = resolve(target.base, target.file);
	return isSome(relative(target.base, resolved, { climb: 0 })) ? resolved : void 0;
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/CliLinks.js
/** ESC, built at run time: a bundler may print a control-character escape into a bundle as a raw byte. */
const ESC$1 = String.fromCodePoint(27);
const MODES = [
	"auto",
	"vscode",
	"file",
	"off"
];
const parseSetting = (raw) => MODES.find((mode) => mode === raw.trim().toLowerCase());
/** A URL with its control characters and line breaks removed: none is legal in one, and each could end an OSC 8 early. */
const cleanUrl = (url) => sanitize(url.replace(/[\r\n]/g, ""));
const makeTarget = (mode, absolute) => (target) => {
	if ("url" in target) {
		const url = cleanUrl(target.url);
		return url === "" || !isAllowedLinkUrl(url) ? none$1() : some(url);
	}
	if (mode === "off") return none$1();
	const file = linkedFile(target);
	const resolved = file === void 0 ? void 0 : absolute(file);
	if (resolved === void 0) return none$1();
	const path = fileUrlPath(resolved);
	if (path === void 0) return none$1();
	if (mode === "file") return some(`file://${path}`);
	const position = target.line === void 0 ? "" : target.col === void 0 ? `:${target.line}` : `:${target.line}:${target.col}`;
	return some(`vscode://file${path}${position}`);
};
const isDirectory = (fs, path) => fs.stat(path).pipe(map$1((info) => info.type === "Directory"), orElseSucceed(() => false));
const exists = (fs, path) => fs.exists(path).pipe(orElseSucceed(() => false));
/**
* The nearest directory, from `cwd` up, that holds `.git` or `pnpm-workspace.yaml`.
*
* It looks at `cwd` and then climbs at most {@link MAX_ASCENT} directories, through `Walker.ascend`, which also stops
* where `dirname` reaches a fixpoint (the filesystem root). `Walker.findRoot` absorbs a failed probe as "not a root",
* so one unreadable directory never hides a root above it. `None` when there is none.
*/
const findRoot = (fs, path, cwd) => Walker.ascend(cwd, { maxDepth: 65 }).pipe(provideService(Path, path), flatMap$1((directories) => Walker.findRoot(directories, (directory) => gen(function* () {
	return (yield* exists(fs, path.join(directory, ".git"))) || (yield* exists(fs, path.join(directory, "pnpm-workspace.yaml")));
}))));
const readOption = (name) => option(String$4(name)).pipe(orElseSucceed(() => none$1()));
const build = (options, ambient) => gen(function* () {
	const runtime = yield* CurrentRuntimeEnv;
	const raw = options.envVar === void 0 ? "" : getOrElse(yield* readOption(options.envVar), () => "").trim();
	const fromEnv = parseSetting(raw);
	if (options.envVar !== void 0 && raw !== "" && fromEnv === void 0) yield* logWarning(`${options.envVar}=${raw} is not one of ${MODES.join("|")}; ignoring it`);
	const setting = fromEnv ?? options.editorLinks ?? "auto";
	const pwd = options.cwd === void 0 ? yield* readOption("PWD") : none$1();
	const cwd = options.cwd ?? getOrUndefined(pwd) ?? (isSome(ambient.path) ? ambient.path.value.resolve(".") : void 0);
	const path = getOrUndefined(ambient.path);
	const absolute = (file) => {
		if (UNC.test(file)) return void 0;
		if (DRIVE.test(file)) return file;
		if (path === void 0) return file.startsWith("/") ? file : void 0;
		if (path.isAbsolute(file)) return file;
		return cwd === void 0 ? void 0 : path.resolve(cwd, file);
	};
	const mode = setting !== "auto" ? setting : exists$2(runtime.terminal, (terminal) => terminal.name === "vscode") ? "vscode" : yield* gen(function* () {
		if (isNone(ambient.fs) || path === void 0 || cwd === void 0) return "file";
		const root = yield* findRoot(ambient.fs.value, path, cwd);
		const base = getOrElse(root, () => cwd);
		return (yield* isDirectory(ambient.fs.value, path.join(base, ".vscode"))) ? "vscode" : "file";
	});
	return {
		mode,
		target: makeTarget(mode, absolute)
	};
});
/**
* Editor-aware links for file targets: where a link to a file opens.
*
* @remarks
* The mode is decided once, when the layer is built. `auto` is `vscode` when `CurrentRuntimeEnv.terminal` is
* `vscode` (`TERM_PROGRAM=vscode`) or a `.vscode/` directory sits at the project root, and `file` otherwise. The
* root is the nearest directory, from the working directory up, that holds `.git` or `pnpm-workspace.yaml`; the
* climb is bounded, at most 64 directories above the working directory, and stops where `Path.dirname` reaches the
* filesystem root. With no root, the working directory itself is checked.
*
* Whether a link is written at all is a separate question, answered by {@link CliLinks.linker}.
*
* @public
*/
var CliLinks = class CliLinks extends Service()("@effected/cli-kit/CliLinks") {
	/**
	* The links for the working directory, reading the filesystem for a `.vscode/` directory.
	*
	* @remarks
	* A layer-returning function mints a fresh layer per call: call it once and bind the result to a constant.
	*
	* @param options - the setting, the environment variable that overrides it, and the working directory
	*/
	static layer = (options = {}) => effect(CliLinks, gen(function* () {
		const fs = yield* FileSystem;
		const path = yield* Path;
		return yield* build(options, {
			fs: some(fs),
			path: some(path)
		});
	}));
	/**
	* Links fixed to a mode, with no filesystem: a relative path has no link, since there is no working directory.
	*
	* @param mode - `vscode`, `file` or `off`
	*/
	static layerTest = (mode) => succeed$2(CliLinks, {
		mode,
		target: makeTarget(mode, (file) => file.startsWith("/") || DRIVE.test(file) ? file : void 0)
	});
	/**
	* The file a `{ file, base }` target names, confined to its base: `file` as it is when the target has no `base`,
	* `file` resolved under `base` (as {@link CliPath.resolve} joins them) when it is at or under it, and `None` when
	* it is not, because it is absolute elsewhere or climbs out with `..`, or when `base` is a UNC path.
	*
	* @remarks
	* The check every {@link CliLinks} layer's `target` makes before it writes a file URL, for a custom `target` to
	* make too. Pure string arithmetic: it reads no filesystem and no working directory, follows no symbolic link, and
	* a relative `base` gives a relative result, still to be resolved against a working directory.
	*
	* @example
	* ```ts
	* import type { CliLinksShape } from "@effected/cli-kit"
	* import { CliLinks } from "@effected/cli-kit"
	* import { Option } from "effect"
	*
	* const links: CliLinksShape = {
	* 	mode: "file",
	* 	target: (target) =>
	* 		"url" in target
	* 			? Option.none()
	* 			: Option.map(CliLinks.fileOf(target), (file) => `https://docs.example/view?path=${encodeURIComponent(file)}`),
	* }
	* ```
	*
	* @param target - the file, and the directory it must stay under
	*/
	static fileOf = (target) => fromUndefinedOr(linkedFile(target.base === void 0 ? { file: target.file } : {
		file: target.file,
		base: target.base
	}));
	/**
	* The function that writes a link: a target and a label in, the label out, wrapped in OSC 8 when it should be.
	*
	* @remarks
	* It writes the hyperlink `ESC ] 8 ; ; URL ESC \ label ESC ] 8 ; ; ESC \` only when the stream's terminal can
	* render it (`hyperlinks`) and the audience is not an agent, which never gets an escape of any kind; in every other
	* case, and whenever the target has no URL, it returns the label unchanged. The URL has its control characters
	* removed again here, so a hostile target cannot end the sequence early or start another, and a URL whose scheme is
	* not one a link may have (`javascript:`, `data:`, and the like; the same list markdown uses) is the label alone. It is pure and cheap,
	* which {@link RenderContext}'s `link` requires.
	*
	* @param options - the links, whether hyperlinks are available, and the audience
	*/
	static linker = (options) => (target, label) => {
		if (!options.hyperlinks || options.audience === "agent") return label;
		const url = options.links.target(target);
		if (isNone(url)) return label;
		const written = encodeForOsc8(cleanUrl(url.value));
		if (!isAllowedLinkUrl(written)) return label;
		return `${ESC$1}]8;;${written}${ESC$1}\\${label}${ESC$1}]8;;${ESC$1}\\`;
	};
};
/**
* The links for {@link CliEnv.layer}: the same as {@link CliLinks.layer}, except that `FileSystem` and `Path` are
* taken from the environment if it has them, not required.
*
* Without them there is no `.vscode/` to look for and no working directory to resolve a relative path against, so
* `auto` is `vscode` only on the terminal signal. This keeps the requirements of `CliEnv.layer` and of every
* `CliRuntime.main` overload unchanged.
*
* @internal
*/
const ambientLinksLayer = (options = {}) => effect(CliLinks, gen(function* () {
	const fs = yield* serviceOption(FileSystem);
	const path = yield* serviceOption(Path);
	return yield* build(options, {
		fs,
		path
	});
}));

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/Glyphs.js
/**
* The two glyph sets: Unicode, and a plain-ASCII fallback for terminals that cannot draw it.
*
* @remarks
* The sets are shared, so they and their nested values are frozen.
*
* @public
*/
var Glyphs = class Glyphs {
	constructor() {}
	/** Unicode symbols. */
	static unicode = Object.freeze({
		kind: "unicode",
		ellipsis: "…",
		spinner: Object.freeze([
			"⠋",
			"⠙",
			"⠹",
			"⠸",
			"⠼",
			"⠴",
			"⠦",
			"⠧",
			"⠇",
			"⠏"
		]),
		bullet: "•",
		arrow: "→",
		count: "×",
		unchanged: "·",
		checked: "◉",
		unchecked: "◯",
		pathSeparator: Object.freeze({
			human: "›",
			agent: " > "
		}),
		spinnerIntervalMs: 80,
		tree: Object.freeze({
			branch: "├─ ",
			last: "└─ ",
			pipe: "│  ",
			blank: "   "
		})
	});
	/**
	* Pick a glyph set without a service: the one `CliTheme` uses, as a pure function.
	*
	* @remarks
	* `CliTheme.layer` reads `TERM` through `Config` and calls this, so the two agree. `StreamEnv` carries no
	* `TERM`, and nothing else in it decides ASCII, so the caller passes `term` when it wants `auto` to mean
	* something.
	*
	* @param options - whether to force ASCII or Unicode, and the `TERM` value `auto` reads
	*/
	static select = (options) => {
		const ascii = options?.ascii ?? "auto";
		return ascii === true || ascii === "auto" && options?.term === "dumb" ? Glyphs.ascii : Glyphs.unicode;
	};
	/** ASCII-only symbols. */
	static ascii = Object.freeze({
		kind: "ascii",
		ellipsis: "...",
		spinner: Object.freeze([
			"-",
			"\\",
			"|",
			"/"
		]),
		bullet: "*",
		arrow: "->",
		count: "x",
		unchanged: "-",
		checked: "[x]",
		unchecked: "[ ]",
		pathSeparator: Object.freeze({
			human: ">",
			agent: " > "
		}),
		spinnerIntervalMs: 80,
		tree: Object.freeze({
			branch: "|-- ",
			last: "\\-- ",
			pipe: "|   ",
			blank: "    "
		})
	});
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/ansi.js
/** Foreground SGR parameter for each named colour: 30 to 37, then 90 to 97. */
const NAMED = {
	black: 30,
	red: 31,
	green: 32,
	yellow: 33,
	blue: 34,
	magenta: 35,
	cyan: 36,
	white: 37,
	blackBright: 90,
	redBright: 91,
	greenBright: 92,
	yellowBright: 93,
	blueBright: 94,
	magentaBright: 95,
	cyanBright: 96,
	whiteBright: 97,
	gray: 90
};
/** The 16 ANSI colours as xterm draws them, in SGR order (0 to 7, then bright 8 to 15), for the basic fallback. */
const PALETTE16 = [
	[
		0,
		0,
		0
	],
	[
		205,
		0,
		0
	],
	[
		0,
		205,
		0
	],
	[
		205,
		205,
		0
	],
	[
		0,
		0,
		238
	],
	[
		205,
		0,
		205
	],
	[
		0,
		205,
		205
	],
	[
		229,
		229,
		229
	],
	[
		127,
		127,
		127
	],
	[
		255,
		0,
		0
	],
	[
		0,
		255,
		0
	],
	[
		255,
		255,
		0
	],
	[
		92,
		92,
		255
	],
	[
		255,
		0,
		255
	],
	[
		0,
		255,
		255
	],
	[
		255,
		255,
		255
	]
];
/** The six levels of each axis of the xterm 6x6x6 colour cube. */
const CUBE = [
	0,
	95,
	135,
	175,
	215,
	255
];
const ESC = `${String.fromCodePoint(27)}[`;
/** `#rgb` or `#rrggbb` to channels, or `undefined` when it is neither. */
const parseHex = (hex) => {
	const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
	if (short !== null) return [
		short[1],
		short[2],
		short[3]
	].map((c) => Number.parseInt((c ?? "0").repeat(2), 16));
	const long = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
	if (long === null) return void 0;
	return [
		Number.parseInt(long[1] ?? "0", 16),
		Number.parseInt(long[2] ?? "0", 16),
		Number.parseInt(long[3] ?? "0", 16)
	];
};
const distance = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
/** The index of the cube level nearest a channel value; the lower level wins a tie. */
const nearestLevel = (value) => {
	let best = 0;
	for (let i = 1; i < CUBE.length; i++) if (Math.abs((CUBE[i] ?? 0) - value) < Math.abs((CUBE[best] ?? 0) - value)) best = i;
	return best;
};
/**
* The nearest xterm 256-colour index for a colour: the closest of the 6x6x6 cube and the 24-step grayscale
* ramp (232 to 255) by squared RGB distance, the cube winning a tie.
*/
const nearest256 = (rgb) => {
	const [r, g, b] = [
		nearestLevel(rgb[0]),
		nearestLevel(rgb[1]),
		nearestLevel(rgb[2])
	];
	const cubeIndex = 16 + 36 * r + 6 * g + b;
	const cubeDistance = distance(rgb, [
		CUBE[r] ?? 0,
		CUBE[g] ?? 0,
		CUBE[b] ?? 0
	]);
	const average = (rgb[0] + rgb[1] + rgb[2]) / 3;
	const step = Math.min(23, Math.max(0, Math.round((average - 8) / 10)));
	const gray = 8 + 10 * step;
	return distance(rgb, [
		gray,
		gray,
		gray
	]) < cubeDistance ? 232 + step : cubeIndex;
};
/** The SGR parameter of the nearest of the 16 ANSI colours: 30 to 37 or 90 to 97. */
const nearest16 = (rgb) => {
	let best = 0;
	for (let i = 1; i < PALETTE16.length; i++) if (distance(rgb, PALETTE16[i] ?? [
		0,
		0,
		0
	]) < distance(rgb, PALETTE16[best] ?? [
		0,
		0,
		0
	])) best = i;
	return best < 8 ? 30 + best : 90 + (best - 8);
};
/** The foreground SGR parameters for a colour at a level, or `undefined` for none. */
const foreground = (fg, level) => {
	if (level === "none") return void 0;
	if (!fg.startsWith("#")) return Object.hasOwn(NAMED, fg) ? String(NAMED[fg]) : void 0;
	const rgb = parseHex(fg);
	if (rgb === void 0) return void 0;
	if (level === "truecolor") return `38;2;${rgb[0]};${rgb[1]};${rgb[2]}`;
	if (level === "256") return `38;5;${nearest256(rgb)}`;
	return String(nearest16(rgb));
};
/** The wraps for a style, innermost first: foreground, then dim, bold, italic and underline outward. */
const wraps = (style, level) => {
	const result = [];
	const fg = style.fg === void 0 ? void 0 : foreground(style.fg, level);
	if (fg !== void 0) result.push({
		open: `${ESC}${fg}m`,
		close: `${ESC}39m`
	});
	if (style.dim === true) result.push({
		open: `${ESC}2m`,
		close: `${ESC}22m`
	});
	if (style.bold === true) result.push({
		open: `${ESC}1m`,
		close: `${ESC}22m`
	});
	if (style.italic === true) result.push({
		open: `${ESC}3m`,
		close: `${ESC}23m`
	});
	if (style.underline === true) result.push({
		open: `${ESC}4m`,
		close: `${ESC}24m`
	});
	return result;
};
/**
* Render `text` in a style at a colour level; identity at `none`.
*
* Each attribute closes with its own code (39, 22, 23, 24), never a blanket reset, and a closer that occurs
* inside `text` is followed by the opener again, so a painted span nested in a painted span leaves the outer
* style in force for the text after it.
*/
const paintStyle = (style, level, text) => {
	if (level === "none" || text === "") return text;
	let out = text;
	for (const { open, close } of wraps(style, level)) out = `${open}${out.replaceAll(close, `${close}${open}`)}${close}`;
	return out;
};
/** The raw opening SGR sequence of a style at a level, `""` at `none` or for a style that paints nothing. */
const openSequence = (style, level) => level === "none" ? "" : wraps(style, level).toReversed().map((wrap) => wrap.open).join("");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/Token.js
/** The default style of every token. Deeply frozen: the record is shared. */
const DEFAULTS = Object.freeze({
	success: Object.freeze({ fg: "green" }),
	failure: Object.freeze({ fg: "red" }),
	error: Object.freeze({
		fg: "red",
		bold: true
	}),
	warning: Object.freeze({ fg: "yellow" }),
	info: Object.freeze({ fg: "cyan" }),
	muted: Object.freeze({ dim: true }),
	accent: Object.freeze({ fg: "cyan" }),
	emphasis: Object.freeze({ bold: true })
});
/**
* Constructors for {@link Style} values, and the pure resolution of a token to one.
*
* @public
*/
var Token = class {
	constructor() {}
	/**
	* The default {@link Style} of every token, frozen.
	*
	* @remarks
	* Data, not a service: it is what `CliTheme` starts from, and a renderer with no Effect context (an Ink
	* component) reads it directly.
	*/
	static defaults = DEFAULTS;
	/**
	* The style a token or style resolves to, as a pure function: no service, no terminal.
	*
	* @remarks
	* An explicit style resolves to itself. A token name resolves to its override when `overrides` has one, else
	* its default; a name that is not a token (including an `Object.prototype` member) resolves to the empty
	* style. It is theme-blind: it knows only the default palette and the `overrides` you pass, never a mounted
	* theme, so a component under `CliUi` that wants the screen's theme uses `useStyle`. This is the same resolution
	* `CliTheme.paint` applies, which is what `StreamTheme.style` reports.
	*
	* @param token - a token name or an explicit style
	* @param overrides - styles that replace the default of a token, as `CliThemeOptions.tokens` does
	*/
	static resolve = (token, overrides) => {
		if (typeof token !== "string") return token;
		const own = overrides !== void 0 && Object.hasOwn(overrides, token) ? overrides[token] : void 0;
		if (own !== void 0) return own;
		return Object.hasOwn(DEFAULTS, token) ? DEFAULTS[token] : {};
	};
	/**
	* A foreground from a hex colour.
	*
	* @param hex - `#rrggbb` (or `#rgb`)
	*/
	static hex = (hex) => ({ fg: hex });
	/**
	* A foreground from a named colour.
	*
	* @param color - the colour
	*/
	static named = (color) => ({ fg: color });
	/**
	* A style, as written. Exists so a style reads as a token at a call site.
	*
	* @param style - the style
	*/
	static style = (style) => style;
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/CliTheme.js
/**
* A stream theme at `color`, over a style resolution and a glyph set: the one way a {@link StreamTheme} is built.
*
* @internal
*/
const streamThemeAt = (resolve, glyphs, color) => {
	const paint = (token, text) => paintStyle(resolve(token), color, text);
	return {
		paint,
		style: resolve,
		sgr: (token) => openSequence(resolve(token), color),
		glyphs,
		color,
		status: (vocab, name, text) => {
			const glyph = paint(vocab.def(name).token, vocab.glyph(name, glyphs));
			return text === void 0 || text === "" ? glyph : `${glyph} ${text}`;
		}
	};
};
/** The audience rule, shared by `CliTheme.forAudience` and the class's own docs. */
const forAudience = (theme, audience) => audience === "agent" && theme.color !== "none" ? streamThemeAt(theme.style, theme.glyphs, "none") : theme;
const make = (colors, glyphs, overrides) => {
	const resolve = (token) => Token.resolve(token, overrides);
	const stdout = streamThemeAt(resolve, glyphs, colors.stdout);
	const stderr = streamThemeAt(resolve, glyphs, colors.stderr);
	return {
		...stdout,
		forStream: (stream) => stream === "stdout" ? stdout : stderr
	};
};
/** The prompt glyphs that differ under ASCII; `Prompt.makeTheme` already holds the Unicode ones. */
const ASCII_PROMPT_GLYPHS = {
	prefix: "?",
	arrowUp: "^",
	arrowDown: "v",
	checkboxOn: "[x]",
	checkboxOff: "[ ]",
	tick: "+",
	pointerSmall: ">",
	pointer: ">"
};
/**
* The presentation of a CLI: colour tokens, glyphs and statuses, decided once from the terminal.
*
* @remarks
* A `Context.Service`, not a `Reference`. A colour level is a fact about the terminal, not a preference with a
* safe default, so there is nothing sensible for an unprovided theme to read; requiring it puts `CliTheme` in
* `R` and a program that forgot to wire it fails to compile rather than printing plain text to a colour
* terminal. {@link CliTheme.layer} reads `TerminalEnv`.
*
* @public
*/
var CliTheme = class CliTheme extends Service()("@effected/cli-kit/CliTheme") {
	/**
	* The theme for the terminal `TerminalEnv` describes.
	*
	* @remarks
	* Bind the layer to a constant and provide it once. With `glyphs: "auto"` the glyph set is ASCII only when
	* `TERM=dumb`, read through `Config`.
	*
	* @param options - token overrides and the glyph set
	*/
	static layer = (options) => effect(CliTheme, gen(function* () {
		const terminal = yield* TerminalEnv;
		const choice = options?.glyphs ?? "auto";
		const term = choice === "auto" ? getOrUndefined(yield* option(String$4("TERM")).pipe(orElseSucceed(() => none$1()))) : void 0;
		const glyphs = Glyphs.select({
			ascii: choice === "ascii" ? true : choice === "unicode" ? false : "auto",
			...term === void 0 ? {} : { term }
		});
		return make({
			stdout: terminal.stdout.color,
			stderr: terminal.stderr.color
		}, glyphs, options?.tokens);
	}));
	/**
	* The theme an audience sees of `theme`: for an agent, the same theme at colour `none` (`paint` the identity, `sgr`
	* empty, `status` unpainted), whatever the terminal could do, because an agent never gets an escape of any kind; for
	* anyone else, or when the audience is not known, `theme` itself.
	*
	* @remarks
	* The one rule the kit applies wherever it paints for an audience: `Render.context` takes its colour and `paint`
	* from it, `CliMessage` and `CliLog.status` paint their glyphs through it, and `./ui` gives it to the trees it
	* mounts, so `useTheme`, `Styled` and the widgets' colour-`none` text markers all agree. A program that paints its
	* own lines applies the same rule with it rather than re-implementing it:
	*
	* ```ts
	* const line = Effect.gen(function* () {
	*   const theme = CliTheme.forAudience((yield* CliTheme).forStream("stdout"), (yield* Audience).kind)
	*   return theme.status(Status.core, "success", Fmt.sanitize(name))
	* })
	* ```
	*
	* Pure: it reads nothing, so the audience is the caller's to pass, `undefined` when it is not known.
	*
	* @param theme - a stream's theme, such as `CliTheme.forStream("stdout")`
	* @param audience - who the output is for, or `undefined` when that is not known
	*/
	static forAudience = forAudience;
	/**
	* A fixed theme that needs nothing; `none` colour and Unicode glyphs unless told otherwise.
	*
	* @param options - the colour level and glyph set
	*/
	static layerTest = (options) => succeed$2(CliTheme, make({
		stdout: options?.color ?? "none",
		stderr: options?.stderrColor ?? options?.color ?? "none"
	}, options?.glyphs === "ascii" ? Glyphs.ascii : Glyphs.unicode, void 0));
	/**
	* Sets core's `Prompt.Theme` from the tokens, so built-in prompts match the rest of the output.
	*
	* @remarks
	* The colour fields are raw SGR openers and are empty strings when colour is `none`, and `colors` is the theme's
	* own decision (`false` at `none`), so core's prompts and its command wizard write no colour or style escape, not
	* even a reset, and core never re-reads the host for `NO_COLOR` or a TTY. Cursor and redraw controls are still
	* written, whatever the theme says. Under ASCII glyphs the prompt symbols fall back to ASCII too.
	*/
	static promptTheme = effect(Theme, gen(function* () {
		const theme = yield* CliTheme;
		const open = (token) => theme.sgr(token);
		return makeTheme({
			...theme.glyphs.kind === "ascii" ? ASCII_PROMPT_GLYPHS : {},
			ellipsis: theme.glyphs.ellipsis,
			colors: theme.color !== "none",
			primaryColor: open("accent"),
			mutedColor: open("muted"),
			successColor: open("success"),
			errorColor: open("error"),
			submittedColor: open("emphasis")
		});
	}));
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/displayPath.js
/**
* The display that shows every path as it is.
*
* @internal
*/
const identity = (absolute) => absolute;
/**
* The path display in effect: the identity unless `CliEnv.layer` was given a `displayPath`.
*
* @internal
*/
const CurrentDisplayPath = Reference("@effected/cli-kit/CurrentDisplayPath", { defaultValue: () => identity });
/**
* A path relative to `root` when it lies under it, and the path unchanged when it is `root` itself or lies outside it
* (a `../..` chain says less than the absolute path). With a `Path` service its `relative` decides; without one, a
* plain prefix test on `/` and `\` does.
*
* @internal
*/
const relativeTo = (root, path) => match$1(path, {
	onSome: (p) => (absolute) => {
		const rel = p.relative(root, absolute);
		return rel === "" || rel === ".." || rel.startsWith(`..${p.sep}`) || rel.startsWith("../") || p.isAbsolute(rel) ? absolute : rel;
	},
	onNone: () => {
		let end = root.length;
		while (end > 0 && (root[end - 1] === "/" || root[end - 1] === "\\")) end -= 1;
		const base = root.slice(0, end);
		return (absolute) => {
			const next = absolute.charAt(base.length);
			return absolute.startsWith(base) && (next === "/" || next === "\\") && absolute.length > base.length + 1 ? absolute.slice(base.length + 1) : absolute;
		};
	}
});
/**
* Sets {@link CurrentDisplayPath} from the option, reading `Path` from the context when it is there. No option sets
* nothing.
*
* @internal
*/
const displayPathLayer = (option) => option === void 0 ? empty$2 : effect(CurrentDisplayPath)(typeof option === "function" ? succeed$1(option) : map$1(serviceOption(Path), (path) => relativeTo(option.relativeTo, path)));

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/layout.js
/**
* The treatment for one node: each choice the node's own, else the context's, else the default. The default of
* `invisible` is `"remove"` for prose and `"reveal"` for a diff; a diff that reveals also reveals space
* look-alikes; escapes are removed unless something says otherwise.
*
* @internal
*/
const treatmentOf = (ctx, own, diff = false) => {
	const invisible = own?.invisible ?? ctx.invisible ?? (diff ? "reveal" : "remove");
	return {
		invisible,
		escapes: own?.escapes ?? ctx.escapes ?? "remove",
		spaces: own?.spaces ?? ctx.spaces ?? (diff && invisible === "reveal" ? "reveal" : "keep")
	};
};
/** Whether a treatment can write a marker at all: without one, sanitised text is one span. */
const marks = (treatment) => treatment.invisible === "reveal" || treatment.escapes === "reveal" || treatment.spaces === "reveal";
/**
* Text sanitised under a treatment, as spans: one span when nothing is revealed, and otherwise the kept text and
* each marker apart, a marker painted `warning` whatever `token` the text has.
*
* @internal
*/
const cleanSpans = (text, treatment, token) => {
	const plain = (value) => token === void 0 ? { text: value } : {
		text: value,
		token
	};
	if (!marks(treatment)) return [plain(sanitize(text, treatment))];
	return sanitizeRevealed(text, treatment).map((piece) => piece.codePoint === void 0 ? plain(piece.text) : {
		text: piece.text,
		token: "warning",
		marker: true
	});
};
const pathSeparator = (ctx) => ctx.audience === "agent" ? ctx.glyphs.pathSeparator.agent : ` ${ctx.glyphs.pathSeparator.human} `;
/** A link target is sanitized like content, and loses its line breaks, which no URL or path holds. */
const safeTargetText = (text) => sanitize(text.replace(/[\r\n]/g, ""));
const safeTarget = (target) => "url" in target ? { url: safeTargetText(target.url) } : {
	...target,
	file: safeTargetText(target.file),
	...target.base === void 0 ? {} : { base: safeTargetText(target.base) }
};
const spansOf = (inline, ctx) => {
	switch (inline._tag) {
		case "Text": return cleanSpans(inline.value, treatmentOf(ctx, inline), inline.token);
		case "Code": return [{
			text: sanitize(inline.value, treatmentOf(ctx, inline)),
			code: true
		}];
		case "Link": {
			const link = safeTarget(inline.target);
			const suffix = inline.suffix === void 0 ? {} : { suffix: inline.suffix };
			return inline.label.flatMap((part) => spansOf(part, ctx)).map((span) => ({
				...span,
				link,
				...suffix
			}));
		}
		case "StatusMark": return [{
			text: sanitize(ctx.glyphs.kind === "ascii" ? inline.def.ascii : inline.def.glyph),
			token: inline.def.token,
			glyph: true
		}];
		case "Path": return [{ text: inline.segments.map((segment) => sanitize(segment, treatmentOf(ctx, inline))).join(pathSeparator(ctx)) }];
		case "Strong": return inline.content.flatMap((part) => spansOf(part, ctx)).map((span) => ({
			...span,
			strong: true
		}));
		case "Emphasis": return inline.content.flatMap((part) => spansOf(part, ctx)).map((span) => ({
			...span,
			em: true
		}));
		case "File": return [{ text: sanitize(ctx.displayPath(inline.path).replace(/[\r\n]/g, ""), treatmentOf(ctx, inline)) }];
	}
};
/**
* Flatten inline nodes into spans.
*
* @remarks
* A `Path` becomes its segments joined by the audience's separator (`›` with spaces around it for a person, ` > `
* for an agent), a `StatusMark` its glyph from the context's glyph set painted with the definition's token, and a
* `Code` its text with `code` set. Escape sequences in content and in link targets are removed and empty spans
* dropped.
*
* @internal
*/
const flatten$1 = (inlines, ctx) => inlines.flatMap((inline) => spansOf(inline, ctx)).filter((span) => span.text !== "");
/**
* The display width of spans in terminal columns.
*
* @remarks
* Graphemes are measured within a span, deliberately: a cluster split across two spans (the two halves of a flag,
* a joiner and the next emoji) counts as two characters, as it is laid out. Content does not split a cluster unless
* the caller does.
*
* @internal
*/
const widthOf = (spans) => spans.reduce((sum, span) => sum + displayWidth(span.text), 0);
const cellsOf = (spans) => spans.flatMap((span) => span.marker === true ? [{
	grapheme: span.text,
	width: displayWidth(span.text),
	span
}] : graphemes(span.text).map((grapheme) => ({
	grapheme,
	width: displayWidth(grapheme),
	span
})));
/** Rebuild spans from cells, merging a run that came from the same span. */
const spansFromCells = (cells) => {
	const out = [];
	let current;
	for (const cell of cells) if (cell.span === current) {
		const last = out[out.length - 1];
		out[out.length - 1] = {
			...last,
			text: last.text + cell.grapheme
		};
	} else {
		current = cell.span;
		out.push({
			...cell.span,
			text: cell.grapheme
		});
	}
	return out;
};
/**
* Cut spans to at most `width` columns, marking the cut with `ellipsis`.
*
* @remarks
* Cuts on grapheme boundaries and before any painting, so a colour or hyperlink is never cut in half: the kept
* text keeps its span's token and link, and the marker joins the last kept span (or follows a `Code` span as plain
* text under the same link). When nothing but the marker fits, it takes the first span's token and link, as it
* stands for the whole label. Spans that already fit are returned as they are. An ellipsis that cannot fit is
* omitted, and a `width` of 0 or less gives no spans.
*
* @internal
*/
const truncateSpans = (spans, width, ellipsis) => {
	const limit = Number.isNaN(width) ? 0 : Math.floor(width);
	if (limit <= 0) return [];
	if (widthOf(spans) <= limit) return spans;
	const ellipsisWidth = displayWidth(ellipsis);
	const useEllipsis = ellipsis !== "" && ellipsisWidth <= limit;
	const budget = useEllipsis ? limit - ellipsisWidth : limit;
	const kept = [];
	let used = 0;
	for (const cell of cellsOf(spans)) {
		if (used + cell.width > budget) break;
		kept.push(cell);
		used += cell.width;
	}
	const out = spansFromCells(kept);
	if (!useEllipsis) return out;
	const last = out[out.length - 1];
	if (last === void 0) {
		const first = spans[0];
		return [{
			text: ellipsis,
			...first.token === void 0 ? {} : { token: first.token },
			...first.link === void 0 ? {} : { link: first.link }
		}];
	}
	if (last.code === true || last.marker === true) return [...out, {
		text: ellipsis,
		...last.link === void 0 ? {} : { link: last.link }
	}];
	return [...out.slice(0, -1), {
		...last,
		text: last.text + ellipsis
	}];
};
/**
* Paint spans, then link them: the string a terminal shows.
*
* @remarks
* Each span is painted with its token, and consecutive spans that share a link (by identity) are wrapped in one
* hyperlink. Truncate and wrap first: painting is last, so an escape sequence is never cut.
*
* @internal
*/
const paintSpans = (spans, ctx) => {
	const paint = (span) => {
		const toned = span.token === void 0 ? span.text : ctx.paint(span.token, span.text);
		const bold = span.strong === true || span.marker === true ? ctx.paint({ bold: true }, toned) : toned;
		return span.em === true ? ctx.paint({ italic: true }, bold) : bold;
	};
	let out = "";
	let i = 0;
	while (i < spans.length) {
		const start = spans[i];
		let run = paint(start);
		i++;
		if (start.link === void 0) {
			out += run;
			continue;
		}
		while (i < spans.length && spans[i].link === start.link) {
			run += paint(spans[i]);
			i++;
		}
		out += ctx.link(start.link, run);
	}
	return out;
};
const isLineBreak = (grapheme) => grapheme === "\n" || grapheme === "\r\n" || grapheme === "\r";
const cellsWidth = (cells) => cells.reduce((sum, cell) => sum + cell.width, 0);
/**
* Word-wrap spans to `width` columns.
*
* @remarks
* Spaces are the break points, and the space at a break is dropped, as are trailing spaces; spaces inside a line,
* and the indentation of the first line or one after a newline, are kept. A newline is a forced break. A word
* longer than the width starts on a line of its own and is broken at the edge, never inside a grapheme, so a wide
* character never straddles it. A grapheme wider than the width (a width of 1 and a wide character) takes a line
* to itself, the only way to make progress. With `hardBreak: false` a long word is not broken at all: it keeps a line
* of its own and runs past the width, which is right for a URL or a path. A `width` under 1 is treated as 1. Each character keeps its span's
* token and link.
*
* @internal
*/
const wrapSpans = (spans, width, options) => {
	const limit = Number.isNaN(width) ? 1 : Math.max(1, Math.floor(width));
	const cells = cellsOf(spans);
	const lines = [];
	let line = [];
	let used = 0;
	let keepLeading = true;
	const flush = () => {
		lines.push(line);
		line = [];
		used = 0;
	};
	let i = 0;
	while (i < cells.length) {
		if (isLineBreak(cells[i].grapheme)) {
			flush();
			keepLeading = true;
			i++;
			continue;
		}
		const spaces = [];
		while (i < cells.length && cells[i].grapheme === " ") spaces.push(cells[i++]);
		const word = [];
		while (i < cells.length) {
			const { grapheme } = cells[i];
			if (grapheme === " " || isLineBreak(grapheme)) break;
			word.push(cells[i++]);
		}
		if (word.length === 0) continue;
		const lead = line.length > 0 || keepLeading ? spaces : [];
		const leadWidth = cellsWidth(lead);
		const wordWidth = cellsWidth(word);
		if (used + leadWidth + wordWidth <= limit) {
			line.push(...lead, ...word);
			used += leadWidth + wordWidth;
			continue;
		}
		if (line.length > 0) {
			flush();
			keepLeading = false;
		}
		if (wordWidth <= limit || options?.hardBreak === false) {
			line.push(...word);
			used = wordWidth;
			continue;
		}
		for (const cell of word) {
			if (used + cell.width > limit && line.length > 0) {
				flush();
				keepLeading = false;
			}
			line.push(cell);
			used += cell.width;
		}
	}
	if (line.length > 0 || lines.length === 0) flush();
	return lines.map(spansFromCells);
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/renderDoc.js
const span = (text, token) => token === void 0 ? { text } : {
	text,
	token
};
const textOf = (line) => line.map((s) => s.text).join("");
/**
* A link target as plain text: the URL, or `path:line:col` through `displayPath`; a column needs a line. A file with a
* `base` is shown resolved under it, and as given when it is not under it.
*/
const targetText = (target, ctx) => {
	if ("url" in target) return sanitize(target.url);
	const path = sanitize(ctx.displayPath(linkedFile(target) ?? target.file));
	if (target.line === void 0) return path;
	return target.col === void 0 ? `${path}:${target.line}` : `${path}:${target.line}:${target.col}`;
};
/**
* Whether a link's target follows its label where the link cannot be followed: the link's own `suffix` when it set one,
* otherwise only when the label is not already the target's display form.
*/
const showsSuffix = (suffix, label, target) => suffix ?? label !== target;
/** Drop trailing spaces, and any span they empty, so a line never ends in padding. */
const trimLine = (line) => {
	const out = [...line];
	while (out.length > 0) {
		const last = out[out.length - 1];
		if (last.hold === true) break;
		const trimmed = last.text.trimEnd();
		if (trimmed === "") {
			out.pop();
			continue;
		}
		if (trimmed !== last.text) out[out.length - 1] = {
			...last,
			text: trimmed
		};
		break;
	}
	return out;
};
const oneLine = (spans) => spans.map((s) => ({
	...s,
	text: s.text.replace(/\r\n|\r|\n/g, " ")
}));
/** Give every span without a token of its own this one. */
const toned = (spans, token) => spans.map((s) => s.token === void 0 ? {
	...s,
	token
} : s);
const sliceSpans = (spans, end) => {
	const out = [];
	let left = end;
	for (const s of spans) {
		if (left <= 0) break;
		out.push(s.text.length <= left ? s : {
			...s,
			text: s.text.slice(0, left)
		});
		left -= s.text.length;
	}
	return out;
};
/**
* Where sanitised text is split into lines: a line feed, or a carriage return and a line feed. Sanitising leaves no
* other carriage return (one that is not before a line feed is a space, or a marker when revealed), so a line of the
* text is a line drawn and a count of the first is a count of the second.
*/
const LINE_END = /\r?\n/;
/**
* A diff's text without the one carriage return it may end with: what is left of a CR LF line end when a caller
* took the line feed off the last line. It is dropped, where any other lone carriage return is marked.
*/
const diffInput = (text) => text.endsWith("\r") ? text.slice(0, -1) : text;
const withoutTrailingEmpty = (lines, isEmpty) => lines.length > 1 && isEmpty(lines[lines.length - 1]) ? lines.slice(0, -1) : lines;
/** The lines of a raw text, sanitized, without the empty line a trailing break would add. */
const textLines = (text, treatment) => withoutTrailingEmpty(sanitize(text, treatment).split(LINE_END), (line) => line === "");
/**
* {@link textLines} as spans, each line's text in `token` and, where the treatment reveals, each marker a span of
* its own. A marker holds no line break, so the lines are split inside the text spans alone.
*/
const textLineSpans = (text, treatment, token) => {
	if (!marks(treatment)) return textLines(text, treatment).map((line) => [span(line, token)]);
	const lines = [[]];
	for (const piece of cleanSpans(text, treatment, token)) {
		if (piece.marker === true) {
			lines[lines.length - 1].push(piece);
			continue;
		}
		piece.text.split(LINE_END).forEach((part, index) => {
			if (index > 0) lines.push([]);
			if (part !== "") lines[lines.length - 1].push({
				...piece,
				text: part
			});
		});
	}
	return withoutTrailingEmpty(lines, (line) => line.length === 0);
};
/** A line with `lead` in front of it: joined to the first span when that is text, a span in `token` otherwise. */
const led = (lead, line, token) => {
	const first = line[0];
	if (lead === "") return line;
	return first === void 0 || first.marker === true ? [span(lead, token), ...line] : [{
		...first,
		text: `${lead}${first.text}`
	}, ...line.slice(1)];
};
/** Join chunks with a separator, skipping empty ones. */
const joinChunks = (chunks, separator) => chunks.filter((chunk) => chunk.length > 0).flatMap((chunk, index) => index === 0 ? chunk : [span(separator), ...chunk]);
/** Join table cells with a separator, keeping an empty one: a column that is empty in every row still takes its place. */
const joinCells = (cells, separator) => cells.flatMap((cell, index) => index === 0 ? cell : [span(separator), ...cell]);
const blank = (width) => span(" ".repeat(width));
const pad = (spans, width, align) => {
	const gap = Math.max(0, width - widthOf(spans));
	const before = align === "right" ? gap : align === "center" ? Math.floor(gap / 2) : 0;
	const after = gap - before;
	return [
		...before > 0 ? [blank(before)] : [],
		...spans,
		...after > 0 ? [blank(after)] : []
	];
};
/** Put `first` before the first line and `rest` before the others. */
const hang$1 = (lines, first, rest) => lines.length === 0 ? [trimLine(first)] : lines.map((line, index) => trimLine([...index === 0 ? first : rest, ...line]));
/** A cap as a whole number of at least zero, or `undefined` for none. */
const capOf = (cap) => cap === void 0 || Number.isNaN(cap) ? void 0 : Math.max(0, Math.floor(cap));
const shrink = (widths, limit) => {
	const gaps = 2 * Math.max(0, widths.length - 1);
	const total = () => widths.reduce((sum, w) => sum + w, 0) + gaps;
	while (total() > limit) {
		let widest = 0;
		for (let i = 1; i < widths.length; i++) if (widths[i] > widths[widest]) widest = i;
		if ((widths[widest] ?? 0) <= 1) return;
		widths[widest] = widths[widest] - 1;
	}
};
const callouts = {
	note: "info",
	tip: "success",
	important: "accent",
	warning: "warning",
	caution: "error"
};
const inline$1 = ({ ctx, flavour }, inlines) => flavour.inline(inlines, ctx);
const overflowLine = (walk, overflow, hidden) => toned(overflow === void 0 ? [span(`${walk.ctx.glyphs.ellipsis} ${hidden} more`)] : oneLine(inline$1(walk, overflow(hidden))), "muted");
/** A table cell is one line: a line break is width 0 to a measure but breaks the row, so a cell keeps its first line. */
const cellOf = (walk, inlines) => {
	if (inlines === void 0) return [];
	const spans = inline$1(walk, inlines);
	const text = textOf(spans);
	let end = text.length;
	while (end > 0 && (text[end - 1] === "\n" || text[end - 1] === "\r")) end--;
	const joined = text.slice(0, end);
	const at = joined.search(/\r\n|\r|\n/);
	if (at < 0) return sliceSpans(spans, joined.length);
	return [...sliceSpans(spans, at), span(walk.ctx.glyphs.ellipsis, "muted")];
};
const tableLines = (walk, block, width) => {
	const columns = Math.max(block.columns.length, ...block.rows.map((row) => row.length));
	if (columns === 0) return [];
	const cap = capOf(block.cap);
	const shown = cap === void 0 ? block.rows : block.rows.slice(0, cap);
	const header = Array.from({ length: columns }, (_, index) => toned(cellOf(walk, block.columns[index]?.header), "emphasis"));
	const body = shown.map((row) => Array.from({ length: columns }, (_, index) => cellOf(walk, row[index])));
	const showHeader = header.some((cell) => cell.length > 0);
	const hidden = block.rows.length - shown.length;
	if (!showHeader && body.length === 0) return hidden > 0 ? [overflowLine(walk, block.overflow, hidden)] : [];
	const widths = Array.from({ length: columns }, (_, index) => Math.max(0, ...[...showHeader ? [header] : [], ...body].map((row) => widthOf(row[index] ?? []))));
	shrink(widths, width);
	const render = (row) => trimLine(joinCells(row.map((cell, index) => {
		const columnWidth = widths[index];
		const cut = widthOf(cell) > columnWidth ? truncateSpans(cell, columnWidth, walk.ctx.glyphs.ellipsis) : cell;
		return pad(cut, columnWidth, block.columns[index]?.align ?? "left");
	}), "  "));
	const rule = joinCells(widths.map((w) => [span("-".repeat(w), "muted")]), "  ");
	if (block.style === "pipe") {
		const pipeRule = [span(widths.map((w, index) => "-".repeat(w + (index === 0 ? 1 : 2))).join("|"), "muted")];
		const pipeRow = (row) => trimLine(joinCells(row.map((cell, index) => {
			const columnWidth = widths[index];
			const cut = widthOf(cell) > columnWidth ? truncateSpans(cell, columnWidth, walk.ctx.glyphs.ellipsis) : cell;
			return pad(cut, columnWidth, block.columns[index]?.align ?? "left");
		}), " | "));
		const piped = [
			...showHeader ? [pipeRule, pipeRow(header)] : [],
			pipeRule,
			...body.map(pipeRow),
			pipeRule
		];
		return hidden > 0 ? [...piped, overflowLine(walk, block.overflow, hidden)] : piped;
	}
	const lines = [...showHeader ? [render(header), rule] : [], ...body.map(render)];
	return hidden > 0 ? [...lines, overflowLine(walk, block.overflow, hidden)] : lines;
};
const treeLines = (walk, block) => {
	const glyphs = walk.ctx.glyphs.tree;
	const lines = [trimLine(oneLine(inline$1(walk, block.root.label)))];
	const visit = (children, prefix) => {
		children.forEach((child, index) => {
			const last = index === children.length - 1;
			lines.push(trimLine([span(prefix + (last ? glyphs.last : glyphs.branch), "muted"), ...oneLine(inline$1(walk, child.label))]));
			visit(child.children, prefix + (last ? glyphs.blank : glyphs.pipe));
		});
	};
	visit(block.root.children, "");
	return lines;
};
const diffSide = (walk, marker, token, text, cap, treatment) => {
	const lines = textLineSpans(text, treatment, token);
	const shown = cap === void 0 ? lines : lines.slice(0, cap);
	const hidden = lines.length - shown.length;
	return [...shown.map((line) => trimLine(led(`${marker} `, line, token))), ...hidden > 0 ? [[span(`  ${walk.ctx.glyphs.ellipsis} ${hidden} more lines`, "muted")]] : []];
};
/** What a `Counts` block's `paint` keeps: every token, only a status glyph's, or none. */
const keepPaint = (paint, lines) => {
	if (paint === void 0 || paint === "all") return lines;
	const unpainted = (s) => {
		const { token: _token, ...rest } = s;
		return rest;
	};
	return lines.map((line) => line.map((s) => paint === "glyph" && s.glyph === true ? s : unpainted(s)));
};
/** An annotation is only `githubLog`'s; every other renderer skips it, without leaving a gap where it stood. */
const isAnnotation = (block) => block._tag === "Annotation";
const countsLines = (walk, block) => keepPaint(block.paint, countsLayout(walk, block));
const countsLayout = (walk, block) => {
	const visible = visibleCountersOf(block);
	const total = totalOf(block);
	const label = block.label === void 0 ? [] : toned(oneLine(inline$1(walk, block.label)), "emphasis");
	const qualifier = block.qualifier === void 0 ? [] : toned(oneLine(inline$1(walk, block.qualifier)), "muted");
	const duration = block.durationMs === void 0 ? "" : Fmt.duration(block.durationMs);
	const suffix = block.suffix === void 0 ? [] : toned(oneLine(inline$1(walk, block.suffix)), "muted");
	const nameOf = (counter, count) => sanitize(counterLabel(counter, count), treatmentOf(walk.ctx)).replace(/\r\n|\r|\n/g, " ");
	const counters = visible.map((counter, index) => {
		const share = index === 0 && block.share !== false;
		const name = nameOf(counter, share ? total : counter.n);
		return [span(share ? `${counter.n}/${total} ${name}` : `${counter.n} ${name}`, counter.status.def.token)];
	});
	if (block.layout === "row") return [trimLine(joinChunks([
		label,
		...counters,
		qualifier,
		duration === "" ? [] : [span(duration, "muted")],
		suffix
	], "  "))];
	if (block.layout === "columns") {
		const labelWidth = Math.max(0, ...visible.map((counter) => widthOf([span(nameOf(counter))])));
		const numberWidth = Math.max(0, ...visible.map((counter) => String(counter.n).length));
		return [
			...label.length === 0 ? [] : [label],
			...visible.map((counter) => trimLine([
				...pad([span(nameOf(counter), counter.status.def.token)], labelWidth, "left"),
				span("  "),
				...pad([span(String(counter.n), counter.status.def.token)], numberWidth, "right")
			])),
			...qualifier.length === 0 ? [] : [qualifier],
			...duration === "" ? [] : [[span(duration, "muted")]],
			...suffix.length === 0 ? [] : [suffix]
		];
	}
	const head = label.length === 0 ? [] : [...label, span(":")];
	const tally = joinChunks(counters, ", ");
	return [trimLine(joinChunks([
		joinChunks([head, tally], " "),
		qualifier,
		duration === "" ? [] : [span(`(${duration})`, "muted")],
		suffix
	], " "))];
};
/** One `Line`, or one entry of a `Lines`: cut with `truncate`, kept whole with `wrap: false`, wrapped otherwise. */
const lineOf = (walk, content, options, width) => {
	const spans = oneLine(inline$1(walk, content));
	if (options.truncate === true) return [trimLine(truncateSpans(spans, width, walk.ctx.glyphs.ellipsis))];
	if (options.wrap === false) return [trimLine(spans)];
	return spans.length === 0 ? [[]] : wrapSpans(spans, width, { hardBreak: false }).map(trimLine);
};
/**
* A block as lines. `compact` is set on a compact list's item: a section there joins its title and children with no
* blank lines between them.
*/
const blockLines$1 = (walk, block, width, compact = false) => {
	switch (block._tag) {
		case "Heading": return [trimLine(toned(oneLine(inline$1(walk, block.content)), "emphasis"))];
		case "Paragraph": {
			const spans = inline$1(walk, block.content);
			if (spans.length === 0) return [[]];
			return wrapSpans(spans, width, { hardBreak: false }).map(trimLine);
		}
		case "List": {
			const cap = capOf(block.cap);
			const items = block.items.filter((item) => !isAnnotation(item));
			const shown = cap === void 0 ? items : items.slice(0, cap);
			const compactItems = block.compact === true;
			const lines = shown.flatMap((item) => hang$1(blockLines$1(walk, item, width - 2, compactItems), [span("- ")], [span("  ")]).map((line, index) => compactItems && index > 0 && line.length === 0 ? [{
				text: "  ",
				hold: true
			}] : line));
			const hidden = items.length - shown.length;
			return hidden > 0 ? [...lines, overflowLine(walk, block.overflow, hidden)] : lines;
		}
		case "Table": return tableLines(walk, block, width);
		case "Tree": return treeLines(walk, block);
		case "Collapsible": return [trimLine(toned(oneLine(inline$1(walk, block.title)), "emphasis")), ...block.body.flatMap((child) => blockLines$1(walk, child, width - 2)).map((line) => trimLine([span("  "), ...line]))];
		case "Callout": {
			const label = `${block.kind.toUpperCase()}:`;
			const hanging = label.length + 1;
			const body = block.body.flatMap((child) => blockLines$1(walk, child, width - hanging));
			const head = span(label, callouts[block.kind]);
			return body.length === 0 ? [[head]] : hang$1(body, [head, span(" ")], [blank(hanging)]);
		}
		case "CodeBlock": return textLineSpans(block.text, treatmentOf(walk.ctx, block)).map((line) => trimLine(led("    ", line)));
		case "Diff": {
			const cap = capOf(block.cap);
			const policy = treatmentOf(walk.ctx, block, true);
			return [...diffSide(walk, "-", "failure", diffInput(block.expected), cap, policy), ...diffSide(walk, "+", "success", diffInput(block.received), cap, policy)];
		}
		case "Section": return [...block.title === void 0 ? [] : [[trimLine(toned(oneLine(inline$1(walk, block.title)), "emphasis"))]], ...block.children.filter((child) => !isAnnotation(child)).map((child) => blockLines$1(walk, child, width))].flatMap((group, index) => index === 0 || compact ? group : [[], ...group]);
		case "Counts": return countsLines(walk, block);
		case "Verbatim": {
			const indent = " ".repeat(Math.max(0, Math.floor(block.indent ?? 0)));
			return textLineSpans(block.text, treatmentOf(walk.ctx, block)).map((line) => trimLine(led(indent, line)));
		}
		case "Annotation": return [];
		case "CountsTable": return tableLines(walk, countsTableOf(block), width);
		case "Lines": return block.lines.flatMap((entry) => {
			if (block.truncate === true || block.wrap === false) return lineOf(walk, entry, block, width);
			const spans = inline$1(walk, entry);
			return spans.length === 0 ? [[]] : wrapSpans(spans, width, { hardBreak: false }).map(trimLine);
		});
		case "Line": return lineOf(walk, block.content, block, width);
		case "DiffText": {
			const cap = capOf(block.cap);
			const tone = (line) => {
				const first = line[0];
				if (first === void 0 || first.marker === true) return void 0;
				return first.text.startsWith("+") ? "success" : first.text.startsWith("-") ? "failure" : void 0;
			};
			const lines = textLineSpans(diffInput(block.text), treatmentOf(walk.ctx, block, true)).map((line) => {
				const token = tone(line);
				return token === void 0 ? line : toned(line, token);
			});
			const shown = cap === void 0 ? lines : lines.slice(0, cap);
			const hidden = lines.length - shown.length;
			const cut = (spans) => block.truncate === true ? truncateSpans(spans, width, walk.ctx.glyphs.ellipsis) : spans;
			return [...shown.map((line) => trimLine(cut(line))), ...hidden > 0 ? [[span(`${walk.ctx.glyphs.ellipsis} ${hidden} more lines`, "muted")]] : []];
		}
	}
};
/**
* Render a document to its finished lines in the given flavour: a block that draws nothing contributes no line, where
* the joined string could not tell it from one empty line.
*
* @internal
*/
const renderDocLines = (doc, ctx, flavour) => {
	const width = Number.isNaN(ctx.width) ? 80 : Math.max(1, ctx.width);
	const walk = {
		ctx,
		flavour
	};
	return doc.flatMap((block) => blockLines$1(walk, block, width)).map((line) => flavour.finish(trimLine(line), ctx));
};
/**
* Render a document to lines of text in the given flavour.
*
* @internal
*/
const renderDoc = (doc, ctx, flavour) => renderDocLines(doc, ctx, flavour).join("\n");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/renderAnsi.js
/**
* Inline content as styled spans: code painted `accent` with no backticks, and links kept on their spans so that
* painting wraps them through `ctx.link`.
*
* When `ctx.link` does not make a hyperlink (it returns the label unchanged), the target would be lost, so it follows
* the label in parentheses, muted, unless the label already is the target. That is decided here, before layout, so
* widths and wrapping count it.
*/
const inline = (inlines, ctx) => {
	const flat = flatten$1(inlines, ctx);
	const out = [];
	let i = 0;
	while (i < flat.length) {
		const link = flat[i].link;
		let label = "";
		do {
			const span = flat[i];
			label += span.text;
			out.push(span.code === true && span.token === void 0 ? {
				...span,
				token: "accent"
			} : span);
			i++;
		} while (link !== void 0 && i < flat.length && flat[i].link === link);
		if (link !== void 0 && ctx.link(link, label) === label) {
			const target = targetText(link, ctx);
			if (showsSuffix(flat[i - 1].suffix, label, target)) out.push({
				text: ` (${target})`,
				token: "muted"
			});
		}
	}
	return out;
};
const ansi = {
	inline,
	finish: (line, ctx) => paintSpans(line, ctx)
};
/**
* Render a document for a person: the layout of plain text, painted with the context's tokens and linked through its
* `link` function.
*
* @internal
*/
const renderAnsi = (doc, ctx) => renderDoc(doc, ctx, ansi);

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/renderPlain.js
/**
* Inline content as spans of plain text: code in backticks, and a link as its label followed by its target in
* parentheses unless the label already is the target. Tokens and links are dropped, as plain text has neither.
*/
const plainInline = (inlines, ctx) => {
	const flat = flatten$1(inlines, ctx);
	const out = [];
	let i = 0;
	while (i < flat.length) {
		const link = flat[i].link;
		let label = "";
		do {
			const span = flat[i];
			label += span.text;
			out.push({
				text: span.code === true ? `\`${span.text}\`` : span.text,
				...span.marker === true ? { marker: true } : {}
			});
			i++;
		} while (link !== void 0 && i < flat.length && flat[i].link === link);
		if (link !== void 0) {
			const target = targetText(link, ctx);
			if (showsSuffix(flat[i - 1].suffix, label, target)) out.push({ text: ` (${target})` });
		}
	}
	return out;
};
const plain = {
	inline: plainInline,
	finish: (line) => line.map((span) => span.text).join("")
};
/**
* {@link renderPlain}'s finished lines, one entry per line: a block that draws nothing contributes none.
*
* @internal
*/
const renderPlainLines = (doc, ctx) => renderDocLines(doc, {
	...ctx,
	audience: "agent"
}, plain);
/**
* Render a document as plain text for an agent: no escape sequences, no decoration.
*
* @internal
*/
const renderPlain = (doc, ctx) => renderPlainLines(doc, ctx).join("\n");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/renderGithubLog.js
/** Plain lines, neutralized; a block that draws nothing, such as an empty table, gives no line at all. */
const plainLines = (blocks, ctx) => renderPlainLines(blocks, ctx).flatMap((line) => CommandNeutralizer.lines(line));
/**
* A command's data, with every `##[` neutralized and its line breaks kept as they were. `WorkflowCommand` escapes the
* breaks, so the command stays one line, but the runner's legacy parser reads `##[` ANYWHERE in a line, including in
* a command's message and property values (it is tried when the V2 parser rejects the line), so each `##[` gets the
* neutralizer's marker before its `[`. The V2 rule does not apply: no part of the data starts a line of the log, so
* each part is neutralized behind a one-character lead that cannot start a command and is cut off again, which keeps
* a part that begins `::` as it was. The command itself is not neutralized: only the data that goes into it.
*/
const commandData = (text) => text.split(/(\r\n|\r|\n)/).map((part, index) => index % 2 === 0 ? CommandNeutralizer.text(`.${part}`).slice(1) : part).join("");
/**
* An annotation as the kit's own command, on the trusted path: escaped by `WorkflowCommand`, and its message, title
* and file neutralized as data (the line and the columns are numbers, which carry nothing).
*/
const annotationLine = (block) => WorkflowCommand[block.level](commandData(sanitize(block.message)), {
	...block.title === void 0 ? {} : { title: commandData(sanitize(block.title)) },
	...block.file === void 0 ? {} : { file: commandData(sanitize(block.file)) },
	...block.line === void 0 ? {} : { startLine: block.line },
	...block.endLine === void 0 ? {} : { endLine: block.endLine },
	...block.col === void 0 ? {} : { startColumn: block.col },
	...block.endColumn === void 0 ? {} : { endColumn: block.endColumn }
});
/** A group's body: plain text, except an annotation, which is still a command inside a group. */
const bodyLines = (blocks, ctx) => blocks.flatMap((block) => block._tag === "Annotation" ? [annotationLine(block)] : plainLines([block], ctx));
const blockLines = (block, ctx) => {
	switch (block._tag) {
		case "Annotation": return [annotationLine(block)];
		case "Collapsible": {
			if ((ctx.groupDepth ?? 0) > 0) return plainLines([block], ctx);
			const title = commandData(plainInline(block.title, ctx).map((span) => span.text).join(""));
			return [
				WorkflowCommand.group(title),
				...bodyLines(block.body, ctx),
				WorkflowCommand.endGroup()
			];
		}
		case "Section": return [...block.title === void 0 ? [] : [plainLines([{
			_tag: "Heading",
			level: 1,
			content: block.title
		}], ctx)], ...block.children.map((child) => blockLines(child, ctx))].flatMap((group, index) => index === 0 ? group : ["", ...group]);
		default: return plainLines([block], ctx);
	}
};
/**
* Render a document for a GitHub Actions log: plain text, with a top-level collapsible as a group when no group is
* open around the output (`ctx.groupDepth`).
*
* @internal
*/
const renderGithubLog = (doc, ctx) => doc.flatMap((block) => blockLines(block, ctx)).join("\n");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/internal/renderMarkdown.js
/**
* Marks a line break inside flowing text until the paragraph is split into lines. Sanitized text never holds NUL. It
* is built at run time, so no bundler can print it raw.
*/
const BREAK = String.fromCodePoint(0);
/**
* Escape what markdown would read as syntax: backslash, backtick, `*`, `_`, brackets, angle brackets, `&`, `~` and
* `|` (so text can never form a table), and the start of an autolink literal (any scheme before `://`, or `www.`), which a GFM
* reader would otherwise turn into a link. An email address is left alone: the `mailto:` link a reader makes of it
* is harmless, and escaping its `@` does not stop every reader.
*/
const escapeText = (text) => text.replace(/[\\`*_[\]<>&~|]/g, "\\$&").replace(/(?<=[a-z0-9+.-]):(?=\/\/)/gi, "\\:").replace(/\b(www)\./gi, "$1\\.");
/**
* Escape a block marker at the start of a line: a heading or an ordered item, and always a leading `-`, `+` or `=`,
* which would make a bullet, a setext underline or (with spaces between dashes) a thematic break.
*/
const escapeLineStart = (line) => {
	if (/^[-+=]/.test(line)) return `\\${line}`;
	if (/^#{1,6}(?:\s|$)/.test(line)) return `\\${line}`;
	const ordered = /^(\d{1,9})([.)])(?:\s|$)/.exec(line);
	if (ordered !== null) return `${ordered[1]}\\${line.slice(ordered[1].length)}`;
	return line;
};
const htmlEscape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Whether some `|` in the text has an odd run of backslashes straight before it. */
const pipeAfterOddBackslashes = (text) => {
	let run = 0;
	for (const ch of text) {
		if (ch === "|" && run % 2 === 1) return true;
		run = ch === "\\" ? run + 1 : 0;
	}
	return false;
};
/**
* Inline code: a backtick fence longer than any run inside, padded where a reader would strip or merge a space.
*
* @remarks
* In a table cell a `|` is written `\|`, which GFM unescapes before it reads the code span. GFM's row scanner reads a
* backslash and the character after it as a pair, so a `|` survives the scanner only after an odd run of backslashes,
* and the unescape then leaves an even run: a code span in a cell cannot hold a `|` after an odd run of backslashes at
* all. That text is written as `<code>` around escaped text instead, which reads the same; every other `|` follows an
* even run, which `\|` keeps.
*/
const codeSpan = (text, mode) => {
	const flat = text.replace(/\r\n|\r|\n/g, " ");
	if (mode === "cell" && pipeAfterOddBackslashes(flat)) return `<code>${escapeText(flat)}</code>`;
	const longest = Math.max(0, ...[...flat.matchAll(/`+/g)].map((run) => run[0].length));
	const fence = "`".repeat(longest + 1);
	const padded = /^`|`$/.test(flat) || /^ .* $/.test(flat) && flat.trim() !== "" || flat === "";
	const body = mode === "cell" ? flat.split("|").join("\\|") : flat;
	const pad = padded ? " " : "";
	return `${fence}${pad}${body === "" ? " " : body}${pad}${fence}`;
};
const textPiece = (text, mode) => text.split(/\r\n|\r|\n/).map(escapeText).join(mode === "cell" ? "<br>" : mode === "line" ? " " : BREAK);
/**
* A link's URL when it has a form a reader can follow: an allowed scheme, a relative URL, or an absolute file path.
*
* The scheme is read from a normalised copy, with whitespace and control characters removed and the case folded,
* because a browser ignores them inside a scheme (`java<tab>script:`). An entity cannot hide one either: the
* destination escapes `&`, so what a reader decodes is the text that was checked here.
*/
const linkUrl = (target, ctx) => {
	if ("url" in target) {
		const url = target.url.trim();
		return isAllowedLinkUrl(url) ? url : void 0;
	}
	const file = linkedFile(target);
	if (file === void 0) return void 0;
	if (ctx.linkBase !== void 0) {
		const display = sanitize(ctx.displayPath(file)).replace(/\\/g, "/");
		if (display.startsWith("/") || DRIVE.test(display) || display.split("/").includes("..")) return void 0;
		const url = `${ctx.linkBase}${encodePath(display)}${target.line === void 0 ? "" : `#L${target.line}`}`;
		return isAllowedLinkUrl(url) ? url : void 0;
	}
	if (!file.startsWith("/") && !DRIVE.test(file)) return void 0;
	const path = fileUrlPath(file);
	return path === void 0 ? void 0 : `file://${path}`;
};
/**
* A link destination. `&` is escaped so a reader does not decode an entity into something other than what was written.
* `|` and the backtick are percent-encoded, which is the same URL: GFM splits a table row into cells before it reads
* inlines, so a raw `|` would split the row however the destination is written, and a backtick can open a code span.
*/
const destination = (raw) => {
	const url = raw.replace(/&/g, "&amp;").replace(/\|/g, "%7C").replace(/`/g, "%60");
	return /^[^\s()<>\\]*$/.test(url) ? url : `<${url.replace(/[\r\n]/g, "").replace(/\\/g, "\\\\").replace(/</g, "%3C").replace(/>/g, "%3E")}>`;
};
/**
* Spans as markdown: each piece escaped, or fenced as code, and `**` or `_` around each stretch of strong or emphasised
* spans. The spaces at a stretch's edges stay outside its markers, where a reader would otherwise not see emphasis.
*/
const emphasized = (spans, mode) => {
	let out = "";
	let i = 0;
	while (i < spans.length) {
		const strong = spans[i].strong === true;
		const em = spans[i].em === true;
		let body = "";
		do {
			const span = spans[i];
			body += span.code === true ? codeSpan(span.text, mode) : textPiece(span.text, mode);
			i++;
		} while (i < spans.length && spans[i].strong === true === strong && spans[i].em === true === em);
		const lead = /^\s*/.exec(body)?.[0] ?? "";
		const core = body.slice(lead.length).trimEnd();
		const trail = body.slice(lead.length + core.length);
		if (!strong && !em || core === "") {
			out += body;
			continue;
		}
		out += `${lead}${strong ? "**" : ""}${em ? "*" : ""}${core}${em ? "*" : ""}${strong ? "**" : ""}${trail}`;
	}
	return out;
};
/** Inline nodes as markdown: text escaped, code fenced, a link as `[label](url)` or, with no URL form, label and path. */
const inlineMd = (inlines, ctx, mode) => {
	const flat = flatten$1(inlines, ctx);
	let out = "";
	let i = 0;
	while (i < flat.length) {
		const link = flat[i].link;
		const start = i;
		do
			i++;
		while (i < flat.length && flat[i].link === link);
		const run = flat.slice(start, i);
		const label = emphasized(run, mode);
		if (link === void 0) {
			out += label;
			continue;
		}
		const raw = run.map((span) => span.text).join("");
		const url = linkUrl(link, ctx);
		const target = targetText(link, ctx);
		if (url !== void 0) out += `[${label}](${destination(url)})`;
		else out += showsSuffix(flat[i - 1].suffix, raw, target) ? `${label} (${codeSpan(target, mode)})` : label;
	}
	return out;
};
/** Flowing text as lines: blank lines dropped, each line cleared of indentation and of block markers, hard breaks between. */
const flowLines = (markdown) => {
	const lines = markdown.split(BREAK).map((line) => line.trimStart()).filter((line) => line.trim() !== "").map(escapeLineStart);
	return lines.map((line, index) => index < lines.length - 1 ? `${line}\\` : line.trimEnd());
};
const joinBlocks = (blocks) => blocks.filter((block) => block.length > 0).flatMap((block, index) => index === 0 ? block : ["", ...block]);
/** A line a paragraph ends on: text, rather than a heading, fence, table, quote, list item or HTML. */
const endsText = (line) => line !== "" && !/^(?:#{1,6}(?:\s|$)|`{3,}|~{3,}|\||>|[-+*] |\d+[.)] |<)/.test(line);
/**
* Blocks joined with no blank line between them, for a compact list item. Where one block's text runs straight into
* the next block's text they would merge into one paragraph, so a hard break keeps them apart.
*/
const joinTight = (blocks) => {
	const joined = [];
	for (const block of blocks) {
		if (block.length === 0) continue;
		const last = joined[joined.length - 1];
		if (last !== void 0 && endsText(last) && endsText(block[0] ?? "")) joined[joined.length - 1] = `${last}\\`;
		joined.push(...block);
	}
	return joined;
};
const hang = (lines, first, rest) => lines.length === 0 ? [first.trimEnd()] : lines.map((line, index) => `${index === 0 ? first : rest}${line}`.trimEnd());
const overflowMd = (overflow, hidden, ctx) => flowLines(overflow === void 0 ? escapeText(`${ctx.glyphs.ellipsis} ${hidden} more`) : inlineMd(overflow(hidden), ctx, "flow"));
const fenced = (lines, info) => {
	const longest = Math.max(0, ...lines.flatMap((line) => [...line.matchAll(/`+/g)].map((run) => run[0].length)));
	const fence = "`".repeat(Math.max(3, longest + 1));
	return [
		`${fence}${info}`,
		...lines,
		fence
	];
};
const align = {
	left: ":--",
	right: "--:",
	center: ":-:"
};
const tableMd = (header, aligns, rows) => {
	const row = (cells) => `| ${cells.join(" | ")} |`.replace(/ {2}\|/g, " |");
	return [
		row(header),
		row(aligns.map((a) => a === void 0 ? "---" : align[a])),
		...rows.map(row)
	];
};
const countsMd = (walk, block) => {
	const { ctx } = walk;
	const visible = visibleCountersOf(block);
	const total = totalOf(block);
	const label = block.label === void 0 ? "" : inlineMd(block.label, ctx, "line").trim();
	const qualifier = block.qualifier === void 0 ? "" : inlineMd(block.qualifier, ctx, "line").trim();
	const duration = block.durationMs === void 0 ? "" : Fmt.duration(block.durationMs);
	const suffix = block.suffix === void 0 ? "" : inlineMd(block.suffix, ctx, "line").trim();
	const name = (counter, count) => escapeText(sanitize(counterLabel(counter, count), treatmentOf(ctx)).replace(/\r\n|\r|\n/g, " "));
	const headlineName = (counter, index) => index === 0 && block.share !== false ? name(counter, total) : name(counter);
	if (block.layout === "row") {
		const header = [...visible.map(headlineName), ...duration === "" ? [] : ["duration"]];
		const cells = [...visible.map((counter, index) => index === 0 && block.share !== false ? `${counter.n}/${total}` : String(counter.n)), ...duration === "" ? [] : [duration]];
		const after = [qualifier, suffix].filter((part) => part !== "").join(" ");
		return [
			...label === "" ? [] : [flowLines(label)],
			...header.length === 0 ? [] : [tableMd(header, header.map(() => void 0), [cells])],
			...after === "" ? [] : [flowLines(after)]
		];
	}
	if (block.layout === "columns") return [
		...label === "" ? [] : [flowLines(label)],
		...visible.length === 0 ? [] : [visible.flatMap((counter) => hang([`${escapeLineStart(name(counter).trimStart())}: ${counter.n}`], "- ", "  "))],
		...qualifier === "" ? [] : [flowLines(qualifier)],
		...duration === "" ? [] : [[duration]],
		...suffix === "" ? [] : [flowLines(suffix)]
	];
	const tally = visible.map((counter, index) => index === 0 && block.share !== false ? `${counter.n}/${total} ${headlineName(counter, index)}` : `${counter.n} ${name(counter)}`).join(", ");
	const line = [
		[label === "" ? "" : `${label}:`, tally].filter((part) => part !== "").join(" "),
		qualifier,
		duration === "" ? "" : `(${duration})`,
		suffix
	].filter((part) => part !== "").join(" ");
	return line === "" ? [] : [flowLines(line)];
};
/**
* A heading's text with any closing run of `#` escaped, so a reader does not take it for the optional closing sequence.
*
* @remarks
* The text is already markdown: every backslash that came from the document was escaped as text, so a backslash can
* never sit unescaped in front of the run.
*/
const headingText = (markdown) => {
	const text = markdown.trim();
	let start = text.length;
	while (start > 0 && text[start - 1] === "#") start--;
	return `${text.slice(0, start)}${"\\#".repeat(text.length - start)}`;
};
const WHITESPACE = /\s/;
/**
* A cell's text without the whitespace and `<br>` breaks at either edge, scanned from each end. A regex alternation
* anchored only at the end retries from every position of an interior run, which is quadratic on a long one.
*/
const trimCellEdges = (text) => {
	let start = 0;
	let end = text.length;
	for (;;) if (start < end && WHITESPACE.test(text.charAt(start))) start += 1;
	else if (start + 4 <= end && text.startsWith("<br>", start)) start += 4;
	else break;
	for (;;) if (end > start && WHITESPACE.test(text.charAt(end - 1))) end -= 1;
	else if (end - 4 >= start && text.startsWith("<br>", end - 4)) end -= 4;
	else break;
	return text.slice(start, end);
};
/** A block as markdown. `compact` is set on a compact list's item: a section there joins its parts with no blank lines. */
const blockMd = (walk, block, depth, compact = false) => {
	const { ctx } = walk;
	switch (block._tag) {
		case "Heading": return [`${"#".repeat(block.level)} ${headingText(inlineMd(block.content, ctx, "line"))}`.trimEnd()];
		case "Paragraph": return flowLines(inlineMd(block.content, ctx, "flow"));
		case "List": {
			const cap = capOf(block.cap);
			const listed = block.items.filter((item) => !isAnnotation(item));
			const shown = cap === void 0 ? listed : listed.slice(0, cap);
			const items = shown.flatMap((item) => hang(blockMd(walk, item, depth, block.compact === true), "- ", "  "));
			const hidden = listed.length - shown.length;
			return joinBlocks([items, hidden > 0 ? overflowMd(block.overflow, hidden, ctx) : []]);
		}
		case "Table": {
			const columns = Math.max(block.columns.length, ...block.rows.map((row) => row.length));
			if (columns === 0) return [];
			const cap = capOf(block.cap);
			const shown = cap === void 0 ? block.rows : block.rows.slice(0, cap);
			const cell = (inlines) => inlines === void 0 ? "" : trimCellEdges(inlineMd(inlines, ctx, "cell"));
			const header = Array.from({ length: columns }, (_, index) => cell(block.columns[index]?.header));
			const aligns = Array.from({ length: columns }, (_, index) => block.columns[index]?.align);
			const rows = shown.map((row) => Array.from({ length: columns }, (_, index) => cell(row[index])));
			const hidden = block.rows.length - shown.length;
			const overflow = hidden > 0 ? overflowMd(block.overflow, hidden, ctx) : [];
			if (rows.length === 0 && header.every((text) => text === "")) return overflow;
			return joinBlocks([tableMd(header, aligns, rows), overflow]);
		}
		case "Tree": {
			const lines = [];
			const visit = (children, indent) => {
				for (const child of children) {
					const label = flowLines(inlineMd(child.label, ctx, "line"))[0] ?? "";
					lines.push(`${" ".repeat(indent)}- ${label}`.trimEnd());
					visit(child.children, indent + 2);
				}
			};
			visit(block.root.children, 0);
			return joinBlocks([flowLines(inlineMd(block.root.label, ctx, "line")), lines]);
		}
		case "Collapsible": {
			const title = htmlEscape(flatten$1(block.title, ctx).map((span) => span.text).join("").replace(/\r\n|\r|\n/g, " "));
			const open = block.open === true ? " open" : "";
			const body = joinBlocks(block.body.map((child) => blockMd(walk, child, depth)));
			return [
				`<details${open}><summary>${title}</summary>`,
				"",
				...body.length === 0 ? [] : [...body, ""],
				"</details>"
			];
		}
		case "Callout": {
			const body = joinBlocks(block.body.map((child) => blockMd(walk, child, depth)));
			const first = block.body[0];
			const separate = first !== void 0 && first._tag !== "Paragraph";
			return [
				`[!${block.kind.toUpperCase()}]`,
				...separate ? [""] : [],
				...body
			].map((line) => line === "" ? ">" : `> ${line}`);
		}
		case "CodeBlock": {
			const info = sanitize(block.lang ?? "").trim().split(/\s+/)[0]?.replace(/`/g, "") ?? "";
			return fenced(block.text === "" ? [] : textLines(block.text, treatmentOf(ctx, block)), info);
		}
		case "Diff": {
			const cap = capOf(block.cap);
			const policy = treatmentOf(ctx, block, true);
			const side = (marker, text) => {
				const lines = textLines(diffInput(text), policy);
				const shown = cap === void 0 ? lines : lines.slice(0, cap);
				const hidden = lines.length - shown.length;
				return [...shown.map((line) => `${marker} ${line}`.trimEnd()), ...hidden > 0 ? [`  ${ctx.glyphs.ellipsis} ${hidden} more lines`] : []];
			};
			return fenced([...side("-", block.expected), ...side("+", block.received)], "diff");
		}
		case "Section": {
			const level = Math.min(2 + depth, 6);
			const parts = [block.title === void 0 ? [] : [`${"#".repeat(level)} ${headingText(inlineMd(block.title, ctx, "line"))}`.trimEnd()], ...block.children.map((child) => blockMd(walk, child, depth + 1))];
			return compact ? joinTight(parts) : joinBlocks(parts);
		}
		case "Counts": return joinBlocks(countsMd(walk, block));
		case "Verbatim": {
			const indent = " ".repeat(Math.max(0, Math.floor(block.indent ?? 0)));
			return fenced(block.text === "" ? [] : textLines(block.text, treatmentOf(ctx, block)).map((line) => `${indent}${line}`), "");
		}
		case "Annotation": return [];
		case "CountsTable": return blockMd(walk, countsTableOf(block), depth);
		case "Lines": {
			const entries = block.lines.map((entry) => escapeLineStart(inlineMd(entry, ctx, "line").trim()));
			let first = 0;
			let last = entries.length;
			while (first < last && entries[first] === "") first++;
			while (last > first && entries[last - 1] === "") last--;
			const kept = entries.slice(first, last);
			return kept.map((line, index) => index < kept.length - 1 ? `${line}\\` : line);
		}
		case "Line": return flowLines(inlineMd(block.content, ctx, "line"));
		case "DiffText": {
			const cap = capOf(block.cap);
			const text = diffInput(block.text);
			const lines = text === "" ? [] : textLines(text, treatmentOf(ctx, block, true));
			const shown = cap === void 0 ? lines : lines.slice(0, cap);
			const hidden = lines.length - shown.length;
			return fenced([...shown, ...hidden > 0 ? [`${ctx.glyphs.ellipsis} ${hidden} more lines`] : []], "diff");
		}
	}
};
/**
* Render a document as GitHub-flavoured markdown.
*
* @internal
*/
const renderMarkdown = (doc, ctx) => joinBlocks(doc.map((block) => blockMd({ ctx }, block, 0))).join("\n");

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/Render.js
/**
* The fiber-local count of open Actions log groups, by the kit-wide key, so a group `@effected/github-actions`'
* `ActionLogger.group` opened is visible here without an edge between the two packages.
*/
const GroupDepth = Reference(WorkflowCommand.groupDepthKey, { defaultValue: () => 0 });
/** A renderer's text, with workflow commands neutralized when the context says the runner is reading it. */
const guarded = (text, ctx) => ctx.neutralizeWorkflowCommands === true ? CommandNeutralizer.text(text) : text;
/** A renderer's input as a document: one block is a document of that block. */
const documentOf = (doc) => "_tag" in doc ? [doc] : doc;
/**
* Pure renderers of a document: `(doc, context) => string`.
*
* @remarks
* A renderer has no environment and no effects, so the same document and context always give the same string.
* {@link Render.plain} is for agents; the rest of the set follows.
*
* @example
* ```ts
* import { Doc, Render } from "@effected/cli-kit"
*
* const doc = [Doc.heading(2, "Results"), Doc.paragraph("3 checks passed")]
* const ctx = Render.contextOf({ audience: "agent" })
*
* Render.plain(doc, ctx)
* // => "Results\n3 checks passed"
* ```
*
* @public
*/
var Render = class {
	constructor() {}
	/**
	* The {@link RenderContext} for a stream, from the services a CLI already has.
	*
	* @remarks
	* Everything is read once, here, so the renderers stay pure:
	*
	* - `audience` is the `Audience` in force, so an audience flag is honoured;
	* - `color`, `paint` and `glyphs` are the `CliTheme`'s for THAT stream, so redirecting stdout does not quiet
	*   stderr; except that an agent's `color` is `none` and its `paint` the identity, so no renderer, `ansi` included,
	*   writes an escape for an agent whatever the terminal could do;
	* - `link` is `CliLinks.linker` over that stream's hyperlink support and the audience, so an agent never
	*   gets an escape and a terminal without OSC 8 gets the label;
	* - `neutralizeWorkflowCommands` is set when `CurrentRuntimeEnv` says GitHub Actions (read if present, not
	*   required), for every audience, since the runner reads whatever is written there;
	* - `width` is the option, else `TerminalEnv.width()` for a human whose stream is a terminal, and **unbounded**
	*   (`Infinity`) for a human whose stream is not one (`tool | grep`, `tool > out.txt`), an agent or a CI, so nothing
	*   a reader needs is truncated or wrapped for a terminal that is not there: a pipe has no width to honour;
	* - `groupDepth` is the fiber's count of open Actions log groups (the fiber-local keyed by
	*   `WorkflowCommand.groupDepthKey`, which `ActionLogger.group` provides), set when it is above `0`, so a
	*   document printed inside a group opens no second one; see {@link RenderContext.groupDepth}.
	* - `displayPath` is the option, else the run's own path display (`CliEnvOptions.displayPath`, which
	*   `CliEnv.layer` sets), else the identity.
	*
	* @param stream - the stream the output is for
	* @param options - an explicit width and a path display function
	*/
	static context = (stream, options) => gen(function* () {
		const terminal = yield* TerminalEnv;
		const { kind } = yield* Audience;
		const theme = (yield* CliTheme).forStream(stream);
		const seen = CliTheme.forAudience(theme, kind);
		const links = yield* CliLinks;
		const underActions = yield* underGithubActions;
		const groupDepth = yield* GroupDepth;
		return {
			...underActions ? { neutralizeWorkflowCommands: true } : {},
			...groupDepth > 0 ? { groupDepth } : {},
			...options?.invisible === void 0 ? {} : { invisible: options.invisible },
			...options?.escapes === void 0 ? {} : { escapes: options.escapes },
			...options?.spaces === void 0 ? {} : { spaces: options.spaces },
			width: options?.width ?? (kind === "human" && terminal[stream].isTerminal ? terminal.width() : Number.POSITIVE_INFINITY),
			audience: kind,
			color: seen.color,
			paint: seen.paint,
			glyphs: theme.glyphs,
			link: CliLinks.linker({
				links,
				hyperlinks: terminal[stream].hyperlinks,
				audience: kind
			}),
			displayPath: options?.displayPath ?? (yield* CurrentDisplayPath)
		};
	});
	/**
	* A {@link RenderContext} from plain options, for a caller outside Effect, such as a test reporter or an Ink tree.
	*
	* @remarks
	* Pure: nothing is read from the environment. The defaults are colour `none`, the identity paint, no links,
	* Unicode glyphs, unbounded width and the identity `displayPath`, so a context built from an audience alone renders
	* with no escape of any kind. A colour level paints with the default token styles. An `agent` is colourless and
	* unlinked whatever `color` and `links` say, as in {@link Render.context}.
	*
	* `links` is trusted as given: a custom shape's `target` receives a `{ file, base }` target unresolved and
	* unconfined, and what it returns is written as the link (less control characters and a disallowed scheme). See
	* {@link RenderContextOfOptions.links} and {@link CliLinks.fileOf}.
	*
	* @param options - the audience, and the colour, glyphs, width, path display, links, neutralizing, link base and
	*   open group depth
	*/
	static contextOf = (options) => {
		const agent = options.audience === "agent";
		const color = agent ? "none" : options.color ?? "none";
		const links = agent ? "off" : options.links ?? "off";
		return {
			width: options.width ?? Number.POSITIVE_INFINITY,
			audience: options.audience,
			color,
			paint: color === "none" ? (_token, text) => text : (token, text) => paintStyle(Token.resolve(token), color, text),
			glyphs: options.glyphs ?? Glyphs.unicode,
			link: links === "off" ? (_target, label) => label : CliLinks.linker({
				links,
				hyperlinks: true,
				audience: options.audience
			}),
			displayPath: options.displayPath ?? identity,
			...options.neutralizeWorkflowCommands ?? options.audience === "ci" ? { neutralizeWorkflowCommands: true } : options.neutralizeWorkflowCommands === false ? { neutralizeWorkflowCommands: false } : {},
			...options.linkBase === void 0 ? {} : { linkBase: options.linkBase },
			...options.groupDepth === void 0 ? {} : { groupDepth: options.groupDepth },
			...options.invisible === void 0 ? {} : { invisible: options.invisible },
			...options.escapes === void 0 ? {} : { escapes: options.escapes },
			...options.spaces === void 0 ? {} : { spaces: options.spaces }
		};
	};
	/**
	* Render a document as plain text for an agent.
	*
	* @remarks
	* There are no escape sequences of any kind, whatever the context's colour or hyperlinks allow: `paint` and
	* `link` are never called, and a control character in a document's text is removed. The audience is treated as
	* `agent`, so a path joins with ` > `.
	*
	* - A heading is its text alone, code is in backticks, and a link is its label followed by the target in
	*   parentheses, as `path:line:col` through `displayPath` for a file, unless the label already is the target.
	* - A paragraph wraps to the width and is never truncated; a word longer than the width, such as a URL, stays
	*   whole on its own line.
	* - A list uses `- ` items, and past its cap the overflow row. A table is aligned text columns with a rule under
	*   the header; a short row is padded with empty cells, a cell holding line breaks shows its first line and an
	*   ellipsis, and cells are truncated only when the table is wider than the context, widest column first. A tree uses the glyph set's tree segments.
	* - A collapsible is its title and the indented body, a callout its upper-case kind and the body, a code block
	*   four-space indented, and a diff `- expected` lines then `+ received` lines, the cap limiting each side.
	* - Counts take their total and their visible counters from {@link Doc.total} and {@link Doc.visibleCounters}.
	*   Inline gives `3/5 passed, 1 failed (1.2s)`: the first counter is the headline and shows its share of the
	*   total, unless `share` is `false`. Columns gives aligned label and number pairs, and row one line of cells.
	* - A link with `suffix: false` never has its target after the label, and one with `suffix: true` always does.
	* - Verbatim text is its lines exactly, each indented by `indent` spaces, never wrapped; an annotation is nothing.
	* - Strong and emphasised content is its text; a file is its display path, unlinked. `Lines` are one line per entry,
	*   a `Line` with `truncate` is cut to the width with the ellipsis, and diff text is its lines as given, the cap
	*   followed by `… N more lines`. A counts table is a table with a column per counter key and the total row last,
	*   and a counts `suffix` follows the duration.
	* - A compact list has no blank lines inside an item. A `style: "pipe"` table is istanbul's shape: a rule of dashes
	*   meeting at `|` above and below the header and at the end, and cells joined with ` | `.
	* - Top-level blocks are consecutive lines; a section separates its title and children with blank lines.
	*
	* @param doc - the document, or one block of one
	* @param ctx - where the output is going
	*/
	static plain = (doc, ctx) => guarded(renderPlain(documentOf(doc), ctx), ctx);
	/**
	* Render a document for a person: the same layout as {@link Render.plain}, painted and linked.
	*
	* @remarks
	* The context's `paint` and `link` do the styling, so a context at colour `none` with links off gives exactly
	* what `plain` gives, apart from two things: code has no backticks (it is painted `accent` instead), and a path
	* joins with the audience's separator (`›` for a person) rather than ` > `. Tokens:
	*
	* - headings, section and collapsible titles, and table headers are `emphasis`; the rule under a header, tree
	*   lines and overflow rows are `muted`;
	* - a status glyph takes its definition's token, and a diff's `-` lines are `failure` and `+` lines `success`;
	* - a callout's label takes its kind's token (`note` info, `tip` success, `important` accent, `warning` warning,
	*   `caution` error), and a counter the token of its status, with the qualifier, the duration and the suffix `muted`.
	*   A `Counts` with `paint: "none"` paints none of it, and with `paint: "glyph"` only a status glyph.
	* - strong content is bold and emphasised content italic, over any token it has; in diff text a `+` line is
	*   `success` and a `-` line `failure`; a counts table's counts take their status's token.
	*
	* A link goes through `ctx.link`, which makes an OSC 8 hyperlink only when the policy allows it. When it does
	* not (it returns the label unchanged), the target follows the label in parentheses, muted, as in plain text.
	*
	* Text is cut and wrapped before it is painted, so a colour or a hyperlink is never cut in half, and a table
	* cut to the width keeps the colour of what remains. Tables are plain aligned columns, never box drawing:
	* box drawing costs two columns of every row for nothing a rule and the padding do not already say, and it
	* cannot be matched to plain text.
	*
	* @param doc - the document, or one block of one
	* @param ctx - where the output is going
	*/
	static ansi = (doc, ctx) => guarded(renderAnsi(documentOf(doc), ctx), ctx);
	/**
	* Render a document as GitHub-flavoured markdown, for a step summary or a file.
	*
	* @remarks
	* There is no ANSI and no OSC 8 (`paint` and `link` are never called), and the width does not apply: a reader
	* wraps. Everything a document carries as text is escaped so that it cannot become markdown: the characters
	* that mean something, `|` everywhere so text can never form a table, the marker at the start of a line (a
	* heading, bullet, setext underline or ordered item) and the start of an autolink (a URL scheme or `www.`). An
	* email address is not escaped: a reader may make a `mailto:` link of it, which is harmless. A leading indent is
	* dropped, since markdown would read it as code.
	*
	* Under GitHub Actions (`neutralizeWorkflowCommands`) the same neutralizing applies, since markdown can be printed
	* to the log. Markdown escapes `[` in text, so `##[` cannot appear outside code and the headings are untouched
	* (a bare `##` is not a command); code spans and blocks, which are not escaped, get the blank marker, which can
	* also land inside code or table text where it would otherwise have formed a command.
	*
	* GitHub also turns `@user`, `@org/team`, `#123` and commit SHAs in rendered markdown into mentions and references.
	* Nothing here escapes them: in a step summary they do not notify, but markdown posted as a comment could ping
	* whoever the text names.
	*
	* - A heading is `#` repeated by its level. A section's title is a heading of level 2 for a section at the top,
	*   one deeper for each section nested inside it, to level 6.
	* - A table is a GFM pipe table: `|` is `\|` in a cell and a line break in a cell is `<br>`. A short row is
	*   padded and a long one widens the table. With no header, the header row is empty.
	* - A collapsible is `<details><summary>title</summary>`, a blank line, the body as markdown, a blank line and
	*   `</details>`. The title is HTML, so it is HTML-escaped and plain.
	* - A callout is a quoted `[!KIND]` followed by its body. A code block is a fence longer than any backtick run it
	*   holds, and a diff a `diff` fence of `-` and `+` lines.
	* - A link is `[label](url)` when it has a URL a reader can follow: an `http`, `https`, `mailto`, `file` or
	*   `vscode` URL, or a relative one. A file link has one when its path is absolute (`file://`). Otherwise, such as
	*   for a `javascript:` URL or a relative file path, it is the label followed by the target in inline code, as
	*   `path:line:col` for a file.
	* - A list is bullets, a tree a nested bullet list under its root label, and overflow rows paragraphs after what
	*   they cap. Counts inline is a paragraph, columns a list of `label: n` and row a one-row table of the counter
	*   labels over their numbers, every header named (the duration as `duration`), with the label above the table and
	*   the qualifier and suffix below it.
	* - Verbatim text is a fenced code block, so its indentation survives; an annotation is nothing.
	* - Strong content is `**…**` and emphasised `*…*`, which GFM reads inside a word too, with the spaces at a run's
	*   edges kept outside the markers. `Lines` are one paragraph with a hard break between entries, an empty entry
	*   between two others an empty line (one at either end is dropped); a `Line` is one
	*   paragraph; diff text a `diff` fence; a counts table a pipe table; a file is its display path as text.
	* - With `linkBase`, a file link goes to the base and the display path, plus `#L<line>`, in place of `file://`. A
	*   display path that is absolute or climbs out with `..` is not under the base, so its link has no URL form.
	* - A compact list item joins its parts with no blank line, putting a hard break where two paragraphs would merge.
	*   A row of counts names its duration column `duration`.
	*
	* @param doc - the document, or one block of one
	* @param ctx - where the output is going; its glyph set, audience and `displayPath` are used
	*/
	static markdown = (doc, ctx) => guarded(renderMarkdown(documentOf(doc), ctx), ctx);
	/**
	* Render a document for a GitHub Actions log.
	*
	* @remarks
	* Everything is what {@link Render.plain} renders, except an annotation, which is one workflow command
	* (`::error file=…,line=…::message`), and a collapsible that starts a line, which is a group: `::group::title`, its
	* body, `::endgroup::`. An annotation is a command at the top level, as a top-level section's child, and as a direct
	* child of a group's body; anywhere deeper (inside a list, a callout, or a section within a group) it is nothing,
	* as in plain. Its message and properties are escaped, so no text can end
	* the command or start another, and the kit's own command is never neutralized, though a `##[` in its message,
	* title or file is. That is a top-level collapsible, or one that is a direct child of a
	* top-level section. GitHub does not nest groups, so a collapsible inside a group, or inside a list or callout
	* (where it would not start a line), keeps plain's rendering: its title on a line and its body indented.
	*
	* A group already open around the output counts the same way. When the context's `groupDepth` is above `0`
	* ({@link RenderContext.groupDepth}, which `Render.context` reads from the fiber-local `ActionLogger.group` in
	* `@effected/github-actions` provides, by the key `WorkflowCommand.groupDepthKey`), a top-level collapsible keeps
	* plain's rendering too, so a document printed inside an `ActionLogger.group` does not open a second group, which
	* would end the first at the runner. The depth is the context's, read when the context was built. What no depth
	* can fix is two fibers writing groups at once: the runner has one log stream, so concurrent sibling groups, this
	* renderer's or `ActionLogger`'s, interleave in it. Render and print a document from the fiber that owns the
	* stream, not from a fiber racing another group.
	*
	* The runner has two command parsers, and a line is a command if either accepts it: after its leading whitespace it
	* starts with `::`, or `##[` occurs ANYWHERE in it (a bare `##` is not one). A document's text must not be able to
	* do that (`::add-mask::`, `::error::`, `##[error]`), so such a `::` line gets a braille pattern blank (U+2800) in
	* front, which the runner neither trims nor skips, and every `##[` gets one before the `[`. The text is
	* otherwise unchanged. A
	* group's title is a command's data, so its `%`, CR and LF are escaped and a `##[` in it is neutralized. Lines are split at CR, LF and CRLF before
	* that check, as the runner splits them. There is no ANSI and `paint` and `link` are never called, and the audience
	* is treated as `agent`, as `plain` does.
	*
	* @param doc - the document, or one block of one
	* @param ctx - where the output is going; the width, glyph set and `displayPath` are used as plain uses them
	*/
	static githubLog = (doc, ctx) => renderGithubLog(documentOf(doc), ctx);
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/Doc.js
const isList = (input) => Array.isArray(input);
const freeze = (value) => Object.freeze(value);
const frozenArray = (items) => Object.freeze([...items]);
const text = (value, token) => freeze({
	_tag: "Text",
	value,
	...token === void 0 ? {} : { token }
});
const inlineOne = (part) => typeof part === "string" ? text(part) : part;
const inlines = (input) => frozenArray(isList(input) ? input.map(inlineOne) : [inlineOne(input)]);
/** `inline` with `policy` on every text-bearing node in it, a node that already carries one left as it is. */
const withInvisible = (policy, inline) => {
	switch (inline._tag) {
		case "Text":
		case "Code":
		case "Path":
		case "File": return inline.invisible === void 0 ? freeze({
			...inline,
			invisible: policy
		}) : inline;
		case "Link": return freeze({
			...inline,
			label: frozenArray(inline.label.map((part) => withInvisible(policy, part)))
		});
		case "Strong":
		case "Emphasis": return freeze({
			...inline,
			content: frozenArray(inline.content.map((part) => withInvisible(policy, part)))
		});
		case "StatusMark": return inline;
	}
};
/** The choices a raw-text block was given, to spread into its node: only the ones that were. */
const treatmentFields = (options) => ({
	...options?.invisible === void 0 ? {} : { invisible: options.invisible },
	...options?.escapes === void 0 ? {} : { escapes: options.escapes },
	...options?.spaces === void 0 ? {} : { spaces: options.spaces }
});
const overflowOf = (overflow) => (hidden) => inlines(overflow(hidden));
const overflowFields = (options) => ({
	...options?.cap === void 0 ? {} : { cap: options.cap },
	...options?.overflow === void 0 ? {} : { overflow: overflowOf(options.overflow) }
});
const treeNode = (input) => freeze({
	label: inlines(input.label),
	children: frozenArray((input.children ?? []).map(treeNode))
});
const counterOf = (counter) => freeze({
	...counter,
	label: typeof counter.label === "string" ? counter.label : freeze({
		one: counter.label.one,
		other: counter.label.other
	}),
	status: freeze({
		name: counter.status.name,
		def: freeze({ ...counter.status.def })
	})
});
/**
* Constructors for the document IR, and two helpers a renderer shares.
*
* @remarks
* Every constructor returns a frozen node and copies the arrays it is given, so editing an input afterwards
* cannot change a document. An optional field that is not given is absent from the node, not `undefined`.
* Content arguments accept a string, an `Inline` or an array of either.
*
* A node is plain data: nothing decodes or encodes one, so a function field such as `overflow` or `total` is fine
* and a document is not meant to be serialised.
*
* Freezing covers what a `Doc` constructor builds. A literal you write by hand is not frozen, and a `Style` object
* given as a token is shared by reference (the freeze of a status definition is shallow for the same reason).
*
* @example
* ```ts
* import { Doc, Status } from "@effected/cli-kit"
*
* const report = [
* 	Doc.heading(2, "Results"),
* 	Doc.paragraph(Doc.status(Status.core, "success"), " ", "3 checks passed"),
* 	Doc.table([{ header: "Check" }, { header: "Time", align: "right" }], [["lint", "1.2s"]]),
* ]
* // Written for whoever is reading: `yield* Doc.print(report)`
* ```
*
* @public
*/
var Doc = class {
	constructor() {}
	/**
	* A run of text.
	*
	* @remarks
	* The renderers sanitise it as `Fmt.sanitize` does, and so does every other string that enters a document
	* (a code span, a heading, a table cell, a path, a link's label and target): escape sequences and control
	* characters are removed, a tab becomes a space, and so is everything a reader cannot see or that reorders what a
	* reader sees. Bidi embeddings, overrides and isolates (U+202E, U+2066 and the rest), zero-width and other
	* invisible characters (U+200B, U+FEFF, a soft hyphen) and TAG characters (U+E0000 to U+E007F) are not
	* written, by any renderer, unless the program chooses otherwise: {@link Doc.invisible} gives one node its own
	* treatment (`"keep"` for text the program vouches for, `"reveal"` to show each as a `<U+202E>` marker), and the
	* render context's `invisible` sets it for a whole document. What does its work is kept: the joiners of an emoji sequence and of Persian or Indic
	* spelling, an emoji selector, a bidi mark in right-to-left prose, and private-use glyphs. `Fmt.sanitize`
	* lists every class.
	*
	* Text from a source the program does not control needs no cleaning first to be safe to show. That covers what
	* the renderers draw: a screen's own components and a widget's `aside` pane draw what they are given and stay
	* the caller's to pass through `Fmt.sanitize`. For one line handed to an agent or a JSON consumer outside a
	* document, `UntrustedText.line` from `@effected/kit` is the stronger form: it also removes private-use code
	* points, folds line breaks and caps the length.
	*
	* @param value - the text
	* @param token - a semantic token or a style to paint it with
	*/
	static text(value, token) {
		return text(value, token);
	}
	/**
	* Code in a monospace span.
	*
	* @param value - the code
	*/
	static code(value) {
		return freeze({
			_tag: "Code",
			value
		});
	}
	static link(target, label, options) {
		if (target === void 0) return typeof label === "string" ? text(label) : label;
		const fallback = "url" in target ? target.url : target.file;
		return freeze({
			_tag: "Link",
			target: freeze({ ...target }),
			label: inlines(label ?? fallback),
			...options?.suffix === void 0 ? {} : { suffix: options.suffix }
		});
	}
	/**
	* A status glyph, holding the resolved definition.
	*
	* @remarks
	* A name the vocabulary does not have is a compile error.
	*
	* @param vocab - the vocabulary the name belongs to
	* @param name - a status name in it
	*/
	static status(vocab, name) {
		return freeze({
			_tag: "StatusMark",
			name,
			def: vocab.resolve(name)
		});
	}
	/**
	* Content in bold: markdown `**…**`, bold in `ansi`, and the content as is in plain and `githubLog`.
	*
	* @param content - any number of strings, inlines or arrays of them, in order
	*/
	static strong(...content) {
		return freeze({
			_tag: "Strong",
			content: inlines(content.flatMap((part) => isList(part) ? part : [part]))
		});
	}
	/**
	* Content in italic: markdown `*…*` (which GFM reads inside a word too), italic in `ansi`, and the content as is in
	* plain and `githubLog`.
	*
	* @param content - any number of strings, inlines or arrays of them, in order
	*/
	static em(...content) {
		return freeze({
			_tag: "Emphasis",
			content: inlines(content.flatMap((part) => isList(part) ? part : [part]))
		});
	}
	/**
	* A file path, shown through the context's `displayPath` and never linked.
	*
	* @param path - the path, usually absolute
	*/
	static file(path) {
		return freeze({
			_tag: "File",
			path
		});
	}
	/**
	* Content with its own treatment of invisible and reordering characters, whatever the render context says: the
	* one place a program says "this text is mine" (`"keep"`), or asks for the characters to be shown (`"reveal"`).
	*
	* @remarks
	* The treatment is put on every text-bearing node of the content: text, code, a file, a path, and those inside a
	* link's label, strong or emphasis. The result goes wherever inline content goes (a paragraph, a heading, a table
	* cell, a list line, a tree label, a link's label), so one wrapper covers them all and a reviewer finds every
	* exemption by searching for `Doc.invisible("keep"`. A node that already carries a treatment keeps it, so the
	* innermost wrapper wins. The raw-text blocks take the same choice as an option instead: {@link Doc.diffText},
	* {@link Doc.diff}, {@link Doc.verbatim} and {@link Doc.codeBlock}. Those blocks, and the render context, also
	* take `escapes` and `spaces`; inline content takes those two from the context alone.
	*
	* - `"keep"` writes bidi controls, zero-width, TAG and every other invisible character as given. Escape
	*   sequences and control characters are still removed and a tab is still a space: `"keep"` exempts the invisible
	*   and reordering classes and nothing else. An unclosed override or isolate then acts to the end of its line,
	*   on the cells and text the kit draws after it too, and a cut can leave one unclosed.
	* - `"reveal"` writes each such character as a marker, `<U+202E>`, painted `warning` and bold by `ansi`.
	* - `"remove"` is the default for prose, spelled out against a context that says otherwise.
	*
	* A link's target, a status glyph and a GitHub annotation are not content and always remove. A right-to-left
	* program needs no wrapper for its letters, joiners or direction marks, which the default keeps; it needs
	* `"keep"` for a string that relies on bidi isolates or embeddings, which the default removes even in a balanced
	* pair (inside a right-to-left isolate, Latin words and numbers are drawn in another order than they are stored).
	*
	* @param policy - the treatment
	* @param content - any number of strings, inlines or arrays of them, in order
	*/
	static invisible(policy, ...content) {
		return frozenArray(content.flatMap((part) => inlines(part)).map((part) => withInvisible(policy, part)));
	}
	/**
	* A path or breadcrumb; a renderer joins the segments with the audience's separator.
	*
	* @param segments - the segments, in order
	*/
	static path(...segments) {
		return freeze({
			_tag: "Path",
			segments: frozenArray(segments)
		});
	}
	/**
	* A heading.
	*
	* @param level - 1 to 4
	* @param content - the heading text
	*/
	static heading(level, content) {
		return freeze({
			_tag: "Heading",
			level,
			content: inlines(content)
		});
	}
	/**
	* One logical line of content.
	*
	* @param content - any number of strings, inlines or arrays of them, in order
	*/
	static paragraph(...content) {
		return freeze({
			_tag: "Paragraph",
			content: inlines(content.flatMap((part) => isList(part) ? part : [part]))
		});
	}
	/**
	* A list of blocks.
	*
	* @param items - the items
	* @param options - `cap`, `overflow`, and `compact` for no blank lines inside an item
	*/
	static list(items, options) {
		return freeze({
			_tag: "List",
			items: frozenArray(items),
			...overflowFields(options),
			...options?.compact === void 0 ? {} : { compact: options.compact }
		});
	}
	/**
	* A table.
	*
	* @param columns - the columns: a header and an optional alignment each
	* @param rows - the rows; each cell takes a string, an inline or an array of either
	* @param options - `cap`, `overflow`, and `style: "pipe"` for istanbul's shape in plain and `ansi`
	*/
	static table(columns, rows, options) {
		return freeze({
			_tag: "Table",
			columns: frozenArray(columns.map((column) => freeze({
				header: inlines(column.header),
				...column.align === void 0 ? {} : { align: column.align }
			}))),
			rows: frozenArray(rows.map((row) => frozenArray(row.map(inlines)))),
			...overflowFields(options),
			...options?.style === void 0 ? {} : { style: options.style }
		});
	}
	/**
	* A tree of labels.
	*
	* @param root - the root; a node's `children` may be left out
	*/
	static tree(root) {
		return freeze({
			_tag: "Tree",
			root: treeNode(root)
		});
	}
	/**
	* A titled body a renderer may fold.
	*
	* @param title - the title
	* @param body - the body
	* @param options - `open` asks for it to start unfolded
	*/
	static collapsible(title, body, options) {
		return freeze({
			_tag: "Collapsible",
			title: inlines(title),
			body: frozenArray(body),
			...options?.open === void 0 ? {} : { open: options.open }
		});
	}
	/**
	* A callout.
	*
	* @param kind - `note`, `tip`, `important`, `warning` or `caution`
	* @param body - the body
	*/
	static callout(kind, body) {
		return freeze({
			_tag: "Callout",
			kind,
			body: frozenArray(body)
		});
	}
	/**
	* Preformatted text.
	*
	* @param text - the text
	* @param lang - its language, for a renderer that fences it
	* @param options - `invisible`, `escapes` and `spaces`, the treatment of invisible characters, escape
	*   sequences and space look-alikes; the context's by default
	*/
	static codeBlock(text, lang, options) {
		return freeze({
			_tag: "CodeBlock",
			...lang === void 0 ? {} : { lang },
			text,
			...treatmentFields(options)
		});
	}
	/**
	* Expected against received text.
	*
	* @remarks
	* Invisible and reordering characters and space look-alikes are revealed by default, as in
	* {@link Doc.diffText}: two sides that differ only by one would otherwise be drawn alike. Do not clean either
	* side first, which removes what would have been shown. Escape sequences are removed whole unless
	* `escapes: "reveal"` is passed. Each side is split at a line feed or a CR LF line end, so `cap` counts the lines
	* drawn. A line-end style is not a difference the block shows: a side with CR LF line ends is drawn like one with
	* line feeds, and one carriage return at the very end of a side is read as what is left of a CR LF line end and
	* dropped, as in {@link Doc.diffText}. Any other carriage return is marked `<U+000D>`.
	*
	* @example
	* ```ts
	* import { Doc, Render } from "@effected/cli-kit";
	*
	* // A renderer takes a document or one block; `Render.contextOf` builds a context without the services.
	* Render.plain(Doc.diff("a\nb", "a\nc"), Render.contextOf({ audience: "human", width: 80 }));
	* ```
	*
	* @param expected - the expected text
	* @param received - the received text
	* @param options - `cap` limits the lines shown; `invisible`, `escapes` and `spaces`, the treatment of
	*   invisible characters, escape sequences and space look-alikes
	*/
	static diff(expected, received, options) {
		return freeze({
			_tag: "Diff",
			expected,
			received,
			...options?.cap === void 0 ? {} : { cap: options.cap },
			...treatmentFields(options)
		});
	}
	/**
	* A document of `parts`, in order: each block as itself and each document's blocks in place, with `false`, `null`
	* and `undefined` left out.
	*
	* @remarks
	* The way to build a document from parts rather than a `Block[]` pushed to and converted at the end: a part that
	* is there only sometimes is written inline (`failed && Doc.paragraph(...)`), and a loop's blocks go in as an
	* array. A document is flattened one level, as {@link Document} holds no nesting. The result is a new frozen
	* array; the blocks are kept as they are, and an input array is copied, never frozen or kept.
	*
	* ```ts
	* const report = Doc.concat(
	* 	Doc.heading(2, "Results"),
	* 	results.map((result) => Doc.line(result.name)),
	* 	failed && Doc.callout("warning", [Doc.paragraph("some checks failed")]),
	* )
	* ```
	*
	* @param parts - the blocks and documents, and any left-out parts
	*/
	static concat(...parts) {
		return Object.freeze(parts.flatMap((part) => part === false || part === null || part === void 0 ? [] : part));
	}
	/**
	* Children under an optional title.
	*
	* @remarks
	* The children are separated by blank lines (unless the document is compact); a title sits directly above the first.
	* `Doc.section(undefined, blocks)` is the way to space a document's top-level blocks, which are otherwise joined with
	* no blank line.
	*
	* @param title - the title, or `undefined` for none
	* @param children - the blocks
	*/
	static section(title, children) {
		return freeze({
			_tag: "Section",
			...title === void 0 ? {} : { title: inlines(title) },
			children: frozenArray(children)
		});
	}
	/**
	* One counter of a `Counts` block, with its status definition resolved.
	*
	* @remarks
	* A name the vocabulary does not have is a compile error.
	*
	* The label is one string, or `{ one, other }` to pluralise by count: `one` when the count is exactly 1 and `other`
	* for every other count, 0 included. A count standing alone reads by its own `n` (`1 change`, `2 changes`); a
	* headline shown as a share of the total reads by that total, the noun it counts (`1/1 repo`, `1/3 repos`,
	* `2/3 repos`).
	*
	* @param vocab - the vocabulary the status belongs to
	* @param name - a status name in it
	* @param options - the counter's `key`, its `label` (one string, or `{ one, other }`), its count `n`, and `showZero`
	* to keep it when `n` is zero
	*/
	static counter(vocab, name, options) {
		return counterOf({
			key: options.key,
			label: options.label,
			n: options.n,
			status: {
				name,
				def: vocab.resolve(name)
			},
			...options.showZero === void 0 ? {} : { showZero: options.showZero }
		});
	}
	/**
	* Counters in one of three layouts.
	*
	* @param options - the counters, the layout and the optional label, total rule, qualifier and duration
	*/
	static counts(options) {
		return freeze({
			_tag: "Counts",
			...options.label === void 0 ? {} : { label: inlines(options.label) },
			counters: frozenArray(options.counters.map(counterOf)),
			...options.total === void 0 ? {} : { total: options.total },
			...options.qualifier === void 0 ? {} : { qualifier: inlines(options.qualifier) },
			...options.durationMs === void 0 ? {} : { durationMs: options.durationMs },
			layout: options.layout,
			...options.share === void 0 ? {} : { share: options.share },
			...options.paint === void 0 ? {} : { paint: options.paint },
			...options.suffix === void 0 ? {} : { suffix: inlines(options.suffix) }
		});
	}
	/**
	* Counters as a table: a row per entry, a column per counter key (in the order the keys first appear, headed by
	* the counter's label), and an optional total row summing each column.
	*
	* @remarks
	* A row without a counter for some key leaves that cell empty, and it counts as zero in the total. A counter whose
	* `n` is zero shows `0`, as a `Doc.table` cell would: a counter's `showZero` has no effect in a table, only in a
	* `Counts` block, so there is no need to set it. `totalRow`
	* labels the total row with a plain `Total` when `true`, or with the content given: for a bold one, pass
	* `totalRow: Doc.strong("Total")`. A column is headed by its counter's `label`; a counter's status paints its cells
	* in `ansi` and is ignored in markdown, so a plain numbers table may pass any status. `labelHeader` heads the label column, which
	* is otherwise empty. When some row has a `durationMs`, a last column shows it with `Fmt.duration`, headed
	* `durationHeader` (`duration` by default); a row without one has an empty cell there and counts as zero in the
	* total row's summed duration.
	*
	* @param rows - each row's label, counters and optional duration
	* @param options - `totalRow`, to add the summed row; the label and duration column headers
	*/
	static countsTable(rows, options) {
		const totalRow = options?.totalRow;
		return freeze({
			_tag: "CountsTable",
			rows: frozenArray(rows.map((row) => freeze({
				label: inlines(row.label),
				counters: frozenArray(row.counters.map(counterOf)),
				...row.durationMs === void 0 ? {} : { durationMs: row.durationMs }
			}))),
			...totalRow === void 0 ? {} : { totalRow: typeof totalRow === "boolean" ? totalRow : inlines(totalRow) },
			...options?.labelHeader === void 0 ? {} : { labelHeader: inlines(options.labelHeader) },
			...options?.durationHeader === void 0 ? {} : { durationHeader: inlines(options.durationHeader) }
		});
	}
	/**
	* Lines, one per entry, in every renderer: markdown joins them with hard breaks so they never collapse into one.
	*
	* @remarks
	* `truncate` and `wrap: false` hold for every entry as they do for {@link Doc.line}: each entry is cut to the width,
	* or kept whole on one line, rather than wrapped. Markdown keeps every entry whole either way.
	*
	* @param lines - the entries; each takes a string, an inline or an array of either
	* @param options - `truncate`, to cut each entry to the width; `wrap: false`, to keep each whole
	*/
	static lines(lines, options) {
		return freeze({
			_tag: "Lines",
			lines: frozenArray(lines.map(inlines)),
			...options?.truncate === void 0 ? {} : { truncate: options.truncate },
			...options?.wrap === void 0 ? {} : { wrap: options.wrap }
		});
	}
	/**
	* One line of content; with `truncate`, it is cut to the width with the glyph set's ellipsis instead of wrapping,
	* and with `wrap: false` it is kept whole on one line whatever the width.
	*
	* @remarks
	* By default a line longer than the width wraps. `wrap: false` keeps it atomic in every audience and renderer, still
	* carrying its status glyphs, theme tokens and links, which {@link Doc.verbatim} (a plain string) cannot: the tool for
	* a finding such as `✗ path:line:col  rule  message` that a reader greps or reads line by line, while the prose around
	* it still wraps. A line break inside it is still a space. With both `truncate` and `wrap: false`, `truncate` wins:
	* the line is cut to the width.
	*
	* @param content - the line
	* @param options - `truncate`, to cut it to the width; `wrap: false`, to keep it whole
	*/
	static line(content, options) {
		return freeze({
			_tag: "Line",
			content: inlines(content),
			...options?.truncate === void 0 ? {} : { truncate: options.truncate },
			...options?.wrap === void 0 ? {} : { wrap: options.wrap }
		});
	}
	/**
	* A unified diff as given, such as a test runner's: sanitized, its `+` and `-` lines painted `success` and
	* `failure` in `ansi`, and a `diff` fence in markdown.
	*
	* @remarks
	* With `truncate`, plain and `ansi` cut each line to the width with the glyph set's ellipsis instead of wrapping
	* it; an agent's or a CI's width is unbounded, so nothing is cut for them unless the context gives a finite width.
	* Markdown keeps every line whole. Inside a compact list item a blank line of the diff keeps the item's indent.
	*
	* A trailing line break ends the last line, as in a unified diff file, and adds no blank line after it: `"a\n"` is
	* one line. To end on a blank line, end the text with two line breaks.
	*
	* Sanitized as `Fmt.sanitize` does it, with one difference from prose: a diff reveals. Escape sequences and
	* control characters go, a tab becomes a space and line breaks split the lines, and each bidi embedding,
	* override or isolate (U+202E, U+2066 and the rest), zero-width or other invisible character (U+200B, U+FEFF),
	* TAG character (U+E0000 to U+E007F), stray joiner, line separator, filler or lone surrogate is written as a
	* marker, `<U+202E>`, in every renderer. Two lines that differ by one such character would otherwise be drawn
	* alike, and a person approving the diff would not see why the line changed. `ansi` paints a marker bold in the
	* `warning` colour, apart from the line's own `+` or `-` colour; with colour off, and in plain, markdown and the
	* GitHub log, the ASCII marker stands alone. A marker is never cut in half by `truncate`. A line that says
	* `<U+202E>` in its own text reads like a marker where nothing is painted.
	*
	* Where a diff reveals it also marks the space look-alikes (`<U+00A0>` for a no-break space, `<U+3000>`, the
	* typographic spaces), so a line that swapped a space for one does not read as unchanged; `spaces: "keep"` turns
	* that off, and prose never marks them. A carriage return that is not part of a CR LF line end is marked
	* `<U+000D>` and starts no line: the lines drawn are the lines the text has, split at a line feed or a CR LF, so
	* a count of those, and `cap`, hold whatever a line contains.
	*
	* One carriage return at the very end of the text is the exception: it is read as what is left of a CR LF line
	* end and dropped, neither marked nor drawn as a space. So a caller that takes the final line break off a CR LF
	* patch by removing the line feed alone (`patch.replace(/\n$/, "")`) gets a clean last line. Remove the line feed
	* alone, or nothing: removing `\r?\n` from a patch whose last line ends in a carriage return of its own
	* (`"x\r\r\n"`) leaves that one at the end, where it is dropped unseen. A second carriage return there, and one
	* anywhere else, is still marked.
	*
	* **Slice a patch at line feeds alone.** A caller that shows part of a patch splits it with `split("\n")` and
	* joins the lines it keeps with `"\n"`, which gives back the text it had. Splitting at `/\r?\n/` takes the
	* carriage return of every CR LF line end with it, so a line that ended in a carriage return of its own before
	* its CR LF (`"x\r\r\ny"`) is left ending in one, and joining with `"\n"` then pairs that one with the line
	* feed: it reads as a line end and its `<U+000D>` marker is gone.
	*
	* **Escape sequences are still removed whole, even here**, because a test runner's diff carries colour of its
	* own. A view that exists to show tampering passes `escapes: "reveal"`: a sequence then reads `<U+001B>[31m`,
	* its ESC marked and the rest as text, and nothing of it acts.
	*
	* **Do not clean the text before handing it to a diff.** `Fmt.sanitize`, `UntrustedText` or a pass of your own
	* removes exactly what the diff would have shown, and the reader sees two lines alike.
	*
	* `invisible: "remove"` draws the diff as prose is drawn, nothing hidden shown; `"keep"` writes the characters
	* as given, for a diff of the program's own text. The render context's `invisible`, `escapes` and `spaces` set
	* the same for every node that does not choose. Indentation and every ordinary space are kept under each. A
	* screen's own components and a widget's `aside` pane are not a renderer: a diff drawn there by hand is the
	* caller's to pass through `Fmt.sanitize`.
	*
	* @param unified - the diff
	* @param options - `cap`, the most lines shown; `truncate`, to cut each line to the width; `invisible`, the
	*   treatment of invisible characters, `"reveal"` unless the context says otherwise; `escapes`, `"remove"` by
	*   default; `spaces`, `"reveal"` where the diff reveals
	*
	* @example
	* ```ts
	* import { Doc, Render } from "@effected/cli-kit";
	*
	* // A renderer takes a document or one block; `Render.contextOf` builds a context without the services.
	* Render.plain(Doc.diffText("-old\n+new\n"), Render.contextOf({ audience: "human", width: 80 }));
	* ```
	*/
	static diffText(unified, options) {
		return freeze({
			_tag: "DiffText",
			text: unified,
			...options?.cap === void 0 ? {} : { cap: options.cap },
			...options?.truncate === void 0 ? {} : { truncate: options.truncate },
			...treatmentFields(options)
		});
	}
	/**
	* Lines kept exactly: each indented by `indent` spaces, sanitized, and never wrapped.
	*
	* @remarks
	* Plain, `ansi` and `githubLog` write the lines as they are; markdown fences them, so the indentation survives.
	*
	* It is the tool for a single line that must never wrap nor be cut, whatever the width: {@link Doc.line} wraps at
	* the width, or cuts with `truncate`, and `verbatim` does neither.
	*
	* @param text - the lines
	* @param options - `indent`, the spaces in front of every line, none by default; `invisible`, `escapes` and
	*   `spaces`, the treatment of invisible characters, escape sequences and space look-alikes, the context's by
	*   default
	*/
	static verbatim(text, options) {
		return freeze({
			_tag: "Verbatim",
			text,
			...options?.indent === void 0 ? {} : { indent: options.indent },
			...treatmentFields(options)
		});
	}
	/**
	* A GitHub Actions annotation: `Render.githubLog` writes it as one workflow command (`::error file=…::message`),
	* and every other renderer writes nothing.
	*
	* @remarks
	* It is the kit's own command, so `githubLog` does not neutralize the command itself; its message and properties are
	* escaped, so no text in them can end the command or start another, and a `##[` in its message, title or file gets
	* a braille pattern blank (U+2800) before the `[`, as in plain text. It is a command where a line starts: at the top level, as a
	* top-level section's child, or as a direct child of a group's body. Nested deeper, it is dropped.
	*
	* @param options - the level, and the optional file, position and title
	* @param message - what it says
	*/
	static annotation(options, message) {
		return freeze({
			_tag: "Annotation",
			level: options.level,
			...options.file === void 0 ? {} : { file: options.file },
			...options.line === void 0 ? {} : { line: options.line },
			...options.col === void 0 ? {} : { col: options.col },
			...options.endLine === void 0 ? {} : { endLine: options.endLine },
			...options.endColumn === void 0 ? {} : { endColumn: options.endColumn },
			...options.title === void 0 ? {} : { title: options.title },
			message
		});
	}
	/**
	* The total of a `Counts` block: the caller's rule when it has one, otherwise the sum of `n` over every counter.
	*
	* @remarks
	* The rule sees every counter, including the ones a renderer hides, so hiding never changes the total.
	*
	* @param block - the `Counts` block
	*/
	static total(block) {
		return totalOf(block);
	}
	/**
	* The counters a renderer shows: every one except a zero counter that does not ask for `showZero`.
	*
	* @param block - the `Counts` block
	*/
	static visibleCounters(block) {
		return visibleCountersOf(block);
	}
	/**
	* Render a document for whoever is running the program and write it to a stream.
	*
	* @remarks
	* The context is {@link Render.context} for the stream, so the width, the colour, the links and the audience
	* come from the services the program already has, and the text is written with `Console.log` or
	* `Console.error`: a test captures it by swapping the `Console`. With `format: "auto"` the renderer follows
	* the audience, and the width is unbounded for an agent, a CI, and a human whose stream is not a terminal.
	*
	* An agent is never written an escape of any kind, even with an explicit `format: "ansi"`: its context is
	* colourless and its links are off. A document that renders to nothing prints nothing.
	*
	* The whole document is written as one `Console.log` (or `Console.error`) call, with its line breaks embedded, so a
	* captured `Console` holds one entry per document, not one per line. Top-level blocks are joined with no blank
	* line between them; wrap them in `Doc.section(undefined, [...])` to space them.
	*
	* `CurrentRuntimeEnv` is read if the environment has one and is not required: a `ci` audience prints
	* GitHub's log format only when it says GitHub Actions, and plain text otherwise, including when it is
	* absent. An explicit `format` is honoured whatever the audience.
	*
	* The context is built here, at print time, so it carries the fiber's count of open Actions log groups
	* (`RenderContext.groupDepth`): printed inside an `ActionLogger.group` from `@effected/github-actions`, a
	* document's top-level collapsible renders as plain text rather than as a second `::group::`, which would end
	* the open one at the runner.
	*
	* @param doc - the document, or one block of one
	* @param options - the stream and the format
	*/
	static print = (doc, options) => gen(function* () {
		const stream = options?.stream ?? "stdout";
		const ctx = yield* Render.context(stream, {
			...options?.displayPath === void 0 ? {} : { displayPath: options.displayPath },
			...options?.width === void 0 ? {} : { width: options.width },
			...options?.invisible === void 0 ? {} : { invisible: options.invisible },
			...options?.escapes === void 0 ? {} : { escapes: options.escapes },
			...options?.spaces === void 0 ? {} : { spaces: options.spaces }
		});
		const requested = options?.format ?? "auto";
		const format = requested === "auto" ? yield* autoFormat(ctx.audience) : requested;
		const text = Render[format](doc, ctx);
		if (text === "") return;
		yield* stream === "stderr" ? error(text) : log(text);
	});
};

// ../../node_modules/.pnpm/@effected+cli-kit@0.45.1_@effected+env@0.16.1_effect@4.2.2__@effected+glob@0.28.1_effec_195907d57b7d6e4c9c47623665278fd3/node_modules/@effected/cli-kit/ui/MultiSelect.js
/** Every item with its section's index, numbered across sections in order. */
const flatten = (sections) => sections.flatMap((section, index) => section.items.map((item) => ({
	section: index,
	item
})));
/** Throws when two items share a key within one scope: the sections of one `id`, or all the sections with none. */
const assertUniqueKeys = (sections) => {
	const scopes = /* @__PURE__ */ new Map();
	for (const section of sections) {
		const seen = scopes.get(section.id) ?? /* @__PURE__ */ new Set();
		scopes.set(section.id, seen);
		for (const item of section.items) {
			if (seen.has(item.key)) {
				const scope = section.id === void 0 ? "across sections" : `among the sections of id "${section.id}"`;
				throw new Error(`@effected/cli-kit/ui: MultiSelect item keys must be unique ${scope}; "${item.key}" repeats`);
			}
			seen.add(item.key);
		}
	}
};
const init = (sections, options = {}) => {
	assertUniqueKeys(sections);
	const items = flatten(sections);
	return {
		sections,
		chosen: new Set(items.flatMap((entry, index) => entry.item.selected === true ? [index] : [])),
		viewport: Viewport.init(items.length, options.height ?? 10),
		submitted: false
	};
};
const step = (state, action) => {
	const items = flatten(state.sections);
	const cursor = state.viewport.cursor;
	switch (action) {
		case "cancel": return state;
		case "submit": return {
			...state,
			submitted: true
		};
		case "toggle": {
			if (items.length === 0) return state;
			const chosen = new Set(state.chosen);
			if (chosen.has(cursor)) chosen.delete(cursor);
			else chosen.add(cursor);
			return {
				...state,
				chosen
			};
		}
		case "toggleSection": {
			const section = items[cursor]?.section;
			if (section === void 0) return state;
			const members = items.flatMap((entry, index) => entry.section === section ? [index] : []);
			const fill = members.some((index) => !state.chosen.has(index));
			const chosen = new Set(state.chosen);
			for (const index of members) if (fill) chosen.add(index);
			else chosen.delete(index);
			return {
				...state,
				chosen
			};
		}
		default: return {
			...state,
			viewport: Viewport.step(state.viewport, action)
		};
	}
};
const selected = (state) => flatten(state.sections).flatMap((entry, index) => state.chosen.has(index) ? [entry.item.value] : []);
/** ↑/↓ shown; the page, home and end moves bound but hidden, so the line names space, a, enter and esc at 80 columns. */
const KEYS = KeyTable.make([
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
		help: "page",
		hidden: true
	},
	{
		keys: ["pagedown"],
		action: "pagedown",
		help: "page",
		hidden: true
	},
	{
		keys: ["home"],
		action: "home",
		help: "top",
		hidden: true
	},
	{
		keys: ["end"],
		action: "end",
		help: "bottom",
		hidden: true
	},
	{
		keys: ["space"],
		action: "toggle",
		help: "toggle"
	},
	{
		keys: [{ char: "a" }],
		action: "toggleSection",
		help: "toggle section"
	},
	{
		keys: ["enter"],
		action: "submit",
		help: "continue"
	},
	{
		keys: [{ char: "q" }],
		action: "cancel",
		help: "cancel"
	}
]);
/** How many of `total` footer lines a view draws on a terminal of `rows` usable rows: a quarter of them at most. */
const footerFit = (total, rows) => pinnedFit(total, Math.floor(rows / 4));
/** Lines around the list: the message above, the detail and the help line below. */
const RESERVED = 3;
/** At this many usable columns or more an aside sits beside the list; below it, under the list. */
const ASIDE_BESIDE = 100;
/** The list's share of the width when an aside sits beside it. */
const ASIDE_LIST_SHARE = .45;
/** The blank columns between the list and an aside beside it. */
const ASIDE_GAP = 2;
/** The fewest lines the list and an aside under it can share; with fewer the aside is left out. */
const ASIDE_STACK_MIN = 4;
/**
* Several choices from sectioned lists: a pure reducer, its key table, a view and a ready-made screen.
*
* Item keys must be unique across all sections; `init` throws, and `screen` dies, on a repeat. Sections that carry
* an `id` scope their keys to it instead.
*
* @remarks
* The cursor moves over items only; section titles are headers drawn by the viewport, which keeps a scrolled-off
* header visible, and a section's `group` heading with it. Submitting with nothing selected resolves an empty list,
* which is a result, not a cancel.
*
* A section with no items is only its header, which scrolls with the list: it shows while the list is at its first
* item when it leads, or on its last when it ends it. A line that must stay on screen goes in `footer`.
*
* @example
* ```ts
* import { CliUi, MultiSelect } from "@effected/cli-kit/ui"
* import { Effect } from "effect"
*
* const pickFeatures = Effect.gen(function* () {
* 	const features = yield* CliUi.run(
* 		MultiSelect.screen({
* 			message: "Which features?",
* 			sections: [
* 				{
* 					title: "Tooling",
* 					items: [
* 						{ key: "lint", label: "Linting", value: "lint", selected: true },
* 						{ key: "test", label: "Tests", value: "test" },
* 					],
* 				},
* 			],
* 		}),
* 	)
* 	return features
* })
* ```
*
* @public
*/
var MultiSelect = class MultiSelect {
	constructor() {}
	/**
	* A multi-select over `sections`, each item starting as its own `selected` flag says, on the first item.
	*
	* @param sections - the sections
	* @param options - the list height
	*/
	static init = init;
	/**
	* Apply an action: a viewport move over the items; `"toggle"` flips the highlighted item; `"toggleSection"`
	* selects every item of the highlighted item's section while any is unselected, and clears them all otherwise;
	* `"submit"` marks it submitted; `"cancel"` changes nothing here, because ending the screen is the view's job.
	*
	* @param state - where the multi-select is
	* @param action - the action
	*/
	static step = step;
	/**
	* The selected values, in section order and then item order, however they were toggled.
	*
	* @param state - where the multi-select is
	*/
	static selected = selected;
	/**
	* How many of `total` footer lines {@link MultiSelect.View} draws when `useTerminalSize()` reports `rows` rows, and
	* how many it leaves out. The view cuts its footer with this function, so the two cannot disagree.
	*
	* @remarks
	* The footer gets `max(1, floor(rows / 4))` lines. A footer of that many lines or fewer is drawn whole; a longer
	* one gives its last line to a count of what is missing, so one line fewer is drawn. `rows` is the usable height,
	* one less than the terminal's, which only a component in the tree can read: outside it, take the numbers from
	* `onFooterDrawn` instead.
	*
	* @param total - how many footer lines there are
	* @param rows - the usable terminal rows, `useTerminalSize().rows`
	*/
	static footerFit = footerFit;
	/** The keys: ↑/↓ move (page, home and end too), space toggle, a toggle section, enter continue, q cancel. */
	static keys = KEYS;
	/**
	* Draw the multi-select: the message, the sections (each item the glyph set's `checked` or `unchecked` mark, `◉`
	* and `◯` or `[x]` and `[ ]` under ASCII, then its label cut to the width; the highlighted one in the accent token
	* with the arrow glyph), the highlighted item's detail, the `footer` lines, and the key help. Enter calls
	* `onSubmit` with the selected values; `q` cancels with `"escape"`.
	*
	* @remarks
	* Single-shot, like `Select.View`: the sections are read once at mount.
	*
	* The frame never outgrows the terminal. The list takes the lines left by the message, the detail line, the
	* footer and the help, up to `height`, or all of them under `height: "fill"`. PageUp and PageDown move by the
	* lines the list is drawn in, headers included, whatever `height` asked for. With an `aside`, the view owns the
	* split of that room:
	*
	* - at 100 usable columns or more, the list keeps 45% of the width and the pane the rest, less a two-column gap,
	*   and both are as tall as the list's room, however few rows the list has;
	* - on a narrower terminal the pane is under the list: the list takes up to half the room (never more lines than
	*   it has rows) and the pane the rest;
	* - when that room is under four lines on a narrow terminal, the pane is left out and the list has all of it.
	*
	* The pane is clipped to the size it is given, and its box keeps that size however little the pane draws: the
	* footer and the key help then stay on their rows while the highlight moves between items whose panes differ in
	* height, at the cost of blank rows under a short pane. It is display-only: the view hands it no key, every key
	* stays the list's, and a pane that binds keys of its own would compete with them. The highlighted item's
	* `detail` line is drawn whether or not there is a pane, directly under the list: above a pane that is under the
	* list, and under the row a pane beside the list shares with it. Text the pane draws from data is the pane's to
	* sanitise, with `Fmt.sanitize`: the view cleans its own rows and nothing inside the pane.
	*
	* @param props - the message, the sections, and where the selection goes
	*/
	static View = (props) => {
		const { ink, react } = inkModules();
		const glyphs = useGlyphs();
		const size = useTerminalSize();
		const { columns } = size;
		const cancel = useScreenCancel();
		const [state, setState] = react.useState(() => init(props.sections, typeof props.height === "number" ? { height: props.height } : {}));
		const cap = props.height === "fill" ? Number.POSITIVE_INFINITY : Viewport.init(0, props.height ?? 10).height;
		const drawn = react.useRef(1);
		const { onSubmit, onFooterDrawn } = props;
		react.useEffect(() => {
			if (state.submitted) onSubmit(selected(state));
		}, [state.submitted]);
		useKeys(KEYS, (action) => {
			if (action === "cancel") cancel("escape");
			else setState((current) => step({
				...current,
				viewport: Viewport.resize(current.viewport, drawn.current)
			}, action));
		});
		const items = flatten(props.sections);
		const rows = [];
		let number = 0;
		let group;
		for (const section of props.sections) {
			if (section.group !== void 0 && section.group !== group) rows.push({
				_tag: "Header",
				label: section.group,
				depth: 0
			});
			group = section.group;
			rows.push({
				_tag: "Header",
				label: section.title,
				depth: section.group === void 0 ? 0 : 1
			});
			for (let item = 0; item < section.items.length; item++) rows.push({
				_tag: "Item",
				key: String(number++)
			});
		}
		const highlighted = items[state.viewport.cursor]?.item;
		const footer = footerFit(props.footer?.length ?? 0, size.rows);
		const footerLines = [...(props.footer ?? []).slice(0, footer.shown), ...footer.more > 0 ? [moreLine(footer.more)] : []];
		react.useEffect(() => {
			onFooterDrawn?.(footer);
		}, [footer.shown, footer.more]);
		const reserved = RESERVED + footerLines.length;
		const room = Viewport.window(cap, size.rows, reserved);
		const layout = props.aside === void 0 || highlighted === void 0 ? "list" : columns >= ASIDE_BESIDE ? "beside" : room >= ASIDE_STACK_MIN ? "below" : "list";
		const listLines = layout === "below" ? Math.max(1, Math.min(rows.length, Math.floor(room / 2))) : room;
		drawn.current = listLines;
		const listWidth = layout === "beside" ? Math.floor(columns * ASIDE_LIST_SHARE) : columns;
		const blank = " ".repeat(Fmt.width(glyphs.arrow));
		const ellipsis = { ellipsis: glyphs.ellipsis };
		const renderRow = (row, selected) => {
			if (row._tag === "Header") return react.createElement(Styled, { token: "emphasis" }, Fmt.truncate(`${"  ".repeat(row.depth ?? 0)}${lineText(row.label)}`, listWidth, ellipsis));
			const index = Number(row.key);
			const entry = items[index];
			const text = Fmt.truncate(`${selected ? glyphs.arrow : blank} ${state.chosen.has(index) ? glyphs.checked : glyphs.unchecked} ${lineText(entry?.item.label ?? "")}`, listWidth, ellipsis);
			return selected ? react.createElement(Styled, { token: "accent" }, text) : react.createElement(ink.Text, null, text);
		};
		const list = react.createElement(Viewport.View, {
			rows,
			state: {
				...state.viewport,
				height: listLines
			},
			renderRow,
			reserved: layout === "below" ? size.rows - listLines : reserved
		});
		const paneSize = layout === "beside" ? {
			columns: Math.max(1, columns - listWidth - ASIDE_GAP - 1),
			rows: room
		} : {
			columns,
			rows: room - listLines
		};
		const pane = () => react.createElement(ink.Box, {
			flexDirection: "column",
			flexGrow: 1,
			height: paneSize.rows,
			overflow: "hidden",
			...layout === "below" ? { marginRight: 1 } : {}
		}, highlighted === void 0 ? null : props.aside?.(highlighted, paneSize));
		const detail = highlighted?.detail;
		return react.createElement(ink.Box, { flexDirection: "column" }, react.createElement(Styled, { token: "emphasis" }, Fmt.truncate(lineText(props.message), columns, ellipsis)), layout === "beside" ? react.createElement(ink.Box, {
			flexDirection: "row",
			height: room,
			overflow: "hidden",
			marginRight: 1
		}, react.createElement(ink.Box, {
			flexDirection: "column",
			flexShrink: 0,
			width: `${ASIDE_LIST_SHARE * 100}%`,
			marginRight: ASIDE_GAP,
			overflow: "hidden"
		}, list), pane()) : list, detail === void 0 ? null : react.createElement(Styled, { token: "muted" }, Fmt.truncate(lineText(detail), columns, ellipsis)), layout === "below" ? pane() : null, ...footerLines.map((line, index) => react.createElement(Styled, {
			token: "muted",
			key: `footer:${index}`
		}, Fmt.truncate(lineText(line), columns, ellipsis))), react.createElement(KeyHelp, { tables: [KEYS] }));
	};
	/**
	* A ready-made screen for `CliUi.run`: the multi-select, resolving with the selected values (`[]` when none are).
	*
	* @param options - the message, the sections, the list height, the footer lines, what hears how many of them were
	*   drawn, and the aside pane
	*/
	static screen = (options) => (control) => {
		assertUniqueKeys(options.sections);
		return inkModules().react.createElement(MultiSelect.View, {
			...options,
			onSubmit: control.resolve
		});
	};
};

// src/render/patch.ts
/**
* The patch from its first hunk on: the `diff --git`, `index`, `---` and `+++`
* lines name the one file the line above already names, and `---`/`+++` would be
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
/** The hunks as a revealing diff block of at most `cap` lines, the line that says what was cut not counted. */
const hunksDoc = (hunks, cap) => Doc.diffText(hunks.join("\n"), {
	escapes: "reveal",
	...cap === void 0 ? {} : { cap }
});
/** What a patch is measured from: the verified version, or the last commit before the verification when that is in none. */
const sinceText = (change) => change.approximate === true ? `changed since ${oneLine$1(change.baseline)} (the last commit before the verification; the verified version was not found in git):` : `changed since ${oneLine$1(change.baseline)}:`;
/** Prints a patch, at most `cap` lines of it and a line that says what was cut, nothing hidden left unmarked. */
const printPatch = (patch, cap) => {
	const hunks = hunksOf(patch);
	return hunks.length === 0 ? log("(no textual difference)") : Doc.print(hunksDoc(hunks, cap !== void 0 && hunks.length > cap ? cap : void 0));
};

export { Audience, BadArgument, CliLinks, CliTheme, CommandNeutralizer, Confirm, CurrentDisplayPath, CurrentRuntimeEnv, Date, Doc, FileSystem, FileTypeId, Glyphs, Int, MultiSelect, Number$1 as Number, Password, Path, PlatformError, QuitError, Render, Select, Stdio, String$1 as String, Terminal, TerminalEnv, Theme, Toggle, Walker, WatchBackend, ambientLinksLayer, annotate, autoFormat, badArgument, blackBright, bold, childOf, confineRealMachine, cyanBright, defect, detectColors, displayPathLayer, done, drain, entryAt, fromChannel, green, hunksDoc, hunksOf, identity, isCurrentDriveRooted, isPinnedAbsolute, isPlatformError, isQuitError, isSink, isWin32Reserved, magenta, make$2 as make, make$3 as make$1, make$4 as make$2, make$5 as make$3, paintStyle, printPatch, readLink, realPath, red, relative, resolve, run, runUpward, segmentsOf, sinceText, splitRoot, succeed, systemError, trimTrailing, underGithubActions, white };