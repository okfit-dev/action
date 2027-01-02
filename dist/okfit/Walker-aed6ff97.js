import { __exportAll } from "./rolldown-runtime-f96cd85b.js";
import { Error as Error$1, NodeInspectSymbol, Service, String as String$1, TaggedError, _await, all, as, catchDone, catchIf, catchReason, catchTag, catch_, die, done$1, doneUnsafe, dual, ensuring, fail, failCause, flatMap, fnUntraced, forEach as forEach$1, forever, forkChild, format$1 as format, fromUndefinedOr, gen, getOrUndefined$2 as getOrUndefined, hasProperty, identity, isEffect, isNotUndefined, isSome, makeUnsafe$1 as makeUnsafe, map, map$3 as map$1, mapInput, match$3 as match$1, none as none$1, of, onError, orElseSucceed, pipe, pipeArguments, raceFirst, some, sort, succeed, suspend, sync, try_, zipWith } from "./Effect-6ccf44c2.js";
import { fromInputUnsafe, fromPull, fromTransform as fromTransform$1, join as join$1, toTransform, unwrap as unwrap$2, unwrap$1 } from "./Config-744ecd36.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/pathFilter.js
/** @internal */
const TypeId$6 = "~effect/PathFilter";
/** @internal */
const isFilter = (u) => hasProperty(u, TypeId$6);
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
const make$5 = (rules, defaultExcluded) => {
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
		evaluator = make$5(filter.rules, filter.default === "exclude");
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
const step = (compiled, states, name) => {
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
		step: (states, name) => union(step(compiled, states, name)),
		stepExplicit: (states, name) => step(compiled, states, name).explicit,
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
const byName = /*#__PURE__*/ mapInput(String$1, (entry) => entry.name);
/** @internal */
const make$4 = (fs, filters) => (input, options) => {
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
	const paths = map(walk(fs, filter, root), map$1((path) => join(root, path)));
	if (!includesRoot) return paths;
	return zipWith(fs.stat(root).pipe(as(true), catchIf(isMissing, () => succeed(false))), paths, (exists, paths) => exists ? [root, ...paths] : paths);
};
const compileAbsolute = (input) => {
	if (typeof input !== "string" || !isAbsolute(input) || isUnc(input)) return;
	if (!namesSegments(input, true)) throw new Error(`FileSystem.glob patterns must not contain ".." segments or escaped "/": ${input}`);
	const root = input.startsWith("/") ? "/" : input.slice(0, 3);
	const compiled = compile([input], false);
	const states = union(step(compiled, compiled.initial, root === "/" ? "" : root));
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
		return fs.stat(path).pipe(map((info) => info.type), catchReason("PlatformError", "NotFound", () => fs.readLink(path).pipe(as("SymbolicLink"), catchIf(isNotLink, () => succeed(void 0)))), catchIf(isMissing, () => succeed(void 0)), flatMap((type) => type === "Directory" ? fs.readLink(path).pipe(as("SymbolicLink"), catchIf(isNotLink, () => succeed(type))) : succeed(type)), map((type) => type === void 0 ? void 0 : {
			name,
			type
		}));
	};
	const entries = (relative, candidates, named) => named && candidates !== void 0 ? map(forEach$1(new Set(candidates), (name) => probe(relative, name), { concurrency: 16 }), (found) => ({
		entries: sort(found.filter(isNotUndefined), byName),
		named: true
	})) : map(catchIf(fs.readDirectoryEntries(toFsPath(relative)), named ? isMissing : isIgnorable, () => succeed([])), (listing) => ({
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
		return fs.stat(path).pipe(map((info) => info.type === "Directory"), catchIf(isIgnorable, () => succeed(false)), flatMap((isDirectory) => {
			if (!isDirectory) return succeed(child(step(false, false), false, false));
			if (type === "SymbolicLink") return succeed(child(step(false, true), true, true));
			return fs.readLink(path).pipe(as(child(step(false, true), true, true)), catchIf(isNotLink, () => succeed(child(step(true, false), true, false))));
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
				pending.push(map(child, (child) => {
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
			} else subtrees.push(succeed(yield* walk));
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
	make: () => make$3,
	match: () => match,
	restrict: () => restrict,
	select: () => select
});
const TypeId$5 = TypeId$6;
const PathFilterProto = {
	[TypeId$5]: TypeId$5,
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
		return `PathFilter(${format(this.toJSON())})`;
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
const make$3 = (rules) => makeFilter(Array.from(rules), "include", []);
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
const empty = /*#__PURE__*/ make$3([]);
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
const TypeId$4 = "~effect/PlatformError";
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
	[TypeId$4] = TypeId$4;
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
const isPlatformError = (u) => hasProperty(u, TypeId$4);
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
const TypeId$3 = "~effect/Sink";
const endVoid = /*#__PURE__*/ succeed([void 0]);
const sinkVariance = {
	_A: identity,
	_In: identity,
	_L: identity,
	_E: identity,
	_R: identity
};
const SinkProto = {
	[TypeId$3]: sinkVariance,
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
const isSink = (u) => hasProperty(u, TypeId$3);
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
const fromChannel = (channel) => fromTransform((upstream, scope) => toTransform(channel)(upstream, scope).pipe(flatMap(forever({ disableYield: true })), catchDone(succeed)));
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
const toChannel = (self) => fromTransform$1((upstream, scope) => succeed(flatMap(self.transform(upstream, scope), done$1)));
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
const forEachArray = (f) => fromTransform((upstream) => upstream.pipe(flatMap(f), forever({ disableYield: true }), catchDone(() => endVoid)));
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
const unwrap = (effect) => fromChannel(unwrap$1(map(effect, toChannel)));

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
const TypeId$2 = "~effect/FileSystem";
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
const make$2 = (impl) => FileSystem.of({
	...impl,
	[TypeId$2]: TypeId$2,
	glob: make$4(impl, PathFilter_exports),
	exists: (path) => pipe(impl.access(path), as(true), catchTag("PlatformError", (e) => e.reason._tag === "NotFound" ? succeed(false) : fail(e))),
	readFileString: (path, encoding) => flatMap(impl.readFile(path), (_) => try_({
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
		return fromPull(succeed(flatMap(suspend(() => {
			if (bytesToRead !== void 0 && bytesToRead <= totalBytesRead) return done$1();
			return bytesToRead !== void 0 && bytesToRead - totalBytesRead < chunkSize ? file.readAlloc(Number(bytesToRead - totalBytesRead)) : readChunk;
		}), match$1({
			onNone: () => done$1(),
			onSome: (buf) => {
				totalBytesRead += BigInt(buf.length);
				return succeed(of(buf));
			}
		}))));
	}, unwrap$2),
	sink: (path, options) => pipe(impl.open(path, {
		...options,
		flag: options?.flag ?? "w"
	}), map((file) => forEach((_) => file.writeAll(_))), unwrap),
	writeFileString: (path, data, options) => flatMap(try_({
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
const TypeId$1 = "~effect/Path";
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
const make$1 = (impl) => Path.of({
	...impl,
	[TypeId$1]: TypeId$1,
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
const TypeId = "~effect/Stdio";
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
const Stdio = /*#__PURE__*/ Service(TypeId);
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
const make = (options) => ({
	[TypeId]: TypeId,
	stdinIsTerminal: succeed(false),
	stdoutIsTerminal: succeed(false),
	stderrIsTerminal: succeed(false),
	...options
});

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
function* exists(path) {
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
		for (const marker of markers) if ((yield* exists(path.join(dir, marker))) && (yield* accepted(dir, marker))) return done(dirs.slice(0, index + 1));
	}
	return chain;
}
/** `findUpward`: the first existing candidate, directory-major, or `undefined`. */
function* findUpwardMachine(dirs, candidatesFor) {
	const candidates = [];
	for (const dir of dirs) candidates.push(...candidatesFor(dir));
	for (const candidate of candidates) if (yield* exists(candidate)) return done(candidate);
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
		for (const candidate of candidates) if (yield* exists(candidate)) found.push(candidate);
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
const DRIVE = /^[A-Za-z]:/;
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
	if (win32 && DRIVE.test(candidate) && !path.isAbsolute(candidate)) return refuse("absolute");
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
		if (request._tag === "Accept") return accept === void 0 ? succeed(true) : accept(request.dir, request.marker);
		if (request._tag === "Exists") return fs.exists(request.path).pipe(orElseSucceed(() => false));
		if (request._tag === "Present") return fs.lstat(request.path).pipe(map(() => ({ _tag: "Present" })), catch_((error) => succeed(error.reason._tag === "NotFound" ? { _tag: "NotFound" } : {
			_tag: "Failed",
			cause: error
		})));
		if (request._tag === "Entry") return fs.lstat(request.path).pipe(map((info) => ({
			_tag: "Entry",
			kind: info.type === "Directory" || info.type === "SymbolicLink" ? info.type : "Other",
			id: entryId(info.dev, getOrUndefined(info.ino))
		})), catch_((error) => succeed(error.reason._tag === "NotFound" || isThroughFile(error.reason.cause) ? {
			_tag: "NotFound",
			cause: error
		} : {
			_tag: "Failed",
			cause: error
		})));
		if (request._tag === "ReadLink") return fs.readLink(request.path).pipe(map((value) => ({
			_tag: "Ok",
			value
		})), catch_((cause) => succeed({
			_tag: "Failed",
			cause
		})));
		return fs.realPath(request.path).pipe(map((value) => ({
			_tag: "Ok",
			value
		})), catch_((error) => succeed(error.reason._tag === "NotFound" ? {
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
			for (const candidate of candidates) if (yield* catch_(predicate(candidate), () => succeed(false))) return some(candidate);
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
		return map(runUpward(findUpwardMachine(dirs, candidatesFor)), fromUndefinedOr);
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
		return map(runUpward(findUpwardAllMachine(dirs, candidatesFor)), fromUndefinedOr);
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

export { BadArgument, FileSystem, FileTypeId, Path, PlatformError, Stdio, Walker, WatchBackend, badArgument, childOf, confineRealMachine, defect, done, drain, entryAt, fromChannel, isCurrentDriveRooted, isPinnedAbsolute, isPlatformError, isSink, isWin32Reserved, make, make$1, make$2, readLink, realPath, runUpward, segmentsOf, splitRoot, systemError, trimTrailing };