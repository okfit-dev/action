import { __exportAll } from "./rolldown-runtime-f96cd85b.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Function.js
/**
* Creates a function that can be called in data-first style or data-last
* (`pipe`-friendly) style.
*
* **When to use**
*
* Use to expose one implementation through both direct and `pipe`-friendly
* call styles.
*
* **Details**
*
* Pass either the arity of the uncurried function or a predicate that decides
* whether the current call is data-first. Arity is the common case. Use a
* predicate when optional arguments make arity ambiguous.
*
* **Example** (Selecting data-first or data-last style by arity)
*
* ```ts import.meta.vitest
* import { Function, pipe } from "effect"
*
* const sum = Function.dual<
*   (that: number) => (self: number) => number,
*   (self: number, that: number) => number
* >(2, (self, that) => self + that)
*
* sum(2, 3) // => 5
* pipe(2, sum(3)) // => 5
* ```
*
* **Example** (Defining overloads with call signatures)
*
* ```ts import.meta.vitest
* import { Function, pipe } from "effect"
*
* const sum: {
*   (that: number): (self: number) => number
*   (self: number, that: number): number
* } = Function.dual(2, (self: number, that: number): number => self + that)
*
* sum(2, 3) // => 5
* pipe(2, sum(3)) // => 5
* ```
*
* **Example** (Selecting data-first or data-last style with a predicate)
*
* ```ts import.meta.vitest
* import { Function, pipe } from "effect"
*
* const sum = Function.dual<
*   (that: number) => (self: number) => number,
*   (self: number, that: number) => number
* >(
*   (args) => args.length === 2,
*   (self, that) => self + that
* )
*
* sum(2, 3) // => 5
* pipe(2, sum(3)) // => 5
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const dual = function(arity, body) {
	switch (arity) {
		case 0:
		case 1: throw new RangeError(`Invalid arity ${arity}`);
		case 2: return function(a, b) {
			if (arguments.length >= 2) return body(a, b);
			return function(self) {
				return body(self, a);
			};
		};
		case 3: return function(a, b, c) {
			if (arguments.length >= 3) return body(a, b, c);
			return function(self) {
				return body(self, a, b);
			};
		};
	}
	return function() {
		if (typeof arity === "function" ? arity(arguments) : arguments.length >= arity) return body.apply(this, arguments);
		const args = Array.prototype.slice.call(arguments);
		return (self) => body(self, ...args);
	};
};
/**
* Returns its input argument unchanged.
*
* **When to use**
*
* Use to return a value unchanged where a function is required.
*
* **Example** (Returning the same value)
*
* ```ts import.meta.vitest
* import { identity } from "effect"
*
* identity(5) // => 5
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const identity = (a) => a;
/**
* Creates a zero-argument function that always returns the provided value.
*
* **When to use**
*
* Use when you need a thunk or callback that returns the same value on every
* invocation.
*
* **Example** (Creating a constant thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* const constNull = Function.constant(null)
*
* constNull() // => null
* constNull() // => null
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const constant = (value) => () => value;
/**
* Returns `true` when called.
*
* **When to use**
*
* Use when you need a thunk that returns `true` on every invocation.
*
* **Example** (Returning true from a thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* Function.constTrue() // => true
* ```
*
* @stability stable
* @category constants
* @since 2.0.0
*/
const constTrue = /*#__PURE__*/ constant(true);
/**
* Returns `false` when called.
*
* **When to use**
*
* Use when you need a thunk that returns `false` on every invocation.
*
* **Example** (Returning false from a thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* Function.constFalse() // => false
* ```
*
* @stability stable
* @category constants
* @since 2.0.0
*/
const constFalse = /*#__PURE__*/ constant(false);
/**
* Returns `null` when called.
*
* **When to use**
*
* Use when you need a thunk that returns `null` on every invocation.
*
* **Example** (Returning null from a thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* Function.constNull() // => null
* ```
*
* @stability stable
* @category constants
* @since 2.0.0
*/
const constNull = /*#__PURE__*/ constant(null);
/**
* Returns `undefined` when called.
*
* **When to use**
*
* Use when you need a thunk that returns `undefined` on every invocation.
*
* **Example** (Returning undefined from a thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* Function.constUndefined() // => undefined
* ```
*
* @stability stable
* @category constants
* @since 2.0.0
*/
const constUndefined = /*#__PURE__*/ constant(void 0);
/**
* Returns no meaningful value when called.
*
* **When to use**
*
* Use when you need a thunk that is called only for its effect and has no
* meaningful return value.
*
* **Example** (Returning void from a thunk)
*
* ```ts import.meta.vitest
* import { Function } from "effect"
*
* Function.constVoid() // => undefined
* ```
*
* @stability stable
* @category constants
* @since 2.0.0
*/
const constVoid = constUndefined;
function pipe(a, ...args) {
	let ret = a;
	for (let i = 0; i < args.length; i++) ret = args[i](ret);
	return ret;
}
function flow(ab, bc, cd, de, ef, fg, gh, hi, ij) {
	switch (arguments.length) {
		case 1: return ab;
		case 2: return function() {
			return bc(ab.apply(this, arguments));
		};
		case 3: return function() {
			return cd(bc(ab.apply(this, arguments)));
		};
		case 4: return function() {
			return de(cd(bc(ab.apply(this, arguments))));
		};
		case 5: return function() {
			return ef(de(cd(bc(ab.apply(this, arguments)))));
		};
		case 6: return function() {
			return fg(ef(de(cd(bc(ab.apply(this, arguments))))));
		};
		case 7: return function() {
			return gh(fg(ef(de(cd(bc(ab.apply(this, arguments)))))));
		};
		case 8: return function() {
			return hi(gh(fg(ef(de(cd(bc(ab.apply(this, arguments))))))));
		};
		case 9: return function() {
			return ij(hi(gh(fg(ef(de(cd(bc(ab.apply(this, arguments)))))))));
		};
	}
}
/**
* Creates a memoized function whose input is an object, caching results by
* object identity.
*
* **When to use**
*
* Use to reuse the result of a synchronous computation whose output is stable
* for a given object reference.
*
* **Details**
*
* Each memoized wrapper owns a private `WeakMap` keyed by object identity.
*
* **Gotchas**
*
* `undefined` is reserved to represent a cache miss and is therefore not
* supported as a return value.
*
* Structurally equal objects do not share cache entries. If the same object is
* mutated after its first call, later calls still return the cached result for
* that reference.
*
* @stability stable
* @category caching
* @since 4.0.0
*/
function memoize(f) {
	const cache = /* @__PURE__ */ new WeakMap();
	return (a) => {
		const cached = cache.get(a);
		if (cached !== void 0) return cached;
		const result = f(a);
		cache.set(a, result);
		return result;
	};
}
/**
* Creates a memoized idempotent object transformation that caches both inputs
* and their outputs by object identity.
*
* **When to use**
*
* Use when an object transformation is idempotent and its output can be safely
* reused as a fixed point.
*
* **Details**
*
* After computing an input, the returned function caches both the input and
* the output. Calling it with either reference returns the output without
* invoking the supplied function again.
*
* **Gotchas**
*
* The returned function treats each computed output as a fixed point. If
* applying the supplied function to an output would produce an observably
* different value, this memoization changes that behavior.
*
* @see {@link memoize} for memoizing functions without an idempotence requirement
* @stability stable
* @category caching
* @since 4.0.0
*/
function memoizeIdempotent(f) {
	const cache = /* @__PURE__ */ new WeakMap();
	return (a) => {
		const cached = cache.get(a);
		if (cached !== void 0) return cached;
		const result = f(a);
		cache.set(a, result);
		if (result !== a) cache.set(result, result);
		return result;
	};
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/equal.js
const errorSiteKeys = [
	"line",
	"column",
	"sourceURL",
	"originalLine",
	"originalColumn"
];
const ownKeys = (obj) => {
	const names = Object.getOwnPropertyNames(obj);
	const syms = Object.getOwnPropertySymbols(obj);
	return syms.length > 0 ? [...names, ...syms] : names;
};
/** @internal */
const getAllObjectKeys = (obj) => {
	const own = ownKeys(obj);
	const proto = Object.getPrototypeOf(obj);
	if (proto === Object.prototype || proto === null) return own;
	const keys = new Set(own);
	if (obj instanceof Error) {
		keys.delete("stack");
		for (const key of errorSiteKeys) if (!Object.prototype.propertyIsEnumerable.call(obj, key)) keys.delete(key);
	}
	let current = proto;
	while (current !== null && current !== Object.prototype && !(typeof current === "function" && Object.getOwnPropertyDescriptor(current, "caller")?.get)) {
		for (const key of ownKeys(current)) keys.add(key);
		current = Object.getPrototypeOf(current);
	}
	if (typeof obj.constructor === "function" && proto === obj.constructor.prototype) keys.delete("constructor");
	return keys;
};
/** @internal */
const byReferenceInstances = /*#__PURE__*/ new WeakSet();
const iteratorPrototype = /*#__PURE__*/ Object.getPrototypeOf(/*#__PURE__*/ Object.getPrototypeOf(/*#__PURE__*/ [][Symbol.iterator]()));
const asyncIteratorPrototype = /*#__PURE__*/ Object.getPrototypeOf(/*#__PURE__*/ Object.getPrototypeOf(async function* () {}.prototype));
/**
* Returns the key an object compares and hashes by when a property walk can't
* see its state, or `undefined` to walk its properties:
*
* - the object itself for DOM nodes and ranges (walking them traverses the
*   document and can throw), `Headers`, `FormData`, and iterators that
*   inherit from `Iterator.prototype` or `AsyncIterator.prototype` (single-use
*   cursors whose position usually lives in internal slots or closures);
* - the serialized string for `URLSearchParams`.
*
* Only own prototype descriptors are read, so no getter runs and no web global
* is needed. `Node.prototype` owns `DOCUMENT_NODE` and `nodeType` in every
* realm. Browsers tag `AbstractRange.prototype`; happy-dom's
* `Range.prototype` instead owns `compareBoundaryPoints` and `startOffset`.
*
* @internal
*/
const opaqueKey = (u) => {
	for (let p = Object.getPrototypeOf(u); p !== null; p = Object.getPrototypeOf(p)) {
		const tag = Object.getOwnPropertyDescriptor(p, Symbol.toStringTag)?.value;
		const serialize = tag === "URLSearchParams" && Object.getOwnPropertyDescriptor(p, "toString")?.value;
		if (typeof serialize === "function") return "" + serialize.call(u);
		if (p === iteratorPrototype || p === asyncIteratorPrototype || tag === "AbstractRange" || tag === "Headers" || tag === "FormData" || Object.hasOwn(p, "DOCUMENT_NODE") && Object.hasOwn(p, "nodeType") || Object.hasOwn(p, "compareBoundaryPoints") && Object.hasOwn(p, "startOffset")) return u;
	}
};
/** @internal */
const objectKind = (u) => Array.isArray(u) ? 5 : ArrayBuffer.isView(u) ? u instanceof DataView ? 7 : 6 : Object.getPrototypeOf(u) === Object.prototype ? 0 : u instanceof Date ? 1 : u instanceof RegExp ? 2 : u instanceof Map ? 3 : u instanceof Set ? 4 : u instanceof ArrayBuffer ? 8 : typeof SharedArrayBuffer !== "undefined" && u instanceof SharedArrayBuffer ? 9 : 0;
/**
* Returns `undefined` for detached buffers, which can no longer be read.
*
* @internal
*/
const toBytes = (u, kind) => {
	try {
		return kind === 7 ? new Uint8Array(u.buffer, u.byteOffset, u.byteLength) : new Uint8Array(u);
	} catch {
		return;
	}
};
/**
* Back-edge count used to avoid caching entry-point-dependent hashes and
* comparisons.
*
* @internal
*/
let backEdges = 0;
/** @internal */
const addBackEdge = () => {
	backEdges++;
};
/** @internal */
const hashCache = /*#__PURE__*/ new WeakMap();
/** @internal */
const mix = (h) => {
	h ^= h >>> 16;
	h = Math.imul(h, 0x85ebca6b);
	h ^= h >>> 13;
	h = Math.imul(h, 0xc2b2ae35);
	return h ^ h >>> 16;
};
/**
* Data-first `Hash.combine` used by `Hash.ts` and runtime data types so
* hashing does not pull in `Function.dual`.
*
* @internal
*/
const combine$3 = (self, b) => mix(Math.imul(self, 0x9e3779b1) + Math.imul(b, 0x85ebca6b));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/predicate.js
/**
* Data-first `Predicate.hasProperty`.
*
* The guards of the runtime data types call this directly, so bundles that only
* run an effect do not carry `Function.dual` for the curried form.
*
* @internal
*/
const hasProperty$1 = (self, property) => (typeof self === "object" && self !== null || typeof self === "function") && property in self;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Hash.js
/**
* Computes Effect hash values and defines the interface for objects that want
* to provide their own hash implementation. Hashes are small numeric
* fingerprints used by Effect data structures to bucket values quickly; they
* are not cryptographic digests and they are not proof that two values are
* equal. The module also includes helpers for primitive, structure, array, and
* reference-based hashes, plus functions for combining and optimizing numeric
* hash values.
*
* @stability stable
* @since 2.0.0
*/
/**
* Defines the unique identifier used to identify objects that implement the Hash interface.
*
* **When to use**
*
* Use as the computed property key for the method that supplies a custom hash
* value on a `Hash` implementor.
*
* @see {@link Hash} for the interface implemented with this symbol
* @see {@link isHash} for checking whether a value implements `Hash`
* @see {@link hash} for computing hash values
*
* @stability stable
* @category symbols
* @since 2.0.0
*/
const symbol$1 = "~effect/Hash";
/**
* Computes a hash value for any given value.
*
* **When to use**
*
* Use to compute an Effect hash for primitives, collections, and hashable
* objects.
*
* **Details**
*
* This function can hash primitives (numbers, strings, booleans, etc.) as well as
* objects, arrays, and other complex data structures. It automatically handles
* different types and provides a consistent hash value for equivalent inputs.
* Functions, DOM nodes, DOM ranges, `Headers`, `FormData`, and iterators
* (generators, built-in iterators, and anything else inheriting from
* `Iterator.prototype` or `AsyncIterator.prototype`) without a `Hash`
* implementation hash by reference; `URLSearchParams` hash by their string
* serialization.
*
* **Gotchas**
*
* Objects being hashed must be treated as immutable after their first hash
* computation. Hash results are cached, so mutating an object after hashing will
* lead to stale cached values and broken hash-based operations. For mutable
* objects, implement a custom `Hash` interface that hashes the object reference
* rather than its content.
*
* Values from another realm (an iframe or a `node:vm` context) are not
* supported: built-in types are recognised through this realm's constructors
* and prototypes.
*
* **Example** (Hashing different values)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* Hash.hash(42) === Hash.hash(42) // => true
* Hash.hash("hello") === Hash.hash("hello") // => true
* Hash.hash([1, 2, 3]) === Hash.hash([1, 2, 3]) // => true
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const hash = (self) => {
	switch (typeof self) {
		case "number": return number(self);
		case "bigint": return string(self.toString(10));
		case "string": return string(self);
		case "function":
		case "object": {
			if (self === null) break;
			const kind = objectKind(self);
			if (kind === 1) {
				if (Number.isNaN(self.getTime())) return string("Invalid Date");
				return string(self.toISOString());
			} else if (kind === 2) return string(self.toString());
			else {
				if (byReferenceInstances.has(self)) return random$1(self);
				const cached = hashCache.get(self);
				if (cached !== void 0) return cached;
				if (visitedObjects.has(self)) {
					addBackEdge();
					return string("[Circular]");
				}
				visitedObjects.add(self);
				const seen = backEdges;
				let h;
				try {
					if (isHash(self)) h = self[symbol$1]();
					else if (typeof self === "function") h = random$1(self);
					else if (kind >= 7) {
						const bytes = toBytes(self, kind);
						h = bytes === void 0 ? random$1(self) : hashIndexed(bytes);
					} else if (kind >= 5) h = hashIndexed(self);
					else if (kind === 3) h = hashUnordered(mapSeed, self, hashMapEntry);
					else if (kind === 4) h = hashUnordered(setSeed, self, hashSetElement);
					else {
						const key = opaqueKey(self);
						h = typeof key === "string" ? string(key) : key ? random$1(self) : structure(self);
					}
				} finally {
					visitedObjects.delete(self);
				}
				if (seen === backEdges) hashCache.set(self, h);
				return h;
			}
		}
	}
	return optimize(mix(string(String(self))));
};
/**
* Generates a random hash value for an object and caches it.
*
* **When to use**
*
* Use to hash an object by reference identity instead of structural content.
*
* **Details**
*
* This function creates a random hash value for objects that don't have their own
* hash implementation. The hash value is cached using a WeakMap, so the same object
* will always return the same hash value during its lifetime.
*
* **Example** (Hashing objects by reference)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* const obj1 = { a: 1 }
* const obj2 = { a: 1 }
*
* Hash.random(obj1) === Hash.random(obj1) // => true
*
* typeof Hash.random(obj2) // => "number"
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const random$1 = (self) => {
	let h = randomHashCache.get(self);
	if (h === void 0) randomHashCache.set(self, h = optimize(Math.random() * 4294967296 | 0));
	return h;
};
/**
* Combines two hash values into a single hash value.
*
* **When to use**
*
* Use to build a hash for a composite value by folding together hash values for
* its parts.
*
* **Details**
*
* Supports direct and pipeable usage. Argument order affects the result.
*
* **Example** (Combining hash values)
*
* ```ts import.meta.vitest
* import { Hash, pipe } from "effect"
*
* const hash1 = Hash.hash("hello")
* const hash2 = Hash.hash("world")
*
* const combined = Hash.combine(hash2)(hash1)
* combined === pipe(hash1, Hash.combine(hash2)) // => true
* ```
*
* @see {@link hash} for computing hash values from arbitrary inputs
* @see {@link structureKeys} for hashing selected object fields without manual combination
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const combine$2 = /*#__PURE__*/ dual(2, combine$3);
/**
* Applies bit manipulation techniques to optimize a hash value.
*
* **When to use**
*
* Use to improve the bit distribution of a raw numeric hash value.
*
* **Details**
*
* This function takes a hash value and applies bitwise operations to improve
* the distribution of hash values, reducing the likelihood of collisions.
*
* **Example** (Optimizing a hash value)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* Hash.optimize(1234567890) // => 160826066
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const optimize = (n) => n & 0xbfffffff | n >>> 1 & 0x40000000;
/**
* Checks whether a value implements the Hash interface.
*
* **When to use**
*
* Use to detect whether an unknown value provides a custom hash implementation.
*
* **Details**
*
* This function determines whether a given value has a function under the Hash
* symbol, indicating that it can provide its own hash value implementation.
* Data that merely carries the key, such as parsed JSON, is hashed as data.
*
* **Example** (Checking for Hash support)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* class MyHashable implements Hash.Hash {
*   [Hash.symbol]() {
*     return 42
*   }
* }
*
* Hash.isHash(new MyHashable()) // => true
* Hash.isHash({}) // => false
* Hash.isHash("string") // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isHash = (u) => hasProperty$1(u, "~effect/Hash") && typeof u["~effect/Hash"] === "function";
const float64 = /*#__PURE__*/ new DataView(/*#__PURE__*/ new ArrayBuffer(8));
/**
* Computes a hash value for a number.
*
* **When to use**
*
* Use to hash a JavaScript number with Effect's numeric hash semantics.
*
* **Details**
*
* Int32 values hash to themselves. Other numbers hash from their IEEE-754 bits,
* with a canonical representation for `NaN`.
*
* **Example** (Hashing numbers)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* Number.isInteger(Hash.number(42)) // => true
* Number.isInteger(Hash.number(3.14)) // => true
* Hash.number(NaN) === Hash.number(NaN) // => true
* Hash.number(Infinity) === Hash.number(Infinity) // => true
* Hash.number(100) === Hash.number(100) // => true
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const number = (n) => {
	const h = n | 0;
	if (h === n) return optimize(h);
	float64.setFloat64(0, n !== n ? NaN : n);
	return optimize(combine$3(float64.getInt32(0), float64.getInt32(4)));
};
/**
* Computes a hash value for a string using the djb2 algorithm.
*
* **When to use**
*
* Use when you need a string field to contribute to a custom structural hash
* implementation.
*
* **Details**
*
* This function implements a variation of the djb2 hash algorithm, which is
* known for its good distribution properties and speed. It processes each
* character of the string to produce a consistent hash value.
*
* **Example** (Hashing strings)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* Hash.string("hello") // => 181380007
* Hash.string("world") // => 164394279
* Hash.string("") // => 5381
* Hash.string("test") === Hash.string("test") // => true
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const string = (str) => {
	let h = 5381, i = str.length;
	while (i) h = h * 33 ^ str.charCodeAt(--i);
	return optimize(h);
};
/**
* Computes a hash value for an object using only the specified keys.
*
* **When to use**
*
* Use to hash an object by a selected set of property keys.
*
* **Details**
*
* This function allows you to hash an object by considering only specific keys,
* which is useful when you want to create a hash based on a subset of an object's
* properties.
*
* **Example** (Hashing selected object keys)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* const person = { name: "John", age: 30, city: "New York" }
*
* const hash1 = Hash.structureKeys(person, ["name", "age"])
* const hash2 = Hash.structureKeys(person, ["name", "city"])
*
* hash1 // => -731887653
* hash2 // => 148523102
*
* const person2 = { name: "John", age: 30, city: "Boston" }
* const hash3 = Hash.structureKeys(person2, ["name", "age"])
* hash1 === hash3 // => true
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const structureKeys = (o, keys) => hashUnordered(12289, keys, (key) => combine$3(hash(key), hash(o[key])));
/**
* Computes a structural hash for an object using Effect's object key collection.
*
* **When to use**
*
* Use to hash an object from all structural keys collected by Effect.
*
* **Details**
*
* The hash is based on the object's structural keys and their values, including
* symbol keys and relevant prototype keys for non-plain objects.
*
* **Example** (Hashing object structures)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* const obj1 = { name: "John", age: 30 }
* const obj2 = { name: "Jane", age: 25 }
* const obj3 = { name: "John", age: 30 }
*
* Hash.structure(obj1) // => -731887653
* Hash.structure(obj2) // => -222100417
* Hash.structure(obj3) // => -731887653
* Hash.structure(obj1) === Hash.structure(obj3) // => true
* ```
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const structure = (o) => structureKeys(o, getAllObjectKeys(o));
const hashUnordered = (seed, iter, f) => {
	let h = seed;
	for (const element of iter) h ^= f(element);
	return optimize(h);
};
/**
* Computes a hash value for an iterable by hashing all of its elements.
*
* **When to use**
*
* Use to hash the values yielded by an iterable with Effect hash semantics.
*
* **Details**
*
* Folds element hashes with {@link combine}, so order and length affect the
* result.
*
* **Gotchas**
*
* A hash is not an equality proof. Distinct inputs can still share a hash.
*
* **Example** (Hashing arrays)
*
* ```ts import.meta.vitest
* import { Hash } from "effect"
*
* const arr1 = [1, 2, 3]
* const arr2 = [1, 2, 3]
* const arr3 = [3, 2, 1]
*
* Hash.array(arr1) === Hash.array(arr2) // => true
* Hash.array(arr1) === Hash.array(arr3) // => false
* ```
*
* @see {@link hash} for the general-purpose hash dispatcher
*
* @stability stable
* @category hashing
* @since 2.0.0
*/
const array = (arr) => {
	let h = 6151;
	for (const element of arr) h = combine$3(h, hash(element));
	return optimize(h);
};
const hashIndexed = (arr) => {
	let h = 6151;
	for (let i = 0; i < arr.length; i++) h = combine$3(h, hash(arr[i]));
	return optimize(h);
};
const mapSeed = /*#__PURE__*/ string("Map");
const setSeed = /*#__PURE__*/ string("Set");
const hashMapEntry = ([k, v]) => combine$3(hash(k), hash(v));
const hashSetElement = (element) => combine$3(setSeed, hash(element));
const randomHashCache = /*#__PURE__*/ new WeakMap();
const visitedObjects = /*#__PURE__*/ new WeakSet();

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Equal.js
/**
* Defines the unique string identifier for the `Equal` interface.
*
* **When to use**
*
* Use when you implement custom equality and need the computed property key for
* the equality method.
*
* **Details**
*
* This is a pure constant with no allocation or side effects.
*
* **Example** (Implementing Equal on a class)
*
* ```ts import.meta.vitest
* import { Equal, Hash } from "effect"
*
* class UserId implements Equal.Equal {
*   constructor(readonly id: string) {}
*
*   [Equal.symbol](that: Equal.Equal): boolean {
*     return that instanceof UserId && this.id === that.id
*   }
*
*   [Hash.symbol](): number {
*     return Hash.string(this.id)
*   }
* }
*
* Equal.equals(new UserId("1"), new UserId("1")) // => true
* Equal.equals(new UserId("1"), new UserId("2")) // => false
* ```
*
* @see {@link Equal} — the interface that uses this symbol
* @see {@link isEqual} — type guard for `Equal` implementors
* @stability stable
* @category symbols
* @since 2.0.0
*/
const symbol = "~effect/Equal";
function equals$1() {
	if (arguments.length === 1) return (self) => compareBoth(self, arguments[0]);
	return compareBoth(arguments[0], arguments[1]);
}
function compareBoth(self, that) {
	if (self == null || that == null) return self === that;
	const selfType = typeof self;
	if (selfType !== "object" && selfType !== "function") return self === that || self !== self && that !== that;
	if (self === that) {
		if (pathLeft.length > 0 && !hashCache.has(self)) hash(self);
		return true;
	}
	if (selfType !== typeof that || byReferenceInstances.has(self) || byReferenceInstances.has(that)) return false;
	return compareObjects(self, that);
}
function compareObjects(self, that) {
	const depth = pathLeft.length;
	const prev = seen.get(self);
	if (prev === that) return true;
	let known;
	if (!depth || prev !== void 0) {
		known = results.get(self);
		const cached = known?.get(that);
		if (cached !== void 0) return cached;
	}
	let revisited = false;
	for (let i = depth; i-- > 0;) {
		const sameLeft = pathLeft[i] === self;
		if (sameLeft || pathRight[i] === that) {
			addBackEdge();
			if (sameLeft && pathRight[i] === that) return true;
			revisited = true;
		}
	}
	if (revisited && hash(self) !== hash(that)) return false;
	const seenBack = backEdges;
	pathLeft.push(self);
	pathRight.push(that);
	let result;
	try {
		result = compareStructure(self, that);
	} finally {
		pathLeft.pop();
		pathRight.pop();
		if (!depth) seen.clear();
	}
	if (seenBack !== backEdges) return result && hash(self) === hash(that);
	if (depth && prev === void 0) {
		if (result) seen.set(self, that);
	} else {
		if (!known) results.set(self, known = /* @__PURE__ */ new WeakMap());
		known.set(that, result);
	}
	return result;
}
const pathLeft = [];
const pathRight = [];
const seen = /*#__PURE__*/ new Map();
const results = /*#__PURE__*/ new WeakMap();
function compareStructure(self, that) {
	const selfHash = hashCache.get(self);
	if (selfHash !== void 0 && selfHash !== (hashCache.get(that) ?? selfHash)) return false;
	const kind = objectKind(self);
	if (kind === 1 || kind === 2) {
		if (objectKind(that) !== kind) return false;
		if (kind === 2) return self.toString() === that.toString();
		if (hash(self) !== hash(that)) return false;
		const a = self.getTime();
		const b = that.getTime();
		return a === b || a !== a && b !== b;
	}
	const bothEquals = isEqual(self);
	if (bothEquals !== isEqual(that) || typeof self === "function" && !bothEquals) return false;
	if ((bothEquals || isHash(self) || isHash(that)) && hash(self) !== hash(that)) return false;
	if (bothEquals) return self[symbol](that);
	if (kind !== objectKind(that)) return false;
	if (kind >= 7) {
		const selfBytes = toBytes(self, kind);
		const thatBytes = toBytes(that, kind);
		return selfBytes !== void 0 && thatBytes !== void 0 && compareTypedArrays(selfBytes, thatBytes);
	} else if (kind === 5) return compareArrays(self, that);
	else if (kind === 6) return self.byteLength === that.byteLength && compareTypedArrays(self, that);
	else if (kind === 3) return self.size === that.size && compareHashed(self, that, entryHash, equalEntries);
	else if (kind === 4) return self.size === that.size && compareHashed(self, that, hash, compareBoth);
	const key = opaqueKey(self);
	return key === opaqueKey(that) && (key !== void 0 || compareRecords(self, that));
}
function compareArrays(self, that) {
	if (self.length !== that.length) return false;
	for (let i = 0; i < self.length; i++) if (i in self !== i in that || !compareBoth(self[i], that[i])) return false;
	return true;
}
function compareTypedArrays(self, that) {
	if (self.length !== that.length) return false;
	for (let i = 0; i < self.length; i++) if (self[i] !== that[i]) return false;
	return true;
}
function compareRecords(self, that) {
	const selfKeys = getAllObjectKeys(self);
	const thatKeys = getAllObjectKeys(that);
	const thatIsSet = thatKeys instanceof Set;
	if ((selfKeys instanceof Set ? selfKeys.size : selfKeys.length) !== (thatIsSet ? thatKeys.size : thatKeys.length)) return false;
	for (const key of selfKeys) if (!(thatIsSet ? thatKeys.has(key) : Object.hasOwn(that, key)) || !compareBoth(self[key], that[key])) return false;
	return true;
}
function compareHashed(self, that, hashOf, equivalent) {
	const groups = /* @__PURE__ */ new Map();
	let remaining = 0;
	for (const item of that) {
		const h = hashOf(item);
		const group = groups.get(h);
		if (group) group.push(item);
		else groups.set(h, [item]);
		remaining++;
	}
	outer: for (const item of self) {
		const group = groups.get(hashOf(item));
		if (group) {
			for (let i = 0; i < group.length; i++) if (equivalent(item, group[i])) {
				group[i] = group[group.length - 1];
				group.pop();
				remaining--;
				continue outer;
			}
		}
		return false;
	}
	return remaining === 0;
}
const entryHash = (entry) => hash(entry[0]);
const equalEntries = (self, that) => compareBoth(self[0], that[0]) && compareBoth(self[1], that[1]);
/**
* Checks whether a value implements the {@link Equal} interface.
*
* **When to use**
*
* Use when you need generic utility code to distinguish `Equal` implementors
* from plain values before calling `[Equal.symbol]` directly.
*
* **Details**
*
* - Pure function, no side effects.
* - Returns `true` if and only if `u` has a function keyed by {@link symbol}.
*   Data that merely carries the key, such as parsed JSON, is not `Equal`.
* - Acts as a TypeScript type guard, narrowing the input to {@link Equal}.
*
* **Example** (Checking Equal values)
*
* ```ts import.meta.vitest
* import { Equal, Hash } from "effect"
*
* class Token implements Equal.Equal {
*   constructor(readonly value: string) {}
*   [Equal.symbol](that: Equal.Equal): boolean {
*     return that instanceof Token && this.value === that.value
*   }
*   [Hash.symbol](): number {
*     return Hash.string(this.value)
*   }
* }
*
* Equal.isEqual(new Token("abc")) // => true
* Equal.isEqual({ x: 1 }) // => false
* Equal.isEqual(42) // => false
* ```
*
* @see {@link Equal} — the interface being checked
* @see {@link symbol} — the property key that signals `Equal` support
* @stability stable
* @category guards
* @since 2.0.0
*/
const isEqual = (u) => hasProperty$1(u, "~effect/Equal") && typeof u["~effect/Equal"] === "function";
/**
* Wraps {@link equals} as an `Equivalence<A>`.
*
* **When to use**
*
* Use when you want to pass `Equal.equals` to APIs that require an
* `Equivalence`.
*
* **Details**
*
* - Returns a function `(a: A, b: A) => boolean` that delegates to
*   {@link equals}.
* - Pure; allocates a thin wrapper on each call.
*
* **Example** (Deduplicating with Equal semantics)
*
* ```ts import.meta.vitest
* import { Array, Equal } from "effect"
*
* Array.dedupeWith([1, 2, 2, 3, 1], Equal.asEquivalence<number>()) // => [1, 2, 3]
* ```
*
* @see {@link equals} — the underlying comparison function
* @stability stable
* @category instances
* @since 4.0.0
*/
const asEquivalence = () => equals$1;
/**
* Marks an object permanently to use reference equality, without creating a proxy.
*
* **When to use**
*
* Use when you need reference equality without proxy allocation and accept
* permanently marking the original object for reference-only equality.
*
* **Details**
*
* - Adds `obj` to an internal WeakSet. From that point on, {@link equals}
*   treats it as reference-only.
* - Returns the **same** object (not a copy or proxy), so
*   `byReferenceUnsafe(x) === x`.
* - Does **not** affect the object's prototype, properties, or behavior
*   beyond equality checks.
*
* **Gotchas**
*
* The marking is irreversible for the lifetime of the object.
*
* **Example** (Marking an object for reference equality)
*
* ```ts import.meta.vitest
* import { Equal } from "effect"
*
* const obj1 = { a: 1, b: 2 }
* const obj2 = { a: 1, b: 2 }
*
* const marked = Equal.byReferenceUnsafe(obj1)
*
* Equal.equals(obj1, obj2) // => false
* Equal.equals(obj1, obj1) // => true
* marked === obj1 // => true
* ```
*
* @see {@link byReference} — safer alternative that creates a proxy
* @see {@link equals} — the comparison function affected by this opt-out
* @stability stable
* @category unsafe
* @since 4.0.0
*/
const byReferenceUnsafe = (obj) => {
	byReferenceInstances.add(obj);
	return obj;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Pipeable.js
/**
* The `Pipeable` module defines the shared interface and implementation helpers
* for values that support Effect-style method chaining with `.pipe(...)`.
*
* A `Pipeable` value can pass itself through a sequence of unary functions from
* left to right, so code can be written as `value.pipe(f, g, h)` instead of
* deeply nesting calls. This is the method form used by many Effect data types
* to compose transformations, validations, and effectful operations while
* keeping the original value as the starting point of the pipeline.
*
* @stability stable
* @since 2.0.0
*/
/**
* Applies a `pipe` method's variadic arguments to an initial value from left
* to right.
*
* **When to use**
*
* Use to implement a custom `.pipe(...)` method from JavaScript's `arguments`
* object.
*
* **Details**
*
* This helper is intended for implementing `Pipeable.pipe` methods that
* receive JavaScript's `arguments` object. With no functions it returns the
* original value; otherwise it feeds each result into the next function.
*
* **Example** (Implementing a pipe method)
*
* ```ts import.meta.vitest
* import { Pipeable } from "effect"
*
* class NumberBox {
*   constructor(readonly value: number) {}
*
*   pipe(..._fns: ReadonlyArray<(value: number) => number>): number {
*     return Pipeable.pipeArguments(this.value, arguments) as number
*   }
* }
*
* const result = new NumberBox(5).pipe(
*   (n) => n + 2,
*   (n) => n * 3
* )
* result // => 21
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const pipeArguments = (self, args) => {
	let ret = self;
	for (let i = 0; i < args.length; i++) ret = args[i](ret);
	return ret;
};
/**
* Reusable prototype that implements `Pipeable.pipe`.
*
* **When to use**
*
* Use when classes or object prototypes can reuse this value when they need the
* standard pipe implementation backed by `pipeArguments`.
*
* @stability stable
* @category prototypes
* @since 3.15.0
*/
const Prototype$1 = { pipe() {
	return pipeArguments(this, arguments);
} };
/**
* Provides a base constructor whose instances implement the standard `Pipeable.pipe`
* method.
*
* **When to use**
*
* Use when you need to define a class that supports Effect-style method
* chaining through `.pipe(...)`.
*
* @stability stable
* @category constructors
* @since 3.15.0
*/
const Class$2 = class {
	pipe() {
		return pipeArguments(this, arguments);
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/record.js
/**
* Lists own enumerable string and symbol keys without reading property values.
* Use this when discovering struct fields; explicitly selected fields are read
* independently of their enumerability.
*
* @internal
*/
function ownEnumerableKeys(self) {
	const keys = Object.keys(self);
	for (const key of Object.getOwnPropertySymbols(self)) if (Object.prototype.propertyIsEnumerable.call(self, key)) keys.push(key);
	return keys;
}
/** @internal */
function assignProperty(self, key, value) {
	if (key === "__proto__") Object.defineProperty(self, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
	else self[key] = value;
}
/** @internal */
function assignProperties(self, source) {
	if (!Object.hasOwn(source, "__proto__")) {
		Object.assign(self, source);
		return;
	}
	for (const key of ownEnumerableKeys(source)) assignProperty(self, key, source[key]);
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Predicate.js
/**
* Defines runtime checks for values.
*
* A `Predicate<A>` returns `true` or `false` for an `A`. A
* `Refinement<A, B>` is a predicate that also narrows the TypeScript type when
* it succeeds. This module includes guards for common JavaScript values,
* property and tag checks, tuple and struct checks, boolean combinators, and
* helpers for composing predicates and refinements.
*
* @stability stable
* @since 2.0.0
*/
/**
* Checks whether a value is a `string`.
*
* **When to use**
*
* Use when you need a `Predicate` guard to narrow an `unknown` value to a
* string.
*
* **Details**
*
* Uses `typeof input === "string"`.
*
* **Example** (Guarding strings)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = "hi"
*
* if (Predicate.isString(data)) {
*   data.toUpperCase() // => "HI"
* }
* ```
*
* @see {@link isNumber}
* @see {@link isBoolean}
* @see {@link Refinement}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isString(input) {
	return typeof input === "string";
}
/**
* Checks whether a value is a `number`.
*
* **When to use**
*
* Use when you need a `Predicate` guard to narrow an `unknown` value to a
* number.
*
* **Details**
*
* Uses `typeof input === "number"` and does not exclude `NaN` or `Infinity`.
*
* **Example** (Guarding numbers)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = 42
*
* if (Predicate.isNumber(data)) {
*   data + 1 // => 43
* }
* ```
*
* @see {@link isBigInt}
* @see {@link isString}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isNumber(input) {
	return typeof input === "number";
}
/**
* Checks whether a value is a `boolean`.
*
* **When to use**
*
* Use when you need a `Predicate` guard to narrow an `unknown` value to a
* boolean.
*
* **Details**
*
* Uses `typeof input === "boolean"`.
*
* **Example** (Guarding booleans)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = true
*
* if (Predicate.isBoolean(data)) {
*   data ? "yes" : "no" // => "yes"
* }
* ```
*
* @see {@link isString}
* @see {@link isNumber}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isBoolean(input) {
	return typeof input === "boolean";
}
/**
* Checks whether a value is a `bigint`.
*
* **When to use**
*
* Use when you need a `Predicate` guard to narrow an `unknown` value to a
* bigint.
*
* **Details**
*
* Uses `typeof input === "bigint"`.
*
* **Example** (Guarding bigints)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = 1n
*
* if (Predicate.isBigInt(data)) {
*   data + 2n // => 3n
* }
* ```
*
* @see {@link isNumber}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isBigInt(input) {
	return typeof input === "bigint";
}
/**
* Checks whether a value is a `symbol`.
*
* **When to use**
*
* Use when you need a `Predicate` guard to narrow an `unknown` value to a
* symbol.
*
* **Details**
*
* Uses `typeof input === "symbol"`.
*
* **Example** (Guarding symbols)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = Symbol.for("id")
*
* if (Predicate.isSymbol(data)) {
*   data.description // => "id"
* }
* ```
*
* @see {@link isPropertyKey}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isSymbol(input) {
	return typeof input === "symbol";
}
/**
* Checks whether a value is a valid `PropertyKey` (string, number, or symbol).
*
* **When to use**
*
* Use when you need a `Predicate` guard for unknown property keys before
* indexing.
*
* **Details**
*
* Uses `isString`, `isNumber`, and `isSymbol`.
*
* **Example** (Guarding property keys)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const key: unknown = "name"
* const obj: Record<PropertyKey, unknown> = { name: "Ada" }
*
* if (Predicate.isPropertyKey(key) && key in obj) {
*   obj[key] // => "Ada"
* }
* ```
*
* @see {@link isString}
* @see {@link isNumber}
* @see {@link isSymbol}
* @stability stable
* @category guards
* @since 4.0.0
*/
function isPropertyKey(u) {
	return isString(u) || isNumber(u) || isSymbol(u);
}
/**
* Checks whether a value is a `function`.
*
* **When to use**
*
* Use when narrowing a union that includes a known function type.
*
* **Details**
*
* Uses `typeof input === "function"`.
*
* **Gotchas**
*
* - Guarding an `unknown` value narrows it to the global `Function` type, so
*   calling it returns `any`. With type-aware lint rules enabled, the call
*   triggers `no-unsafe-call` and assigning the result triggers
*   `no-unsafe-assignment`.
* - ES class constructors also pass this guard, but throw a `TypeError` when
*   called without `new`.
*
* **Example** (Narrowing a union containing a function)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* function format(value: string | ((n: number) => string)) {
*   if (Predicate.isFunction(value)) {
*     return value(1) // inferred as string
*   }
*   return value
* }
*
* format((n) => `#${n}`) // => "#1"
* format("static") // => "static"
* ```
*
* @see {@link isObjectKeyword}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isFunction(input) {
	return typeof input === "function";
}
/**
* Checks whether a value is `undefined`.
*
* **When to use**
*
* Use when you need a `Predicate` guard for values that are exactly
* `undefined`.
*
* **Details**
*
* Uses `input === undefined`.
*
* **Example** (Guarding undefined values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = undefined
*
* Predicate.isUndefined(data) // => true
* ```
*
* @see {@link isNotUndefined}
* @see {@link isNullish}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isUndefined(input) {
	return input === void 0;
}
/**
* Checks whether a value is not `undefined`.
*
* **When to use**
*
* Use when you need a `Predicate` refinement that filters out `undefined`
* while preserving other falsy values.
*
* **Details**
*
* Returns a refinement that excludes `undefined`.
*
* **Example** (Filtering undefined values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const values = [1, undefined, 2]
* const defined = values.filter(Predicate.isNotUndefined) // => [1, 2]
* ```
*
* @see {@link isUndefined}
* @see {@link isNotNullish}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isNotUndefined(input) {
	return input !== void 0;
}
/**
* Checks whether a value is `null`.
*
* **When to use**
*
* Use when you need a `Predicate` guard for nullable values.
*
* **Details**
*
* Uses `input === null`.
*
* **Example** (Guarding null values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = null
*
* Predicate.isNull(data) // => true
* ```
*
* @see {@link isNotNull}
* @see {@link isNullish}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isNull(input) {
	return input === null;
}
/**
* Checks whether a value is not `null`.
*
* **When to use**
*
* Use when you need a `Predicate` refinement that filters out `null` while
* preserving other falsy values.
*
* **Details**
*
* Returns a refinement that excludes `null`.
*
* **Example** (Filtering null values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const values = [1, null, 2]
* const nonNull = values.filter(Predicate.isNotNull) // => [1, 2]
* ```
*
* @see {@link isNull}
* @see {@link isNotNullish}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isNotNull(input) {
	return input !== null;
}
/**
* Checks whether a value is `null` or `undefined`.
*
* **When to use**
*
* Use when you need a `Predicate` guard for nullish values.
*
* **Details**
*
* Uses `input === null || input === undefined`.
*
* **Example** (Guarding nullish values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const values = [0, null, "", undefined]
* const nullish = values.filter(Predicate.isNullish) // => [null, undefined]
* ```
*
* @see {@link isNotNullish}
* @see {@link isUndefined}
* @see {@link isNull}
* @stability stable
* @category guards
* @since 4.0.0
*/
function isNullish(input) {
	return input === null || input === void 0;
}
/**
* Checks whether a value is not `null` and not `undefined`.
*
* **When to use**
*
* Use when you need a `Predicate` refinement that filters out nullish values
* but keeps other falsy ones.
*
* **Details**
*
* Uses `input != null`.
*
* **Example** (Filtering non-nullish values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const values = [0, null, "", undefined]
* const present = values.filter(Predicate.isNotNullish) // => [0, ""]
* ```
*
* @see {@link isNullish}
* @see {@link isNotNull}
* @see {@link isNotUndefined}
* @stability stable
* @category guards
* @since 4.0.0
*/
function isNotNullish(input) {
	return input != null;
}
/**
* Type guard that always returns `false`.
*
* **When to use**
*
* Use when you need a `Predicate` that never accepts, e.g. in default branches.
*
* **Example** (Matching no values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* Predicate.isNever("anything") // => false
* ```
*
* @see {@link isUnknown}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isNever(_) {
	return false;
}
/**
* Type guard that always returns `true`.
*
* **When to use**
*
* Use when you need a `Predicate` that always accepts, e.g. as a placeholder.
*
* **Example** (Matching every value)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* Predicate.isUnknown(123) // => true
* ```
*
* @see {@link isNever}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isUnknown(_) {
	return true;
}
/**
* Checks whether a value is a non-null object value that is not an array.
*
* **When to use**
*
* Use to narrow unknown input to a non-null, non-array object with a
* `Predicate` guard.
*
* **Details**
*
* This is a structural runtime check using `typeof input === "object"`, so it
* also accepts object instances such as `Date`, `Map`, class instances, and
* typed arrays. It excludes `null` and arrays.
*
* **Example** (Guarding objects)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* Predicate.isObject({ a: 1 }) // => true
* Predicate.isObject([1, 2]) // => false
* ```
*
* @see {@link isObjectOrArray}
* @see {@link isReadonlyObject}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isObject(input) {
	return typeof input === "object" && input !== null && !Array.isArray(input);
}
/**
* Checks whether a value is an `object` in the JavaScript sense (objects, arrays, functions).
*
* **When to use**
*
* Use when you need a `Predicate` guard that accepts arrays and functions as
* well as objects.
*
* **Details**
*
* Returns `true` for arrays and functions, and `false` for `null`.
*
* **Example** (Checking object keywords)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* Predicate.isObjectKeyword(() => 1) // => true
* Predicate.isObjectKeyword(null) // => false
* ```
*
* @see {@link isObject}
* @see {@link isObjectOrArray}
* @stability stable
* @category guards
* @since 4.0.0
*/
function isObjectKeyword(input) {
	return typeof input === "object" && input !== null || isFunction(input);
}
/**
* Checks whether a value has a given property key.
*
* **When to use**
*
* Use when you need a `Predicate` guard for property access on `unknown`
* values with a simple structural object check.
*
* **Details**
*
* Uses the `in` operator and `isObjectKeyword`. This does not check property
* value types.
*
* **Example** (Guarding object properties)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const hasName = Predicate.hasProperty("name")
* const data: unknown = { name: "Ada" }
*
* if (hasName(data)) {
*   data.name // => "Ada"
* }
* ```
*
* @see {@link isTagged}
* @see {@link isObjectKeyword}
* @stability stable
* @category guards
* @since 2.0.0
*/
const hasProperty = /*#__PURE__*/ dual(2, hasProperty$1);
/**
* Checks whether a value has a `_tag` property equal to the given tag.
*
* **When to use**
*
* Use when you model tagged unions with a `_tag` field and want a quick
* `Predicate` guard for tagged values.
*
* **Details**
*
* Uses `hasProperty` and strict equality on `_tag`.
*
* **Example** (Guarding tagged values)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const isOk = Predicate.isTagged("Ok")
*
* isOk({ _tag: "Ok", value: 1 }) // => true
* ```
*
* @see {@link hasProperty}
* @stability stable
* @category guards
* @since 2.0.0
*/
const isTagged = /*#__PURE__*/ dual(2, (self, tag) => hasProperty(self, "_tag") && self["_tag"] === tag);
/**
* Checks whether a value is an `Error`.
*
* **When to use**
*
* Use when you need a `Predicate` guard for errors caught from unknown sources.
*
* **Details**
*
* Uses `instanceof Error`.
*
* **Example** (Guarding errors)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = new Error("boom")
*
* Predicate.isError(data) // => true
* ```
*
* @see {@link isUnknown}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isError(input) {
	return input instanceof Error;
}
/**
* Checks whether a value is iterable.
*
* **When to use**
*
* Use when you need a `Predicate` guard before iterating an unknown value.
*
* **Details**
*
* Accepts strings as iterable and uses `hasProperty` for `Symbol.iterator`.
*
* **Example** (Guarding iterables)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const data: unknown = [1, 2, 3]
*
* Predicate.isIterable(data) // => true
* ```
*
* @see {@link isSet}
* @see {@link isMap}
* @stability stable
* @category guards
* @since 2.0.0
*/
function isIterable(input) {
	return hasProperty(input, Symbol.iterator) || isString(input);
}
/**
* Creates a predicate that returns `true` if either predicate is `true`.
*
* **When to use**
*
* Use when you want to combine `Predicate`s with OR, accepting values that
* satisfy at least one condition, including refinements that narrow to a union.
*
* **Details**
*
* Evaluation short-circuits on the first `true`. For refinements, the output
* type is a union.
*
* **Example** (Checking either condition)
*
* ```ts import.meta.vitest
* import { Predicate } from "effect"
*
* const isStringOrNumber = Predicate.or(Predicate.isString, Predicate.isNumber)
*
* isStringOrNumber("a") // => true
* ```
*
* @see {@link and}
* @see {@link xor}
* @stability stable
* @category combinators
* @since 2.0.0
*/
const or = /*#__PURE__*/ dual(2, (self, that) => (a) => self(a) || that(a));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Redactable.js
/**
* Defines the symbol used to identify objects that implement the {@link Redactable}
* protocol.
*
* **When to use**
*
* Use as the property key when implementing the `Redactable` protocol.
*
* **Details**
*
* Add a method under this key to make an object redactable. The method receives
* the current `Context` and must return the replacement value. The symbol is
* registered globally via `Symbol.for("~effect/Redactable")`, so it is
* identical across multiple copies of the library at runtime.
*
* **Example** (Masking an API key)
*
* ```ts import.meta.vitest
* import { Context, Redactable } from "effect"
*
* class ApiKey {
*   constructor(readonly raw: string) {}
*
*   [Redactable.symbolRedactable](_ctx: Context.Context<never>) {
*     return this.raw.slice(0, 4) + "..."
*   }
* }
*
* Redactable.redact(new ApiKey("secret-key")) // => "secr..."
* ```
*
* @see {@link Redactable} for the interface this symbol belongs to
* @see {@link isRedactable} to check whether a value has this symbol
* @stability stable
* @category symbols
* @since 3.10.0
*/
const symbolRedactable = /*#__PURE__*/ Symbol.for("~effect/Redactable");
/**
* Type guard that checks whether a value implements the {@link Redactable}
* interface.
*
* **When to use**
*
* Use to narrow an unknown value before calling redaction-specific helpers.
*
* @see {@link Redactable} for the interface being checked
* @see {@link redact} to apply redaction if the value is redactable
* @stability stable
* @category guards
* @since 3.10.0
*/
const isRedactable = (u) => hasProperty(u, symbolRedactable);
/**
* Returns a redacted value if it implements {@link Redactable}, otherwise returns it
* unchanged.
*
* **When to use**
*
* Use as the general-purpose entry point for redaction when the input may
* or may not implement the redaction protocol.
*
* **Details**
*
* This function calls {@link isRedactable} and, when it returns `true`,
* delegates to {@link getRedacted}.
*
* **Gotchas**
*
* Redaction is not recursive. Nested redactable values inside the returned
* object are not automatically redacted.
*
* @see {@link isRedactable} to check before redacting
* @see {@link getRedacted} for the lower-level variant for known redactables
* @stability stable
* @category destructors
* @since 3.10.0
*/
function redact(u) {
	if (isRedactable(u)) return getRedacted(u);
	return u;
}
/**
* Returns the result of calling `[symbolRedactable]` on a value that is
* already known to be {@link Redactable}.
*
* **When to use**
*
* Use when you need to read the redacted representation from a value already
* verified as `Redactable`.
*
* **Details**
*
* This function reads the current fiber's `Context` from the global fiber
* reference and passes it to the redaction method.
*
* **Gotchas**
*
* If no fiber is active, an empty `Context` is passed to the redaction method.
*
* @see {@link redact} for the higher-level variant that handles non-redactable values
* @see {@link isRedactable} for the type guard to verify before calling this
* @stability stable
* @category destructors
* @since 4.0.0
*/
function getRedacted(redactable) {
	return redactable[symbolRedactable](globalThis["~effect/Fiber/currentFiber"]?.context ?? emptyContext$1);
}
/** @internal */
const currentFiberTypeId = "~effect/Fiber/currentFiber";
const emptyMap = /*#__PURE__*/ new Map();
const emptyContext$1 = {
	"~effect/Context": {},
	base: emptyMap,
	depth: 0,
	mapUnsafe: emptyMap,
	pipe() {
		return pipeArguments(this, arguments);
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Formatter.js
/**
* Formats JavaScript values into readable strings.
*
* `format` is intended for logs, diagnostics, and error messages. It handles
* primitives, objects, arrays, dates, regular expressions, maps, sets, class
* instances, errors, circular references, and redactable values. `formatJson`
* wraps JSON formatting with redaction and circular-reference handling, and the
* module also includes helpers for property keys, paths, and dates.
*
* @stability stable
* @since 4.0.0
*/
/**
* Converts any JavaScript value into a human-readable string.
*
* **When to use**
*
* Use when you need to format arbitrary JavaScript values for debugging,
* logging, or error messages.
*
* **Details**
*
* - Output is **not** valid JSON; use {@link formatJson} when you need
*   parseable JSON.
* - Handles `BigInt`, `Symbol`, `Set`, `Map`, `Date`, `RegExp`, and class
*   instances that `JSON.stringify` cannot represent.
* - Circular references are shown as `"[Circular]"` instead of throwing.
* - Failures while inspecting a value are rendered as diagnostic placeholders instead of throwing.
* - Primitives: stringified naturally (`null`, `undefined`, `123`, `true`).
*   Strings are JSON-quoted.
* - Objects with a custom `toString` (not `Object.prototype.toString`):
*   `toString()` is called unless `ignoreToString` is `true`.
* - Errors with a `cause`: formatted as `"<message> (cause: <cause>)"`.
* - Iterables (`Set`, `Map`, etc.): formatted as
*   `ClassName([...elements])`.
* - Class instances: wrapped as `ClassName({...})`.
* - When listing object properties, includes own string and symbol keys,
*   including non-enumerable ones. Inherited properties are not listed.
* - `Redactable` values are automatically redacted.
* - Arrays/objects with 0–1 entries are inline; larger ones are
*   pretty-printed when `space` is set.
* - `space` — indentation unit (number of spaces, or a string like
*   `"\t"`). Defaults to `0` (compact).
* - `ignoreToString` — skip calling `toString()`. Defaults to `false`.
*
* **Gotchas**
*
* When called synchronously from a `toString` method that
* {@link formatDiagnostic} is rendering, `format` continues that traversal
* instead of starting its own: the output follows the diagnostic rules and
* limits, `ignoreToString` is honored, and `space` is ignored.
*
* **Example** (Formatting compact output)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* Formatter.format({ a: 1, b: [2, 3] }) // => "{\"a\":1,\"b\":[2,3]}"
* ```
*
* **Example** (Pretty-printed output)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* const output = Formatter.format({ a: 1, b: [2, 3] }, { space: 2 })
* output // => "{\n  \"a\": 1,\n  \"b\": [\n    2,\n    3\n  ]\n}"
* ```
*
* **Example** (Handling circular references)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* const obj: any = { name: "loop" }
* obj.self = obj
* Formatter.format(obj) // => "{\"name\":\"loop\",\"self\":[Circular]}"
* ```
*
* @see {@link formatDiagnostic}
* @see {@link formatJson}
* @see {@link Formatter}
* @stability stable
* @category formatting
* @since 2.0.0
*/
function format$1(input, options) {
	if (activeDiagnostic) return activeDiagnostic(input, options?.ignoreToString === true);
	const space = options?.space ?? 0;
	const ancestors = /* @__PURE__ */ new WeakSet();
	const gap = !space ? "" : typeof space === "number" ? " ".repeat(space) : space;
	const ind = (d) => gap.repeat(d);
	const wrap = (v, body) => {
		const ctor = v?.constructor;
		return ctor && ctor !== Object.prototype.constructor && ctor.name ? `${ctor.name}(${body})` : body;
	};
	const ownKeys = (o) => {
		try {
			return Reflect.ownKeys(o);
		} catch {
			return ["[ownKeys threw]"];
		}
	};
	function recur(v, d = 0) {
		try {
			return recurUnsafe(v, d);
		} catch {
			if (typeof v === "object" && v !== null || typeof v === "function") ancestors.delete(v);
			return "[inspection threw]";
		}
	}
	function recurUnsafe(v, d = 0) {
		if (typeof v === "string") return JSON.stringify(v);
		if (typeof v === "number" || v == null || typeof v === "boolean" || typeof v === "symbol") return Object.is(v, -0) ? "-0" : String(v);
		if (typeof v === "bigint") return String(v) + "n";
		if (typeof v === "object" || typeof v === "function") {
			if (ancestors.has(v)) return CIRCULAR;
			ancestors.add(v);
			let output;
			if (symbolRedactable in v) output = recur(getRedacted(v), d);
			else if (Array.isArray(v)) output = !gap || v.length <= 1 ? `[${v.map((x) => recur(x, d)).join(",")}]` : `[\n${ind(d + 1)}${v.map((x) => recur(x, d + 1)).join(",\n" + ind(d + 1))}\n${ind(d)}]`;
			else if (v instanceof Date) output = formatDate(v);
			else if (!options?.ignoreToString && hasProperty$1(v, "toString") && typeof v["toString"] === "function" && v["toString"] !== Object.prototype.toString && v["toString"] !== Array.prototype.toString) {
				const s = safeToString(v);
				output = v instanceof Error && v.cause !== void 0 ? `${s} (cause: ${recur(v.cause, d)})` : s;
			} else if (Symbol.iterator in v) output = `${v.constructor.name}(${recur(Array.from(v), d)})`;
			else {
				const keys = ownKeys(v);
				if (!gap || keys.length <= 1) {
					const body = `{${keys.map((k) => `${formatPropertyKey(k)}:${recur(safeGet(v, k), d)}`).join(",")}}`;
					output = wrap(v, body);
				} else {
					const body = `{\n${keys.map((k) => `${ind(d + 1)}${formatPropertyKey(k)}: ${recur(safeGet(v, k), d + 1)}`).join(",\n")}\n${ind(d)}}`;
					output = wrap(v, body);
				}
			}
			ancestors.delete(v);
			return output;
		}
		return String(v);
	}
	return recur(input, 0);
}
let activeDiagnostic;
const CIRCULAR = "[Circular]";
/**
* @internal
*/
function formatPropertyKey(name) {
	return typeof name === "string" ? JSON.stringify(name) : String(name);
}
/**
* Formats an array of property keys as a bracket-notation path string.
*
* @internal
*/
function formatPath(path) {
	return path.map((key) => `[${formatPropertyKey(key)}]`).join("");
}
/**
* Formats a `Date` as an ISO 8601 string, returning `"Invalid Date"` for
* invalid dates instead of throwing.
*
* @internal
*/
function formatDate(date) {
	try {
		return date.toISOString();
	} catch {
		return "Invalid Date";
	}
}
function safeToString(input) {
	try {
		const s = input.toString();
		return typeof s === "string" ? s : String(s);
	} catch {
		return "[toString threw]";
	}
}
function safeGet(input, key) {
	try {
		return input[key];
	} catch {
		return "[property access threw]";
	}
}
/**
* Stringifies a value to JSON safely, silently dropping circular references.
*
* **When to use**
*
* Use when you need valid JSON output, unlike `format`, and the input may
* contain circular references that should be silently omitted rather than
* throwing a `TypeError`.
*
* **Details**
*
* Uses `JSON.stringify` internally with a replacer that tracks the current
* object ancestry. Circular references are replaced with `undefined`, which
* omits them from object output. `Redactable` values are automatically redacted
* before serialization. `BigInt` values are stringified with an `n` suffix.
* `Error` instances without a `toJSON` property include their enumerable
* properties plus `name` and `message`. Errors with `toJSON` keep their custom
* representation. Other values follow standard `JSON.stringify` behavior. The
* `space` parameter controls indentation and defaults to `0`.
*
* **Gotchas**
*
* When the root input is `undefined`, a symbol, or a function, `formatJson`
* returns `"null"` instead of the `undefined` returned by `JSON.stringify`.
* Nested values retain standard `JSON.stringify` behavior.
*
* **Example** (Formatting compact JSON)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* Formatter.formatJson({ name: "Alice", age: 30 }) // => "{\"name\":\"Alice\",\"age\":30}"
* ```
*
* **Example** (Handling circular references)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* const obj: any = { name: "test" }
* obj.self = obj
* Formatter.formatJson(obj) // => "{\"name\":\"test\"}"
* ```
*
* **Example** (Pretty-printed JSON)
*
* ```ts import.meta.vitest
* import { Formatter } from "effect"
*
* const output = Formatter.formatJson({ name: "Alice", age: 30 }, { space: 2 })
* output // => "{\n  \"name\": \"Alice\",\n  \"age\": 30\n}"
* ```
*
* @see {@link format}
* @see {@link Formatter}
* @stability stable
* @category serialization
* @since 4.0.0
*/
function formatJson(input, options) {
	const ancestors = [];
	let sources;
	return JSON.stringify(input, function(key, value) {
		const original = Object.getOwnPropertyDescriptor(sources?.get(this) ?? this, key)?.value;
		const redacted = hasProperty$1(original, symbolRedactable) ? redact(original) : redact(value);
		if (typeof redacted === "bigint") return format$1(redacted);
		if (typeof redacted !== "object" || redacted === null) return redacted;
		const current = redacted instanceof Error && !hasProperty$1(redacted, "toJSON") ? {
			...redacted,
			name: redacted.name,
			message: redacted.message
		} : redacted;
		while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) ancestors.pop();
		if (ancestors.includes(redacted)) return;
		ancestors.push(redacted);
		if (current !== redacted) ancestors.push(current);
		if (!hasGetter(current) || isJsonPrimitiveWrapper(current)) return current;
		const view = redactingView(current);
		(sources ??= /* @__PURE__ */ new WeakMap()).set(view, current);
		ancestors.push(view);
		return view;
	}, options?.space) ?? "null";
}
const lookupGetter = Object.prototype.__lookupGetter__;
function hasGetter(object) {
	const keys = Object.getOwnPropertyNames(object);
	for (let i = 0; i < keys.length; i++) if ((lookupGetter !== void 0 ? lookupGetter.call(object, keys[i]) : Object.getOwnPropertyDescriptor(object, keys[i])?.get) !== void 0) return true;
	return false;
}
function redactingView(object) {
	const view = Array.isArray(object) ? [] : {};
	const keys = Array.isArray(object) ? Array.from({ length: object.length }, (_, i) => String(i)) : Object.keys(object);
	for (const key of keys) Object.defineProperty(view, key, {
		enumerable: true,
		get: () => {
			const value = Reflect.get(object, key);
			return Object.getOwnPropertyDescriptor(object, key)?.get !== void 0 ? redact(value) : value;
		}
	});
	return view;
}
function isJsonPrimitiveWrapper(object) {
	for (const valueOf of [
		Number.prototype.valueOf,
		Boolean.prototype.valueOf,
		String.prototype.valueOf
	]) try {
		Reflect.apply(valueOf, object, []);
		return true;
	} catch {}
	return false;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Inspectable.js
/**
* Controls how values appear in logs and debugging output.
*
* Effect data types use `Inspectable` to provide stable string, JSON, and
* Node.js inspection output. This keeps custom values readable in logs, REPLs,
* test failures, and diagnostics. This module defines the Node inspect symbol,
* the `Inspectable` interface, safe conversion helpers, and shared prototype or
* class implementations for custom values.
*
* @stability stable
* @since 2.0.0
*/
/**
* Defines the symbol used by Node.js for custom object inspection.
*
* **When to use**
*
* Use to implement Node.js custom inspection for a value.
*
* **Details**
*
* This symbol is recognized by Node.js's `util.inspect()` function and the REPL
* for custom object representation. When an object has a method with this symbol,
* it will be called to determine how the object should be displayed.
*
* **Example** (Defining custom Node inspection)
*
* ```ts import.meta.vitest
* import { Inspectable } from "effect"
*
* class CustomObject {
*   constructor(private value: string) {}
*
*   [Inspectable.NodeInspectSymbol]() {
*     return `CustomObject(${this.value})`
*   }
* }
*
* const obj = new CustomObject("hello")
* obj[Inspectable.NodeInspectSymbol]() // => "CustomObject(hello)"
* ```
*
* @stability stable
* @category symbols
* @since 2.0.0
*/
const NodeInspectSymbol = /*#__PURE__*/ Symbol.for("nodejs.util.inspect.custom");
/**
* Converts a value to its structured inspection representation.
*
* **When to use**
*
* Use when you need the structured representation of an inspectable value
* without risking unhandled errors.
*
* **Details**
*
* This function applies redaction before extracting data from objects that
* implement `toJSON`, recursively processes arrays, and handles errors
* gracefully. Plain objects are returned unchanged, so the result is not
* guaranteed to be accepted by `JSON.stringify`; it may still contain values
* such as `BigInt`, functions, or circular references.
*
* @see {@link toStringUnknown} for converting unknown values to strings
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const toJson = (input) => {
	try {
		input = redact(input);
		if (hasProperty(input, "toJSON") && isFunction(input["toJSON"]) && input["toJSON"].length === 0) return input.toJSON();
		else if (Array.isArray(input)) return input.map(toJson);
		return input;
	} catch {
		return "[toJSON threw]";
	}
};
/**
* Converts an unknown value to a string for diagnostics.
*
* **When to use**
*
* Use to produce a diagnostic string from a value whose runtime type is unknown.
*
* **Details**
*
* Strings are returned unchanged. Objects are formatted as JSON using the
* provided whitespace setting when possible, and values that cannot be
* formatted are converted with `String`.
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const toStringUnknown = (u, whitespace = 2) => {
	if (typeof u === "string") return u;
	try {
		return typeof u === "object" ? formatJson(u, { space: whitespace }) : format$1(u, { space: whitespace });
	} catch {
		return String(u);
	}
};
/**
* A base prototype object that implements the {@link Inspectable} interface.
*
* **When to use**
*
* Use as a prototype for plain objects that should share standard inspectable behavior.
*
* **Details**
*
* This object provides default implementations for the {@link Inspectable} methods.
* It can be used as a prototype for objects that want to be inspectable,
* or as a mixin to add inspection capabilities to existing objects.
*
* **Example** (Using the base inspectable prototype)
*
* ```ts import.meta.vitest
* import { Inspectable } from "effect"
*
* // Use as prototype
* const myObject = Object.create(Inspectable.BaseProto)
* myObject.name = "example"
* myObject.value = 42
*
* myObject.toString() // => "\"[toJSON threw]\""
*
* // Or extend in a constructor
* function MyClass(this: any, name: string) {
*   this.name = name
* }
* MyClass.prototype = Object.create(Inspectable.BaseProto)
* MyClass.prototype.constructor = MyClass
* ```
*
* @stability stable
* @category prototypes
* @since 2.0.0
*/
const BaseProto = {
	toJSON() {
		return toJson(this);
	},
	[NodeInspectSymbol]() {
		return this.toJSON();
	},
	toString() {
		return format$1(this.toJSON());
	}
};
/**
* Provides an abstract base class that implements the Inspectable interface.
*
* **When to use**
*
* Use as a base class for inspectable objects that define their own JSON representation.
*
* **Details**
*
* This class provides a convenient way to create inspectable objects by extending it.
* Subclasses only need to implement the `toJSON()` method, and they automatically
* get proper `toString()` and Node.js inspection support.
*
* **Example** (Extending the inspectable base class)
*
* ```ts import.meta.vitest
* import { Inspectable } from "effect"
*
* class User extends Inspectable.Class {
*   constructor(
*     public readonly id: number,
*     public readonly name: string,
*     public readonly email: string
*   ) {
*     super()
*   }
*
*   toJSON() {
*     return {
*       _tag: "User",
*       id: this.id,
*       name: this.name,
*       email: this.email
*     }
*   }
* }
*
* const user = new User(1, "Alice", "alice@example.com")
* user.toString() // => "{\"_tag\":\"User\",\"id\":1,\"name\":\"Alice\",\"email\":\"alice@example.com\"}"
* user[Inspectable.NodeInspectSymbol]() // => { _tag: "User", id: 1, name: "Alice", email: "alice@example.com" }
* ```
*
* @stability stable
* @category models
* @since 2.0.0
*/
var Class$1 = class {
	/**
	* Node.js custom inspection method.
	*
	* **When to use**
	*
	* Use to expose the class JSON representation to Node.js inspection.
	*
	* @since 2.0.0
	*/
	[NodeInspectSymbol]() {
		return this.toJSON();
	}
	/**
	* Returns a formatted string representation of this object.
	*
	* **When to use**
	*
	* Use to format the class JSON representation as a string.
	*
	* @since 2.0.0
	*/
	toString() {
		return format$1(this.toJSON());
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/stackTraceLimit.js
/**
* Check if `Error.stackTraceLimit` is writable.
* Returns `false` if the property is frozen, non-writable, or `Error` is non-extensible.
*
* @internal
*/
const isStackTraceLimitWritable = () => {
	const desc = Object.getOwnPropertyDescriptor(Error, "stackTraceLimit");
	if (desc === void 0) return Object.isExtensible(Error);
	return Object.hasOwn(desc, "writable") ? desc.writable === true : desc.set !== void 0;
};
let canWriteStackTraceLimit = /*#__PURE__*/ isStackTraceLimitWritable();
/**
* Get the current `Error.stackTraceLimit` value.
* Returns `undefined` if the property doesn't exist.
*
* @internal
*/
const getStackTraceLimit = () => Error.stackTraceLimit;
/**
* Safely set `Error.stackTraceLimit` if possible, otherwise no-op.
*
* Accepts `undefined` so a value read via {@link getStackTraceLimit} can be
* restored faithfully.
*
* @internal
*/
const setStackTraceLimit = (value) => {
	if (canWriteStackTraceLimit) try {
		Error.stackTraceLimit = value;
	} catch {
		canWriteStackTraceLimit = false;
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Utils.js
/**
* Yields its wrapped value exactly once, then completes with the value sent
* back in.
*
* **When to use**
*
* Use to implement `[Symbol.iterator]()` on Effect-like types so they can be
* `yield*`-ed inside generator functions, such as `Effect.gen` and
* `Option.gen`.
*
* **Details**
*
* The first call to `next()` returns a fresh `{ value: self, done: false }`.
* Every subsequent call returns `{ value: a, done: true }` where `a` is the
* argument passed to `next()`. To keep `yield*` cheap, the completion result
* is the iterator itself rather than a new object, so only the iterator and
* the single yielded result are allocated per `yield*`.
*
* **Example** (Yielding a wrapped value in a generator)
*
* ```ts import.meta.vitest
* import { Utils } from "effect"
*
* const gen = new Utils.SingleShotGen<string, number>("hello")
*
* gen.next(0).value // => "hello"
*
* gen.next(42).value // => 42
* ```
*
* @see {@link Gen} for the type-level signature that relies on `SingleShotGen`
* @stability stable
* @category constructors
* @since 2.0.0
*/
var SingleShotGen = class {
	constructor(self) {
		this.value = self;
		this.done = false;
	}
	/**
	* Yields the stored value once, then completes with the value sent back in.
	*
	* **When to use**
	*
	* Use to advance a `SingleShotGen` through its single yield and completion
	* step.
	*
	* @since 2.0.0
	*/
	next(a) {
		if (this.done) {
			this.value = a;
			return this;
		}
		this.done = true;
		return {
			value: this.value,
			done: false
		};
	}
};
const pickInternalCall = () => {
	const InternalTypeId = "~effect/Utils/internal";
	const standard = { [InternalTypeId]: (body) => {
		return body();
	} };
	const forced = { [InternalTypeId]: (body) => {
		return body();
	} };
	const limit = getStackTraceLimit();
	if (limit === 0) return forced[InternalTypeId];
	let error;
	setStackTraceLimit(2);
	try {
		error = standard[InternalTypeId](() => /* @__PURE__ */ new Error());
	} finally {
		setStackTraceLimit(limit);
	}
	return error.stack?.includes(InternalTypeId) === true ? standard[InternalTypeId] : forced[InternalTypeId];
};
/** @internal */
const internalCall = /*#__PURE__*/ pickInternalCall();

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/core.js
/** @internal */
const EffectTypeId = `~effect/Effect`;
/** @internal */
const ExitTypeId = `~effect/Exit`;
const effectVariance = {
	_A: identity,
	_E: identity,
	_R: identity
};
/** @internal */
const identifier = `${EffectTypeId}/identifier`;
/** @internal */
const args = `${EffectTypeId}/args`;
/** @internal */
const evaluate = `${EffectTypeId}/evaluate`;
/** @internal */
const contA = `${EffectTypeId}/successCont`;
/** @internal */
const contE = `${EffectTypeId}/failureCont`;
/** @internal */
const contAll = `${EffectTypeId}/ensureCont`;
/** @internal */
const Yield = /*#__PURE__*/ Symbol.for("effect/Effect/Yield");
/** @internal */
const PipeInspectableProto = {
	pipe() {
		return pipeArguments(this, arguments);
	},
	toJSON() {
		return { ...this };
	},
	toString() {
		return format$1(this.toJSON(), {
			ignoreToString: true,
			space: 2
		});
	},
	[NodeInspectSymbol]() {
		return this.toJSON();
	}
};
/** @internal */
const StructuralProto = {
	[symbol$1]() {
		return structureKeys(this, ownEnumerableKeys(this));
	},
	[symbol](that) {
		const selfKeys = ownEnumerableKeys(this);
		if (selfKeys.length !== ownEnumerableKeys(that).length) return false;
		for (const key of selfKeys) if (!Object.prototype.propertyIsEnumerable.call(that, key) || !equals$1(this[key], that[key])) return false;
		return true;
	}
};
/** @internal */
const EffectProto = {
	[EffectTypeId]: effectVariance,
	...PipeInspectableProto,
	[Symbol.iterator]() {
		return new SingleShotGen(this);
	}
};
/** @internal */
const isEffect$1 = (u) => hasProperty$1(u, EffectTypeId);
/** @internal */
const isExit$1 = (u) => hasProperty$1(u, ExitTypeId);
/** @internal */
const CauseTypeId = "~effect/Cause";
/** @internal */
const CauseReasonTypeId = "~effect/Cause/Reason";
/** @internal */
const isCause$1 = (self) => hasProperty$1(self, CauseTypeId);
/** @internal */
var CauseImpl = class {
	constructor(failures) {
		this[CauseTypeId] = CauseTypeId;
		this.reasons = failures;
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
	toJSON() {
		return {
			_id: "Cause",
			reasons: this.reasons.map((f) => f.toJSON())
		};
	}
	toString() {
		return `Cause(${format$1(this.reasons)})`;
	}
	[NodeInspectSymbol]() {
		return this.toJSON();
	}
	[symbol](that) {
		return isCause$1(that) && this.reasons.length === that.reasons.length && this.reasons.every((e, i) => equals$1(e, that.reasons[i]));
	}
	[symbol$1]() {
		return array(this.reasons);
	}
};
const annotationsMap = /*#__PURE__*/ new WeakMap();
const annotateReasonMap = (reason, annotations, options) => {
	if (annotations.size === 0) return reason;
	const overwrite = options?.overwrite === true;
	const newAnnotations = new Map(reason.annotations);
	for (const [key, value] of annotations) if (overwrite || !newAnnotations.has(key)) newAnnotations.set(key, value);
	if (!overwrite && newAnnotations.size === reason.annotations.size) return reason;
	const self = Object.assign(Object.create(Object.getPrototypeOf(reason)), reason);
	self.annotations = newAnnotations;
	return self;
};
/** @internal */
var ReasonBase = class {
	constructor(_tag, annotations, originalError) {
		if (annotations !== constEmptyAnnotations && typeof originalError === "object" && originalError !== null && annotations.size > 0) {
			const prevAnnotations = annotationsMap.get(originalError);
			if (prevAnnotations) annotations = new Map([...prevAnnotations, ...annotations]);
			annotationsMap.set(originalError, annotations);
		}
		this[CauseReasonTypeId] = CauseReasonTypeId;
		this.annotations = annotations;
		this._tag = _tag;
	}
	annotate(annotations, options) {
		return annotateReasonMap(this, annotations.mapUnsafe, options);
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
	[NodeInspectSymbol]() {
		return this.toString();
	}
};
/** @internal */
const constEmptyAnnotations = /*#__PURE__*/ new Map();
/** @internal */
var Fail = class extends ReasonBase {
	constructor(error, annotations = constEmptyAnnotations) {
		super("Fail", annotations, error);
		this.error = error;
	}
	toString() {
		return `Fail(${format$1(this.error)})`;
	}
	toJSON() {
		return {
			_tag: "Fail",
			error: this.error
		};
	}
	[symbol](that) {
		return isFailReason$1(that) && equals$1(this.error, that.error) && equals$1(this.annotations, that.annotations);
	}
	[symbol$1]() {
		const error = hash(this.error);
		return combine$3(combine$3(hash(this.annotations), error), string(this._tag));
	}
};
/** @internal */
const causeFromReasons = (reasons) => new CauseImpl(reasons);
const dedupeReasons = (self, that) => {
	const buckets = /* @__PURE__ */ new Map();
	const out = [];
	for (const reason of self.concat(that)) {
		const hash$6 = hash(reason);
		const bucket = buckets.get(hash$6);
		if (bucket === void 0) buckets.set(hash$6, [reason]);
		else if (bucket.some((previous) => equals$1(previous, reason))) continue;
		else bucket.push(reason);
		out.push(reason);
	}
	return out;
};
/** @internal */
const causeCombine = /*#__PURE__*/ dual(2, (self, that) => {
	if (self.reasons.length === 0) return that;
	else if (that.reasons.length === 0) return self;
	const reasons = dedupeReasons(self.reasons, that.reasons);
	return reasons.length === self.reasons.length && reasons.every((reason, i) => reason === self.reasons[i]) ? self : new CauseImpl(reasons);
});
/**
* Appends the interrupts from `interrupts` that `self` does not contain yet.
* Unlike `causeCombine`, it never calls hash or equality methods, which can be
* user-defined, random, or throwing.
*
* @internal
*/
const causeAddInterrupts = (self, interrupts) => {
	const reasons = self.reasons.slice();
	for (const reason of interrupts.reasons) if (isInterruptReason$1(reason) && !reasons.some((r) => isInterruptReason$1(r) && r.fiberId === reason.fiberId && r.annotations === reason.annotations)) reasons.push(reason);
	return reasons.length === self.reasons.length ? self : new CauseImpl(reasons);
};
/** @internal */
const causeEmpty = /*#__PURE__*/ new CauseImpl([]);
/** @internal */
const causeFail = (error) => new CauseImpl([new Fail(error)]);
/** @internal */
var Die = class extends ReasonBase {
	constructor(defect, annotations = constEmptyAnnotations) {
		super("Die", annotations, defect);
		this.defect = defect;
	}
	toString() {
		return `Die(${format$1(this.defect)})`;
	}
	toJSON() {
		return {
			_tag: "Die",
			defect: this.defect
		};
	}
	[symbol](that) {
		return isDieReason$1(that) && equals$1(this.defect, that.defect) && equals$1(this.annotations, that.annotations);
	}
	[symbol$1]() {
		const defect = hash(this.defect);
		return combine$3(combine$3(hash(this.annotations), defect), string(this._tag));
	}
};
/** @internal */
const causeDie = (defect) => new CauseImpl([new Die(defect)]);
/**
* Data-first `causeAnnotate` taking a plain annotation map, so the fiber
* runtime does not pull in `Function.dual` or wrap maps in a `Context`.
*
* @internal
*/
const causeAnnotateMap = (self, annotations, options) => {
	if (annotations.size === 0) return self;
	return new CauseImpl(self.reasons.map((f) => annotateReasonMap(f, annotations, options)));
};
/** @internal */
const isFailReason$1 = (self) => self._tag === "Fail";
/** @internal */
const isDieReason$1 = (self) => self._tag === "Die";
/** @internal */
const isInterruptReason$1 = (self) => self._tag === "Interrupt";
function defaultEvaluate(_fiber) {
	return exitDie(`Effect.evaluate: Not implemented`);
}
/** @internal */
const makePrimitiveProto = (options) => ({
	...EffectProto,
	toJSON() {
		return {
			_id: "Effect",
			op: this[identifier],
			..."~effect/Effect/args" in this ? { args: this[args] } : void 0
		};
	},
	[identifier]: options.op,
	[evaluate]: options["~effect/Effect/evaluate"] ?? defaultEvaluate,
	[contA]: options[contA],
	[contE]: options[contE],
	[contAll]: options[contAll]
});
/** @internal */
const makePrimitive = (options) => {
	const Proto = makePrimitiveProto(options);
	const PrimitiveImpl = function(value) {
		this[args] = value;
	};
	PrimitiveImpl.prototype = Proto;
	return function(value) {
		return new PrimitiveImpl(value);
	};
};
/** @internal */
const makeExit = (options) => {
	const opHash = string(options.op);
	const Proto = {
		[ExitTypeId]: ExitTypeId,
		_tag: options.op,
		get [options.prop]() {
			return this[args];
		},
		...EffectProto,
		[identifier]: options.op,
		[evaluate]: options[evaluate],
		toString() {
			return `${options.op}(${format$1(this[args])})`;
		},
		toJSON() {
			return {
				_id: "Exit",
				_tag: options.op,
				[options.prop]: this[args]
			};
		},
		[symbol](that) {
			return isExit$1(that) && that._tag === this._tag && equals$1(this["~effect/Effect/args"], that["~effect/Effect/args"]);
		},
		[symbol$1]() {
			return combine$3(opHash, hash(this[args]));
		}
	};
	const ExitPrimitive = function(value) {
		this[args] = value;
	};
	ExitPrimitive.prototype = Proto;
	return function(value) {
		return new ExitPrimitive(value);
	};
};
/** @internal */
const exitSucceed = /*#__PURE__*/ makeExit({
	op: "Success",
	prop: "value",
	[evaluate](fiber) {
		const cont = fiber.getCont(contA);
		return cont ? cont[contA](this[args], fiber, this) : fiber.yieldWith(this);
	}
});
/** @internal */
const StackTraceKey = "effect/Cause/StackTrace";
/** @internal */
const InterruptorStackTrace = { key: "effect/Cause/InterruptorStackTrace" };
const needsStackFrame = (cause) => {
	for (let i = 0; i < cause.reasons.length; i++) if (!cause.reasons[i].annotations.has("effect/Cause/StackTrace")) return true;
	return false;
};
/** @internal */
const exitFailCause = /*#__PURE__*/ makeExit({
	op: "Failure",
	prop: "cause",
	[evaluate](fiber) {
		let cause = this[args];
		let annotated = false;
		if (fiber.cache.stackFrame && needsStackFrame(cause)) {
			cause = causeAnnotateMap(cause, /* @__PURE__ */ new Map([[StackTraceKey, fiber.cache.stackFrame]]));
			annotated = true;
		}
		let cont = fiber.getCont(contE);
		const interruptedCause = fiber._interruptedCause;
		if (interruptedCause && fiber.interruptible) {
			let skippedHandler = false;
			while (cont && fiber.interruptible) {
				skippedHandler ||= identifier in cont;
				cont = fiber.getCont(contE);
			}
			if (skippedHandler) cause = causeFromReasons(cause.reasons.filter((reason) => reason._tag !== "Fail"));
			cause = causeAddInterrupts(cause, interruptedCause);
			annotated = true;
		}
		return cont ? cont[contE](cause, fiber, annotated ? void 0 : this) : fiber.yieldWith(annotated ? exitFailCause(cause) : this);
	}
});
/** @internal */
const exitFail = (e) => exitFailCause(causeFail(e));
/** @internal */
const exitDie = (defect) => exitFailCause(causeDie(defect));
/** @internal */
const withFiber$1 = /*#__PURE__*/ makePrimitive({
	op: "WithFiber",
	[evaluate](fiber) {
		return this[args](fiber);
	}
});
/**
* Accesses the current fiber to compute a value without a separate `succeed`
* operation.
*
* @internal
*/
const withFiberSucceed$1 = /*#__PURE__*/ makePrimitive({
	op: "WithFiberSucceed",
	[evaluate](fiber) {
		const value = this[args](fiber);
		const cont = fiber.getCont(contA);
		return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
	}
});
/** @internal */
const YieldableError = /*#__PURE__*/ function() {
	class YieldableError extends globalThis.Error {}
	const proto = /*#__PURE__*/ makePrimitiveProto({
		op: "YieldableError",
		[evaluate]() {
			return exitFail(this);
		}
	});
	delete proto.toString;
	Object.assign(YieldableError.prototype, proto);
	return YieldableError;
}();
/** @internal */
const Error$2 = /*#__PURE__*/ function() {
	const plainArgsSymbol = /*#__PURE__*/ Symbol.for("effect/Data/Error/plainArgs");
	return class Base extends YieldableError {
		constructor(args) {
			super(args?.message, args?.cause ? { cause: args.cause } : void 0);
			if (args) {
				assignProperties(this, args);
				Object.defineProperty(this, plainArgsSymbol, {
					value: args,
					enumerable: false
				});
			}
		}
		toJSON() {
			return {
				...this[plainArgsSymbol],
				...this
			};
		}
	};
}();
/** @internal */
const TaggedError$1 = (tag) => {
	class Base extends Error$2 {
		_tag = tag;
	}
	Base.prototype.name = tag;
	return Base;
};
/** @internal */
const NoSuchElementErrorTypeId = "~effect/Cause/NoSuchElementError";
/** @internal */
const isNoSuchElementError = (u) => hasProperty$1(u, NoSuchElementErrorTypeId);
/** @internal */
var NoSuchElementError$1 = class extends (/*#__PURE__*/ TaggedError$1("NoSuchElementError")) {
	[NoSuchElementErrorTypeId] = NoSuchElementErrorTypeId;
	constructor(message) {
		super({ message });
	}
};
/** @internal */
const DoneTypeId = "~effect/Cause/Done";
/** @internal */
const isDone$2 = (u) => hasProperty$1(u, DoneTypeId);
const DoneVoid = {
	[DoneTypeId]: DoneTypeId,
	_tag: "Done",
	value: void 0
};
/** @internal */
const Done$1 = (value) => {
	if (value === void 0) return DoneVoid;
	return {
		[DoneTypeId]: DoneTypeId,
		_tag: "Done",
		value
	};
};
const doneVoid = /*#__PURE__*/ exitFail(DoneVoid);
/** @internal */
const done$2 = (value) => {
	if (value === void 0) return doneVoid;
	return exitFail(Done$1(value));
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Effectable.js
/**
* Create a low-level `Effect` prototype.
*
* **When to use**
*
* Use when you need to create a custom Effect-like value without extending a
* class, by providing a label and an evaluate function that receives the
* current fiber.
*
* **Details**
*
* When the effect is evaluated, it calls `evaluate` with the current fiber.
*
* @see {@link Class} for a class-based approach to defining custom Effect values
* @see {@link Mixin} for wrapping an existing class constructor
*
* @stability stable
* @category prototypes
* @since 4.0.0
*/
const Prototype = (options) => makePrimitiveProto({
	op: options.label,
	[evaluate]: options.evaluate
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/fiberCachedKeys.js
/**
* Reading cached services by key lets bundlers drop unused service constructors.
*/
/** @internal */
const SchedulerKey = "effect/Scheduler";
/** @internal */
const MaxOpsBeforeYieldKey = "effect/Scheduler/MaxOpsBeforeYield";
/** @internal */
const PreventSchedulerYieldKey = "effect/Scheduler/PreventSchedulerYield";
/** @internal */
const TracerKey$1 = "effect/Tracer";
/** @internal */
const ParentSpanKey$1 = "effect/Tracer/ParentSpan";
/** @internal */
const TracerEnabledKey = "effect/References/TracerEnabled";
/** @internal */
const CurrentStackFrameKey = "effect/References/CurrentStackFrame";
/** @internal */
const CurrentLogLevelKey = "effect/References/CurrentLogLevel";
/** @internal */
const MinimumLogLevelKey = "effect/References/MinimumLogLevel";
/** @internal */
const FiberRuntimeMetricsKey = "effect/Metric/FiberRuntimeMetrics";
/** @internal */
const SupervisorKey = "effect/Supervisor";
/** @internal */
const defaultMaxOpsBeforeYield = 2048;
/** @internal */
const defaultCurrentLogLevel = "Info";
/** @internal */
const defaultMinimumLogLevel = "Info";
/**
* Constrains fiber cache reads to registered keys. `tracerContext` is derived
* from `tracer`, not read from the context.
*
* @internal
*/
const runtimeKeys = [
	SchedulerKey,
	TracerKey$1,
	TracerEnabledKey,
	ParentSpanKey$1,
	CurrentLogLevelKey,
	MinimumLogLevelKey,
	CurrentStackFrameKey,
	FiberRuntimeMetricsKey,
	SupervisorKey,
	MaxOpsBeforeYieldKey,
	PreventSchedulerYieldKey
];
/**
* Pre-register runtime keys so cache invalidation survives tree-shaking of
* their service constructors. `fiberCached: true` registers additional keys.
*
* @internal
*/
const fiberCachedKeys = /*#__PURE__*/ new Set(runtimeKeys);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Combiner.js
/**
* Creates a `Combiner` from a binary function.
*
* **When to use**
*
* Use when you have a custom combining operation that is not covered by
* the built-in constructors (`min`, `max`, `first`, `last`, `constant`).
*
* **Details**
*
* The returned combiner's `combine` method delegates to the provided function.
* Any purity, associativity, or mutation behavior comes from that function.
*
* **Example** (Multiplying numbers)
*
* ```ts import.meta.vitest
* import { Combiner } from "effect"
*
* const Product = Combiner.make<number>((self, that) => self * that)
*
* Product.combine(3, 5) // => 15
* ```
*
* @see {@link Combiner} – the interface this creates
* @stability stable
* @category constructors
* @since 4.0.0
*/
function make$8(combine) {
	return { combine };
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Reducer.js
/**
* Reusable strategies for reducing many values into one value. A `Reducer<A>`
* extends `Combiner.Combiner` with an `initialValue` for empty collections and
* a `combineAll` method for folding an entire iterable. This module provides a
* constructor for reducers and a helper for reversing the order in which values
* are combined.
*
* @stability stable
* @since 4.0.0
*/
/**
* Creates a `Reducer` from a `combine` function and an `initialValue`.
*
* **When to use**
*
* Use when you have a custom reducing operation not covered by a pre-built reducer.
* - You want to provide an optimized `combineAll` (e.g. short-circuiting on
*   a known absorbing element like `0` for multiplication).
*
* **Details**
*
* - If `combineAll` is omitted, a default left-to-right fold starting from
*   `initialValue` is used.
* - If `combineAll` is provided, it completely replaces the default fold.
*
* **Example** (Multiplying with short-circuit)
*
* ```ts import.meta.vitest
* import { Reducer } from "effect"
*
* const Product = Reducer.make<number>(
*   (a, b) => a * b,
*   1,
*   (collection) => {
*     let acc = 1
*     for (const n of collection) {
*       if (n === 0) return 0
*       acc *= n
*     }
*     return acc
*   }
* )
*
* Product.combineAll([2, 3, 4]) // => 24
* Product.combineAll([2, 0, 4]) // => 0
* ```
*
* @see {@link Reducer} – the interface this creates
* @see {@link flip} – reverse the argument order
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function make$7(combine, initialValue, combineAll) {
	return {
		combine,
		initialValue,
		combineAll: combineAll ?? ((collection) => {
			let out = initialValue;
			for (const value of collection) out = combine(out, value);
			return out;
		})
	};
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Equivalence.js
/**
* Creates a custom equivalence relation with an optimized reference equality check.
*
* **When to use**
*
* Use when you need an equality rule that the built-in instances and input
* mapping helpers cannot express, and you can provide a law-abiding comparison.
*
* **Details**
*
* The returned equivalence first checks reference equality (`===`) for
* performance. If the values are not the same reference, it falls back to the
* provided equivalence function, which must satisfy reflexive, symmetric, and
* transitive properties.
*
* **Example** (Case-insensitive string equivalence)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const caseInsensitive = Equivalence.make<string>((a, b) =>
*   a.toLowerCase() === b.toLowerCase()
* )
*
* caseInsensitive("Hello", "HELLO") // => true
* caseInsensitive("foo", "bar") // => false
*
* // Same reference optimization
* const str = "test"
* caseInsensitive(str, str) // => true
* ```
*
* **Example** (Comparing numbers with tolerance)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const tolerance = Equivalence.make<number>((a, b) => Math.abs(a - b) < 0.0001)
*
* tolerance(1.0, 1.001) // => false
* tolerance(1.0, 1.00001) // => true
* ```
*
* @see {@link strictEqual}
* @see {@link mapInput}
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$6 = (isEquivalent) => (self, that) => self === that || isEquivalent(self, that);
const isStrictEquivalent = (x, y) => x === y;
/**
* Creates an equivalence relation that uses strict equality (`===`) to compare values.
*
* **When to use**
*
* Use when you need strict equality (`===`) as the comparison.
*
* **Details**
*
* Uses JavaScript's strict equality operator (`===`). Primitives compare by
* value. Objects compare by reference, so only the same object instance is
* equivalent. Use this as a building block for more complex equivalences via
* `mapInput` or `combine`.
*
* **Gotchas**
*
* `NaN !== NaN`, so `NaN` values are never considered equivalent.
*
* **Example** (Comparing primitive types)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const strictEq = Equivalence.strictEqual<number>()
*
* strictEq(1, 1) // => true
* strictEq(1, 2) // => false
* strictEq(NaN, NaN) // => false
* ```
*
* **Example** (Comparing objects by reference)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const obj = { value: 42 }
* const strictObjEq = Equivalence.strictEqual<typeof obj>()
*
* strictObjEq(obj, obj) // => true
* strictObjEq(obj, { value: 42 }) // => false
* ```
*
* @see {@link make}
* @see `Equal` for structural equality
* @stability stable
* @category constructors
* @since 4.0.0
*/
const strictEqual = () => isStrictEquivalent;
/**
* Creates an equivalence for tuples with heterogeneous element types.
*
* **When to use**
*
* Use when you need an `Equivalence` for fixed-length tuples with per-position
* equivalences.
*
* **Details**
*
* Tuples must have the same length; different lengths are never equivalent.
* Each equivalence is applied to the corresponding element position. The result
* returns `true` only if all elements are equivalent according to their
* respective equivalences, and it also satisfies reflexive, symmetric, and
* transitive properties.
*
* **Example** (Comparing homogeneous tuples)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const stringTupleEq = Equivalence.Tuple([
*   Equivalence.strictEqual<string>(),
*   Equivalence.strictEqual<string>(),
*   Equivalence.strictEqual<string>()
* ])
*
* const tuple1 = ["hello", "world", "test"] as const
* const tuple2 = ["hello", "world", "test"] as const
* const tuple3 = ["hello", "world", "different"] as const
*
* stringTupleEq(tuple1, tuple2) // => true
* stringTupleEq(tuple1, tuple3) // => false
* ```
*
* **Example** (Comparing tuples with custom equivalences)
*
* ```ts import.meta.vitest
* import { Equivalence } from "effect"
*
* const caseInsensitive = Equivalence.mapInput(
*   Equivalence.strictEqual<string>(),
*   (s: string) => s.toLowerCase()
* )
*
* const customTupleEq = Equivalence.Tuple([
*   caseInsensitive,
*   caseInsensitive,
*   caseInsensitive
* ])
*
* customTupleEq(["Hello", "World", "Test"], ["HELLO", "WORLD", "TEST"]) // => true
* ```
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
function Tuple(elements) {
	return make$6((self, that) => {
		if (self.length !== that.length) return false;
		for (let i = 0; i < self.length; i++) if (!elements[i](self[i], that[i])) return false;
		return true;
	});
}
/**
* @since 4.0.0
*/
function Array_(item) {
	return make$6((self, that) => {
		if (self.length !== that.length) return false;
		for (let i = 0; i < self.length; i++) if (!item(self[i], that[i])) return false;
		return true;
	});
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/doNotation.js
/** @internal */
const let_$3 = (map) => dual(3, (self, name, f) => map(self, (a) => ({
	...a,
	[name]: f(a)
})));
/** @internal */
const bindTo$3 = (map) => dual(2, (self, name) => map(self, (a) => ({ [name]: a })));
/** @internal */
const bind$3 = (map, flatMap) => dual(3, (self, name, f) => flatMap(self, (a) => map(f(a), (b) => ({
	...a,
	[name]: b
}))));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/option.js
/**
* @since 2.0.0
*/
const TypeId$10 = "~effect/Option";
const CommonProto$1 = {
	[TypeId$10]: { _A: (_) => _ },
	...PipeInspectableProto,
	[Symbol.iterator]() {
		return new SingleShotGen(this);
	}
};
const SomeProto = /*#__PURE__*/ Object.defineProperty(/*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(CommonProto$1), {
	_tag: "Some",
	_op: "Some",
	[symbol](that) {
		return isOption$1(that) && isSome$1(that) && equals$1(this.value, that.value);
	},
	[symbol$1]() {
		return combine$2(hash(this._tag))(hash(this.value));
	},
	toString() {
		return `some(${format$1(this.value)})`;
	},
	toJSON() {
		return {
			_id: "Option",
			_tag: this._tag,
			value: toJson(this.value)
		};
	}
}), "valueOrUndefined", { get() {
	return this.value;
} });
const NoneHash = /*#__PURE__*/ hash("None");
const NoneProto = /*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(CommonProto$1), {
	_tag: "None",
	_op: "None",
	valueOrUndefined: void 0,
	[symbol](that) {
		return isOption$1(that) && isNone$1(that);
	},
	[symbol$1]() {
		return NoneHash;
	},
	toString() {
		return `none()`;
	},
	toJSON() {
		return {
			_id: "Option",
			_tag: this._tag
		};
	}
});
/** @internal */
const isOption$1 = (input) => hasProperty(input, TypeId$10);
/** @internal */
const isNone$1 = (fa) => fa._tag === "None";
/** @internal */
const isSome$1 = (fa) => fa._tag === "Some";
/** @internal */
const none$1 = /*#__PURE__*/ Object.create(NoneProto);
/** @internal */
const SomeImpl = function(value) {
	this.value = value;
};
SomeImpl.prototype = SomeProto;
/** @internal */
const some$1 = (value) => new SomeImpl(value);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/result.js
const TypeId$9 = "~effect/Result";
const CommonProto = {
	[TypeId$9]: {
		/* v8 ignore next 2 */
		_A: (_) => _,
		_E: (_) => _
	},
	...PipeInspectableProto,
	[Symbol.iterator]() {
		return new SingleShotGen(this);
	}
};
const SuccessProto = /*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(CommonProto), {
	_tag: "Success",
	_op: "Success",
	[symbol](that) {
		return isResult(that) && isSuccess$4(that) && equals$1(this.success, that.success);
	},
	[symbol$1]() {
		return combine$2(hash(this._tag))(hash(this.success));
	},
	toString() {
		return `success(${format$1(this.success)})`;
	},
	toJSON() {
		return {
			_id: "Result",
			_tag: this._tag,
			success: toJson(this.success)
		};
	}
});
const FailureProto = /*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(CommonProto), {
	_tag: "Failure",
	_op: "Failure",
	[symbol](that) {
		return isResult(that) && isFailure$4(that) && equals$1(this.failure, that.failure);
	},
	[symbol$1]() {
		return combine$2(hash(this._tag))(hash(this.failure));
	},
	toString() {
		return `failure(${format$1(this.failure)})`;
	},
	toJSON() {
		return {
			_id: "Result",
			_tag: this._tag,
			failure: toJson(this.failure)
		};
	}
});
/** @internal */
const isResult = (input) => hasProperty(input, TypeId$9);
/** @internal */
const isFailure$4 = (result) => result._tag === "Failure";
/** @internal */
const isSuccess$4 = (result) => result._tag === "Success";
/** @internal */
const FailureImpl = function(failure) {
	this.failure = failure;
};
FailureImpl.prototype = FailureProto;
/** @internal */
const fail$6 = (failure) => new FailureImpl(failure);
/** @internal */
const SuccessImpl = function(success) {
	this.success = success;
};
SuccessImpl.prototype = SuccessProto;
/** @internal */
const succeed$6 = (success) => new SuccessImpl(success);
/** @internal */
const getFailure$1 = (self) => isSuccess$4(self) ? none$1 : some$1(self.failure);
/** @internal */
const getSuccess$1 = (self) => isFailure$4(self) ? none$1 : some$1(self.success);
/** @internal */
const fromOption$3 = /*#__PURE__*/ dual(2, (self, onNone) => isNone$1(self) ? fail$6(onNone()) : succeed$6(self.value));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Order.js
/**
* Defines comparison functions for ordered values.
*
* An `Order<A>` compares two `A` values and returns whether the first is less
* than, equal to, or greater than the second. Orders are used for sorting,
* choosing minimum or maximum values, checking ranges, and building ordered data
* structures. This module includes built-in orders, constructors for custom
* orders, tools for reversing and combining comparisons, tuple and struct
* helpers, comparison predicates, clamping, and reducer support.
*
* @stability stable
* @since 2.0.0
*/
/**
* Creates a new `Order` instance from a comparison function.
*
* **When to use**
*
* Use when you need a sorting rule not covered by the built-in orders or input
* mapping helpers, and you can provide a total comparison.
*
* **Details**
*
* Uses reference equality (`===`) as a shortcut: if `self === that`, it returns
* `0` without calling the comparison function. The comparison function should
* return `-1`, `0`, or `1`, and the returned order satisfies total ordering
* laws when the comparison function does.
*
* **Example** (Creating an Order)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const byAge = Order.make<{ name: string; age: number }>((self, that) => {
*   if (self.age < that.age) return -1
*   if (self.age > that.age) return 1
*   return 0
* })
*
* byAge({ name: "Alice", age: 30 }, { name: "Bob", age: 25 }) // => 1
* byAge({ name: "Alice", age: 25 }, { name: "Bob", age: 30 }) // => -1
* ```
*
* @see {@link mapInput} to transform an order by mapping the input type
* @see {@link combine} to combine multiple orders
* @stability stable
* @category constructors
* @since 2.0.0
*/
function make$5(compare) {
	return (self, that) => self === that ? 0 : compare(self, that);
}
/**
* Order instance for strings that compares them lexicographically using JavaScript's `<` operator.
*
* **When to use**
*
* Use when you need lexicographic string ordering.
*
* **Details**
*
* Uses lexicographic dictionary ordering. The empty string is less than any
* non-empty string, and comparisons are case-sensitive.
*
* **Example** (Ordering strings)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* Order.String("apple", "banana") // => -1
* Order.String("banana", "apple") // => 1
* Order.String("apple", "apple") // => 0
* ```
*
* @see {@link mapInput} to compare objects by a string property
* @see {@link Struct} to combine with other orders for struct comparison
* @stability stable
* @category instances
* @since 4.0.0
*/
const String$1 = /*#__PURE__*/ make$5((self, that) => self < that ? -1 : 1);
/**
* Order instance for numbers that compares them numerically.
*
* **When to use**
*
* Use when you need numeric ordering for numbers.
*
* **Details**
*
* `0` is considered equal to `-0`. All `NaN` values are considered equal to
* each other, and any `NaN` is considered less than any non-`NaN` number. All
* other values use standard numeric comparison.
*
* **Example** (Ordering numbers)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* Order.Number(1, 1) // => 0
* Order.Number(1, 2) // => -1
* Order.Number(2, 1) // => 1
*
* Order.Number(0, -0) // => 0
* Order.Number(NaN, 1) // => -1
* ```
*
* @see {@link mapInput} to compare objects by a number property
* @see {@link BigInt} for bigint comparisons
* @stability stable
* @category instances
* @since 4.0.0
*/
const Number$1 = /*#__PURE__*/ make$5((self, that) => {
	if (globalThis.Number.isNaN(self) && globalThis.Number.isNaN(that)) return 0;
	if (globalThis.Number.isNaN(self)) return -1;
	if (globalThis.Number.isNaN(that)) return 1;
	return self < that ? -1 : 1;
});
/**
* Order instance for bigints that compares them numerically.
*
* **When to use**
*
* Use when you need numeric ordering for `bigint` values.
*
* **Details**
*
* Uses standard numeric comparison for bigint values and handles arbitrarily
* large integers.
*
* **Example** (Ordering BigInts)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* Order.BigInt(1n, 2n) // => -1
* Order.BigInt(2n, 1n) // => 1
* Order.BigInt(1n, 1n) // => 0
* ```
*
* @see {@link Number} for regular number comparisons
* @see {@link mapInput} to compare objects by a bigint property
* @stability stable
* @category instances
* @since 4.0.0
*/
const BigInt$1 = /*#__PURE__*/ make$5((self, that) => self < that ? -1 : 1);
/**
* Combines two `Order` instances to create a new `Order` that first compares using the first `Order`,
* and if the values are equal, then compares using the second `Order`.
*
* **When to use**
*
* Use when you need tie-breaking with exactly two orders.
*
* **Details**
*
* First applies the first order. If the result is non-zero, that result is
* returned; otherwise, the second order is applied. The result is the first
* non-zero comparison result, or `0` if both orders return `0`.
*
* **Example** (Combining two Orders)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const byAge = Order.mapInput(
*   Order.Number,
*   (person: { name: string; age: number }) => person.age
* )
* const byName = Order.mapInput(
*   Order.String,
*   (person: { name: string; age: number }) => person.name
* )
* const byAgeAndName = Order.combine(byAge, byName)
*
* const person1 = { name: "Alice", age: 30 }
* const person2 = { name: "Bob", age: 30 }
* const person3 = { name: "Charlie", age: 25 }
*
* byAgeAndName(person1, person2) // => -1
* byAgeAndName(person1, person3) // => 1
* ```
*
* @see {@link combineAll} to combine multiple orders from a collection
* @see {@link mapInput} to transform orders to work with different types
* @stability stable
* @category combining
* @since 2.0.0
*/
const combine$1 = /*#__PURE__*/ dual(2, (self, that) => make$5((a1, a2) => {
	const out = self(a1, a2);
	if (out !== 0) return out;
	return that(a1, a2);
}));
/**
* Transforms an `Order` on type `A` into an `Order` on type `B` by providing a function that
* maps values of type `B` to values of type `A`.
*
* **When to use**
*
* Use when you need to adapt an `Order` to compare a larger value by one
* derived property.
*
* **Details**
*
* Applies the mapping function to both values before comparison. The mapping
* function should be pure and not have side effects so the ordering properties
* of the original order are preserved.
*
* **Example** (Mapping Input)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const byLength = Order.mapInput(Order.Number, (s: string) => s.length)
*
* byLength("a", "bb") // => -1
* byLength("bb", "a") // => 1
* byLength("aa", "bb") // => 0
* ```
*
* @see {@link combine} to combine mapped orders for multi-criteria comparison
* @see {@link Struct} to create orders for structs with multiple fields
* @stability stable
* @category mapping
* @since 2.0.0
*/
const mapInput = /*#__PURE__*/ dual(2, (self, f) => make$5((b1, b2) => self(f(b1), f(b2))));
/**
* Checks whether one value is strictly less than another according to the given order.
*
* **When to use**
*
* Use when you need a boolean less-than predicate using an `Order`.
*
* **Details**
*
* Returns `true` if the order returns `-1`, meaning the first value is less
* than the second. Equal or greater values return `false`.
*
* **Example** (Checking less-than comparisons)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const isLessThanNumber = Order.isLessThan(Order.Number)
*
* isLessThanNumber(1, 2) // => true
* isLessThanNumber(2, 1) // => false
* isLessThanNumber(1, 1) // => false
* ```
*
* @see {@link isLessThanOrEqualTo} for non-strict less than or equal
* @see {@link isGreaterThan} for strict greater than
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isLessThan = (O) => dual(2, (self, that) => O(self, that) === -1);
/**
* Checks whether one value is strictly greater than another according to the given order.
*
* **When to use**
*
* Use when you need a boolean greater-than predicate using an `Order`.
*
* **Details**
*
* Returns `true` if the order returns `1`, meaning the first value is greater
* than the second. Equal or lesser values return `false`.
*
* **Example** (Checking greater-than comparisons)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const isGreaterThanNumber = Order.isGreaterThan(Order.Number)
*
* isGreaterThanNumber(2, 1) // => true
* isGreaterThanNumber(1, 2) // => false
* isGreaterThanNumber(1, 1) // => false
* ```
*
* @see {@link isGreaterThanOrEqualTo} for non-strict greater than or equal
* @see {@link isLessThan} for strict less than
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isGreaterThan = (O) => dual(2, (self, that) => O(self, that) === 1);
/**
* Checks whether one value is less than or equal to another according to the given order.
*
* **When to use**
*
* Use when you need a boolean less-than-or-equal predicate using an `Order`.
*
* **Details**
*
* Returns `true` if the order returns `-1` or `0`, and returns `false` only if
* the order returns `1`.
*
* **Example** (Checking less-than-or-equal comparisons)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const isLessThanOrEqualToNumber = Order.isLessThanOrEqualTo(Order.Number)
*
* isLessThanOrEqualToNumber(1, 2) // => true
* isLessThanOrEqualToNumber(1, 1) // => true
* isLessThanOrEqualToNumber(2, 1) // => false
* ```
*
* @see {@link isLessThan} for strict less than
* @see {@link isGreaterThan} for strict greater than
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isLessThanOrEqualTo$1 = (O) => dual(2, (self, that) => O(self, that) !== 1);
/**
* Checks whether one value is greater than or equal to another according to the given order.
*
* **When to use**
*
* Use when you need a boolean greater-than-or-equal predicate using an
* `Order`.
*
* **Details**
*
* Returns `true` if the order returns `1` or `0`, and returns `false` only if
* the order returns `-1`.
*
* **Example** (Checking greater-than-or-equal comparisons)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const isGreaterThanOrEqualToNumber = Order.isGreaterThanOrEqualTo(Order.Number)
*
* isGreaterThanOrEqualToNumber(2, 1) // => true
* isGreaterThanOrEqualToNumber(1, 1) // => true
* isGreaterThanOrEqualToNumber(1, 2) // => false
* ```
*
* @see {@link isGreaterThan} for strict greater than
* @see {@link isLessThanOrEqualTo} for less than or equal
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isGreaterThanOrEqualTo$1 = (O) => dual(2, (self, that) => O(self, that) !== -1);
/**
* Returns the maximum of two values according to the given order. If they are equal, returns the first argument.
*
* **When to use**
*
* Use when you need to select the larger of two values according to an
* `Order`.
*
* **Details**
*
* Returns the value that compares as greater than or equal to the other value.
* If values are equal, the first argument is returned.
*
* **Example** (Selecting the maximum value)
*
* ```ts import.meta.vitest
* import { Order } from "effect"
*
* const maxNumber = Order.max(Order.Number)
*
* maxNumber(1, 2) // => 2
* maxNumber(2, 1) // => 2
* maxNumber(1, 1) // => 1
* ```
*
* @see {@link min} for the minimum of two values
* @see {@link clamp} to clamp a value between min and max
* @stability stable
* @category comparisons
* @since 2.0.0
*/
const max$1 = (O) => dual(2, (self, that) => self === that || O(self, that) > -1 ? self : that);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Option.js
/**
* Models a value that may be present or absent.
*
* An `Option<A>` is `Some<A>` when a value is available and `None` when it is
* not. This lets code handle missing values explicitly instead of relying on
* `null` or `undefined`. The module includes helpers for creating, checking,
* transforming, combining, and extracting optional values, plus conversions to
* and from common nullable or result-like shapes. It also includes `Option.gen`
* for writing small generator-based computations that stop at the first `None`.
*
* @stability stable
* @since 2.0.0
*/
var Option_exports = /* @__PURE__ */ __exportAll({
	Do: () => Do$2,
	all: () => all$3,
	andThen: () => andThen$2,
	as: () => as$2,
	asVoid: () => asVoid$2,
	bind: () => bind$2,
	bindTo: () => bindTo$2,
	composeK: () => composeK,
	contains: () => contains,
	containsWith: () => containsWith,
	exists: () => exists,
	filter: () => filter$3,
	filterMap: () => filterMap$2,
	firstSomeOf: () => firstSomeOf,
	flatMap: () => flatMap$4,
	flatMapNullishOr: () => flatMapNullishOr,
	flatten: () => flatten$3,
	fromIterable: () => fromIterable$1,
	fromNullOr: () => fromNullOr,
	fromNullishOr: () => fromNullishOr$2,
	fromUndefinedOr: () => fromUndefinedOr,
	gen: () => gen$2,
	getFailure: () => getFailure,
	getOrElse: () => getOrElse$1,
	getOrNull: () => getOrNull,
	getOrThrow: () => getOrThrow$1,
	getOrThrowWith: () => getOrThrowWith$1,
	getOrUndefined: () => getOrUndefined$2,
	getSuccess: () => getSuccess,
	isNone: () => isNone,
	isOption: () => isOption,
	isSome: () => isSome,
	let: () => let_$2,
	lift2: () => lift2,
	liftNullishOr: () => liftNullishOr,
	liftPredicate: () => liftPredicate,
	liftThrowable: () => liftThrowable,
	makeCombinerFailFast: () => makeCombinerFailFast,
	makeEquivalence: () => makeEquivalence$1,
	makeOrder: () => makeOrder,
	makeReducer: () => makeReducer,
	makeReducerFailFast: () => makeReducerFailFast,
	map: () => map$5,
	match: () => match$5,
	none: () => none,
	orElse: () => orElse,
	orElseResult: () => orElseResult,
	orElseSome: () => orElseSome,
	partitionMap: () => partitionMap,
	product: () => product,
	productMany: () => productMany,
	reduceCompact: () => reduceCompact,
	some: () => some,
	tap: () => tap$2,
	toArray: () => toArray,
	toRefinement: () => toRefinement,
	void: () => void_$3,
	zipLeft: () => zipLeft,
	zipRight: () => zipRight,
	zipWith: () => zipWith$2
});
/**
* Creates an `Option` representing the absence of a value.
*
* **When to use**
*
* Use to represent a missing or uninitialized value, such as returning "no
* result" from a function.
*
* **Details**
*
* - Returns `Option<never>`, which is a subtype of `Option<A>` for any `A`
* - Always returns the same singleton instance
*
* **Example** (Creating an empty Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* //      ┌─── Option<never>
* //      ▼
* const noValue = Option.none() // => Option.none()
* ```
*
* @see {@link some} for the opposite operation.
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const none = () => none$1;
/**
* Wraps the given value into an `Option` to represent its presence.
*
* **When to use**
*
* Use to wrap a known present value as `Option`
* - Returning a successful result from a partial function
*
* **Details**
*
* - Always returns `Some<A>`
* - Does not filter `null` or `undefined`; use {@link fromNullishOr} for that
*
* **Example** (Wrapping a value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* //      ┌─── Option<number>
* //      ▼
* const value = Option.some(1) // => Option.some(1)
* ```
*
* @see {@link none} for the opposite operation.
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const some = some$1;
/**
* Determines whether the given value is an `Option`.
*
* **When to use**
*
* Use to validate unknown values at runtime boundaries, such as type-narrowing
* in union types.
*
* **Details**
*
* - Returns `true` for both `Some` and `None` instances
* - Acts as a type guard, narrowing the input to `Option<unknown>`
*
* **Example** (Checking if a value is an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.isOption(Option.some(1)) // => true
* Option.isOption(Option.none()) // => true
* Option.isOption({}) // => false
* ```
*
* @see {@link isNone} to check for `None` specifically
* @see {@link isSome} to check for `Some` specifically
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isOption = isOption$1;
/**
* Checks whether an `Option` is `None` (absent).
*
* **When to use**
*
* Use when you need to branch on an absent `Option` before accessing `.value`.
*
* **Details**
*
* - Acts as a type guard, narrowing to `None<A>`
*
* **Example** (Checking for None)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.isNone(Option.some(1)) // => false
* Option.isNone(Option.none()) // => true
* ```
*
* @see {@link isSome} for the opposite check.
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isNone = isNone$1;
/**
* Checks whether an `Option` contains a value (`Some`).
*
* **When to use**
*
* Use when you need to branch on a present `Option` before accessing `.value`.
*
* **Details**
*
* - Acts as a type guard, narrowing to `Some<A>`
*
* **Example** (Checking for Some)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.isSome(Option.some(1)) // => true
* Option.isSome(Option.none()) // => false
* ```
*
* @see {@link isNone} for the opposite check.
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isSome = isSome$1;
/**
* Pattern-matches on an `Option`, handling both `None` and `Some` cases.
*
* **When to use**
*
* Use when you need to handle both `Some` and `None` in one expression and
* transform an `Option` into a plain value.
*
* **Details**
*
* - If `None`, calls `onNone` and returns its result
* - If `Some`, calls `onSome` with the value and returns its result
* - Supports the `dual` API (data-last and data-first)
*
* **Example** (Matching on an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.match(Option.some(1), {
*   onNone: () => "Option is empty",
*   onSome: (value) => `Option has a value: ${value}`
* }) // => "Option has a value: 1"
* ```
*
* @see {@link getOrElse} for unwrapping with a default
*
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const match$5 = /*#__PURE__*/ dual(2, (self, { onNone, onSome }) => isNone(self) ? onNone() : onSome(self.value));
/**
* Converts an `Option`-returning function into a type guard (refinement).
*
* **When to use**
*
* Use when you need to turn an `Option`-returning parser into a type-narrowing
* predicate, such as for `Array.prototype.filter`.
*
* **Details**
*
* - Returns `true` when the original function returns `Some`
* - Returns `false` when the original function returns `None`
* - Narrows the input type to `B` on success
*
* **Example** (Converting a parser to a type guard)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* type MyData = string | number
*
* const parseString = (data: MyData): Option.Option<string> =>
*   typeof data === "string" ? Option.some(data) : Option.none()
*
* //      ┌─── (a: MyData) => a is string
* //      ▼
* const isString = Option.toRefinement(parseString)
*
* isString("a") // => true
* isString(1) // => false
* ```
*
* @see {@link liftPredicate} for the reverse direction
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const toRefinement = (f) => (a) => isSome(f(a));
/**
* Wraps the first element of an `Iterable` in a `Some`, or returns `None` if
* the iterable is empty.
*
* **When to use**
*
* Use when you need to safely extract the head of a collection, including
* generators or lazy iterables.
*
* **Details**
*
* - Only consumes the first element; does not iterate the rest
* - Returns `None` for empty iterables
*
* **Example** (Getting the first element)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.fromIterable([1, 2, 3]) // => Option.some(1)
* Option.fromIterable([]) // => Option.none()
* ```
*
* @see {@link toArray} for the inverse direction
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromIterable$1 = (collection) => {
	for (const a of collection) return some(a);
	return none();
};
/**
* Converts a `Result` into an `Option`, keeping only the success value.
*
* **When to use**
*
* Use when you need to discard a `Result` failure and keep only the success
* value as an `Option`.
*
* **Details**
*
* - `Success` becomes `Some` with the success value
* - `Failure` becomes `None` and the failure value is discarded
*
* **Example** (Extracting the success side)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Option.getSuccess(Result.succeed("ok")) // => Option.some("ok")
* Option.getSuccess(Result.fail("err")) // => Option.none()
* ```
*
* @see {@link getFailure} for the opposite operation.
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const getSuccess = getSuccess$1;
/**
* Converts a `Result` into an `Option`, keeping only the failure value.
*
* **When to use**
*
* Use when you need to discard a `Result` success and keep only the failure
* value as an `Option`.
*
* **Details**
*
* - `Failure` becomes `Some` with the failure value
* - `Success` becomes `None` and the success value is discarded
*
* **Example** (Extracting the failure side)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Option.getFailure(Result.succeed("ok")) // => Option.none()
* Option.getFailure(Result.fail("err")) // => Option.some("err")
* ```
*
* @see {@link getSuccess} for the opposite operation.
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const getFailure = getFailure$1;
/**
* Extracts the value from a `Some`, or evaluates a fallback thunk on `None`.
*
* **When to use**
*
* Use when providing a default value for an absent `Option`
* - Unwrapping with lazy evaluation of the fallback
*
* **Details**
*
* - `Some` → returns the inner value
* - `None` → calls `onNone()` and returns its result
* - `onNone` is only called when needed (lazy)
*
* **Example** (Unwrapping with a fallback)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.some(1).pipe(Option.getOrElse(() => 0)) // => 1
* Option.none().pipe(Option.getOrElse(() => 0)) // => 0
* ```
*
* @see {@link getOrNull} to fall back to `null`
* @see {@link getOrUndefined} to fall back to `undefined`
* @see {@link getOrThrow} to throw on `None`
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrElse$1 = /*#__PURE__*/ dual(2, (self, onNone) => isNone(self) ? onNone() : self.value);
/**
* Returns the fallback `Option` if `self` is `None`; otherwise returns `self`.
*
* **When to use**
*
* Use when you need a lazy fallback `Option`, such as when building priority
* chains of optional values.
*
* **Details**
*
* - `Some` → returns `self` unchanged
* - `None` → evaluates and returns `that()`
* - `that` is lazily evaluated
*
* **Example** (Providing a fallback Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.none().pipe(Option.orElse(() => Option.some("b"))) // => Option.some("b")
* Option.some("a").pipe(Option.orElse(() => Option.some("b"))) // => Option.some("a")
* ```
*
* @see {@link orElseSome} to wrap the fallback value in `Some` automatically
* @see {@link firstSomeOf} to pick the first `Some` from a collection
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const orElse = /*#__PURE__*/ dual(2, (self, that) => isNone(self) ? that() : self);
/**
* Returns `Some` of the fallback value if `self` is `None`; otherwise returns
* `self`.
*
* **When to use**
*
* Use when providing a default plain value (not an `Option`) as fallback
*
* **Details**
*
* - `Some` → returns `self` unchanged
* - `None` → calls `onNone()`, wraps result in `Some`, and returns it
*
* **Example** (Providing a fallback value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.none().pipe(Option.orElseSome(() => "b")) // => Option.some("b")
* Option.some("a").pipe(Option.orElseSome(() => "b")) // => Option.some("a")
* ```
*
* @see {@link orElse} when the fallback is itself an `Option`
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const orElseSome = /*#__PURE__*/ dual(2, (self, onNone) => isNone(self) ? some(onNone()) : self);
/**
* Returns the first available value and marks whether it came from the fallback.
*
* **When to use**
*
* Use when you need to know whether a present value came from the primary or
* fallback `Option`.
*
* **Details**
*
* - `self` is `Some` → `Some(Result.fail(value))` (value from primary)
* - `self` is `None`, `that()` is `Some` → `Some(Result.succeed(value))` (value from fallback)
* - Both `None` → `None`
*
* **Example** (Tracking value source)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* const fallback = () => Option.some("fallback")
*
* Option.orElseResult(Option.some("primary"), fallback) // => Option.some(Result.fail("primary"))
* Option.orElseResult(Option.none(), fallback) // => Option.some(Result.succeed("fallback"))
* ```
*
* @see {@link orElse} for the simpler variant without source tracking
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const orElseResult = /*#__PURE__*/ dual(2, (self, that) => isNone(self) ? map$5(that(), succeed$6) : map$5(self, fail$6));
/**
* Returns the first `Some` found in an iterable of `Option`s, or `None` if
* all are `None`.
*
* **When to use**
*
* Use when you need the first available `Some` value from a priority list.
*
* **Details**
*
* - Short-circuits on the first `Some`
* - Returns `None` only when every element is `None`
*
* **Example** (Finding the first Some)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.firstSomeOf([
*   Option.none(),
*   Option.some(1),
*   Option.some(2)
* ]) // => Option.some(1)
* ```
*
* @see {@link orElse} for a two-option fallback
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const firstSomeOf = (collection) => {
	let out = none();
	for (out of collection) if (isSome(out)) return out;
	return out;
};
/**
* Converts a nullable value (`null` or `undefined`) into an `Option`.
*
* **When to use**
*
* Use when you need JavaScript nullish values to become absence at an API
* boundary while all other values, including falsy ones, remain present.
*
* **Details**
*
* - `null` or `undefined` → `None`
* - Any other value → `Some` (typed as `NonNullable<A>`)
*
* **Example** (Converting nullable values to an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.fromNullishOr(undefined) // => Option.none()
* Option.fromNullishOr(null) // => Option.none()
* Option.fromNullishOr(1) // => Option.some(1)
* ```
*
* @see {@link fromNullOr} to only treat `null` as absent
* @see {@link fromUndefinedOr} to only treat `undefined` as absent
* @see {@link liftNullishOr} to lift a nullable-returning function
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromNullishOr$2 = (a) => a == null ? none() : some(a);
/**
* Converts a possibly `undefined` value into an `Option`, leaving `null`
* as a valid `Some`.
*
* **When to use**
*
* Use when you want to treat only `undefined` as absent while preserving `null`
* as a meaningful value.
*
* **Details**
*
* - `undefined` → `None`
* - Any other value (including `null`) → `Some`
*
* **Example** (Converting possibly undefined values to an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.fromUndefinedOr(undefined) // => Option.none()
* Option.fromUndefinedOr(null) // => Option.some(null)
* Option.fromUndefinedOr(42) // => Option.some(42)
* ```
*
* @see {@link fromNullishOr} to treat both `null` and `undefined` as absent
* @see {@link fromNullOr} to only treat `null` as absent
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromUndefinedOr = (a) => a === void 0 ? none() : some(a);
/**
* Converts a possibly `null` value into an `Option`, leaving `undefined`
* as a valid `Some`.
*
* **When to use**
*
* Use when you want to treat only `null` as absent while preserving
* `undefined` as a meaningful value.
*
* **Details**
*
* - `null` → `None`
* - Any other value (including `undefined`) → `Some`
*
* **Example** (Converting possibly null values to an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.fromNullOr(null) // => Option.none()
* Option.fromNullOr(undefined) // => Option.some(undefined)
* Option.fromNullOr(42) // => Option.some(42)
* ```
*
* @see {@link fromNullishOr} to treat both `null` and `undefined` as absent
* @see {@link fromUndefinedOr} to only treat `undefined` as absent
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromNullOr = (a) => a === null ? none() : some(a);
/**
* Lifts a function that may return `null` or `undefined` into one that returns
* an `Option`.
*
* **When to use**
*
* Use to wrap existing nullable-returning functions for use in `Option` pipelines
*
* **Details**
*
* - Calls the original function with the given arguments
* - Wraps the result via {@link fromNullishOr}
*
* **Example** (Lifting a parser)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const parse = (s: string): number | undefined => {
*   const n = parseFloat(s)
*   return isNaN(n) ? undefined : n
* }
*
* const parseOption = Option.liftNullishOr(parse)
*
* parseOption("1") // => Option.some(1)
* parseOption("not a number") // => Option.none()
* ```
*
* @see {@link fromNullishOr} for converting a single value
* @see {@link liftThrowable} for functions that throw instead
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const liftNullishOr = (f) => (...a) => fromNullishOr$2(f(...a));
/**
* Extracts the value from a `Some`, or returns `null` for `None`.
*
* **When to use**
*
* Use when you need to pass absent `Option` values to APIs that expect `null`.
*
* **Details**
*
* - `Some` → the inner value
* - `None` → `null`
*
* **Example** (Unwrapping to null)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.getOrNull(Option.some(1)) // => 1
* Option.getOrNull(Option.none()) // => null
* ```
*
* @see {@link getOrUndefined} to return `undefined` instead
* @see {@link getOrElse} for a custom fallback
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrNull = /*#__PURE__*/ getOrElse$1(constNull);
/**
* Extracts the value from a `Some`, or returns `undefined` for `None`.
*
* **When to use**
*
* Use when you need to pass absent `Option` values to APIs that expect
* `undefined`.
*
* **Details**
*
* - `Some` → the inner value
* - `None` → `undefined`
*
* **Example** (Unwrapping to undefined)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.getOrUndefined(Option.some(1)) // => 1
* Option.getOrUndefined(Option.none()) // => undefined
* ```
*
* @see {@link getOrNull} to return `null` instead
* @see {@link getOrElse} for a custom fallback
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrUndefined$2 = /*#__PURE__*/ getOrElse$1(constUndefined);
/**
* Lifts a function that may throw into one that returns an `Option`.
*
* **When to use**
*
* Use to wrap exception-throwing APIs (e.g. `JSON.parse`) for safe usage
*
* **Details**
*
* - If the function returns normally → `Some` with the result
* - If the function throws → `None` (exception is swallowed)
*
* **Example** (Lifting JSON.parse)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const parse = Option.liftThrowable(JSON.parse)
*
* parse("1") // => Option.some(1)
* parse("") // => Option.none()
* ```
*
* @see {@link liftNullishOr} for nullable-returning functions
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const liftThrowable = (f) => (...a) => {
	try {
		return some(f(...a));
	} catch {
		return none();
	}
};
/**
* Extracts the value from a `Some`, or throws a custom error for `None`.
*
* **When to use**
*
* Use when you need fail-fast unwrapping of an `Option` for unexpected absence
* and want to provide a descriptive debugging error.
*
* **Details**
*
* - `Some` → returns the inner value
* - `None` → throws the value returned by `onNone()`
*
* **Example** (Throwing a custom error)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Option.getOrThrowWith(Option.some(1), () => new Error("missing")) // => 1
*
* const failure = Result.try({
*   try: () => Option.getOrThrowWith(Option.none(), () => new Error("missing")),
*   catch: (error) => (error as Error).message
* })
* Result.getFailure(failure).pipe(Option.getOrElse(() => "no error")) // => "missing"
* ```
*
* @see {@link getOrThrow} for a version with a default error
* @see {@link getOrElse} for a non-throwing alternative
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const getOrThrowWith$1 = /*#__PURE__*/ dual(2, (self, onNone) => {
	if (isSome(self)) return self.value;
	throw onNone();
});
/**
* Extracts the value from a `Some`, or throws a default `Error` for `None`.
*
* **When to use**
*
* Use when you need quick fail-fast unwrapping of an `Option` and a generic
* error is acceptable.
*
* **Details**
*
* - `Some` → returns the inner value
* - `None` → throws `new Error("getOrThrow called on a None")`
*
* **Example** (Throwing a default error)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Option.getOrThrow(Option.some(1)) // => 1
*
* const failure = Result.try({
*   try: () => Option.getOrThrow(Option.none()),
*   catch: (error) => (error as Error).message
* })
* Result.getFailure(failure).pipe(Option.getOrElse(() => "no error")) // => "getOrThrow called on a None"
* ```
*
* @see {@link getOrThrowWith} for a custom error
* @see {@link getOrElse} for a non-throwing alternative
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const getOrThrow$1 = /*#__PURE__*/ getOrThrowWith$1(() => /* @__PURE__ */ new Error("getOrThrow called on a None"));
/**
* Transforms the value inside a `Some` using the provided function, leaving
* `None` unchanged.
*
* **When to use**
*
* Use to apply a pure transformation to an `Option`'s present value, especially
* when chaining transformations in a pipeline.
*
* **Details**
*
* - `Some` → applies `f` and wraps the result in a new `Some`
* - `None` → returns `None` unchanged
*
* **Example** (Mapping over an Option)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.map(Option.some(2), (n) => n * 2) // => Option.some(4)
* Option.map(Option.none(), (n: number) => n * 2) // => Option.none()
* ```
*
* @see {@link flatMap} when `f` returns an `Option`
* @see {@link as} to replace the value with a constant
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map$5 = /*#__PURE__*/ dual(2, (self, f) => isNone(self) ? none() : some(f(self.value)));
/**
* Replaces the value inside a `Some` with a constant, leaving `None` unchanged.
*
* **When to use**
*
* Use when you need to replace a present `Option` value while preserving
* whether it was `Some` or `None`.
*
* **Example** (Replacing a value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.as(Option.some(42), "new value") // => Option.some("new value")
* Option.as(Option.none(), "new value") // => Option.none()
* ```
*
* @see {@link asVoid} to replace with `undefined`
* @see {@link map} for a general transformation
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const as$2 = /*#__PURE__*/ dual(2, (self, b) => map$5(self, () => b));
/**
* Replaces the value inside a `Some` with `void` (`undefined`), leaving `None`
* unchanged.
*
* **When to use**
*
* Use when you need to discard a present `Option` value while preserving
* whether it was `Some` or `None`.
*
* **Example** (Voiding the value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.asVoid(Option.some(42)) // => Option.some(undefined)
* Option.asVoid(Option.none()) // => Option.none()
* ```
*
* @see {@link as} to replace with a specific constant
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const asVoid$2 = /*#__PURE__*/ as$2(void 0);
const void_$3 = /*#__PURE__*/ some(void 0);
/**
* Applies a function that returns an `Option` to the value of a `Some`,
* flattening the result. Returns `None` if the input is `None`.
*
* **When to use**
*
* Use when you need to chain dependent `Option` computations where each step
* may return `None`.
*
* **Details**
*
* - `Some` → applies `f` to the value and returns its `Option` result
* - `None` → returns `None` without calling `f`
* - Equivalent to `map` followed by {@link flatten}
*
* **Example** (Chaining optional lookups)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* interface User {
*   readonly name: string
*   readonly address: Option.Option<{ readonly street: Option.Option<string> }>
* }
*
* const user: User = {
*   name: "John",
*   address: Option.some({ street: Option.some("123 Main St") })
* }
*
* user.address.pipe(
*   Option.flatMap((addr) => addr.street)
* ) // => Option.some("123 Main St")
* ```
*
* @see {@link map} when `f` returns a plain value
* @see {@link andThen} for a more flexible variant
* @see {@link flatten} to unwrap a nested `Option<Option<A>>`
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatMap$4 = /*#__PURE__*/ dual(2, (self, f) => isNone(self) ? none() : f(self.value));
/**
* Chains a second computation onto an `Option`. The second value can be a
* plain value, an `Option`, or a function returning either.
*
* **When to use**
*
* Use when you need to chain an `Option` with a next step that may be another
* `Option`, a plain value, or a function.
*
* **Details**
*
* - If `self` is `None`, returns `None` immediately
* - If `f` is a function, calls it with the `Some` value
* - If `f` returns an `Option`, returns it as-is; if a plain value, wraps in `Some`
* - If `f` is not a function, uses it directly (same wrapping rules)
*
* **Example** (Chaining with andThen)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* // Chain with a function returning Option
* Option.andThen(Option.some(5), (x) => Option.some(x * 2)) // => Option.some(10)
*
* // Chain with a static value
* Option.andThen(Option.some(5), "hello") // => Option.some("hello")
*
* // Chain with None - skips
* Option.andThen(Option.none(), (x) => Option.some(x * 2)) // => Option.none()
* ```
*
* @see {@link flatMap} for the standard monadic bind
* @see {@link map} when you always return a plain value
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const andThen$2 = /*#__PURE__*/ dual(2, (self, f) => flatMap$4(self, (a) => {
	const b = isFunction(f) ? f(a) : f;
	return isOption(b) ? b : some(b);
}));
/**
* Combines {@link flatMap} with {@link fromNullishOr}: applies a function that
* may return `null`/`undefined` to the value of a `Some`.
*
* **When to use**
*
* Use when you need to chain optional computations that use `null` or
* `undefined` instead of `Option`, such as nested property access.
*
* **Details**
*
* - `None` → `None`
* - `Some` → applies `f`, then wraps via {@link fromNullishOr}
*
* **Example** (Navigating optional properties)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* interface Employee {
*   company?: { address?: { street?: { name?: string } } }
* }
*
* const emp: Employee = {
*   company: { address: { street: { name: "high street" } } }
* }
*
* Option.some(emp).pipe(
*   Option.flatMapNullishOr((e) => e.company?.address?.street?.name)
* ) // => Option.some("high street")
* ```
*
* @see {@link flatMap} when the function already returns `Option`
* @see {@link fromNullishOr} for single-value conversion
*
* @stability stable
* @category sequencing
* @since 4.0.0
*/
const flatMapNullishOr = /*#__PURE__*/ dual(2, (self, f) => isNone(self) ? none() : fromNullishOr$2(f(self.value)));
/**
* Flattens a nested `Option<Option<A>>` into `Option<A>`.
*
* **When to use**
*
* Use when you need to remove one layer of nested `Option`.
*
* **Details**
*
* - `Some(Some(value))` → `Some(value)`
* - `Some(None)` → `None`
* - `None` → `None`
*
* **Example** (Flattening nested Options)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.flatten(Option.some(Option.some("value"))) // => Option.some("value")
* Option.flatten(Option.some(Option.none())) // => Option.none()
* ```
*
* @see {@link flatMap} which is `map` + `flatten`
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatten$3 = /*#__PURE__*/ flatMap$4(identity);
/**
* Sequences two `Option`s, keeping the value from the second if both are `Some`.
*
* **When to use**
*
* Use when you need two `Option` values to both be `Some`, then keep only the
* second value.
*
* **Details**
*
* - Both `Some` → returns `that`
* - Either `None` → returns `None`
*
* **Example** (Keeping the second value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.zipRight(Option.some(1), Option.some("hello")) // => Option.some("hello")
* Option.zipRight(Option.none(), Option.some("hello")) // => Option.none()
* ```
*
* @see {@link zipLeft} to keep the first value instead
* @see {@link zipWith} to combine both values
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const zipRight = /*#__PURE__*/ dual(2, (self, that) => flatMap$4(self, () => that));
/**
* Sequences two `Option`s, keeping the value from the first if both are `Some`.
*
* **When to use**
*
* Use when you need two `Option` values to both be `Some`, then keep only the
* first value.
*
* **Details**
*
* - Both `Some` → returns `self`
* - Either `None` → returns `None`
*
* **Example** (Keeping the first value)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.zipLeft(Option.some("hello"), Option.some(1)) // => Option.some("hello")
* Option.zipLeft(Option.some("hello"), Option.none()) // => Option.none()
* ```
*
* @see {@link zipRight} to keep the second value instead
* @see {@link zipWith} to combine both values
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const zipLeft = /*#__PURE__*/ dual(2, (self, that) => tap$2(self, () => that));
/**
* Composes two `Option`-returning functions into a single function that chains
* them together.
*
* **When to use**
*
* Use when you need to compose two functions that each return an `Option`, so
* `None` short-circuits without calling the next function.
*
* **Details**
*
* - Calls `afb(a)`, then if `Some`, calls `bfc` with its value
* - Short-circuits to `None` if either function returns `None`
*
* **Example** (Composing parsers)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const parse = (s: string): Option.Option<number> =>
*   isNaN(Number(s)) ? Option.none() : Option.some(Number(s))
*
* const double = (n: number): Option.Option<number> =>
*   n > 0 ? Option.some(n * 2) : Option.none()
*
* const parseAndDouble = Option.composeK(parse, double)
*
* parseAndDouble("42") // => Option.some(84)
* parseAndDouble("not a number") // => Option.none()
* ```
*
* @see {@link flatMap} for single-step chaining
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const composeK = /*#__PURE__*/ dual(2, (afb, bfc) => (a) => flatMap$4(afb(a), bfc));
/**
* Runs a side-effecting `Option`-returning function on the value of a `Some`,
* returning the original `Option` if the function returns `Some`, or `None`
* if it returns `None`.
*
* **When to use**
*
* Use to validate an `Option`'s present value without transforming it, such as
* adding a side-condition check in a pipeline.
*
* **Details**
*
* - `None` → `None`
* - `Some` → calls `f(value)`; if result is `Some`, returns original `self`; if `None`, returns `None`
*
* **Example** (Validating without transforming)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const getInteger = (n: number) =>
*   Number.isInteger(n) ? Option.some(n) : Option.none()
*
* Option.tap(Option.some(1), getInteger) // => Option.some(1)
* Option.tap(Option.some(1.14), getInteger) // => Option.none()
* ```
*
* @see {@link flatMap} when you want to transform the value
* @see {@link filter} for predicate-based filtering
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const tap$2 = /*#__PURE__*/ dual(2, (self, f) => flatMap$4(self, (a) => map$5(f(a), () => a)));
/**
* Combines two `Option`s into a `Some` containing a tuple `[A, B]` if both
* are `Some`.
*
* **When to use**
*
* Use when you need to require two `Option` values to both be `Some` and keep
* both values as a tuple.
*
* **Details**
*
* - Both `Some` → `Some([a, b])`
* - Either `None` → `None`
*
* **Example** (Pairing two Options)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.product(Option.some("hello"), Option.some(42)) // => Option.some(["hello", 42])
* Option.product(Option.none(), Option.some(42)) // => Option.none()
* ```
*
* @see {@link zipWith} to combine with a function instead of a tuple
* @see {@link all} to combine many `Option`s
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const product = /*#__PURE__*/ dual(2, (self, that) => isSome(self) && isSome(that) ? some([self.value, that.value]) : none());
/**
* Combines a primary `Option` with an iterable of `Option`s into a tuple if
* all are `Some`.
*
* **When to use**
*
* Use when you need several `Option` values of the same type to all be `Some`
* and return them as a non-empty tuple.
*
* **Details**
*
* - All `Some` → `Some([self.value, ...rest])`
* - Any `None` → `None`
*
* **Example** (Combining many Options)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const first = Option.some(1)
* const rest = [Option.some(2), Option.some(3)]
*
* Option.productMany(first, rest) // => Option.some([1, 2, 3])
* Option.productMany(first, [Option.some(2), Option.none()]) // => Option.none()
* ```
*
* @see {@link product} for combining exactly two
* @see {@link all} for tuples, structs, and iterables
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const productMany = /*#__PURE__*/ dual(2, (self, collection) => {
	if (isNone(self)) return none();
	const out = [self.value];
	for (const o of collection) {
		if (isNone(o)) return none();
		out.push(o.value);
	}
	return some(out);
});
/**
* Combines a structure of `Option`s (tuple, struct, or iterable) into a single
* `Option` containing the unwrapped structure.
*
* **When to use**
*
* Use when you need to combine multiple `Option` values into one while
* preserving the input shape, with any `None` making the result `None`.
*
* **Details**
*
* - Tuple input → `Option` of a tuple with the same length
* - Struct input → `Option` of a struct with the same keys
* - Iterable input → `Option` of an `Array`
* - Any `None` in the input → entire result is `None`
*
* Struct inputs use own enumerable string and symbol properties.
* Non-enumerable and inherited properties are ignored.
*
* **Example** (Combining a tuple and a struct)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const maybeName: Option.Option<string> = Option.some("John")
* const maybeAge: Option.Option<number> = Option.some(25)
*
* //      ┌─── Option<[string, number]>
* //      ▼
* const tuple = Option.all([maybeName, maybeAge]) // => Option.some(["John", 25])
*
* //      ┌─── Option<{ name: string; age: number; }>
* //      ▼
* const struct = Option.all({ name: maybeName, age: maybeAge }) // => Option.some({ name: "John", age: 25 })
* ```
*
* @see {@link product} for combining exactly two
* @see {@link productMany} for a homogeneous collection
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const all$3 = (input) => {
	if (Symbol.iterator in input) {
		const out = [];
		for (const o of input) {
			if (isNone(o)) return none();
			out.push(o.value);
		}
		return some(out);
	}
	const fields = input;
	const out = {};
	for (const key of ownEnumerableKeys(fields)) {
		const o = fields[key];
		if (isNone(o)) return none();
		assignProperty(out, key, o.value);
	}
	return some(out);
};
/**
* Combines two `Option`s using a provided function.
*
* **When to use**
*
* Use when you need to combine two present `Option` values into a computed
* result.
*
* **Details**
*
* - Both `Some` → applies `f(a, b)` and wraps in `Some`
* - Either `None` → `None`
*
* **Example** (Combining with a function)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.zipWith(
*   Option.some("John"),
*   Option.some(25),
*   (name, age) => ({ name: name.toUpperCase(), age })
* ) // => Option.some({ name: "JOHN", age: 25 })
* ```
*
* @see {@link product} to combine into a tuple instead
* @see {@link lift2} to lift a binary function
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const zipWith$2 = /*#__PURE__*/ dual(3, (self, that, f) => map$5(product(self, that), ([a, b]) => f(a, b)));
/**
* Reduces an iterable of `Option`s to a single value, skipping `None` entries.
*
* **When to use**
*
* Use when you need to aggregate values from a collection where some may be
* absent.
*
* **Details**
*
* - Iterates through the collection, applying `f` only to `Some` values
* - `None` values are skipped entirely
* - Returns the accumulated result
*
* **Example** (Summing present values)
*
* ```ts import.meta.vitest
* import { Option, pipe } from "effect"
*
* const items = [Option.some(1), Option.none(), Option.some(2), Option.none()]
*
* pipe(items, Option.reduceCompact(0, (b, a) => b + a)) // => 3
* ```
*
* @stability stable
* @category folding
* @since 2.0.0
*/
const reduceCompact = /*#__PURE__*/ dual(3, (self, b, f) => {
	let out = b;
	for (const oa of self) if (isSome(oa)) out = f(out, oa.value);
	return out;
});
/**
* Converts an `Option` into an `Array`.
*
* **When to use**
*
* Use when you need to pass an `Option` to array-based APIs or spread optional
* values into collections.
*
* **Details**
*
* - `Some` → single-element array `[value]`
* - `None` → empty array `[]`
*
* **Example** (Converting to an array)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.toArray(Option.some(1)) // => [1]
* Option.toArray(Option.none()) // => []
* ```
*
* @see {@link fromIterable} for the inverse direction
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const toArray = (self) => isNone(self) ? [] : [self.value];
/**
* Splits an `Option` into two `Option`s using a function that returns a `Result`.
*
* **When to use**
*
* Use when you need to split an optional value into success and failure
* channels using a `Result`-returning function.
*
* **Details**
*
* - `None` → `[None, None]`
* - `Some` where `f` returns `Ok` → `[Some(value), None]`
* - `Some` where `f` returns `Err` → `[None, Some(error)]`
*
* **Example** (Partitioning by Result)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* const parseNumber = (s: string): Result.Result<number, string> => {
*   const n = Number(s)
*   return isNaN(n) ? Result.fail("Not a number") : Result.succeed(n)
* }
*
* Option.partitionMap(Option.some("42"), parseNumber) // => [Option.some(42), Option.none()]
* Option.partitionMap(Option.some("abc"), parseNumber) // => [Option.none(), Option.some("Not a number")]
* Option.partitionMap(Option.none(), parseNumber) // => [Option.none(), Option.none()]
* ```
*
* @see {@link filter} for simple predicate-based filtering
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const partitionMap = /*#__PURE__*/ dual(2, (self, f) => {
	if (isNone(self)) return [none(), none()];
	const e = f(self.value);
	return isFailure$4(e) ? [none(), some(e.failure)] : [some(e.success), none()];
});
/**
* Transforms and filters an `Option` using a `Filter` callback.
*
* **When to use**
*
* Use to transform an `Option`'s present value and discard it when the `Filter`
* fails.
*
* **Details**
*
* The callback returns a `Result`: `Result.succeed` keeps and transforms the
* value, while `Result.fail` discards it.
*
* **Example** (Filtering and transforming)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Option.filterMap(
*   Option.some(2),
*   (n) => (n % 2 === 0 ? Result.succeed(`Even: ${n}`) : Result.failVoid)
* ) // => Option.some("Even: 2")
* ```
*
* @see {@link filter} for predicate-based filtering
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filterMap$2 = /*#__PURE__*/ dual(2, (self, f) => {
	if (isNone(self)) return none();
	const next = f(self.value);
	return isSuccess$4(next) ? some(next.success) : none();
});
/**
* Filters an `Option` using a predicate. Returns `None` if the predicate is
* not satisfied or the input is `None`.
*
* **When to use**
*
* Use when you need to discard an `Option`'s present value when it does not
* meet a condition, while narrowing the type via a refinement predicate.
*
* **Details**
*
* - `None` → `None`
* - `Some` where `predicate(value)` is `true` → `Some(value)`
* - `Some` where `predicate(value)` is `false` → `None`
* - Supports refinements for type narrowing
*
* **Example** (Filtering with a predicate)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const removeEmpty = (input: Option.Option<string>) =>
*   Option.filter(input, (value) => value !== "")
*
* removeEmpty(Option.some("hello")) // => Option.some("hello")
* removeEmpty(Option.some("")) // => Option.none()
* removeEmpty(Option.none()) // => Option.none()
* ```
*
* @see {@link filterMap} to transform and filter simultaneously
* @see {@link exists} to test without filtering
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filter$3 = /*#__PURE__*/ dual(2, (self, predicate) => isNone(self) ? none() : predicate(self.value) ? some(self.value) : none());
/**
* Creates an `Equivalence` for `Option<A>` from an `Equivalence` for `A`.
*
* **When to use**
*
* Use when you need equality to treat two `None` values as equal and compare
* two `Some` values with a supplied equality rule.
*
* **Details**
*
* - `None` vs `None` → `true`
* - `Some` vs `None` (or vice versa) → `false`
* - `Some(a)` vs `Some(b)` → delegates to the provided `Equivalence`
*
* **Example** (Comparing Options)
*
* ```ts import.meta.vitest
* import { Equivalence, Option } from "effect"
*
* const eq = Option.makeEquivalence(Equivalence.strictEqual<number>())
*
* eq(Option.some(1), Option.some(1)) // => true
* eq(Option.some(1), Option.some(2)) // => false
* eq(Option.none(), Option.none()) // => true
* ```
*
* @stability stable
* @category instances
* @since 4.0.0
*/
const makeEquivalence$1 = (isEquivalent) => make$6((x, y) => isNone(x) ? isNone(y) : isNone(y) ? false : isEquivalent(x.value, y.value));
/**
* Creates an `Order` for `Option<A>` from an `Order` for `A`.
*
* **When to use**
*
* Use when you need to sort `Some` and `None` values, with `None` ordered
* before present values and present values compared by a supplied ordering
* rule.
*
* **Details**
*
* - `None` is considered less than any `Some`
* - Two `Some` values are compared using the provided `Order`
* - Two `None` values are equal (returns `0`)
*
* **Example** (Ordering Options)
*
* ```ts import.meta.vitest
* import { Number as N, Option } from "effect"
*
* const ord = Option.makeOrder(N.Order)
*
* ord(Option.none(), Option.some(1)) // => -1
* ord(Option.some(1), Option.none()) // => 1
* ord(Option.some(1), Option.some(2)) // => -1
* ```
*
* @stability stable
* @category sorting
* @since 4.0.0
*/
const makeOrder = (O) => make$5((self, that) => isSome(self) ? isSome(that) ? O(self.value, that.value) : 1 : -1);
/**
* Lifts a binary function to operate on two `Option` values.
*
* **When to use**
*
* Use when you need to reuse an existing binary function with two `Option`
* values.
*
* **Details**
*
* - Both `Some` → applies `f` and wraps in `Some`
* - Either `None` → `None`
*
* **Example** (Lifting addition)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const addOptions = Option.lift2((a: number, b: number) => a + b)
*
* addOptions(Option.some(2), Option.some(3)) // => Option.some(5)
* addOptions(Option.some(2), Option.none()) // => Option.none()
* ```
*
* @see {@link zipWith} for a non-lifted variant
*
* @stability stable
* @category lifting
* @since 2.0.0
*/
const lift2 = (f) => dual(2, (self, that) => zipWith$2(self, that, f));
/**
* Lifts a `Predicate` or `Refinement` into the `Option` context: returns
* `Some(value)` when the predicate holds, `None` otherwise.
*
* **When to use**
*
* Use to convert a boolean check into an `Option`-returning function
* - Validating input and wrapping it in `Option`
*
* **Details**
*
* - `predicate(value)` is `true` → `Some(value)`
* - `predicate(value)` is `false` → `None`
* - Supports refinements for type narrowing
*
* **Example** (Validating positive numbers)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const parsePositive = Option.liftPredicate((n: number) => n > 0)
*
* parsePositive(1) // => Option.some(1)
* parsePositive(-1) // => Option.none()
* ```
*
* @see {@link filter} to apply a predicate to an existing `Option`
* @see {@link toRefinement} for the inverse direction
*
* @stability stable
* @category lifting
* @since 2.0.0
*/
const liftPredicate = /*#__PURE__*/ dual(2, (b, predicate) => predicate(b) ? some(b) : none());
/**
* Checks whether an `Option` contains a value equivalent to the given one, using a
* custom `Equivalence`.
*
* **When to use**
*
* Use when you need to test whether an `Option` contains a value using a
* custom equality check.
*
* **Details**
*
* - `Some` where `isEquivalent(value, a)` is `true` → `true`
* - `Some` where not equivalent, or `None` → `false`
*
* **Example** (Checking with custom equivalence)
*
* ```ts import.meta.vitest
* import { Equivalence, Option } from "effect"
*
* const check = Option.containsWith(Equivalence.strictEqual<number>())
*
* Option.some(2).pipe(check(2)) // => true
* Option.some(1).pipe(check(2)) // => false
* Option.none().pipe(check(2)) // => false
* ```
*
* @see {@link contains} for a version using default equality
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const containsWith = (isEquivalent) => dual(2, (self, a) => isNone(self) ? false : isEquivalent(self.value, a));
/**
* Checks whether an `Option` contains a value equal to the given one, using default
* structural equality.
*
* **When to use**
*
* Use when you need a quick membership test for an `Option` value using
* standard equality.
*
* **Details**
*
* - `Some` where `Equal.equals(value, a)` is `true` → `true`
* - `Some` where not equal, or `None` → `false`
*
* **Example** (Checking containment)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* Option.some(2).pipe(Option.contains(2)) // => true
* Option.some(1).pipe(Option.contains(2)) // => false
* Option.none().pipe(Option.contains(2)) // => false
* ```
*
* @see {@link containsWith} for custom equality
* @see {@link exists} to test with a predicate
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const contains = /*#__PURE__*/ containsWith(/*#__PURE__*/ asEquivalence());
/**
* Checks whether the value in a `Some` satisfies a predicate or refinement.
*
* **When to use**
*
* Use to check a condition on an optional value without unwrapping
*
* **Details**
*
* - `None` → `false`
* - `Some` where `predicate(value)` is `true` → `true`
* - `Some` where `predicate(value)` is `false` → `false`
* - With a refinement, narrows the `Option` type on `true`
*
* **Example** (Testing a condition)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const isEven = (n: number) => n % 2 === 0
*
* Option.some(2).pipe(Option.exists(isEven)) // => true
* Option.some(1).pipe(Option.exists(isEven)) // => false
* Option.none().pipe(Option.exists(isEven)) // => false
* ```
*
* @see {@link filter} to keep or discard based on a predicate
* @see {@link contains} to test for a specific value
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const exists = /*#__PURE__*/ dual(2, (self, refinement) => isNone(self) ? false : refinement(self.value));
/**
* Gives a name to the value of an `Option`, creating a single-key record
* inside `Some`. Starting point for the do notation pipeline.
*
* **When to use**
*
* Use when you need to start an `Option` do notation chain by naming the first
* value.
*
* **Example** (Starting do notation)
*
* ```ts import.meta.vitest
* import { Option, pipe } from "effect"
*
* pipe(
*   Option.some(2),
*   Option.bindTo("x"),
*   Option.bind("y", () => Option.some(3)),
*   Option.let("sum", ({ x, y }) => x + y)
* ) // => Option.some({ x: 2, y: 3, sum: 5 })
* ```
*
* @see {@link Do} for starting with an empty record
* @see {@link bind} to add `Option` values
* @see {@link let_ let} to add plain values
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const bindTo$2 = /*#__PURE__*/ bindTo$3(map$5);
const let_$2 = /*#__PURE__*/ let_$3(map$5);
/**
* Adds an `Option` value to the do notation record under a given name. If the
* `Option` is `None`, the whole pipeline short-circuits to `None`.
*
* **When to use**
*
* Use when you need to sequence `Option` computations in do notation.
*
* **Example** (Binding Option values)
*
* ```ts import.meta.vitest
* import { Option, pipe } from "effect"
*
* pipe(
*   Option.Do,
*   Option.bind("x", () => Option.some(2)),
*   Option.bind("y", () => Option.some(3)),
*   Option.let("sum", ({ x, y }) => x + y),
*   Option.filter(({ x, y }) => x * y > 5)
* ) // => Option.some({ x: 2, y: 3, sum: 5 })
* ```
*
* @see {@link Do} for starting the chain
* @see {@link let_ let} to add plain values
* @see {@link bindTo} to start by naming an existing `Option`
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const bind$2 = /*#__PURE__*/ bind$3(map$5, flatMap$4);
/**
* Provides an `Option` containing an empty record `{}`, used as the starting point for
* do notation chains.
*
* **When to use**
*
* Use when you need to start an `Option` do notation pipeline before adding
* bindings.
*
* **Example** (Building Option pipelines with do notation)
*
* ```ts import.meta.vitest
* import { Option, pipe } from "effect"
*
* pipe(
*   Option.Do,
*   Option.bind("x", () => Option.some(2)),
*   Option.bind("y", () => Option.some(3)),
*   Option.let("sum", ({ x, y }) => x + y),
*   Option.filter(({ x, y }) => x * y > 5)
* ) // => Option.some({ x: 2, y: 3, sum: 5 })
* ```
*
* @see {@link bind} to add `Option` values
* @see {@link let_ let} to add plain values
* @see {@link bindTo} to start by naming an existing `Option`
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const Do$2 = /*#__PURE__*/ some({});
/**
* Provides generator-based syntax for `Option`, similar to `async`/`await` but for
* optional values. Yielding a `None` short-circuits the generator to `None`.
*
* **When to use**
*
* Use when you need generator syntax for a sequence of `Option` steps that
* should short-circuit on `None`.
*
* **Details**
*
* - Each `yield*` unwraps a `Some` value or short-circuits to `None`
* - The return value is wrapped in `Some`
* - No `Effect` runtime is needed
*
* **Example** (Sequencing Option computations with generator syntax)
*
* ```ts import.meta.vitest
* import { Option } from "effect"
*
* const maybeName: Option.Option<string> = Option.some("John")
* const maybeAge: Option.Option<number> = Option.some(25)
*
* Option.gen(function*() {
*   const name = (yield* maybeName).toUpperCase()
*   const age = yield* maybeAge
*   return { name, age }
* }) // => Option.some({ name: "JOHN", age: 25 })
* ```
*
* @see {@link Do} / {@link bind} for the do notation alternative
*
* @stability stable
* @category generators
* @since 2.0.0
*/
const gen$2 = (...args) => {
	const iterator = (args.length === 1 ? args[0] : args[1].bind(args[0]))();
	let state = iterator.next();
	while (!state.done) {
		const current = state.value;
		if (isNone(current)) return current;
		state = iterator.next(current.value);
	}
	return some(state.value);
};
/**
* Creates a `Reducer` for `Option<A>` that prioritizes the first non-`None`
* value and combines values when both are `Some`.
*
* **When to use**
*
* Use to build an `Option` reducer that falls back to the first available value
* when either side may be absent.
*
* **Details**
*
* - `None` + `None` → `None`
* - `Some(a)` + `None` → `Some(a)`
* - `None` + `Some(b)` → `Some(b)`
* - `Some(a)` + `Some(b)` → `Some(combine(a, b))`
* - Initial value is `None`
*
* **Example** (Reducing with first-wins semantics)
*
* ```ts import.meta.vitest
* import { Number, Option } from "effect"
*
* const reducer = Option.makeReducer(Number.ReducerSum)
* reducer.combineAll([Option.some(1), Option.none(), Option.some(2)]) // => Option.some(3)
* ```
*
* @see {@link makeReducerFailFast} for fail-fast semantics
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeReducer(combiner) {
	return make$7((self, that) => {
		if (isNone(self)) return that;
		if (isNone(that)) return self;
		return some(combiner.combine(self.value, that.value));
	}, none());
}
/**
* Creates a `Combiner` for `Option<A>` with fail-fast semantics: returns `None`
* if either operand is `None`.
*
* **When to use**
*
* Use when you need an `Option` combiner that returns `None` unless both
* operands are `Some`.
*
* **Details**
*
* - `None` + anything → `None`
* - anything + `None` → `None`
* - `Some(a)` + `Some(b)` → `Some(combine(a, b))`
*
* **Example** (Fail-fast combining)
*
* ```ts import.meta.vitest
* import { Number, Option } from "effect"
*
* const combiner = Option.makeCombinerFailFast(Number.ReducerSum)
* combiner.combine(Option.some(1), Option.some(2)) // => Option.some(3)
* combiner.combine(Option.some(1), Option.none()) // => Option.none()
* ```
*
* @see {@link makeReducerFailFast} to get a full `Reducer`
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeCombinerFailFast(combiner) {
	return make$8((self, that) => {
		if (isNone(self) || isNone(that)) return none();
		return some(combiner.combine(self.value, that.value));
	});
}
/**
* Creates a `Reducer` for `Option<A>` by lifting an existing `Reducer` with
* fail-fast semantics.
*
* **When to use**
*
* Use when you need to reduce `Option` values with fail-fast semantics, where
* any `None` aborts the entire result instead of being skipped.
*
* **Details**
*
* - Initial value is `Some(reducer.initialValue)`
* - Combines only when both operands are `Some`
* - Any `None` causes the result to become `None` immediately
*
* **Example** (Fail-fast reducing)
*
* ```ts import.meta.vitest
* import { Number, Option } from "effect"
*
* const reducer = Option.makeReducerFailFast(Number.ReducerSum)
* reducer.combineAll([Option.some(1), Option.some(2)]) // => Option.some(3)
* reducer.combineAll([Option.some(1), Option.none()]) // => Option.none()
* ```
*
* @see {@link makeCombinerFailFast} for just the combiner
* @see {@link makeReducer} for non-fail-fast semantics
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeReducerFailFast(reducer) {
	const combine = makeCombinerFailFast(reducer).combine;
	const initialValue = some(reducer.initialValue);
	return make$7(combine, initialValue, (collection) => {
		let out = initialValue;
		for (const value of collection) {
			out = combine(out, value);
			if (isNone(out)) return out;
		}
		return out;
	});
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Context.js
/**
* Runtime type identifier attached to `Context` service keys and used by
* `isKey` to recognize them.
*
* @stability stable
* @category type IDs
* @since 4.0.0
*/
const ServiceTypeId = "~effect/Context/Service";
/**
* Creates a `Context` service key.
*
* **When to use**
*
* Use when you need to define a context service key for a dependency that must
* be provided by the surrounding context.
*
* **Details**
*
* Call `Context.Service("Key")` for a function-style key, or use the two-stage
* form `Context.Service<Self, Shape>()("Key")` for class-style service
* declarations. The returned key can be yielded as an Effect and passed to
* `Context.make`, `Context.add`, and the Context getter functions.
*
* **Gotchas**
*
* The string key is the runtime identity of the service. Reusing the same key
* string for unrelated services makes them occupy the same slot in a
* `Context`.
*
* **Example** (Creating service keys)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* // Create a simple service
* const Database = Context.Service<{
*   query: (sql: string) => string
* }>("Database")
*
* // Create a service class
* class Config extends Context.Service<Config, {
*   port: number
* }>()("Config") {}
*
* // Use the services to create contexts
* const db = Context.make(Database, {
*   query: (sql) => `Result: ${sql}`
* })
* const config = Context.make(Config, { port: 8080 })
* Context.get(db, Database).query("SELECT 1") // => "Result: SELECT 1"
* Context.get(config, Config).port // => 8080
* ```
*
* @see {@link Reference} for service keys with default values
*
* @stability stable
* @category services
* @since 4.0.0
*/
const Service = function() {
	function KeyClass() {}
	const self = KeyClass;
	Object.setPrototypeOf(self, ServiceProto);
	const init = (key, options) => {
		self.key = key;
		if (options?.defaultValue) {
			self[ReferenceTypeId] = ReferenceTypeId;
			self.defaultValue = options.defaultValue;
		}
		if (options?.make) self.make = options.make;
		if (options?.fiberCached) fiberCachedKeys.add(key);
		return self;
	};
	return arguments.length > 0 ? init(arguments[0], arguments[1]) : init;
};
const ServiceProto = /*#__PURE__*/ Object.assign({ [ServiceTypeId]: ServiceTypeId }, /*#__PURE__*/ Prototype({
	label: "Service",
	evaluate(fiber) {
		return exitSucceed(get$1(fiber.context, this));
	}
}), {
	toJSON() {
		return {
			_id: "Service",
			key: this.key
		};
	},
	of(self) {
		return self;
	},
	context(self) {
		return make$4(this, self);
	},
	use(f) {
		return withFiber$1((fiber) => f(get$1(fiber.context, this)));
	},
	useSync(f) {
		return withFiber$1((fiber) => exitSucceed(f(get$1(fiber.context, this))));
	}
});
const ReferenceTypeId = "~effect/Context/Reference";
const TypeId$8 = "~effect/Context";
const FlattenAfterBaseHits = 8;
const makeFlat = (cacheRoot, base, maxDepth) => {
	const self = Object.create(Proto);
	self.cacheRoot = cacheRoot ?? {};
	self.base = base;
	self.depth = 0;
	self.maxDepth = maxDepth;
	return self;
};
const makeOverlay = (cacheRoot, base, overlay, depth, maxDepth) => {
	const self = Object.create(OverlayProto);
	self.cacheRoot = cacheRoot ?? {};
	self.base = base;
	self.overlay = overlay;
	self.depth = depth;
	self._flat = void 0;
	self.baseHits = 0;
	self.maxDepth = maxDepth;
	return self;
};
const applyOverlays = (map, overlay) => {
	if (!overlay) return;
	applyOverlays(map, overlay.parent);
	map.set(overlay.key, overlay.value);
};
const replaceOverlay = (overlay, key, value) => {
	let target = overlay;
	while (target !== void 0 && target.key !== key) target = target.parent;
	if (target === void 0) return void 0;
	const replaced = {
		key,
		value,
		parent: target.parent
	};
	let head;
	let tail;
	for (let node = overlay; node !== target; node = node.parent) {
		const copy = {
			key: node.key,
			value: node.value,
			parent: replaced
		};
		if (tail === void 0) head = copy;
		else tail.parent = copy;
		tail = copy;
	}
	return head ?? replaced;
};
const flatten$2 = (self) => {
	if (self._flat) return self._flat;
	if (!self.overlay) return self._flat = self.base;
	const map = new Map(self.base);
	applyOverlays(map, self.overlay);
	return self._flat = map;
};
const copyMap = (self) => {
	const map = new Map(self._flat ?? self.base);
	if (!self._flat) applyOverlays(map, self.overlay);
	return map;
};
const withFlat = (self, f) => {
	const map = copyMap(self);
	f(map);
	return makeFlat(void 0, map, self.maxDepth);
};
const notFound = /*#__PURE__*/ Symbol();
const lookup = (self, key) => {
	const impl = self;
	if (impl.overlay !== void 0) return overlayLookup(impl, key);
	const value = impl.base.get(key);
	return value === void 0 && !impl.base.has(key) ? notFound : value;
};
const overlayLookup = (self, key) => {
	for (let overlay = self.overlay; overlay; overlay = overlay.parent) if (overlay.key === key) return overlay.value;
	const value = self.base.get(key);
	if (value === void 0 && !self.base.has(key)) return notFound;
	if (++self.baseHits >= self.base.size && self.baseHits >= FlattenAfterBaseHits) {
		self.base = self.mapUnsafe;
		self.overlay = void 0;
		self.depth = 0;
	}
	return value;
};
/**
* Creates a `Context` from an existing service map.
*
* **When to use**
*
* Use when constructing a low-level `Context` from a trusted map whose lifecycle
* you control.
*
* **Details**
*
* `options.maxDepth` sets how many distinct services `add` or `merge` keep as
* overlays before the context is rebased into a flat map (default `8`).
* Re-adding an overlaid service replaces it and does not count toward the
* limit. Lower values make lookups cheaper, higher values make additions to a
* large base cheaper. Invalid values fall back to the default.
*
* Contexts derived with `add`, `pick`, `omit`, and `merge` keep the setting
* (`merge` from its first non-empty argument). `make`, `empty`, and `mergeAll`
* use the default. Layers are combined with `mergeAll`, so apply it to the
* final context rather than inside a layer.
*
* **Gotchas**
*
* Excessively large `maxDepth` values can cause stack overflow when overlays
* are materialized or rebased. Choose a modest value.
*
* The provided map is retained without copying and must not be mutated after
* construction. Prefer `empty`, `make`, `add`, or `merge` for normal Context
* construction.
*
* **Example** (Creating a context from a map)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* // Create a context from a Map (unsafe)
* const map = new Map([
*   ["Logger", { log: (_msg: string) => {} }]
* ])
*
* const context = Context.makeUnsafe(map)
* context.mapUnsafe.size // => 1
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeUnsafe$2 = (mapUnsafe, options) => {
	const maxDepth = options?.maxDepth;
	return makeFlat(void 0, mapUnsafe, Number.isInteger(maxDepth) && maxDepth >= 0 ? maxDepth : 8);
};
const Proto = {
	get mapUnsafe() {
		return this.base;
	},
	...PipeInspectableProto,
	[TypeId$8]: { _Services: identity },
	toJSON() {
		return {
			_id: "Context",
			services: Array.from(this.mapUnsafe, ([key, value]) => ({
				key,
				value
			}))
		};
	},
	[symbol](that) {
		if (!isContext(that)) return false;
		const self = this.mapUnsafe;
		const other = that.mapUnsafe;
		if (self.size !== other.size) return false;
		for (const [key, value] of self) if (!other.has(key) || !equals$1(value, other.get(key))) return false;
		return true;
	},
	[symbol$1]() {
		return number(this.mapUnsafe.size);
	}
};
const OverlayProto = /*#__PURE__*/ Object.create(Proto, { mapUnsafe: {
	get() {
		return flatten$2(this);
	},
	enumerable: true,
	configurable: true
} });
/** @internal */
const hasSameCache = (self, that) => self.cacheRoot === that.cacheRoot;
/**
* Checks whether the provided argument is a `Context`.
*
* **When to use**
*
* Use to narrow an unknown value before passing it to APIs that require a
* `Context`.
*
* **Details**
*
* This checks the runtime `Context` marker and does not inspect which services
* the context contains.
*
* **Gotchas**
*
* This guard only proves that the value is a `Context`; it does not prove that
* any specific service is present.
*
* **Example** (Checking for contexts)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
* Context.isContext(Context.empty()) // => true
* ```
*
* @see {@link isKey} for checking service keys
* @see {@link isReference} for checking references with defaults
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isContext = (u) => hasProperty$1(u, TypeId$8);
/**
* Checks whether the provided argument is a `Reference`.
*
* **Example** (Checking for references)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* const LoggerRef = Context.Reference("Logger", {
*   defaultValue: () => ({ log: (_msg: string) => {} })
* })
*
* Context.isReference(LoggerRef) // => true
* Context.isReference(Context.Service("Key")) // => false
* ```
*
* @stability stable
* @category guards
* @since 3.11.0
*/
const isReference = (u) => !!u[ReferenceTypeId];
/**
* Returns an empty `Context`.
*
* **Example** (Creating an empty context)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
* Context.empty().mapUnsafe.size // => 0
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const empty$3 = () => emptyContext;
const emptyContext = /*#__PURE__*/ makeUnsafe$2(/*#__PURE__*/ new Map());
/**
* Creates a new `Context` with a single service associated to the key.
*
* **Example** (Creating a context with one service)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
*
* const context = Context.make(Port, { PORT: 8080 })
*
* Context.get(context, Port).PORT // => 8080
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$4 = (key, service) => makeUnsafe$2((/* @__PURE__ */ new Map()).set(key.key, service));
/**
* Adds a service to a given `Context`.
*
* **When to use**
*
* Use when you need to store a known service value in a `Context`.
*
* **Details**
*
* If the context already contains the same service key, the new service
* replaces the previous one.
*
* **Example** (Adding a service to a context)
*
* ```ts import.meta.vitest
* import { Context, pipe } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const someContext = Context.make(Port, { PORT: 8080 })
*
* const context = pipe(
*   someContext,
*   Context.add(Timeout, { TIMEOUT: 5000 })
* )
*
* const values = [Context.get(context, Port).PORT, Context.get(context, Timeout).TIMEOUT]
* values // => [8080, 5000]
* ```
*
* @see {@link addOrOmit} for adding or removing a service from an `Option`
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const add = /*#__PURE__*/ dual(3, (self, key, service) => addUnsafe(self, key.key, service));
/**
* Adds a service by key to a given `Context` using a string key.
*
* @stability stable
* @category combining
* @since 4.0.0
*/
const addUnsafe = (self, key, service) => {
	const impl = self;
	const cacheRoot = fiberCachedKeys.has(key) ? void 0 : impl.cacheRoot;
	const overlay = replaceOverlay(impl.overlay, key, service);
	if (overlay !== void 0) return makeOverlay(cacheRoot, impl.base, overlay, impl.depth, impl.maxDepth);
	if (impl.depth >= impl.maxDepth) {
		const map = copyMap(impl);
		map.set(key, service);
		return makeFlat(cacheRoot, map, impl.maxDepth);
	}
	return makeOverlay(cacheRoot, impl.base, {
		key,
		value: service,
		parent: impl.overlay
	}, impl.depth + 1, impl.maxDepth);
};
/**
* Returns the service currently stored for a key, or `undefined` when the key
* is absent.
*
* **When to use**
*
* Use when you need to read the service stored for a key without resolving
* `Context.Reference` defaults.
*
* **Gotchas**
*
* This is a raw lookup and does not resolve default values for
* `Context.Reference` keys.
*
* @see {@link getOption} for a reference-aware optional lookup
*
* @stability stable
* @category getters
* @since 4.0.0
*/
const getOrUndefined$1 = /*#__PURE__*/ dual(2, (self, key) => getOrUndefinedUnsafe(self, key.key));
/** @internal */
const getOrUndefinedUnsafe = (self, key) => {
	const value = lookup(self, key);
	return value === notFound ? void 0 : value;
};
/**
* Gets the service for a key, throwing if an absent non-reference key cannot be
* resolved.
*
* **When to use**
*
* Use when you need to read a service from a context whose type does not prove
* the service is present.
*
* **Details**
*
* If the key is a `Context.Reference` and no override is stored in the
* context, its cached default value is returned. For absent non-reference keys,
* this function throws a {@link ServiceNotFoundError}.
*
* **Example** (Getting services unsafely)
*
* ```ts import.meta.vitest
* import { Context, Option } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const context = Context.make(Port, { PORT: 8080 })
*
* Context.getUnsafe(context, Port).PORT // => 8080
* Context.getOption(context, Timeout) // => Option.none()
* ```
*
* @see {@link get} for type-checked service access
* @see {@link getOption} for optional service access
*
* @stability stable
* @category unsafe
* @since 4.0.0
*/
const getUnsafe = /*#__PURE__*/ dual(2, (self, service) => {
	const value = lookup(self, service.key);
	if (value === notFound) {
		if (isReference(service)) return getDefaultValue(service);
		throw serviceNotFoundError(service);
	}
	return value;
});
/**
* Gets a service from the context that corresponds to the given key.
*
* **When to use**
*
* Use when you need type-checked access to a service already included in the
* context type.
*
* **Example** (Getting a service from a context)
*
* ```ts import.meta.vitest
* import { Context, pipe } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const context = pipe(
*   Context.make(Port, { PORT: 8080 }),
*   Context.add(Timeout, { TIMEOUT: 5000 })
* )
*
* Context.get(context, Timeout).TIMEOUT // => 5000
* ```
*
* @see {@link getOption} for optional service access
* @see {@link getOrElse} for fallback values
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const get$1 = getUnsafe;
const defaultValueCacheKey = "~effect/Context/defaultValue";
const getDefaultValue = (ref) => {
	if (defaultValueCacheKey in ref) return ref[defaultValueCacheKey];
	return ref[defaultValueCacheKey] = ref.defaultValue();
};
/**
* Shares the runtime default with reference lookups without changing
* `ref.defaultValue()`.
*
* @internal
*/
const shareDefaultValue = (ref, shared) => Object.defineProperty(ref, defaultValueCacheKey, { get: shared });
/**
* Reads a reference, falling back to its cached default.
*
* @internal
*/
const getReferenceUnsafe = (self, ref) => {
	const value = lookup(self, ref.key);
	return value === notFound ? getDefaultValue(ref) : value;
};
const ServiceNotFoundErrorTypeId = "~effect/Context/ServiceNotFoundError";
const serviceNotFoundError = (service) => {
	const error = Object.assign(/* @__PURE__ */ new Error(`Service not found${service.key ? `: ${service.key}` : ""}`), { key: service.key });
	Object.defineProperty(error, ServiceNotFoundErrorTypeId, { value: ServiceNotFoundErrorTypeId });
	if (error.stack) {
		const lines = error.stack.split("\n");
		lines.splice(1, 3);
		error.stack = lines.join("\n");
	}
	return error;
};
/**
* Gets the service for a key safely wrapped in an `Option`.
*
* **When to use**
*
* Use when you need to read a `Context` service as an `Option` so absence is
* represented as data.
*
* **Details**
*
* Returns `Option.some` when the service is stored in the context. If the key
* is a `Context.Reference` and no override is stored, returns `Option.some` of
* the cached default value. Missing non-reference keys return `Option.none`.
*
* **Example** (Getting optional services)
*
* ```ts import.meta.vitest
* import { Context, Option } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const context = Context.make(Port, { PORT: 8080 })
*
* Context.getOption(context, Port) // => Option.some({ PORT: 8080 })
* Context.getOption(context, Timeout) // => Option.none()
* ```
*
* @see {@link getOrElse} for returning a fallback value directly
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOption = /*#__PURE__*/ dual(2, (self, service) => {
	const value = lookup(self, service.key);
	if (value !== notFound) return some(value);
	return isReference(service) ? some(getDefaultValue(service)) : none();
});
/**
* Merges two `Context`s into one.
*
* **When to use**
*
* Use when you need to combine two contexts.
*
* **Details**
*
* When both contexts contain the same service key, the service from `that`
* overrides the service from `self`.
*
* The result shares the map underlying `self` when the overlays of `self` and
* the services of `that` together have at most `maxDepth` distinct keys (see
* {@link makeUnsafe}) and none of `that`'s keys is in that map. Otherwise
* `self` is copied, so a replaced service is not kept alive.
*
* **Example** (Merging two contexts)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const firstContext = Context.make(Port, { PORT: 8080 })
* const secondContext = Context.make(Timeout, { TIMEOUT: 5000 })
*
* const context = Context.merge(firstContext, secondContext)
*
* const values = [Context.get(context, Port).PORT, Context.get(context, Timeout).TIMEOUT]
* values // => [8080, 5000]
* ```
*
* @see {@link mergeAll} for merging more than two contexts at once
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const merge$2 = /*#__PURE__*/ dual(2, (self, that) => {
	const impl = self;
	if (impl.overlay === void 0 && impl.base.size === 0) return that;
	const right = that.mapUnsafe;
	if (right.size === 0) return self;
	let cacheRoot = isContext(impl.cacheRoot) ? void 0 : impl.cacheRoot;
	if (right.size <= impl.maxDepth) {
		let overlay = impl.overlay;
		let depth = impl.depth;
		for (const [key, value] of right) {
			if (fiberCachedKeys.has(key)) cacheRoot = void 0;
			if (impl.base.has(key)) {
				overlay = void 0;
				break;
			}
			const replaced = replaceOverlay(overlay, key, value);
			if (replaced) overlay = replaced;
			else if (depth < impl.maxDepth) {
				overlay = {
					key,
					value,
					parent: overlay
				};
				depth++;
			} else {
				overlay = void 0;
				break;
			}
		}
		if (overlay) return makeOverlay(cacheRoot, impl.base, overlay, depth, impl.maxDepth);
	}
	const map = copyMap(impl);
	right.forEach((value, key) => {
		if (fiberCachedKeys.has(key)) cacheRoot = void 0;
		map.set(key, value);
	});
	return makeFlat(cacheRoot, map, impl.maxDepth);
});
/**
* Merges any number of `Context`s into one.
*
* **When to use**
*
* Use when you need to combine a variadic list of contexts.
*
* **Details**
*
* When multiple contexts contain the same service key, the service from the
* last context with that key is kept.
*
* **Example** (Merging multiple contexts)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
* const Host = Context.Service<{ HOST: string }>("Host")
*
* const firstContext = Context.make(Port, { PORT: 8080 })
* const secondContext = Context.make(Timeout, { TIMEOUT: 5000 })
* const thirdContext = Context.make(Host, { HOST: "localhost" })
*
* const context = Context.mergeAll(
*   firstContext,
*   secondContext,
*   thirdContext
* )
*
* context.mapUnsafe.size // => 3
* ```
*
* @see {@link merge} for merging two contexts
*
* @stability stable
* @category combining
* @since 3.12.0
*/
const mergeAll$1 = (...ctxs) => {
	const map = /* @__PURE__ */ new Map();
	for (let i = 0; i < ctxs.length; i++) ctxs[i].mapUnsafe.forEach((value, key) => {
		map.set(key, value);
	});
	return makeUnsafe$2(map);
};
/**
* Returns a new `Context` with the specified service keys removed.
*
* **When to use**
*
* Use when you want to remove a denylist of services from a `Context`.
*
* **Example** (Omitting services from a context)
*
* ```ts import.meta.vitest
* import { Context, Option, pipe } from "effect"
*
* const Port = Context.Service<{ PORT: number }>("Port")
* const Timeout = Context.Service<{ TIMEOUT: number }>("Timeout")
*
* const someContext = pipe(
*   Context.make(Port, { PORT: 8080 }),
*   Context.add(Timeout, { TIMEOUT: 5000 })
* )
*
* const context = pipe(someContext, Context.omit(Timeout))
*
* Context.getOption(context, Port) // => Option.some({ PORT: 8080 })
* Context.getOption(context, Timeout) // => Option.none()
* ```
*
* @see {@link pick} for keeping selected services
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const omit = (...keys) => (self) => withFlat(self, (map) => {
	for (let i = 0; i < keys.length; i++) map.delete(keys[i].key);
});
/**
* Creates a context key with a default value.
*
* **When to use**
*
* Use when you need to define a context key with a lazily computed default
* value.
*
* **Details**
*
* `Context.Reference` allows you to create a key that can hold a value. You
* can provide a default value for the service, which will automatically be used
* when the context is accessed, or override it with a custom implementation
* when needed. The default value is computed lazily and cached on the
* reference.
*
* **Example** (Creating references with default values)
*
* ```ts import.meta.vitest
* import { Context } from "effect"
*
* // Create a reference with a default value
* const messages: Array<string> = []
* const LoggerRef = Context.Reference("Logger", {
*   defaultValue: () => ({ log: (msg: string) => messages.push(`Default: ${msg}`) })
* })
*
* // The reference provides the default value when accessed from an empty context
* const context = Context.empty()
* const logger = Context.get(context, LoggerRef)
*
* // You can also override the default value
* const customContext = Context.make(LoggerRef, {
*   log: (msg: string) => messages.push(`Custom: ${msg}`)
* })
* const customLogger = Context.get(customContext, LoggerRef)
* logger.log("default")
* customLogger.log("message")
* messages // => ["Default: default", "Custom: message"]
* ```
*
* @see {@link Service} for required services without default values
*
* @stability stable
* @category services
* @since 3.11.0
*/
const Reference = Service;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/array.js
/**
* @since 2.0.0
*/
/** @internal */
const isArrayNonEmpty$1 = (self) => self.length > 0;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/count.js
/**
* Normalizes a collection count to a non-negative integer. `NaN` and
* non-positive values become `0`; positive infinity is preserved.
*
* @internal
*/
const normalize = (n) => n > 0 ? Math.floor(n) : 0;
/**
* Normalizes a collection count to an integer greater than or equal to `1`.
*
* @internal
*/
const normalizeNonEmpty = (n) => Math.max(1, normalize(n));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Result.js
/**
* Creates a `Result` holding a `Success` value.
*
* **Details**
*
* - Use when you have a value and want to lift it into the `Result` type
* - The error type `E` defaults to `never`
*
* **Example** (Wrapping a value)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.succeed(42) // => Result.succeed(42)
* ```
*
* @see {@link fail} to create a Failure
* @see {@link void_ void} for a pre-built `Success<void>`
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const succeed$5 = succeed$6;
/**
* Creates a `Result` holding a `Failure` value.
*
* **When to use**
*
* Use to represent a failed `Result` with a typed failure value.
*
* **Details**
*
* - The success type `A` defaults to `never`
*
* **Example** (Creating a failure)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.fail("Something went wrong") // => Result.fail("Something went wrong")
* ```
*
* @see {@link succeed} to create a Success
* @see {@link mapError} to transform the error
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fail$5 = fail$6;
/**
* Converts an `Option<A>` into a `Result<A, E>`.
*
* **When to use**
*
* Use when an existing `Option` should become a `Result`, preserving `Some` as
* success and turning `None` into a caller-provided failure.
*
* **Details**
*
* - `Some<A>` becomes `Success<A>`
* - `None` becomes `Failure<E>` using the provided function
* - Supports both data-first and data-last (piped) usage
*
* **Example** (Converting an Option to a Result)
*
* ```ts import.meta.vitest
* import { Option, Result } from "effect"
*
* Result.fromOption(Option.some(1), () => "missing") // => Result.succeed(1)
*
* Result.fromOption(Option.none(), () => "missing") // => Result.fail("missing")
* ```
*
* @see {@link getSuccess} to extract the success value as an Option
* @see {@link getFailure} to extract the failure value as an Option
* @see {@link fromNullishOr} to build a Result from nullable values
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromOption$2 = fromOption$3;
const try_$2 = (evaluate) => {
	if (isFunction(evaluate)) try {
		return succeed$5(evaluate());
	} catch (e) {
		return fail$5(e);
	}
	else try {
		return succeed$5(evaluate.try());
	} catch (e) {
		return fail$5(evaluate.catch(e));
	}
};
/**
* Checks whether a `Result` is a `Failure`.
*
* **When to use**
*
* Use to narrow a known `Result` to the `Failure` variant.
*
* **Details**
*
* - Acts as a TypeScript type guard, narrowing to `Failure<A, E>`
* - After narrowing, you can access `.failure` to read the error value
*
* **Example** (Narrowing to failure)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* const result = Result.fail("oops")
*
* if (Result.isFailure(result)) {
*   result.failure // => "oops"
* }
* ```
*
* @see {@link isSuccess} for the opposite check
* @see {@link isResult} to check if a value is any Result
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isFailure$3 = isFailure$4;
/**
* Checks whether a `Result` is a `Success`.
*
* **When to use**
*
* Use to narrow a known `Result` to the `Success` variant.
*
* **Details**
*
* - Acts as a TypeScript type guard, narrowing to `Success<A, E>`
* - After narrowing, you can access `.success` to read the value
*
* **Example** (Narrowing to success)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* const result = Result.succeed(42)
*
* if (Result.isSuccess(result)) {
*   result.success // => 42
* }
* ```
*
* @see {@link isFailure} for the opposite check
* @see {@link isResult} to check if a value is any Result
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isSuccess$3 = isSuccess$4;
/**
* Transforms the failure channel of a `Result`, leaving the success channel unchanged.
*
* **When to use**
*
* Use to transform only the failure channel while preserving success values.
*
* **Details**
*
* - If the result is a `Failure`, applies `f` to the error and returns a new `Failure`
* - If the result is a `Success`, returns it as-is
*
* **Example** (Adding context to an error)
*
* ```ts import.meta.vitest
* import { pipe, Result } from "effect"
*
* pipe(
*   Result.fail("not found"),
*   Result.mapError((e) => `Error: ${e}`)
* ) // => Result.fail("Error: not found")
* ```
*
* @see {@link map} to transform only the success value
* @see {@link mapBoth} to transform both channels
*
* @stability stable
* @category mapping
* @since 4.0.0
*/
const mapError$3 = /*#__PURE__*/ dual(2, (self, f) => isFailure$3(self) ? fail$5(f(self.failure)) : self);
/**
* Transforms the success channel of a `Result`, leaving the failure channel unchanged.
*
* **When to use**
*
* Use to apply a transformation to the success value of a `Result` while
* preserving any existing failure.
*
* **Details**
*
* - If the result is a `Success`, applies `f` to the value and returns a new `Success`
* - If the result is a `Failure`, returns it as-is
* - Use {@link flatMap} if `f` returns a `Result` (to avoid nested Results)
*
* **Example** (Doubling the success value)
*
* ```ts import.meta.vitest
* import { pipe, Result } from "effect"
*
* pipe(
*   Result.succeed(3),
*   Result.map((n) => n * 2)
* ) // => Result.succeed(6)
* ```
*
* @see {@link mapError} to transform only the error value
* @see {@link mapBoth} to transform both channels
* @see {@link flatMap} when `f` returns a `Result`
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map$4 = /*#__PURE__*/ dual(2, (self, f) => isSuccess$3(self) ? succeed$5(f(self.success)) : self);
/**
* Folds a `Result` into a single value by applying one of two functions.
*
* **When to use**
*
* Use when a `Result`'s success and failure branches should be collapsed into
* one plain output type.
*
* **Details**
*
* - Applies `onSuccess` if the result is a `Success`
* - Applies `onFailure` if the result is a `Failure`
* - Both branches must return the same type (or a common supertype)
*
* **Example** (Folding to a string)
*
* ```ts import.meta.vitest
* import { pipe, Result } from "effect"
*
* const format = Result.match({
*   onSuccess: (n: number) => `Got ${n}`,
*   onFailure: (e: string) => `Err: ${e}`
* })
*
* format(Result.succeed(42)) // => "Got 42"
*
* format(Result.fail("timeout")) // => "Err: timeout"
* ```
*
* @see {@link merge} to extract `A | E` without mapping
* @see {@link getOrElse} to unwrap only the success with a fallback
*
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const match$4 = /*#__PURE__*/ dual(2, (self, { onFailure, onSuccess }) => isFailure$3(self) ? onFailure(self.failure) : onSuccess(self.success));
/**
* Unwraps a `Result` into `A | E` by returning the inner value regardless
* of whether it is a success or failure.
*
* **Details**
*
* - `Success<A>` returns `A`
* - `Failure<E>` returns `E`
* - Useful when both channels share a compatible type
*
* **Example** (Extracting the inner value)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.merge(Result.succeed(42)) // => 42
*
* Result.merge(Result.fail("error")) // => "error"
* ```
*
* @see {@link match} to map each branch to a common type
* @see {@link getOrElse} to provide a fallback for failures
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const merge$1 = /*#__PURE__*/ match$4({
	onFailure: identity,
	onSuccess: identity
});
/**
* Extracts the success value, or computes a fallback from the error.
*
* **When to use**
*
* Use when you need the success value from a `Result`, with a fallback computed
* from the failure value.
*
* **Details**
*
* - `Success<A>` returns the inner value
* - `Failure<E>` applies `onFailure` to the error and returns the result
* - The return type is `A | A2` (union of both branches)
*
* **Example** (Providing a fallback)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.getOrElse(Result.succeed(1), () => 0) // => 1
*
* Result.getOrElse(Result.fail("err"), () => 0) // => 0
* ```
*
* @see {@link getOrNull} / {@link getOrUndefined} for simpler fallbacks
* @see {@link getOrThrow} to throw on failure
* @see {@link match} to map both branches
* @see {@link orElse} to recover with another Result instead of unwrapping
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrElse = /*#__PURE__*/ dual(2, (self, onFailure) => isFailure$3(self) ? onFailure(self.failure) : self.success);
/**
* Extracts the success value, or returns `undefined` on failure.
*
* **When to use**
*
* Use when you need to pass failed `Result` values to APIs that represent
* absence as `undefined`.
*
* **Details**
*
* - `Success<A>` returns `A`
* - `Failure<E>` returns `undefined`
*
* **Example** (Unwrapping to optional)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.getOrUndefined(Result.succeed(1)) // => 1
*
* Result.getOrUndefined(Result.fail("err")) // => undefined
* ```
*
* @see {@link getOrNull} to return `null` instead
* @see {@link getOrElse} for a custom fallback
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrUndefined = /*#__PURE__*/ getOrElse(constUndefined);
/**
* Extracts the success value or throws a custom error derived from the failure.
*
* **When to use**
*
* Use when converting a `Result` into a thrown exception with a custom error
* message or error type.
*
* **Details**
*
* - `Success<A>` returns `A`
* - `Failure<E>` throws the value returned by `onFailure(e)`
*
* **Example** (Throwing a custom error)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.getOrThrowWith(Result.succeed(1), () => new Error("fail")) // => 1
*
* const failure = Result.try({
*   try: () => Result.getOrThrowWith(
*     Result.fail("oops"),
*     (error) => new Error(`Unexpected: ${error}`)
*   ),
*   catch: (error) => (error as Error).message
* })
* Result.merge(failure) // => "Unexpected: oops"
* ```
*
* @see {@link getOrThrow} to throw the raw failure value
* @see {@link getOrElse} for a non-throwing alternative
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrThrowWith = /*#__PURE__*/ dual(2, (self, onFailure) => {
	if (isSuccess$3(self)) return self.success;
	throw onFailure(self.failure);
});
/**
* Extracts the success value or throws the raw failure value `E`.
*
* **When to use**
*
* Use when unchecked boundaries should turn failures into thrown exceptions.
*
* **Details**
*
* - `Success<A>` returns `A`
* - `Failure<E>` throws `E` directly
* - Use {@link getOrThrowWith} for a custom error object
*
* **Example** (Unwrapping or throwing)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* Result.getOrThrow(Result.succeed(1)) // => 1
*
* const failure = Result.try(() => Result.getOrThrow(Result.fail("error")))
* Result.merge(failure) // => "error"
* ```
*
* @see {@link getOrThrowWith} for custom error mapping
* @see {@link getOrElse} for a non-throwing alternative
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const getOrThrow = /*#__PURE__*/ getOrThrowWith(identity);
/**
* Chains a function that returns a `Result` onto a successful value.
*
* **When to use**
*
* Use to sequence `Result`-returning computations that should short-circuit on
* failure.
*
* **Details**
*
* - If `self` is a `Success`, applies `f` to the value and returns the resulting `Result`
* - If `self` is a `Failure`, short-circuits and returns it unchanged
* - The error types are merged into a union (`E | E2`)
* - This is the monadic `bind` / `>>=` for `Result`
*
* **Example** (Validating sequentially)
*
* ```ts import.meta.vitest
* import { pipe, Result } from "effect"
*
* pipe(
*   Result.succeed(5),
*   Result.flatMap((n) =>
*     n > 0 ? Result.succeed(n * 2) : Result.fail("not positive")
*   )
* ) // => Result.succeed(10)
* ```
*
* @see {@link andThen} for a more flexible variant that also accepts plain values
* @see {@link map} when `f` does not return a `Result`
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatMap$3 = /*#__PURE__*/ dual(2, (self, f) => isFailure$3(self) ? fail$5(self.failure) : f(self.success));
/**
* Collects a structure of `Result`s into a single `Result` of collected values.
*
* **When to use**
*
* Use to collect independent `Result` values into one `Result` while preserving
* the original structure.
*
* **Details**
*
* Accepts:
* - A tuple/array: returns `Result` with a tuple/array of success values
* - A struct (record): returns `Result` with a struct of success values
* - An iterable: returns `Result` with an array of success values
*
* Short-circuits on the first `Failure` encountered; later elements are not inspected.
* Struct inputs use own enumerable string and symbol properties.
* Non-enumerable and inherited properties are ignored.
*
* **Example** (Collecting a tuple and a struct)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
*
* // Tuple
* Result.all([Result.succeed(1), Result.succeed("two")]) // => Result.succeed([1, "two"])
*
* // Struct
* Result.all({ x: Result.succeed(1), y: Result.fail("err") }) // => Result.fail("err")
* ```
*
* @see {@link flatMap} for chaining two Results sequentially
* @see {@link gen} for generator-based composition of multiple Results
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const all$2 = (input) => {
	if (Symbol.iterator in input) {
		const out = [];
		for (const e of input) {
			if (isFailure$3(e)) return e;
			out.push(e.success);
		}
		return succeed$5(out);
	}
	const fields = input;
	const out = {};
	for (const key of ownEnumerableKeys(fields)) {
		const e = fields[key];
		if (isFailure$3(e)) return e;
		assignProperty(out, key, e.success);
	}
	return succeed$5(out);
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Iterable.js
/**
* Gets the first element of an `Iterable` without returning an `Option`.
*
* **When to use**
*
* Use when the `Iterable` is known to be non-empty and direct access to the
* first element is preferred over handling `Option.none`.
*
* **Gotchas**
*
* Throws if the `Iterable` is empty.
*
* **Example** (Getting the first element unsafely)
*
* ```ts import.meta.vitest
* import { Iterable } from "effect"
*
* const numbers = [1, 2, 3]
* Iterable.headUnsafe(numbers) // => 1
*
* const letters = "hello"
* Iterable.headUnsafe(letters) // => "h"
*
* // Iterable.headUnsafe(Iterable.empty<number>())
* // throws Error: "headUnsafe: empty iterable"
*
* // Use only when you're certain the iterable is non-empty
* const nonEmpty = Iterable.range(1, 10)
* Iterable.headUnsafe(nonEmpty) // => 1
* ```
*
* @stability stable
* @category getters
* @since 4.0.0
*/
const headUnsafe = (self) => {
	for (const a of self) return a;
	throw new Error("headUnsafe: empty iterable");
};
/**
* Returns the first element that satisfies the specified
* predicate, or `None` if no such element exists.
*
* **Example** (Finding the first match)
*
* ```ts import.meta.vitest
* import { Iterable, Option } from "effect"
*
* const numbers = [1, 3, 4, 6, 8]
* const firstEven = Iterable.findFirst(numbers, (x) => x % 2 === 0)
* firstEven // => Option.some(4)
*
* const firstGreaterThan10 = Iterable.findFirst(numbers, (x) => x > 10)
* firstGreaterThan10 // => Option.none()
*
* // With index
* const letters = ["a", "b", "c", "d"]
* const atEvenIndex = Iterable.findFirst(letters, (_, i) => i % 2 === 0)
* atEvenIndex // => Option.some("a")
*
* // Type refinement
* const mixed: Array<string | number> = [1, "hello", 2, "world"]
* const firstString = Iterable.findFirst(
*   mixed,
*   (x): x is string => typeof x === "string"
* )
* firstString // => Option.some("hello")
*
* // Transform during search
* const findSquareRoot = Iterable.findFirst([1, 4, 9, 16], (x) => {
*   const sqrt = Math.sqrt(x)
*   return Number.isInteger(sqrt) ? Option.some(sqrt) : Option.none()
* })
* findSquareRoot // => Option.some(1)
* ```
*
* @stability stable
* @category searching
* @since 2.0.0
*/
const findFirst$3 = /*#__PURE__*/ dual(2, (self, f) => {
	let i = 0;
	for (const a of self) {
		const o = f(a, i);
		if (isBoolean(o)) {
			if (o) return some(a);
		} else if (isSome(o)) return o;
		i++;
	}
	return none();
});
/**
* Filters an iterable to only include elements that match a predicate.
*
* **Details**
*
* This function creates a new iterable containing only the elements for which
* the predicate function returns true. Like map, this operation is lazy and
* elements are only tested when the iterable is consumed.
*
* **Example** (Filtering elements)
*
* ```ts import.meta.vitest
* import { Iterable } from "effect"
*
* // Filter even numbers
* const numbers = [1, 2, 3, 4, 5, 6]
* const evens = Iterable.filter(numbers, (x) => x % 2 === 0)
* Array.from(evens) // => [2, 4, 6]
*
* // Filter with index
* const items = ["a", "b", "c", "d"]
* const oddPositions = Iterable.filter(items, (_, i) => i % 2 === 1)
* Array.from(oddPositions) // => ["b", "d"]
*
* // Type refinement
* const mixed: Array<string | number> = ["hello", 42, "world", 100]
* const onlyStrings = Iterable.filter(
*   mixed,
*   (x): x is string => typeof x === "string"
* )
* Array.from(onlyStrings) // => ["hello", "world"]
*
* // Combine with map
* const processed = Iterable.map(
*   Iterable.filter([1, 2, 3, 4, 5], (x) => x > 2),
*   (x) => x * 10
* )
* Array.from(processed) // => [30, 40, 50]
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filter$2 = /*#__PURE__*/ dual(2, (self, predicate) => ({ *[Symbol.iterator]() {
	let i = 0;
	for (const a of self) if (predicate(a, i++)) yield a;
} }));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Array.js
/**
* Exposes the global array constructor.
*
* **When to use**
*
* Use to access native JavaScript array constructor methods such as `isArray`
* or `from` from the Effect module namespace.
*
* **Example** (Accessing the Array constructor)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.Array === globalThis.Array // => true
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Array$1 = globalThis.Array;
/**
* Creates a new `Array` of the specified length with all slots uninitialized.
*
* **When to use**
*
* Use when you need a pre-sized array that will be filled imperatively.
*
* **Details**
*
* `n` is rounded down. `NaN` and non-positive values are treated as `0`.
* Elements are typed as `A | undefined` because the slots are empty.
*
* **Example** (Allocating a fixed-size array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.allocate<number>(3).length // => 3
* ```
*
* @see {@link makeBy} — create an array by computing each element
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const allocate = (n) => new Array$1(normalize(n));
/**
* Converts an `Iterable` to an `Array`.
*
* **When to use**
*
* Use to convert any `Iterable` (Set, Generator, etc.) into an array.
*
* **Details**
*
* If the input is already an array, this returns it by reference without
* copying. Otherwise, it creates a new array from the iterable. Use `copy` if
* you need a fresh array even when the input is already an array.
*
* **Example** (Converting a Set to an array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.fromIterable(new Set([1, 2, 3])) // => [1, 2, 3]
* ```
*
* @see {@link ensure} — wrap a single value or return an existing array
* @see {@link copy} — create a shallow copy of an array
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromIterable = (collection) => Array$1.isArray(collection) ? collection : Array$1.from(collection);
/**
* Normalizes a value that is either a single element or an array into an array.
*
* **When to use**
*
* Use to normalize input that may be a single value or an array into a consistent
* array.
*
* **Details**
*
* If the input is already an array, this returns it by reference. If the input
* is a single value, this wraps it in a one-element array. This is useful for
* APIs that accept `A | Array<A>`.
*
* **Example** (Normalizing input)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.ensure("a") // => ["a"]
* Array.ensure(["a", "b", "c"]) // => ["a", "b", "c"]
* ```
*
* @see {@link of} — always wrap in a single-element array
* @see {@link fromIterable} — convert any iterable
*
* @stability stable
* @category constructors
* @since 3.3.0
*/
const ensure = (self) => Array$1.isArray(self) ? self : [self];
/**
* Pattern-matches on an array, handling empty and non-empty cases separately.
*
* **When to use**
*
* Use when you need to branch on whether an array is empty.
*
* **Details**
*
* `onNonEmpty` receives a `NonEmptyArray` for mutable arrays and a
* `NonEmptyReadonlyArray` otherwise. Data-last calls default to the readonly
* callback, so the returned function still accepts `ReadonlyArray`. Supports
* both data-first and data-last usage.
*
* **Example** (Branching on emptiness)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* const describe = Array.match({
*   onEmpty: () => "empty",
*   onNonEmpty: ([head, ...tail]) => `head: ${head}, tail: ${tail.length}`
* })
*
* describe([]) // => "empty"
* describe([1, 2, 3]) // => "head: 1, tail: 2"
* ```
*
* @see {@link matchLeft} — destructures into head + tail
* @see {@link matchRight} — destructures into init + last
*
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const match$3 = /*#__PURE__*/ dual(2, (self, { onEmpty, onNonEmpty }) => isReadonlyArrayNonEmpty(self) ? onNonEmpty(self) : onEmpty());
/**
* Concatenates two iterables into a single array.
*
* **When to use**
*
* Use to combine two iterable inputs into a new array with the second input's
* elements after the first.
*
* **Details**
*
* If either input is non-empty, the result is a `NonEmptyArray`.
*
* **Example** (Concatenating arrays)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.appendAll([1, 2], [3, 4]) // => [1, 2, 3, 4]
* ```
*
* @see {@link append} — add a single element to the end
* @see {@link prependAll} — add elements to the front
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const appendAll = /*#__PURE__*/ dual(2, (self, that) => fromIterable(self).concat(fromIterable(that)));
/**
* Checks whether a value is an `Array`.
*
* **When to use**
*
* Use to verify a value is a mutable array, narrowing its type to `Array<unknown>`.
*
* **Details**
*
* Acts as a type guard narrowing the input to `Array<unknown>` and delegates to
* `globalThis.Array.isArray`.
*
* **Example** (Type-guarding an unknown value)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.isArray(null) // => false
* Array.isArray([1, 2, 3]) // => true
* ```
*
* @see {@link isArrayEmpty} — check for an empty array
* @see {@link isArrayNonEmpty} — check for a non-empty array
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isArray = Array$1.isArray;
/**
* Checks whether a mutable `Array` is non-empty, narrowing the type to
* `NonEmptyArray`.
*
* **When to use**
*
* Use when you need the narrowed value to remain a mutable `Array` after proving
* it has at least one element.
*
* **Example** (Checking for a non-empty array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.isArrayNonEmpty([]) // => false
* Array.isArrayNonEmpty([1, 2, 3]) // => true
* ```
*
* @see {@link isReadonlyArrayNonEmpty} — readonly variant
* @see {@link isArrayEmpty} — opposite check
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isArrayNonEmpty = isArrayNonEmpty$1;
/**
* Checks whether a `ReadonlyArray` is non-empty, narrowing the type to
* `NonEmptyReadonlyArray`.
*
* **When to use**
*
* Use when you need to prove a readonly array has at least one element without
* requiring mutable array methods afterward.
*
* **Example** (Checking for a non-empty readonly array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.isReadonlyArrayNonEmpty([]) // => false
* Array.isReadonlyArrayNonEmpty([1, 2, 3]) // => true
* ```
*
* @see {@link isArrayNonEmpty} — mutable variant
* @see {@link isReadonlyArrayEmpty} — opposite check
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isReadonlyArrayNonEmpty = isArrayNonEmpty$1;
/**
* Checks whether a string represents a JavaScript array index: a non-negative
* integer below `2 ** 32 - 1`, written without leading zeroes, a sign, or
* exponent notation.
*
* @internal
*/
function isCanonicalArrayIndex(key) {
	const index = Number(key);
	return String(index) === key && Number.isInteger(index) && index >= 0 && index < 2 ** 32 - 1;
}
/**
* Returns the last element of a `NonEmptyReadonlyArray` directly (no `Option`
* wrapper).
*
* **When to use**
*
* Use to get the last element without `Option` wrapping when the array is known
* to be non-empty.
*
* **Example** (Getting the last of a non-empty array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.lastNonEmpty([1, 2, 3, 4]) // => 4
* ```
*
* @see {@link last} — safe version for possibly-empty arrays
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const lastNonEmpty = (self) => self[self.length - 1];
/**
* Returns the index of the first element matching the predicate, wrapped in an
* `Option`.
*
* **When to use**
*
* Use to find the index of the first matching element from the start of an
* iterable.
*
* **Example** (Finding an index)
*
* ```ts import.meta.vitest
* import { Array, Option } from "effect"
*
* Array.findFirstIndex([5, 3, 8, 9], (x) => x > 5) // => Option.some(2)
* ```
*
* @see {@link findLastIndex} — search from the end
* @see {@link findFirst} — get the element itself
*
* @stability stable
* @category searching
* @since 2.0.0
*/
const findFirstIndex = /*#__PURE__*/ dual(2, (self, predicate) => {
	let i = 0;
	for (const a of self) {
		if (predicate(a, i)) return some(i);
		i++;
	}
	return none();
});
/**
* Returns the first element matching a predicate, refinement, or mapping
* function, wrapped in `Option`.
*
* **When to use**
*
* Use to scan an iterable in iteration order and return the first selected
* element or mapped value as an `Option`.
*
* **Details**
*
* Accepts a predicate `(a, i) => boolean`, a refinement, or a function
* `(a, i) => Option<B>` for simultaneous find-and-transform. If no element
* matches, this returns `Option.none()`.
*
* **Example** (Finding the first match)
*
* ```ts import.meta.vitest
* import { Array, Option } from "effect"
*
* Array.findFirst([1, 2, 3, 4, 5], (x) => x > 3) // => Option.some(4)
* ```
*
* @see {@link findLast} — search from the end
* @see {@link findFirstIndex} — get the index instead
* @see {@link findFirstWithIndex} — get both element and index
*
* @stability stable
* @category searching
* @since 2.0.0
*/
const findFirst$2 = findFirst$3;
/**
* Returns the last element matching a predicate, refinement, or mapping
* function, wrapped in `Option`.
*
* **When to use**
*
* Use to find the last matching element from the end of an array.
*
* **Details**
*
* Searches from the end of the array. If no element matches, this returns
* `Option.none()`.
*
* **Example** (Finding the last match)
*
* ```ts import.meta.vitest
* import { Array, Option } from "effect"
*
* Array.findLast([1, 2, 3, 4, 5], (n) => n % 2 === 0) // => Option.some(4)
* ```
*
* @see {@link findFirst} — search from the start
* @see {@link findLastIndex} — get the index instead
*
* @stability stable
* @category searching
* @since 2.0.0
*/
const findLast = /*#__PURE__*/ dual(2, (self, f) => {
	const input = fromIterable(self);
	for (let i = input.length - 1; i >= 0; i--) {
		const a = input[i];
		const o = f(a, i);
		if (typeof o === "boolean") {
			if (o) return some(a);
		} else if (isSome(o)) return o;
	}
	return none();
});
/**
* Sorts an array by the given `Order`, returning a new array.
*
* **When to use**
*
* Use to sort an array using a single `Order` comparator.
*
* **Details**
*
* Preserves `NonEmptyArray` in the return type. Use `sortWith` to sort by a
* derived key, or `sortBy` for multi-key sorting.
*
* **Example** (Sorting numbers)
*
* ```ts import.meta.vitest
* import { Array, Order } from "effect"
*
* Array.sort([3, 1, 4, 1, 5], Order.Number) // => [1, 1, 3, 4, 5]
* ```
*
* @see {@link sortWith} — sort by a mapping function
* @see {@link sortBy} — sort by multiple orders
*
* @stability stable
* @category sorting
* @since 2.0.0
*/
const sort = /*#__PURE__*/ dual(2, (self, O) => {
	const out = Array$1.from(self);
	return out.includes(void 0) ? sortWith(out, identity, O) : out.sort(O);
});
/**
* Sorts an array by a derived key using a mapping function and an `Order` for
* that key.
*
* **When to use**
*
* Use when you need to sort values by a derived key, such as a string length or
* object field, while keeping the original values.
*
* **Details**
*
* Equivalent to `sort(Order.mapInput(order, f))`, but more convenient.
*
* **Example** (Sorting strings by length)
*
* ```ts import.meta.vitest
* import { Array, Order } from "effect"
*
* Array.sortWith(["aaa", "b", "cc"], (s) => s.length, Order.Number) // => ["b", "cc", "aaa"]
* ```
*
* @see {@link sort} for sorting with an `Order` that compares the elements directly
* @see {@link sortBy} for sorting with multiple `Order`s applied in sequence
*
* @stability stable
* @category sorting
* @since 2.0.0
*/
const sortWith = /*#__PURE__*/ dual(3, (self, f, order) => Array$1.from(self).map((a) => [a, f(a)]).sort(([, a], [, b]) => order(a, b)).map(([_]) => _));
/**
* Creates an empty array.
*
* **When to use**
*
* Use to create a typed empty array without allocating placeholder elements.
*
* **Example** (Creating an empty array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.empty<number>() // => []
* ```
*
* @see {@link of} — create a single-element array
* @see {@link make} — create from multiple values
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const empty$2 = () => [];
/**
* Wraps a single value in a `NonEmptyArray`.
*
* **Example** (Creating a single-element array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.of(1) // => [1]
* ```
*
* @see {@link make} — create from multiple values
* @see {@link empty} — create an empty array
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const of = (a) => [a];
/**
* Transforms each element using a function, returning a new array.
*
* **When to use**
*
* Use to transform each element independently while preserving the array shape.
*
* **Details**
*
* The function receives `(element, index)`. The return type preserves
* `NonEmptyArray`.
*
* **Example** (Doubling values)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.map([1, 2, 3], (x) => x * 2) // => [2, 4, 6]
* ```
*
* @see {@link flatMap} — map and flatten
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map$3 = /*#__PURE__*/ dual(2, (self, f) => self.map(f));
/**
* Extracts all `Some` values from an iterable of `Option`s, discarding `None`s.
*
* **When to use**
*
* Use to collect only present values from an iterable of `Option` values while
* discarding `None` values.
*
* **Example** (Extracting Some values)
*
* ```ts import.meta.vitest
* import { Array, Option } from "effect"
*
* Array.getSomes([Option.some(1), Option.none(), Option.some(2)]) // => [1, 2]
* ```
*
* @see {@link fromOption} — convert a single Option
* @see {@link getSuccesses} — extract successes from Results
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const getSomes = (self) => {
	const out = [];
	for (const a of self) if (isSome(a)) out.push(a.value);
	return out;
};
/**
* Splits an iterable using a `Filter` into successes and failures.
*
* **When to use**
*
* Use to partition an iterable by evaluating each element with a
* `Result`-returning filter and keeping both success and failure values.
*
* **Details**
*
* Returns `[passes, fails]`. The filter receives `(element, index)`.
*
* **Example** (Partitioning with a filter)
*
* ```ts import.meta.vitest
* import { Array, Result } from "effect"
*
* Array.partition([1, -2, 3], (n, i) =>
*   n > 0 ? Result.succeed(n + i) : Result.fail(`negative:${n}`)
* ) // => [[1, 5], ["negative:-2"]]
* ```
*
* @see {@link filter} — keep only matching elements
* @see {@link filterMap} for discarding failures
* @see {@link separate} — split an iterable of `Result` values
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const partition$2 = /*#__PURE__*/ dual(2, (self, f) => {
	const passes = [];
	const fails = [];
	let i = 0;
	for (const a of self) {
		const result = f(a, i++);
		if (isSuccess$3(result)) passes.push(result.success);
		else fails.push(result.failure);
	}
	return [passes, fails];
});
/**
* Folds an iterable from left to right into a single value.
*
* **When to use**
*
* Use to combine all elements into one accumulated value from left to right.
*
* **Details**
*
* The function receives `(accumulator, element, index)`.
*
* **Example** (Summing an array)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* Array.reduce([1, 2, 3], 0, (acc, n) => acc + n) // => 6
* ```
*
* @see {@link reduceRight} — fold from right to left
* @see {@link scan} — fold keeping intermediate values
*
* @stability stable
* @category folding
* @since 2.0.0
*/
const reduce$2 = /*#__PURE__*/ dual(3, (self, b, f) => fromIterable(self).reduce((b, a, i) => f(b, a, i), b));
/**
* Creates an `Equivalence` for arrays based on an element `Equivalence`. Two
* arrays are equivalent when they have the same length and all elements are
* pairwise equivalent.
*
* **Example** (Comparing arrays for equality)
*
* ```ts import.meta.vitest
* import { Array } from "effect"
*
* const eq = Array.makeEquivalence<number>((a, b) => a === b)
*
* eq([1, 2, 3], [1, 2, 3]) // => true
* ```
*
* @see {@link makeOrder} — create an ordering for arrays
*
* @stability stable
* @category instances
* @since 4.0.0
*/
const makeEquivalence = Array_;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Duration.js
const TypeId$7 = "~effect/Duration";
const bigint0$2 = /*#__PURE__*/ BigInt(0);
const bigint1 = /*#__PURE__*/ BigInt(1);
const bigint2 = /*#__PURE__*/ BigInt(2);
const bigint10 = /*#__PURE__*/ BigInt(10);
const bigint24 = /*#__PURE__*/ BigInt(24);
const bigint60 = /*#__PURE__*/ BigInt(60);
const bigint1e3 = /*#__PURE__*/ BigInt(1e3);
const bigint1e6 = /*#__PURE__*/ BigInt(1e6);
const bigint1e9 = /*#__PURE__*/ BigInt(1e9);
const bigintNanosPerMinute = /*#__PURE__*/ BigInt(6e10);
const bigintNanosPerHour = /*#__PURE__*/ BigInt(36e11);
const bigintNanosPerDay = /*#__PURE__*/ BigInt(864e11);
const bigintNanosPerWeek = /*#__PURE__*/ BigInt(6048e11);
const roundTiesAwayFromZero = (input) => BigInt(Math.sign(input) * Math.round(Math.abs(input)));
const roundMillisToNanos = (millis) => Number.isInteger(millis) ? BigInt(millis) * bigint1e6 : roundTiesAwayFromZero(millis * 1e6);
const fromNanosNumber = (nanos) => make$3(Number.isFinite(nanos) ? roundTiesAwayFromZero(nanos) : nanos);
const nanosToUnit = (nanos, divisor) => {
	const value = Number(nanos);
	if (Number.isFinite(value)) return value / divisor;
	const scale = BigInt(divisor);
	return Number(nanos / scale) + Number(nanos % scale) / divisor;
};
const parseNanos = (input, scale) => {
	const decimalIndex = input.indexOf(".");
	if (decimalIndex === -1) return BigInt(input) * scale;
	const isNegative = input[0] === "-";
	const fractional = input.slice(decimalIndex + 1);
	const fractionalScale = bigint10 ** BigInt(fractional.length);
	const scaled = (BigInt(input.slice(isNegative ? 1 : 0, decimalIndex)) * fractionalScale + BigInt(fractional)) * scale;
	return divideTiesAwayFromZero(isNegative ? -scaled : scaled, fractionalScale);
};
const divideTiesAwayFromZero = (numerator, denominator) => {
	const absolute = numerator < bigint0$2 ? -numerator : numerator;
	const rounded = absolute / denominator + (absolute % denominator * bigint2 >= denominator ? bigint1 : bigint0$2);
	return numerator < bigint0$2 ? -rounded : rounded;
};
const toDyadic = (input) => {
	let denominator = bigint1;
	while (!Number.isInteger(input)) {
		input *= 2;
		denominator *= bigint2;
	}
	return [BigInt(input), denominator];
};
const divideNanos = (nanos, by) => {
	if (Number.isInteger(by)) return make$3(nanos / BigInt(by));
	const [numerator, denominator] = toDyadic(by);
	return make$3(numerator < bigint0$2 ? divideTiesAwayFromZero(-nanos * denominator, -numerator) : divideTiesAwayFromZero(nanos * denominator, numerator));
};
const fromMillisString = (input, scale) => {
	const millis = Number(input) * scale;
	if (!Number.isFinite(millis)) return make$3(millis);
	const nanos = parseNanos(input, BigInt(scale) * bigint1e6);
	return make$3(Number.isInteger(millis) && BigInt(millis) * bigint1e6 === nanos ? millis : nanos);
};
const DURATION_REGEXP = /^(-?\d+(?:\.\d+)?)\s+(nanos?|micros?|millis?|seconds?|minutes?|hours?|days?|weeks?)$/;
/**
* Decodes a `Duration.Input` into a `Duration`.
*
* **When to use**
*
* Use when the input has already been validated or comes from a trusted source
* and throwing is acceptable for invalid duration syntax.
*
* **Gotchas**
*
* If the input is not a valid `Duration.Input`, it throws an error.
*
* **Example** (Decoding duration inputs)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.fromInputUnsafe(1000) // => Duration.millis(1000)
* Duration.fromInputUnsafe("5 seconds") // => Duration.seconds(5)
* Duration.fromInputUnsafe("Infinity") // => Duration.infinity
* Duration.fromInputUnsafe([2, 500_000_000]) // => Duration.nanos(2_500_000_000n)
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromInputUnsafe = (input) => {
	switch (typeof input) {
		case "number": return millis(input);
		case "bigint": return nanos(input);
		case "string": {
			if (input === "Infinity") return infinity;
			if (input === "-Infinity") return negativeInfinity;
			const match = DURATION_REGEXP.exec(input);
			if (!match) break;
			const [_, valueStr, unit] = match;
			if (unit === "nano" || unit === "nanos") return nanos(parseNanos(valueStr, bigint1));
			if (unit === "micro" || unit === "micros") return nanos(parseNanos(valueStr, bigint1e3));
			switch (unit) {
				case "milli":
				case "millis": return fromMillisString(valueStr, 1);
				case "second":
				case "seconds": return fromMillisString(valueStr, 1e3);
				case "minute":
				case "minutes": return fromMillisString(valueStr, 6e4);
				case "hour":
				case "hours": return fromMillisString(valueStr, 36e5);
				case "day":
				case "days": return fromMillisString(valueStr, 864e5);
				case "week":
				case "weeks": return fromMillisString(valueStr, 6048e5);
			}
			break;
		}
		case "object": {
			if (input === null) break;
			if (TypeId$7 in input) return input;
			if (Array.isArray(input)) {
				if (input.length !== 2 || !input.every(isNumber)) return invalid(input);
				if (Number.isNaN(input[0]) || Number.isNaN(input[1])) return zero;
				if (input[0] === -1e400 || input[1] === -1e400) return negativeInfinity;
				if (input[0] === 1e400 || input[1] === 1e400) return infinity;
				const nanos = input[0] * 1e9 + input[1];
				return Number.isFinite(nanos) && Number.isInteger(input[0]) && Number.isInteger(input[1]) ? make$3(BigInt(input[0]) * bigint1e9 + BigInt(input[1])) : fromNanosNumber(nanos);
			}
			const obj = input;
			let millis = 0;
			if (obj.weeks) millis += obj.weeks * 6048e5;
			if (obj.days) millis += obj.days * 864e5;
			if (obj.hours) millis += obj.hours * 36e5;
			if (obj.minutes) millis += obj.minutes * 6e4;
			if (obj.seconds) millis += obj.seconds * 1e3;
			if (obj.milliseconds) millis += obj.milliseconds;
			if (!obj.microseconds && !obj.nanoseconds) {
				if (!Number.isFinite(millis)) return make$3(millis);
				const exact = sumObjectNanos(obj);
				return exact === void 0 || BigInt(millis) * bigint1e6 === exact ? make$3(millis) : make$3(exact);
			}
			const nanos = millis * 1e6 + (obj.microseconds ?? 0) * 1e3 + (obj.nanoseconds ?? 0);
			const exact = Number.isFinite(nanos) ? sumObjectNanos(obj) : void 0;
			return exact === void 0 ? fromNanosNumber(nanos) : make$3(exact);
		}
	}
	return invalid(input);
};
const isIntegerOrUnset = (n) => !n || Number.isInteger(n);
const sumObjectNanos = (obj) => {
	if (!isIntegerOrUnset(obj.weeks) || !isIntegerOrUnset(obj.days) || !isIntegerOrUnset(obj.hours) || !isIntegerOrUnset(obj.minutes) || !isIntegerOrUnset(obj.seconds) || !isIntegerOrUnset(obj.milliseconds) || !isIntegerOrUnset(obj.microseconds) || !isIntegerOrUnset(obj.nanoseconds)) return void 0;
	let nanos = bigint0$2;
	if (obj.weeks) nanos += BigInt(obj.weeks) * bigintNanosPerWeek;
	if (obj.days) nanos += BigInt(obj.days) * bigintNanosPerDay;
	if (obj.hours) nanos += BigInt(obj.hours) * bigintNanosPerHour;
	if (obj.minutes) nanos += BigInt(obj.minutes) * bigintNanosPerMinute;
	if (obj.seconds) nanos += BigInt(obj.seconds) * bigint1e9;
	if (obj.milliseconds) nanos += BigInt(obj.milliseconds) * bigint1e6;
	if (obj.microseconds) nanos += BigInt(obj.microseconds) * bigint1e3;
	if (obj.nanoseconds) nanos += BigInt(obj.nanoseconds);
	return nanos;
};
const invalid = (input) => {
	throw new Error(`Invalid Input: ${input}`);
};
/**
* Decodes a `Input` value into a `Duration` safely, returning
* `Option.none()` if decoding fails.
*
* **Example** (Safely decoding duration inputs)
*
* ```ts import.meta.vitest
* import { Duration, Option } from "effect"
*
* Duration.fromInput(1000) // => Option.some(Duration.seconds(1))
* Duration.fromInput("invalid" as any) // => Option.none()
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromInput = /*#__PURE__*/ liftThrowable(fromInputUnsafe);
const zeroDurationValue = {
	_tag: "Millis",
	millis: 0
};
const infinityDurationValue = { _tag: "Infinity" };
const negativeInfinityDurationValue = { _tag: "NegativeInfinity" };
const DurationProto = {
	[TypeId$7]: TypeId$7,
	[symbol$1]() {
		switch (this.value._tag) {
			case "Millis": return hash(roundMillisToNanos(this.value.millis));
			case "Nanos": return hash(this.value.nanos);
			default: return structure(this.value);
		}
	},
	[symbol](that) {
		return isDuration(that) && equals(this, that);
	},
	toString() {
		switch (this.value._tag) {
			case "Infinity": return "Infinity";
			case "NegativeInfinity": return "-Infinity";
			case "Nanos": return `${this.value.nanos} nanos`;
			case "Millis": return `${this.value.millis} millis`;
		}
	},
	toJSON() {
		switch (this.value._tag) {
			case "Millis": return {
				_id: "Duration",
				_tag: "Millis",
				millis: this.value.millis
			};
			case "Nanos": return {
				_id: "Duration",
				_tag: "Nanos",
				nanos: String(this.value.nanos)
			};
			case "Infinity": return {
				_id: "Duration",
				_tag: "Infinity"
			};
			case "NegativeInfinity": return {
				_id: "Duration",
				_tag: "NegativeInfinity"
			};
		}
	},
	[NodeInspectSymbol]() {
		return this.toJSON();
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const make$3 = (input) => {
	const duration = Object.create(DurationProto);
	if (typeof input === "number") {
		if (isNaN(input) || input === 0 || Object.is(input, -0)) duration.value = zeroDurationValue;
		else if (!Number.isFinite(input)) duration.value = input > 0 ? infinityDurationValue : negativeInfinityDurationValue;
		else if (!Number.isInteger(input)) duration.value = {
			_tag: "Nanos",
			nanos: roundMillisToNanos(input)
		};
		else duration.value = {
			_tag: "Millis",
			millis: input
		};
	} else if (input === bigint0$2) duration.value = zeroDurationValue;
	else duration.value = {
		_tag: "Nanos",
		nanos: input
	};
	return duration;
};
/**
* Checks whether a value is a Duration.
*
* **Example** (Checking for durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isDuration(Duration.seconds(1)) // => true
* Duration.isDuration(1000) // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isDuration = (u) => hasProperty(u, TypeId$7);
/**
* Checks whether a Duration is finite (not infinite).
*
* **Example** (Checking finite durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isFinite(Duration.seconds(5)) // => true
* Duration.isFinite(Duration.infinity) // => false
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isFinite = (self) => self.value._tag !== "Infinity" && self.value._tag !== "NegativeInfinity";
/**
* Checks whether a Duration is zero.
*
* **Example** (Checking for zero durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isZero(Duration.zero) // => true
* Duration.isZero(Duration.seconds(1)) // => false
* ```
*
* @stability stable
* @category predicates
* @since 3.5.0
*/
const isZero = (self) => {
	switch (self.value._tag) {
		case "Millis": return self.value.millis === 0;
		case "Nanos": return self.value.nanos === bigint0$2;
		case "Infinity":
		case "NegativeInfinity": return false;
	}
};
/**
* Returns `true` if the duration is negative (strictly less than zero).
*
* **Example** (Checking for negative durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isNegative(Duration.seconds(-5)) // => true
* Duration.isNegative(Duration.zero) // => false
* Duration.isNegative(Duration.negativeInfinity) // => true
* ```
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isNegative = (self) => {
	switch (self.value._tag) {
		case "Millis": return self.value.millis < 0;
		case "Nanos": return self.value.nanos < bigint0$2;
		case "NegativeInfinity": return true;
		case "Infinity": return false;
	}
};
/**
* Returns the absolute value of the duration.
*
* **Example** (Taking absolute duration values)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.abs(Duration.seconds(-5)) // => Duration.seconds(5)
* Duration.abs(Duration.negativeInfinity) // => Duration.infinity
* ```
*
* @stability stable
* @category math
* @since 4.0.0
*/
const abs = (self) => {
	switch (self.value._tag) {
		case "Infinity":
		case "NegativeInfinity": return infinity;
		case "Millis": return self.value.millis < 0 ? make$3(-self.value.millis) : self;
		case "Nanos": return self.value.nanos < bigint0$2 ? make$3(-self.value.nanos) : self;
	}
};
/**
* A Duration representing zero time.
*
* **Example** (Referencing the zero duration)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.zero) // => 0
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const zero = /*#__PURE__*/ make$3(0);
/**
* A Duration representing infinite time.
*
* **Example** (Referencing infinite duration)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.infinity) // => Infinity
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const infinity = /*#__PURE__*/ make$3(1e400);
/**
* A Duration representing negative infinite time.
*
* **Example** (Referencing negative infinite duration)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.negativeInfinity) // => -Infinity
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const negativeInfinity = /*#__PURE__*/ make$3(-1e400);
/**
* Creates a Duration from nanoseconds.
*
* **Example** (Creating durations from nanoseconds)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.nanos(500_000_000n) // => Duration.nanos(500_000_000n)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const nanos = (nanos) => make$3(nanos);
/**
* Creates a Duration from milliseconds.
*
* **Example** (Creating durations from milliseconds)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.millis(1000)) // => 1000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const millis = (millis) => make$3(millis);
/**
* Creates a Duration from seconds.
*
* **Example** (Creating durations from seconds)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.seconds(30)) // => 30_000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const seconds = (seconds) => make$3(seconds * 1e3);
/**
* Creates a Duration from minutes.
*
* **Example** (Creating durations from minutes)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.minutes(5)) // => 300_000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const minutes = (minutes) => make$3(minutes * 6e4);
/**
* Creates a Duration from hours.
*
* **Example** (Creating durations from hours)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.hours(2)) // => 7_200_000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const hours = (hours) => make$3(hours * 36e5);
/**
* Creates a Duration from days.
*
* **Example** (Creating durations from days)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.days(1)) // => 86_400_000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const days = (days) => make$3(days * 864e5);
/**
* Creates a Duration from weeks.
*
* **Example** (Creating durations from weeks)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.weeks(1)) // => 604_800_000
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const weeks = (weeks) => make$3(weeks * 6048e5);
/**
* Converts a Duration to milliseconds.
*
* **Example** (Converting durations to milliseconds)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toMillis(Duration.seconds(5)) // => 5000
* Duration.toMillis(Duration.minutes(2)) // => 120_000
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const toMillis = (self) => match$2(fromInputUnsafe(self), {
	onMillis: identity,
	onNanos: (nanos) => nanosToUnit(nanos, 1e6),
	onInfinity: () => 1e400,
	onNegativeInfinity: () => -1e400
});
/**
* Converts a Duration to seconds.
*
* **Example** (Converting durations to seconds)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toSeconds(Duration.millis(5000)) // => 5
* Duration.toSeconds(Duration.minutes(2)) // => 120
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const toSeconds = (self) => match$2(fromInputUnsafe(self), {
	onMillis: (millis) => millis / 1e3,
	onNanos: (nanos) => nanosToUnit(nanos, 1e9),
	onInfinity: () => 1e400,
	onNegativeInfinity: () => -1e400
});
/**
* Gets the duration in nanoseconds as a bigint.
*
* **When to use**
*
* Use when the duration is known to be finite and you need the nanosecond value
* as a `bigint`.
*
* **Details**
*
* Millisecond-backed fractional durations are rounded to the nearest
* nanosecond, with ties away from zero.
*
* **Gotchas**
*
* If the duration is infinite, it throws an error.
*
* **Example** (Reading nanoseconds unsafely)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.toNanosUnsafe(Duration.seconds(2)) // => 2_000_000_000n
*
* // Duration.toNanosUnsafe(Duration.infinity)
* // throws Error: "Cannot convert infinite duration to nanos"
* ```
*
* @stability stable
* @category getters
* @since 4.0.0
*/
const toNanosUnsafe = (input) => {
	const self = fromInputUnsafe(input);
	switch (self.value._tag) {
		case "Infinity":
		case "NegativeInfinity": throw new Error("Cannot convert infinite duration to nanos");
		case "Nanos": return self.value.nanos;
		case "Millis": return roundMillisToNanos(self.value.millis);
	}
};
/**
* Gets the duration in nanoseconds safely as an `Option<bigint>`.
*
* **Details**
*
* If the duration is infinite, returns `Option.none()`.
*
* **Example** (Safely reading nanoseconds)
*
* ```ts import.meta.vitest
* import { Duration, Option } from "effect"
*
* Duration.toNanos(Duration.seconds(1)) // => Option.some(1_000_000_000n)
* Duration.toNanos(Duration.infinity) // => Option.none()
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const toNanos = /*#__PURE__*/ liftThrowable(toNanosUnsafe);
/**
* Pattern matches on the representation of a `Duration`.
*
* **Details**
*
* Provide handlers for millisecond-backed values, nanosecond-backed values,
* and positive infinity. Use `onNegativeInfinity` to handle negative infinity
* separately; otherwise negative infinity is handled by `onInfinity`.
*
* **Example** (Pattern matching on duration representations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.match(Duration.seconds(5), {
*   onMillis: (millis) => `${millis} milliseconds`,
*   onNanos: (nanos) => `${nanos} nanoseconds`,
*   onInfinity: () => "infinite"
* }) // => "5000 milliseconds"
* ```
*
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const match$2 = /*#__PURE__*/ dual(2, (self, options) => {
	switch (self.value._tag) {
		case "Millis": return options.onMillis(self.value.millis);
		case "Nanos": return options.onNanos(self.value.nanos);
		case "Infinity": return options.onInfinity();
		case "NegativeInfinity": return (options.onNegativeInfinity ?? options.onInfinity)();
	}
});
/**
* Pattern matches on two `Duration`s, providing handlers that receive both values.
*
* **Example** (Pattern matching on duration pairs)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.matchPair(Duration.seconds(3), Duration.seconds(2), {
*   onMillis: (a, b) => a + b,
*   onNanos: (a, b) => Number(a + b),
*   onInfinity: () => Infinity
* }) // => 5000
* ```
*
* @stability stable
* @category pattern matching
* @since 4.0.0
*/
const matchPair = /*#__PURE__*/ dual(3, (self, that, options) => {
	if (self.value._tag === "Infinity" || self.value._tag === "NegativeInfinity" || that.value._tag === "Infinity" || that.value._tag === "NegativeInfinity") return options.onInfinity(self, that);
	if (self.value._tag === "Millis") return that.value._tag === "Millis" ? options.onMillis(self.value.millis, that.value.millis) : options.onNanos(toNanosUnsafe(self), that.value.nanos);
	else return options.onNanos(self.value.nanos, toNanosUnsafe(that));
});
/**
* Provides an `Order` instance for comparing `Duration` values.
*
* **Details**
*
* `NegativeInfinity` < any finite value < `Infinity`.
*
* **Example** (Sorting durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* const durations = [
*   Duration.seconds(3),
*   Duration.seconds(1),
*   Duration.seconds(2)
* ]
* durations.sort((a, b) => Duration.Order(a, b)).map(Duration.toSeconds) // => [1, 2, 3]
* ```
*
* @stability stable
* @category instances
* @since 2.0.0
*/
const Order = /*#__PURE__*/ make$5((self, that) => matchPair(self, that, {
	onMillis: (self, that) => self < that ? -1 : self > that ? 1 : 0,
	onNanos: (self, that) => self < that ? -1 : self > that ? 1 : 0,
	onInfinity: (self, that) => {
		if (self.value._tag === that.value._tag) return 0;
		if (self.value._tag === "Infinity") return 1;
		if (self.value._tag === "NegativeInfinity") return -1;
		if (that.value._tag === "Infinity") return -1;
		return 1;
	}
}));
/**
* Provides an `Equivalence` instance for comparing `Duration` values.
*
* **Example** (Comparing durations for equivalence)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.Equivalence(Duration.seconds(5), Duration.millis(5000)) // => true
* ```
*
* @stability stable
* @category instances
* @since 2.0.0
*/
const Equivalence = (self, that) => matchPair(self, that, {
	onMillis: (self, that) => self === that,
	onNanos: (self, that) => self === that,
	onInfinity: (self, that) => self.value._tag === that.value._tag
});
/**
* Returns the larger of two Durations.
*
* **Example** (Selecting the longer duration)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.max(Duration.seconds(5), Duration.seconds(3)) // => Duration.seconds(5)
* ```
*
* @stability stable
* @category ordering
* @since 2.0.0
*/
const max = /*#__PURE__*/ max$1(Order);
/**
* Divides a `Duration` by a number using fallback rules instead of returning
* an `Option`.
*
* **When to use**
*
* Use when dividing a `Duration` should return `Duration.zero` or signed
* infinity for invalid cases instead of forcing callers to handle `Option.none`.
*
* **Details**
*
* Non-finite divisors return `Duration.zero`. Division by positive or negative
* zero can produce signed infinity for non-zero finite durations, while zero
* or infinite durations divided by zero produce `Duration.zero`. Results are
* rounded like `divide`.
*
* **Example** (Dividing durations unsafely)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.divideUnsafe(Duration.seconds(10), 2) // => Duration.seconds(5)
* Duration.divideUnsafe(Duration.seconds(10), 0) // => Duration.infinity
* ```
*
* @stability stable
* @category math
* @since 4.0.0
*/
const divideUnsafe = /*#__PURE__*/ dual(2, (self, by) => {
	if (!Number.isFinite(by)) return zero;
	return match$2(self, {
		onMillis: (millis) => make$3(millis / by),
		onNanos: (nanos) => {
			if (Object.is(by, 0) || Object.is(by, -0)) {
				if (nanos === bigint0$2) return zero;
				return nanos > bigint0$2 === Object.is(by, 0) ? infinity : negativeInfinity;
			}
			return divideNanos(nanos, by);
		},
		onInfinity: () => by > 0 ? infinity : by < 0 ? negativeInfinity : zero,
		onNegativeInfinity: () => by > 0 ? negativeInfinity : by < 0 ? infinity : zero
	});
});
/**
* Subtracts one Duration from another. The result can be negative.
*
* **Details**
*
* Infinity subtraction follows signed-infinity arithmetic. Subtracting the
* same infinity from itself returns zero. Positive infinity minus negative
* infinity or any finite duration remains positive infinity. Negative infinity
* minus positive infinity or any finite duration remains negative infinity.
* Finite durations minus positive infinity produce negative infinity, and
* finite durations minus negative infinity produce positive infinity.
*
* **Example** (Subtracting durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.subtract(Duration.seconds(10), Duration.seconds(3)) // => Duration.seconds(7)
* ```
*
* @stability stable
* @category math
* @since 2.0.0
*/
const subtract = /*#__PURE__*/ dual(2, (self, that) => matchPair(self, that, {
	onMillis: (self, that) => make$3(self - that),
	onNanos: (self, that) => make$3(self - that),
	onInfinity: (self, that) => {
		const s = self.value._tag;
		const t = that.value._tag;
		if (s === "Infinity") return t === "Infinity" ? zero : infinity;
		if (s === "NegativeInfinity") return t === "NegativeInfinity" ? zero : negativeInfinity;
		return t === "Infinity" ? negativeInfinity : infinity;
	}
}));
/**
* Adds two Durations together.
*
* **Details**
*
* Infinity addition follows these rules:
*
* - infinity + infinity = infinity
* - infinity + negativeInfinity = zero
* - infinity + finite = infinity
* - negativeInfinity + negativeInfinity = negativeInfinity
* - negativeInfinity + finite = negativeInfinity
*
* **Example** (Adding durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.sum(Duration.seconds(5), Duration.seconds(3)) // => Duration.seconds(8)
* ```
*
* @stability stable
* @category math
* @since 2.0.0
*/
const sum = /*#__PURE__*/ dual(2, (self, that) => matchPair(self, that, {
	onMillis: (self, that) => make$3(self + that),
	onNanos: (self, that) => make$3(self + that),
	onInfinity: (self, that) => {
		const s = self.value._tag;
		const t = that.value._tag;
		if (s === "Infinity" && t === "NegativeInfinity") return zero;
		if (s === "NegativeInfinity" && t === "Infinity") return zero;
		if (s === "Infinity" || t === "Infinity") return infinity;
		if (s === "NegativeInfinity" || t === "NegativeInfinity") return negativeInfinity;
		return zero;
	}
}));
/**
* Checks whether the first Duration is less than or equal to the second.
*
* **Example** (Comparing durations with less than or equal)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isLessThanOrEqualTo(
*   Duration.seconds(5),
*   Duration.seconds(5)
* ) // => true
* ```
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isLessThanOrEqualTo = /*#__PURE__*/ isLessThanOrEqualTo$1(Order);
/**
* Checks whether the first Duration is greater than or equal to the second.
*
* **Example** (Comparing durations with greater than or equal)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.isGreaterThanOrEqualTo(
*   Duration.seconds(5),
*   Duration.seconds(5)
* ) // => true
* ```
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isGreaterThanOrEqualTo = /*#__PURE__*/ isGreaterThanOrEqualTo$1(Order);
/**
* Checks whether two Durations are equal.
*
* **Example** (Checking duration equality)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.equals(Duration.seconds(5), Duration.millis(5000)) // => true
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const equals = /*#__PURE__*/ dual(2, (self, that) => Equivalence(self, that));
/**
* Decomposes a `Duration` into normalized signed components.
*
* **Details**
*
* Finite durations are returned as `{ days, hours, minutes, seconds, millis,
* nanos }`. Infinite durations return every component as `Infinity` or
* `-Infinity`.
*
* **Example** (Decomposing durations into parts)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* // Create a complex duration by adding multiple parts
* const duration = Duration.sum(
*   Duration.sum(
*     Duration.sum(Duration.days(1), Duration.hours(2)),
*     Duration.sum(Duration.minutes(30), Duration.seconds(45))
*   ),
*   Duration.millis(123)
* )
* Duration.parts(duration) // => ({ days: 1, hours: 2, minutes: 30, seconds: 45, millis: 123, nanos: 0 })
*
* const complex = Duration.sum(Duration.hours(25), Duration.minutes(90))
* Duration.parts(complex) // => ({ days: 1, hours: 2, minutes: 30, seconds: 0, millis: 0, nanos: 0 })
* ```
*
* @stability stable
* @category converting
* @since 3.8.0
*/
const parts = (self) => {
	if (self.value._tag === "Infinity") return {
		days: 1e400,
		hours: 1e400,
		minutes: 1e400,
		seconds: 1e400,
		millis: 1e400,
		nanos: 1e400
	};
	if (self.value._tag === "NegativeInfinity") return {
		days: -1e400,
		hours: -1e400,
		minutes: -1e400,
		seconds: -1e400,
		millis: -1e400,
		nanos: -1e400
	};
	const n = toNanosUnsafe(self);
	const neg = n < bigint0$2;
	const a = neg ? -n : n;
	const ms = a / bigint1e6;
	const sec = ms / bigint1e3;
	const min = sec / bigint60;
	const hr = min / bigint60;
	const d = hr / bigint24;
	const sign = neg ? -1 : 1;
	return {
		days: sign * Number(d),
		hours: sign * Number(hr % bigint24),
		minutes: sign * Number(min % bigint60),
		seconds: sign * Number(sec % bigint60),
		millis: sign * Number(ms % bigint1e3),
		nanos: sign * Number(a % bigint1e6)
	};
};
/**
* Converts a `Duration` to a human readable string.
*
* **Example** (Formatting durations)
*
* ```ts import.meta.vitest
* import { Duration } from "effect"
*
* Duration.format(Duration.millis(1000)) // => "1s"
* Duration.format(Duration.millis(1001)) // => "1s 1ms"
* ```
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const format = (self) => {
	if (self.value._tag === "Infinity") return "Infinity";
	if (self.value._tag === "NegativeInfinity") return "-Infinity";
	if (isZero(self)) return "0";
	if (isNegative(self)) return "-" + format(abs(self));
	const fragments = parts(self);
	const pieces = [];
	if (fragments.days !== 0) pieces.push(`${fragments.days}d`);
	if (fragments.hours !== 0) pieces.push(`${fragments.hours}h`);
	if (fragments.minutes !== 0) pieces.push(`${fragments.minutes}m`);
	if (fragments.seconds !== 0) pieces.push(`${fragments.seconds}s`);
	if (fragments.millis !== 0) pieces.push(`${fragments.millis}ms`);
	if (fragments.nanos !== 0) pieces.push(`${fragments.nanos}ns`);
	return pieces.join(" ");
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Filter.js
/**
* Converts a `Filter` into a function that returns `Some` for passed values
* and `None` for filtered-out values.
*
* **When to use**
*
* Use when adapting a `Filter` to `Option`-based code where passed values
* become `Some` and filtered-out inputs become `None`.
*
* @see {@link toResult} for keeping the filter failure value
* @see {@link toPredicate} for plain boolean pass/fail checks
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const toOption = (self) => (input) => {
	const result = self(input);
	return isFailure$3(result) ? none() : some(result.success);
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Scheduler.js
/**
* Controls how runnable Effect fiber tasks are dispatched.
*
* A scheduler decides how tasks are queued, when queued tasks run, and when a
* fiber should pause so other work can continue. This module includes the
* scheduler service reference, the default `MixedScheduler`, dispatcher types
* for queued tasks, and references for tuning or disabling automatic scheduler
* yields.
*
* @stability stable
* @since 2.0.0
*/
let defaultScheduler;
/**
* The scheduler of fibers whose context provides none. `Scheduler` resolves to
* the same instance, so a fiber and `Context.get` agree on the scheduler in use.
*
* @internal
*/
const getDefaultScheduler = () => defaultScheduler ??= new MixedScheduler();
/**
* Context reference for the scheduler used by the Effect runtime.
*
* **When to use**
*
* Use when you need to replace scheduling behavior globally in tests or runtime
* setup, such as forcing deterministic task dispatch.
*
* **Details**
*
* The default value creates a `MixedScheduler`. Provide this service to
* customize execution mode, task dispatching, or yield behavior.
*
* @stability stable
* @category services
* @since 2.0.0
*/
const Scheduler = /*#__PURE__*/ shareDefaultValue(/*#__PURE__*/ Reference(SchedulerKey, { defaultValue: () => new MixedScheduler() }), getDefaultScheduler);
const setMicrotask = (f) => {
	let cancelled = false;
	Promise.resolve().then(() => {
		if (!cancelled) f();
	});
	return () => {
		cancelled = true;
	};
};
const postTask = (scheduler, f) => {
	let cancelled = false;
	scheduler.postTask(() => {
		if (cancelled) return;
		try {
			f();
		} catch (error) {
			setTimeout(() => {
				throw error;
			}, 0);
		}
	});
	return () => {
		cancelled = true;
	};
};
let channel;
const makeChannel = () => {
	const tasks = [];
	const { port1, port2 } = new MessageChannel();
	port1.onmessage = () => tasks.shift()();
	return { postTask(task) {
		port2.postMessage(0);
		tasks.push(task);
	} };
};
const setTimer = typeof globalThis.setImmediate === "function" ? (f) => {
	const timer = globalThis.setImmediate(f);
	return () => globalThis.clearImmediate(timer);
} : (f) => {
	const scheduler = globalThis.scheduler;
	if (typeof scheduler?.postTask === "function") return postTask(scheduler, f);
	if ("onmessage" in globalThis && typeof MessageChannel === "function") return postTask(channel ??= makeChannel(), f);
	const timer = setTimeout(f, 0);
	return () => clearTimeout(timer);
};
/**
* Schedules `f` for the next macrotask and returns a cancellation function.
*
* Falls back to a microtask if the host rejects timer setup, as Cloudflare
* Workers can at module load.
*
* @internal
*/
const setImmediate = (f) => {
	try {
		return setTimer(f);
	} catch {
		return setMicrotask(f);
	}
};
/**
* Provides a scheduler implementation that batches queued tasks and dispatches them by
* priority.
*
* **When to use**
*
* Use when you need the default runtime scheduler directly, including a
* scheduler that batches queued work by priority and preserves FIFO order within
* each priority.
*
* **Details**
*
* `MixedScheduler` supports synchronous and asynchronous execution modes, uses
* operation counts to decide when fibers should yield, and is the default
* scheduler implementation.
*
* **Gotchas**
*
* On Cloudflare Workers, request-owned scheduler timers can be discarded,
* leaving shared fibers suspended. Use `new MixedScheduler("sync")` for the
* whole application; see `HttpRouter.toWebHandler` for a recipe.
* Sync mode does not yield to the event loop: CPU-heavy work delays other
* requests, and I/O-polling loops can exhaust the CPU limit. It does not fix
* request-owned timers (such as `Effect.sleep`) or request-bound async contexts.
*
* @stability stable
* @category models
* @since 2.0.0
*/
var MixedScheduler = class {
	executionMode;
	setImmediate;
	constructor(executionMode = "async", setImmediateFn) {
		this.executionMode = executionMode;
		this.setImmediate = setImmediateFn ?? (executionMode === "sync" ? setMicrotask : setImmediate);
	}
	/**
	* Returns whether the fiber has reached its operation budget and should yield.
	*
	* **When to use**
	*
	* Use to decide whether a fiber should yield after consuming its current
	* operation budget.
	*
	* @since 2.0.0
	*/
	shouldYield(fiber) {
		return fiber.currentOpCount >= fiber.cache.maxOpsBeforeYield;
	}
	/**
	* Creates a dispatcher that schedules work through this scheduler.
	*
	* **When to use**
	*
	* Use when you need a standalone dispatcher from a scheduler instance, for
	* example in tests that enqueue tasks and then flush them deterministically.
	*
	* @since 4.0.0
	*/
	makeDispatcher() {
		return new MixedSchedulerDispatcher(this.setImmediate);
	}
};
var MixedSchedulerDispatcher = class {
	buckets = [];
	running = void 0;
	setImmediate;
	constructor(setImmediateFn) {
		this.setImmediate = setImmediateFn;
	}
	/**
	* @since 2.0.0
	*/
	scheduleTask(task, priority) {
		const buckets = this.buckets;
		let index = 0;
		while (index < buckets.length && buckets[index][0] < priority) index++;
		if (index === buckets.length) buckets.push([priority, [task]]);
		else if (buckets[index][0] === priority) buckets[index][1].push(task);
		else buckets.splice(index, 0, [priority, [task]]);
		this.running ??= this.setImmediate(this.afterScheduled);
	}
	/**
	* @since 2.0.0
	*/
	afterScheduled = () => {
		this.running = void 0;
		this.runTasks();
	};
	/**
	* @since 2.0.0
	*/
	runTasks() {
		const buckets = this.buckets;
		this.buckets = [];
		for (let i = 0; i < buckets.length; i++) {
			const toRun = buckets[i][1];
			for (let j = 0; j < toRun.length; j++) toRun[j]();
		}
	}
	/**
	* @since 2.0.0
	*/
	flush() {
		while (this.buckets.length > 0) {
			this.running?.();
			this.running = void 0;
			this.runTasks();
		}
	}
};
/**
* Context reference that controls whether the runtime should bypass scheduler
* yield checks. When set to `true`, the fiber run loop won't call
* `Scheduler.shouldYield`.
*
* **When to use**
*
* Use to bypass scheduler yield checks for controlled runtime workloads where
* cooperative yielding should be disabled.
*
* **Gotchas**
*
* Setting this reference to `true` can let long-running fibers monopolize the
* JavaScript thread.
*
* @see {@link MaxOpsBeforeYield} for tuning yield frequency without disabling yield checks
* @see {@link Scheduler} for providing custom scheduler yield behavior
*
* @stability stable
* @category services
* @since 4.0.0
*/
const PreventSchedulerYield = /*#__PURE__*/ Reference(PreventSchedulerYieldKey, { defaultValue: () => false });

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Data.js
/**
* Provides a base class for immutable data types.
*
* **When to use**
*
* Use when you need a lightweight immutable value type with `.pipe()` support.
*
* **Details**
*
* Extend `Class` with a type parameter to declare fields. The constructor
* accepts those fields as a single object argument. When there are no fields
* the argument is optional. Instances are `Readonly` and `Pipeable`.
*
* **Example** (Defining a value class)
*
* ```ts import.meta.vitest
* import { Data, Equal } from "effect"
*
* class Person extends Data.Class<{ readonly name: string }> {}
*
* Equal.equals(new Person({ name: "Mike" }), new Person({ name: "Mike" })) // => true
* ```
*
* @see {@link TaggedClass} — adds a `_tag` field
* @see {@link Error} — yieldable error variant
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const Class = class extends Class$2 {
	constructor(props) {
		super();
		if (props) assignProperties(this, props);
	}
};
/**
* Creates constructors and matchers for a `TaggedEnum` type.
*
* **When to use**
*
* Use when you model a closed union with plain data objects and want
* construction, tag checks, and exhaustive matching from the same definition.
*
* **Details**
*
* Returns an object with:
* - One constructor per variant (keyed by tag name)
* - `$is(tag)` — returns a type-guard function that checks only the `_tag` field
* - `$match` — exhaustive pattern matching (data-first or data-last)
*
* **Gotchas**
*
* - Constructors produce **plain objects**, not class instances.
* - `$is(tag)` only checks the `_tag` field, not the full structure. It relies
*   on the tag being globally unique and the value being produced by your
*   constructors. For untrusted input, validate with the `Schema` module first.
*
* **Example** (Creating and matching tagged enum values)
*
* ```ts import.meta.vitest
* import { Data } from "effect"
*
* type HttpError = Data.TaggedEnum<{
*   BadRequest: { readonly message: string }
*   NotFound: { readonly url: string }
* }>
*
* const { BadRequest, NotFound, $is, $match } = Data.taggedEnum<HttpError>()
*
* const err = NotFound({ url: "/missing" })
*
* $is("NotFound")(err) // => true
*
* $match(err, {
*   BadRequest: (e) => e.message,
*   NotFound: (e) => `${e.url} not found`
* }) // => "/missing not found"
* ```
*
* **Example** (Defining a generic tagged enum)
*
* ```ts import.meta.vitest
* import { Data } from "effect"
*
* type MyResult<E, A> = Data.TaggedEnum<{
*   Failure: { readonly error: E }
*   Success: { readonly value: A }
* }>
* interface MyResultDef extends Data.TaggedEnum.WithGenerics<2> {
*   readonly taggedEnum: MyResult<this["A"], this["B"]>
* }
* const { Failure, Success } = Data.taggedEnum<MyResultDef>()
*
* const ok = Success({ value: 42 })
* // ok: { readonly _tag: "Success"; readonly value: number }
* ok // => { value: 42, _tag: "Success" }
* ```
*
* @see {@link TaggedEnum} — the type-level companion
* @see {@link TaggedEnum.Constructor} — the returned object type
* @see {@link TaggedEnum.WithGenerics} — generic enum support
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const taggedEnum = () => new Proxy({}, { get(_target, tag, _receiver) {
	if (tag === "$is") return isTagged;
	else if (tag === "$match") return taggedMatch;
	return (props) => ({
		...props,
		_tag: tag
	});
} });
function taggedMatch() {
	if (arguments.length === 1) {
		const cases = arguments[0];
		return function(value) {
			return cases[value._tag](value);
		};
	}
	const value = arguments[0];
	return arguments[1][value._tag](value);
}
/**
* Provides a base class for yieldable errors.
*
* **When to use**
*
* Use when you need yieldable errors that do **not** need tag-based
* discrimination.
*
* **Details**
*
* Extends `Cause.YieldableError`, so instances can be yielded inside
* `Effect.gen` to fail the enclosing effect. Fields are passed as a single
* object; when there are no fields the argument is optional. If a `message`
* field is provided, it becomes the error's `.message`.
*
* **Example** (Defining a yieldable error)
*
* ```ts import.meta.vitest
* import { Data, Effect, Exit } from "effect"
*
* class NetworkError extends Data.Error<{
*   readonly code: number
*   readonly message: string
* }> {}
*
* const program = Effect.gen(function*() {
*   return yield* new NetworkError({ code: 500, message: "timeout" })
* })
*
* Effect.runSync(Effect.exit(program)) // => Exit.fail(new NetworkError({ code: 500, message: "timeout" }))
* ```
*
* @see {@link TaggedError} — adds a `_tag` for `Effect.catchTag`
* @see {@link Class} — non-error data class
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const Error$1 = Error$2;
/**
* Creates a tagged error class with a `_tag` discriminator.
*
* **When to use**
*
* Use when you need domain errors with discriminated-union handling.
*
* **Details**
*
* Like {@link Error}, but instances also carry a `readonly _tag` property,
* enabling `Effect.catchTag` and `Effect.catchTags` for tag-based recovery.
* The `_tag` is excluded from the constructor argument. Yielding an instance
* inside `Effect.gen` fails the effect with this error.
*
* **Example** (Recovering by tag)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class NotFound extends Data.TaggedError("NotFound")<{
*   readonly resource: string
* }> {}
*
* class Forbidden extends Data.TaggedError("Forbidden")<{
*   readonly reason: string
* }> {}
*
* const program = Effect.gen(function*() {
*   return yield* new NotFound({ resource: "/users/42" })
* })
*
* const recovered = program.pipe(
*   Effect.catchTag("NotFound", (e) =>
*     Effect.succeed(`missing: ${e.resource}`))
* )
*
* await Effect.runPromise(recovered) // => "missing: /users/42"
* ```
*
* @see {@link Error} — without a `_tag`
* @see {@link TaggedClass} — tagged class that is not an error
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const TaggedError = TaggedError$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/encoding/EncodingError.js
/**
* Shared error type for encoding and decoding operations.
*
* @stability stable
* @since 4.0.0
*/
/**
* Type identifier stored on `EncodingError` values and used by
* `isEncodingError`.
*
* **When to use**
*
* Use when implementing low-level `EncodingError`-compatible values that need
* to carry the runtime marker.
*
* **Details**
*
* This marker is part of the runtime representation of `EncodingError`. Prefer
* `isEncodingError` when narrowing unknown values.
*
* @see {@link isEncodingError} for the public guard that checks this marker
*
* @stability stable
* @category type IDs
* @since 4.0.0
*/
const EncodingErrorTypeId = "~effect/encoding/EncodingError";
/**
* Error returned when an encoding or decoding operation cannot process its input.
*
* **When to use**
*
* Use when you need to handle or inspect failures from encoding or decoding
* operations.
*
* **Details**
*
* The error records whether the failure happened during encoding or decoding,
* which encoding module reported it, the original input, and a human-readable
* message.
*
* @see {@link isEncodingError} for checking whether a value is an EncodingError
*
* @stability stable
* @category errors
* @since 4.0.0
*/
var EncodingError = class extends (/*#__PURE__*/ TaggedError("EncodingError")) {
	/**
	* Marks this value as an encoding or decoding error for runtime guards.
	*
	* **When to use**
	*
	* Use to identify `EncodingError` instances through `isEncodingError`.
	*
	* @since 4.0.0
	*/
	[EncodingErrorTypeId] = EncodingErrorTypeId;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/encoding/Hex.js
/**
* Hexadecimal encoding, decoding, and random value helpers.
*
* @stability stable
* @since 4.0.0
*/
/**
* Encodes the given value into a hex `string`.
*
* **When to use**
*
* Use to encode text or bytes as lowercase hexadecimal text.
*
* **Details**
*
* String inputs are encoded as UTF-8 bytes, replacing each unpaired UTF-16
* surrogate with U+FFFD (�).
*
* **Example** (Encoding hex strings and bytes)
*
* ```ts import.meta.vitest
* import { Hex } from "effect/encoding"
*
* // Encode a string to hex
* Hex.encode("hello") // => "68656c6c6f"
*
* // Encode binary data to hex
* const bytes = new Uint8Array([72, 101, 108, 108, 111])
* Hex.encode(bytes) // => "48656c6c6f"
* ```
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const encode = (input) => typeof input === "string" ? hexEncodeUint8Array(encoder.encode(input)) : hexEncodeUint8Array(input);
/**
* Generates a random lowercase hexadecimal string, optimized for lengths that
* are multiples of 8.
*
* **Details**
*
* `length` is not validated. The function generates `length >>> 3` random
* 8-character words, so non-negative lengths below `2 ** 32` are rounded down
* to a multiple of 8 and other values follow JavaScript's unsigned 32-bit
* coercion rules.
*
* **Gotchas**
*
* This function uses `Math.random()` and is not cryptographically secure. For
* tokens, passwords, and other security-sensitive values, use
* `SecureRandom.randomHexUnsafe` from `effect/crypto`, or draw bytes with the
* `randomBytes` method of the `SecureRandom` service and encode them with
* {@link encode}. Both take a byte count and produce two characters per byte, so
* `SecureRandom.randomHexUnsafe(16)` is as long as `Hex.random(32)`.
*
* @stability stable
* @category encoding
* @since 4.0.0
*/
const random = (length) => {
	switch (length) {
		case 16: return random16();
		case 32: return random32();
		default: {
			let result = "";
			for (let i = length >>> 3; i > 0; i--) result += random8();
			return result;
		}
	}
};
const hexCharCodes = /*#__PURE__*/ Uint8Array.from("0123456789abcdef", (c) => c.charCodeAt(0));
const randomWord = () => Math.random() * 4294967296 >>> 0;
const random8 = () => {
	const a = randomWord();
	return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15]);
};
const random16 = () => {
	const a = randomWord();
	const b = randomWord();
	return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15]);
};
const random32 = () => {
	const a = randomWord();
	const b = randomWord();
	const c = randomWord();
	const d = randomWord();
	return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15], hexCharCodes[c >>> 28], hexCharCodes[c >>> 24 & 15], hexCharCodes[c >>> 20 & 15], hexCharCodes[c >>> 16 & 15], hexCharCodes[c >>> 12 & 15], hexCharCodes[c >>> 8 & 15], hexCharCodes[c >>> 4 & 15], hexCharCodes[c & 15], hexCharCodes[d >>> 28], hexCharCodes[d >>> 24 & 15], hexCharCodes[d >>> 20 & 15], hexCharCodes[d >>> 16 & 15], hexCharCodes[d >>> 12 & 15], hexCharCodes[d >>> 8 & 15], hexCharCodes[d >>> 4 & 15], hexCharCodes[d & 15]);
};
/**
* Decodes a hexadecimal string into bytes safely.
*
* **When to use**
*
* Use to decode hexadecimal text into bytes without throwing on invalid input.
*
* **Details**
*
* Returns `Result.succeed` with a `Uint8Array` when decoding succeeds, or
* `Result.fail` with an `EncodingError` when the input has an odd length or
* contains invalid hex characters.
*
* **Example** (Decoding hex bytes)
*
* ```ts import.meta.vitest
* import { Result } from "effect"
* import { Hex } from "effect/encoding"
*
* Hex.decode("48656c6c6f") // => Result.succeed(new Uint8Array([72, 101, 108, 108, 111]))
* ```
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
const decode = (str) => {
	const length = str.length;
	const NativeUint8Array = Uint8Array;
	if (length > 128 && typeof NativeUint8Array.fromHex === "function") try {
		return succeed$5(NativeUint8Array.fromHex(str));
	} catch {
		return decodeFailure(str);
	}
	if (length % 2 !== 0) return decodeFailure(str);
	const result = new Uint8Array(length / 2);
	if (length <= 1024) {
		for (let i = 0, j = 0; j < length; i++, j += 2) {
			const a = hexCode(str.charCodeAt(j));
			const b = hexCode(str.charCodeAt(j + 1));
			if ((a | b) > 15) return decodeFailure(str);
			result[i] = a << 4 | b;
		}
		return succeed$5(result);
	}
	const bytes = encoder.encode(str);
	for (let i = 0, j = 0; j < length; i++, j += 2) {
		const a = hexCodes[bytes[j]];
		const b = hexCodes[bytes[j + 1]];
		if ((a | b) > 15) return decodeFailure(str, bytes.length);
		result[i] = a << 4 | b;
	}
	return succeed$5(result);
};
const decodeFailure = (str, byteLength = encoder.encode(str).length) => fail$5(new EncodingError({
	module: "Hex",
	kind: "Decode",
	input: str,
	message: byteLength % 2 !== 0 ? `Length must be a multiple of 2, but is ${byteLength}` : "Invalid input"
}));
const encoder = /*#__PURE__*/ new TextEncoder();
const byteToHex = /*#__PURE__*/ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
const hexEncodeUint8Array = (bytes) => {
	const toHex = Uint8Array.prototype.toHex;
	if (bytes.length >= 6 && typeof toHex === "function") return toHex.call(bytes);
	let result = "";
	for (let i = 0; i < bytes.length; i++) result += byteToHex[bytes[i]];
	return result;
};
const hexCodes = /*#__PURE__*/ Uint8Array.from({ length: 256 }, (_, charCode) => {
	const digit = "0123456789abcdef".indexOf(String.fromCharCode(charCode).toLowerCase());
	return digit === -1 ? 255 : digit;
});
const hexCode = (charCode) => charCode < 256 ? hexCodes[charCode] : 255;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Tracer.js
/**
* Defines the low-level tracing model used by Effect.
*
* A span records the lifetime of an operation, including its name, parent,
* attributes, links, annotations, sampling decision, kind, and completion
* status. The module also defines the tracer service, parent-span context,
* external span support, trace propagation settings, and the default in-memory
* span implementation.
*
* @stability stable
* @since 2.0.0
*/
/**
* Defines the string key for the parent-span context service.
*
* **When to use**
*
* Use when you need the raw context key for parent span lookup in lower-level
* tracing code.
*
* **Example** (Reading the parent span key)
*
* ```ts import.meta.vitest
* import { Tracer } from "effect"
*
* // The key used to identify parent spans in the context
* Tracer.ParentSpanKey // => "effect/Tracer/ParentSpan"
* ```
*
* @stability stable
* @category constants
* @since 4.0.0
*/
const ParentSpanKey = "effect/Tracer/ParentSpan";
/**
* Context service containing the `Span` or `ExternalSpan` to use as the parent
* of newly-created child spans.
*
* **Example** (Accessing the parent span)
*
* ```ts import.meta.vitest
* import { Effect, Tracer } from "effect"
*
* // Access the parent span from the context
* const program = Effect.gen(function*() {
*   const parentSpan = yield* Effect.service(Tracer.ParentSpan)
*   return parentSpan.spanId
* })
*
* const parent = Tracer.externalSpan({ spanId: "span-123", traceId: "trace-456" })
* await Effect.runPromise(Effect.provideService(program, Tracer.ParentSpan, parent)) // => "span-123"
* ```
*
* @stability stable
* @category services
* @since 2.0.0
*/
var ParentSpan = class extends (/*#__PURE__*/ Service()(ParentSpanKey)) {};
/**
* Creates a `Tracer` value from a tracer implementation object.
*
* **When to use**
*
* Use to create a custom tracing backend value that Effect can use when
* creating spans.
*
* **Details**
*
* `make` returns the supplied implementation object unchanged. The object must
* satisfy the `Tracer` contract, including a `span` method that returns a
* `Span`.
*
* @see {@link Span} for the span values returned by tracer implementations
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$2 = (options) => options;
/**
* Context reference for disabling trace propagation.
*
* **When to use**
*
* Use to prevent spans in a scope from propagating tracing context.
*
* **Details**
*
* When enabled on fiber or span annotations, new spans are created as
* non-propagating no-op spans. Disabled spans are skipped when deriving a parent
* span, including when passed as an explicit `parent`: the new span attaches to
* the nearest propagating ancestor. If there is none, the tracer receives no
* parent for the new span.
*
* **Example** (Disabling span propagation)
*
* ```ts import.meta.vitest
* import { Effect, Tracer } from "effect"
*
* // Disable span propagation for a specific effect
* const program = Tracer.DisablePropagation.pipe(
*   Effect.provideService(Tracer.DisablePropagation, true)
* )
*
* await Effect.runPromise(program) // => true
* ```
*
* @stability stable
* @category services
* @since 3.12.0
*/
const DisablePropagation = /*#__PURE__*/ Reference("effect/Tracer/DisablePropagation", { defaultValue: constFalse });
/**
* Context reference for controlling the current trace level for dynamic filtering.
*
* **When to use**
*
* Use to set the default trace level for spans in a scope when span options do
* not provide `level`.
*
* **Details**
*
* The default value is `"Info"`. Span creation uses `options.level ??
* CurrentTraceLevel` before applying `MinimumTraceLevel`.
*
* @see {@link MinimumTraceLevel} for the threshold that decides whether spans at that level are sampled
*
* @stability stable
* @category services
* @since 4.0.0
*/
const CurrentTraceLevel = /*#__PURE__*/ Reference("effect/Tracer/CurrentTraceLevel", { defaultValue: () => "Info" });
/**
* Context reference for setting the minimum trace level threshold. Spans and their
* descendants below this level will have their sampling decision forced to
* false, preventing them from being exported.
*
* **When to use**
*
* Use to set the trace-level threshold that controls whether spans are sampled
* by default.
*
* **Details**
*
* The default value is `"All"`. Span creation compares the span level from
* `options.level ?? CurrentTraceLevel` against this threshold.
*
* **Gotchas**
*
* Explicit `options.sampled` bypasses threshold computation.
*
* @see {@link CurrentTraceLevel} for the default span level used when options do not specify one
*
* @stability stable
* @category services
* @since 4.0.0
*/
const MinimumTraceLevel = /*#__PURE__*/ Reference("effect/Tracer/MinimumTraceLevel", { defaultValue: () => "All" });
/**
* Defines the string key for the active tracer context reference.
*
* **When to use**
*
* Use when you need the raw context key for active tracer lookup in lower-level
* tracing code.
*
* @stability stable
* @category constants
* @since 4.0.0
*/
const TracerKey = "effect/Tracer";
/**
* Context reference for the active tracer service. By default it uses the
* native tracer, which creates `NativeSpan` instances.
*
* **Example** (Accessing the current tracer)
*
* ```ts import.meta.vitest
* import { Effect, Tracer } from "effect"
*
* // Access the current tracer from the context
* const program = Effect.gen(function*() {
*   const tracer = yield* Effect.service(Tracer.Tracer)
*   // Or use the built-in tracer effect
*   const tracerFromAccessor = yield* Effect.tracer
*   return tracer === tracerFromAccessor
* })
*
* await Effect.runPromise(program) // => true
* ```
*
* @stability stable
* @category services
* @since 2.0.0
*/
const Tracer = /*#__PURE__*/ Reference(TracerKey, { defaultValue: () => nativeTracer });
/**
* The default `Tracer` implementation backing the `Tracer` reference. It
* creates in-memory `NativeSpan` instances and does not export them anywhere.
*
* **Details**
*
* Runtime code can compare the active tracer against `nativeTracer` to detect
* that no tracing backend is installed and skip work that only a backend could
* observe, such as recording span attributes.
*
* @stability stable
* @category references
* @since 4.0.0
*/
const nativeTracer = /*#__PURE__*/ make$2({ span: (options) => new NativeSpan(options) });
/**
* Default in-memory `Span` implementation used by the native tracer. It
* generates span and trace identifiers, stores attributes, events, and links,
* and records `Started` or `Ended` status.
*
* **Details**
*
* The constructor initializes the span with `Started` status. Trace and span
* identifiers, the attribute map, and the event list are created lazily on
* first access, so spans that are never inspected allocate as little as
* possible. Attributes, events, links, and status are mutated through `Span`
* methods. Once the span has ended, those methods do nothing, so a second `end`
* keeps the original end time and exit.
*
* @see {@link Span} for the interface implemented by native spans
*
* @stability stable
* @category models
* @since 4.0.0
*/
var NativeSpan = class {
	_tag = "Span";
	sampled;
	name;
	parent;
	annotations;
	links;
	startTime;
	kind;
	status;
	_traceId = void 0;
	_spanId = void 0;
	_attributes = void 0;
	_events = void 0;
	constructor(options) {
		this.name = options.name;
		this.parent = options.parent;
		this.annotations = options.annotations;
		this.links = options.links;
		this.startTime = options.startTime;
		this.kind = options.kind;
		this.sampled = options.sampled;
		this.status = {
			_tag: "Started",
			startTime: options.startTime
		};
	}
	get traceId() {
		return this._traceId ??= getOrUndefined$2(this.parent)?.traceId ?? random(32);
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
			endTime,
			exit,
			startTime: this.status.startTime
		};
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
			attributes ?? {}
		]);
	}
	addLinks(links) {
		if (this.status._tag === "Ended") return;
		this.links.push(...links);
	}
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/references.js
/** @internal */
const CurrentErrorReporters = /*#__PURE__*/ Reference("effect/ErrorReporter/CurrentErrorReporters", { defaultValue: () => /* @__PURE__ */ new Set() });
/** @internal */
const CurrentStackFrame$1 = /*#__PURE__*/ Reference(CurrentStackFrameKey, { defaultValue: constUndefined });
/** @internal */
const TracerEnabled$1 = /*#__PURE__*/ Reference(TracerEnabledKey, { defaultValue: () => true });
/** @internal */
const TracerTimingEnabled$1 = /*#__PURE__*/ Reference("effect/References/TracerTimingEnabled", { defaultValue: constTrue });
/** @internal */
const TracerSpanAnnotations = /*#__PURE__*/ Reference("effect/References/TracerSpanAnnotations", { defaultValue: () => ({}) });
/** @internal */
const TracerSpanLinks = /*#__PURE__*/ Reference("effect/References/TracerSpanLinks", { defaultValue: () => [] });
/** @internal */
const CurrentLogAnnotations$1 = /*#__PURE__*/ Reference("effect/References/CurrentLogAnnotations", { defaultValue: () => ({}) });
/** @internal */
const MinimumLogLevel$1 = /*#__PURE__*/ Reference(MinimumLogLevelKey, { defaultValue: () => defaultMinimumLogLevel });
/** @internal */
const UnhandledLogLevel = /*#__PURE__*/ Reference("effect/References/UnhandledLogLevel", { defaultValue: () => "Error" });
/** @internal */
const CurrentLogSpans$1 = /*#__PURE__*/ Reference("effect/References/CurrentLogSpans", { defaultValue: () => [] });

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/tracer.js
/** @internal */
const addSpanStackTrace = (options) => {
	if (options?.captureStackTrace === false) return options;
	else if (options?.captureStackTrace !== void 0 && typeof options.captureStackTrace !== "boolean") return options;
	const limit = getStackTraceLimit();
	if (limit === 0 && options?.captureStackTrace !== true) return {
		...options,
		captureStackTrace: false
	};
	let traceError;
	setStackTraceLimit(3);
	try {
		traceError = /* @__PURE__ */ new Error();
	} finally {
		setStackTraceLimit(limit);
	}
	return {
		...options,
		captureStackTrace: spanCleaner(() => traceError.stack)
	};
};
const errorHeader = /^Error(?:: )?(?:\r?\n|$)/;
/** Select a one-based frame from a message-free Error, preserving indentation for Atom labels. @internal */
const stackLine = (stack, line) => {
	return stack.split(/\r?\n/, line + 1)[errorHeader.test(stack) ? line : line - 1];
};
/** @internal */
const makeStackCleaner = (line) => (stack) => {
	let cache;
	return () => {
		if (cache !== void 0) return cache;
		const trace = stack();
		if (!trace) return void 0;
		cache = stackLine(trace, line)?.trim();
		return cache;
	};
};
const spanCleaner = /*#__PURE__*/ makeStackCleaner(3);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/effect.js
/** @internal */
var Interrupt = class extends ReasonBase {
	constructor(fiberId, annotations = constEmptyAnnotations) {
		super("Interrupt", annotations, "Interrupted");
		this.fiberId = fiberId;
	}
	toString() {
		return `Interrupt(${this.fiberId})`;
	}
	toJSON() {
		return {
			_tag: "Interrupt",
			fiberId: this.fiberId
		};
	}
	[symbol](that) {
		return isInterruptReason$1(that) && this.fiberId === that.fiberId && this.annotations === that.annotations;
	}
	[symbol$1]() {
		return string(`${this._tag}:${this.fiberId}`);
	}
};
/** @internal */
const causeInterrupt = (fiberId) => new CauseImpl([new Interrupt(fiberId)]);
/** @internal */
const hasFails$1 = (self) => self.reasons.some(isFailReason$1);
/** @internal */
const findFail$1 = (self) => {
	const reason = self.reasons.find(isFailReason$1);
	return reason ? succeed$5(reason) : fail$5(self);
};
/** @internal */
const findError = (self) => {
	for (let i = 0; i < self.reasons.length; i++) {
		const reason = self.reasons[i];
		if (reason._tag === "Fail") return succeed$5(reason.error);
	}
	return fail$5(self);
};
/** @internal */
const findErrorOption$1 = /*#__PURE__*/ toOption(findError);
/** @internal */
const hasDies$1 = (self) => self.reasons.some(isDieReason$1);
/**
* Defects take precedence over typed failures when causes are combined: if
* the cause contains a `Die`, every `Fail` becomes a `Die`. `Done` signals
* stay typed so pulls still complete.
*
* @internal
*/
const causeElectDefects = (self) => hasDies$1(self) && hasFails$1(self) ? causeFromReasons(self.reasons.map((reason) => reason._tag === "Fail" && !isDone$2(reason.error) ? new Die(reason.error, reason.annotations) : reason)) : self;
/**
* Selects the first typed error unless a defect is present, in which case
* every `Fail` is elected to `Die`. Interrupts do not block typed recovery.
*
* @internal
*/
const findRecoverableError = (self) => hasDies$1(self) ? fail$5(causeElectDefects(self)) : findError(self);
/** @internal */
const findDefect = (self) => {
	const reason = self.reasons.find(isDieReason$1);
	return reason ? succeed$5(reason.defect) : fail$5(self);
};
/** @internal */
const hasInterrupts$2 = (self) => self.reasons.some(isInterruptReason$1);
/** @internal */
const causeFilterInterruptors = (self) => {
	let interruptors;
	for (let i = 0; i < self.reasons.length; i++) {
		const f = self.reasons[i];
		if (f._tag !== "Interrupt") continue;
		interruptors ??= /* @__PURE__ */ new Set();
		if (f.fiberId !== void 0) interruptors.add(f.fiberId);
	}
	return interruptors ? succeed$5(interruptors) : fail$5(self);
};
/** @internal */
const hasInterruptsOnly$1 = (self) => self.reasons.length > 0 && self.reasons.every(isInterruptReason$1);
/** @internal */
const reasonAnnotations$1 = (self) => makeUnsafe$2(self.annotations);
/** @internal */
const causeMap = /*#__PURE__*/ dual(2, (self, f) => {
	let hasFail = false;
	const failures = self.reasons.map((failure) => {
		if (isFailReason$1(failure)) {
			hasFail = true;
			return new Fail(f(failure.error), failure.annotations);
		}
		return failure;
	});
	return hasFail ? causeFromReasons(failures) : self;
});
/** @internal */
const causeSquash = (self) => {
	let die;
	for (const reason of self.reasons) {
		if (reason._tag === "Fail") return reason.error;
		if (reason._tag === "Die") die ??= reason;
	}
	if (die !== void 0) return die.defect;
	if (self.reasons.length > 0) return new globalThis.Error("All fibers interrupted without error");
	return new globalThis.Error("Empty cause");
};
/** @internal */
const causePrettyErrors = (self, options) => {
	const errors = [];
	const interrupts = [];
	if (self.reasons.length === 0) return errors;
	const prevStackLimit = getStackTraceLimit();
	if (prevStackLimit !== 0) setStackTraceLimit(1);
	try {
		for (const failure of self.reasons) {
			if (failure._tag === "Interrupt") {
				interrupts.push(failure);
				continue;
			}
			errors.push(causePrettyError(failure._tag === "Die" ? failure.defect : failure.error, failure.annotations, options));
		}
		if (errors.length === 0) {
			const cause = /* @__PURE__ */ new Error("The fiber was interrupted by:");
			cause.name = "InterruptCause";
			cause.stack = interruptCauseStack(cause, interrupts);
			const error = new globalThis.Error("All fibers interrupted without error", { cause });
			error.name = "InterruptError";
			error.stack = `${error.name}: ${error.message}`;
			errors.push(causePrettyError(error, interrupts[0].annotations, options));
		}
	} finally {
		if (prevStackLimit !== 0) setStackTraceLimit(prevStackLimit);
	}
	return errors;
};
/** @internal */
const causePrettyError = (original, annotations, options, seen = /* @__PURE__ */ new Set()) => {
	const kind = typeof original;
	let error;
	if (original && kind === "object") {
		seen.add(original);
		const cause = original.cause;
		error = new globalThis.Error(causePrettyMessage(original), { cause: cause !== void 0 && !seen.has(cause) ? causePrettyError(cause, void 0, void 0, seen) : void 0 });
		if (typeof original.name === "string") error.name = original.name;
		if (typeof original.stack === "string") error.stack = cleanErrorStack(original.stack, error, annotations);
		else {
			const stack = `${error.name}: ${error.message}`;
			error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
		}
		if (options?.includeCauseInStack) error.stack = renderPrettyError(error);
		for (const key of Object.keys(original)) if (!(key in error)) error[key] = original[key];
	} else {
		error = new globalThis.Error(!original ? `Unknown error: ${original}` : kind === "string" ? original : formatJson(original));
		const stack = `${error.name}: ${error.message}`;
		error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
	}
	return error;
};
const causePrettyMessage = (u) => {
	if (typeof u.message === "string") return u.message;
	else if (typeof u.toString === "function" && u.toString !== Object.prototype.toString && u.toString !== Array.prototype.toString) try {
		return u.toString();
	} catch {}
	return formatJson(u);
};
const locationRegExp = /\((.*)\)/g;
const cleanErrorStack = (stack, error, annotations) => {
	const message = `${error.name}: ${error.message}`;
	const flat = message.replace(/[\r\n]+/g, " ");
	let title = message;
	for (const header of [
		message,
		error.toString(),
		flat
	]) {
		if (!stack.startsWith(header)) continue;
		const end = header.length;
		if (stack.length === end || stack[end] === "\n" || stack.startsWith("\r\n", end)) {
			if (header === flat) title = flat;
			stack = stack.slice(end + (stack[end] === "\r" ? 2 : 1));
			break;
		}
	}
	const out = [title];
	for (const line of stack ? stack.split("\n") : []) {
		if (/Generator\.next|~effect\/(?:Effect|Utils)/.test(line)) break;
		out.push(line);
	}
	return annotations ? addStackAnnotations(out.join("\n"), annotations) : out.join("\n");
};
const addStackAnnotations = (stack, annotations) => {
	const frame = annotations?.get(StackTraceKey);
	if (frame) stack = `${stack}\n${currentStackTrace(frame)}`;
	return stack;
};
const interruptCauseStack = (error, interrupts) => {
	const out = [`${error.name}: ${error.message}`];
	for (const current of interrupts) {
		const fiberId = current.fiberId !== void 0 ? `#${current.fiberId}` : "unknown";
		const frame = current.annotations.get(InterruptorStackTrace.key);
		out.push(`    at fiber (${fiberId})`);
		if (frame) out.push(currentStackTrace(frame));
	}
	return out.join("\n");
};
const currentStackTrace = (frame) => {
	const out = [];
	let current = frame;
	let i = 0;
	while (current && i < 10) {
		const stack = current.stack();
		if (stack) {
			const locationMatchAll = stack.matchAll(locationRegExp);
			let match = false;
			for (const [, location] of locationMatchAll) {
				match = true;
				out.push(`    at ${current.name} (${location})`);
			}
			if (!match) out.push(`    at ${current.name} (${stack.replace(/^at /, "")})`);
		} else out.push(`    at ${current.name}`);
		current = current.parent;
		i++;
	}
	return out.join("\n");
};
/** @internal */
const causePretty = (cause) => causePrettyErrors(cause).map(renderPrettyError).join("\n");
const renderPrettyError = (e) => e.cause ? `${e.stack} {\n${renderErrorCause(e.cause, "  ")}\n}` : e.stack;
const renderErrorCause = (cause, prefix) => {
	const lines = cause.stack.split("\n");
	let stack = `${prefix}[cause]: ${lines[0]}`;
	for (let i = 1, len = lines.length; i < len; i++) stack += `\n${prefix}${lines[i]}`;
	if (cause.cause) stack += ` {\n${renderErrorCause(cause.cause, `${prefix}  `)}\n${prefix}}`;
	return stack;
};
/** @internal */
const FiberTypeId = "~effect/Fiber";
const fiberVariance = {
	_A: identity,
	_E: identity
};
let nextFiberId = 0;
const AsyncResource = /*#__PURE__*/ (() => {
	try {
		return globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncResource;
	} catch {
		return;
	}
})();
const captureAsyncContext = () => AsyncResource === void 0 ? void 0 : new AsyncResource("effect/Fiber");
/** @internal */
const getCurrentFiber = () => globalThis[currentFiberTypeId];
/** @internal */
var FiberImpl = class {
	toString() {
		return `Fiber(${this.id})`;
	}
	constructor(context, interruptible = true, parent) {
		this.setContext(context);
		this.id = ++nextFiberId;
		this.currentOpCount = 0;
		this.interruptible = interruptible;
		this._stack = [];
		this._observers = void 0;
		this._exit = void 0;
		this._children = void 0;
		this._interruptedCause = void 0;
		this._yielded = void 0;
		this._autoYielded = false;
		this._running = false;
		this._deferredInterrupt = false;
		this._parent = void 0;
		this._asyncContext = void 0;
		this.cache.runtimeMetrics?.recordFiberStart(this.context);
		this.supervisor = this.cache.supervisor;
		this.supervisor?.onStart(this, parent);
	}
	get [FiberTypeId]() {
		return fiberVariance;
	}
	[symbol](that) {
		return this === that;
	}
	[symbol$1]() {
		return number(this.id);
	}
	get currentDispatcher() {
		return this._dispatcher ??= this.cache.scheduler.makeDispatcher();
	}
	getRef(ref) {
		return getReferenceUnsafe(this.context, ref);
	}
	addObserver(cb) {
		if (this._exit) {
			cb(this._exit);
			return constVoid;
		}
		(this._observers ??= []).push(cb);
		return () => this.removeObserver(cb);
	}
	removeObserver(cb) {
		if (this._exit || this._observers === void 0) return;
		const index = this._observers.indexOf(cb);
		if (index >= 0) this._observers.splice(index, 1);
	}
	interruptUnsafe(fiberId, annotations) {
		if (this._exit) return;
		let cause = causeInterrupt(fiberId);
		if (this.cache.stackFrame) cause = causeAnnotateMap(cause, /* @__PURE__ */ new Map([[StackTraceKey, this.cache.stackFrame]]));
		if (annotations) cause = causeAnnotateMap(cause, annotations.mapUnsafe);
		this._interruptedCause = this._interruptedCause ? causeAddInterrupts(this._interruptedCause, cause) : cause;
		if (this.interruptible) {
			if (this._running) this._deferredInterrupt = true;
			else this.evaluate(failCause$3(this._interruptedCause));
		}
	}
	pollUnsafe() {
		return this._exit;
	}
	evaluate(effect) {
		if (this._exit) return;
		else if (this._asyncContext !== void 0) {
			const asyncContext = this._asyncContext;
			this._asyncContext = void 0;
			let entered = false;
			try {
				return asyncContext.runInAsyncScope(() => {
					entered = true;
					return this.evaluate(effect);
				});
			} catch (error) {
				if (entered) throw error;
			} finally {
				asyncContext.emitDestroy();
			}
			return this.evaluate(effect);
		} else if (this._yielded !== void 0) {
			const yielded = this._yielded;
			this._yielded = void 0;
			yielded();
		}
		const exit = this.runLoop(effect);
		if (exit === Yield) {
			this._asyncContext = captureAsyncContext();
			return;
		}
		const interruptChildren = fiberMiddleware.interruptChildren && fiberMiddleware.interruptChildren(this, exit);
		if (interruptChildren !== void 0) {
			this.interruptible = false;
			return this.evaluate(interruptChildren);
		}
		this._exit = exit;
		this.cache.runtimeMetrics?.recordFiberEnd(this.context, exit);
		if (this._parent) {
			this._parent._children?.delete(this);
			this._parent = void 0;
		}
		this.supervisor?.onEnd(this, exit);
		if (this._observers !== void 0) {
			const observers = this._observers;
			this._observers = void 0;
			for (let i = 0; i < observers.length; i++) observers[i](exit);
		}
		this._children = void 0;
		this.context = empty$3();
		const cache = this.cache;
		if (cache.span !== void 0 || cache.stackFrame !== void 0) this.cache = {
			...cache,
			span: void 0,
			stackFrame: void 0
		};
	}
	runLoop(effect) {
		const prevFiber = globalThis[currentFiberTypeId];
		globalThis[currentFiberTypeId] = this;
		const prevRunning = this._running;
		this._running = true;
		let yielding = false;
		let resuming = this._autoYielded;
		this._autoYielded = false;
		let current = effect;
		this.currentOpCount = resuming ? 1 : 0;
		try {
			while (true) try {
				if (this._deferredInterrupt) {
					this._deferredInterrupt = false;
					current = failCause$3(this._interruptedCause);
				}
				this.currentOpCount++;
				const cache = this.cache;
				if (!resuming && !yielding && !cache.preventYield && cache.scheduler.shouldYield(this)) {
					yielding = true;
					current = this.yieldNow(current, 0, true);
				} else {
					resuming = false;
					current = cache.tracerContext ? cache.tracerContext(current, this) : current[evaluate](this);
				}
				if (current === Yield) {
					const yielded = this._yielded;
					if ("~effect/Exit" in yielded) {
						this._deferredInterrupt = false;
						this._yielded = void 0;
						return yielded;
					} else if (this._deferredInterrupt) {
						this._yielded = void 0;
						yielded();
						continue;
					}
					return Yield;
				}
			} catch (error) {
				if (!hasProperty$1(current, "~effect/Effect/evaluate")) {
					this._stack.length = 0;
					return exitDie(`Fiber.runLoop: Not a valid effect: ${String(current)}`);
				}
				current = exitDie(error);
			}
		} finally {
			this._running = prevRunning;
			globalThis[currentFiberTypeId] = prevFiber;
		}
	}
	getCont(symbol) {
		if (this._deferredInterrupt) {
			this._deferredInterrupt = false;
			return deferredInterruptCont;
		}
		while (true) {
			const op = this._stack.pop();
			if (!op) return void 0;
			const all = op[contAll];
			if (all !== void 0) {
				const cont = all.call(op, this);
				if (cont) {
					cont[symbol] = cont;
					return cont;
				}
			}
			if (op[symbol]) return op;
		}
	}
	succeedWith(value) {
		if ((++this.currentOpCount & maxInlineSteps - 1) === 0) return exitSucceed(value);
		const cont = this.getCont(contA);
		return cont ? cont[contA](value, this) : this.yieldWith(exitSucceed(value));
	}
	yieldWith(value) {
		this._yielded = value;
		return Yield;
	}
	yieldNow(effect, priority = 0, automatic = false, dispatcher = this.currentDispatcher) {
		let resumed = false;
		dispatcher.scheduleTask(() => {
			if (resumed) return;
			this._autoYielded = automatic;
			this.evaluate(effect);
		}, priority);
		return this.yieldWith(() => {
			resumed = true;
		});
	}
	children() {
		return this._children ??= /* @__PURE__ */ new Set();
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
	setContext(context, knownCache) {
		const previous = this.context;
		this.context = context;
		if (previous !== void 0 && hasSameCache(previous, context)) return;
		const root = context.cacheRoot;
		const cache = root._fiberCache ??= knownCache ?? deriveFiberContextCache(previous, context) ?? makeFiberContextCache(context);
		if (this.cache?.scheduler !== cache.scheduler) this._dispatcher = void 0;
		this.cache = cache;
	}
	get currentSpanLocal() {
		const span = this.cache.span;
		return span?._tag === "Span" ? span : void 0;
	}
};
const deriveFiberContextCache = (previous, context) => {
	const overlay = context.overlay;
	const cache = previous?.cacheRoot._fiberCache;
	if (cache === void 0 || overlay === void 0 || overlay.parent !== previous.overlay || context.base !== previous.base) return;
	if (overlay.key === "effect/Tracer/ParentSpan") return {
		...cache,
		span: overlay.value
	};
	if (overlay.key === "effect/References/CurrentStackFrame") return {
		...cache,
		stackFrame: overlay.value
	};
};
const makeFiberContextCache = (context) => {
	const get = (key) => getOrUndefinedUnsafe(context, key);
	const currentTracer = get(TracerKey$1);
	return {
		scheduler: get("effect/Scheduler") ?? getDefaultScheduler(),
		tracer: currentTracer,
		tracerContext: currentTracer?.["context"],
		tracerEnabled: get("effect/References/TracerEnabled") ?? true,
		span: get(ParentSpanKey$1),
		logLevel: get("effect/References/CurrentLogLevel") ?? "Info",
		minimumLogLevel: get("effect/References/MinimumLogLevel") ?? "Info",
		stackFrame: get(CurrentStackFrameKey),
		runtimeMetrics: get(FiberRuntimeMetricsKey),
		supervisor: get(SupervisorKey),
		maxOpsBeforeYield: get("effect/Scheduler/MaxOpsBeforeYield") ?? 2048,
		preventYield: get("effect/Scheduler/PreventSchedulerYield") ?? false
	};
};
const deferredInterruptCont = {
	[contA](_value, fiber) {
		return failCause$3(fiber._interruptedCause);
	},
	[contE](_cause, fiber) {
		return failCause$3(fiber._interruptedCause);
	}
};
const maxInlineSteps = 32;
const fiberMiddleware = { interruptChildren: void 0 };
const fiberStackAnnotations = (fiber) => {
	if (!fiber.cache.stackFrame) return void 0;
	const annotations = /* @__PURE__ */ new Map();
	annotations.set(InterruptorStackTrace.key, fiber.cache.stackFrame);
	return makeUnsafe$2(annotations);
};
const fiberInterruptChildren = (fiber, exit) => {
	if (fiber._children === void 0 || fiber._children.size === 0) return;
	return flatMap$2(fiberInterruptAll(fiber._children), () => exit);
};
/** @internal */
const fiberAwait = (self) => {
	const impl = self;
	if (impl._exit) return succeed$4(impl._exit);
	return callbackNoSignal((resume) => {
		if (impl._exit) return resume(succeed$4(impl._exit));
		return sync$2(self.addObserver((exit) => resume(succeed$4(exit))));
	}, impl);
};
/** @internal */
const fiberAwaitAll = (self) => suspend$1(() => {
	const fibers = Array.from(self);
	return callbackNoSignal((resume) => {
		const exits = [];
		let cancel = void 0;
		function loop() {
			while (exits.length < fibers.length) {
				const fiber = fibers[exits.length];
				if (fiber._exit) {
					exits.push(fiber._exit);
					continue;
				}
				cancel = fiber.addObserver((exit) => {
					exits.push(exit);
					loop();
				});
				return;
			}
			resume(succeed$4(exits));
		}
		loop();
		return sync$2(() => cancel?.());
	}, fibers);
});
/** @internal */
const fiberJoin = (self) => {
	const impl = self;
	if (impl._exit) return impl._exit;
	return callbackNoSignal((resume) => {
		if (impl._exit) return resume(impl._exit);
		return sync$2(self.addObserver(resume));
	}, impl);
};
/** @internal */
const fiberJoinAll = (self) => suspend$1(() => {
	const fibers = Array.from(self);
	if (fibers.length === 0) return succeed$4(empty$2());
	return callbackNoSignal((resume) => {
		const out = new Array(fibers.length);
		const observers = empty$2();
		const removeObservers = () => {
			for (let i = 0; i < observers.length; i++) fibers[i].removeObserver(observers[i]);
		};
		let done = 0;
		let failed = false;
		for (let i = 0; i < fibers.length; i++) {
			if (failed) break;
			const observer = (exit) => {
				done++;
				if (exit._tag === "Failure") {
					failed = true;
					removeObservers();
					return resume(exit);
				}
				out[i] = exit.value;
				if (done === fibers.length) resume(succeed$4(out));
			};
			observers.push(observer);
			fibers[i].addObserver(observer);
		}
		return sync$2(() => {
			failed = true;
			removeObservers();
		});
	}, fibers);
});
/** @internal */
const fiberInterrupt = (self) => withFiber$1((fiber) => fiberInterruptAs(self, fiber.id));
/** @internal */
const fiberInterruptAs = /*#__PURE__*/ dual((args) => hasProperty$1(args[0], FiberTypeId), (self, fiberId, annotations) => withFiber$1((parent) => {
	let ann = fiberStackAnnotations(parent);
	ann = ann && annotations ? merge$2(ann, annotations) : ann ?? annotations;
	self.interruptUnsafe(fiberId, ann);
	return asVoid$1(fiberAwait(self));
}));
/** @internal */
const fiberInterruptAll = (fibers) => withFiber$1((parent) => {
	const annotations = fiberStackAnnotations(parent);
	let fiberArr = empty$2();
	for (const fiber of fibers) {
		fiber.interruptUnsafe(parent.id, annotations);
		fiberArr.push(fiber);
	}
	return asVoid$1(fiberAwaitAll(fiberArr));
});
/** @internal */
const succeed$4 = exitSucceed;
/** @internal */
const failCause$3 = exitFailCause;
/** @internal */
const fail$4 = exitFail;
/** @internal */
const sync$2 = /*#__PURE__*/ makePrimitive({
	op: "Sync",
	[evaluate](fiber) {
		const value = (0, this[args])();
		const cont = fiber.getCont(contA);
		return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
	}
});
/** @internal */
const suspend$1 = /*#__PURE__*/ makePrimitive({
	op: "Suspend",
	[evaluate](_fiber) {
		return (0, this[args])();
	}
});
/** @internal */
const fromOption$1 = /*#__PURE__*/ dual((args) => args.length >= 2 || isOption(args[0]), (option, onNone) => isNone(option) ? onNone ? failSync$1(onNone) : fail$4(new NoSuchElementError$1("Effect.fromOption: Option.none")) : succeed$4(option.value));
/** @internal */
const fromResult$1 = /*#__PURE__*/ match$4({
	onFailure: fail$4,
	onSuccess: succeed$4
});
/** @internal */
const fromNullishOr$1 = (value) => value == null ? fail$4(new NoSuchElementError$1()) : succeed$4(value);
/** @internal */
const yieldNowWith$1 = /*#__PURE__*/ makePrimitive({
	op: "Yield",
	[evaluate](fiber) {
		return fiber.yieldNow(exitVoid, this["~effect/Effect/args"] ?? 0);
	}
});
/** @internal */
const yieldNow$1 = /*#__PURE__*/ yieldNowWith$1(0);
/** @internal */
const succeedSome$1 = (a) => succeed$4(some(a));
/** @internal */
const succeedNone$1 = /*#__PURE__*/ succeed$4(/*#__PURE__*/ none());
/** @internal */
const transposeOption$1 = (self) => isNone(self) ? succeedNone$1 : map$2(self.value, some);
/** @internal */
const failCauseSync$1 = (evaluate) => suspend$1(() => failCause$3(evaluate()));
/** @internal */
const die$3 = (defect) => exitDie(defect);
/** @internal */
const failSync$1 = (error) => suspend$1(() => fail$4(error()));
/** @internal */
const void_$2 = /*#__PURE__*/ succeed$4(void 0);
/** @internal */
const try_$1 = (options) => {
	const evaluate = typeof options === "function" ? options : options.try;
	const catcher = typeof options === "function" ? (cause) => new UnknownError$1(cause, "An error occurred in Effect.try") : options.catch;
	return suspend$1(() => {
		try {
			return succeed$4(evaluate());
		} catch (err) {
			return fail$4(catcher(err));
		}
	});
};
/** @internal */
const promise$1 = (evaluate) => callbackOptions(function(resume, signal) {
	evaluate(signal).then((a) => resume(succeed$4(a)), (e) => resume(die$3(e)));
}, evaluate.length !== 0);
/** @internal */
const tryPromise$1 = (options) => {
	const f = typeof options === "function" ? options : options.try;
	const catcher = typeof options === "function" ? (cause) => new UnknownError$1(cause, "An error occurred in Effect.tryPromise") : options.catch;
	return callbackOptions(function(resume, signal) {
		const failWithCatch = (cause) => suspend$1(() => {
			try {
				return fail$4(internalCall(() => catcher(cause)));
			} catch (err) {
				return die$3(err);
			}
		});
		try {
			f(signal).then((a) => resume(succeed$4(a)), (e) => resume(failWithCatch(e)));
		} catch (err) {
			resume(failWithCatch(err));
		}
	}, f.length !== 0);
};
/** @internal */
const withFiberId = (f) => withFiber$1((fiber) => f(fiber.id));
/** @internal */
const fiber$1 = /*#__PURE__*/ withFiber$1(succeed$4);
/** @internal */
const fiberId$1 = /*#__PURE__*/ withFiberId(succeed$4);
const callbackOptions = /*#__PURE__*/ function() {
	const Proto = /*#__PURE__*/ makePrimitiveProto({
		op: "Async",
		[evaluate](fiber) {
			let resumed = false;
			let yielded = false;
			const controller = this.withSignal ? new AbortController() : void 0;
			const onCancel = this.register.call(fiber.cache.scheduler, (effect) => {
				if (resumed) return;
				resumed = true;
				if (yielded) fiber.evaluate(effect);
				else yielded = effect;
			}, controller?.signal);
			if (yielded !== false) return yielded;
			yielded = true;
			fiber.supervisor?.onBlock(fiber, this.blockedOn);
			fiber.yieldWith(() => {
				resumed = true;
				fiber.supervisor?.onUnblock(fiber);
			});
			const cancel = controller === void 0 ? onCancel : suspend$1(() => {
				controller.abort();
				return onCancel ?? exitVoid;
			});
			if (cancel !== void 0) fiber._stack.push(asyncFinalizer(cancel));
			return Yield;
		}
	});
	const AsyncImpl = function(register, withSignal, blockedOn) {
		this.register = register;
		this.withSignal = withSignal;
		this.blockedOn = blockedOn;
	};
	AsyncImpl.prototype = Proto;
	return function(register, withSignal, blockedOn) {
		return new AsyncImpl(register, withSignal, blockedOn);
	};
}();
const asyncFinalizer = /*#__PURE__*/ makePrimitive({
	op: "AsyncFinalizer",
	[contAll](fiber) {
		if (fiber.interruptible) {
			fiber.interruptible = false;
			fiber._stack.push(setInterruptibleTrue);
		}
	},
	[contE](cause, _fiber) {
		return hasInterrupts$2(cause) ? new ContImpl(combineFinalizerCause(exitFailCause(cause), this[args]), returnPayload, failCause$3(cause)) : failCause$3(cause);
	}
});
/** @internal */
const callback$1 = (register, options) => callbackOptions(register, register.length >= 2, options?.blockedOn);
/**
* `callback` for a register that never reads the AbortSignal. Internal waits
* use it because reading `length` from a fresh closure, as `callback` does to
* decide whether to create a signal, is slow in JavaScriptCore.
*
* @internal
*/
const callbackNoSignal = (register, blockedOn) => callbackOptions(register, false, blockedOn);
/** @internal */
const never$1 = /*#__PURE__*/ (() => {
	const self = /*#__PURE__*/ callback$1(constVoid);
	self.blockedOn = self;
	return self;
})();
/** @internal */
const gen$1 = (...args) => {
	if (args.length === 1) {
		const body = args[0];
		return suspend$1(() => fromIteratorUnsafe(body()));
	}
	const [options, body] = args;
	return suspend$1(() => fromIteratorUnsafe(body.call(options.self)));
};
const fnBody = (bodyOrOptions, pipeables) => typeof bodyOrOptions === "function" ? bodyOrOptions : pipeables.shift().bind(bodyOrOptions.self);
/** @internal */
const fnUntraced$1 = (bodyOrOptions, ...pipeables) => {
	const body = fnBody(bodyOrOptions, pipeables);
	const fn = pipeables.length === 0 ? function() {
		return suspend$1(() => fromIteratorUnsafe(body.apply(this, arguments)));
	} : function(...args) {
		let effect = suspend$1(() => fromIteratorUnsafe(body.apply(this, args)));
		for (let i = 0; i < pipeables.length; i++) effect = pipeables[i](effect, ...args);
		return effect;
	};
	return defineFunctionLength(body.length, fn);
};
const defineFunctionLength = (length, fn) => Object.defineProperty(fn, "length", {
	value: length,
	configurable: true
});
const fnStackCleaner = /*#__PURE__*/ makeStackCleaner(2);
/** @internal */
const fn$1 = function() {
	const nameFirst = typeof arguments[0] === "string";
	const curried = nameFirst || arguments.length === 1 && typeof arguments[0] === "object";
	const name = nameFirst ? arguments[0] : "Effect.fn";
	const options = nameFirst ? arguments[1] : curried ? arguments[0] : void 0;
	const prevLimit = getStackTraceLimit();
	let defError;
	if (prevLimit !== 0) {
		setStackTraceLimit(2);
		try {
			defError = new globalThis.Error();
		} finally {
			setStackTraceLimit(prevLimit);
		}
	}
	if (curried) return (body, ...pipeables) => makeFn(name, body, defError, pipeables, nameFirst, options);
	return makeFn(name, arguments[0], defError, Array.prototype.slice.call(arguments, 1), nameFirst, options);
};
const makeFn = (name, bodyOrOptions, defError, pipeables, addSpan, options) => {
	const body = fnBody(bodyOrOptions, pipeables);
	const definitionName = `${name} (definition)`;
	const definitionStack = defError ? fnStackCleaner(() => defError.stack) : constUndefined;
	const definitionFrame = (prev) => ({
		name: definitionName,
		stack: definitionStack,
		parent: prev
	});
	const makeCallFrame = (callError) => (prev) => ({
		name,
		stack: callError ? fnStackCleaner(() => callError.stack) : constUndefined,
		parent: definitionFrame(prev)
	});
	const captureCallSite = options?.captureStackTrace !== false;
	return defineFunctionLength(body.length, function(...args) {
		let result = suspend$1(() => {
			const iter = body.apply(this, args);
			return isEffect$1(iter) ? iter : fromIteratorUnsafe(iter);
		});
		for (let i = 0; i < pipeables.length; i++) result = pipeables[i](result, ...args);
		if (!isEffect$1(result)) return result;
		let frame = definitionFrame;
		if (captureCallSite) {
			const prevLimit = getStackTraceLimit();
			let callError;
			if (prevLimit !== 0) {
				setStackTraceLimit(2);
				try {
					callError = new globalThis.Error();
				} finally {
					setStackTraceLimit(prevLimit);
				}
			}
			frame = makeCallFrame(callError);
		}
		return addSpan ? withSpanAndFrame(result, name, options, frame) : updateService$1(result, CurrentStackFrame$1, frame);
	});
};
/** @internal */
const fnUntracedEager$1 = (bodyOrOptions, ...pipeables) => {
	const body = fnBody(bodyOrOptions, pipeables);
	return defineFunctionLength(body.length, pipeables.length === 0 ? function() {
		return fromIteratorEagerUnsafe(() => body.apply(this, arguments));
	} : function(...args) {
		let effect = fromIteratorEagerUnsafe(() => body.apply(this, args));
		for (const pipeable of pipeables) effect = pipeable(effect, ...args);
		return effect;
	});
};
const fromIteratorEagerUnsafe = (evaluate) => {
	try {
		const iterator = evaluate();
		let value = void 0;
		while (true) {
			const state = iterator.next(value);
			if (state.done) return succeed$4(state.value);
			const primitive = state.value;
			if (primitive && primitive._tag === "Success") {
				value = primitive.value;
				continue;
			} else if (primitive && primitive._tag === "Failure") return state.value;
			else {
				let isFirstExecution = true;
				return suspend$1(() => {
					if (isFirstExecution) {
						isFirstExecution = false;
						return flatMap$2(state.value, (value) => fromIteratorUnsafe(iterator, value));
					} else return suspend$1(() => fromIteratorUnsafe(evaluate()));
				});
			}
		}
	} catch (error) {
		return die$3(error);
	}
};
const fromIteratorUnsafe = /*#__PURE__*/ function() {
	const Proto = /*#__PURE__*/ makePrimitiveProto({
		op: "Iterator",
		[contA](value, fiber) {
			const iter = this.iterator;
			while (true) {
				const state = iter.next(value);
				if (state.done) return fiber.succeedWith(state.value);
				if (!effectIsExit(state.value)) {
					fiber._stack.push(this);
					return state.value;
				} else if (state.value._tag === "Failure") return state.value;
				value = state.value.value;
			}
		},
		[evaluate](fiber) {
			return this[contA](this.initial, fiber);
		}
	});
	const IteratorImpl = function(iterator, initial) {
		this.iterator = iterator;
		this.initial = initial;
	};
	IteratorImpl.prototype = Proto;
	return function(iterator, initial) {
		return new IteratorImpl(iterator, initial);
	};
}();
/** @internal */
const as$1 = /*#__PURE__*/ dual(2, (self, value) => new ContImpl(self, returnPayload, succeed$4(value)));
const evaluateCont = function(fiber) {
	fiber._stack.push(this);
	return this[args];
};
const OnSuccessProto = /*#__PURE__*/ makePrimitiveProto({
	op: "OnSuccess",
	[evaluate]: evaluateCont
});
const ContImpl = function(self, cont, payload) {
	this[args] = self;
	this[contA] = cont;
	this.payload = payload;
};
ContImpl.prototype = OnSuccessProto;
const returnPayload = function() {
	return this.payload;
};
const succeedPayload = function(_value, fiber) {
	return fiber.succeedWith(this.payload);
};
const continuationMarksStack = /*#__PURE__*/ (() => {
	const limit = /*#__PURE__*/ getStackTraceLimit();
	if (limit === 0) return false;
	const probe = { [contA]() {
		return (/* @__PURE__ */ new Error()).stack;
	} };
	setStackTraceLimit(1);
	try {
		return probe[contA]()?.includes(contA) === true;
	} finally {
		setStackTraceLimit(limit);
	}
})();
const mapCont = { [contA](value, fiber) {
	const f = this.payload;
	return fiber.succeedWith(continuationMarksStack ? f(value) : internalCall(() => f(value)));
} }[contA];
const andThenCont = function(value) {
	return (0, this.payload)(value);
};
const tapCont = function(value) {
	const f = this.payload;
	return new ContImpl(f(value), succeedPayload, value);
};
const tapEffectCont = function(value) {
	return new ContImpl(this.payload, succeedPayload, value);
};
/** @internal */
const asSome$1 = (self) => map$2(self, some);
/** @internal */
const flip$1 = (self) => matchEffect$2(self, {
	onFailure: succeed$4,
	onSuccess: fail$4
});
/** @internal */
const andThen$1 = /*#__PURE__*/ dual(2, (self, f) => new ContImpl(self, isEffect$1(f) ? returnPayload : andThenCont, f));
/** @internal */
const tap$1 = /*#__PURE__*/ dual(2, (self, f) => new ContImpl(self, isEffect$1(f) ? tapEffectCont : tapCont, f));
/** @internal */
const asVoid$1 = (self) => new ContImpl(self, returnPayload, exitVoid);
/** @internal */
const sandbox$1 = (self) => new OnFailureImpl(self, fail$4);
/** @internal */
const raceAll$1 = (all, options) => withFiber$1((parent) => {
	const fibers = /* @__PURE__ */ new Set();
	onExitUnsafe(parent, () => fibers.size === 0 ? void 0 : fiberInterruptAll(fibers));
	return callbackNoSignal((resume) => {
		const effects = fromIterable(all);
		const len = effects.length;
		let doneCount = 0;
		let done = false;
		const failures = [];
		const onExit = (exit, fiber, i) => {
			doneCount++;
			if (exit._tag === "Failure") {
				failures.push(...exit.cause.reasons);
				if (doneCount >= len) resume(failCause$3(causeElectDefects(causeFromReasons(failures))));
				return;
			}
			const isWinner = !done;
			done = true;
			resume(exit);
			if (isWinner) {
				interruptRaceLosers(fibers, parent);
				options?.onWinner?.({
					fiber,
					index: i,
					parentFiber: parent
				});
			}
		};
		for (let i = 0; i < len; i++) {
			const fiber = new FiberImpl(parent.context);
			fibers.add(fiber);
			fiber.addObserver((exit) => {
				fibers.delete(fiber);
				onExit(exit, fiber, i);
			});
			if (done) fiber.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
			else fiber.evaluate(effects[i]);
			if (done) break;
		}
	}, fibers);
});
/** @internal */
const raceAllFirst$1 = (all, options) => withFiber$1((parent) => {
	const fibers = /* @__PURE__ */ new Set();
	onExitUnsafe(parent, () => fibers.size === 0 ? void 0 : fiberInterruptAll(fibers));
	return callbackNoSignal((resume) => {
		let done = false;
		let i = 0;
		for (const effect of all) {
			if (done) break;
			const index = i++;
			const fiber = new FiberImpl(parent.context);
			fibers.add(fiber);
			fiber.addObserver((exit) => {
				fibers.delete(fiber);
				const isWinner = !done;
				done = true;
				resume(exit);
				if (isWinner) {
					interruptRaceLosers(fibers, parent);
					options?.onWinner?.({
						fiber,
						index,
						parentFiber: parent
					});
				}
			});
			if (done) fiber.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
			else fiber.evaluate(effect);
			if (done) break;
		}
	}, fibers);
});
const interruptRaceLosers = (fibers, parent) => {
	const annotations = fiberStackAnnotations(parent);
	for (const fiber of fibers) fiber.interruptUnsafe(parent.id, annotations);
};
/** @internal */
const race$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[1]), (self, that, options) => raceAll$1([self, that], options));
/** @internal */
const raceFirst$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[1]), (self, that, options) => raceAllFirst$1([self, that], options));
/** @internal */
const flatMap$2 = /*#__PURE__*/ dual(2, (self, f) => new ContImpl(self, andThenCont, f));
/** @internal */
const matchCauseEffectEager$1 = /*#__PURE__*/ dual(2, (self, options) => {
	if (effectIsExit(self)) return self._tag === "Success" ? options.onSuccess(self.value) : options.onFailure(self.cause);
	return matchCauseEffect$1(self, options);
});
/** @internal */
const effectIsExit = (effect) => effect[ExitTypeId] !== void 0;
/** @internal */
const flatMapEager$1 = /*#__PURE__*/ dual(2, (self, f) => {
	if (effectIsExit(self)) return self._tag === "Success" ? f(self.value) : self;
	return flatMap$2(self, f);
});
/** @internal */
const flatten$1 = (self) => flatMap$2(self, identity);
/** @internal */
const map$2 = /*#__PURE__*/ dual(2, (self, f) => new ContImpl(self, mapCont, f));
/** @internal */
const mapEager$1 = /*#__PURE__*/ dual(2, (self, f) => effectIsExit(self) ? exitMap(self, f) : map$2(self, f));
/** @internal */
const mapErrorEager$1 = /*#__PURE__*/ dual(2, (self, f) => effectIsExit(self) ? exitMapError(self, f) : mapError$2(self, f));
/** @internal */
const mapBothEager$1 = /*#__PURE__*/ dual(2, (self, options) => effectIsExit(self) ? exitMapBoth(self, options) : mapBoth$1(self, options));
/** @internal */
const catchEager$1 = /*#__PURE__*/ dual(2, (self, f) => {
	if (effectIsExit(self)) {
		if (self._tag === "Success") return self;
		const error = findRecoverableError(self.cause);
		if (isFailure$3(error)) return exitFailCause(error.failure);
		return f(error.success);
	}
	return catch_$1(self, f);
});
/** @internal */
const exitInterrupt = (fiberId) => exitFailCause(causeInterrupt(fiberId));
/** @internal */
const exitIsSuccess = (self) => self._tag === "Success";
/** @internal */
const exitIsFailure = (self) => self._tag === "Failure";
/** @internal */
const exitFilterCause = (self) => self._tag === "Failure" ? succeed$5(self.cause) : fail$5(self);
/** @internal */
const exitHasInterrupts = (self) => self._tag === "Failure" && hasInterrupts$2(self.cause);
/** @internal */
const exitVoid = /*#__PURE__*/ exitSucceed(void 0);
/** @internal */
const exitMap = /*#__PURE__*/ dual(2, (self, f) => self._tag === "Success" ? exitSucceed(f(self.value)) : self);
/** @internal */
const exitMapError = /*#__PURE__*/ dual(2, (self, f) => {
	if (self._tag === "Success") return self;
	return exitFailCause(causeMap(self.cause, f));
});
/** @internal */
const exitMapBoth = /*#__PURE__*/ dual(2, (self, options) => {
	if (self._tag === "Success") return exitSucceed(options.onSuccess(self.value));
	return exitFailCause(causeMap(self.cause, options.onFailure));
});
/** @internal */
const exitZipRight = /*#__PURE__*/ dual(2, (self, that) => exitIsSuccess(self) ? that : self);
/** @internal */
const exitAsVoidAll = (exits) => {
	const failures = [];
	for (const exit of exits) if (exit._tag === "Failure") failures.push(...exit.cause.reasons);
	return failures.length === 0 ? exitVoid : exitFailCause(causeFromReasons(failures));
};
/** @internal */
const service$1 = (service) => service;
/** @internal */
const serviceOption$1 = (service) => withFiber$1((fiber) => succeed$4(getOption(fiber.context, service)));
/** @internal */
const serviceOptional = (service) => withFiber$1((fiber) => fromOption$1(getOption(fiber.context, service)));
/** @internal */
const updateContext$1 = /*#__PURE__*/ dual(2, (self, f) => withFiber$1((fiber) => {
	const prevContext = fiber.context;
	const nextContext = f(prevContext);
	if (prevContext === nextContext) return self;
	fiber.setContext(nextContext);
	onExitUnsafe(fiber, () => {
		fiber.setContext(prevContext);
	});
	return self;
}));
/** @internal */
const updateService$1 = /*#__PURE__*/ dual(3, (self, service, f) => updateContext$1(self, (s) => {
	const prev = getUnsafe(s, service);
	const next = f(prev);
	if (prev === next) return s;
	return add(s, service, next);
}));
/** @internal */
const updateServiceScoped$1 = (service, update, options) => uninterruptible$1(withFiber$1((fiber) => {
	const original = getUnsafe(fiber.context, service);
	const updated = update(original);
	fiber.setContext(add(fiber.context, service, updated));
	return scopeAddFinalizerExit(getUnsafe(fiber.context, scopeTag), (_) => {
		const currentOption = getOption(fiber.context, service);
		if (isNone(currentOption)) return void_$2;
		const current = currentOption.value;
		let next;
		if (options?.reset === void 0) {
			if (current !== updated) return void_$2;
			next = original;
		} else next = options.reset(original, updated, current);
		fiber.setContext(add(fiber.context, service, next));
		return void_$2;
	});
}));
/** @internal */
const context$1 = () => getContext;
const getContext = /*#__PURE__*/ withFiber$1((fiber) => succeed$4(fiber.context));
/** @internal */
const contextWith$1 = (f) => withFiber$1((fiber) => f(fiber.context));
/** @internal */
const setContext$1 = /*#__PURE__*/ dual(2, (self, context) => updateContext$1(self, constant(context)));
/** @internal */
const provideContext$1 = /*#__PURE__*/ dual(2, (self, context) => {
	if (effectIsExit(self)) return self;
	return updateContext$1(self, merge$2(context));
});
/** @internal */
const provideService$1 = function(first, second, third) {
	switch (arguments.length) {
		case 1: return dual(2, (self, implementation) => provideServiceImpl(self, first, implementation));
		case 2: return (self) => provideServiceImpl(self, first, second);
	}
	return provideServiceImpl(first, second, third);
};
const provideServiceImpl = (self, service, implementation) => updateContext$1(self, add(service, implementation));
/** @internal */
const provideServiceEffect$1 = /*#__PURE__*/ dual(3, (self, service, acquire) => flatMap$2(acquire, (implementation) => provideServiceImpl(self, service, implementation)));
/** @internal */
const zip$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[1]), (self, that, options) => zipWith$1(self, that, (a, a2) => [a, a2], options));
/** @internal */
const zipWith$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[1]), (self, that, f, options) => options?.concurrent ? map$2(all$1([self, that], { concurrency: 2 }), ([a, a2]) => f(a, a2)) : flatMap$2(self, (a) => map$2(that, (a2) => f(a, a2))));
/** @internal */
const filterOrFail$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, predicate, orFailWith) => filterOrElse$1(self, predicate, orFailWith ? (a) => fail$4(orFailWith(a)) : () => fail$4(new NoSuchElementError$1())));
/** @internal */
const when$1 = /*#__PURE__*/ dual(2, (self, condition) => flatMap$2(condition, (pass) => pass ? asSome$1(self) : succeedNone$1));
/** @internal */
const replicate$1 = /*#__PURE__*/ dual(2, (self, n) => Array.from({ length: n }, () => self));
/** @internal */
const replicateEffect$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, n, options) => all$1(replicate$1(self, n), options));
/** @internal */
const forever$2 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => whileLoop$1({
	while: constTrue,
	body: constant(options?.disableYield ? self : flatMap$2(self, (_) => yieldNow$1)),
	step: constVoid
}));
/** @internal */
const catchCause$2 = /*#__PURE__*/ dual(2, (self, f) => new OnFailureImpl(self, f));
const OnFailureProto = /*#__PURE__*/ makePrimitiveProto({
	op: "OnFailure",
	[evaluate]: evaluateCont,
	[contE]: andThenCont
});
const OnFailureImpl = function(self, f) {
	this[args] = self;
	this.payload = f;
};
OnFailureImpl.prototype = OnFailureProto;
/** @internal */
const catchCauseIf$1 = /*#__PURE__*/ dual(3, (self, predicate, f) => new OnFailureImpl(self, (cause) => {
	if (!predicate(cause)) return failCause$3(cause);
	return f(cause);
}));
/** @internal */
const catchCauseFilter$1 = /*#__PURE__*/ dual(3, (self, filter, f) => new OnFailureImpl(self, (cause) => {
	const eb = filter(cause);
	return isFailure$3(eb) ? failCause$3(eb.failure) : f(eb.success, cause);
}));
/** @internal */
const catch_$1 = /*#__PURE__*/ dual(2, (self, f) => catchCauseFilter$1(self, findRecoverableError, (e) => f(e)));
/** @internal */
const catchNoSuchElement$1 = (self) => matchEffect$2(self, {
	onFailure: (error) => isNoSuchElementError(error) ? succeedNone$1 : fail$4(error),
	onSuccess: succeedSome$1
});
/** @internal */
const catchDefect$1 = /*#__PURE__*/ dual(2, (self, f) => catchCauseFilter$1(self, findDefect, f));
/** @internal */
const tapCause$1 = /*#__PURE__*/ dual(2, (self, f) => new OnFailureImpl(self, (cause) => andThen$1(f(cause), failCause$3(cause))));
/** @internal */
const tapCauseIf$1 = /*#__PURE__*/ dual(3, (self, predicate, f) => catchCauseIf$1(self, predicate, (cause) => andThen$1(f(cause), failCause$3(cause))));
/** @internal */
const tapCauseFilter$1 = /*#__PURE__*/ dual(3, (self, filter, f) => new OnFailureImpl(self, (cause) => {
	const result = filter(cause);
	if (isFailure$3(result)) return failCause$3(cause);
	return andThen$1(f(result.success, cause), failCause$3(cause));
}));
/** @internal */
const tapError$1 = /*#__PURE__*/ dual(2, (self, f) => tapCauseFilter$1(self, findError, (e) => f(e)));
/** @internal */
const tapErrorTag$1 = /*#__PURE__*/ dual(3, (self, k, f) => {
	const predicate = Array.isArray(k) ? (e) => hasProperty$1(e, "_tag") && k.includes(e._tag) : isTagged(k);
	return tapError$1(self, (error) => predicate(error) ? f(error) : void_$2);
});
/** @internal */
const tapDefect$1 = /*#__PURE__*/ dual(2, (self, f) => tapCauseFilter$1(self, findDefect, (_) => f(_)));
/** @internal */
const catchIf$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, predicate, f, orElse) => new OnFailureImpl(self, (cause) => {
	const error = findRecoverableError(cause);
	if (isFailure$3(error)) return failCause$3(error.failure);
	if (!predicate(error.success)) return orElse ? orElse(error.success) : failCause$3(cause);
	return f(error.success);
}));
/** @internal */
const catchFilter$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, filter, f, orElse) => new OnFailureImpl(self, (cause) => {
	const error = findRecoverableError(cause);
	if (isFailure$3(error)) return failCause$3(error.failure);
	const result = filter(error.success);
	if (isFailure$3(result)) return orElse ? orElse(result.failure) : failCause$3(cause);
	return f(result.success);
}));
/** @internal */
const catchTag$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, k, f, orElse) => {
	const pred = Array.isArray(k) ? (e) => hasProperty$1(e, "_tag") && k.includes(e._tag) : isTagged(k);
	return catchIf$1(self, pred, f, orElse);
});
/** @internal */
const catchTags$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, cases, orElse) => {
	let keys;
	return catchFilter$1(self, (e) => {
		keys ??= Object.keys(cases);
		return hasProperty$1(e, "_tag") && isString(e["_tag"]) && keys.includes(e["_tag"]) ? succeed$5(e) : fail$5(e);
	}, (e) => cases[e["_tag"]](e), orElse);
});
/** @internal */
const catchReason$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, errorTag, reasonTag, f, orElse) => catchIf$1(self, (e) => isTagged(e, errorTag) && hasProperty$1(e, "reason") && (orElse !== void 0 || isTagged(e.reason, reasonTag)), (e) => {
	const reason = e.reason;
	if (isTagged(reason, reasonTag)) return f(reason, e);
	return orElse ? orElse(reason, e) : fail$4(e);
}));
/** @internal */
const catchReasons$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, errorTag, cases, orElse) => {
	let keys;
	return catchIf$1(self, (e) => isTagged(e, errorTag) && hasProperty$1(e, "reason") && hasProperty$1(e.reason, "_tag") && isString(e.reason._tag) && (orElse !== void 0 || (keys ??= Object.keys(cases)).includes(e.reason._tag)), (e) => {
		const reason = e.reason;
		keys ??= Object.keys(cases);
		if (keys.includes(reason._tag)) return cases[reason._tag](reason, e);
		return orElse ? orElse(reason, e) : fail$4(e);
	});
});
/** @internal */
const unwrapReason$1 = /*#__PURE__*/ dual(2, (self, errorTag) => catchFilter$1(self, (e) => {
	if (isTagged(e, errorTag) && hasProperty$1(e, "reason")) return succeed$5(e.reason);
	return fail$5(e);
}, fail$4));
/** @internal */
const mapError$2 = /*#__PURE__*/ dual(2, (self, f) => new OnFailureImpl(self, (cause) => failCause$3(causeMap(cause, f))));
/** @internal */
const mapBoth$1 = /*#__PURE__*/ dual(2, (self, options) => matchCauseEffect$1(self, {
	onFailure: (cause) => failCause$3(causeMap(cause, options.onFailure)),
	onSuccess: (a) => sync$2(() => options.onSuccess(a))
}));
/** @internal */
const orDie$1 = (self) => catch_$1(self, die$3);
/** @internal */
const orElseSucceed$1 = /*#__PURE__*/ dual(2, (self, f) => catch_$1(self, (error) => sync$2(() => f(error))));
/** @internal */
const firstSuccessOf$1 = (effects) => suspend$1(() => {
	const iterator = effects[Symbol.iterator]();
	let state = iterator.next();
	if (state.done) return die$3(/* @__PURE__ */ new Error("Received an empty collection of effects"));
	function loop(current) {
		const next = iterator.next();
		if (next.done) return current.value;
		return catch_$1(current.value, (_) => loop(next));
	}
	return loop(state);
});
/** @internal */
const eventually$1 = (self) => catch_$1(self, (_) => flatMap$2(yieldNow$1, () => eventually$1(self)));
/** @internal */
const ignoreCauseLogger = (log) => log === "Unhandled" ? (...message) => withFiber$1((fiber) => {
	const level = fiber.getRef(UnhandledLogLevel);
	return level === void 0 ? void_$2 : logWithLevel$1(level)(...message);
}) : logWithLevel$1(log === true ? void 0 : log);
/** @internal */
const ignore$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => {
	if (!options?.log) return matchEffect$2(self, {
		onFailure: (_) => void_$2,
		onSuccess: (_) => void_$2
	});
	const logEffect = ignoreCauseLogger(options.log);
	return matchCauseEffect$1(self, {
		onFailure(cause) {
			const error = findRecoverableError(cause);
			return isFailure$3(error) ? failCause$3(error.failure) : options.message === void 0 ? logEffect(cause) : logEffect(options.message, cause);
		},
		onSuccess: (_) => void_$2
	});
});
/** @internal */
const ignoreCause$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => {
	if (!options?.log) return matchCauseEffect$1(self, {
		onFailure: (_) => void_$2,
		onSuccess: (_) => void_$2
	});
	const logEffect = ignoreCauseLogger(options.log);
	return matchCauseEffect$1(self, {
		onFailure: (cause) => options.message === void 0 ? logEffect(cause) : logEffect(options.message, cause),
		onSuccess: (_) => void_$2
	});
});
/** @internal */
const option$1 = (self) => match$1(self, {
	onFailure: none,
	onSuccess: some
});
/** @internal */
const result$1 = (self) => matchEager$1(self, {
	onFailure: fail$5,
	onSuccess: succeed$5
});
/** @internal */
const matchCauseEffect$1 = /*#__PURE__*/ dual(2, (self, options) => new OnSuccessAndFailureImpl(self, options.onSuccess, options.onFailure));
const OnSuccessAndFailureProto = /*#__PURE__*/ makePrimitiveProto({
	op: "OnSuccessAndFailure",
	[evaluate]: evaluateCont,
	[contA]: andThenCont,
	[contE](cause) {
		return (0, this.onFailure)(cause);
	}
});
const OnSuccessAndFailureImpl = function(self, onSuccess, onFailure) {
	this[args] = self;
	this.payload = onSuccess;
	this.onFailure = onFailure;
};
OnSuccessAndFailureImpl.prototype = OnSuccessAndFailureProto;
const matchSuccess = { [contA](value, fiber) {
	const handlers = this.payload;
	return fiber.succeedWith(continuationMarksStack ? handlers.onSuccess(value) : internalCall(() => handlers.onSuccess(value)));
} }[contA];
const makeMatch = (op, cont) => {
	const Proto = makePrimitiveProto({
		op,
		[evaluate]: evaluateCont,
		[contA]: matchSuccess,
		[contE]: cont[contE]
	});
	const MatchImpl = function(self, handlers) {
		this[args] = self;
		this.payload = handlers;
	};
	MatchImpl.prototype = Proto;
	return MatchImpl;
};
const MatchImpl = /*#__PURE__*/ makeMatch("Match", { [contE](cause, fiber) {
	const error = findRecoverableError(cause);
	if (isFailure$3(error)) return failCause$3(error.failure);
	const handlers = this.payload;
	return fiber.succeedWith(continuationMarksStack ? handlers.onFailure(error.success) : internalCall(() => handlers.onFailure(error.success)));
} });
const MatchCauseImpl = /*#__PURE__*/ makeMatch("MatchCause", { [contE](cause, fiber) {
	const handlers = this.payload;
	return fiber.succeedWith(continuationMarksStack ? handlers.onFailure(cause) : internalCall(() => handlers.onFailure(cause)));
} });
/** @internal */
const matchCause$1 = /*#__PURE__*/ dual(2, (self, options) => new MatchCauseImpl(self, options));
/** @internal */
const matchEffect$2 = /*#__PURE__*/ dual(2, (self, options) => matchCauseEffect$1(self, {
	onFailure: (cause) => {
		const error = findRecoverableError(cause);
		return isFailure$3(error) ? failCause$3(error.failure) : options.onFailure(error.success);
	},
	onSuccess: options.onSuccess
}));
/** @internal */
const match$1 = /*#__PURE__*/ dual(2, (self, options) => new MatchImpl(self, options));
/** @internal */
const matchEager$1 = /*#__PURE__*/ dual(2, (self, options) => {
	if (effectIsExit(self)) {
		if (self._tag === "Success") return exitSucceed(options.onSuccess(self.value));
		const error = findRecoverableError(self.cause);
		if (isFailure$3(error)) return exitFailCause(error.failure);
		return exitSucceed(options.onFailure(error.success));
	}
	return match$1(self, options);
});
/** @internal */
const matchCauseEager$1 = /*#__PURE__*/ dual(2, (self, options) => {
	if (effectIsExit(self)) {
		if (self._tag === "Success") return exitSucceed(options.onSuccess(self.value));
		return exitSucceed(options.onFailure(self.cause));
	}
	return matchCause$1(self, options);
});
/** @internal */
const exit$1 = (self) => effectIsExit(self) ? exitSucceed(self) : exitPrimitive(self);
const exitPrimitive = /*#__PURE__*/ makePrimitive({
	op: "Exit",
	[evaluate](fiber) {
		fiber._stack.push(this);
		return this[args];
	},
	[contA](value, fiber, exit) {
		return fiber.succeedWith(exit ?? exitSucceed(value));
	},
	[contE](cause, fiber, exit) {
		return fiber.succeedWith(exit ?? exitFailCause(cause));
	}
});
/** @internal */
const isFailure$2 = /*#__PURE__*/ matchEager$1({
	onFailure: () => true,
	onSuccess: () => false
});
/** @internal */
const isSuccess$2 = /*#__PURE__*/ matchEager$1({
	onFailure: () => false,
	onSuccess: () => true
});
/** @internal */
const delay$1 = /*#__PURE__*/ dual(2, (self, duration) => andThen$1(sleep$1(duration), self));
/** @internal */
const timeoutOrElse$1 = /*#__PURE__*/ dual(2, (self, options) => flatMap$2(timeoutOption$1(self, options.duration), (option) => isNone(option) ? options.orElse() : succeed$4(option.value)));
/** @internal */
const timeoutErrorFromDuration = (duration) => new TimeoutError(`Operation timed out after '${format(duration)}'`);
/** @internal */
const timeout$1 = /*#__PURE__*/ dual(2, (self, duration) => {
	const decoded = fromInputUnsafe(duration);
	return timeoutOrElse$1(self, {
		duration: decoded,
		orElse: () => fail$4(timeoutErrorFromDuration(decoded))
	});
});
/** @internal */
const timeoutOption$1 = /*#__PURE__*/ dual(2, (self, duration) => raceFirst$1(asSome$1(self), as$1(sleep$1(duration), none())));
/** @internal */
const timed$1 = (self) => clockWith$1((clock) => {
	const start = clock.monotonicTimeNanosUnsafe();
	return map$2(self, (a) => [nanos(clock.monotonicTimeNanosUnsafe() - start), a]);
});
/** @internal */
const ScopeTypeId = "~effect/Scope";
/** @internal */
const ScopeCloseableTypeId = "~effect/Scope/Closeable";
/** @internal */
const scopeTag = /*#__PURE__*/ Service("effect/Scope");
/** @internal */
const scopeClose = (self, exit_) => withFiber$1((fiber) => {
	fiberEnterUninterruptibleUnsafe(fiber);
	return scopeCloseUnsafe(self, exit_) ?? void_$2;
});
/** @internal */
const scopeCloseUnsafe = (self, exit_) => {
	const state = self.state;
	if (state._tag === "Closed") return;
	self.state = {
		_tag: "Closed",
		exit: exit_
	};
	if (self.parent !== void 0) scopeRemoveFinalizerUnsafe(self.parent, self);
	if (state._tag === "Empty") return;
	if (state.finalizer !== void 0) return runFinalizer(state.finalizer, exit_);
	const finalizers = state.finalizers;
	if (finalizers.size === 1) return runFinalizer(finalizers.values().next().value, exit_);
	return scopeCloseFinalizers(self, finalizers, exit_);
};
const runFinalizer = (finalizer, exit_) => {
	try {
		return finalizer(exit_);
	} catch (defect) {
		return exitDie(defect);
	}
};
const combineFinalizerCause = (exit_, finalizer) => exitIsSuccess(exit_) ? finalizer : new OnFailureImpl(finalizer, (cause) => failCause$3(causeElectDefects(causeCombine(exit_.cause, cause))));
const scopeCloseFinalizers = /*#__PURE__*/ fnUntraced$1(function* (self, finalizers, exit_) {
	const exits = [];
	const fibers = [];
	const arr = Array.from(finalizers);
	const parent = getCurrentFiber();
	for (let i = arr.length - 1; i >= 0; i--) {
		const [key, finalizer] = arr[i];
		if (self.strategy === "sequential") exits.push(yield* exit$1(runFinalizer(finalizer, exit_)));
		else if (key !== parent) {
			const eff = runFinalizer(finalizer, exit_);
			if (eff != null && effectIsExit(eff)) exits.push(eff);
			else {
				const fiber = forkUnsafe$1(parent, eff, true, true, "inherit");
				fibers.push(fiber);
				exits.push(fiber);
			}
		}
	}
	if (fibers.length > 0) {
		yield* fiberAwaitAll(fibers);
		for (let i = 0; i < exits.length; i++) {
			const slot = exits[i];
			if (slot instanceof FiberImpl) exits[i] = slot._exit;
		}
	}
	return yield* exitAsVoidAll(exits);
});
/** @internal */
const scopeFork = (scope, finalizerStrategy) => sync$2(() => scopeForkUnsafe(scope, finalizerStrategy));
/** @internal */
const scopeForkUnsafe = (scope, finalizerStrategy) => {
	const child = makeScope(finalizerStrategy, scope);
	if (scope.state._tag === "Closed") {
		child.state = scope.state;
		return child;
	}
	scopeAddFinalizerUnsafe(scope, child, (exit) => child.state._tag === "Open" ? scopeClose(child, exit) : scopeCloseUnsafe(child, exit) ?? void_$2);
	return child;
};
/** @internal */
const scopeAddFinalizerExit = (scope, finalizer) => {
	return suspend$1(() => {
		if (scope.state._tag === "Closed") return finalizer(scope.state.exit);
		scopeAddFinalizerUnsafe(scope, {}, finalizer);
		return void_$2;
	});
};
/** @internal */
const scopeAddFinalizer = (scope, finalizer) => scopeAddFinalizerExit(scope, constant(finalizer));
/** @internal */
const scopeAddFinalizerUnsafe = (scope, key, finalizer) => {
	if (scope.state._tag === "Empty") scope.state = {
		_tag: "Open",
		finalizerKey: key,
		finalizer,
		finalizers: void 0
	};
	else if (scope.state._tag === "Open") {
		const state = scope.state;
		if (state.finalizer !== void 0) {
			state.finalizers = /* @__PURE__ */ new Map([[state.finalizerKey, state.finalizer]]);
			state.finalizerKey = void 0;
			state.finalizer = void 0;
			state.finalizers.set(key, finalizer);
		} else state.finalizers.set(key, finalizer);
	}
};
/** @internal */
const scopeRemoveFinalizerUnsafe = (scope, key) => {
	if (scope.state._tag !== "Open") return;
	const state = scope.state;
	if (state.finalizerKey === key) scope.state = constScopeEmpty;
	else if (state.finalizers !== void 0) {
		state.finalizers.delete(key);
		if (state.finalizers.size === 0) scope.state = constScopeEmpty;
	}
};
/** @internal */
const scopeMakeUnsafe = (finalizerStrategy) => makeScope(finalizerStrategy, void 0);
const makeScope = (finalizerStrategy = "sequential", parent) => ({
	[ScopeCloseableTypeId]: ScopeCloseableTypeId,
	[ScopeTypeId]: ScopeTypeId,
	strategy: finalizerStrategy,
	parent,
	state: constScopeEmpty
});
const constScopeEmpty = { _tag: "Empty" };
/** @internal */
const scopeMake = (finalizerStrategy) => sync$2(() => scopeMakeUnsafe(finalizerStrategy));
/** @internal */
const scope$1 = scopeTag;
/** @internal */
const provideScope = /*#__PURE__*/ provideService$1(scopeTag);
/** @internal */
const scoped$1 = (self) => withFiber$1((fiber) => {
	const prev = fiber.context;
	const scope = scopeMakeUnsafe();
	fiber.setContext(add(fiber.context, scopeTag, scope));
	onExitUnsafe(fiber, (exit) => {
		fiber.setContext(prev);
		return scopeCloseUnsafe(scope, exit);
	});
	return self;
});
/** @internal */
const scopedWith$1 = (f) => suspend$1(() => {
	const scope = scopeMakeUnsafe();
	return onExit$1(f(scope), (exit) => suspend$1(() => scopeCloseUnsafe(scope, exit) ?? void_$2));
});
/** @internal */
const acquireRelease$1 = (acquire, release, options) => contextWith$1((context) => uninterruptibleMask$1((restore) => flatMap$2(scope$1, (scope) => tap$1(options?.interruptible ? restore(acquire) : acquire, (a) => scopeAddFinalizerExit(scope, (exit) => provideContext$1(release(a, exit), context))))));
/** @internal */
const addFinalizer$2 = (finalizer) => flatMap$2(scope$1, (scope) => contextWith$1((context) => scopeAddFinalizerExit(scope, (exit) => provideContext$1(finalizer(exit), context))));
const OnExitImpl = /*#__PURE__*/ function() {
	const Proto = /*#__PURE__*/ makePrimitiveProto({
		op: "OnExit",
		[evaluate](fiber) {
			fiber._stack.push(this);
			return this.effect;
		},
		[contAll](fiber) {
			if (fiber.interruptible && this.interruptible !== true) {
				fiber._stack.push(setInterruptibleTrue);
				fiber.interruptible = false;
			}
		},
		[contA](value, _, exit) {
			exit ??= exitSucceed(value);
			let eff;
			try {
				eff = this.onExit(exit);
			} catch (defect) {
				eff = exitDie(defect);
			}
			return eff ? new ContImpl(eff, returnPayload, exit) : exit;
		},
		[contE](cause, _, exit) {
			exit ??= exitFailCause(cause);
			let eff;
			try {
				eff = this.onExit(exit);
			} catch (defect) {
				eff = exitDie(defect);
			}
			return eff ? new ContImpl(combineFinalizerCause(exit, eff), returnPayload, exit) : exit;
		}
	});
	const OnExitImpl = function(effect, onExit, interruptible) {
		this.effect = effect;
		this.onExit = onExit;
		this.interruptible = interruptible;
	};
	OnExitImpl.prototype = Proto;
	return OnExitImpl;
}();
/** @internal */
const onExitPrimitive$1 = (effect, onExit, interruptible) => new OnExitImpl(effect, onExit, interruptible);
/**
* Pushes an exit finalizer for the current `withFiber` evaluation. Only call inside `withFiber`.
* @internal
*/
const onExitUnsafe = (fiber, f) => {
	fiber._stack.push(new OnExitImpl(void 0, f, void 0));
};
/** @internal */
const onExit$1 = /*#__PURE__*/ dual(2, onExitPrimitive$1);
/** @internal */
const ensuring$1 = /*#__PURE__*/ dual(2, (self, finalizer) => onExit$1(self, (_) => finalizer));
/** @internal */
const onExitIf$1 = /*#__PURE__*/ dual(3, (self, predicate, f) => onExit$1(self, (exit) => {
	if (!predicate(exit)) return void_$2;
	return f(exit);
}));
/** @internal */
const onExitFilter$1 = /*#__PURE__*/ dual(3, (self, filter, f) => onExit$1(self, (exit) => {
	const b = filter(exit);
	return isFailure$3(b) ? void_$2 : f(b.success, exit);
}));
/** @internal */
const onError$1 = /*#__PURE__*/ dual(2, (self, f) => onExitFilter$1(self, exitFilterCause, f));
/** @internal */
const onErrorIf$1 = /*#__PURE__*/ dual(3, (self, predicate, f) => onExitIf$1(self, (exit) => {
	if (exit._tag !== "Failure") return false;
	return predicate(exit.cause);
}, (exit) => f(exit.cause)));
/** @internal */
const onErrorFilter$1 = /*#__PURE__*/ dual(3, (self, filter, f) => onExit$1(self, (exit) => {
	if (exit._tag !== "Failure") return void_$2;
	const result = filter(exit.cause);
	return isFailure$3(result) ? void_$2 : f(result.success, exit.cause);
}));
/** @internal */
const onInterrupt$1 = /*#__PURE__*/ dual(2, (self, finalizer) => onErrorFilter$1(causeFilterInterruptors, finalizer)(self));
/** @internal */
const acquireUseRelease$1 = (acquire, use, release) => uninterruptibleMask$1((restore) => flatMap$2(acquire, (a) => onExitPrimitive$1(suspend$1(() => restore(use(a))), (exit) => release(a, exit), true)));
/** @internal */
const acquireDisposable$1 = (acquire) => acquireRelease$1(acquire, (resource) => hasProperty$1(resource, Symbol.asyncDispose) ? promise$1(() => resource[Symbol.asyncDispose]()) : sync$2(() => resource[Symbol.dispose]()));
/** @internal */
const cachedInvalidateWithTTL$1 = /*#__PURE__*/ dual(2, (self, ttl) => sync$2(() => makeCachedUnsafe(self, typeof ttl === "function" ? (exit) => toMillis(fromInputUnsafe(ttl(exit))) : constant(toMillis(fromInputUnsafe(ttl))))));
const infiniteTTL = /*#__PURE__*/ constant(1e400);
const makeCachedUnsafe = (self, ttlMillis) => {
	let expiresAt = 0;
	let exit;
	let current;
	const join = (fiber, run) => {
		run.awaiters++;
		onExitUnsafe(fiber, () => {
			if (--run.awaiters > 0 || run.done) return;
			if (current === run) current = void 0;
			return fiberInterrupt(run.fiber);
		});
		return fiberJoin(run.fiber);
	};
	return [withFiber$1((fiber) => {
		if (current !== void 0) return fiber === current.fiber ? fiberJoin(current.fiber) : join(fiber, current);
		if (exit !== void 0 && (expiresAt === 1e400 || fiber.getRef(ClockRef).currentTimeMillisUnsafe() < expiresAt)) return exit;
		exit = void 0;
		const clock = fiber.getRef(ClockRef);
		const run = {
			fiber: new FiberImpl(fiber.context, true, fiber),
			awaiters: 0,
			done: false
		};
		current = run;
		const joined = join(fiber, run);
		run.fiber.evaluate(onExitPrimitive$1(self, (exit_) => {
			run.done = true;
			if (current !== run) return;
			current = void 0;
			if (exitHasInterrupts(exit_)) return;
			const duration = ttlMillis(exit_);
			expiresAt = duration === 1e400 ? 1e400 : clock.currentTimeMillisUnsafe() + duration;
			exit = exit_;
		}));
		return run.fiber._exit ?? joined;
	}), sync$2(() => {
		current = void 0;
		exit = void 0;
	})];
};
/** @internal */
const cachedWithTTL$1 = /*#__PURE__*/ dual(2, (self, timeToLive) => map$2(cachedInvalidateWithTTL$1(self, timeToLive), (tuple) => tuple[0]));
/** @internal */
const cached$1 = (self) => sync$2(() => makeCachedUnsafe(self, infiniteTTL)[0]);
/** @internal */
const interrupt$3 = /*#__PURE__*/ withFiber$1((fiber) => failCause$3(causeInterrupt(fiber.id)));
/** @internal */
const uninterruptible$1 = (self) => withFiber$1((fiber) => {
	if (!fiber.interruptible) return self;
	fiber.interruptible = false;
	fiber._stack.push(setInterruptibleTrue);
	return self;
});
const setInterruptible = /*#__PURE__*/ makePrimitive({
	op: "SetInterruptible",
	[contAll](fiber) {
		fiber.interruptible = this[args];
		if (fiber._interruptedCause && fiber.interruptible) return () => failCause$3(fiber._interruptedCause);
	}
});
const setInterruptibleTrue = /*#__PURE__*/ setInterruptible(true);
const setInterruptibleFalse = /*#__PURE__*/ setInterruptible(false);
const setFiberInterruptible = (fiber) => {
	fiber.interruptible = true;
	fiber._stack.push(setInterruptibleFalse);
	if (fiber._interruptedCause) return failCause$3(fiber._interruptedCause);
};
/**
* Makes the current fiber uninterruptible for the returned effect without an
* extra primitive. Call only within `withFiber`.
*
* @internal
*/
const fiberEnterUninterruptibleUnsafe = (fiber) => {
	const impl = fiber;
	if (!impl.interruptible) return;
	impl.interruptible = false;
	impl._stack.push(setInterruptibleTrue);
};
/** @internal */
const interruptible$1 = (self) => withFiber$1((fiber) => {
	if (fiber.interruptible) return self;
	return setFiberInterruptible(fiber) ?? self;
});
/** @internal */
const uninterruptibleMask$1 = (f) => withFiber$1((fiber) => {
	if (!fiber.interruptible) return f(identity);
	fiber.interruptible = false;
	fiber._stack.push(setInterruptibleTrue);
	return f(interruptible$1);
});
/** @internal */
const interruptibleMask$1 = (f) => withFiber$1((fiber) => {
	if (fiber.interruptible) return f(identity);
	const interrupted = setFiberInterruptible(fiber);
	const effect = f(uninterruptible$1);
	return interrupted ?? effect;
});
/** @internal */
const abortSignal$1 = /*#__PURE__*/ map$2(/*#__PURE__*/ acquireRelease$1(/*#__PURE__*/ sync$2(() => new AbortController()), (controller) => sync$2(() => controller.abort())), (_) => _.signal);
/** @internal */
const all$1 = (arg, options) => {
	if (isIterable(arg)) return forEach$1(arg, options?.mode === "result" ? result$1 : identity, options);
	const fields = arg;
	if (options?.discard) {
		const effects = ownEnumerableKeys(fields).map((key) => fields[key]);
		return forEach$1(effects, options.mode === "result" ? result$1 : identity, options);
	}
	const f = (effect) => options?.mode === "result" ? result$1(effect) : effect;
	return suspend$1(() => {
		const keys = ownEnumerableKeys(fields);
		return map$2(forEach$1(keys.map((key) => fields[key]), f, { concurrency: options?.concurrency }), (values) => {
			const out = {};
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				if (key in out) Object.defineProperty(out, key, {
					value: values[i],
					writable: true,
					enumerable: true,
					configurable: true
				});
				else out[key] = values[i];
			}
			return out;
		});
	});
};
/** @internal */
const partition$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, f, options) => map$2(forEach$1(elements, (a, i) => result$1(f(a, i)), options), (results) => partition$2(results, identity)));
/** @internal */
const reduce$1 = /*#__PURE__*/ dual(3, (elements, zero, f) => {
	const arr = fromIterable(elements);
	if (arr.length === 0) return sync$2(zero);
	return suspend$1(() => {
		let index = 0;
		let state = zero();
		return map$2(whileLoop$1({
			while: () => index < arr.length,
			body: () => f(state, arr[index], index),
			step(next) {
				state = next;
				index++;
			}
		}), () => state);
	});
});
/** @internal */
const validate$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, f, options) => flatMap$2(partition$1(elements, f, { concurrency: options?.concurrency }), ([passes, fails]) => {
	if (isArrayNonEmpty(fails)) return fail$4(fails);
	return options?.discard ? void_$2 : succeed$4(passes);
}));
/** @internal */
const findFirst$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, predicate) => suspend$1(() => {
	const iterator = elements[Symbol.iterator]();
	const next = iterator.next();
	if (!next.done) return findFirstLoop(iterator, 0, predicate, next.value);
	return succeed$4(none());
}));
const findFirstLoop = (iterator, index, predicate, value) => flatMap$2(predicate(value, index), (keep) => {
	if (keep) return succeed$4(some(value));
	const next = iterator.next();
	if (!next.done) return findFirstLoop(iterator, index + 1, predicate, next.value);
	return succeed$4(none());
});
/** @internal */
const findFirstFilter$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, filter) => suspend$1(() => {
	const iterator = elements[Symbol.iterator]();
	const next = iterator.next();
	if (!next.done) return findFirstFilterLoop(iterator, 0, filter, next.value);
	return succeed$4(none());
}));
const findFirstFilterLoop = (iterator, index, filter, value) => flatMap$2(filter(value, index), (result) => {
	if (isSuccess$3(result)) return succeed$4(some(result.success));
	const next = iterator.next();
	if (!next.done) return findFirstFilterLoop(iterator, index + 1, filter, next.value);
	return succeed$4(none());
});
/** @internal */
const whileLoop$1 = /*#__PURE__*/ makePrimitive({
	op: "While",
	[contA](value, fiber) {
		this[args].step(value);
		if (this["~effect/Effect/args"].while()) {
			fiber._stack.push(this);
			return this[args].body();
		}
		return exitVoid;
	},
	[evaluate](fiber) {
		if (this["~effect/Effect/args"].while()) {
			fiber._stack.push(this);
			return this[args].body();
		}
		return exitVoid;
	}
});
/** @internal */
const forEach$1 = /*#__PURE__*/ dual((args) => typeof args[1] === "function", (iterable, f, options) => suspend$1(() => {
	const concurrency = resolveConcurrency(options?.concurrency);
	if (concurrency === 1) return forEachSequential(iterable, f, options);
	const items = fromIterable(iterable);
	let length = items.length;
	if (length === 0) return options?.discard ? void_$2 : succeed$4([]);
	const out = options?.discard ? void 0 : new Array(length);
	const eff = forEachConcurrent({
		f,
		out
	}, items, { concurrency });
	return eff ? as$1(eff, out) : succeed$4(out);
}));
/** @internal */
const head$1 = (self) => flatMap$2(self, (elements) => {
	const result = elements[Symbol.iterator]().next();
	return result.done ? fail$4(new NoSuchElementError$1()) : succeed$4(result.value);
});
const arrayValues = Array.prototype[Symbol.iterator];
const noArgs = [];
const forEachSequential = (iterable, f, options) => {
	const out = options?.discard ? void 0 : [];
	const iterate = iterable[Symbol.iterator];
	let index = 0;
	let loop;
	if (iterate === arrayValues && Array.isArray(iterable)) {
		const items = iterable;
		let length = Math.trunc(items.length);
		if (!(length > 0)) return out ? succeed$4(out) : void_$2;
		loop = whileLoop$1({
			while: () => index < length,
			body: () => f(items[index], index++),
			step: (b) => {
				if (out) out.push(b);
				length = Math.trunc(items.length);
			}
		});
	} else {
		const iterator = Reflect.apply(iterate, iterable, noArgs);
		let state = iterator.next();
		loop = whileLoop$1({
			while: () => !state.done,
			body: () => f(state.value, index++),
			step: (b) => {
				if (out) out.push(b);
				state = iterator.next();
			}
		});
	}
	return out ? as$1(loop, out) : loop;
};
/** @internal */
const resolveConcurrency = (concurrency) => concurrency === "unbounded" ? Number.POSITIVE_INFINITY : Math.max(1, concurrency ?? 1);
/** @internal */
const iterateEager = () => (options) => {
	const onItem = options.onItem;
	const step = options.step;
	const resumeSequential = (state, items, index, end, effect) => flatMap$2(exit$1(effect), (itemExit) => step(state, items[index], itemExit, index) ?? runSequential(state, items, index + 1, end) ?? void_$2);
	const runSequential = (state, items, index = 0, end = items.length) => {
		for (; index < end; index++) {
			const item = items[index];
			const effect = onItem(state, item, index);
			if (!effectIsExit(effect)) return resumeSequential(state, items, index, end, effect);
			const terminal = step(state, item, effect, index);
			if (terminal) return terminal._tag === "Failure" ? terminal : void 0;
		}
	};
	return runSequential;
};
const iterateConcurrentImpl = (options) => {
	const onItem = options.onItem;
	const step = options.step;
	const runConcurrent = (state, items, index, end, concurrency, first) => {
		const fibers = /* @__PURE__ */ new Set();
		return callbackNoSignal((resume) => {
			const parent = getCurrentFiber();
			let effect = first;
			let terminal;
			let pumping = false;
			let interrupting = false;
			const failCause = (cause) => {
				terminal = exitFailCause(terminal?._tag === "Failure" ? causeElectDefects(causeCombine(terminal.cause, cause)) : cause);
			};
			const record = (item, exit, i) => {
				try {
					if (!terminal) terminal = step(state, item, exit, i) ?? void 0;
					else if (exit._tag === "Failure") {
						const reasons = exit.cause.reasons.filter((reason) => reason._tag !== "Interrupt");
						if (reasons.length > 0) failCause(causeFromReasons(reasons));
					}
				} catch (error) {
					failCause(causeDie(error));
				}
			};
			const pump = () => {
				if (pumping) return;
				pumping = true;
				try {
					while (index < end && fibers.size < concurrency) {
						if (terminal) break;
						const i = index++;
						const item = items[i];
						const eff = effect ?? onItem(state, item, i);
						effect = void 0;
						if (effectIsExit(eff)) {
							record(item, eff, i);
							continue;
						}
						if (terminal) break;
						const fiber = forkUnsafe$1(parent, eff, true, true, "inherit");
						if (fiber._exit) {
							record(item, fiber._exit, i);
							continue;
						}
						fibers.add(fiber);
						fiber.addObserver((exit) => {
							fibers.delete(fiber);
							record(item, exit, i);
							pump();
						});
					}
				} catch (error) {
					failCause(causeDie(error));
				}
				pumping = false;
				if (fibers.size === 0) resume(terminal ?? exitVoid);
				else if (terminal && !interrupting) {
					interrupting = true;
					const annotations = fiberStackAnnotations(parent);
					fibers.forEach((fiber) => fiber.interruptUnsafe(parent.id, annotations));
				}
			};
			pump();
			return callbackNoSignal((onInterrupted) => {
				terminal ??= exitVoid;
				resume = onInterrupted;
				pump();
			}, fibers);
		}, fibers);
	};
	return (state, items, opts) => {
		const end = opts.end ?? items.length;
		for (let index = 0; index < end; index++) {
			const item = items[index];
			const effect = onItem(state, item, index);
			if (!effectIsExit(effect)) return runConcurrent(state, items, index, end, opts.concurrency || 1, effect);
			const terminal = step(state, item, effect, index);
			if (terminal) return terminal._tag === "Failure" ? terminal : void 0;
		}
	};
};
/** @internal */
const iterateConcurrent = () => (options) => iterateConcurrentImpl(options);
const forEachConcurrent = /*#__PURE__*/ iterateConcurrentImpl({
	onItem(state, item, index) {
		return state.f(item, index);
	},
	step(state, _, exit, index) {
		if (exit._tag === "Failure") return exit;
		else if (state.out) state.out[index] = exit.value;
	}
});
/** @internal */
const filterOrElse$1 = /*#__PURE__*/ dual(3, (self, predicate, orElse) => flatMap$2(self, (a) => predicate(a) ? succeed$4(a) : orElse(a)));
/** @internal */
const filterMapOrElse$1 = /*#__PURE__*/ dual(3, (self, filter, orElse) => flatMap$2(self, (a) => {
	const result = filter(a);
	return isFailure$3(result) ? orElse(result.failure) : succeed$4(result.success);
}));
/** @internal */
const filterMapOrFail$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, filter, orFailWith) => filterMapOrElse$1(self, filter, orFailWith ? (x) => fail$4(orFailWith(x)) : () => fail$4(new NoSuchElementError$1())));
/** @internal */
const filter$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, predicate, options) => map$2(forEach$1(elements, (a, i) => {
	const result = predicate(a, i);
	if (typeof result === "boolean") return succeed$4(result ? some(a) : none());
	return map$2(result, (keep) => keep ? some(a) : none());
}, options), getSomes));
/** @internal */
const filterMap$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, filter) => suspend$1(() => {
	const out = [];
	for (const a of elements) {
		const result = filter(a);
		if (isSuccess$3(result)) out.push(result.success);
	}
	return succeed$4(out);
}));
/** @internal */
const filterMapEffect$1 = /*#__PURE__*/ dual((args) => isIterable(args[0]) && !isEffect$1(args[0]), (elements, filter, options) => suspend$1(() => {
	const out = [];
	return as$1(forEach$1(elements, (a) => map$2(filter(a), (result) => {
		if (isSuccess$3(result)) out.push(result.success);
	}), {
		discard: true,
		concurrency: options?.concurrency
	}), out);
}));
/** @internal */
const Do$1 = /*#__PURE__*/ succeed$4({});
/** @internal */
const bindTo$1 = /*#__PURE__*/ bindTo$3(map$2);
/** @internal */
const bind$1 = /*#__PURE__*/ bind$3(map$2, flatMap$2);
/** @internal */
const let_$1 = /*#__PURE__*/ let_$3(map$2);
/** @internal */
const forkChild$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => withFiberSucceed$1((fiber) => {
	interruptChildrenPatch();
	return forkUnsafe$1(fiber, self, options?.startImmediately, false, options?.uninterruptible ?? false);
}));
/** @internal */
const forkUnsafe$1 = (parent, effect, immediate = false, daemon = false, uninterruptible = false) => {
	const parentRuntime = parent;
	const interruptible = uninterruptible === "inherit" ? parentRuntime.interruptible : !uninterruptible;
	const child = new FiberImpl(parentRuntime.context, interruptible, parentRuntime);
	if (!daemon) {
		parentRuntime.children().add(child);
		child._parent = parentRuntime;
	}
	if (immediate) child.evaluate(effect);
	else {
		child._asyncContext = captureAsyncContext();
		child.yieldNow(effect, 0, false, parentRuntime.currentDispatcher);
	}
	return child;
};
/** @internal */
const forkDetach$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => withFiberSucceed$1((fiber) => forkUnsafe$1(fiber, self, options?.startImmediately, true, options?.uninterruptible)));
/** @internal */
const awaitAllChildren$1 = (self) => withFiber$1((fiber) => {
	const initialChildren = fiber._children && new Set(fiber._children);
	const isInterruptible = fiber.interruptible;
	return onExitPrimitive$1(self, (_) => {
		let children = fiber._children;
		if (children === void 0 || children.size === 0) return void_$2;
		else if (initialChildren) children = filter$2(children, (child) => !initialChildren.has(child));
		const awaitChildren = asVoid$1(fiberAwaitAll(children));
		return isInterruptible ? interruptible$1(awaitChildren) : awaitChildren;
	});
});
const fiberScopeFinalizer = (fiber) => () => withFiber$1((current) => current === fiber ? void_$2 : fiberInterrupt(fiber));
/** @internal */
const forkIn$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, scope, options) => withFiber$1((parent) => {
	const fiber = scope.state._tag === "Closed" ? new FiberImpl(parent.context, true, parent) : forkUnsafe$1(parent, self, options?.startImmediately, true, options?.uninterruptible);
	if (!fiber._exit) {
		if (scope.state._tag !== "Closed") {
			scopeAddFinalizerUnsafe(scope, fiber, fiberScopeFinalizer(fiber));
			fiber.addObserver(() => scopeRemoveFinalizerUnsafe(scope, fiber));
		} else fiber.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
	}
	return succeed$4(fiber);
}));
/** @internal */
const forkScoped$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => flatMap$2(scope$1, (scope) => forkIn$1(self, scope, options)));
const runFiber = (context, effect, options) => {
	const fiber = new FiberImpl(context, options?.uninterruptible !== true);
	fiber.evaluate(effect);
	if (!fiber._exit) {
		const signal = options?.signal;
		if (signal) {
			if (signal.aborted) fiber.interruptUnsafe();
			else {
				const abort = () => fiber.interruptUnsafe();
				signal.addEventListener("abort", abort, { once: true });
				fiber.addObserver(() => signal.removeEventListener("abort", abort));
			}
		}
		options?.onFiberStart?.(fiber);
	}
	return fiber;
};
/** @internal */
const runForkWith$1 = (context) => (effect, options) => runFiber(options?.scheduler ? addUnsafe(context, SchedulerKey, options.scheduler) : context, effect, options);
/** @internal */
const fiberRunIn = /*#__PURE__*/ dual(2, (self, scope) => {
	if (self._exit) return self;
	else if (scope.state._tag === "Closed") {
		self.interruptUnsafe(self.id);
		return self;
	}
	scopeRemoveFinalizerUnsafe(scope, self);
	scopeAddFinalizerUnsafe(scope, self, fiberScopeFinalizer(self));
	self.addObserver(() => scopeRemoveFinalizerUnsafe(scope, self));
	return self;
});
/** @internal */
const runFork$1 = (effect, options) => runFiber(options?.scheduler ? makeUnsafe$2(/* @__PURE__ */ new Map([[SchedulerKey, options.scheduler]])) : empty$3(), effect, options);
/** @internal */
const runCallbackWith$1 = (context) => {
	const runFork = runForkWith$1(context);
	return (effect, options) => {
		const fiber = runFork(effect, options);
		if (options?.onExit) fiber.addObserver(options.onExit);
		return (interruptor) => {
			return fiber.interruptUnsafe(interruptor);
		};
	};
};
/** @internal */
const runCallback$1 = /*#__PURE__*/ runCallbackWith$1(/*#__PURE__*/ empty$3());
/** @internal */
const runPromiseExitWith$1 = (context) => {
	const runFork = runForkWith$1(context);
	return (effect, options) => {
		const fiber = runFork(effect, options);
		return new Promise((resolve) => {
			fiber.addObserver((exit) => resolve(exit));
		});
	};
};
/** @internal */
const runPromiseExit$1 = /*#__PURE__*/ runPromiseExitWith$1(/*#__PURE__*/ empty$3());
/** @internal */
const runPromiseWith$1 = (context) => {
	const runPromiseExit = runPromiseExitWith$1(context);
	return (effect, options) => runPromiseExit(effect, options).then((exit) => {
		if (exit._tag === "Failure") throw causeSquash(exit.cause);
		return exit.value;
	});
};
/** @internal */
const runPromise$1 = /*#__PURE__*/ runPromiseWith$1(/*#__PURE__*/ empty$3());
/** @internal */
const runSyncExitWith$1 = (context) => {
	const runFork = runForkWith$1(context);
	return (effect) => {
		if (effectIsExit(effect)) return effect;
		const scheduler = new MixedScheduler("sync");
		const fiber = runFork(effect, { scheduler });
		fiber._dispatcher?.flush();
		return fiber._exit ?? exitDie(new AsyncFiberError(fiber));
	};
};
/** @internal */
const runSyncExit$1 = /*#__PURE__*/ runSyncExitWith$1(/*#__PURE__*/ empty$3());
/** @internal */
const runSyncWith$1 = (context) => {
	const runSyncExit = runSyncExitWith$1(context);
	return (effect) => {
		const exit = runSyncExit(effect);
		if (exit._tag === "Failure") throw causeSquash(exit.cause);
		return exit.value;
	};
};
/** @internal */
const runSync$1 = /*#__PURE__*/ runSyncWith$1(/*#__PURE__*/ empty$3());
const succeedTrue = /*#__PURE__*/ succeed$4(true);
const succeedFalse = /*#__PURE__*/ succeed$4(false);
const LatchTypeId = "~effect/Latch";
var Latch = class {
	[LatchTypeId] = LatchTypeId;
	waiters = [];
	scheduled = void 0;
	_isOpen;
	constructor(isOpen) {
		this._isOpen = isOpen;
	}
	scheduleUnsafe(fiber) {
		if (this.waiters.length === 0) return succeedTrue;
		if (this.scheduled === void 0) {
			this.scheduled = this.waiters;
			fiber.currentDispatcher.scheduleTask(this.flushScheduled, 0);
		} else for (let i = 0; i < this.waiters.length; i++) this.scheduled.push(this.waiters[i]);
		this.waiters = [];
		return succeedTrue;
	}
	flushScheduled = () => {
		if (this.scheduled === void 0) return;
		const waiters = this.scheduled;
		this.scheduled = void 0;
		for (let i = 0; i < waiters.length; i++) waiters[i](exitVoid);
	};
	flushWaiters() {
		const waiters = this.waiters;
		this.waiters = [];
		this.flushScheduled();
		for (let i = 0; i < waiters.length; i++) waiters[i](exitVoid);
	}
	open = /*#__PURE__*/ withFiber$1((fiber) => {
		if (this._isOpen) return succeedFalse;
		this._isOpen = true;
		return this.scheduleUnsafe(fiber);
	});
	release = /*#__PURE__*/ withFiber$1((fiber) => this._isOpen ? succeedFalse : this.scheduleUnsafe(fiber));
	openUnsafe() {
		if (this._isOpen) return false;
		this._isOpen = true;
		this.flushWaiters();
		return true;
	}
	await = /*#__PURE__*/ callbackNoSignal((resume) => {
		if (this._isOpen) return resume(void_$2);
		this.waiters.push(resume);
		return sync$2(() => {
			let index = this.waiters.indexOf(resume);
			if (index !== -1) this.waiters.splice(index, 1);
			else if (this.scheduled !== void 0) {
				index = this.scheduled.indexOf(resume);
				if (index !== -1) this.scheduled.splice(index, 1);
			}
		});
	}, this);
	closeUnsafe() {
		if (!this._isOpen) return false;
		this._isOpen = false;
		return true;
	}
	close = /*#__PURE__*/ sync$2(() => this.closeUnsafe());
	whenOpen = (self) => flatMap$2(this.await, () => self);
	isOpen() {
		return this._isOpen;
	}
};
/** @internal */
const makeLatchUnsafe = (open) => new Latch(open ?? false);
/** @internal */
const makeLatch = (open) => sync$2(() => makeLatchUnsafe(open));
/** @internal */
const tracer$1 = /*#__PURE__*/ withFiber$1((fiber) => succeed$4(fiber.getRef(Tracer)));
/** @internal */
const withTracer$1 = /*#__PURE__*/ dual(2, (effect, tracer) => provideService$1(effect, Tracer, tracer));
/** @internal */
const withTracerEnabled$1 = /*#__PURE__*/ provideService$1(TracerEnabled$1);
/** @internal */
const withTracerTiming$1 = /*#__PURE__*/ provideService$1(TracerTimingEnabled$1);
const bigint0$1 = /*#__PURE__*/ BigInt(0);
const NoopSpanProto = {
	_tag: "Span",
	spanId: "noop",
	traceId: "noop",
	sampled: false,
	status: {
		_tag: "Ended",
		startTime: bigint0$1,
		endTime: bigint0$1,
		exit: exitVoid
	},
	attributes: /*#__PURE__*/ new Map(),
	links: [],
	kind: "internal",
	attribute() {},
	event() {},
	end() {},
	addLinks() {}
};
/** @internal */
const noopSpan = (options) => Object.assign(Object.create(NoopSpanProto), options);
/** @internal */
const filterDisablePropagation = (span) => {
	if (!span) return none();
	return get$1(span.annotations, DisablePropagation) ? span._tag === "Span" ? filterDisablePropagation(getOrUndefined$2(span.parent)) : none() : some(span);
};
/** @internal */
const makeSpanUnsafe = (fiber, name, options) => {
	const disablePropagation = !fiber.cache.tracerEnabled || options?.annotations && get$1(options.annotations, DisablePropagation);
	const parent = filterDisablePropagation(options?.parent ?? (options?.root ? void 0 : fiber.cache.span));
	let span;
	if (disablePropagation) span = noopSpan({
		name,
		parent,
		annotations: add(options?.annotations ?? empty$3(), DisablePropagation, true)
	});
	else {
		const tracer = fiber.cache.tracer ?? nativeTracer;
		const clock = fiber.getRef(ClockRef);
		const timingEnabled = fiber.getRef(TracerTimingEnabled$1);
		const annotationsFromEnv = fiber.getRef(TracerSpanAnnotations);
		const linksFromEnv = fiber.getRef(TracerSpanLinks);
		const level = options?.level ?? fiber.getRef(CurrentTraceLevel);
		const links = options?.links !== void 0 ? [...linksFromEnv, ...options.links] : linksFromEnv.length === 0 ? [] : linksFromEnv.slice();
		span = tracer.span({
			name,
			parent,
			annotations: options?.annotations ?? empty$3(),
			links,
			startTime: timingEnabled ? clock.currentTimeNanosUnsafe() : bigint0$1,
			kind: options?.kind ?? "internal",
			root: options?.root ?? false,
			sampled: options?.sampled ?? (isSome(parent) && parent.value.sampled === false ? false : !isLogLevelGreaterThan(fiber.getRef(MinimumTraceLevel), level))
		});
		for (const key in annotationsFromEnv) span.attribute(key, annotationsFromEnv[key]);
		if (options?.attributes !== void 0) for (const key in options.attributes) span.attribute(key, options.attributes[key]);
	}
	return span;
};
/** @internal */
const makeSpan$1 = (name, options) => withFiber$1((fiber) => succeed$4(makeSpanUnsafe(fiber, name, options)));
/** @internal */
const makeSpanScoped$1 = (name, options) => uninterruptible$1(withFiber$1((fiber) => {
	const scope = getUnsafe(fiber.context, scopeTag);
	const span = makeSpanUnsafe(fiber, name, options ?? {});
	const clock = fiber.getRef(ClockRef);
	const timingEnabled = fiber.getRef(TracerTimingEnabled$1);
	return as$1(scopeAddFinalizerExit(scope, (exit) => endSpan(span, exit, clock, timingEnabled)), span);
}));
/** @internal */
const withSpanScoped$1 = function() {
	const dataFirst = typeof arguments[0] !== "string";
	const name = dataFirst ? arguments[1] : arguments[0];
	const options = addSpanStackTrace(dataFirst ? arguments[2] : arguments[1]);
	if (dataFirst) {
		const self = arguments[0];
		return flatMap$2(makeSpanScoped$1(name, options), (span) => withParentSpan$1(self, span, options));
	}
	return (self) => flatMap$2(makeSpanScoped$1(name, options), (span) => withParentSpan$1(self, span, options));
};
const provideSpanStackFrame = (name, stack) => {
	stack = typeof stack === "function" ? stack : constUndefined;
	return updateService$1(CurrentStackFrame$1, (parent) => ({
		name,
		stack,
		parent
	}));
};
/** @internal */
const spanAnnotations$1 = TracerSpanAnnotations;
/** @internal */
const spanLinks$1 = TracerSpanLinks;
/** @internal */
const linkSpans$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, span, attributes = {}) => {
	const links = (Array.isArray(span) ? span : [span]).map((span) => ({
		span,
		attributes
	}));
	return updateService$1(self, TracerSpanLinks, (current) => [...current, ...links]);
});
/** @internal */
const endSpanUnsafe = (span, exit, clock, timingEnabled) => {
	if (span.status._tag === "Ended") return;
	span.end(timingEnabled ? clock.currentTimeNanosUnsafe() : bigint0$1, exit);
};
/** @internal */
const endSpan = (span, exit, clock, timingEnabled) => sync$2(() => endSpanUnsafe(span, exit, clock, timingEnabled));
/** @internal */
const useSpan$1 = (name, ...args) => {
	const options = args.length === 1 ? void 0 : args[0];
	const evaluate = args[args.length - 1];
	return withFiber$1((fiber) => {
		const span = makeSpanUnsafe(fiber, name, options);
		const clock = fiber.getRef(ClockRef);
		const timingEnabled = fiber.getRef(TracerTimingEnabled$1);
		onExitUnsafe(fiber, (exit) => endSpan(span, exit, clock, timingEnabled));
		return evaluate(span);
	});
};
const provideParentSpan = /*#__PURE__*/ provideService$1(ParentSpan);
/** @internal */
const withParentSpan$1 = function() {
	const dataFirst = isEffect$1(arguments[0]);
	const span = dataFirst ? arguments[1] : arguments[0];
	let options = dataFirst ? arguments[2] : arguments[1];
	let provideStackFrame = identity;
	if (span._tag === "Span") {
		options = addSpanStackTrace(options);
		provideStackFrame = provideSpanStackFrame(span.name, options?.captureStackTrace);
	}
	if (dataFirst) return provideParentSpan(provideStackFrame(arguments[0]), span);
	return (self) => provideParentSpan(provideStackFrame(self), span);
};
/** @internal */
const withSpan$1 = function() {
	const dataFirst = typeof arguments[0] !== "string";
	const name = dataFirst ? arguments[1] : arguments[0];
	const fnArg = !dataFirst && typeof arguments[1] === "function" ? arguments[1] : void 0;
	const options = dataFirst || fnArg ? void 0 : arguments[1];
	const captured = addSpanStackTrace({ captureStackTrace: arguments[2]?.captureStackTrace ?? options?.captureStackTrace }).captureStackTrace;
	const stack = typeof captured === "function" ? captured : constUndefined;
	const frame = (parent, span) => ({
		name: span.name,
		stack,
		parent
	});
	if (dataFirst) return withSpanAndFrame(arguments[0], name, arguments[2], frame);
	return (self, ...args) => withSpanAndFrame(self, name, fnArg ? fnArg(...args) : options, frame);
};
const withSpanAndFrame = (self, name, options, frame) => withFiber$1((fiber) => {
	const span = makeSpanUnsafe(fiber, name, options);
	const clock = fiber.getRef(ClockRef);
	const timingEnabled = fiber.getRef(TracerTimingEnabled$1);
	const context = fiber.context;
	onExitUnsafe(fiber, (exit) => {
		fiber.setContext(context);
		if (fiber.cache.tracerContext) return endSpan(span, exit, clock, timingEnabled);
		endSpanUnsafe(span, exit, clock, timingEnabled);
	});
	const cache = fiber.cache;
	const stackFrame = frame(cache.stackFrame, span);
	fiber.setContext(add(add(context, ParentSpan, span), CurrentStackFrame$1, stackFrame), {
		...cache,
		span,
		stackFrame
	});
	return self;
});
/** @internal */
const annotateSpans$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (effect, ...args) => updateService$1(effect, TracerSpanAnnotations, (annotations) => {
	const newAnnotations = args.length === 1 ? {
		...annotations,
		...args[0]
	} : { ...annotations };
	if (args.length === 1) return newAnnotations;
	else assignProperty(newAnnotations, args[0], args[1]);
	return newAnnotations;
}));
/** @internal */
const annotateCurrentSpan$1 = (...args) => withFiber$1((fiber) => {
	const span = fiber.currentSpanLocal;
	if (span && span.status._tag !== "Ended") {
		if (args.length === 1) for (const [key, value] of Object.entries(args[0])) span.attribute(key, value);
		else span.attribute(args[0], args[1]);
	}
	return void_$2;
});
/** @internal */
const currentSpan$1 = /*#__PURE__*/ withFiber$1((fiber) => {
	const span = fiber.currentSpanLocal;
	return span ? succeed$4(span) : fail$4(new NoSuchElementError$1());
});
/** @internal */
const currentParentSpan$1 = /*#__PURE__*/ serviceOptional(ParentSpan);
/** @internal */
const ClockRef = /*#__PURE__*/ Reference("effect/Clock", { defaultValue: () => new ClockImpl() });
const MAX_TIMER_MILLIS = 2 ** 31 - 1;
var ClockImpl = class {
	currentTimeMillisUnsafe() {
		return Date.now();
	}
	currentTimeMillis = /*#__PURE__*/ sync$2(() => this.currentTimeMillisUnsafe());
	currentTimeNanosUnsafe() {
		return wallTimeNanos();
	}
	currentTimeNanos = /*#__PURE__*/ sync$2(() => this.currentTimeNanosUnsafe());
	monotonicTimeNanosUnsafe() {
		return monotonicNowNanos();
	}
	monotonicTimeNanos = /*#__PURE__*/ sync$2(() => this.monotonicTimeNanosUnsafe());
	sleep(duration) {
		return this.sleepMillis(toMillis(duration));
	}
	sleepMillis(millis) {
		if (millis <= 0) return yieldNow$1;
		else if (!Number.isFinite(millis)) return never$1;
		return callbackNoSignal((resume) => {
			const continuation = millis > MAX_TIMER_MILLIS ? this.sleepMillis(millis - MAX_TIMER_MILLIS) : void_$2;
			const handle = setTimeout(() => resume(continuation), Math.min(millis, MAX_TIMER_MILLIS));
			return sync$2(() => clearTimeout(handle));
		});
	}
};
const nanosPerMilli = /*#__PURE__*/ BigInt(1e6);
/** @internal */
const monotonicNowNanos = /*#__PURE__*/ function() {
	const processHrtime = globalThis.process?.hrtime;
	if (typeof processHrtime?.bigint === "function") return () => processHrtime.bigint();
	if (typeof performance !== "undefined" && typeof performance.now === "function") return () => BigInt(Math.round(performance.now() * 1e6));
	let previous = /*#__PURE__*/ BigInt(0);
	return () => {
		const current = BigInt(Date.now()) * nanosPerMilli;
		if (current > previous) previous = current;
		return previous;
	};
}();
const wallTimeNanos = /*#__PURE__*/ function() {
	const reanchorThresholdNanos = /*#__PURE__*/ BigInt(1e9);
	let origin;
	return () => {
		const monotonic = monotonicNowNanos();
		const wall = BigInt(Date.now()) * nanosPerMilli;
		if (origin === void 0) origin = wall - monotonic;
		else {
			const projected = origin + monotonic;
			if ((wall > projected ? wall - projected : projected - wall) > reanchorThresholdNanos) origin = wall - monotonic;
		}
		return origin + monotonic;
	};
}();
/** @internal */
const clockWith$1 = (f) => withFiber$1((fiber) => f(fiber.getRef(ClockRef)));
/** @internal */
const sleep$1 = (duration) => clockWith$1((clock) => clock.sleep(fromInputUnsafe(duration)));
/** @internal */
const currentTimeMillis = /*#__PURE__*/ clockWith$1((clock) => clock.currentTimeMillis);
/** @internal */
const currentTimeNanos = /*#__PURE__*/ clockWith$1((clock) => clock.currentTimeNanos);
/** @internal */
const monotonicTimeNanos = /*#__PURE__*/ clockWith$1((clock) => clock.monotonicTimeNanos);
/** @internal */
const TimeoutErrorTypeId = "~effect/Cause/TimeoutError";
/** @internal */
const isTimeoutError$1 = (u) => hasProperty$1(u, TimeoutErrorTypeId);
/** @internal */
var TimeoutError = class extends (/*#__PURE__*/ TaggedError$1("TimeoutError")) {
	[TimeoutErrorTypeId] = TimeoutErrorTypeId;
	constructor(message) {
		super({ message });
	}
};
/** @internal */
const IllegalArgumentErrorTypeId = "~effect/Cause/IllegalArgumentError";
/** @internal */
var IllegalArgumentError$1 = class extends (/*#__PURE__*/ TaggedError$1("IllegalArgumentError")) {
	[IllegalArgumentErrorTypeId] = IllegalArgumentErrorTypeId;
	constructor(message) {
		super({ message });
	}
};
/** @internal */
const AsyncFiberErrorTypeId = "~effect/Cause/AsyncFiberError";
/** @internal */
var AsyncFiberError = class extends (/*#__PURE__*/ TaggedError$1("AsyncFiberError")) {
	[AsyncFiberErrorTypeId] = AsyncFiberErrorTypeId;
	constructor(fiber) {
		super({
			message: "An asynchronous Effect was executed with Effect.runSync",
			fiber
		});
	}
};
/** @internal */
const UnknownErrorTypeId = "~effect/Cause/UnknownError";
/** @internal */
var UnknownError$1 = class extends (/*#__PURE__*/ TaggedError$1("UnknownError")) {
	[UnknownErrorTypeId] = UnknownErrorTypeId;
	constructor(cause, message) {
		super({
			message,
			cause
		});
	}
};
/** @internal */
const ConsoleRef = /*#__PURE__*/ Reference("effect/Console", { defaultValue: () => globalThis.console });
/** @internal */
const logLevelToOrder = (level) => {
	switch (level) {
		case "All": return Number.MIN_SAFE_INTEGER;
		case "Fatal": return 5e4;
		case "Error": return 4e4;
		case "Warn": return 3e4;
		case "Info": return 2e4;
		case "Debug": return 1e4;
		case "Trace": return 0;
		case "None": return Number.MAX_SAFE_INTEGER;
	}
};
/** @internal */
const LogLevelOrder = /*#__PURE__*/ mapInput(Number$1, logLevelToOrder);
/** @internal */
const isLogLevelGreaterThan = /*#__PURE__*/ isGreaterThan(LogLevelOrder);
/** @internal */
const CurrentLoggers = /*#__PURE__*/ Reference("effect/Logger/CurrentLoggers", { defaultValue: () => /* @__PURE__ */ new Set([defaultLogger, tracerLogger]) });
/** @internal */
const LogToStderr$1 = /*#__PURE__*/ Reference("effect/Logger/LogToStderr", { defaultValue: constFalse });
/** @internal */
const annotateLogsScoped$1 = function() {
	const entries = typeof arguments[0] === "string" ? [[arguments[0], arguments[1]]] : Object.entries(arguments[0]);
	return uninterruptible$1(withFiber$1((fiber) => {
		const prev = fiber.getRef(CurrentLogAnnotations$1);
		const next = { ...prev };
		for (let i = 0; i < entries.length; i++) {
			const [key, value] = entries[i];
			assignProperty(next, key, value);
		}
		fiber.setContext(add(fiber.context, CurrentLogAnnotations$1, next));
		return scopeAddFinalizerExit(getUnsafe(fiber.context, scopeTag), (_) => {
			const current = fiber.getRef(CurrentLogAnnotations$1);
			const next = { ...current };
			for (let i = 0; i < entries.length; i++) {
				const [key, value] = entries[i];
				if (current[key] !== value && !Object.is(current[key], value)) continue;
				if (Object.hasOwn(prev, key)) assignProperty(next, key, prev[key]);
				else delete next[key];
			}
			fiber.setContext(add(fiber.context, CurrentLogAnnotations$1, next));
			return void_$2;
		});
	}));
};
/** @internal */
const LoggerTypeId = "~effect/Logger";
const LoggerProto = {
	[LoggerTypeId]: {
		_Message: identity,
		_Output: identity
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/** @internal */
const loggerMake = (log) => {
	const self = Object.create(LoggerProto);
	self.log = log;
	return self;
};
/**
* Sanitize a given string by replacing spaces, equal signs, and double quotes
* with underscores.
*
* @internal
*/
const formatLabel = (key) => key.replace(/[\s="]/g, "_");
/**
* Formats a log span into a `<label>=<value>ms` string.
*
* @internal
*/
const formatLogSpan = (self, now) => {
	return `${formatLabel(self[0])}=${now - self[1]}ms`;
};
/** @internal */
const structuredMessage = (u) => {
	switch (typeof u) {
		case "function":
		case "symbol": return String(u);
		default: return toJson(u);
	}
};
/** @internal */
const logWithLevel$1 = (level) => (...message) => {
	let cause = void 0;
	for (let i = 0, len = message.length; i < len; i++) {
		const msg = message[i];
		if (isCause$1(msg)) {
			if (cause) message.splice(i, 1);
			else message = message.slice(0, i).concat(message.slice(i + 1));
			cause = cause ? causeFromReasons(cause.reasons.concat(msg.reasons)) : msg;
			i--;
		}
	}
	if (cause === void 0) cause = causeEmpty;
	return withFiber$1((fiber) => {
		const logLevel = level ?? fiber.cache.logLevel;
		if (isLogLevelGreaterThan(fiber.cache.minimumLogLevel, logLevel)) return void_$2;
		const clock = fiber.getRef(ClockRef);
		const loggers = fiber.getRef(CurrentLoggers);
		if (loggers.size > 0) {
			const date = new Date(clock.currentTimeMillisUnsafe());
			for (const logger of loggers) logger.log({
				cause,
				fiber,
				date,
				logLevel,
				message
			});
		}
		return void_$2;
	});
};
const colors = {
	bold: "1",
	red: "31",
	green: "32",
	yellow: "33",
	blue: "34",
	cyan: "36",
	white: "37",
	gray: "90",
	black: "30",
	bgBrightRed: "101"
};
const logLevelColors = {
	None: [],
	All: [],
	Trace: [colors.gray],
	Debug: [colors.blue],
	Info: [colors.green],
	Warn: [colors.yellow],
	Error: [colors.red],
	Fatal: [colors.bgBrightRed, colors.black]
};
const defaultDateFormat = (date) => `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}:${date.getSeconds().toString().padStart(2, "0")}.${date.getMilliseconds().toString().padStart(3, "0")}`;
/** @internal */
const defaultLogger = /*#__PURE__*/ loggerMake(({ cause, date, fiber, logLevel, message }) => {
	const message_ = Array.isArray(message) ? message.slice() : [message];
	if (cause.reasons.length > 0) message_.push(causePretty(cause));
	const now = date.getTime();
	const spans = fiber.getRef(CurrentLogSpans$1);
	let spanString = "";
	for (const span of spans) spanString += ` ${formatLogSpan(span, now)}`;
	const annotations = fiber.getRef(CurrentLogAnnotations$1);
	if (Object.keys(annotations).length > 0) message_.push(annotations);
	const console = fiber.getRef(ConsoleRef);
	(fiber.getRef(LogToStderr$1) ? console.error : console.log)(`[${defaultDateFormat(date)}] ${logLevel.toUpperCase()} (#${fiber.id})${spanString}:`, ...message_);
});
/** @internal */
const tracerLogger = /*#__PURE__*/ loggerMake(({ cause, fiber, logLevel, message }) => {
	const clock = fiber.getRef(ClockRef);
	const annotations = fiber.getRef(CurrentLogAnnotations$1);
	const span = fiber.cache.span;
	if (span === void 0 || span._tag === "ExternalSpan" || span.status._tag === "Ended") return;
	const attributes = {};
	for (const [key, value] of Object.entries(annotations)) assignProperty(attributes, key, value);
	attributes["effect.fiberId"] = fiber.id;
	attributes["effect.logLevel"] = logLevel.toUpperCase();
	if (cause.reasons.length > 0) attributes["effect.cause"] = causePretty(cause);
	span.event(toStringUnknown(Array.isArray(message) && message.length === 1 ? message[0] : message), clock.currentTimeNanosUnsafe(), attributes);
});
/** @internal */
function interruptChildrenPatch() {
	fiberMiddleware.interruptChildren ??= fiberInterruptChildren;
}
/** @internal */
const undefined_$1 = /*#__PURE__*/ succeed$4(void 0);
/** @internal */
const withErrorReporting$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, options) => onError$1(self, (cause) => withFiber$1((fiber) => {
	reportCauseUnsafe(fiber, cause, options?.defectsOnly);
	return void_$2;
})));
/** @internal */
const reportCauseUnsafe = (fiber, cause, defectsOnly) => {
	const reporters = fiber.getRef(CurrentErrorReporters);
	if (reporters.size === 0) return;
	if (defectsOnly && !hasDies$1(cause)) return;
	const opts = {
		cause,
		fiber,
		timestamp: fiber.getRef(ClockRef).currentTimeNanosUnsafe()
	};
	reporters.forEach((reporter) => reporter.report(opts));
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Cause.js
/**
* Records the full reason an `Effect` failed.
*
* A `Cause<E>` can contain typed failures, unexpected defects, interruptions,
* and annotations. Keeping those details together lets code inspect or format
* failures without first collapsing them to a single error value. This module
* includes the `Cause` and `Reason` data types, helpers for building and
* checking causes, and small error types used by several Effect APIs.
*
* @stability stable
* @since 2.0.0
*/
/**
* Checks whether an arbitrary value is a `Cause`.
*
* **Example** (Checking the runtime type)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.isCause(Cause.fail("error")) // => true
* Cause.isCause("not a cause") // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isCause = isCause$1;
/**
* Narrows a `Reason` to `Fail`.
*
* **When to use**
*
* Use as a predicate for `Array.filter` to pick out typed `Fail` reasons when
* iterating over `cause.reasons`.
*
* **Example** (Filtering fail reasons)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* const cause = Cause.fail("error")
* const fails = cause.reasons.filter(Cause.isFailReason)
* fails[0].error // => "error"
* ```
*
* @see {@link isDieReason} — narrow to `Die`
* @see {@link isInterruptReason} — narrow to `Interrupt`
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isFailReason = isFailReason$1;
/**
* Narrows a `Reason` to `Die`.
*
* **When to use**
*
* Use as a predicate for `Array.filter` to pick out `Die` (defect) reasons when
* iterating over `cause.reasons`.
*
* **Example** (Filtering die reasons)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* const cause = Cause.die("defect")
* const dies = cause.reasons.filter(Cause.isDieReason)
* dies[0].defect // => "defect"
* ```
*
* @see {@link isFailReason} — narrow to `Fail`
* @see {@link isInterruptReason} — narrow to `Interrupt`
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isDieReason = isDieReason$1;
/**
* Narrows a `Reason` to `Interrupt`.
*
* **When to use**
*
* Use as a predicate for `Array.filter` to pick out `Interrupt` reasons when
* iterating over `cause.reasons`.
*
* **Example** (Filtering interrupt reasons)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* const cause = Cause.interrupt(123)
* const interrupts = cause.reasons.filter(Cause.isInterruptReason)
* interrupts[0].fiberId // => 123
* ```
*
* @see {@link isFailReason} — narrow to `Fail`
* @see {@link isDieReason} — narrow to `Die`
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isInterruptReason = isInterruptReason$1;
/**
* Creates a `Cause` from an array of `Reason` values.
*
* **When to use**
*
* Use when you already have individual reasons (e.g. from filtering or
* transforming another cause's `reasons` array) and need to wrap them back
* into a `Cause`.
*
* **Details**
*
* - Returns a new `Cause`.
* - An empty array produces a cause equivalent to `empty`.
*
* **Gotchas**
*
* The `reasons` array is stored as provided. Treat the array as immutable
* after passing it to this function.
*
* **Example** (Building a cause from reasons)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* const reasons = [
*   Cause.makeFailReason("err1"),
*   Cause.makeFailReason("err2")
* ]
* Cause.fromReasons(reasons) // => Cause.combine(Cause.fail("err1"), Cause.fail("err2"))
* ```
*
* @see {@link combine} — merge two existing causes
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromReasons = causeFromReasons;
/**
* Creates a `Cause` containing a single `Fail` reason with the
* given typed error.
*
* **When to use**
*
* Use to construct a cause from an expected typed error.
*
* **Example** (Creating a fail cause)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.fail("Something went wrong") // => Cause.fromReasons([Cause.makeFailReason("Something went wrong")])
* ```
*
* @see {@link die} — for untyped defects
* @see {@link interrupt} — for fiber interruptions
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fail$3 = causeFail;
/**
* Creates a `Cause` containing a single `Die` reason with the
* given defect.
*
* **When to use**
*
* Use to construct a cause from an untyped defect or unexpected thrown value.
*
* **Example** (Creating a die cause)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.die("Unexpected") // => Cause.fromReasons([Cause.makeDieReason("Unexpected")])
* ```
*
* @see {@link fail} — for typed errors
* @see {@link interrupt} — for fiber interruptions
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const die$2 = causeDie;
/**
* Creates a `Cause` containing a single `Interrupt` reason,
* optionally carrying the interrupting fiber's ID.
*
* **Example** (Creating an interrupt cause)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.interrupt(123) // => Cause.fromReasons([Cause.makeInterruptReason(123)])
* ```
*
* @see {@link fail} — for typed errors
* @see {@link die} — for untyped defects
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const interrupt$2 = causeInterrupt;
/**
* Creates a standalone `Fail` reason (not wrapped in a `Cause`).
*
* **When to use**
*
* Use when constructing a standalone typed failure reason for
* {@link fromReasons} or direct comparison.
*
* **Example** (Creating a Fail reason)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.makeFailReason("error") // => Cause.fail("error").reasons[0]
* ```
*
* @see {@link makeDieReason} — create a `Die` reason
* @see {@link makeInterruptReason} — create an `Interrupt` reason
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeFailReason = (error) => new Fail(error);
/**
* Creates a standalone `Die` reason (not wrapped in a `Cause`).
*
* **When to use**
*
* Use when constructing a standalone defect reason for {@link fromReasons} or
* direct comparison.
*
* **Example** (Creating a Die reason)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.makeDieReason("bug") // => Cause.die("bug").reasons[0]
* ```
*
* @see {@link makeFailReason} — create a `Fail` reason
* @see {@link makeInterruptReason} — create an `Interrupt` reason
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeDieReason = (defect) => new Die(defect);
/**
* Returns `true` if every reason in the cause is an `Interrupt` (and
* there is at least one reason).
*
* **When to use**
*
* Use when you need to detect failures caused only by interruption.
*
* **Example** (Checking interrupt-only causes)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.hasInterruptsOnly(Cause.interrupt(123)) // => true
* Cause.hasInterruptsOnly(Cause.fail("error")) // => false
* Cause.hasInterruptsOnly(Cause.empty) // => false
* ```
*
* @see {@link hasInterrupts} — `true` if the cause contains *any* interrupts
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const hasInterruptsOnly = hasInterruptsOnly$1;
/**
* Transforms the typed error values inside a `Cause` using the
* provided function. Only `Fail` reasons are affected; `Die` and `Interrupt`
* reasons pass through unchanged.
*
* **When to use**
*
* Use to transform expected typed failures while preserving defects and
* interruptions unchanged.
*
* **Details**
*
* If at least one `Fail` reason exists, this returns a new `Cause`
* containing the mapped failures. If the cause has no `Fail` reasons, the
* original cause is returned unchanged.
*
* **Example** (Mapping errors to uppercase)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* const cause = Cause.fail("error")
* const mapped = Cause.map(cause, (e) => e.toUpperCase())
* const reason = mapped.reasons[0]
* if (Cause.isFailReason(reason)) {
*   reason.error // => "ERROR"
* }
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map$1 = causeMap;
/**
* Collapses a `Cause` into a single `unknown` value, picking the "most
* important" failure in this order:
*
* **When to use**
*
* Use to collapse a structured cause to the single value that synchronous and
* promise runners would throw.
*
* **Details**
*
* 1. First `Fail` error (the `E` value)
* 2. First `Die` defect
* 3. A generic `Error("All fibers interrupted without error")` for interrupt-only causes
* 4. A generic `Error("Empty cause")` for `empty`
*
* This is the function used by `Effect.runPromise` and `Effect.runSync` to
* decide what to throw.
*
* **Gotchas**
*
* This function is lossy. Use {@link prettyErrors} or iterate `cause.reasons`
* when you need all failures.
*
* **Example** (Squashing a cause)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.squash(Cause.fail("error")) // => "error"
* Cause.squash(Cause.die("defect")) // => "defect"
* ```
*
* @see {@link prettyErrors} — non-lossy conversion to `Array<Error>`
* @see {@link pretty} — human-readable string rendering
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const squash = causeSquash;
/**
* Returns `true` if the cause contains at least one `Fail` reason.
*
* **When to use**
*
* Use to check whether a cause includes typed failures before extracting,
* mapping, or rendering them.
*
* **Example** (Checking for typed errors)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.hasFails(Cause.fail("error")) // => true
* Cause.hasFails(Cause.die("defect")) // => false
* ```
*
* @see {@link hasDies} — check for defects
* @see {@link hasInterrupts} — check for interruptions
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const hasFails = hasFails$1;
/**
* Returns a `Result` whose success value is the first `Fail` reason in
* the cause, including its annotations. If the cause has no `Fail` reason, the
* failure value is the original cause narrowed to `Cause<never>`, because it
* contains no typed error reasons.
*
* **When to use**
*
* Use when you need the full `Fail` reason from a `Cause`, including
* annotations.
*
* **Example** (Extracting the first Fail reason)
*
* ```ts import.meta.vitest
* import { Cause, Result } from "effect"
*
* Cause.findFail(Cause.fail("error")) // => Result.succeed(Cause.makeFailReason("error"))
* ```
*
* @see {@link findError} — extract the unwrapped `E` value
* @see {@link findDie} — extract the first `Die` reason
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const findFail = findFail$1;
/**
* Returns the first typed error value `E` from a cause wrapped in
* `Option.some`, or `Option.none` if no `Fail` reason exists.
*
* **When to use**
*
* Use when you need the first typed error value from a `Cause` as an `Option`,
* discarding the original cause.
*
* **Example** (Extracting an error as Option)
*
* ```ts import.meta.vitest
* import { Cause, Option } from "effect"
*
* Cause.findErrorOption(Cause.fail("error")) // => Option.some("error")
* Cause.findErrorOption(Cause.die("defect")) // => Option.none()
* ```
*
* @see {@link findError} — `Result`-based variant
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const findErrorOption = findErrorOption$1;
/**
* Returns `true` if the cause contains at least one `Die` reason.
*
* **When to use**
*
* Use to check whether a cause includes defects before extracting or rendering
* them.
*
* **Example** (Checking for defects)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.hasDies(Cause.die("defect")) // => true
* Cause.hasDies(Cause.fail("error")) // => false
* ```
*
* @see {@link hasFails} — check for typed errors
* @see {@link hasInterrupts} — check for interruptions
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const hasDies = hasDies$1;
/**
* Returns `true` if the cause contains at least one `Interrupt` reason.
*
* **Example** (Checking for interruptions)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.hasInterrupts(Cause.interrupt(123)) // => true
* Cause.hasInterrupts(Cause.fail("error")) // => false
* ```
*
* @see {@link hasInterruptsOnly} — `true` only when *all* reasons are interrupts
* @see {@link hasFails} — check for typed errors
* @see {@link hasDies} — check for defects
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const hasInterrupts$1 = hasInterrupts$2;
/**
* Converts a `Cause` into an `Array<Error>` suitable for logging or
* rethrowing.
*
* **When to use**
*
* Use to convert every renderable failure in a cause into individual `Error`
* values before logging or rethrowing.
*
* **Details**
*
* Each `Fail` and `Die` reason is converted into a standard
* `Error`:
*
* - **Objects / Error instances** — `message`, `name`, `stack`, and `cause`
*   are preserved. Extra enumerable properties are copied. Stack traces are
*   cleaned up and enriched with span annotations when available.
* - **Strings** — used directly as the `Error` message.
* - **Other primitives** (`null`, `undefined`, numbers, …) — wrapped in an
*   `Error` with message `"Unknown error: <value>"`.
*
* `Interrupt` reasons are collected separately. If the cause contains
* **only** interrupts (no `Fail` or `Die`), a single `InterruptError` is
* returned whose `cause` lists the interrupting fiber IDs.
*
* An empty cause returns an empty array.
*
* **Example** (Converting a cause to errors)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.prettyErrors(Cause.fail(new Error("boom")))[0].message // => "boom"
* ```
*
* @see {@link pretty} — renders the cause as a single string
* @see {@link squash} — lossy collapse to a single thrown value
*
* @stability stable
* @category formatting
* @since 3.2.0
*/
const prettyErrors = causePrettyErrors;
/**
* Formats a `Cause` as a human-readable string for logging or debugging.
*
* **When to use**
*
* Use to render a whole cause as one human-readable string for logs or
* diagnostics.
*
* **Details**
*
* Delegates to {@link prettyErrors} to convert each reason to an `Error`,
* then joins their stack traces with newlines. Nested `Error.cause` chains
* are rendered inline with indentation:
*
* ```text
* ErrorName: message
*     at ...
*     at ... {
*   [cause]: NestedError: message
*       at ...
* }
* ```
*
* Span annotations are appended to the relevant stack frames when available.
*
* **Gotchas**
*
* Rendering an empty cause produces an empty string because there are no
* errors to render.
*
* **Example** (Rendering a cause)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.pretty(Cause.fail("something went wrong")).includes("something went wrong") // => true
* ```
*
* @see {@link prettyErrors} — get the individual `Error` instances
*
* @stability stable
* @category formatting
* @since 2.0.0
*/
const pretty = causePretty;
/**
* Constructs a `NoSuchElementError` with an optional message.
*
* **When to use**
*
* Use to create the error value for APIs that intentionally fail when an
* expected element is absent.
*
* **Example** (Creating a NoSuchElementError)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* new Cause.NoSuchElementError("Element not found").message // => "Element not found"
* ```
*
* @see {@link isNoSuchElementError} for checking unknown values
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const NoSuchElementError = NoSuchElementError$1;
/**
* Checks whether an arbitrary value is a `Done` signal.
*
* **Example** (Checking the runtime type)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.isDone(Cause.Done()) // => true
* Cause.isDone("not done") // => false
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isDone$1 = isDone$2;
/**
* Creates a `Done` signal with an optional value.
*
* **When to use**
*
* Use when you need to construct a low-level pull completion signal directly.
*
* @see {@link done} — create a failing `Effect` with `Done`
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const Done = Done$1;
/**
* Creates an Effect that fails with a `Done` error. Shorthand for
* `Effect.fail(Cause.Done(value))`.
*
* **When to use**
*
* Use when you model stream or queue completion through the error channel.
*
* **Example** (Failing with Done)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit } from "effect"
*
* const program = Cause.done("finished")
*
* await Effect.runPromiseExit(program) // => Exit.fail(Cause.Done("finished"))
* ```
*
* @see {@link Done} — create the signal value without an Effect
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const done$1 = done$2;
/**
* Checks whether an arbitrary value is a `TimeoutError`.
*
* **Example** (Checking the runtime type)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* Cause.isTimeoutError(new Cause.TimeoutError()) // => true
* Cause.isTimeoutError("nope") // => false
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isTimeoutError = isTimeoutError$1;
/**
* Constructs an `IllegalArgumentError` with an optional message.
*
* **Example** (Creating an IllegalArgumentError)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* new Cause.IllegalArgumentError("Invalid argument").message // => "Invalid argument"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const IllegalArgumentError = IllegalArgumentError$1;
/**
* Constructs an `UnknownError`. The first argument is the original
* cause (stored in `Error.cause`); the second is an optional human-readable
* message.
*
* **Example** (Creating an UnknownError)
*
* ```ts import.meta.vitest
* import { Cause } from "effect"
*
* new Cause.UnknownError({ raw: true }, "Unexpected value").message // => "Unexpected value"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const UnknownError = UnknownError$1;
/**
* Reads the annotations from a single `Reason` as a `Context`.
*
* **When to use**
*
* Use when you need tracing metadata (e.g. `StackTrace`) from
* a specific reason rather than the whole cause.
*
* **Example** (Reading reason annotations)
*
* ```ts import.meta.vitest
* import { Cause, Context } from "effect"
*
* class RequestId extends Context.Service<RequestId, string>()("RequestId") {}
*
* const reason = Cause.makeFailReason("error")
* const annotated = reason.annotate(Context.make(RequestId, "req-1"))
*
* Context.getOrUndefined(Cause.reasonAnnotations(annotated), RequestId) // => "req-1"
* ```
*
* @see {@link annotations} — merged annotations from all reasons in a cause
*
* @stability stable
* @category annotations
* @since 4.0.0
*/
const reasonAnnotations = reasonAnnotations$1;
/**
* Context annotation used to store the stack frame captured at the point of failure.
*
* **When to use**
*
* Use to read the failure stack-frame annotation from a `Reason` when building
* diagnostics, logging, or custom cause renderers.
*
* **Details**
*
* The runtime annotates every reason with this when a stack frame is
* available. Retrieve it via
* `Context.get(Cause.reasonAnnotations(reason), Cause.StackTrace)`.
*
* @see {@link reasonAnnotations} for reading annotations from a single reason
* @see {@link annotations} for reading merged annotations from a cause
* @see {@link InterruptorStackTrace} for the interrupt-specific stack-frame annotation
*
* @stability stable
* @category services
* @since 4.0.0
*/
var StackTrace = class extends (/*#__PURE__*/ Service()("effect/Cause/StackTrace")) {};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Exit.js
/**
* Checks whether an unknown value is an Exit.
*
* **When to use**
*
* Use to validate unknown values at system boundaries and narrow them to
* `Exit<unknown, unknown>`.
*
* **Details**
*
* Does not inspect the contents of the Exit. Returns `true` for both Success
* and Failure exits.
*
* **Example** (Checking if a value is an Exit)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.isExit(Exit.succeed(42)) // => true
* Exit.isExit(Exit.fail("err")) // => true
* Exit.isExit("not an exit") // => false
* ```
*
* @see {@link isSuccess} to check for a successful Exit
* @see {@link isFailure} to check for a failed Exit
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isExit = isExit$1;
/**
* Creates a successful Exit containing the given value.
*
* **When to use**
*
* Use when you need an Exit that contains a known success value.
*
* **Details**
*
* Returns a `Success<A>` with the provided value. Does not perform any
* computation.
*
* **Example** (Creating a successful Exit)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.succeed(42) // => Exit.succeed(42)
* ```
*
* @see {@link fail} to create a failed Exit
* @see {@link void_ void} for a pre-allocated success with no value
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeed$3 = exitSucceed;
/**
* Creates a failed Exit from a Cause.
*
* **When to use**
*
* Use when you already have a `Cause<E>` and want to wrap it in an Exit
* for advanced error handling where you need full control over the Cause
* structure.
*
* **Details**
*
* Returns a `Failure<never, E>`. If you only have an error value, use
* {@link fail} instead.
*
* **Example** (Creating a failed Exit from a Cause)
*
* ```ts import.meta.vitest
* import { Cause, Exit } from "effect"
*
* Exit.failCause(Cause.fail("Something went wrong")) // => Exit.fail("Something went wrong")
* ```
*
* @see {@link fail} to create a Failure from a plain error value
* @see {@link die} to create a Failure from a defect
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const failCause$2 = exitFailCause;
/**
* Creates a failed Exit from a typed error value.
*
* **When to use**
*
* Use when you need to represent an expected typed failure as an `Exit`.
*
* **Details**
*
* The error is wrapped in a `Cause.Fail` internally.
*
* Returns a `Failure<never, E>`.
*
* **Example** (Creating a failed Exit)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.fail("Something went wrong") // => Exit.fail("Something went wrong")
* ```
*
* @see {@link succeed} to create a successful Exit
* @see {@link die} to create a Failure from an unexpected defect
* @see {@link failCause} to create a Failure from a full Cause
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fail$2 = exitFail;
/**
* Creates a failed Exit from a defect (unexpected error).
*
* **When to use**
*
* Use when you need unexpected, unrecoverable errors that should not appear in
* the typed error channel.
*
* **Details**
*
* The defect is wrapped in a `Cause.Die` internally.
*
* Returns a `Failure<never>` with `E = never`, since defects do not appear in
* the typed error channel.
*
* **Example** (Creating a defect Exit)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.die("Unexpected error") // => Exit.die("Unexpected error")
* ```
*
* @see {@link fail} to create a Failure from a typed error
* @see {@link hasDies} to check whether an Exit contains defects
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const die$1 = exitDie;
/**
* Creates a failed Exit representing fiber interruption.
*
* **When to use**
*
* Use to signal that a fiber was interrupted.
*
* **Details**
*
* Optionally pass a fiber ID to identify which fiber was interrupted. Returns
* a `Failure<never>` with an `Interrupt` cause.
*
* **Example** (Creating an interruption Exit)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.interrupt(123) // => Exit.interrupt(123)
* ```
*
* @see {@link hasInterrupts} to check whether an Exit contains interruptions
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const interrupt$1 = exitInterrupt;
const void_$1 = exitVoid;
/**
* Checks whether an Exit is a Success.
*
* **When to use**
*
* Use as a type guard to narrow `Exit<A, E>` to `Success<A, E>` and access the
* `value` property.
*
* **Example** (Narrowing to success)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* const exit = Exit.succeed(42)
*
* if (Exit.isSuccess(exit)) {
*   exit.value // => 42
* }
* ```
*
* @see {@link isFailure} for the opposite check
* @see {@link match} for exhaustive pattern matching
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isSuccess$1 = exitIsSuccess;
/**
* Checks whether an Exit is a Failure.
*
* **When to use**
*
* Use as a type guard to narrow `Exit<A, E>` to `Failure<A, E>` and access the
* `cause` property.
*
* **Example** (Narrowing to failure)
*
* ```ts import.meta.vitest
* import { Cause, Exit } from "effect"
*
* const exit = Exit.fail("error")
*
* if (Exit.isFailure(exit)) {
*   exit.cause // => Cause.fail("error")
* }
* ```
*
* @see {@link isSuccess} for the opposite check
* @see {@link match} for exhaustive pattern matching
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isFailure$1 = exitIsFailure;
/**
* Checks whether a failed Exit contains interruptions (Interrupt reasons).
*
* **When to use**
*
* Use to check whether an `Exit` contains fiber interruption.
*
* **Details**
*
* Returns `false` for successful exits. Only checks for `Interrupt` reasons in
* the Cause. A Cause with only `Fail` or `Die` reasons returns `false`.
*
* **Example** (Checking for interruptions)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.hasInterrupts(Exit.interrupt(1)) // => true
* Exit.hasInterrupts(Exit.fail("err")) // => false
* Exit.hasInterrupts(Exit.succeed(42)) // => false
* ```
*
* @see {@link hasFails} to check for typed errors
* @see {@link hasDies} to check for defects
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const hasInterrupts = exitHasInterrupts;
/**
* Transforms the typed error of a failed Exit using the given function.
*
* **When to use**
*
* Use to remap typed errors while preserving the Exit structure
*
* **Details**
*
* Successes pass through unchanged.
*
* Allocates a new Exit if the error is transformed.
*
* **Gotchas**
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* If the Cause contains only defects or interruptions, no mapper is called.
*
* **Example** (Mapping over an error)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.mapError(Exit.fail("bad input"), (error) => error.toUpperCase()) // => Exit.fail("BAD INPUT")
* ```
*
* @see {@link map} to transform the success value
* @see {@link mapBoth} to transform both success and error
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const mapError$1 = exitMapError;
/**
* Combines multiple Exit values into a single `Exit<void, E>`.
*
* **When to use**
*
* Use to validate that all exits in a collection succeeded
*
* **Details**
*
* If all exits are successful, this returns a void success. If any exit is a
* failure, this returns a single failure with all error causes combined.
*
* Iterates over the entire collection. Collects all failure causes, not just
* the first.
*
* **Example** (Combining exits)
*
* ```ts import.meta.vitest
* import { Exit } from "effect"
*
* Exit.asVoidAll([Exit.succeed(1), Exit.succeed(2), Exit.succeed(3)]) // => Exit.succeed(undefined)
* Exit.asVoidAll([Exit.succeed(1), Exit.fail("err"), Exit.succeed(3)]) // => Exit.fail("err")
* ```
*
* @see {@link asVoid} to discard the value of a single Exit
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
const asVoidAll = exitAsVoidAll;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Deferred.js
const TypeId$6 = "~effect/Deferred";
const DeferredProto = {
	[TypeId$6]: {
		_A: identity,
		_E: identity
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const DeferredImpl = function() {
	this.resumes = void 0;
	this.effect = void 0;
};
DeferredImpl.prototype = DeferredProto;
/**
* Creates an empty `Deferred` synchronously outside the `Effect` runtime.
*
* **When to use**
*
* Use to allocate a `Deferred` synchronously when direct allocation outside
* `Effect` is required.
*
* **Example** (Creating a Deferred unsafely)
*
* ```ts import.meta.vitest
* import { Deferred } from "effect"
*
* const deferred = Deferred.makeUnsafe<number>()
* Deferred.isDoneUnsafe(deferred) // => false
* ```
*
* @stability stable
* @category unsafe
* @since 4.0.0
*/
const makeUnsafe$1 = () => new DeferredImpl();
/**
* Creates a new `Deferred`.
*
* **When to use**
*
* Use to allocate an empty `Deferred` inside an `Effect` workflow.
*
* **Example** (Creating a Deferred)
*
* ```ts import.meta.vitest
* import { Deferred, Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   yield* Deferred.succeed(deferred, 42)
*   return yield* Deferred.await(deferred)
* })
*
* await Effect.runPromise(program) // => 42
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$1 = () => sync$2(() => makeUnsafe$1());
const _await = (self) => callbackNoSignal((resume) => {
	if (self.effect) return resume(self.effect);
	self.resumes ??= [];
	self.resumes.push(resume);
	return sync$2(() => {
		const resumes = self.resumes;
		if (resumes === void 0) return;
		const index = resumes.indexOf(resume);
		if (index >= 0) resumes.splice(index, 1);
	});
}, self);
/**
* Attempts to complete the `Deferred` with the specified effect directly.
*
* **When to use**
*
* Use to store an already environment-free effect as the completion without
* running it during completion.
*
* **Details**
*
* The returned effect succeeds with `true` when this call completed the
* `Deferred`, or `false` if it was already completed.
*
* **Gotchas**
*
* The supplied effect is not memoized by `completeWith`; each awaiter may run
* the stored effect independently.
*
* **Example** (Completing a Deferred with an effect)
*
* ```ts import.meta.vitest
* import { Deferred, Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   const completed = yield* Deferred.completeWith(deferred, Effect.succeed(42))
*   const value = yield* Deferred.await(deferred)
*   return [completed, value]
* })
*
* await Effect.runPromise(program) // => [true, 42]
* ```
*
* @see {@link complete} for running an effect once and sharing its result
* @see {@link done} for completing from an already computed `Exit`
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const completeWith = /*#__PURE__*/ dual(2, (self, effect) => sync$2(() => doneUnsafe(self, effect)));
/**
* Completes the `Deferred` with the specified `Exit` value, which will be
* propagated to all fibers waiting on the value of the `Deferred`.
*
* **When to use**
*
* Use to complete a `Deferred` from an already computed `Exit`.
*
* **Details**
*
* The returned effect succeeds with `true` when this call completed the
* `Deferred`, or `false` if it was already completed.
*
* **Example** (Completing a Deferred with an Exit)
*
* ```ts import.meta.vitest
* import { Deferred, Effect, Exit } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   yield* Deferred.done(deferred, Exit.succeed(42))
*   return yield* Effect.exit(Deferred.await(deferred))
* })
*
* await Effect.runPromise(program) // => Exit.succeed(42)
* ```
*
* @see {@link complete} for completing from an effect and memoizing its result
* @see {@link completeWith} for storing an effect directly
* @see {@link succeed} for completing with a success value
* @see {@link failCause} for completing with a failure cause
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const done = completeWith;
/**
* Attempts to complete the `Deferred` with the specified error.
*
* **When to use**
*
* Use to complete a `Deferred` with a typed failure value.
*
* **Details**
*
* Fibers waiting on the `Deferred` fail with that error only if this call
* completes it. The returned effect succeeds with `true` when this call
* completed the `Deferred`, or `false` if it was already completed.
*
* **Example** (Failing a Deferred with an error)
*
* ```ts import.meta.vitest
* import { Deferred, Effect, Exit } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number, string>()
*   const success = yield* Deferred.fail(deferred, "Operation failed")
*   const exit = yield* Effect.exit(Deferred.await(deferred))
*   return [success, exit]
* })
*
* await Effect.runPromise(program) // => [true, Exit.fail("Operation failed")]
* ```
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const fail$1 = /*#__PURE__*/ dual(2, (self, error) => done(self, exitFail(error)));
/**
* Attempts to complete the `Deferred` with the specified `Cause`.
*
* **When to use**
*
* Use to complete a `Deferred` with a full failure cause.
*
* **Details**
*
* Fibers waiting on the `Deferred` observe that cause only if this call
* completes it. The returned effect succeeds with `true` when this call
* completed the `Deferred`, or `false` if it was already completed.
*
* **Example** (Failing a Deferred with a Cause)
*
* ```ts import.meta.vitest
* import { Cause, Deferred, Effect, Exit } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number, string>()
*   const success = yield* Deferred.failCause(deferred, Cause.fail("Operation failed"))
*   const exit = yield* Effect.exit(Deferred.await(deferred))
*   return [success, exit]
* })
*
* await Effect.runPromise(program) // => [true, Exit.failCause(Cause.fail("Operation failed"))]
* ```
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const failCause$1 = /*#__PURE__*/ dual(2, (self, cause) => done(self, exitFailCause(cause)));
/**
* Attempts to complete the `Deferred` with interruption by the specified
* `FiberId`.
*
* **When to use**
*
* Use to complete a `Deferred` as interrupted by a specific fiber id.
*
* **Details**
*
* Fibers waiting on the `Deferred` are interrupted with that fiber id only if
* this call completes it. The returned effect succeeds with `true` when this
* call completed the `Deferred`, or `false` if it was already completed.
*
* **Example** (Interrupting a Deferred with a fiber id)
*
* ```ts import.meta.vitest
* import { Deferred, Effect, Exit } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   const success = yield* Deferred.interruptWith(deferred, 42)
*   const exit = yield* Effect.exit(Deferred.await(deferred))
*   return [success, exit]
* })
*
* await Effect.runPromise(program) // => [true, Exit.interrupt(42)]
* ```
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const interruptWith = /*#__PURE__*/ dual(2, (self, fiberId) => failCause$1(self, causeInterrupt(fiberId)));
/**
* Returns `true` if this `Deferred` has already been completed with a value or
* an error, `false` otherwise.
*
* **When to use**
*
* Use to check completion status inside an `Effect` workflow.
*
* **Example** (Checking Deferred completion)
*
* ```ts import.meta.vitest
* import { Deferred, Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   const beforeCompletion = yield* Deferred.isDone(deferred)
*   yield* Deferred.succeed(deferred, 42)
*   const afterCompletion = yield* Deferred.isDone(deferred)
*   return [beforeCompletion, afterCompletion]
* })
*
* await Effect.runPromise(program) // => [false, true]
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isDone = (self) => sync$2(() => isDoneUnsafe(self));
/**
* Returns whether this `Deferred` has already been completed synchronously.
*
* **When to use**
*
* Use to check `Deferred` completion synchronously in code that cannot return
* an `Effect`, such as low-level integration code.
*
* @see {@link isDone} for checking completion inside `Effect`
* @see {@link poll} for reading the completed effect when available
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isDoneUnsafe = (self) => self.effect !== void 0;
/**
* Attempts to complete the `Deferred` with the specified value.
*
* **When to use**
*
* Use to complete a `Deferred` with a successful value.
*
* **Details**
*
* Fibers waiting on the `Deferred` receive the value only if this call
* completes it. The returned effect succeeds with `true` when this call
* completed the `Deferred`, or `false` if it was already completed.
*
* **Example** (Completing a Deferred with a value)
*
* ```ts import.meta.vitest
* import { Deferred, Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const deferred = yield* Deferred.make<number>()
*   yield* Deferred.succeed(deferred, 42)
*
*   return yield* Deferred.await(deferred)
* })
*
* await Effect.runPromise(program) // => 42
* ```
*
* @stability stable
* @category completion
* @since 2.0.0
*/
const succeed$2 = /*#__PURE__*/ dual(2, (self, value) => done(self, exitSucceed(value)));
/**
* Attempts to complete the `Deferred` synchronously with the specified
* completion effect.
*
* **When to use**
*
* Use to complete a `Deferred` synchronously in low-level code that already has
* the completion effect.
*
* **Details**
*
* This mutates the `Deferred` directly and should be reserved for low-level
* code; prefer the effectful completion APIs when possible. Returns `true` if
* this call completed the `Deferred`, or `false` if it was already completed.
*
* **Example** (Completing a Deferred unsafely)
*
* ```ts import.meta.vitest
* import { Deferred, Effect } from "effect"
*
* const deferred = Deferred.makeUnsafe<number>()
* Deferred.doneUnsafe(deferred, Effect.succeed(42)) // => true
* ```
*
* @stability stable
* @category unsafe
* @since 4.0.0
*/
const doneUnsafe = (self, effect) => {
	if (self.effect) return false;
	self.effect = effect;
	if (self.resumes) {
		const resumes = self.resumes;
		self.resumes = void 0;
		for (let i = 0; i < resumes.length; i++) resumes[i](effect);
	}
	return true;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/References.js
/**
* Context reference for managing log annotations that are automatically added to all log entries.
* These annotations provide contextual metadata that appears in every log message.
*
* **When to use**
*
* Use to attach shared contextual metadata to every log entry emitted in the
* current context.
*
* **Example** (Managing log annotations)
*
* ```ts import.meta.vitest
* import { Effect, References } from "effect"
*
* const logAnnotationExample = Effect.gen(function*() {
*   // Get current annotations (empty by default)
*   const current = yield* References.CurrentLogAnnotations
*   const defaultCount = Object.keys(current).length
*
*   // Run with custom log annotations
*   const custom = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const annotations = yield* References.CurrentLogAnnotations
*       return [annotations.requestId, annotations.userId, annotations.version]
*     }),
*     References.CurrentLogAnnotations,
*     {
*       requestId: "req-123",
*       userId: "user-456",
*       version: "1.0.0"
*     }
*   )
*
*   // Run with extended annotations
*   const extended = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const annotations = yield* References.CurrentLogAnnotations
*       return [annotations.operation, annotations.timestamp]
*     }),
*     References.CurrentLogAnnotations,
*     {
*       requestId: "req-123",
*       userId: "user-456",
*       version: "1.0.0",
*       operation: "data-sync",
*       timestamp: 1234567890
*     }
*   )
*
*   return [defaultCount, custom, extended]
* })
*
* await Effect.runPromise(logAnnotationExample) // => [0, ["req-123", "user-456", "1.0.0"], ["data-sync", 1234567890]]
* ```
*
* @stability stable
* @category references
* @since 4.0.0
*/
const CurrentLogAnnotations = CurrentLogAnnotations$1;
/**
* Context reference for managing log spans that track the duration and hierarchy of operations.
* Each span represents a labeled time period for performance analysis and debugging.
*
* **When to use**
*
* Use to carry the active log span stack that should be included with log
* entries in the current context.
*
* **Example** (Tracking log spans)
*
* ```ts import.meta.vitest
* import { Effect, References } from "effect"
*
* const logSpanExample = Effect.gen(function*() {
*   // Get current spans (empty by default)
*   const current = yield* References.CurrentLogSpans
*   const defaultCount = current.length
*
*   // Add a log span manually
*   const databaseConnectionStartedAt = 0
*   const database = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const spans = yield* References.CurrentLogSpans
*       return spans.map(([label]) => label)
*     }),
*     References.CurrentLogSpans,
*     [["database-connection", databaseConnectionStartedAt]]
*   )
*
*   // Add another span
*   const dataProcessingStartedAt = 100
*   const processing = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const spans = yield* References.CurrentLogSpans
*       return spans.map(([label]) => label)
*     }),
*     References.CurrentLogSpans,
*     [
*       ["database-connection", databaseConnectionStartedAt],
*       ["data-processing", dataProcessingStartedAt]
*     ]
*   )
*
*   // Clear spans when operations complete
*   const cleared = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const spans = yield* References.CurrentLogSpans
*       return spans.length
*     }),
*     References.CurrentLogSpans,
*     []
*   )
*
*   return [defaultCount, database, processing, cleared]
* })
*
* await Effect.runPromise(logSpanExample) // => [0, ["database-connection"], ["database-connection", "data-processing"], 0]
* ```
*
* @stability stable
* @category references
* @since 4.0.0
*/
const CurrentLogSpans = CurrentLogSpans$1;
/**
* Context reference for the current captured stack-frame chain for the running
* fiber.
*
* **When to use**
*
* Use when writing low-level tracing or diagnostic integrations that need direct
* access to the stack-frame chain carried by the current fiber.
*
* **Details**
*
* Effect and Layer tracing use this reference to attach stack-frame information
* to failures and interruption causes. It is normally managed by tracing APIs
* rather than provided directly by application code.
*
* @see {@link StackFrame} for the frame node stored in this reference
*
* @stability stable
* @category references
* @since 4.0.0
*/
const CurrentStackFrame = CurrentStackFrame$1;
/**
* Context reference for setting the minimum log level threshold. Log entries below this
* level will be filtered out completely.
*
* **When to use**
*
* Use to filter out log entries below a severity threshold.
*
* **Example** (Filtering logs below the minimum level)
*
* ```ts import.meta.vitest
* import { Effect, Logger, References } from "effect"
*
* const levels: Array<string> = []
* const logger = Logger.make<unknown, void>(({ logLevel }) => {
*   levels.push(logLevel)
* })
*
* const program = Effect.gen(function*() {
*   yield* Effect.logInfo("filtered out")
*   yield* Effect.logWarning("included at the threshold")
*   yield* Effect.logError("included above the threshold")
* })
*
* await Effect.runPromise(program.pipe(
*   Effect.provideService(References.MinimumLogLevel, "Warn"),
*   Effect.provide(Logger.layer([logger]))
* ))
* levels // => ["Warn", "Error"]
* ```
*
* @stability stable
* @category references
* @since 4.0.0
*/
const MinimumLogLevel = MinimumLogLevel$1;
/**
* Context reference for controlling whether tracing is enabled globally. When set to false,
* spans will not be registered with the tracer and tracing overhead is minimized.
*
* **When to use**
*
* Use to disable or re-enable span registration in the current context.
*
* **Example** (Toggling tracing)
*
* ```ts import.meta.vitest
* import { Effect, References } from "effect"
*
* const tracingControl = Effect.gen(function*() {
*   // Check if tracing is enabled (default is true)
*   const current = yield* References.TracerEnabled
*
*   // Disable tracing globally
*   const disabled = yield* Effect.provideService(
*     References.TracerEnabled,
*     References.TracerEnabled,
*     false
*   )
*
*   // Re-enable tracing
*   const enabled = yield* Effect.provideService(
*     References.TracerEnabled,
*     References.TracerEnabled,
*     true
*   )
*
*   return [current, disabled, enabled]
* })
*
* await Effect.runPromise(tracingControl) // => [true, false, true]
* ```
*
* @stability stable
* @category references
* @since 4.0.0
*/
const TracerEnabled = TracerEnabled$1;
/**
* Context reference for controlling whether trace timing is enabled globally. When set
* to false, spans will not contain timing information (trace time will always
* be set to zero).
*
* **When to use**
*
* Use to disable or re-enable timing capture for spans in the current context.
*
* **Example** (Toggling trace timing)
*
* ```ts import.meta.vitest
* import { Effect, References } from "effect"
*
* const tracingControl = Effect.gen(function*() {
*   // Check if trace timing is enabled (default is true)
*   const current = yield* References.TracerTimingEnabled
*
*   // Disable trace timing globally
*   const disabled = yield* Effect.provideService(
*     References.TracerTimingEnabled,
*     References.TracerTimingEnabled,
*     false
*   )
*
*   // Re-enable trace timing
*   const enabled = yield* Effect.provideService(
*     References.TracerTimingEnabled,
*     References.TracerTimingEnabled,
*     true
*   )
*
*   return [current, disabled, enabled]
* })
*
* await Effect.runPromise(tracingControl) // => [true, false, true]
* ```
*
* @stability stable
* @category references
* @since 4.0.0
*/
const TracerTimingEnabled = TracerTimingEnabled$1;
/**
* Context reference for controlling whether built-in console loggers write to stderr.
*
* **When to use**
*
* Use to configure the runtime reference that controls whether built-in console
* loggers write to stderr.
*
* **Details**
*
* The default value is `false`. When set to `true`, the built-in default logger
* and TTY pretty console logger call `console.error` instead of `console.log`.
*
* @stability stable
* @category references
* @since 4.0.0
*/
const LogToStderr = LogToStderr$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Scope.js
/**
* Controls how long resources stay open.
*
* A scope is a lifetime boundary. Code can register cleanup effects on it, and
* closing the scope runs those cleanups with the `Exit` value that ended the
* work. Most application code uses higher-level APIs such as `Effect.scoped`
* and `Layer`, while this module is useful when code needs to create, provide,
* fork, close, or inspect scopes directly.
*
* By default, closing a scope runs finalizers one at a time, most recently
* registered first. A scope with the parallel strategy runs them concurrently.
*
* @stability stable
* @since 2.0.0
*/
/**
* Service tag for the active resource lifetime.
*
* **When to use**
*
* Use to access the active lifetime when registering finalizers or sharing
* resources with the surrounding scope.
*
* **Example** (Accessing the scope service)
*
* ```ts import.meta.vitest
* import { Effect, Scope } from "effect"
*
* const cleanups: Array<string> = []
* const program = Effect.gen(function*() {
*   const scope = yield* Scope.Scope
*   yield* Scope.addFinalizer(scope, Effect.sync(() => cleanups.push("Cleanup")))
* })
*
* Effect.runSync(Effect.scoped(program))
* cleanups // => ["Cleanup"]
* ```
*
* @stability stable
* @category services
* @since 2.0.0
*/
const Scope = scopeTag;
/**
* Creates a scope with the given finalizer strategy, defaulting to
* `"sequential"`.
*
* **Example** (Creating a scope)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const cleanups: Array<string> = []
* const program = Effect.gen(function*() {
*   const scope = yield* Scope.make("sequential")
*   yield* Scope.addFinalizer(scope, Effect.sync(() => cleanups.push("Cleanup 1")))
*   yield* Scope.addFinalizer(scope, Effect.sync(() => cleanups.push("Cleanup 2")))
*   yield* Scope.close(scope, Exit.void)
* })
*
* Effect.runSync(program)
* cleanups // => ["Cleanup 2", "Cleanup 1"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make = scopeMake;
/**
* Creates a new `Scope` synchronously without wrapping it in an `Effect`.
* The finalizer strategy defaults to `"sequential"`.
*
* **When to use**
*
* Use when a scope must be allocated synchronously and the caller will close it
* manually.
*
* **Example** (Creating a scope synchronously)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const scope = Scope.makeUnsafe("sequential")
* const cleanups: Array<string> = []
* const program = Effect.gen(function*() {
*   yield* Scope.addFinalizer(scope, Effect.sync(() => cleanups.push("Cleanup")))
*   yield* Scope.close(scope, Exit.void)
* })
*
* Effect.runSync(program)
* cleanups // => ["Cleanup"]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeUnsafe = scopeMakeUnsafe;
/**
* Provides a concrete `Scope` to an effect.
*
* **When to use**
*
* Use to run an effect that requires `Scope` with a scope managed by the
* caller.
*
* **Details**
*
* Providing the scope removes the `Scope` requirement from the effect context.
*
* **Example** (Providing a scope)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const events: Array<string> = []
* const program = Effect.gen(function*() {
*   const scope = yield* Scope.Scope
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("cleanup")))
*   events.push("working")
* })
*
* const withScope = Effect.gen(function*() {
*   const scope = yield* Scope.make()
*   yield* Scope.provide(scope)(program)
*   yield* Scope.close(scope, Exit.void)
* })
*
* Effect.runSync(withScope)
* events // => ["working", "cleanup"]
* ```
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
const provide$3 = provideScope;
/**
* Registers an exit-aware finalizer on a scope.
*
* **When to use**
*
* Use when cleanup needs to know whether the scope closed with success,
* failure, or interruption.
*
* **Details**
*
* If the scope is open, the finalizer runs when the scope closes and receives
* the scope's exit value. If the scope is already closed, the finalizer runs
* immediately with the stored exit value.
*
* **Example** (Adding an exit-aware finalizer)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const exits: Array<Exit.Exit<unknown, unknown>> = []
* const withResource = Effect.gen(function*() {
*   const scope = yield* Scope.make()
*   yield* Scope.addFinalizerExit(scope, (exit) => Effect.sync(() => exits.push(exit)))
*   yield* Scope.close(scope, Exit.void)
* })
*
* Effect.runSync(withResource)
* exits // => [Exit.void]
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const addFinalizerExit = scopeAddFinalizerExit;
/**
* Registers a finalizer effect on a scope.
*
* **Details**
*
* If the scope is open, the finalizer runs when the scope closes, regardless of
* whether the scope closes successfully or with an error. If the scope is
* already closed, the finalizer runs immediately.
*
* **Example** (Adding finalizers)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const events: Array<string> = []
* const program = Effect.gen(function*() {
*   const scope = yield* Scope.make()
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("cleanup 1")))
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("cleanup 2")))
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("cleanup 3")))
*   events.push("work")
*   yield* Scope.close(scope, Exit.void)
* })
*
* Effect.runSync(program)
* events // => ["work", "cleanup 3", "cleanup 2", "cleanup 1"]
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const addFinalizer$1 = scopeAddFinalizer;
/**
* Creates a closeable child scope registered with a parent scope.
*
* **Details**
*
* Closing the parent closes the child with the same exit value, and closing the
* child detaches it from the parent. The optional finalizer strategy configures
* the child scope and defaults to `"sequential"` when omitted.
*
* **Example** (Creating a child scope)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const cleanups: Array<string> = []
* const nestedScopes = Effect.gen(function*() {
*   const parentScope = yield* Scope.make("sequential")
*   yield* Scope.addFinalizer(parentScope, Effect.sync(() => cleanups.push("parent")))
*   const childScope = yield* Scope.fork(parentScope, "parallel")
*   yield* Scope.addFinalizer(childScope, Effect.sync(() => cleanups.push("child")))
*   yield* Scope.close(childScope, Exit.void)
*   yield* Scope.close(parentScope, Exit.void)
* })
*
* Effect.runSync(nestedScopes)
* cleanups // => ["child", "parent"]
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const fork = scopeFork;
/**
* Creates a closeable child scope synchronously and registers it with a parent scope.
*
* **When to use**
*
* Use when a child scope must be created synchronously and the caller controls
* both parent and child scope lifetimes.
*
* **Details**
*
* Closing the parent closes the child with the same exit value, and closing the
* child detaches it from the parent. The optional finalizer strategy configures
* the child scope and defaults to `"sequential"` when omitted.
*
* **Example** (Creating a child scope synchronously)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const cleanups: Array<string> = []
* const program = Effect.gen(function*() {
*   const parentScope = Scope.makeUnsafe("sequential")
*   const childScope = Scope.forkUnsafe(parentScope, "parallel")
*   yield* Scope.addFinalizer(parentScope, Effect.sync(() => cleanups.push("parent")))
*   yield* Scope.addFinalizer(childScope, Effect.sync(() => cleanups.push("child")))
*   yield* Scope.close(childScope, Exit.void)
*   yield* Scope.close(parentScope, Exit.void)
* })
*
* Effect.runSync(program)
* cleanups // => ["child", "parent"]
* ```
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
const forkUnsafe = scopeForkUnsafe;
/**
* Closes a scope and runs its registered finalizers.
*
* **When to use**
*
* Use to close a scope manually with a specific exit value.
*
* **Details**
*
* Each finalizer receives the supplied `Exit`. A sequential scope runs them
* one at a time in reverse registration order; a parallel scope runs them
* concurrently.
*
* By default, finalizers run uninterruptibly, so interrupting the closing fiber
* waits for them to finish. A finalizer can use `Effect.interruptible` to
* allow interruption within part of its cleanup.
*
* **Gotchas**
*
* Closing a scope that is already closed returns immediately, even when the
* finalizers of an earlier close are still running.
*
* **Example** (Running scope finalizers)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Scope } from "effect"
*
* const events: Array<string> = []
* const resourceManagement = Effect.gen(function*() {
*   const scope = yield* Scope.make("sequential")
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("database")))
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("file")))
*   yield* Scope.addFinalizer(scope, Effect.sync(() => events.push("memory")))
*   events.push("work")
*   yield* Scope.close(scope, Exit.succeed("Success!"))
* })
*
* Effect.runSync(resourceManagement)
* events // => ["work", "memory", "file", "database"]
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const close = scopeClose;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Layer.js
const TypeId$5 = "~effect/Layer";
const MemoMapTypeId = "~effect/Layer/MemoMap";
const makeMemoMapEntry = (memoMap, layer) => {
	const entry = {
		observers: 0,
		deferred: makeUnsafe$1(),
		scope: makeUnsafe(),
		finalizer: (exit) => suspend$1(() => {
			if (--entry.observers > 0) return void_$2;
			memoMap.map.delete(layer);
			return close(entry.scope, exit);
		})
	};
	return entry;
};
const memoMapObserve = (entry, scope) => {
	if (scope.state._tag === "Closed") return false;
	entry.observers++;
	scopeAddFinalizerUnsafe(scope, {}, entry.finalizer);
	return true;
};
/**
* Returns `true` if the specified value is a `Layer`, `false` otherwise.
*
* **Example** (Checking whether a value is a layer)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const dbLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
* })
* const notALayer = { someProperty: "value" }
*
* Layer.isLayer(dbLayer) // => true
* Layer.isLayer(notALayer) // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isLayer = (u) => hasProperty(u, TypeId$5);
const LayerProto = {
	[TypeId$5]: {
		_ROut: identity,
		_E: identity,
		_RIn: identity
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const fromBuildUnsafe = (build) => {
	const self = Object.create(LayerProto);
	self.build = build;
	return self;
};
/**
* Constructs a `Layer` from a function that uses a `MemoMap` and `Scope` to
* build the layer.
*
* **Details**
*
* The function receives a `MemoMap` for memoization and a `Scope` for resource management.
* A child scope is created, and if the build fails, the child scope is closed.
*
* **Example** (Constructing a layer from a build function)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const databaseLayer = Layer.fromBuild(() =>
*   Effect.sync(() =>
*     Context.make(Database, {
*       query: (sql: string) => Effect.succeed("result")
*     })
*   )
* )
*
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, databaseLayer)) // => "result"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromBuild = (build) => fromBuildUnsafe((memoMap, scope) => {
	const layerScope = forkUnsafe(scope);
	return onExit$1(build(memoMap, layerScope), (exit) => exit._tag === "Failure" ? close(layerScope, exit) : void_$2);
});
/**
* Constructs a `Layer` from a function that uses a `MemoMap` and `Scope` to
* build the layer, with automatic memoization.
*
* **Details**
*
* This is similar to `fromBuild` but provides automatic memoization of the layer construction.
* The layer will be memoized based on the provided `MemoMap`.
*
* **Example** (Memoizing layer construction)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const databaseLayer = Layer.fromBuildMemo(() =>
*   Effect.sync(() =>
*     Context.make(Database, {
*       query: (sql: string) => Effect.succeed("result")
*     })
*   )
* )
*
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, databaseLayer)) // => "result"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromBuildMemo = (build) => {
	const self = fromBuild((memoMap, scope) => memoMap.getOrElseMemoize(self, scope, build));
	return self;
};
var MemoMapImpl = class {
	get [MemoMapTypeId]() {
		return MemoMapTypeId;
	}
	parent;
	fresh;
	constructor(parent, fresh) {
		this.parent = parent;
		this.fresh = fresh;
	}
	map = /*#__PURE__*/ new Map();
	get(layer, scope) {
		const local = this.map.get(layer);
		if (local) {
			memoMapObserve(local, scope);
			return local.deferred.effect ?? _await(local.deferred);
		}
		if (this.fresh?.has(layer)) return void 0;
		return this.parent?.get(layer, scope);
	}
	getOrElseMemoize(layer, scope, build) {
		return suspend$1(() => {
			let deferred;
			return onExitPrimitive$1(suspend$1(() => {
				const existing = this.get(layer, scope);
				if (existing) return existing;
				const entry = makeMemoMapEntry(this, layer);
				if (!memoMapObserve(entry, scope)) return build(this, scope);
				deferred = entry.deferred;
				this.map.set(layer, entry);
				return build(this, entry.scope);
			}), (exit) => {
				if (deferred) doneUnsafe(deferred, exit);
			});
		});
	}
};
/**
* Constructs a `MemoMap` synchronously so it can be used to build additional layers.
*
* **Example** (Creating a memo map unsafely)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* // Create a memo map for manual layer building
* const program = Effect.gen(function*() {
*   const memoMap = Layer.makeMemoMapUnsafe()
*   const scope = yield* Effect.scope
*
*   const dbLayer = Layer.succeed(Database, {
*     query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
*   })
*   const context = yield* Layer.buildWithMemoMap(dbLayer, memoMap, scope)
*
*   return Context.get(context, Database)
* })
*
* const database = Effect.runSync(Effect.scoped(program))
* Effect.runSync(database.query("SELECT 1")) // => "result"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeMemoMapUnsafe = () => new MemoMapImpl();
/**
* Constructs a child `MemoMap` synchronously, allowing it to reuse layers
* already memoized in the parent while isolating any new layer allocations to
* the child map.
*
* **When to use**
*
* Use to synchronously fork a memo map for manual layer building when child
* builds should see parent memoized layers without writing newly built layers
* back to the parent.
*
* **Details**
*
* Layers listed in the `fresh` option (since 4.2.0) are never looked up in the
* parent. Each is built again the first time the child uses it, then memoized
* in the child.
*
* @see {@link forkMemoMap} for allocating the child memo map inside `Effect`
* @see {@link makeMemoMapUnsafe} for creating a root memo map without a parent
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const forkMemoMapUnsafe = (parent, options) => new MemoMapImpl(parent, options?.fresh ? new Set(options.fresh) : void 0);
/**
* Context service for the current `MemoMap` used in layer construction.
*
* **When to use**
*
* Use when building custom layer operations that need to access the current
* memoization map from the fiber context.
*
* **Details**
*
* This service wraps a `MemoMap` as a `Context.Service`, making it available
* for dependency injection during layer construction.
*
* @see {@link MemoMap} the memoization map type wrapped by this service
*
* @stability stable
* @category services
* @since 3.13.0
*/
var CurrentMemoMap = class CurrentMemoMap extends (/*#__PURE__*/ Service()("effect/Layer/CurrentMemoMap")) {
	static forkOrCreate(self, options) {
		const current = getOrUndefined$1(self, CurrentMemoMap);
		return current ? forkMemoMapUnsafe(current, options) : makeMemoMapUnsafe();
	}
};
/**
* Builds a layer into an `Effect` value, using the specified `MemoMap` to memoize
* the layer construction.
*
* **Example** (Building layers with an explicit memo map)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* const logs: Array<string> = []
*
* // Build layers with explicit memoization control
* const program = Effect.gen(function*() {
*   const memoMap = yield* Layer.makeMemoMap
*   const scope = yield* Effect.scope
*
*   // Build database layer with memoization
*   const dbLayer = Layer.succeed(Database, {
*     query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
*   })
*   const dbContext = yield* Layer.buildWithMemoMap(dbLayer, memoMap, scope)
*
*   // Build logger layer with same memoization (reuses memo if same layer)
*   const loggerLayer = Layer.succeed(Logger, {
*     log: Effect.fn("Logger.log")((msg: string) => Effect.sync(() => logs.push(msg)))
*   })
*   const loggerContext = yield* Layer.buildWithMemoMap(
*     loggerLayer,
*     memoMap,
*     scope
*   )
*
*   return {
*     database: Context.get(dbContext, Database),
*     logger: Context.get(loggerContext, Logger)
*   }
* })
*
* const services = Effect.runSync(Effect.scoped(program))
* Effect.runSync(services.logger.log("ready"))
* logs // => ["ready"]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const buildWithMemoMap = /*#__PURE__*/ dual(3, (self, memoMap, scope) => provideService$1(map$2(suspend$1(() => self.build(memoMap, scope)), add(CurrentMemoMap, memoMap)), CurrentMemoMap, memoMap));
/**
* Builds a layer into a scoped value.
*
* **Example** (Building a layer into a context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* // Build a layer to get its services
* const program = Effect.gen(function*() {
*   const dbLayer = Layer.succeed(Database, {
*     query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
*   })
*
*   // Build the layer into Context - automatically manages scope and memoization
*   const context = yield* Layer.build(dbLayer)
*
*   // Extract the specific service from the built layer
*   const database = Context.get(context, Database)
*
*   return yield* database.query("SELECT * FROM users")
* })
*
* Effect.runSync(Effect.scoped(program)) // => "result"
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const build = (self) => withFiber$1((fiber) => buildWithMemoMap(self, CurrentMemoMap.forkOrCreate(fiber.context), getUnsafe(fiber.context, Scope)));
/**
* Builds a layer using an explicit scope.
*
* **When to use**
*
* Use to control the lifetime of layer resources with a scope supplied by the
* caller.
*
* **Details**
*
* Resources created by the layer are released when the supplied scope is
* closed, unless a resource extends its own scope.
*
* **Example** (Building a layer with an explicit scope)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer, Scope } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const logs: Array<string> = []
*
* // Build a layer with explicit scope control
* const program = Effect.gen(function*() {
*   const scope = yield* Effect.scope
*
*   const dbLayer = Layer.effect(Database, Effect.gen(function*() {
*     logs.push("Initializing database...")
*     yield* Scope.addFinalizer(
*       scope,
*       Effect.sync(() => logs.push("Database closed"))
*     )
*     return { query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`Result: ${sql}`)) }
*   }))
*
*   // Build with specific scope - resources tied to this scope
*   const context = yield* Layer.buildWithScope(dbLayer, scope)
*   const database = Context.get(context, Database)
*
*   return yield* database.query("SELECT * FROM users")
*   // Database will be closed when scope is closed
* })
*
* Effect.runSync(Effect.scoped(program)) // => "Result: SELECT * FROM users"
* logs // => ["Initializing database...", "Database closed"]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const buildWithScope = /*#__PURE__*/ dual(2, (self, scope) => withFiber$1((fiber) => buildWithMemoMap(self, CurrentMemoMap.forkOrCreate(fiber.context), scope)));
/**
* Constructs a layer that provides a single service from an already available
* value.
*
* **When to use**
*
* Use when you need a `Layer` that provides a service from an already
* constructed implementation without effectful acquisition.
*
* **Example** (Creating a layer from a service implementation)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const DatabaseLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`Query result: ${sql}`))
* })
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, DatabaseLayer)) // => "Query result: SELECT 1"
* ```
*
* @see {@link sync} for constructing layers from lazy values
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeed$1 = function() {
	if (arguments.length === 1) return (resource) => succeedContext(make$4(arguments[0], resource));
	return succeedContext(make$4(arguments[0], arguments[1]));
};
/**
* Constructs a layer that provides all services in an already available
* `Context`.
*
* **When to use**
*
* Use when you need a `Layer` built from an existing `Context`, including when
* you need to provide multiple services at once.
*
* **Details**
*
* This is a more general version of `succeed` that allows you to provide
* multiple services at once through a `Context`.
*
* **Example** (Providing multiple services from a context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* const logs: Array<string> = []
* const context = Context.make(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
* }).pipe(
*   Context.add(Logger, {
*     log: (msg: string) => Effect.sync(() => logs.push(msg))
*   })
* )
*
* const layer = Layer.succeedContext(context)
* const program = Logger.use((logger) => logger.log("ready"))
* Effect.runSync(Effect.provide(program, layer))
* logs // => ["ready"]
* ```
*
* @see {@link succeed} for providing a single service from a value
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeedContext = (context) => fromBuildUnsafe(constant(succeed$4(context)));
/**
* An empty layer that provides no services, cannot fail, has no requirements,
* and performs no construction or finalization work.
*
* **When to use**
*
* Use as the no-op branch when conditionally composing layers.
*
* **Example** (Disabling optional lifecycle work)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer, Option } from "effect"
*
* const Service = Context.Service<string>("Service")
* const context = Effect.runSync(Effect.scoped(Layer.build(Layer.empty)))
* Context.getOption(context, Service) // => Option.none()
* ```
*
* @see {@link effectDiscard} for running an effect while providing no services
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const empty$1 = /*#__PURE__*/ succeedContext(/*#__PURE__*/ empty$3());
/**
* Constructs a layer lazily that provides a single service.
*
* **When to use**
*
* Use when you need a `Layer` that provides one service whose value is created
* synchronously, but creation should be deferred until the layer is built.
*
* **Details**
*
* This is a lazy version of `succeed` where the service value is computed
* synchronously only when the layer is built.
*
* **Example** (Lazily providing a service)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const layer = Layer.sync(Database, () => ({
*   query: (sql: string) => Effect.succeed(`Query: ${sql}`)
* }))
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, layer)) // => "Query: SELECT 1"
* ```
*
* @see {@link succeed} for constructing layers from static values
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const sync$1 = function() {
	if (arguments.length === 1) return (evaluate) => syncContext(() => make$4(arguments[0], evaluate()));
	return syncContext(() => make$4(arguments[0], arguments[1]()));
};
/**
* Constructs a layer lazily that provides all services in a `Context`.
*
* **When to use**
*
* Use when you need a `Layer` that creates multiple services synchronously but
* defers that work until the layer is built.
*
* **Details**
*
* This is a lazy version of `succeedContext` where the `Context` is computed
* synchronously only when the layer is built.
*
* **Example** (Lazily providing a context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const layer = Layer.syncContext(() =>
*   Context.make(Database, {
*     query: (sql: string) => Effect.succeed(`Query: ${sql}`)
*   })
* )
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, layer)) // => "Query: SELECT 1"
* ```
*
* @see {@link sync} for lazily providing a single service
* @see {@link succeedContext} for providing an already available context
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const syncContext = (evaluate) => fromBuildMemo(constant(sync$2(evaluate)));
/**
* Constructs a layer from an effect that produces a single service.
*
* **When to use**
*
* Use when you need to construct a `Layer`-provided service with an `Effect`,
* dependencies, or scoped resource acquisition.
*
* **Details**
*
* This allows you to create a `Layer` from an `Effect` that produces a service.
* The `Effect` is executed in the scope of the layer, allowing for proper
* resource management.
*
* **Example** (Creating a layer from an effect)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const layer = Layer.effect(Database,
*   Effect.sync(() => ({
*     query: (sql: string) => Effect.succeed(`Query: ${sql}`)
*   }))
* )
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, layer)) // => "Query: SELECT 1"
* ```
*
* @see {@link effectContext} for effectfully providing multiple services
* @see {@link effectDiscard} for running construction work without providing services
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const effect = function() {
	if (arguments.length === 1) return (effect) => effectImpl(arguments[0], effect);
	return effectImpl(arguments[0], arguments[1]);
};
const effectImpl = (service, effect) => effectContext(map$2(effect, (value) => make$4(service, value)));
/**
* Constructs a layer from an effect that produces all services in a `Context`.
*
* **When to use**
*
* Use when you need a `Layer` that effectfully constructs a `Context` with
* multiple services.
*
* **Details**
*
* This allows you to create a `Layer` from an effectful computation that
* returns multiple services. The `Effect` is executed in the scope of the
* layer.
*
* **Example** (Creating a layer from an effectful context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<
*   Database,
*   { readonly query: (sql: string) => Effect.Effect<string> }
* >()("Database") {}
*
* const layer = Layer.effectContext(
*   Effect.succeed(Context.make(Database, {
*     query: (sql: string) => Effect.succeed(`Query: ${sql}`)
*   }))
* )
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, layer)) // => "Query: SELECT 1"
* ```
*
* @see {@link effect} for effectfully providing a single service
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const effectContext = (effect) => fromBuildMemo((_, scope) => provide$3(effect, scope));
/**
* Constructs a layer from an effect, discarding its value and providing no
* services.
*
* **When to use**
*
* Use when layer construction should run an Effect for its side effects while providing no
* services.
*
* **Example** (Running an effect during layer construction)
*
* ```ts import.meta.vitest
* import { Effect, Layer } from "effect"
*
* const logs: Array<string> = []
* const initLayer = Layer.effectDiscard(
*   Effect.sync(() => {
*     logs.push("Initializing application...")
*   })
* )
* Effect.runSync(Effect.scoped(Layer.build(initLayer)))
* logs // => ["Initializing application..."]
* ```
*
* @see {@link empty} for a no-op layer that performs no construction work
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const effectDiscard = (effect) => effectContext(as$1(effect, empty$3()));
const unwrapKey = /*#__PURE__*/ Service("effect/Layer/unwrap");
/**
* Unwraps a `Layer` from an `Effect`, flattening the nested structure.
*
* **When to use**
*
* Use when you have an `Effect` that produces a `Layer` and you want to
* use that layer directly.
*
* **Details**
*
* The resulting Layer will have the combined error and dependency types from
* both the outer Effect and the inner Layer.
*
* **Example** (Unwrapping an effectful layer)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const layerEffect = Effect.succeed(
*   Layer.succeed(Database, { query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result")) })
* )
*
* const unwrappedLayer = Layer.unwrap(layerEffect)
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, unwrappedLayer)) // => "result"
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const unwrap = (self) => flatMap$1(effect(unwrapKey)(self), get$1(unwrapKey));
const mergeAllEffect = (layers, memoMap, scope) => {
	const parentScope = forkUnsafe(scope, "parallel");
	return forEach$1(layers, (layer) => layer.build(memoMap, forkUnsafe(parentScope, "sequential")), { concurrency: layers.length }).pipe(map$2((context) => mergeAll$1(...context)));
};
/**
* Combines all the provided layers concurrently, creating a new layer with
* merged input, error, and output types.
*
* **When to use**
*
* Use when you need to combine multiple independent layers.
*
* **Details**
*
* All layers are built concurrently, and their outputs are merged into a single layer.
*
* If multiple merged layers depend on the same layer value, that dependency is
* shared by default. Reuse a named layer value when you want services to share
* the same resource, such as one database pool.
*
* **Example** (Merging independent layers)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* const dbLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
* })
* const logs: Array<string> = []
* const loggerLayer = Layer.succeed(Logger, {
*   log: Effect.fn("Logger.log")((msg: string) => Effect.sync(() => logs.push(msg)))
* })
*
* const mergedLayer = Layer.mergeAll(dbLayer, loggerLayer)
* const program = Logger.use((logger) => logger.log("ready"))
* Effect.runSync(Effect.provide(program, mergedLayer))
* logs // => ["ready"]
* ```
*
* @see {@link merge} for merging one layer with another layer or array
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const mergeAll = (...layers) => fromBuildMemo((memoMap, scope) => mergeAllEffect(layers, memoMap, scope));
/**
* Merges this layer with another layer concurrently, producing a new layer with
* combined input, error, and output types.
*
* **When to use**
*
* Use to combine an existing `Layer` with another `Layer` or an array of
* layers while preserving pipeline style.
*
* **Details**
*
* This is a binary version of `mergeAll` that merges exactly two layers or one
* layer with an array of layers. The layers are built concurrently and their
* outputs are combined.
*
* **Example** (Merging two layers)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* const dbLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed("result"))
* })
* const loggerLayer = Layer.succeed(Logger, {
*   log: Effect.fn("Logger.log")((_msg: string) => Effect.void)
* })
*
* const mergedLayer = Layer.merge(dbLayer, loggerLayer)
* const program = Database.use((database) => database.query("SELECT 1"))
* Effect.runSync(Effect.provide(program, mergedLayer)) // => "result"
* ```
*
* @see {@link mergeAll} for merging several layers at once
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const merge = /*#__PURE__*/ dual(2, (self, that) => mergeAll(self, ...Array.isArray(that) ? that : [that]));
const provideWith = (self, that, f) => fromBuildMemo((memoMap, scope) => flatMap$2(Array.isArray(that) ? mergeAllEffect(that, memoMap, scope) : that.build(memoMap, scope), (context) => self.build(memoMap, scope).pipe(provideContext$1(context), map$2((merged) => f(merged, context)))));
/**
* Feeds the output services of the dependency layer into the requirements of
* this layer, returning a layer that only provides the services from this layer.
*
* **When to use**
*
* Use when you need to hide an implementation dependency layer from callers.
*
* **Details**
*
* In `serviceLayer.pipe(Layer.provide(dependencyLayer))`, the dependency layer is
* built first and is used to satisfy the requirements of `serviceLayer`.
*
* **Example** (Providing layer dependencies)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class UserService extends Context.Service<UserService, {
*   readonly getUser: (id: string) => Effect.Effect<{
*     id: string
*     name: string
*   }>
* }>()("UserService") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* // Create dependency layers
* const databaseLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`DB: ${sql}`))
* })
*
* const logs: Array<string> = []
* const loggerLayer = Layer.succeed(Logger, {
*   log: Effect.fn("Logger.log")((msg: string) => Effect.sync(() => logs.push(`[LOG] ${msg}`)))
* })
*
* // UserService depends on Database and Logger
* const userServiceLayer = Layer.effect(UserService, Effect.gen(function*() {
*   const database = yield* Database
*   const logger = yield* Logger
*
*   return {
*     getUser: Effect.fn("UserService.getUser")(function*(id: string) {
*         yield* logger.log(`Looking up user ${id}`)
*         const result = yield* database.query(
*           `SELECT * FROM users WHERE id = ${id}`
*         )
*         return { id, name: result }
*       })
*   }
* }))
*
* // Provide dependencies to UserService layer
* const userServiceWithDependencies = userServiceLayer.pipe(
*   Layer.provide(Layer.mergeAll(databaseLayer, loggerLayer))
* )
*
* // Now UserService layer has no dependencies
* const program = Effect.gen(function*() {
*   const userService = yield* UserService
*   return yield* userService.getUser("123")
* }).pipe(
*   Effect.provide(userServiceWithDependencies)
* )
* Effect.runSync(program) // => { id: "123", name: "DB: SELECT * FROM users WHERE id = 123" }
* logs // => ["[LOG] Looking up user 123"]
* ```
*
* @see {@link provideMerge} for retaining the dependency services
*
* @stability stable
* @category providing services
* @since 2.0.0
*/
const provide$2 = /*#__PURE__*/ dual(2, (self, that) => provideWith(self, that, identity));
/**
* Feeds the output services of the dependency layer into the requirements of
* this layer, returning a layer that provides both sets of services.
*
* **When to use**
*
* Use when you need to compose `Layer`s while keeping both the constructed
* service and the dependency used to build it available.
*
* **Details**
*
* Prefer {@link provide} when the dependency should stay private.
*
* **Example** (Providing dependencies while retaining services)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* class UserService extends Context.Service<UserService, {
*   readonly getUser: (id: string) => Effect.Effect<{
*     id: string
*     name: string
*   }>
* }>()("UserService") {}
*
* // Create dependency layers
* const databaseLayer = Layer.succeed(Database, {
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`DB: ${sql}`))
* })
*
* const logs: Array<string> = []
* const loggerLayer = Layer.succeed(Logger, {
*   log: Effect.fn("Logger.log")((msg: string) => Effect.sync(() => logs.push(`[LOG] ${msg}`)))
* })
*
* // UserService depends on Database and Logger
* const userServiceLayer = Layer.effect(UserService, Effect.gen(function*() {
*   const database = yield* Database
*   const logger = yield* Logger
*
*   return {
*     getUser: Effect.fn("UserService.getUser")(function*(id: string) {
*         yield* logger.log(`Looking up user ${id}`)
*         const result = yield* database.query(
*           `SELECT * FROM users WHERE id = ${id}`
*         )
*         return { id, name: result }
*       })
*   }
* }))
*
* // Provide dependencies and merge all services together
* const allServicesLayer = userServiceLayer.pipe(
*   Layer.provideMerge(Layer.mergeAll(databaseLayer, loggerLayer))
* )
*
* // Now the resulting layer provides UserService, Database, AND Logger
* const program = Effect.gen(function*() {
*   const userService = yield* UserService
*   const logger = yield* Logger // Still available!
*   const database = yield* Database // Still available!
*
*   const user = yield* userService.getUser("123")
*   yield* logger.log(`Found user: ${user.name}`)
*
*   return user
* }).pipe(
*   Effect.provide(allServicesLayer)
* )
* Effect.runSync(program) // => { id: "123", name: "DB: SELECT * FROM users WHERE id = 123" }
* logs // => ["[LOG] Looking up user 123", "[LOG] Found user: DB: SELECT * FROM users WHERE id = 123"]
* ```
*
* @see {@link provide} for keeping dependency services private
*
* @stability stable
* @category providing services
* @since 2.0.0
*/
const provideMerge = /*#__PURE__*/ dual(2, (self, that) => provideWith(self, that, (self, that) => merge$2(that, self)));
/**
* Constructs a layer dynamically based on the output of this layer.
*
* **Example** (Creating services from layer output)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* class Config extends Context.Service<Config, {
*   readonly dbUrl: string
*   readonly logLevel: string
* }>()("Config") {}
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* class Logger extends Context.Service<Logger, {
*   readonly log: (msg: string) => Effect.Effect<void>
* }>()("Logger") {}
*
* const logs: Array<string> = []
*
* // Base config layer
* const configLayer = Layer.succeed(Config, {
*   dbUrl: "postgres://localhost:5432/mydb",
*   logLevel: "debug"
* })
*
* // Dynamically create services based on config
* const dynamicServiceLayer = configLayer.pipe(
*   Layer.flatMap((context) => {
*     const config = Context.get(context, Config)
*
*     // Create database layer based on config
*     const dbLayer = Layer.succeed(Database, {
*       query: Effect.fn("Database.query")((sql: string) =>
*         Effect.succeed(
*           `Querying ${config.dbUrl}: ${sql}`
*         ))
*     })
*
*     // Create logger layer based on config
*     const loggerLayer = Layer.succeed(Logger, {
*       log: Effect.fn("Logger.log")((msg: string) =>
*         config.logLevel === "debug"
*           ? Effect.sync(() => logs.push(`[DEBUG] ${msg}`))
*           : Effect.sync(() => logs.push(msg))
*       )
*     })
*
*     // Return combined layer
*     return Layer.mergeAll(dbLayer, loggerLayer)
*   })
* )
*
* // Use the dynamic services
* const program = Effect.gen(function*() {
*   const database = yield* Database
*   const logger = yield* Logger
*
*   yield* logger.log("Starting database query")
*   const result = yield* database.query("SELECT * FROM users")
*
*   return result
* }).pipe(
*   Effect.provide(dynamicServiceLayer)
* )
* Effect.runSync(program) // => "Querying postgres://localhost:5432/mydb: SELECT * FROM users"
* logs // => ["[DEBUG] Starting database query"]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatMap$1 = /*#__PURE__*/ dual(2, (self, f) => fromBuild((memoMap, scope) => flatMap$2(self.build(memoMap, scope), (context) => f(context).build(memoMap, scope))));
/**
* Recovers from any failure cause by switching to another layer.
*
* **When to use**
*
* Use when you need `Layer` recovery to inspect more than the typed error,
* such as defects or interruption information.
*
* **Details**
*
* The handler receives the full `Cause` of the failed layer, including typed
* errors, unexpected defects, and interruption information, and returns the
* fallback layer to build instead. Finalizers for resources acquired by the
* failed layer are still run before the fallback layer is acquired.
*
* **Example** (Recovering from layer failures by cause)
*
* ```ts import.meta.vitest
* import { Context, Data, Effect, Layer } from "effect"
*
* class DatabaseError extends Data.TaggedError("DatabaseError")<{
*   message: string
* }> {}
*
* class Database extends Context.Service<Database, {
*   readonly query: (sql: string) => Effect.Effect<string>
* }>()("Database") {}
*
* const primaryDatabaseLayer = Layer.effect(Database,
*   Effect.fail(new DatabaseError({ message: "Primary DB unreachable" }))
* )
*
* const databaseWithFallback = primaryDatabaseLayer.pipe(
*   Layer.catchCause(() => {
*     return Layer.succeed(Database, {
*       query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`Memory: ${sql}`))
*     })
*   })
* )
*
* const program = Effect.gen(function*() {
*   const database = yield* Database
*   return yield* database.query("SELECT * FROM users")
* }).pipe(
*   Effect.provide(databaseWithFallback)
* )
*
* await Effect.runPromise(program) // => "Memory: SELECT * FROM users"
* ```
*
* @see {@link catchTag} for recovering from specific tagged errors
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchCause$1 = /*#__PURE__*/ dual(2, (self, onError) => fromBuildUnsafe((memoMap, scope) => catchCause$2(self.build(memoMap, scope), (cause) => onError(cause).build(memoMap, scope))));
/**
* Creates a fresh version of this layer that will not be shared.
*
* **When to use**
*
* Use when you need two parts of an application to receive separate instances
* of a resource, such as two independent client sessions.
*
* **Gotchas**
*
* Do not use it just to work around confusing composition. By default, sharing
* the same layer value is usually the desired behavior.
*
* **Example** (Creating non-shared layer instances)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer, Ref } from "effect"
*
* class Counter extends Context.Service<Counter, {
*   readonly id: number
* }>()("Counter") {}
*
* class Left extends Context.Service<Left, {
*   readonly counterId: number
* }>()("Left") {}
*
* class Right extends Context.Service<Right, {
*   readonly counterId: number
* }>()("Right") {}
*
* const leftLayer = Layer.effect(Left, Effect.gen(function*() {
*   const counter = yield* Counter
*   return { counterId: counter.id }
* }))
*
* const rightLayer = Layer.effect(Right, Effect.gen(function*() {
*   const counter = yield* Counter
*   return { counterId: counter.id }
* }))
*
* const compareIds = Effect.gen(function*() {
*   const left = yield* Left
*   const right = yield* Right
*   return left.counterId === right.counterId
* })
*
* const program = Effect.gen(function*() {
*   const nextId = yield* Ref.make(0)
*
*   const counterLayer = Layer.effect(Counter, Effect.gen(function*() {
*     const id = yield* Ref.updateAndGet(nextId, (n) => n + 1)
*     return { id }
*   }))
*
*   const shared = Layer.merge(
*     Layer.provide(leftLayer, counterLayer),
*     Layer.provide(rightLayer, counterLayer)
*   )
*
*   const sharedResult = yield* Effect.provide(compareIds, shared)
*
*   const freshCounterLayer = Layer.fresh(counterLayer)
*   const fresh = Layer.merge(
*     Layer.provide(leftLayer, freshCounterLayer),
*     Layer.provide(rightLayer, freshCounterLayer)
*   )
*
*   const freshResult = yield* Effect.provide(compareIds, fresh)
*
*   return { shared: sharedResult, fresh: freshResult }
* })
*
* await Effect.runPromise(program) // => { shared: true, fresh: false }
* ```
*
* @stability stable
* @category layers
* @since 2.0.0
*/
const fresh = (self) => fromBuildUnsafe((_, scope) => self.build(makeMemoMapUnsafe(), scope));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Pull.js
/**
* Models one low-level pull step for stream-like consumers.
*
* A `Pull<A, E, Done, R>` is an `Effect` that can produce one `A`, fail with an
* ordinary error `E`, or signal end-of-input with `Cause.Done<Done>`. The
* separate done signal lets low-level consumers distinguish normal completion
* from failure. This module includes type extractors and helpers for detecting,
* filtering, catching, converting, and matching done signals separately from
* ordinary failures.
*
* @stability stable
* @since 4.0.0
*/
/**
* Handles `Cause.Done` failures in an effect while leaving ordinary failures
* in the error channel.
*
* **When to use**
*
* Use to recover from a `Cause.Done` completion signal in an effect, such as
* turning a pull leftover value into a successful recovery effect while
* preserving ordinary failures.
*
* **Details**
*
* The handler receives the done leftover value and may recover with a new
* effect. Non-done errors are preserved.
*
* @see {@link matchEffect} for handling success, ordinary failure, and done outcomes explicitly
* @see {@link filterDoneLeftover} for extracting a done leftover from an existing `Cause`
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchDone = /*#__PURE__*/ dual(2, (effect, f) => catchCauseFilter$1(effect, filterDoneLeftover, (l) => f(l)));
/**
* Checks whether a Cause contains any done errors.
*
* **When to use**
*
* Use when you need to test whether a pull failure cause represents normal
* completion and only need a boolean result.
*
* @see {@link isDoneFailure} for checking a single `Cause.Reason`
* @see {@link filterDone} for extracting the `Cause.Done` value from a `Cause`
* @see {@link filterNoDone} for selecting causes with no done failures
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isDoneCause = (cause) => cause.reasons.some(isDoneFailure);
/**
* Checks whether a `Cause.Reason` is a `Fail` reason whose error is a
* `Cause.Done` signal.
*
* **When to use**
*
* Use when you need to identify done completion reasons while traversing
* `cause.reasons`, before handling ordinary failures.
*
* @see {@link isDoneCause} for checking an entire `Cause` for any done reason
* @see {@link filterDone} for extracting the `Cause.Done` value from a `Cause`
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isDoneFailure = (failure) => failure._tag === "Fail" && isDone$1(failure.error);
/**
* Finds a `Cause.Done` failure in a `Cause`.
*
* **When to use**
*
* Use to separate `Cause.Done` completion from ordinary causes while preserving
* the typed done value.
*
* **Details**
*
* Returns a successful `Result` with the `Cause.Done` value when the cause
* contains a done signal and no other failures besides interruptions. When the
* done signal was merged with a real failure (for example a failing
* finalizer), the `Result` fails with the remaining cause, stripped of the
* done signal. Without a done signal the `Result` fails with the original
* cause.
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const filterDone = (cause) => {
	let done;
	let hasFailure = false;
	for (const reason of cause.reasons) if (isDoneFailure(reason)) done ??= reason.error;
	else if (reason._tag !== "Interrupt") hasFailure = true;
	if (done === void 0) return fail$5(cause);
	return hasFailure ? fail$5(fromReasons(cause.reasons.filter((reason) => !isDoneFailure(reason)))) : succeed$5(done);
};
/**
* Filters a Cause to extract the leftover value from done errors.
*
* **When to use**
*
* Use to extract only the leftover value carried by a `Cause.Done` completion
* signal.
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const filterDoneLeftover = (cause) => {
	const done = filterDone(cause);
	return isFailure$3(done) ? done : succeed$5(done.success.value);
};
/**
* Converts a `Cause` into an `Exit`, treating `Cause.Done` as successful
* completion.
*
* **When to use**
*
* Use to produce an `Exit` for finalizing a low-level pull workflow when a
* `Cause.Done` signal should be treated as success and any remaining cause
* should fail.
*
* **Details**
*
* If the done signal is the only failure in the cause, its leftover becomes
* the successful value. Otherwise the non-done cause becomes the failure
* cause.
*
* @see {@link filterDone} for extracting the done signal without converting the cause to an `Exit`
* @see {@link matchEffect} for handling `Pull` success, failure, and done outcomes directly
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const doneExitFromCause = (cause) => {
	const halt = filterDone(cause);
	return !isFailure$3(halt) ? succeed$3(halt.success.value) : failCause$2(halt.failure);
};
/**
* Pattern matches on a Pull, handling success, failure, and done cases.
*
* **When to use**
*
* Use to handle all three `Pull` outcomes with effectful handlers.
*
* **Example** (Matching Pull outcomes)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Pull } from "effect"
*
* const pull = Cause.done("stream ended")
*
* const result = Pull.matchEffect(pull, {
*   onSuccess: (value) => Effect.succeed(`Got value: ${value}`),
*   onFailure: (cause) => Effect.succeed(`Got error: ${cause}`),
*   onDone: (leftover) => Effect.succeed(`Stream halted with: ${leftover}`)
* })
*
* await Effect.runPromise(result) // => "Stream halted with: stream ended"
* ```
*
* @stability stable
* @category pattern matching
* @since 4.0.0
*/
const matchEffect$1 = /*#__PURE__*/ dual(2, (self, options) => matchCauseEffect$1(self, {
	onSuccess: options.onSuccess,
	onFailure: (cause) => {
		const halt = filterDone(cause);
		return !isFailure$3(halt) ? options.onDone(halt.success.value) : options.onFailure(halt.failure);
	}
}));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Schedule.js
const TypeId$4 = "~effect/Schedule";
/**
* Context reference containing metadata for the currently running schedule step.
*
* **Details**
*
* Repeat, retry, stream, and channel scheduling operations provide this service
* to effects run between schedule steps. The default value contains undefined
* input and output values, zero duration, and zeroed timing fields before any
* schedule step has produced metadata.
*
* @stability stable
* @category services
* @since 4.0.0
*/
const CurrentMetadata$1 = /*#__PURE__*/ Reference("effect/Schedule/CurrentMetadata", { defaultValue: /*#__PURE__*/ constant({
	input: void 0,
	output: void 0,
	duration: zero,
	attempt: 0,
	start: 0,
	now: 0,
	elapsed: 0,
	elapsedSincePrevious: 0
}) });
const ScheduleProto = {
	[TypeId$4]: {
		_Out: identity,
		_In: identity,
		_Env: identity
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Type guard that checks if a value is a Schedule.
*
* **Example** (Checking for schedules)
*
* ```ts import.meta.vitest
* import { Schedule } from "effect"
*
* const schedule = Schedule.exponential("100 millis")
* const notSchedule = { foo: "bar" }
*
* Schedule.isSchedule(schedule) // => true
* Schedule.isSchedule(notSchedule) // => false
* Schedule.isSchedule(null) // => false
* Schedule.isSchedule(undefined) // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isSchedule = (u) => hasProperty(u, TypeId$4);
/**
* Creates a Schedule from a step function that returns a Pull.
*
* **Example** (Creating a custom schedule from a step function)
*
* ```ts import.meta.vitest
* import { Cause, Duration, Effect, Schedule } from "effect"
*
* const schedule = Schedule.fromStep(Effect.sync(() => {
*   let count = 0
*
*   return (_now: number, _input: string) => {
*     if (count >= 3) {
*       return Cause.done(count)
*     }
*     return Effect.succeed([count++, Duration.millis(100)] as [number, Duration.Duration])
*   }
* }))
*
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(schedule)
*   const [output] = yield* step(0, "input")
*   return output
* })
*
* await Effect.runPromise(program) // => 0
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromStep = (step) => {
	const self = Object.create(ScheduleProto);
	self.step = step;
	return self;
};
const metadataFn = () => {
	let n = 0;
	let previous;
	let start;
	return (now, input) => {
		if (start === void 0) start = now;
		const elapsed = now - start;
		const elapsedSincePrevious = previous === void 0 ? 0 : now - previous;
		previous = now;
		return {
			input,
			attempt: ++n,
			start,
			now,
			elapsed,
			elapsedSincePrevious
		};
	};
};
/**
* Creates a Schedule from a step function that receives metadata about the schedule's execution.
*
* **Example** (Creating a metadata-aware schedule)
*
* ```ts import.meta.vitest
* import { Cause, Duration, Effect, Schedule } from "effect"
*
* const firstThreeInputs = Schedule.fromStepWithMetadata(Effect.succeed((metadata: Schedule.InputMetadata<string>) => {
*   if (metadata.attempt > 3) {
*     return Cause.done("finished")
*   }
*
*   return Effect.succeed([
*     `attempt ${metadata.attempt}: ${metadata.input}`,
*     Duration.millis(250)
*   ] as [string, Duration.Duration])
* }))
*
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(firstThreeInputs)
*   const [output] = yield* step(0, "input")
*   return output
* })
*
* await Effect.runPromise(program) // => "attempt 1: input"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromStepWithMetadata = (step) => fromStep(map$2(step, (f) => {
	const meta = metadataFn();
	return (now, input) => f(meta(now, input));
}));
/**
* Extracts the step function from a Schedule.
*
* **Example** (Extracting a schedule step function)
*
* ```ts import.meta.vitest
* import { Duration, Effect, Schedule } from "effect"
*
* // Extract step function from an existing schedule
* const schedule = Schedule.exponential("100 millis").pipe(Schedule.upTo({ times: 3 }))
*
* const program = Effect.gen(function*() {
*   const stepFn = yield* Schedule.toStep(schedule)
*
*   // Use the step function directly for custom logic. The timestamp is
*   // supplied by the caller, so tests can pass a deterministic value.
*   const now = 0
*   return yield* stepFn(now, "input")
* })
*
* await Effect.runPromise(program) // => [Duration.millis(100), Duration.millis(100)]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const toStep = (schedule) => catchCause$2(schedule.step, (cause) => succeed$4(() => failCause$3(cause)));
/**
* Extracts a step function from a `Schedule` that sleeps for each computed
* delay and returns metadata for the completed step.
*
* **When to use**
*
* Use to drive a schedule manually while preserving the computed output,
* delay, input, attempt, and elapsed timing metadata for each step.
*
* **Details**
*
* The returned step reads the current time from `Clock` when invoked, calls the
* schedule step with that timestamp and input, sleeps for the returned
* duration, and then yields `Metadata`.
*
* @see {@link toStep} for manually supplying the timestamp and handling the returned delay yourself
* @see {@link toStepWithSleep} for the same automatic sleeping behavior when only the schedule output is needed
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const toStepWithMetadata = (schedule) => clockWith$1((clock) => map$2(toStep(schedule), (step) => {
	const metaFn = metadataFn();
	return (input) => suspend$1(() => {
		const now = clock.currentTimeMillisUnsafe();
		return flatMap$2(step(now, input), ([output, duration]) => {
			const meta = metaFn(now, input);
			meta.output = output;
			meta.duration = duration;
			return as$1(sleep$1(duration), meta);
		});
	});
}));
/**
* Returns a new `Schedule` that adds the delay computed by the specified
* effectful function to the next recurrence of the schedule.
*
* **Example** (Adding extra delay to a schedule)
*
* ```ts import.meta.vitest
* import { Duration, Effect, Schedule } from "effect"
*
* const schedule = Schedule.recurs(1).pipe(
*   Schedule.addDelay(() => Effect.succeed("25 millis"))
* )
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(schedule)
*   const [, delay] = yield* step(0, undefined)
*   return delay
* })
*
* await Effect.runPromise(program) // => Duration.millis(25)
* ```
*
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const addDelay = /*#__PURE__*/ dual(2, (self, f) => modifyDelay(self, (metadata) => map$2(f(metadata), (d) => sum(fromInputUnsafe(d), metadata.duration))));
/**
* Schedule that always recurs, but will wait a certain amount between
* repetitions, given by `base * factor.pow(n)`, where `n` is the number of
* repetitions so far. Returns the current duration between recurrences.
*
* **Example** (Retrying with exponential backoff)
*
* ```ts import.meta.vitest
* import { Duration, Effect, Schedule } from "effect"
*
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(Schedule.exponential("100 millis"))
*   return yield* step(0, undefined)
* })
*
* await Effect.runPromise(program) // => [Duration.millis(100), Duration.millis(100)]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const exponential = (base, factor = 2) => {
	const baseMillis = toMillis(fromInputUnsafe(base));
	return fromStepWithMetadata(succeed$4((meta) => {
		const duration = millis(baseMillis * Math.pow(factor, meta.attempt - 1));
		return succeed$4([duration, duration]);
	}));
};
/**
* Returns a new `Schedule` that modifies the delay of the next recurrence
* of the schedule using the specified effectful function.
*
* **Example** (Modifying delays from schedule metadata)
*
* ```ts import.meta.vitest
* import { Duration, Effect, Schedule } from "effect"
*
* const schedule = Schedule.spaced("10 millis").pipe(
*   Schedule.modifyDelay(({ duration }) => Effect.succeed(Duration.times(duration, 2)))
* )
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(schedule)
*   const [, delay] = yield* step(0, undefined)
*   return delay
* })
*
* await Effect.runPromise(program) // => Duration.millis(20)
* ```
*
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const modifyDelay = /*#__PURE__*/ dual(2, (self, f) => fromStep(map$2(toStep(self), (step) => {
	const meta = metadataFn();
	return (now, input) => flatMap$2(step(now, input), ([output, duration]) => map$2(f({
		...meta(now, input),
		output,
		duration
	}), (replacement) => [output, fromInputUnsafe(replacement)]));
})));
/**
* Returns a new `Schedule` that outputs the inputs of the specified schedule.
*
* **Example** (Passing inputs through as outputs)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
*
* const inputSchedule = Schedule.passthrough(
*   Schedule.exponential("100 millis").pipe(Schedule.upTo({ times: 3 }))
* )
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(inputSchedule)
*   const [output] = yield* step(0, "input")
*   return output
* })
*
* await Effect.runPromise(program) // => "input"
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const passthrough = (self) => fromStep(map$2(toStep(self), (step) => (now, input) => matchEffect$1(step(now, input), {
	onSuccess: (result) => succeed$4([input, result[1]]),
	onFailure: failCause$3,
	onDone: () => done$1(input)
})));
/**
* Returns a `Schedule` which can only be stepped the specified number of
* `times` before it terminates.
*
* **When to use**
*
* Use when you need a counter schedule with no additional delay.
*
* **Gotchas**
*
* `recurs(n)` counts schedule recurrences, not the first evaluation of the
* effect being repeated or retried. For retrying, this means one initial
* attempt plus at most `n` retries.
*
* **Example** (Limiting recurrences)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
* import { TestClock } from "effect/testing"
*
* const executions: Array<number> = []
* const program = Effect.sync(() => executions.push(executions.length + 1)).pipe(
*   Effect.repeat(Schedule.recurs(3)),
*   Effect.as(executions)
* )
*
* await Effect.runPromise(Effect.provide(program, TestClock.layer())) // => [1, 2, 3, 4]
* ```
*
* @see {@link upTo} for limiting an existing schedule
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const recurs = (times) => while_(forever$1, ({ attempt }) => succeed$4(attempt <= times));
/**
* Returns a schedule that recurs continuously, each repetition spaced the
* specified duration from the last run.
*
* **When to use**
*
* Use when each delay should start after the previous action completes.
*
* **Example** (Repeating with fixed spacing)
*
* ```ts import.meta.vitest
* import { Duration, Effect, Schedule } from "effect"
*
* const program = Effect.gen(function*() {
*   const step = yield* Schedule.toStep(Schedule.spaced("2 seconds"))
*   return yield* step(0, undefined)
* })
*
* await Effect.runPromise(program) // => [0, Duration.seconds(2)]
* ```
*
* @see {@link fixed} for recurrence aligned to a regular cadence
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const spaced = (duration) => {
	const decoded = fromInputUnsafe(duration);
	return fromStepWithMetadata(succeed$4((meta) => succeed$4([meta.attempt - 1, decoded])));
};
/**
* Returns a new `Schedule` that limits an existing schedule by elapsed
* duration, number of outputs, or both.
*
* **When to use**
*
* Use to bound an existing schedule while preserving its output and delay
* behavior. When both `duration` and `times` are specified, the schedule
* stops as soon as either limit is reached.
*
* **Gotchas**
*
* The `times` option limits schedule outputs. When used with repeat or retry,
* the effect is evaluated once before the schedule is stepped, so the total
* number of evaluations can be one greater than the configured number of
* outputs.
*
* The `duration` option is based on the elapsed time observed by the schedule
* step. Long-running effects can cause the duration limit to be detected on the
* following schedule step.
*
* **Example** (Limiting by duration and recurrence count)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
* import { TestClock } from "effect/testing"
*
* const executions: Array<number> = []
* const schedule = Schedule.forever.pipe(Schedule.upTo({ times: 2 }))
* const program = Effect.sync(() => executions.push(executions.length + 1)).pipe(
*   Effect.repeat(schedule),
*   Effect.as(executions)
* )
*
* await Effect.runPromise(Effect.provide(program, TestClock.layer())) // => [1, 2, 3]
* ```
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const upTo = /*#__PURE__*/ dual(2, (self, options) => {
	const duration = options.duration === void 0 ? void 0 : fromInputUnsafe(options.duration);
	return while_(self, ({ attempt, elapsed }) => succeed$4((options.times === void 0 || attempt <= options.times) && (duration === void 0 || isLessThanOrEqualTo(millis(elapsed), duration))));
});
const while_ = /*#__PURE__*/ dual(2, (self, predicate) => fromStep(map$2(toStep(self), (step) => {
	const meta = metadataFn();
	return (now, input) => flatMap$2(step(now, input), (result) => {
		const [output, duration] = result;
		const eff = predicate({
			...meta(now, input),
			output,
			duration
		});
		return flatMap$2(isEffect$1(eff) ? eff : succeed$4(eff), (check) => check ? succeed$4(result) : done$1(output));
	});
})));
/**
* Returns a new `Schedule` that will recur forever.
*
* **Details**
*
* The output of the schedule is the current count of its repetitions thus far
* (i.e. `0, 1, 2, ...`).
*
* **Example** (Repeating forever)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
* import { TestClock } from "effect/testing"
*
* const executions: Array<number> = []
* const schedule = Schedule.forever.pipe(Schedule.upTo({ times: 2 }))
* const program = Effect.sync(() => executions.push(executions.length + 1)).pipe(
*   Effect.repeat(schedule),
*   Effect.as(executions)
* )
*
* await Effect.runPromise(Effect.provide(program, TestClock.layer())) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const forever$1 = /*#__PURE__*/ spaced(zero);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/ExecutionPlan.js
/**
* Context reference containing metadata for the currently running
* execution-plan attempt.
*
* **When to use**
*
* Use to read the active plan step and attempt while code is running under an
* execution plan.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const CurrentMetadata = /*#__PURE__*/ Reference("effect/ExecutionPlan/CurrentMetadata", { defaultValue: /*#__PURE__*/ constant({
	attempt: 0,
	stepIndex: 0
}) });

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/layer.js
const provideLayer = (self, layer, options) => scopedWith$1((scope) => flatMap$2(options?.local ? buildWithMemoMap(layer, makeMemoMapUnsafe(), scope) : buildWithScope(layer, scope), (context) => provideContext$1(self, context)));
/** @internal */
const provide$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, source, options) => isContext(source) ? provideContext$1(self, source) : provideLayer(self, Array.isArray(source) ? mergeAll(...source) : source, options));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/schedule.js
/** @internal */
const repeatOrElse$1 = /*#__PURE__*/ dual(3, (self, schedule, orElse) => flatMap$2(toStepWithMetadata(schedule), (step) => {
	let meta = CurrentMetadata$1.defaultValue();
	const loop = (input) => matchEffect$1(step(input), {
		onSuccess(meta_) {
			meta = meta_;
			return flatMap$2(provideService$1(self, CurrentMetadata$1, meta), loop);
		},
		onFailure: failCause$3,
		onDone: succeed$4
	});
	return catchCauseFilter$1(flatMap$2(provideService$1(self, CurrentMetadata$1, meta), loop), findRecoverableError, (error) => orElse(error, meta.attempt === 0 ? none() : some(meta)));
}));
/** @internal */
const retryOrElse$1 = /*#__PURE__*/ dual(3, (self, policy, orElse) => flatMap$2(toStepWithMetadata(policy), (step) => {
	let meta = CurrentMetadata$1.defaultValue();
	let lastError;
	const loop = catchCauseFilter$1(suspend$1(() => provideService$1(self, CurrentMetadata$1, meta)), findRecoverableError, (error) => {
		lastError = error;
		return flatMap$2(step(error), (meta_) => {
			meta = meta_;
			return loop;
		});
	});
	return catchDone(loop, (out) => internalCall(() => orElse(lastError, out)));
}));
/** @internal */
const repeat$1 = /*#__PURE__*/ dual(2, (self, options) => {
	const schedule = typeof options === "function" ? options(identity) : isSchedule(options) ? options : buildFromOptions(options);
	return repeatOrElse$1(self, schedule, fail$4);
});
/** @internal */
const retry$1 = /*#__PURE__*/ dual(2, (self, options) => {
	const schedule = typeof options === "function" ? options(identity) : isSchedule(options) ? options : buildFromOptions(options);
	return retryOrElse$1(self, schedule, fail$4);
});
/** @internal */
const scheduleFrom$1 = /*#__PURE__*/ dual(3, (self, initial, schedule) => flatMap$2(toStepWithMetadata(schedule), (step) => {
	const loop = (input) => matchEffect$1(step(input), {
		onSuccess: (meta) => flatMap$2(provideService$1(self, CurrentMetadata$1, meta), loop),
		onFailure: failCause$3,
		onDone: succeed$4
	});
	return loop(initial);
}));
const passthroughForever = /*#__PURE__*/ passthrough(forever$1);
/** @internal */
const buildFromOptions = (options) => {
	let schedule = options.schedule ? passthrough(options.schedule) : passthroughForever;
	if (options.while) schedule = while_(schedule, ({ input }) => {
		const applied = options.while(input);
		return isEffect$1(applied) ? applied : succeed$4(applied);
	});
	if (options.until) schedule = while_(schedule, ({ input }) => {
		const applied = options.until(input);
		return isEffect$1(applied) ? map$2(applied, (b) => !b) : succeed$4(!applied);
	});
	if (options.times !== void 0) schedule = while_(schedule, ({ attempt }) => succeed$4(attempt <= options.times));
	return schedule;
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/executionPlan.js
/** @internal */
const makeEventEmitter = (onEvent, currentMetadata) => {
	let lastStepIndex = -1;
	let stepAttempt = 0;
	const emit = (event) => ignoreCause$1(onEvent(event));
	return {
		begin: clockWith$1((clock) => suspend$1(() => {
			const meta = currentMetadata();
			if (meta.stepIndex !== lastStepIndex) {
				lastStepIndex = meta.stepIndex;
				stepAttempt = 0;
			}
			stepAttempt++;
			const state = {
				attempt: meta.attempt,
				stepAttempt,
				stepIndex: meta.stepIndex,
				startNanos: clock.monotonicTimeNanosUnsafe()
			};
			return as$1(emit({
				_tag: "AttemptStart",
				attempt: state.attempt,
				stepAttempt: state.stepAttempt,
				stepIndex: state.stepIndex
			}), state);
		})),
		end: (state, exit) => clockWith$1((clock) => {
			const duration = nanos(clock.monotonicTimeNanosUnsafe() - state.startNanos);
			return emit(exit._tag === "Success" ? {
				_tag: "AttemptSuccess",
				attempt: state.attempt,
				stepAttempt: state.stepAttempt,
				stepIndex: state.stepIndex,
				duration
			} : {
				_tag: "AttemptFailure",
				attempt: state.attempt,
				stepAttempt: state.stepAttempt,
				stepIndex: state.stepIndex,
				duration,
				cause: exit.cause
			});
		})
	};
};
/** @internal */
const withExecutionPlan$1 = /*#__PURE__*/ dual((args) => isEffect$1(args[0]), (self, plan, options) => suspend$1(() => {
	let i = 0;
	let meta = {
		attempt: 0,
		stepIndex: 0
	};
	const provideMeta = provideServiceEffect$1(CurrentMetadata, sync$2(() => {
		meta = {
			attempt: meta.attempt + 1,
			stepIndex: i
		};
		return meta;
	}));
	const emitter = options?.onEvent === void 0 ? void 0 : makeEventEmitter(options.onEvent, () => meta);
	const instrument = emitter === void 0 ? identity : (attempt) => uninterruptibleMask$1((restore) => flatMap$2(emitter.begin, (state) => onExit$1(restore(attempt), (exit) => emitter.end(state, exit))));
	let result;
	return flatMap$2(whileLoop$1({
		while: () => i < plan.steps.length && (result === void 0 || isFailure$3(result)),
		body() {
			const step = plan.steps[i];
			let nextEffect = provideMeta(instrument(provide$1(self, step.provide)));
			if (result) {
				let attempted = false;
				const wrapped = nextEffect;
				nextEffect = suspend$1(() => {
					if (attempted) return wrapped;
					attempted = true;
					return fromResult$1(result);
				});
				nextEffect = retry$1(nextEffect, scheduleFromStep(step, false));
			} else {
				const schedule = scheduleFromStep(step, true);
				nextEffect = schedule ? retry$1(nextEffect, schedule) : nextEffect;
			}
			return result$1(nextEffect);
		},
		step(result_) {
			result = result_;
			i++;
		}
	}), () => fromResult$1(result));
}));
/** @internal */
const scheduleFromStep = (step, first) => {
	if (!first) return buildFromOptions({
		schedule: step.schedule ? step.schedule : step.attempts ? void 0 : scheduleOnce,
		times: step.attempts,
		while: step.while
	});
	else if (step.attempts === 1 || !(step.schedule || step.attempts)) return;
	return buildFromOptions({
		schedule: step.schedule,
		while: step.while,
		times: step.attempts ? step.attempts - 1 : void 0
	});
};
const scheduleOnce = /*#__PURE__*/ recurs(1);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/MutableHashMap.js
const TypeId$3 = "~effect/MutableHashMap";
const MutableHashMapProto = {
	[TypeId$3]: TypeId$3,
	[Symbol.iterator]() {
		return this.backing[Symbol.iterator]();
	},
	toString() {
		return `MutableHashMap(${format$1(Array.from(this))})`;
	},
	toJSON() {
		return {
			_id: "MutableHashMap",
			values: toJson(Array.from(this))
		};
	},
	[NodeInspectSymbol]() {
		return this.toJSON();
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Creates an empty MutableHashMap.
*
* **When to use**
*
* Use to create a fresh mutable map before adding entries over time.
*
* **Details**
*
* Each call returns a new empty map instance.
*
* **Example** (Creating an empty map)
*
* ```ts import.meta.vitest
* import { MutableHashMap } from "effect"
*
* const map = MutableHashMap.empty<string, number>()
*
* // Add some entries
* MutableHashMap.set(map, "key1", 42)
* MutableHashMap.set(map, "key2", 100)
*
* MutableHashMap.size(map) // => 2
* ```
*
* @see {@link make} for creating a map from explicit entries
* @see {@link fromIterable} for creating a map from an iterable of entries
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const empty = () => {
	const self = Object.create(MutableHashMapProto);
	self.backing = /* @__PURE__ */ new Map();
	self.buckets = /* @__PURE__ */ new Map();
	return self;
};
/**
* Looks up a key in the `MutableHashMap` safely.
*
* **When to use**
*
* Use to safely read a `MutableHashMap` value for a key as an `Option`.
*
* **Details**
*
* Returns `Some(value)` when an equal key is present and `None` when the key is
* absent.
*
* **Example** (Getting a value)
*
* ```ts import.meta.vitest
* import { MutableHashMap, Option } from "effect"
*
* const map = MutableHashMap.make(["key1", 42], ["key2", 100])
*
* MutableHashMap.get(map, "key1") // => Option.some(42)
* MutableHashMap.get(map, "key3") // => Option.none()
*
* // Pipe-able version
* MutableHashMap.get("key1")(map) // => Option.some(42)
* ```
*
* @see {@link has} for checking only whether a key is present
* @see {@link set} for inserting or replacing a value by key
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const get = /*#__PURE__*/ dual(2, (self, key) => {
	if (self.backing.has(key)) return some(self.backing.get(key));
	else if (isSimpleKey(key)) return none();
	const hash$3 = hash(key);
	const bucket = self.buckets.get(hash$3);
	if (bucket === void 0) return none();
	return getFromBucket(self, bucket, key);
});
const isSimpleKey = (u) => typeof u !== "object" && typeof u !== "function";
const getFromBucket = (self, bucket, key) => {
	for (let i = 0, len = bucket.length; i < len; i++) if (equals$1(key, bucket[i])) {
		const refKey = bucket[i];
		return some(self.backing.get(refKey));
	}
	return none();
};
/**
* Checks whether the MutableHashMap contains the specified key.
*
* **When to use**
*
* Use to test whether a key is present in a `MutableHashMap` without reading
* its value.
*
* **Example** (Checking for a key)
*
* ```ts import.meta.vitest
* import { MutableHashMap } from "effect"
*
* const map = MutableHashMap.make(["key1", 42], ["key2", 100])
*
* MutableHashMap.has(map, "key1") // => true
* MutableHashMap.has(map, "key3") // => false
*
* // Pipe-able version
* MutableHashMap.has("key1")(map) // => true
* ```
*
* @see {@link get} for reading the value as an `Option`
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const has = /*#__PURE__*/ dual(2, (self, key) => isSome(get(self, key)));
/**
* Sets a key-value pair in the MutableHashMap, mutating the map in place.
* If the key already exists, its value is updated.
*
* **When to use**
*
* Use to insert a new `MutableHashMap` entry or replace an existing entry in
* place.
*
* **Example** (Setting key-value pairs)
*
* ```ts import.meta.vitest
* import { MutableHashMap, Option } from "effect"
*
* const map = MutableHashMap.empty<string, number>()
*
* // Add new entries
* MutableHashMap.set(map, "key1", 42)
* MutableHashMap.set(map, "key2", 100)
*
* MutableHashMap.get(map, "key1") // => Option.some(42)
* MutableHashMap.size(map) // => 2
*
* // Update existing entry
* MutableHashMap.set(map, "key1", 999)
* MutableHashMap.get(map, "key1") // => Option.some(999)
*
* // Pipe-able version
* MutableHashMap.set("key3", 300)(map)
* MutableHashMap.size(map) // => 3
* ```
*
* @see {@link modify} for updating an existing value with a function
* @see {@link modifyAt} for setting or removing based on the current optional value
* @see {@link remove} for deleting an entry by key
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const set = /*#__PURE__*/ dual(3, (self, key, value) => {
	if (self.backing.has(key) || isSimpleKey(key)) {
		self.backing.set(key, value);
		return self;
	}
	const hash$4 = hash(key);
	const bucket = self.buckets.get(hash$4);
	if (bucket === void 0) {
		self.buckets.set(hash$4, [key]);
		self.backing.set(key, value);
		return self;
	}
	let refKey = getRefKey(bucket, key);
	if (refKey === void 0) {
		bucket.push(key);
		refKey = key;
	}
	self.backing.set(refKey, value);
	return self;
});
const getRefKey = (bucket, key) => {
	for (let i = 0, len = bucket.length; i < len; i++) if (equals$1(key, bucket[i])) return bucket[i];
};
/**
* Removes the specified key from the MutableHashMap, mutating the map in place.
* If the key doesn't exist, the map remains unchanged.
*
* **When to use**
*
* Use to delete one key from a mutable hash map in place.
*
* **Example** (Removing a key)
*
* ```ts import.meta.vitest
* import { MutableHashMap } from "effect"
*
* const map = MutableHashMap.make(
*   ["key1", 42],
*   ["key2", 100],
*   ["key3", 200]
* )
*
* MutableHashMap.size(map) // => 3
*
* // Remove existing key
* MutableHashMap.remove(map, "key2")
* MutableHashMap.size(map) // => 2
* MutableHashMap.has(map, "key2") // => false
*
* // Remove non-existent key (no effect)
* MutableHashMap.remove(map, "nonexistent")
* MutableHashMap.size(map) // => 2
*
* // Pipe-able version
* MutableHashMap.remove("key1")(map)
* MutableHashMap.size(map) // => 1
* ```
*
* @see {@link clear} for removing all entries
* @see {@link modifyAt} for conditionally removing based on the current value
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const remove = /*#__PURE__*/ dual(2, (self, key_) => {
	if (isSimpleKey(key_)) {
		self.backing.delete(key_);
		return self;
	}
	const hash$2 = hash(key_);
	const bucket = self.buckets.get(hash$2);
	if (bucket === void 0) return self;
	for (let i = 0, len = bucket.length; i < len; i++) {
		const bkey = bucket[i];
		if (bkey === key_ || equals$1(key_, bkey)) {
			self.backing.delete(bkey);
			bucket.splice(i, 1);
			break;
		}
	}
	if (bucket.length === 0) self.buckets.delete(hash$2);
	return self;
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Request.js
const TypeId$2 = "~effect/Request";
const requestVariance = /*#__PURE__*/ byReferenceUnsafe({
	/* c8 ignore next */
	_E: (_) => _,
	/* c8 ignore next */
	_A: (_) => _,
	/* c8 ignore next */
	_R: (_) => _
});
/**
* Prototype used by Effect's request constructors.
*
* **Details**
*
* This low-level value provides the structural request marker for values
* created by `Request.of`, `Request.tagged`, `Request.Class`, and
* `Request.TaggedClass`. Most users should use those constructors instead of
* interacting with the prototype directly.
* Request equality and hashing use own enumerable string and symbol fields.
* Non-enumerable and inherited fields are ignored.
*
* @stability stable
* @category prototypes
* @since 4.0.0
*/
const RequestPrototype = {
	...StructuralProto,
	[TypeId$2]: requestVariance
};
/**
* Creates a `Request.Entry` from its component fields.
*
* **Details**
*
* This is a low-level helper for request runtime and resolver infrastructure;
* most application code receives entries from a `RequestResolver` instead of
* constructing them directly.
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const makeEntry = (options) => options;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/request.js
/** @internal */
const request$1 = /*#__PURE__*/ dual(2, (self, resolver) => {
	const withResolver = (resolver) => callback$1((resume) => {
		const entry = addEntry(resolver, self, resume, getCurrentFiber());
		return maybeRemoveEntry(resolver, entry);
	});
	return isEffect$1(resolver) ? flatMap$2(resolver, withResolver) : withResolver(resolver);
});
/** @internal */
const requestUnsafe$1 = (self, options) => {
	const entry = addEntry(options.resolver, self, options.onExit, {
		context: options.context,
		cache: { scheduler: get$1(options.context, Scheduler) }
	});
	return () => removeEntryUnsafe(options.resolver, entry);
};
/**
* Pending batches of resolvers whose `batchKey` is in this set match keys with
* `Equal` instead of by reference.
*
* @internal
*/
const equalBatchKeys = /*#__PURE__*/ new WeakSet();
const makeBatchMap = (resolver) => {
	if (!equalBatchKeys.has(resolver.batchKey)) return /* @__PURE__ */ new Map();
	const map = empty();
	return {
		get: (key) => getOrUndefined$2(get(map, key)),
		has: (key) => has(map, key),
		set: (key, batch) => set(map, key, batch),
		delete: (key) => remove(map, key)
	};
};
const pendingBatches = /*#__PURE__*/ new WeakMap();
const makeBatch = (key, context, resolver, map) => {
	const batch = {
		key,
		context,
		resolver,
		map,
		entrySet: /* @__PURE__ */ new Set(),
		entries: /* @__PURE__ */ new Set(),
		delayEffect: flatMap$2(withFiber$1((delayFiber) => {
			batch.fiber = delayFiber;
			return batch.resolver.delay;
		}), (_) => runBatch(batch)),
		run: onExit$1(suspend$1(() => batch.resolver.runAll(Array.from(batch.entries), batch.key)), (exit) => {
			for (const entry of batch.entrySet) entry.completeUnsafe(exit._tag === "Success" ? exitDie(new Error("Effect.request: RequestResolver did not complete request", { cause: entry.request })) : exit);
			batch.entries.clear();
			return void_$2;
		})
	};
	return batch;
};
const addEntry = (resolver, request, resume, fiber) => {
	let batchMap = pendingBatches.get(resolver);
	if (!batchMap) {
		batchMap = makeBatchMap(resolver);
		pendingBatches.set(resolver, batchMap);
	}
	let batch;
	let completed = false;
	const entry = makeEntry({
		request,
		context: fiber.context,
		uninterruptible: false,
		completeUnsafe(effect) {
			if (completed) return;
			completed = true;
			if (batch && !batch.entrySet.delete(entry)) return;
			resume(effect);
		}
	});
	if (resolver.preCheck !== void 0 && !resolver.preCheck(entry)) return entry;
	const key = resolver.batchKey(entry);
	batch = batchMap.get(key);
	const isNewBatch = batch === void 0;
	if (!batch) {
		batch = makeBatch(key, fiber.context, resolver, batchMap);
		batchMap.set(key, batch);
	}
	batch.entrySet.add(entry);
	batch.entries.add(entry);
	if (isNewBatch) {
		const delayFiber = runForkWith$1(fiber.context)(batch.delayEffect, { scheduler: fiber.cache.scheduler });
		if (completed || batchMap.get(key) !== batch) return entry;
		batch.fiber = delayFiber;
	}
	if (batch.resolver.collectWhile(batch.entries)) return entry;
	batch.fiber.interruptUnsafe(fiber.id);
	runForkWith$1(batch.context)(runBatch(batch), { scheduler: get$1(batch.context, Scheduler) });
	return entry;
};
const removeEntryUnsafe = (resolver, entry) => {
	if (entry.uninterruptible) return;
	const batchMap = pendingBatches.get(resolver);
	if (!batchMap) return;
	const key = resolver.batchKey(entry);
	const batch = batchMap.get(key);
	if (!batch) return;
	if (!batch.entries.delete(entry)) return;
	batch.entrySet.delete(entry);
	let fiber;
	if (batch.entries.size === 0) {
		batchMap.delete(key);
		fiber = batch.fiber;
	}
	entry.completeUnsafe(exitInterrupt());
	fiber?.interruptUnsafe();
};
const maybeRemoveEntry = (resolver, entry) => sync$2(() => removeEntryUnsafe(resolver, entry));
function runBatch(batch) {
	if (!batch.map.has(batch.key)) return void_$2;
	batch.map.delete(batch.key);
	return batch.run;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Metric.js
/**
* Records and reads measurements from Effect programs.
*
* A `Metric<Input, State>` accepts typed update values and stores an aggregated
* state that can be read directly or included in a snapshot. Metrics are used
* for counters, gauges, frequencies, histograms, summaries, and timers. This
* module includes metric constructors, update and read helpers, attributes,
* histogram boundaries, registry snapshots, text dumps, and controls for
* enabling runtime metrics.
*
* @stability stable
* @since 2.0.0
*/
/**
* Service key for the current metric attributes context.
*
* **Example** (Accessing the current metric attributes key)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const program = Effect.gen(function*() {
*   // The key is used internally by the Effect runtime to manage metric attributes
*   const key = Metric.CurrentMetricAttributesKey
*
*   // Create metrics with base attributes
*   const requestCounter = Metric.counter("requests_total", {
*     description: "Total HTTP requests"
*   })
*
*   // The CurrentMetricAttributes service provides default attributes
*   // that get applied to all metrics in the current context
*   const baseAttributes = { service: "api", version: "1.0" }
*
*   // Use withAttributes to apply attributes to metrics
*   const taggedCounter1 = Metric.withAttributes(requestCounter, baseAttributes)
*   const program1 = Metric.update(taggedCounter1, 1)
*
*   const taggedCounter2 = Metric.withAttributes(requestCounter, {
*     ...baseAttributes,
*     endpoint: "/users"
*   })
*   const program2 = Metric.update(taggedCounter2, 5)
*
*   yield* program1
*   yield* program2
*
*   return {
*     keyValue: key, // "effect/Metric/CurrentMetricAttributes"
*     keyType: typeof key, // "string"
*     isConstant: key === "effect/Metric/CurrentMetricAttributes" // true
*   }
* })
*
* const result = await Effect.runPromise(Effect.provideService(program, Metric.MetricRegistry, new Map()))
* const key = result // => { keyValue: "effect/Metric/CurrentMetricAttributes", keyType: "string", isConstant: true }
* ```
*
* @stability stable
* @category constants
* @since 4.0.0
*/
const CurrentMetricAttributesKey = "effect/Metric/CurrentMetricAttributes";
/**
* Context reference for metric attributes applied from the current Effect
* context.
*
* **When to use**
*
* Use to provide default attributes that should be merged into metric updates
* and reads in a scoped part of a program.
*
* **Details**
*
* The default value is an empty attribute set. Metric reads and updates merge
* these contextual attributes with the metric's own attributes to select the
* metric series being accessed.
*
* **Example** (Providing current metric attributes)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const program = Effect.gen(function*() {
*   // Access current metric attributes
*   yield* Metric.CurrentMetricAttributes
*
*   // Set new attributes context
*   const newAttributes = { service: "api", version: "1.0" }
*   const result = yield* Effect.provideService(
*     Effect.gen(function*() {
*       const updatedAttributes = yield* Metric.CurrentMetricAttributes
*       return updatedAttributes
*     }),
*     Metric.CurrentMetricAttributes,
*     newAttributes
*   )
*
*   return result
* })
*
* const attributes = await Effect.runPromise(program)
* const actual = attributes // => { service: "api", version: "1.0" }
* ```
*
* @stability stable
* @category services
* @since 4.0.0
*/
const CurrentMetricAttributes = /*#__PURE__*/ Reference(CurrentMetricAttributesKey, { defaultValue: () => ({}) });
const MetricRegistryKey = "effect/Metric/MetricRegistry";
/**
* Context reference for the metric registry in the current context.
*
* **When to use**
*
* Use when you need a custom metric registry for an isolated program or test
* instead of the default registry.
*
* **Details**
*
* By default, the reference creates an empty `Map` the first time it is
* resolved. Metrics register their metadata and hooks lazily in this map when
* they are read or updated.
*
* **Gotchas**
*
* Because `Context.Reference` caches default values, the default `Map` is
* shared by contexts that do not provide an override. Provide `MetricRegistry`
* with a fresh `Map` when isolation matters.
*
* @see {@link snapshot} for reading all registered metrics from the current `Effect` context
* @see {@link snapshotUnsafe} for reading all registered metrics from an explicit `Context`
*
* @stability stable
* @category services
* @since 4.0.0
*/
const MetricRegistry = /*#__PURE__*/ Reference(MetricRegistryKey, { defaultValue: () => /* @__PURE__ */ new Map() });
const TypeId$1 = "~effect/Metric";
var Metric$ = class {
	[TypeId$1] = TypeId$1;
	#extraAttributes;
	#series;
	#cache;
	id;
	description;
	attributes;
	constructor(id, description, attributes) {
		this.id = id;
		this.description = description;
		this.attributes = attributes;
	}
	valueUnsafe(context) {
		return this.run("get", void 0, context, this);
	}
	modifyUnsafe(input, context) {
		return this.run("modify", input, context, this);
	}
	updateUnsafe(input, context) {
		return this.run("update", input, context, this);
	}
	run(op, input, context, slot) {
		const hooks = this.hook(context, slot);
		return op === "get" ? hooks.get(context) : hooks[op](input, context);
	}
	hook(context, slot) {
		const series = this.series(context, slot);
		const registry = get$1(context, MetricRegistry);
		let metadata = registry.get(series.key);
		if (isUndefined(metadata)) {
			metadata = this.metadata(series, this.createHooks());
			registry.set(series.key, metadata);
		}
		return metadata.hooks;
	}
	removeUnsafe(context) {
		get$1(context, MetricRegistry).delete(this.series(context).key);
	}
	registerUnsafe(context, hooks) {
		const series = this.series(context);
		const key = series.key;
		const registry = get$1(context, MetricRegistry);
		const metadata = this.metadata(series, {
			get: hooks.get,
			update: constVoid,
			modify: constVoid
		});
		registry.set(key, metadata);
		return { remove() {
			if (registry.get(key) === metadata) registry.delete(key);
		} };
	}
	series(context, slot = this) {
		const extraAttributes = get$1(context, CurrentMetricAttributes);
		if (extraAttributes !== slot.#extraAttributes) {
			slot.#extraAttributes = extraAttributes;
			const extra = { ...extraAttributes };
			const seen = JSON.stringify(extra);
			const cache = this.#cache ??= /* @__PURE__ */ new Map();
			let series = cache.get(seen);
			if (series === void 0) {
				const merged = mergeAttributes(this.attributes, extra);
				series = {
					key: makeKey(this, merged),
					attributes: seen === "{}" ? this.attributes : merged
				};
				if (cache.size >= 1024) cache.clear();
				cache.set(seen, series);
			}
			slot.#series = series;
		}
		return slot.#series;
	}
	metadata(series, hooks) {
		return {
			id: this.id,
			type: this.type,
			description: this.description,
			attributes: series.attributes,
			hooks
		};
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const bigint0 = /*#__PURE__*/ BigInt(0);
var CounterMetric = class extends Metric$ {
	type = "Counter";
	#bigint;
	#incremental;
	constructor(id, options) {
		super(id, options?.description, attributesToRecord(options?.attributes));
		this.#bigint = options?.bigint ?? false;
		this.#incremental = options?.incremental ?? false;
	}
	createHooks() {
		let count = this.#bigint ? bigint0 : 0;
		const canUpdate = this.#incremental ? this.#bigint ? (value) => value >= bigint0 : (value) => value >= 0 : (_value) => true;
		const update = (value) => {
			if (canUpdate(value)) count = count + value;
		};
		return makeHooks(() => ({
			count,
			incremental: this.#incremental
		}), update);
	}
};
var HistogramMetric = class extends Metric$ {
	type = "Histogram";
	#boundaries;
	constructor(id, options) {
		super(id, options?.description, attributesToRecord(options?.attributes));
		this.#boundaries = options.boundaries;
	}
	createHooks() {
		const bounds = this.#boundaries;
		const size = bounds.length;
		const values = new Uint32Array(size + 1);
		const boundaries = new Float64Array(size);
		let count = 0;
		let sum = 0;
		let min = Number.MAX_VALUE;
		let max = -Number.MAX_VALUE;
		map$3(sort(bounds, Number$1), (n, i) => {
			boundaries[i] = n;
		});
		const update = (value) => {
			let from = 0;
			let to = size;
			while (from !== to) {
				const mid = Math.floor(from + (to - from) / 2);
				if (value <= boundaries[mid]) to = mid;
				else from = mid;
				if (to === from + 1) {
					if (value <= boundaries[from]) to = from;
					else from = to;
				}
			}
			values[from] = values[from] + 1;
			count = count + 1;
			sum = sum + value;
			if (value < min) min = value;
			if (value > max) max = value;
		};
		const getBuckets = () => {
			const builder = allocate(size);
			let cumulated = 0;
			for (let i = 0; i < size; i++) {
				const boundary = boundaries[i];
				const value = values[i];
				cumulated = cumulated + value;
				builder[i] = [boundary, cumulated];
			}
			return builder;
		};
		return makeHooks(() => ({
			buckets: getBuckets(),
			count,
			min,
			max,
			sum
		}), update);
	}
};
var MetricTransform = class extends Metric$ {
	type;
	metric;
	mapInput;
	mapContext;
	constructor(metric, mapInput, mapContext) {
		super(metric.id, metric.description, metric.attributes);
		this.metric = metric;
		this.mapInput = mapInput;
		this.mapContext = mapContext;
		this.type = metric.type;
	}
	createHooks() {
		return this.metric.createHooks();
	}
	run(op, input, context, slot) {
		const mapped = this.mapContext(context);
		if (op !== "get") input = this.mapInput(input, mapped);
		const metric = this.metric;
		return metric instanceof Metric$ ? metric.run(op, input, mapped, slot) : op === "get" ? metric.valueUnsafe(mapped) : op === "update" ? metric.updateUnsafe(input, mapped) : metric.modifyUnsafe(input, mapped);
	}
	removeUnsafe(context) {
		removeUnsafe(this.metric, this.mapContext(context));
	}
	registerUnsafe(context, hooks) {
		return registerUnsafe(this.metric, this.mapContext(context), {
			get: hooks.get,
			update: constVoid,
			modify: constVoid
		});
	}
};
/**
* Represents a Counter metric that tracks cumulative numerical values over
* time. Counters can be incremented and decremented and provide a running total
* of changes.
*
* **Details**
*
* The optional `description` describes the counter, and `attributes` attach
* dimensions to it. Set `bigint` to create a counter that accepts `bigint`
* inputs. Set `incremental` to `true` to create a counter that can only ever be
* incremented.
*
* **Example** (Creating counter metrics)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const program = Effect.gen(function*() {
*   // Create a basic counter for tracking requests
*   const requestCounter = Metric.counter("http_requests_total", {
*     description: "Total number of HTTP requests processed"
*   })
*
*   // Create an incremental-only counter for events
*   const eventCounter = Metric.counter("events_processed", {
*     description: "Events processed (increment only)",
*     incremental: true
*   })
*
*   // Create a bigint counter for large values
*   const bytesCounter = Metric.counter("bytes_transferred", {
*     description: "Total bytes transferred",
*     bigint: true,
*     attributes: { service: "file-transfer" }
*   })
*
*   // Update counters with values
*   yield* Metric.update(requestCounter, 1) // Increment by 1
*   yield* Metric.update(requestCounter, 5) // Increment by 5 (total: 6)
*   yield* Metric.update(eventCounter, 1) // Increment by 1
*   yield* Metric.update(bytesCounter, 1024n) // Add 1024 bytes
*
*   // Get current counter values
*   const requestValue = yield* Metric.value(requestCounter)
*   const eventValue = yield* Metric.value(eventCounter)
*   const bytesValue = yield* Metric.value(bytesCounter)
*
*   return { requestValue, eventValue, bytesValue }
* })
*
* const result = await Effect.runPromise(Effect.provideService(program, Metric.MetricRegistry, new Map()))
* const counts = [result.requestValue.count, result.eventValue.count, result.bytesValue.count] // => [6, 1, 1024n]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const counter = (name, options) => new CounterMetric(name, options);
/**
* Represents a `Histogram` metric that records observations into buckets.
*
* **When to use**
*
* Use when you need a metric for measuring the distribution of values within a
* range.
*
* **Details**
*
* The optional `description` describes the histogram, and `attributes` attach
* dimensions to it. The required `boundaries` option defines the histogram
* bucket boundaries.
*
* **Example** (Creating histogram metrics)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const program = Effect.gen(function*() {
*   // Create a histogram for API response times
*   const responseTimeHistogram = Metric.histogram("api_response_time", {
*     description: "Distribution of API response times in milliseconds",
*     boundaries: Metric.linearBoundaries({ start: 0, width: 50, count: 10 })
*     // Creates buckets: 0-50ms, 50-100ms, 100-150ms, ..., 350-400ms, 400ms+
*   })
*
*   // Create a histogram for request payload sizes
*   const payloadSizeHistogram = Metric.histogram("payload_size", {
*     description: "Distribution of request payload sizes in KB",
*     boundaries: Metric.exponentialBoundaries({ start: 1, factor: 2, count: 8 }),
*     // Creates exponential buckets: 1KB, 2KB, 4KB, 8KB, 16KB, 32KB, 64KB, 128KB+
*     attributes: { service: "api-gateway" }
*   })
*
*   // Create a histogram with custom boundaries
*   const customHistogram = Metric.histogram("custom_metric", {
*     description: "Custom distribution metric",
*     boundaries: [0.1, 0.5, 1, 2.5, 5, 10, 25, 50, 100]
*   })
*
*   // Record various response times
*   yield* Metric.update(responseTimeHistogram, 25) // Goes in 0-50ms bucket
*   yield* Metric.update(responseTimeHistogram, 75) // Goes in 50-100ms bucket
*   yield* Metric.update(responseTimeHistogram, 125) // Goes in 100-150ms bucket
*   yield* Metric.update(responseTimeHistogram, 200) // Goes in 150-200ms bucket
*   yield* Metric.update(responseTimeHistogram, 75) // Another 50-100ms
*
*   // Record payload sizes
*   yield* Metric.update(payloadSizeHistogram, 3) // Goes in 2-4KB bucket
*   yield* Metric.update(payloadSizeHistogram, 15) // Goes in 8-16KB bucket
*   yield* Metric.update(payloadSizeHistogram, 0.5) // Goes in 0-1KB bucket
*
*   // Get histogram state with distribution data
*   const responseTimeState = yield* Metric.value(responseTimeHistogram)
*   const payloadSizeState = yield* Metric.value(payloadSizeHistogram)
*
*   // responseTimeState will contain:
*   // - buckets: [[50, 1], [100, 3], [150, 4], [200, 5], ...]
*   // - count: 5, min: 25, max: 200, sum: 500
*   // - Useful for calculating percentiles, averages, etc.
*
*   return { responseTimeState, payloadSizeState }
* })
*
* const result = await Effect.runPromise(Effect.provideService(program, Metric.MetricRegistry, new Map()))
* const values = [result.responseTimeState.count, result.responseTimeState.sum, result.payloadSizeState.count]
* values // => [5, 500, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const histogram = (name, options) => new HistogramMetric(name, options);
/**
* Updates the metric with the specified input.
*
* **Details**
*
* The behavior of `update` depends on the metric type. Counters add the input
* value to the current count, gauges replace the current value with the input
* value, frequencies increment the occurrence count for the input string,
* histograms record the input value in the appropriate bucket, and summaries
* record the input value as a new observation.
*
* **Example** (Updating metric values)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const cpuUsage = Metric.gauge("cpu_usage_percent")
* const httpStatus = Metric.frequency("http_status_codes")
* const responseTime = Metric.histogram("response_time_ms", {
*   boundaries: [100, 500, 1000, 2000]
* })
*
* const program = Effect.gen(function*() {
*   // Update gauge to specific values
*   yield* Metric.update(cpuUsage, 45.2)
*   yield* Metric.update(cpuUsage, 67.8) // Replaces previous value
*
*   // Track HTTP status code occurrences
*   yield* Metric.update(httpStatus, "200")
*   yield* Metric.update(httpStatus, "404")
*   yield* Metric.update(httpStatus, "200") // Increments 200 count
*
*   // Record response times
*   yield* Metric.update(responseTime, 250)
*   yield* Metric.update(responseTime, 750)
*   yield* Metric.update(responseTime, 1500)
*
*   // Check current states
*   const cpu = yield* Metric.value(cpuUsage)
*   const statuses = yield* Metric.value(httpStatus)
*   const times = yield* Metric.value(responseTime)
*   return [cpu.value, statuses.occurrences.get("200"), times.count] as const
* })
*
* await Effect.runPromise(Effect.provideService(program, Metric.MetricRegistry, new Map())) // => [67.8, 2, 3]
* ```
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const update = /*#__PURE__*/ dual(2, (self, input) => withFiberSucceed$1((fiber) => self.updateUnsafe(input, fiber.context)));
/**
* Removes the series of a metric for the attributes in the provided `Context`
* from the metric registry in that `Context`.
*
* **When to use**
*
* Use when a low-level integration already holds a `Context`. Use `remove`
* in application code.
*
* @see {@link remove} for the `Effect` version
*
* @stability unstable
* @category mutations
* @since 4.0.6
*/
const removeUnsafe = (self, context) => self.removeUnsafe(context);
/**
* Registers a series backed by caller-supplied hooks, for gauges whose value is
* read when metrics are snapshotted rather than pushed with updates.
*
* **When to use**
*
* Use when the value already lives in some data structure, such as a queue
* size, and updating a metric on every change would cost more than reading the
* value at export time.
*
* **Details**
*
* The series is identified as in `remove`, using the attributes and registry
* from `context`, and replaces any series with the same identity. `hooks.get`
* is called each time the series is read, for example by `snapshot` or an
* exporter. The returned {@link Registration} removes it again.
* `update` and `modify` on this series do nothing; the supplied mutation hooks
* are ignored.
*
* **Gotchas**
*
* The registry keeps `hooks.get` reachable until the series is removed, along
* with anything it closes over. Call `remove` once the source goes away.
*
* **Example** (Reporting a queue size on snapshot)
*
* ```ts import.meta.vitest
* import { Context, Metric } from "effect"
*
* const context = Context.make(Metric.MetricRegistry, new Map())
* const queueSize = Metric.gauge("queue_size")
* const queue: Array<string> = ["a", "b"]
*
* const registration = Metric.registerUnsafe(queueSize, context, {
*   get: () => ({ value: queue.length }),
*   update: () => {},
*   modify: () => {}
* })
* queue.push("c")
* const sizes = Metric.snapshotUnsafe(context).map((snapshot) => snapshot.state)
* registration.remove()
*
* sizes // => [{ value: 3 }]
* Metric.snapshotUnsafe(context).length // => 0
* ```
*
* @see {@link remove} for removing a series updated with `update`
*
* @stability unstable
* @category mutations
* @since 4.0.6
*/
const registerUnsafe = (self, context, hooks) => self.registerUnsafe(context, hooks);
/**
* Returns a new metric that applies the specified attributes to all operations.
*
* **Details**
*
* Attributes are key-value pairs that provide additional context for metrics,
* enabling filtering, grouping, and more detailed analysis. Each combination
* of attribute values creates a separate metric series.
*
* **Example** (Applying metric attributes)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const requestCounter = Metric.counter("http_requests_total", {
*   description: "Total HTTP requests"
* })
*
* // Create tagged versions of the metric
* const getRequests = Metric.withAttributes(requestCounter, {
*   method: "GET",
*   endpoint: "/api/users"
* })
*
* const postRequests = Metric.withAttributes(requestCounter, {
*   method: "POST",
*   endpoint: "/api/users"
* })
*
* const program = Effect.gen(function*() {
*   // These will be tracked as separate metric series
*   yield* Metric.update(getRequests, 1) // http_requests_total{method="GET", endpoint="/api/users"}
*   yield* Metric.update(postRequests, 1) // http_requests_total{method="POST", endpoint="/api/users"}
*   yield* Metric.update(getRequests, 1) // Increments the GET counter
*
*   // You can also chain attributes
*   const taggedMetric = requestCounter.pipe(
*     Metric.withAttributes({ service: "user-api" }),
*     Metric.withAttributes({ version: "v1" })
*   )
*
*   yield* Metric.update(taggedMetric, 1) // http_requests_total{service="user-api", version="v1"}
* })
*
* const result = Effect.gen(function*() {
*   yield* program
*   const get = yield* Metric.value(getRequests)
*   const post = yield* Metric.value(postRequests)
*   return [get.count, post.count] as const
* })
*
* await Effect.runPromise(Effect.provideService(result, Metric.MetricRegistry, new Map())) // => [2, 1]
* ```
*
* @stability stable
* @category mapping
* @since 4.0.0
*/
const withAttributes = /*#__PURE__*/ dual(2, (self, attributes) => {
	return new MetricTransform(self, identity, addAttributesToContext(attributes));
});
/**
* Captures a snapshot of all registered metrics synchronously using the provided
* service context.
*
* **When to use**
*
* Use to read metric snapshots from an explicit `Context` in low-level
* integrations, exporters, or debugging tools that already have the context.
*
* **Details**
*
* This is the "unsafe" version that bypasses Effect's safety guarantees and requires
* manual handling of the services context. Use the safe `snapshot` function for normal
* application code.
*
* **Example** (Capturing snapshots from a context)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const requestCounter = Metric.counter("http_requests")
* const program = Effect.gen(function*() {
*   yield* Metric.update(requestCounter, 1)
*   const context = yield* Effect.context()
*   return Metric.snapshotUnsafe(context).map((snapshot) => snapshot.id)
* })
*
* await Effect.runPromise(Effect.provideService(program, Metric.MetricRegistry, new Map())) // => ["http_requests"]
* ```
*
* @stability stable
* @category snapshotting
* @since 4.0.0
*/
const snapshotUnsafe = (context) => {
	const registry = get$1(context, MetricRegistry);
	return Array.from(registry.values()).map(({ hooks, ...meta }) => ({
		...meta,
		state: hooks.get(context)
	}));
};
function makeKey(metric, attributes) {
	const entries = Object.entries(attributes).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
	return JSON.stringify([
		metric.type,
		metric.id,
		metric.description,
		entries
	]);
}
function makeHooks(get, update, modify) {
	return {
		get,
		update,
		modify: modify ?? update
	};
}
function mergeAttributes(self, other) {
	return {
		...attributesToRecord(self),
		...attributesToRecord(other)
	};
}
function attributesToRecord(attributes) {
	if (isNotUndefined(attributes) && Array.isArray(attributes)) return attributes.reduce((acc, [key, value]) => {
		assignProperty(acc, key, value);
		return acc;
	}, {});
	return attributes;
}
function addAttributesToContext(attributes) {
	let current;
	let merged = {};
	return (context) => {
		const extraAttributes = get$1(context, CurrentMetricAttributes);
		if (extraAttributes !== current) {
			current = extraAttributes;
			merged = mergeAttributes(extraAttributes, attributes);
		}
		return add(context, CurrentMetricAttributes, merged);
	};
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Supervisor.js
/**
* Observes the lifecycles of fibers: when each one starts, blocks, unblocks
* and ends, and what a blocked fiber waits on.
*
* A Supervisor only observes. Use it to know which fibers a part of a program
* started and what each one is doing, for example in a test runner that
* reports the fibers a test left running, or a diagnostic dump of a program
* that hangs.
*
* **Installing a Supervisor**
*
* A fiber reports to the Supervisor in its context when it is created, for
* its whole life. So where a Supervisor is installed decides which fibers it
* sees:
*
* - `Effect.withSupervisor(effect, supervisor)` runs the effect in a new child
*   fiber and sees that fiber and everything it forks. Use it around `main`.
* - `Supervisor.layer(supervisor)` sees the root fibers of a built
*   `ManagedRuntime` and what they fork. Under `Layer.launch`, a platform
*   `runMain`, or a `ManagedRuntime` that is not built yet, the root fiber
*   exists before the layer, so only forks are seen.
* - `Effect.provideService(Supervisor.Supervisor, supervisor)` and
*   `Effect.provide(layer)` inside a fiber see only the fibers forked inside
*   the region, never the fiber already running it.
*
* `withSupervisor` and `layer` add to the Supervisor in place, which is
* called first; adding one already in place changes nothing. Providing the
* reference directly replaces it, and providing `undefined` opts a region's
* forks out.
*
* **What a blocked fiber waits on**
*
* `onBlock` receives the object the fiber waits on. A defined value is an
* Effect wait primitive (such as a `Deferred`, `Queue`, or another fiber),
* which an external callback may still complete. `undefined` means an
* untracked external wait, such as I/O, a live timer or a promise.
* The objects are:
*
* - `Deferred.await`: the Deferred.
* - Queue take, offer and await: the Queue.
* - `PubSub` publish (back-pressure): the PubSub. `PubSub` take: the
*   Subscription.
* - `Latch` await: the Latch.
* - `Semaphore`, `PartitionedSemaphore`: the semaphore.
* - `Pool` get: the Pool.
* - `Fiber.await`, `Fiber.join`: the fiber.
* - `Fiber.awaitAll`, `Fiber.joinAll`: an array of the fibers.
* - `Effect.race` and its variants, a concurrent `Effect.forEach` (and what is
*   built on it), `RequestResolver.fromEffect`: the `Set` of fibers it forked.
* - A transaction's retry: an array of the `TxRef`s it read. `TxQueue`,
*   `TxDeferred` and the other Tx structures show up as their `TxRef`s.
* - `Effect.never`: `Effect.never` itself.
* - A `TestClock` sleep: the Latch of that sleep (see `TestClock.stateUnsafe`).
* - `Effect.callback`: its `blockedOn` option.
* - `Effect.promise`, `Effect.tryPromise`, a sleep on the live clock, and
*   anything else: `undefined`.
*
* A collection means "these fibers" (or "these refs"), not whether the wait
* completes on one of them or on all of them. It is full when `onBlock` is
* called. Narrow with the guards `Deferred.isDeferred`, `Queue.isQueue`,
* `PubSub.isPubSub`, `PubSub.isSubscription`, `Latch.isLatch`,
* `Semaphore.isSemaphore`, `PartitionedSemaphore.isPartitionedSemaphore`,
* `Pool.isPool`, `Fiber.isFiber`, `TxRef.isTxRef`, with `Array.isArray` and
* `instanceof Set`, and by identity for `Effect.never`. More waits may be
* labelled in later versions.
*
* **Example** (Keeping a weak set of live fibers)
*
* ```ts import.meta.vitest
* import { Effect, Fiber, Supervisor } from "effect"
*
* // WeakRefs let fibers that block forever be collected; the WeakMap keeps
* // per-fiber state without pinning the fiber or what it waits on
* const live = new Set<WeakRef<Fiber.Fiber<unknown, unknown>>>()
* const refs = new WeakMap<Fiber.Fiber<unknown, unknown>, WeakRef<Fiber.Fiber<unknown, unknown>>>()
* const waitingOn = new WeakMap<Fiber.Fiber<unknown, unknown>, object | undefined>()
* const registry = new FinalizationRegistry<WeakRef<Fiber.Fiber<unknown, unknown>>>((ref) => live.delete(ref))
*
* const tracker: Supervisor.Supervisor = {
*   onStart: (fiber) => {
*     const ref = new WeakRef(fiber)
*     live.add(ref)
*     refs.set(fiber, ref)
*     registry.register(fiber, ref)
*   },
*   onEnd: (fiber) => {
*     const ref = refs.get(fiber)
*     if (ref !== undefined) live.delete(ref)
*   },
*   onBlock: (fiber, blockedOn) => waitingOn.set(fiber, blockedOn),
*   onUnblock: (fiber) => waitingOn.delete(fiber)
* }
*
* const program = Effect.gen(function*() {
*   yield* Effect.forkChild(Effect.never)
*   yield* Effect.yieldNow
*   return Array.from(live, (ref) => ref.deref()).filter((fiber) => fiber !== undefined).length
* })
*
* await Effect.runPromise(Effect.withSupervisor(program, tracker)) // => 2
* ```
*
* @stability experimental
* @since 4.1.2
*/
/**
* The {@link Supervisor} the fibers created in this context report to; none
* by default.
*
* **Details**
*
* A fiber reads it once, when it is created. Providing a value directly
* replaces the Supervisor in place, and providing `undefined` opts the
* region's forks out; use {@link layer} or `Effect.withSupervisor` to add one
* instead. Inside a region with several Supervisors, it holds their
* combination, so keep your own reference to your Supervisor if you need it.
*
* @stability experimental
* @category references
* @since 4.1.2
*/
const Supervisor = /*#__PURE__*/ Reference(SupervisorKey, { defaultValue: constUndefined });
const CombinedTypeId = "~effect/Supervisor/Combined";
var Combined = class {
	[CombinedTypeId] = CombinedTypeId;
	members;
	constructor(members) {
		this.members = members;
	}
	onStart(fiber, parent) {
		for (const member of this.members) member.onStart(fiber, parent);
	}
	onEnd(fiber, exit) {
		for (const member of this.members) member.onEnd(fiber, exit);
	}
	onBlock(fiber, blockedOn) {
		for (const member of this.members) member.onBlock(fiber, blockedOn);
	}
	onUnblock(fiber) {
		for (const member of this.members) member.onUnblock(fiber);
	}
};
const membersOf = (supervisor) => hasProperty(supervisor, CombinedTypeId) ? supervisor.members : [supervisor];
/**
* Combines two Supervisors into one that calls `outer`, then `inner`, on
* every hook.
*
* **When to use**
*
* Use to install several Supervisors at once, for example at a root with
* `Effect.runForkWith`.
*
* **Details**
*
* Supervisors are compared by identity, and each one is called once even
* when `outer` and `inner` overlap: `combine(a, a)` is `a`, and when every
* Supervisor of `inner` is already part of `outer`, the result is `outer`.
*
* @stability experimental
* @category combinators
* @since 4.1.2
*/
const combine = /*#__PURE__*/ dual(2, (outer, inner) => {
	const members = membersOf(outer);
	const added = membersOf(inner).filter((member) => !members.includes(member));
	return added.length === 0 ? outer : new Combined([...members, ...added]);
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Effect.js
var Effect_exports = /* @__PURE__ */ __exportAll({
	Do: () => Do,
	Transaction: () => Transaction,
	TypeId: () => TypeId,
	abortSignal: () => abortSignal,
	acquireDisposable: () => acquireDisposable,
	acquireRelease: () => acquireRelease,
	acquireUseRelease: () => acquireUseRelease,
	addFinalizer: () => addFinalizer,
	all: () => all,
	andThen: () => andThen,
	annotateCurrentSpan: () => annotateCurrentSpan,
	annotateLogs: () => annotateLogs,
	annotateLogsScoped: () => annotateLogsScoped,
	annotateSpans: () => annotateSpans,
	as: () => as,
	asSome: () => asSome,
	asVoid: () => asVoid,
	awaitAllChildren: () => awaitAllChildren,
	bind: () => bind,
	bindTo: () => bindTo,
	cached: () => cached,
	cachedInvalidateWithTTL: () => cachedInvalidateWithTTL,
	cachedWithTTL: () => cachedWithTTL,
	callback: () => callback,
	catch: () => catch_,
	catchCause: () => catchCause,
	catchCauseFilter: () => catchCauseFilter,
	catchCauseIf: () => catchCauseIf,
	catchDefect: () => catchDefect,
	catchEager: () => catchEager,
	catchFilter: () => catchFilter,
	catchIf: () => catchIf,
	catchNoSuchElement: () => catchNoSuchElement,
	catchReason: () => catchReason,
	catchReasons: () => catchReasons,
	catchTag: () => catchTag,
	catchTags: () => catchTags,
	clockWith: () => clockWith,
	context: () => context,
	contextWith: () => contextWith,
	currentParentSpan: () => currentParentSpan,
	currentSpan: () => currentSpan,
	delay: () => delay,
	die: () => die,
	effectify: () => effectify,
	ensuring: () => ensuring,
	eventually: () => eventually,
	exit: () => exit,
	fail: () => fail,
	failCause: () => failCause,
	failCauseSync: () => failCauseSync,
	failSync: () => failSync,
	fiber: () => fiber,
	fiberId: () => fiberId,
	filter: () => filter,
	filterMap: () => filterMap,
	filterMapEffect: () => filterMapEffect,
	filterMapOrElse: () => filterMapOrElse,
	filterMapOrFail: () => filterMapOrFail,
	filterOrElse: () => filterOrElse,
	filterOrFail: () => filterOrFail,
	findFirst: () => findFirst,
	findFirstFilter: () => findFirstFilter,
	firstSuccessOf: () => firstSuccessOf,
	flatMap: () => flatMap,
	flatMapEager: () => flatMapEager,
	flatten: () => flatten,
	flip: () => flip,
	fn: () => fn,
	fnUntraced: () => fnUntraced,
	fnUntracedEager: () => fnUntracedEager,
	forEach: () => forEach,
	forever: () => forever,
	forkChild: () => forkChild,
	forkDetach: () => forkDetach,
	forkIn: () => forkIn,
	forkScoped: () => forkScoped,
	fromNullishOr: () => fromNullishOr,
	fromOption: () => fromOption,
	fromResult: () => fromResult,
	gen: () => gen,
	head: () => head,
	ignore: () => ignore,
	ignoreCause: () => ignoreCause,
	interrupt: () => interrupt,
	interruptible: () => interruptible,
	interruptibleMask: () => interruptibleMask,
	isEffect: () => isEffect,
	isFailure: () => isFailure,
	isSuccess: () => isSuccess,
	let: () => let_,
	linkSpans: () => linkSpans,
	log: () => log,
	logDebug: () => logDebug,
	logError: () => logError,
	logFatal: () => logFatal,
	logInfo: () => logInfo,
	logTrace: () => logTrace,
	logWarning: () => logWarning,
	logWithLevel: () => logWithLevel,
	makeSpan: () => makeSpan,
	makeSpanScoped: () => makeSpanScoped,
	map: () => map,
	mapBoth: () => mapBoth,
	mapBothEager: () => mapBothEager,
	mapEager: () => mapEager,
	mapError: () => mapError,
	mapErrorEager: () => mapErrorEager,
	match: () => match,
	matchCause: () => matchCause,
	matchCauseEager: () => matchCauseEager,
	matchCauseEffect: () => matchCauseEffect,
	matchCauseEffectEager: () => matchCauseEffectEager,
	matchEager: () => matchEager,
	matchEffect: () => matchEffect,
	never: () => never,
	onError: () => onError,
	onErrorFilter: () => onErrorFilter,
	onErrorIf: () => onErrorIf,
	onExit: () => onExit,
	onExitFilter: () => onExitFilter,
	onExitIf: () => onExitIf,
	onExitPrimitive: () => onExitPrimitive,
	onInterrupt: () => onInterrupt,
	option: () => option,
	orDie: () => orDie,
	orElseSucceed: () => orElseSucceed,
	partition: () => partition,
	promise: () => promise,
	provide: () => provide,
	provideContext: () => provideContext,
	provideService: () => provideService,
	provideServiceEffect: () => provideServiceEffect,
	race: () => race,
	raceAll: () => raceAll,
	raceAllFirst: () => raceAllFirst,
	raceFirst: () => raceFirst,
	reduce: () => reduce,
	repeat: () => repeat,
	repeatOrElse: () => repeatOrElse,
	replicate: () => replicate,
	replicateEffect: () => replicateEffect,
	request: () => request,
	requestUnsafe: () => requestUnsafe,
	result: () => result,
	retry: () => retry,
	retryOrElse: () => retryOrElse,
	runCallback: () => runCallback,
	runCallbackWith: () => runCallbackWith,
	runFork: () => runFork,
	runForkWith: () => runForkWith,
	runPromise: () => runPromise,
	runPromiseExit: () => runPromiseExit,
	runPromiseExitWith: () => runPromiseExitWith,
	runPromiseWith: () => runPromiseWith,
	runSync: () => runSync,
	runSyncExit: () => runSyncExit,
	runSyncExitWith: () => runSyncExitWith,
	runSyncWith: () => runSyncWith,
	sandbox: () => sandbox,
	satisfiesErrorType: () => satisfiesErrorType,
	satisfiesServicesType: () => satisfiesServicesType,
	satisfiesSuccessType: () => satisfiesSuccessType,
	schedule: () => schedule,
	scheduleFrom: () => scheduleFrom,
	scope: () => scope,
	scoped: () => scoped,
	scopedWith: () => scopedWith,
	service: () => service,
	serviceOption: () => serviceOption,
	setContext: () => setContext,
	sleep: () => sleep,
	spanAnnotations: () => spanAnnotations,
	spanLinks: () => spanLinks,
	succeed: () => succeed,
	succeedNone: () => succeedNone,
	succeedSome: () => succeedSome,
	suspend: () => suspend,
	sync: () => sync,
	tap: () => tap,
	tapCause: () => tapCause,
	tapCauseFilter: () => tapCauseFilter,
	tapCauseIf: () => tapCauseIf,
	tapDefect: () => tapDefect,
	tapError: () => tapError,
	tapErrorTag: () => tapErrorTag,
	timed: () => timed,
	timeout: () => timeout,
	timeoutOption: () => timeoutOption,
	timeoutOrElse: () => timeoutOrElse,
	tracer: () => tracer,
	track: () => track,
	trackDefects: () => trackDefects,
	trackDuration: () => trackDuration,
	trackErrors: () => trackErrors,
	trackSuccesses: () => trackSuccesses,
	transposeOption: () => transposeOption,
	try: () => try_,
	tryPromise: () => tryPromise,
	tx: () => tx,
	txRetry: () => txRetry,
	undefined: () => undefined_,
	uninterruptible: () => uninterruptible,
	uninterruptibleMask: () => uninterruptibleMask,
	unwrapReason: () => unwrapReason,
	updateContext: () => updateContext,
	updateService: () => updateService,
	updateServiceScoped: () => updateServiceScoped,
	useSpan: () => useSpan,
	validate: () => validate,
	void: () => void_,
	when: () => when,
	whileLoop: () => whileLoop,
	withErrorReporting: () => withErrorReporting,
	withExecutionPlan: () => withExecutionPlan,
	withFiber: () => withFiber,
	withFiberSucceed: () => withFiberSucceed,
	withLogSpan: () => withLogSpan,
	withLogger: () => withLogger,
	withParentSpan: () => withParentSpan,
	withSpan: () => withSpan,
	withSpanScoped: () => withSpanScoped,
	withSupervisor: () => withSupervisor,
	withTracer: () => withTracer,
	withTracerEnabled: () => withTracerEnabled,
	withTracerTiming: () => withTracerTiming,
	yieldNow: () => yieldNow,
	yieldNowWith: () => yieldNowWith,
	zip: () => zip,
	zipWith: () => zipWith
});
/**
* Runtime identifier used to recognize `Effect` values.
*
* @stability stable
* @category type IDs
* @since 4.0.0
*/
const TypeId = EffectTypeId;
/**
* Checks whether a value is an `Effect`.
*
* **Example** (Checking whether a value is an Effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* Effect.isEffect(Effect.succeed(1)) // => true
* Effect.isEffect("hello") // => false
* ```
*
* @stability stable
* @category guards
* @since 2.0.0
*/
const isEffect = isEffect$1;
/**
* Combines an iterable or record of effects into one effect whose success shape
* follows the input.
*
* **When to use**
*
* Use to run a known collection of effects and collect results in the same
* tuple, iterable, or record shape.
*
* **Details**
*
* Tuple and iterable inputs collect results in order. Record inputs collect
* results under the same keys. By default, the combined effect fails on the
* first failure; with concurrent execution, effects that have already started
* may be interrupted, while effects not yet started are skipped.
* Record inputs use own enumerable string and symbol properties.
* Non-enumerable and inherited properties are ignored.
*
* Options:
*
* Use `concurrency` to control sequential or concurrent execution. Use
* `mode: "result"` to run every effect and collect each success or failure as a
* `Result` in the same output shape. Use `discard: true` to ignore successful
* values and return `void`.
*
* With concurrent execution, a failure requests interruption of other effects
* that have already started. The returned effect waits for those fibers to finish,
* including their finalizers. Uninterruptible regions can delay completion.
* This fail-fast behavior does not apply to `mode: "result"`. Concurrent
* effects inherit the surrounding region's interruptibility.
*
* **Gotchas**
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Collecting tuple results in order)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const tupleOfEffects = [
*   Effect.succeed(42),
*   Effect.succeed("Hello")
* ] as const
*
* //      ┌─── Effect<[number, string], never, never>
* //      ▼
* const resultsAsTuple = Effect.all(tupleOfEffects)
*
* await Effect.runPromise(resultsAsTuple) // => [42, "Hello"]
* ```
*
* **Example** (Collecting iterable results in order)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const iterableOfEffects: Iterable<Effect.Effect<number>> = [1, 2, 3].map(
*   Effect.succeed
* )
*
* //      ┌─── Effect<number[], never, never>
* //      ▼
* const resultsAsArray = Effect.all(iterableOfEffects)
*
* await Effect.runPromise(resultsAsArray) // => [1, 2, 3]
* ```
*
* **Example** (Collecting struct results by key)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const structOfEffects = {
*   a: Effect.succeed(42),
*   b: Effect.succeed("Hello")
* }
*
* //      ┌─── Effect<{ a: number; b: string; }, never, never>
* //      ▼
* const resultsAsStruct = Effect.all(structOfEffects)
*
* await Effect.runPromise(resultsAsStruct) // => { a: 42, b: "Hello" }
* ```
*
* **Example** (Collecting record results by key)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const recordOfEffects: Record<string, Effect.Effect<number>> = {
*   key1: Effect.succeed(1),
*   key2: Effect.succeed(2)
* }
*
* //      ┌─── Effect<{ [x: string]: number; }, never, never>
* //      ▼
* const resultsAsRecord = Effect.all(recordOfEffects)
*
* await Effect.runPromise(resultsAsRecord) // => { key1: 1, key2: 2 }
* ```
*
* **Example** (Stopping on the first failure)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
* const record = (value: unknown) => Effect.sync(() => { output.push(value) })
*
* const program = Effect.all([
*   Effect.succeed("Task1").pipe(Effect.tap(record)),
*   Effect.fail("Task2: Oh no!").pipe(Effect.tap(record)),
*   // Won't execute due to earlier failure
*   Effect.succeed("Task3").pipe(Effect.tap(record))
* ])
*
* const outcome = await Effect.runPromiseExit(program)
* const observation = [output, outcome] // => [["Task1"], Exit.fail("Task2: Oh no!")]
* ```
*
* @see {@link forEach} for iterating over elements and applying an effect.
* @stability stable
* @category collecting
* @since 2.0.0
*/
const all = all$1;
/**
* Applies an effectful function to each element and partitions successes and
* failures.
*
* **Details**
*
* The returned tuple is `[passes, fails]`, where `passes` contains all
* successes and `fails` contains all failures.
*
* This function runs every effect and never fails. Use `concurrency` to control
* parallelism.
*
* **Example** (Separating successes and failures)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.partition([0, 1, 2, 3], (n) =>
*   n % 2 === 0 ? Effect.fail(`${n} is even`) : Effect.succeed(n)
* )
*
* await Effect.runPromise(program) // => [[1, 3], ['0 is even', '2 is even']]
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const partition = partition$1;
/**
* Reduces elements from left to right with an effectful accumulator function.
*
* **When to use**
*
* Use when each accumulation step is effectful and must run sequentially in
* iteration order.
*
* **Details**
*
* The accumulator function receives the current accumulator, the current
* element, and its zero-based index. The `zero` function is evaluated each
* time the effect runs. An empty iterable succeeds with its result. If a step
* fails, remaining elements are not processed.
*
* **Example** (Summing values sequentially)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.reduce(
*   [1, 2, 3],
*   () => 0,
*   (total, value, index) =>
*     Effect.sync(() => { output.push(`Adding ${value} at index ${index}`) }).pipe(
*       Effect.as(total + value)
*     )
* )
*
* void output.push(await Effect.runPromise(program))
* output // => ["Adding 1 at index 0", "Adding 2 at index 1", "Adding 3 at index 2", 6]
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const reduce = reduce$1;
/**
* Applies an effectful function to each element and accumulates all failures.
*
* **Details**
*
* This function always evaluates every element. If at least one effect fails,
* all failures are returned as a non-empty array and successes are discarded.
* If all effects succeed, it returns all collected successes.
*
* Use `discard: true` to ignore successful values while still validating all
* elements.
*
* **Example** (Validating every element)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* const program = Effect.validate([0, 1, 2, 3], (n) =>
*   n % 2 === 0 ? Effect.fail(`${n} is even`) : Effect.succeed(n)
* )
*
* await Effect.runPromiseExit(program) // => Exit.fail(["0 is even", "2 is even"])
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const validate = validate$1;
/**
* Returns the first element that satisfies an effectful predicate.
*
* **Details**
*
* The predicate receives the element and its index. Evaluation short-circuits
* as soon as an element matches.
*
* **Example** (Finding the first successful match)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.findFirst([1, 2, 3, 4], (n) => Effect.succeed(n > 2))
*
* await Effect.runPromise(program) // => Option.some(3)
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const findFirst = findFirst$1;
/**
* Returns the first value that passes an effectful `FilterEffect`.
*
* **When to use**
*
* Use when you need to find the first element that satisfies an effectful
* filter returning a `Result`, which also transforms the matching element.
*
* **Details**
*
* The filter receives the element and index. Evaluation short-circuits on the
* first `Result.succeed` and returns the transformed value in `Option.some`.
*
* @see {@link findFirst} for the simpler effectful predicate-based variant
*
* @stability stable
* @category collecting
* @since 4.0.0
*/
const findFirstFilter = findFirstFilter$1;
/**
* Executes an effectful operation for each element in an `Iterable`.
*
* **When to use**
*
* Use to traverse an iterable with an effectful function while preserving
* element order in the collected results.
*
* **Details**
*
* The `forEach` function applies a provided operation to each element in the
* iterable, producing a new effect that returns an array of results.
*
* If any effect fails, the iteration short-circuits and propagates the error
* after cleanup.
*
* Concurrency:
*
* The `concurrency` option controls how many operations are performed
* concurrently. By default, the operations are performed sequentially.
*
* Discarding Results:
*
* If the `discard` option is set to `true`, the intermediate results are not
* collected, and the final result of the operation is `void`.
*
* With concurrent execution, a failure requests interruption of other effects
* that have already started. The returned effect waits for those fibers to finish,
* including their finalizers. Uninterruptible regions can delay completion.
* Concurrent effects inherit the surrounding region's interruptibility.
*
* **Gotchas**
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Mapping over an iterable with effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const result = Effect.forEach(
*   [1, 2, 3, 4, 5],
*   (n, index) =>
*     Effect.sync(() => { output.push(`Currently at index ${index}`) }).pipe(Effect.as(n * 2))
* )
*
* void output.push(await Effect.runPromise(result))
* output // => ["Currently at index 0", "Currently at index 1", "Currently at index 2", "Currently at index 3", "Currently at index 4", [2, 4, 6, 8, 10]]
* ```
*
* **Example** (Running effects without collecting results)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // Apply effects but discard the results
* const result = Effect.forEach(
*   [1, 2, 3, 4, 5],
*   (n, index) =>
*     Effect.sync(() => { output.push(`Currently at index ${index}`) }).pipe(Effect.as(n * 2)),
*   { discard: true }
* )
*
* void output.push(await Effect.runPromise(result))
* output // => ["Currently at index 0", "Currently at index 1", "Currently at index 2", "Currently at index 3", "Currently at index 4", undefined]
* ```
*
* @see {@link all} for combining multiple effects into one.
* @stability stable
* @category collecting
* @since 2.0.0
*/
const forEach = forEach$1;
/**
* Returns the first element of the iterable produced by an effect, or fails
* with `NoSuchElementError` if the iterable is empty.
*
* **When to use**
*
* Use when an effect produces a collection that must contain at least one
* element and absence should be represented in the typed error channel.
*
* **Example** (Getting the first element)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const first = await Effect.runPromise(Effect.head(Effect.succeed([1, 2, 3])))
* first // => 1
*
* const empty = Effect.head(Effect.succeed([] as Array<number>)).pipe(Effect.catchNoSuchElement)
* await Effect.runPromise(empty) // => Option.none()
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const head = head$1;
/**
* Executes a body effect repeatedly while a condition holds true.
*
* **Example** (Repeating an effectful loop)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* let counter = 0
*
* const program = Effect.whileLoop({
*   while: () => counter < 5,
*   body: () => Effect.sync(() => ++counter),
*   step: (n) => void output.push(`Current count: ${n}`)
* })
*
* await Effect.runPromise(program)
* output // => ["Current count: 1", "Current count: 2", "Current count: 3", "Current count: 4", "Current count: 5"]
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const whileLoop = whileLoop$1;
/**
* Creates an `Effect` that represents an asynchronous computation guaranteed to
* succeed.
*
* **When to use**
*
* Use to convert a `Promise` into an `Effect` when the async operation is
* guaranteed to succeed and will not reject.
*
* **Details**
*
* If `evaluate` declares a parameter, it receives an `AbortSignal` that is
* aborted if the effect is interrupted. Zero-argument thunks do not allocate
* an `AbortController`.
*
* **Gotchas**
*
* The `Promise` must not reject. If it rejects, the rejection is treated as a
* defect, not as a typed failure. Use `tryPromise` when rejection is expected.
*
* Interruption aborts the provided `AbortSignal`, but the underlying
* asynchronous operation only stops if it observes that signal.
*
* The parameter check reads the `length` property of `evaluate`, which does
* not count a rest parameter or any parameter from the first default value
* onward. `(...args) => ...` and `(signal = fallback) => ...` therefore
* receive `undefined` instead of a signal, as do wrappers that forward
* arguments through rest parameters. Declare the signal as an ordinary
* parameter: `(signal) => ...`.
*
* **Example** (Wrapping a non-rejecting Promise)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const succeedAsync = (message: string) =>
*   Effect.promise<string>(() => Promise.resolve(message))
*
* //      ┌─── Effect<string, never, never>
* //      ▼
* const program = succeedAsync("Async operation completed successfully!")
* await Effect.runPromise(program) // => "Async operation completed successfully!"
* ```
*
* @see {@link tryPromise} for a version that can handle failures.
* @stability stable
* @category constructors
* @since 2.0.0
*/
const promise = promise$1;
/**
* Creates an `Effect` from an asynchronous computation that may throw or
* reject, mapping failures into the error channel.
*
* **When to use**
*
* Use when you need to perform asynchronous operations that might fail, such
* as fetching data from an API, and want thrown exceptions or rejected promises
* captured as Effect errors.
*
* **Details**
*
* The promise thunk is evaluated when the effect runs. If it returns a promise
* that resolves, the resolved value becomes the success value. If the thunk
* throws before returning a promise, or if the returned promise rejects, the
* thrown or rejected value is mapped into the error channel.
*
* Passing the thunk directly maps failures to {@link Cause.UnknownError}.
* Passing `{ try, catch }` uses `catch` to map failures to an error of type
* `E`.
*
* If the thunk declares a parameter, it receives an `AbortSignal` that is
* aborted if the effect is interrupted. The underlying asynchronous operation
* only stops if it observes that signal. Zero-argument thunks do not allocate
* an `AbortController`.
*
* **Gotchas**
*
* If `catch` throws while mapping the error, that thrown value is treated as a
* defect. Return the error value you want in the error channel instead of
* throwing it.
*
* The parameter check reads the thunk's `length` property, which does not
* count a rest parameter or any parameter from the first default value
* onward. `(...args) => ...` and `(signal = fallback) => ...` therefore
* receive `undefined` instead of a signal, as do wrappers that forward
* arguments through rest parameters. Declare the signal as an ordinary
* parameter: `(signal) => ...`.
*
* **Example** (Wrapping a fetch request that may fail)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const getTodo = (id: number) =>
*   Effect.tryPromise(() => Promise.resolve({ id, completed: false }))
*
* //      ┌─── Effect<{ id: number; completed: boolean }, UnknownError, never>
* //      ▼
* const program = getTodo(1)
* await Effect.runPromise(program) // => { id: 1, completed: false }
* ```
*
* **Example** (Mapping Promise rejections to a tagged error)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class TodoFetchError extends Data.TaggedError("TodoFetchError")<{ readonly cause: unknown }> {}
*
* const getTodo = (id: number) =>
*   Effect.tryPromise({
*     try: () => Promise.reject(`Todo ${id} is unavailable`),
*     // remap the error
*     catch: (cause) => new TodoFetchError({ cause })
*   })
*
* //      ┌─── Effect<never, TodoFetchError, never>
* //      ▼
* const program = Effect.flip(getTodo(1))
* const error = await Effect.runPromise(program)
* error._tag // => "TodoFetchError"
* ```
*
* @see {@link promise} if the effectful computation is asynchronous and does not throw errors.
* @stability stable
* @category constructors
* @since 2.0.0
*/
const tryPromise = tryPromise$1;
/**
* Creates an `Effect` that always succeeds with a given value.
*
* **When to use**
*
* Use when an effect should complete successfully with a specific value without any errors
* or external dependencies.
*
* **Example** (Creating a successful effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // Creating an effect that represents a successful scenario
* //
* //      ┌─── Effect<number, never, never>
* //      ▼
* const success = Effect.succeed(42)
* Effect.runSync(success) // => 42
* ```
*
* @see {@link fail} to create an effect that represents a failure.
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeed = succeed$4;
/**
* Returns an effect which succeeds with `None`.
*
* **Example** (Succeeding with Option.none)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.succeedNone
*
* Effect.runSync(program) // => Option.none()
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeedNone = succeedNone$1;
/**
* Returns an effect which succeeds with the value wrapped in a `Some`.
*
* **Example** (Succeeding with Option.some)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.succeedSome(42)
*
* Effect.runSync(program) // => Option.some(42)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeedSome = succeedSome$1;
/**
* Creates an `Effect` lazily, delaying construction until it is needed.
*
* **When to use**
*
* Use when you need to defer the evaluation of an effect until it is required.
*
* **Details**
*
* `suspend` takes a thunk that represents an effect and delays creating it
* until the suspended effect is evaluated. This is useful for optimizing
* expensive computations, managing circular dependencies such as recursive
* functions, and helping TypeScript unify return types when branches construct
* different effects. Any side effects or scoped captures inside the thunk are
* re-executed on each invocation.
*
* **Gotchas**
*
* If the thunk throws, the thrown value is treated as a defect, not as a typed
* failure. Use `Effect.try` when a throw should become a typed failure.
*
* **Example** (Lazily evaluating side effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* let i = 0
*
* const bad = Effect.succeed(i++)
*
* const good = Effect.suspend(() => Effect.succeed(i++))
*
* Effect.runSync(bad) // => 0
* Effect.runSync(bad) // => 0
*
* Effect.runSync(good) // => 1
* Effect.runSync(good) // => 2
* ```
*
* **Example** (Suspending recursive Fibonacci evaluation)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const blowsUp = (n: number): Effect.Effect<number> =>
*   n < 2
*     ? Effect.succeed(1)
*     : Effect.zipWith(blowsUp(n - 1), blowsUp(n - 2), (a, b) => a + b)
*
* // console.log(Effect.runSync(blowsUp(32)))
* // crash: JavaScript heap out of memory
*
* const allGood = (n: number): Effect.Effect<number> =>
*   n < 2
*     ? Effect.succeed(1)
*     : Effect.zipWith(
*         Effect.suspend(() => allGood(n - 1)),
*         Effect.suspend(() => allGood(n - 2)),
*         (a, b) => a + b
*       )
*
* Effect.runSync(allGood(16)) // => 1597
* ```
*
* **Example** (Helping TypeScript infer recursive effect types)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* //   Without suspend, TypeScript may struggle with type inference.
* //   Inferred type:
* //     (a: number, b: number) =>
* //       Effect<never, Error, never> | Effect<number, never, never>
* const withoutSuspend = (a: number, b: number) =>
*   b === 0
*     ? Effect.fail(new Error("Cannot divide by zero"))
*     : Effect.succeed(a / b)
*
* //   Using suspend to unify return types.
* //   Inferred type:
* //     (a: number, b: number) => Effect<number, Error, never>
* const withSuspend = (a: number, b: number) =>
*   Effect.suspend(() =>
*     b === 0
*       ? Effect.fail(new Error("Cannot divide by zero"))
*       : Effect.succeed(a / b)
*   )
*
* Effect.runSync(withSuspend(6, 2)) // => 3
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const suspend = suspend$1;
/**
* Creates an `Effect` that represents a synchronous side-effectful computation.
*
* **When to use**
*
* Use when you need to wrap a synchronous side-effectful operation that is not
* expected to throw.
*
* **Details**
*
* The provided function is evaluated lazily when the effect runs.
*
* **Gotchas**
*
* The function must not throw. If it throws, the thrown value is treated as a
* defect, not as a typed failure. Use `try` when throwing is expected.
*
* **Example** (Capturing synchronous logging in an Effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const log = (message: string) =>
*   Effect.sync(() => {
*     void output.push(message) // side effect
*   })
*
* //      ┌─── Effect<void, never, never>
* //      ▼
* const program = log("Hello, World!")
* Effect.runSync(program)
* output // => ["Hello, World!"]
* ```
*
* @see {@link try_ | try} for a version that can handle failures.
* @stability stable
* @category constructors
* @since 2.0.0
*/
const sync = sync$2;
const void_ = void_$2;
const undefined_ = undefined_$1;
/**
* Creates an `Effect` from a callback-based asynchronous API.
*
* **When to use**
*
* Use when you need to integrate APIs that complete through callbacks instead
* of returning a `Promise`.
*
* **Details**
*
* The registration function receives a `resume` callback and, if it declares
* a second parameter, an `AbortSignal` that is aborted if the fiber is
* interrupted. Call `resume` at most once with the effect that should complete
* the fiber; later calls are ignored. Return an optional cleanup effect from
* the registration function to run if the fiber is interrupted.
*
* Pass `blockedOn` when only the program itself can complete the wait, as in
* a custom synchronization primitive. A `Supervisor` receives it in
* `onBlock` while the fiber waits; without it, `onBlock` receives
* `undefined`.
*
* **Gotchas**
*
* The parameter check reads the registration function's `length` property,
* which must be at least `2` and does not count a rest parameter or any
* parameter from the first default value onward. `(...args) => ...` and
* `(resume, signal = fallback) => ...` therefore receive `undefined` instead
* of a signal, as do wrappers that forward arguments through rest parameters.
* Declare both as ordinary parameters: `(resume, signal) => ...`.
*
* **Example** (Integrating callback APIs)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const fromCallback = (message: string) =>
*   Effect.callback<void>((resume) => {
*     queueMicrotask(() => {
*       void output.push(message)
*       resume(Effect.void)
*     })
*   })
*
* await Effect.runPromise(fromCallback("callback completed"))
* output // => ["callback completed"]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const callback = callback$1;
/**
* Returns an effect that will never produce anything. The moral equivalent of
* `while(true) {}`, only without the wasted CPU cycles.
*
* **Example** (Creating a never-ending effect)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.timeoutOption(Effect.never, 0)
* await Effect.runPromise(program) // => Option.none()
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const never = never$1;
/**
* Effect that succeeds with an empty record `{}`, used as the starting point
* for do notation chains.
*
* **Example** (Starting do notation)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
*
* const program = pipe(
*   Effect.Do,
*   Effect.bind("x", () => Effect.succeed(2)),
*   Effect.bind("y", ({ x }) => Effect.succeed(x + 1)),
*   Effect.let("sum", ({ x, y }) => x + y)
* )
*
* Effect.runSync(program) // => { x: 2, y: 3, sum: 5 }
* ```
*
* @stability stable
* @category do notation
* @since 2.0.0
*/
const Do = Do$1;
/**
* Gives a name to the success value of an `Effect`, creating a single-key
* record used in do notation pipelines.
*
* **When to use**
*
* Use to start a do-notation pipeline from an existing `Effect` when its
* success value should become the first named field in the accumulated record.
*
* @see {@link Do} for starting from an empty accumulated record
* @see {@link bind} for adding fields produced by effects
*
* @stability stable
* @category do notation
* @since 2.0.0
*/
const bindTo = bindTo$1;
const let_ = let_$1;
/**
* Adds an `Effect` value to the do notation record under a given name.
*
* **When to use**
*
* Use to sequence an effectful step in a do-notation pipeline when that step
* depends on fields already accumulated in the record and its success value
* should be stored under a name.
*
* **Details**
*
* The function receives the current record, runs the returned effect after the
* input effect succeeds, and inserts its success value under `name`. The
* resulting effect combines the error and service requirements of both steps.
*
* **Gotchas**
*
* Binding a name that already exists replaces that field in the resulting
* record.
*
* @see {@link Do} for starting from an empty do-notation record
* @see {@link bindTo} for naming the success value of an existing effect
* @see {@link gen} for generator-based sequencing without accumulating a record
*
* @stability stable
* @category do notation
* @since 2.0.0
*/
const bind = bind$1;
/**
* Provides a way to write effectful code using generator functions, simplifying
* control flow and error handling.
*
* **When to use**
*
* Use when you want to write effectful code that looks and behaves like
* synchronous code, while still handling asynchronous tasks, errors, and complex
* control flow such as loops and conditions.
*
* Generator functions work similarly to `async/await` but keep errors,
* requirements, and interruption in the Effect type. You can `yield*` values
* from effects and return the final result at the end.
*
* **Example** (Sequencing effects with generators)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class DiscountRateError extends Data.TaggedError("DiscountRateError")<{}> {}
*
* const addServiceCharge = (amount: number) => amount + 1
*
* const applyDiscount = (
*   total: number,
*   discountRate: number
* ): Effect.Effect<number, DiscountRateError> =>
*   discountRate === 0
*     ? Effect.fail(new DiscountRateError())
*     : Effect.succeed(total - (total * discountRate) / 100)
*
* const fetchTransactionAmount = Effect.promise(() => Promise.resolve(100))
*
* const fetchDiscountRate = Effect.promise(() => Promise.resolve(5))
*
* export const program = Effect.gen(function*() {
*   const transactionAmount = yield* fetchTransactionAmount
*   const discountRate = yield* fetchDiscountRate
*   const discountedAmount = yield* applyDiscount(
*     transactionAmount,
*     discountRate
*   )
*   const finalAmount = addServiceCharge(discountedAmount)
*   return `Final amount to charge: ${finalAmount}`
* })
*
* await Effect.runPromise(program) // => "Final amount to charge: 96"
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const gen = gen$1;
/**
* Creates an `Effect` that represents a recoverable error.
*
* **When to use**
*
* Use to explicitly signal a recoverable error in an `Effect`.
*
* **Details**
*
* The error keeps propagating unless it is handled. You can handle tagged
* errors with functions like {@link catchTag} or {@link catchTags}.
*
* **Example** (Creating a failed effect)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class OperationFailedError extends Data.TaggedError("OperationFailedError")<{}> {}
*
* //      ┌─── Effect<never, OperationFailedError, never>
* //      ▼
* const failure = Effect.fail(
*   new OperationFailedError()
* )
* Effect.runSync(Effect.flip(failure))._tag // => "OperationFailedError"
* ```
*
* @see {@link succeed} to create an effect that represents a successful value.
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fail = fail$4;
/**
* Creates an `Effect` that represents a recoverable error using a lazy evaluation.
*
* **When to use**
*
* Use to defer computing a recoverable error value until the effect is run.
*
* **Details**
*
* The error-producing function is evaluated each time the effect is executed.
*
* **Example** (Lazily creating failures)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class ProgramError extends Data.TaggedError("ProgramError")<{ readonly operation: string }> {}
*
* const program = Effect.failSync(() => new ProgramError({ operation: "sync" }))
*
* Effect.runSync(Effect.flip(program)).operation // => "sync"
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const failSync = failSync$1;
/**
* Creates an `Effect` that represents a failure with a specific `Cause`.
*
* **When to use**
*
* Use when you already have a full `Cause` and need to preserve defects,
* interruptions, annotations, or combined failures in the effect's failure
* channel.
*
* **Details**
*
* This function allows you to create effects that fail with complex error
* structures, including multiple errors, defects, interruptions, and more.
*
* **Example** (Failing with a full Cause)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
*
* const program = Effect.failCause(
*   Cause.fail("Network error")
* )
*
* Effect.runSync(Effect.flip(program)) // => "Network error"
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const failCause = failCause$3;
/**
* Creates an `Effect` that represents a failure with a `Cause` computed lazily.
*
* **When to use**
*
* Use to defer computing a full `Cause` until the effect is run.
*
* **Details**
*
* The cause-producing function is evaluated each time the effect is executed.
*
* **Example** (Lazily creating a Cause)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
*
* const program = Effect.failCauseSync(() =>
*   Cause.fail("Error computed at runtime")
* )
*
* Effect.runSync(Effect.flip(program)) // => "Error computed at runtime"
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const failCauseSync = failCauseSync$1;
/**
* Creates an effect that terminates a fiber with a specified error.
*
* **When to use**
*
* Use when you need an `Effect` to report an unrecoverable defect instead of a
* typed error.
*
* **Details**
*
* The `die` function is used to signal a defect, which represents a critical
* and unexpected error in the code. When invoked, it produces an effect that
* does not handle the error and instead terminates the fiber.
*
* The error channel of the resulting effect is of type `never`, indicating that
* it cannot recover from this failure.
*
* **Example** (Failing on division by zero)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* const defect = new Error("Cannot divide by zero")
* const divide = (a: number, b: number) =>
*   b === 0
*     ? Effect.die(defect)
*     : Effect.succeed(a / b)
*
* //      ┌─── Effect<number, never, never>
* //      ▼
* const program = divide(1, 0)
*
* Effect.runSyncExit(program) // => Exit.die(defect)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const die = die$3;
const try_ = try_$1;
/**
* Yields control back to the Effect runtime, allowing other fibers to execute.
*
* **Example** (Yielding to other fibers)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   void output.push("Before yield")
*   yield* Effect.yieldNow
*   void output.push("After yield")
* })
*
* await Effect.runPromise(program)
* output // => ["Before yield", "After yield"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const yieldNow = yieldNow$1;
/**
* Yields control back to the Effect runtime with a specified priority, allowing other fibers to execute.
*
* **Example** (Yielding with priority)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   void output.push("High priority task")
*   yield* Effect.yieldNowWith(10) // Higher priority
*   void output.push("Continued after yield")
* })
*
* await Effect.runPromise(program)
* output // => ["High priority task", "Continued after yield"]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const yieldNowWith = yieldNowWith$1;
/**
* Provides access to the current fiber within an effect computation.
*
* **Example** (Reading the current fiber)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.withFiber((fiber) => Effect.succeed(typeof fiber.id))
*
* Effect.runSync(program) // => "number"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const withFiber = withFiber$1;
/**
* Accesses the current fiber to compute a successful value.
*
* **Example** (Computing a value from the current fiber)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.withFiberSucceed((fiber) => typeof fiber.id)
*
* Effect.runSync(program) // => "number"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const withFiberSucceed = withFiberSucceed$1;
/**
* Converts a `Result` to an `Effect`.
*
* **Example** (Converting a Result into an Effect)
*
* ```ts import.meta.vitest
* import { Effect, Result } from "effect"
* const output: Array<unknown> = []
*
* const success = Result.succeed(42)
* const failure = Result.fail("Something went wrong")
*
* const effect1 = Effect.fromResult(success)
* const effect2 = Effect.fromResult(failure)
*
* void output.push(Effect.runSync(effect1))
* void output.push(Effect.runSync(Effect.flip(effect2)))
* output // => [42, "Something went wrong"]
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromResult = fromResult$1;
/**
* Converts an `Option` into an `Effect`.
*
* **When to use**
*
* Use when absence should become a typed `NoSuchElementError` in the effect error
* channel.
*
* **Details**
*
* `Option.some` becomes a successful effect with the contained value, while
* `Option.none` becomes a failed effect. By default the failure is a
* `NoSuchElementError`, but you can provide an `onNone` callback to customize
* the error value. For `Option.none`, `onNone` is evaluated on each execution,
* not when the effect is constructed. It is never called for `Option.some`.
* If `onNone` throws, the effect dies with the thrown value as a defect.
*
* **Example** (Converting an Option into an Effect)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* const some = Option.some(42)
* const none = Option.none()
*
* const effect1 = Effect.fromOption(some)
* const effect2 = Effect.fromOption(none)
* const effect3 = Effect.fromOption(none, () => new Error("missing"))
*
* void output.push(Effect.runSync(effect1))
* void output.push(Effect.runSync(Effect.flip(effect2))._tag)
* void output.push(Effect.runSync(Effect.flip(effect3)).message)
* output // => [42, "NoSuchElementError", "missing"]
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromOption = fromOption$1;
/**
* Converts an `Option` of an `Effect` into an `Effect` of an `Option`.
*
* **When to use**
*
* Use when an effect should run only when an optional value is present, while
* preserving absence as a successful `None`.
*
* **Details**
*
* - `None` becomes an effect that succeeds with `None`
* - `Some(effect)` runs the inner effect and wraps its success value in `Some`
* - Inner failures are preserved in the resulting effect
*
* **Example** (Transposing an Option of an Effect)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const some = Option.some(Effect.succeed(42))
*
* //      ┌─── Effect<Option<number>, never, never>
* //      ▼
* const program = Effect.transposeOption(some)
*
* Effect.runSync(program) // => Option.some(42)
* ```
*
* @stability stable
* @category converting
* @since 3.13.0
*/
const transposeOption = transposeOption$1;
/**
* Converts a nullable value to an `Effect`, failing with a `NoSuchElementError`
* when the value is `null` or `undefined`.
*
* **Example** (Failing on nullish values)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.fn(function*(input: string | null) {
*   const value = yield* Effect.fromNullishOr(input)
*   yield* Effect.sync(() => { output.push(value) })
* },
*   Effect.catch(() => Effect.sync(() => { output.push("missing") }))
* )
*
* await Effect.runPromise(program(null))
* await Effect.runPromise(program("hello"))
* output // => ["missing", "hello"]
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const fromNullishOr = fromNullishOr$1;
/**
* Chains effects to produce new `Effect` instances, useful for combining
* operations that depend on previous results.
*
* **When to use**
*
* Use when you need to chain multiple effects, ensuring that each
* step produces a new `Effect` while flattening any nested effects that may
* occur.
*
* **Details**
*
* `flatMap` lets you sequence effects so that the result of one effect can be
* used in the next step. It is similar to `flatMap` used with arrays but works
* specifically with `Effect` instances, allowing you to avoid deeply nested
* effect structures.
*
* Since effects are immutable, `flatMap` always returns a new effect instead of
* changing the original one.
*
* **Example** (Choosing flatMap syntax variants)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
* const output: Array<unknown> = []
*
* const myEffect = Effect.succeed(1)
* const transformation = (n: number) => Effect.succeed(n + 1)
*
* const flatMappedWithPipe = pipe(myEffect, Effect.flatMap(transformation))
* const flatMappedWithDataFirst = Effect.flatMap(myEffect, transformation)
* const flatMappedWithMethod = myEffect.pipe(Effect.flatMap(transformation))
*
* void output.push(Effect.runSync(Effect.all([
*   flatMappedWithPipe,
*   flatMappedWithDataFirst,
*   flatMappedWithMethod
* ])))
* output // => [[2, 2, 2]]
* ```
*
* **Example** (Sequencing dependent effects)
*
* ```ts import.meta.vitest
* import { Data, Effect, pipe } from "effect"
*
* class DiscountRateError extends Data.TaggedError("DiscountRateError")<{}> {}
*
* // Function to apply a discount safely to a transaction amount
* const applyDiscount = (
*   total: number,
*   discountRate: number
* ): Effect.Effect<number, DiscountRateError> =>
*   discountRate === 0
*     ? Effect.fail(new DiscountRateError())
*     : Effect.succeed(total - (total * discountRate) / 100)
*
* // Simulated asynchronous task to fetch a transaction amount from database
* const fetchTransactionAmount = Effect.promise(() => Promise.resolve(100))
*
* // Chaining the fetch and discount application using `flatMap`
* const finalAmount = pipe(
*   fetchTransactionAmount,
*   Effect.flatMap((amount) => applyDiscount(amount, 5))
* )
*
* await Effect.runPromise(finalAmount) // => 95
* ```
*
* @see {@link tap} for a version that ignores the result of the effect.
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatMap = flatMap$2;
/**
* Flattens an `Effect` that produces another `Effect` into a single effect.
*
* **Example** (Flattening nested effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const nested = Effect.succeed(Effect.succeed("hello"))
*
* const program = Effect.gen(function*() {
*   const value = yield* Effect.flatten(nested)
*   yield* Effect.sync(() => { output.push(value) })
* })
*
* Effect.runSync(program)
* output // => ["hello"]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatten = flatten$1;
/**
* Runs this effect and then runs another effect, optionally using the first
* effect's success value to choose the next effect.
*
* **When to use**
*
* Use when you need one effect to run after another and the second effect may
* depend on the first effect's success value.
*
* **Details**
*
* When the second argument is an `Effect`, the first success value is discarded
* and the returned effect produces the second effect's value. When the second
* argument is a function, it receives the first success value and must return
* the next `Effect`.
*
* Failures or requirements from either effect are preserved in the returned
* effect.
*
* **Example** (Choosing andThen syntax variants)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
* const output: Array<unknown> = []
*
* const myEffect = Effect.succeed(1)
* const anotherEffect = Effect.succeed("done")
*
* const transformedWithPipe = pipe(myEffect, Effect.andThen(anotherEffect))
* const transformedWithDataFirst = Effect.andThen(myEffect, anotherEffect)
* const transformedWithMethod = myEffect.pipe(Effect.andThen(anotherEffect))
*
* void output.push(Effect.runSync(Effect.all([
*   transformedWithPipe,
*   transformedWithDataFirst,
*   transformedWithMethod
* ])))
* output // => [['done', 'done', 'done']]
* ```
*
* **Example** (Sequencing a discount calculation after fetching a total)
*
* ```ts import.meta.vitest
* import { Data, Effect, pipe } from "effect"
*
* class DiscountRateError extends Data.TaggedError("DiscountRateError")<{}> {}
*
* // Function to apply a discount safely to a transaction amount
* const applyDiscount = (
*   total: number,
*   discountRate: number
* ): Effect.Effect<number, DiscountRateError> =>
*   discountRate === 0
*     ? Effect.fail(new DiscountRateError())
*     : Effect.succeed(total - (total * discountRate) / 100)
*
* // Simulated asynchronous task to fetch a transaction amount from database
* const fetchTransactionAmount = Effect.promise(() => Promise.resolve(100))
*
* // Using Effect.map and Effect.flatMap
* const result1 = pipe(
*   fetchTransactionAmount,
*   Effect.map((amount) => amount * 2),
*   Effect.flatMap((amount) => applyDiscount(amount, 5))
* )
*
* await Effect.runPromise(result1) // => 190
*
* // Using Effect.andThen
* const result2 = pipe(
*   fetchTransactionAmount,
*   Effect.andThen((amount) => Effect.succeed(amount * 2)),
*   Effect.andThen((amount) => applyDiscount(amount, 5))
* )
*
* await Effect.runPromise(result2) // => 190
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const andThen = andThen$1;
/**
* Runs a side effect with the result of an effect without changing the original
* value.
*
* **When to use**
*
* Use when you need to run an effectful observation, such as logging or
* tracking, while passing the original success value to the next step.
*
* **Details**
*
* `tap` works similarly to `flatMap`, but it ignores the result of the function
* passed to it. The value from the previous effect remains available for the
* next part of the chain. Note that if the side effect fails, the entire chain
* will fail too.
*
* **Example** (Logging a step in a pipeline)
*
* ```ts import.meta.vitest
* import { Data, Effect, pipe } from "effect"
* const output: Array<unknown> = []
*
* class DiscountRateError extends Data.TaggedError("DiscountRateError")<{}> {}
*
* // Function to apply a discount safely to a transaction amount
* const applyDiscount = (
*   total: number,
*   discountRate: number
* ): Effect.Effect<number, DiscountRateError> =>
*   discountRate === 0
*     ? Effect.fail(new DiscountRateError())
*     : Effect.succeed(total - (total * discountRate) / 100)
*
* // Simulated asynchronous task to fetch a transaction amount from database
* const fetchTransactionAmount = Effect.promise(() => Promise.resolve(100))
*
* const finalAmount = pipe(
*   fetchTransactionAmount,
*   // Log the fetched transaction amount
*   Effect.tap((amount) => Effect.sync(() => { output.push(`Apply a discount to: ${amount}`) })),
*   // `amount` is still available!
*   Effect.flatMap((amount) => applyDiscount(amount, 5))
* )
*
* void output.push(await Effect.runPromise(finalAmount))
* output // => ["Apply a discount to: 100", 95]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const tap = tap$1;
/**
* Converts both success and failure of an `Effect` into a `Result` type.
*
* **When to use**
*
* Use when you want an `Effect`'s typed failures to be handled as `Result`
* data while preserving the original error value.
*
* **Details**
*
* This function converts an effect that may fail into an effect that always
* succeeds, wrapping the outcome in a `Result` type. The result will be
* `Result.Failure` if the effect fails, containing the recoverable error, or
* `Result.Success` if it succeeds, containing the result.
*
* Using this function, you can handle recoverable errors explicitly without
* causing the effect to fail. This is particularly useful in scenarios where
* you want to chain effects and manage both success and failure in the same
* logical flow.
*
* The resulting effect cannot fail directly because all recoverable failures
* are represented inside the `Result` type.
*
* **Gotchas**
*
* `result` only captures typed, recoverable failures. If the cause contains a
* defect, nothing is captured and every typed error is converted to a defect,
* preserving reason order and interrupts. A cause with only interruptions
* still fails the effect, but an interruption alongside a typed error does not
* prevent capture. The first typed error becomes a `Result.Failure` and the
* interruption is discarded.
*
* **Example** (Capturing success or failure as Result)
*
* ```ts import.meta.vitest
* import { Effect, Result } from "effect"
*
* const success = Effect.succeed(42)
* const failure = Effect.fail("Something went wrong")
*
* const program1 = Effect.result(success)
* const program2 = Effect.result(failure)
*
* Effect.runSync(program1) // => Result.succeed(42)
*
* Effect.runSync(program2) // => Result.fail("Something went wrong")
* ```
*
* @see {@link option} for a version that uses `Option` instead.
* @see {@link exit} for a version that encapsulates both recoverable errors and defects in an `Exit`.
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const result = result$1;
/**
* Converts success to `Option.some` and failure to `Option.none`.
*
* **When to use**
*
* Use when you only care whether an effect succeeds and want recoverable
* failures represented as `Option.none`.
*
* **Details**
*
* Success values become `Option.some`, recoverable failures become
* `Option.none`, and defects still fail the effect.
*
* **Gotchas**
*
* `option` only captures typed, recoverable failures as `Option.none`. If the
* cause contains a defect, nothing is captured and every typed error is
* converted to a defect, preserving reason order and interrupts. A cause with
* only interruptions still fails the effect, but an interruption alongside a
* typed error does not prevent capture. The effect succeeds with
* `Option.none()` and the interruption is discarded.
*
* `option` also discards typed failure values. Use `result` if the failure
* value matters.
*
* **Example** (Capturing success or failure as Option)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.all([
*   Effect.option(Effect.succeed(1)),
*   Effect.option(Effect.fail("missing"))
* ])
*
* Effect.runSync(program) // => [Option.some(1), Option.none()]
* ```
*
* @see {@link result} for a version that uses `Result` instead.
* @see {@link exit} for a version that encapsulates both recoverable errors and defects in an `Exit`.
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const option = option$1;
/**
* Transforms an effect to encapsulate both failure and success using the `Exit`
* data type.
*
* **When to use**
*
* Use when you need to inspect the full outcome, including typed failures, defects,
* and interruptions.
*
* **Details**
*
* `exit` wraps an effect's success or failure inside an `Exit` type, allowing
* you to handle both cases explicitly.
*
* If the running fiber is interrupted in an interruptible region, `exit`
* does not turn that interruption into an `Exit` value.
*
* **Example** (Capturing completion as Exit)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* const success = Effect.succeed(42)
* const failure = Effect.fail("Something went wrong")
*
* const program1 = Effect.exit(success)
* const program2 = Effect.exit(failure)
*
* Effect.runSync(program1) // => Exit.succeed(42)
*
* Effect.runSync(program2) // => Exit.fail("Something went wrong")
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
* @see {@link option} for a version that uses `Option` instead.
* @see {@link result} for a version that uses `Result` instead.
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const exit = exit$1;
/**
* Transforms the value inside an effect by applying a function to it.
*
* **When to use**
*
* Use to transform an effect's success value with a function that returns a
* plain value, producing a new effect without changing the original effect's
* typed error or context requirements.
*
* **Details**
*
* `map` takes a function and applies it to the value contained within an
* effect, creating a new effect with the transformed value.
*
* It's important to note that effects are immutable, meaning that the original
* effect is not modified. Instead, a new effect is returned with the updated
* value.
*
* **Example** (Choosing map syntax variants)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
* const output: Array<unknown> = []
*
* const myEffect = Effect.succeed(1)
* const transformation = (n: number) => n + 1
*
* const mappedWithPipe = pipe(myEffect, Effect.map(transformation))
* const mappedWithDataFirst = Effect.map(myEffect, transformation)
* const mappedWithMethod = myEffect.pipe(Effect.map(transformation))
*
* void output.push(Effect.runSync(Effect.all([
*   mappedWithPipe,
*   mappedWithDataFirst,
*   mappedWithMethod
* ])))
* output // => [[2, 2, 2]]
* ```
*
* **Example** (Adding a service charge)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
*
* const addServiceCharge = (amount: number) => amount + 1
*
* const fetchTransactionAmount = Effect.promise(() => Promise.resolve(100))
*
* const finalAmount = pipe(
*   fetchTransactionAmount,
*   Effect.map(addServiceCharge)
* )
*
* await Effect.runPromise(finalAmount) // => 101
* ```
*
* @see {@link mapError} for a version that operates on the error channel.
* @see {@link mapBoth} for a version that operates on both channels.
* @see {@link flatMap} or {@link andThen} for a version that can return a new effect.
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map = map$2;
/**
* Replaces the value inside an effect with a constant value.
*
* **When to use**
*
* Use to replace a successful value with a constant while preserving failures
* and requirements.
*
* **Details**
*
* `as` allows you to ignore the original value inside an effect and
* replace it with a new constant value.
*
* **Example** (Replacing a success value)
*
* ```ts import.meta.vitest
* import { Effect, pipe } from "effect"
*
* // Replaces the value 5 with the constant "new value"
* const program = pipe(Effect.succeed(5), Effect.as("new value"))
*
* Effect.runSync(program) // => "new value"
* ```
*
* @see {@link map} for deriving the replacement value from the success value
* @see {@link asVoid} for replacing the success value with `void`
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const as = as$1;
/**
* Maps the success value of an `Effect` to `Some`, preserving failures.
*
* **Example** (Wrapping success in Option.some)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.asSome(Effect.succeed(42))
*
* Effect.runSync(program) // => Option.some(42)
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const asSome = asSome$1;
/**
* Maps the success value of an `Effect` to `void`, preserving failures.
*
* **Example** (Discarding success values)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.asVoid(Effect.succeed(42))
*
* Effect.runSync(program) // => undefined
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const asVoid = asVoid$1;
/**
* Swaps an effect's success and failure channels.
*
* **When to use**
*
* Use to swap an `Effect`'s success and failure channels.
*
* **Details**
*
* For an `Effect<A, E, R>`, the returned effect has type `Effect<E, A, R>`.
*
* **Example** (Swapping success and failure channels)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* //      ┌─── Effect<number, string, never>
* //      ▼
* const program = Effect.fail("Oh uh!").pipe(Effect.as(2))
*
* //      ┌─── Effect<string, number, never>
* //      ▼
* const flipped = Effect.flip(program)
* Effect.runSync(flipped) // => "Oh uh!"
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const flip = flip$1;
/**
* Combines two effects into a single effect, producing a tuple with the results of both effects.
*
* **When to use**
*
* Use to combine exactly two effects into a tuple.
*
* **Details**
*
* The `zip` function executes the first effect (left) and then the second effect (right).
* Once both effects succeed, their results are combined into a tuple.
*
* Concurrency:
*
* By default, `zip` processes the effects sequentially. To execute the effects concurrently,
* use the `{ concurrent: true }` option.
*
* **Example** (Combining two effects sequentially)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task1 = Effect.succeed(1)
* const task2 = Effect.succeed("hello")
*
* // Combine the two effects together
* //
* //      ┌─── Effect<[number, string], never, never>
* //      ▼
* const program = Effect.zip(task1, task2)
*
* Effect.runSync(program) // => [1, 'hello']
* ```
*
* **Example** (Combining two effects concurrently)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task1 = Effect.succeed(1)
* const task2 = Effect.succeed("hello")
*
* // Run both effects concurrently using the concurrent option
* const program = Effect.zip(task1, task2, { concurrent: true })
*
* await Effect.runPromise(program) // => [1, 'hello']
* ```
*
* @see {@link zipWith} for a version that combines the results with a custom function.
* @see {@link all} for collecting a larger structure of effects.
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const zip = zip$1;
/**
* Combines two effects sequentially and applies a function to their results to
* produce a single value.
*
* **When to use**
*
* Use when you need to run two effects sequentially and combine their results
* with a function instead of keeping the results as a tuple.
*
* **Details**
*
* Concurrency:
*
* By default, the effects are run sequentially. To execute them concurrently,
* use the `{ concurrent: true }` option.
*
* **Example** (Combining two success values with a function)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task1 = Effect.succeed(1)
* const task2 = Effect.succeed("hello")
*
* const task3 = Effect.zipWith(
*   task1,
*   task2,
*   // Combines results into a single value
*   (number, string) => number + string.length
* )
*
* Effect.runSync(task3) // => 6
* ```
*
* @stability stable
* @category zipping
* @since 2.0.0
*/
const zipWith = zipWith$1;
const catch_ = catch_$1;
/**
* Catches and handles specific errors by their `_tag` field, which is used as a
* discriminator.
*
* **When to use**
*
* Use when you need to recover from one specific tagged error in an effect
* error channel.
*
* **Details**
*
* The error type must have a readonly `_tag` field. `catchTag` matches that
* field and only handles errors with the requested tag.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Handling a tagged error)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* class NetworkError {
*   readonly _tag = "NetworkError"
*   constructor(readonly message: string) {}
* }
*
* class ValidationError {
*   readonly _tag = "ValidationError"
*   constructor(readonly message: string) {}
* }
*
* const task: Effect.Effect<string, NetworkError | ValidationError> =
*   Effect.fail(new NetworkError("offline"))
*
* const program = Effect.catchTag(
*   task,
*   "NetworkError",
*   (error) => Effect.succeed(`Recovered from network error: ${error.message}`)
* )
*
* Effect.runSync(program) // => "Recovered from network error: offline"
* ```
*
* @see {@link catchTags} for handling multiple tagged errors in one call
* @see {@link catchIf} for recovering from errors that match a predicate
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const catchTag = catchTag$1;
/**
* Handles multiple errors in a single block of code using their `_tag` field.
*
* **When to use**
*
* Use when one recovery step should handle several tagged error types by
* matching their readonly `_tag` fields.
*
* **Details**
*
* Pass a handler table whose keys are tags, plus an optional fallback for
* unmatched errors.
*
* The error type must have a readonly `_tag` field to use `catchTags`. This
* field is used to identify and match errors.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Handling multiple tagged errors)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* // Define tagged error types
* class ValidationError extends Data.TaggedError("ValidationError")<{
*   message: string
* }> {}
*
* class NetworkError extends Data.TaggedError("NetworkError")<{
*   statusCode: number
* }> {}
*
* // An effect that might fail with multiple error types
* const program: Effect.Effect<string, ValidationError | NetworkError> =
*   Effect.fail(new NetworkError({ statusCode: 503 }))
*
* // Handle multiple error types at once
* const handled = Effect.catchTags(program, {
*   ValidationError: (error) =>
*     Effect.succeed(`Validation failed: ${error.message}`),
*   NetworkError: (error) => Effect.succeed(`Network error: ${error.statusCode}`)
* })
*
* Effect.runSync(handled) // => "Network error: 503"
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const catchTags = catchTags$1;
/**
* Catches a specific reason within a tagged error.
*
* **When to use**
*
* Use to handle one nested reason inside an `Effect`'s tagged error while
* preserving the parent error shape for unmatched reasons.
*
* **Details**
*
* Use this to handle nested error causes without removing the parent error
* from the error channel. The handler receives the unwrapped reason.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Handling an error reason)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class RateLimitError extends Data.TaggedError("RateLimitError")<{
*   retryAfter: number
* }> {}
*
* class QuotaExceededError extends Data.TaggedError("QuotaExceededError")<{
*   limit: number
* }> {}
*
* class AiError extends Data.TaggedError("AiError")<{
*   reason: RateLimitError | QuotaExceededError
* }> {}
*
* const program: Effect.Effect<string, AiError> = Effect.fail(
*   new AiError({ reason: new RateLimitError({ retryAfter: 30 }) })
* )
*
* // Handle rate limits specifically
* const handled = program.pipe(
*   Effect.catchReason("AiError", "RateLimitError", (reason) =>
*     Effect.succeed(`Retry after ${reason.retryAfter}s`)
*   )
* )
*
* Effect.runSync(handled) // => "Retry after 30s"
* ```
*
* @see {@link catchReasons} for handling several nested reason tags
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchReason = catchReason$1;
/**
* Catches multiple reasons within a tagged error using an object of handlers.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* Only own enumerable properties of `cases` are matched; inherited properties are ignored.
*
* **Example** (Handling multiple error reasons)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class RateLimitError extends Data.TaggedError("RateLimitError")<{
*   retryAfter: number
* }> {}
*
* class QuotaExceededError extends Data.TaggedError("QuotaExceededError")<{
*   limit: number
* }> {}
*
* class AiError extends Data.TaggedError("AiError")<{
*   reason: RateLimitError | QuotaExceededError
* }> {}
*
* const program: Effect.Effect<string, AiError> = Effect.fail(
*   new AiError({ reason: new QuotaExceededError({ limit: 100 }) })
* )
*
* const handled = program.pipe(
*   Effect.catchReasons("AiError", {
*     RateLimitError: (reason) =>
*       Effect.succeed(`Retry after ${reason.retryAfter}s`),
*     QuotaExceededError: (reason) =>
*       Effect.succeed(`Quota exceeded: ${reason.limit}`)
*   })
* )
*
* Effect.runSync(handled) // => "Quota exceeded: 100"
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchReasons = catchReasons$1;
/**
* Promotes nested reason errors into the Effect error channel, replacing
* the parent error.
*
* **Example** (Extracting the reason from a tagged error)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class RateLimitError extends Data.TaggedError("RateLimitError")<{
*   retryAfter: number
* }> {}
*
* class QuotaExceededError extends Data.TaggedError("QuotaExceededError")<{
*   limit: number
* }> {}
*
* class AiError extends Data.TaggedError("AiError")<{
*   reason: RateLimitError | QuotaExceededError
* }> {}
*
* const program: Effect.Effect<string, AiError> = Effect.fail(
*   new AiError({ reason: new RateLimitError({ retryAfter: 30 }) })
* )
*
* // Before: Effect<string, AiError>
* // After:  Effect<string, RateLimitError | QuotaExceededError>
* const unwrapped = program.pipe(Effect.unwrapReason("AiError"))
* Effect.runSync(Effect.flip(unwrapped))._tag // => "RateLimitError"
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const unwrapReason = unwrapReason$1;
/**
* Runs a recovery effect with the full cause of failure.
*
* **When to use**
*
* Use when you need to recover from an `Effect` by inspecting the full `Cause`,
* including recoverable failures, defects, and interruptions, instead of only
* the typed error value.
*
* **Details**
*
* The handler can recover from an interruption in the cause, such as one from
* `Effect.interrupt` or from joining an interrupted fiber.
*
* Interruption of the fiber running `catchCause` is different. In an
* interruptible region, the handler is skipped and the fiber runs its cleanup
* before exiting. A handler in an uninterruptible region can handle an
* interruption delivered in an inner interruptible region. A pending request
* alone neither invokes that handler nor adds an interruption to an unrelated
* failure while the fiber remains uninterruptible.
*
* Defects are unexpected errors that typically shouldn't be recovered from, as
* they often indicate serious issues. However, in some cases, such as
* dynamically loaded plugins, controlled recovery might be needed.
*
* **Example** (Recovering from full failure causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
* const output: Array<unknown> = []
*
* // An effect that might fail in different ways
* const program = Effect.die("Something went wrong")
*
* // Recover from any cause (including defects)
* const recovered = Effect.catchCause(program, (cause) => {
*   if (Cause.hasDies(cause)) {
*     return Effect.sync(() => { output.push("Caught defect") }).pipe(
*       Effect.as("Recovered from defect")
*     )
*   }
*   return Effect.succeed("Unknown error")
* })
*
* void output.push(Effect.runSync(recovered))
* output // => ["Caught defect", "Recovered from defect"]
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchCause = catchCause$2;
/**
* Recovers from defects using a provided recovery function.
*
* **When to use**
*
* Use when you need to report or translate defects at integration boundaries.
*
* **Details**
*
* `catchDefect` handles unexpected defects, such as thrown exceptions or
* values passed to `die`, without catching typed failures or interruptions.
*
* When to Recover from Defects:
*
* Defects are unexpected errors that typically should not be recovered from, as
* they often indicate serious issues. In some cases, such as dynamically loaded
* plugins, controlled recovery may be needed.
*
* **Gotchas**
*
* `catchDefect` recovers any cause that contains a defect, including causes
* that also contain typed errors. Typed error handlers such as `catch` skip
* those causes, so defects always take precedence.
*
* **Example** (Recovering from defects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // An effect that might throw an unexpected error (defect)
* const program = Effect.sync(() => {
*   throw new Error("Unexpected error")
* })
*
* // Recover from defects only
* const recovered = Effect.catchDefect(program, (defect) => {
*   return Effect.sync(() => { output.push(`Caught defect: ${(defect as Error).message}`) }).pipe(
*     Effect.as("Recovered from defect")
*   )
* })
*
* void output.push(Effect.runSync(recovered))
* output // => ["Caught defect: Unexpected error", "Recovered from defect"]
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchDefect = catchDefect$1;
/**
* Recovers from specific errors using a `Predicate` or `Refinement`.
*
* **When to use**
*
* Use when you need to recover from errors that match a condition.
*
* **Details**
*
* Use a `Refinement` for type narrowing or a `Predicate` for simple boolean
* matching. Non-matching errors re-fail with the original cause. Defects and
* interrupts are not caught.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Recovering when a predicate matches)
*
* ```ts import.meta.vitest
* import { Data, Effect, Filter } from "effect"
*
* class NotFound extends Data.TaggedError("NotFound")<{ id: string }> {}
*
* const program = Effect.fail(new NotFound({ id: "user-1" }))
*
* // With a refinement
* const recovered = program.pipe(
*   Effect.catchIf(
*     (error): error is NotFound => error._tag === "NotFound",
*     (error) => Effect.succeed(`missing:${error.id}`)
*   )
* )
*
* // With a Filter
* const recovered2 = program.pipe(
*   Effect.catchFilter(
*     Filter.tagged("NotFound"),
*     (error) => Effect.succeed(`missing:${error.id}`)
*   )
* )
*
* Effect.runSync(Effect.all([recovered, recovered2])) // => ['missing:user-1', 'missing:user-1']
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const catchIf = catchIf$1;
/**
* Recovers from specific errors using a `Filter`.
*
* **When to use**
*
* Use to recover from typed `Effect` errors with a reusable `Filter` when
* matching can also narrow or transform the error before choosing the recovery
* effect.
*
* **Details**
*
* The filter runs on typed failures extracted from the `Cause`. Successful
* filter results are passed to `f`; failed filter results are passed to
* `orElse` when provided. Without `orElse`, the original failure cause is
* preserved.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* @see {@link catchIf} for predicate-based recovery from typed errors
* @see {@link catchTag} for recovering from a single tagged error
* @see {@link catchTags} for recovering from several tagged errors
* @see {@link catchCauseFilter} for filtering full causes instead of typed errors
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchFilter = catchFilter$1;
/**
* Catches `NoSuchElementError` failures and converts them to `Option.none`.
*
* **When to use**
*
* Use when you expect missing-value failures and want them to become an
* optional success while all other failures keep failing.
*
* **Details**
*
* Success values become `Option.some`, `NoSuchElementError` becomes
* `Option.none`, and all other errors are preserved.
*
* **Example** (Recovering from missing Option values)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* const some = Effect.fromNullishOr(1).pipe(Effect.catchNoSuchElement)
* const none = Effect.fromNullishOr(null).pipe(Effect.catchNoSuchElement)
*
* void output.push(Effect.runSync(some))
* void output.push(Effect.runSync(none))
* output // => [Option.some(1), Option.none()]
* ```
*
* @see {@link fromOption} for converting `Option.none` into `NoSuchElementError`
* @see {@link fromNullishOr} for converting nullish values into `NoSuchElementError`
* @see {@link option} for converting any failure into `Option.none`
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchNoSuchElement = catchNoSuchElement$1;
/**
* Recovers from specific failures based on a predicate.
*
* **When to use**
*
* Use to recover an `Effect` from full causes selected by a predicate.
*
* **Details**
*
* This function allows you to conditionally catch and recover from failures
* that match a specific predicate. This is useful when you want to handle
* only certain types of errors while letting others propagate.
*
* The failure handler is skipped if the running fiber is interrupted in an
* interruptible region.
*
* **Example** (Recovering from selected causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
* const output: Array<unknown> = []
*
* const httpRequest = Effect.fail("Network Error")
*
* // Only catch network-related failures
* const program = Effect.catchCauseIf(
*   httpRequest,
*   Cause.hasFails,
*   (cause) =>
*     Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push(`Caught network error: ${Cause.squash(cause)}`) })
*       return "Fallback response"
*     })
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Caught network error: Network Error", "Fallback response"]
* ```
*
* @see {@link catchCause} for recovering from every cause
* @see {@link catchCauseFilter} for selecting full causes with a `Filter`
* @see {@link catchIf} for predicate-based recovery from typed errors
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchCauseIf = catchCauseIf$1;
/**
* Recovers from specific failures based on a `Filter`.
*
* **When to use**
*
* Use when you need to recover an `Effect` only from causes selected by a
* `Filter`, while giving the recovery both the selected value and the original
* `Cause`.
*
* **Details**
*
* The filter is applied to the full `Cause`. When it succeeds, the handler
* receives the selected value and the original cause. When it fails, the effect
* re-fails with the residual cause returned by the filter.
*
* The failure handler is skipped if the running fiber is interrupted in an
* interruptible region.
*
* @see {@link catchCauseIf} for predicate-based cause selection
* @see {@link catchFilter} for filtering typed error values instead of full causes
* @see {@link catchCause} for recovering from every cause without filtering
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchCauseFilter = catchCauseFilter$1;
/**
* Transforms the failure value of an effect without changing its success value.
*
* **When to use**
*
* Use to translate an `Effect`'s typed failures while leaving successful values
* unchanged.
*
* **Details**
*
* Only the failure channel is transformed. The success channel and requirements
* are preserved.
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* **Example** (Transforming the error channel)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class TaskError extends Data.TaggedError("TaskError")<{ readonly message: string }> {}
*
* //      ┌─── Effect<number, string, never>
* //      ▼
* const simulatedTask = Effect.fail("Oh no!").pipe(Effect.as(1))
*
* //      ┌─── Effect<number, TaskError, never>
* //      ▼
* const mapped = Effect.mapError(
*   simulatedTask,
*   (message) => new TaskError({ message })
* )
* Effect.runSync(Effect.flip(mapped)).message // => "Oh no!"
* ```
*
* @see {@link map} for a version that operates on the success channel.
* @see {@link mapBoth} for a version that operates on both channels.
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const mapError = mapError$2;
/**
* Applies transformations to both the success and error channels of an effect.
*
* **When to use**
*
* Use to transform both success and failure channels of an `Effect` without
* changing whether it succeeds or fails.
*
* **Details**
*
* This function takes two map functions as arguments: one for the error channel
* and one for the success channel. You can use it when you want to modify both
* the error and the success values without altering the overall success or
* failure status of the effect.
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* **Example** (Transforming success and failure channels)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class TaskError extends Data.TaggedError("TaskError")<{ readonly message: string }> {}
*
* //      ┌─── Effect<number, string, never>
* //      ▼
* const simulatedTask = Effect.fail("Oh no!").pipe(Effect.as(1))
*
* //      ┌─── Effect<boolean, TaskError, never>
* //      ▼
* const modified = Effect.mapBoth(simulatedTask, {
*   onFailure: (message) => new TaskError({ message }),
*   onSuccess: (n) => n > 0
* })
* Effect.runSync(Effect.flip(modified)).message // => "Oh no!"
* ```
*
* @see {@link map} for a version that operates on the success channel.
* @see {@link mapError} for a version that operates on the error channel.
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const mapBoth = mapBoth$1;
/**
* Converts typed failures from the error channel into defects, removing the
* error type from the returned effect.
*
* **When to use**
*
* Use when you need to turn an `Effect` typed failure that represents an
* unrecoverable bug or invalid state into a defect.
*
* **Example** (Converting typed failures into defects)
*
* ```ts import.meta.vitest
* import { Data, Effect, Exit } from "effect"
*
* class DivideByZeroError extends Data.TaggedError("DivideByZeroError")<{}> {}
*
* const divide = (a: number, b: number) =>
*   b === 0
*     ? Effect.fail(new DivideByZeroError())
*     : Effect.succeed(a / b)
*
* //      ┌─── Effect<number, never, never>
* //      ▼
* const program = Effect.orDie(divide(1, 0))
*
* Effect.runSyncExit(program) // => Exit.die(new DivideByZeroError())
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const orDie = orDie$1;
/**
* Runs an effectful operation when the source effect fails, while preserving
* the original failure when the operation succeeds.
*
* **Details**
*
* Use this for logging, metrics, or other failure-side observations. If the
* operation passed to `tapError` fails, that error is also represented in the
* returned effect's error channel.
*
* **Example** (Running effects on failure)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* // Simulate a task that fails with an error
* const task: Effect.Effect<number, string> = Effect.fail("NetworkError")
*
* // Use tapError to log the error message when the task fails
* const tapping = Effect.tapError(
*   task,
*   (error) => Effect.sync(() => { output.push(`expected error: ${error}`) })
* )
*
* void output.push(Effect.runSyncExit(tapping))
* output // => ["expected error: NetworkError", Exit.fail("NetworkError")]
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const tapError = tapError$1;
/**
* Runs an effectful handler when a failure's `_tag` matches.
*
* **Details**
*
* Use this with tagged-union errors to perform side effects for one tag or a
* list of tags. When the handler succeeds, the original failure is preserved;
* if the handler fails, its error is also included in the returned effect.
*
* **Example** (Running effects for tagged failures)
*
* ```ts import.meta.vitest
* import { Data, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* class NetworkError extends Data.TaggedError("NetworkError")<{
*   statusCode: number
* }> {}
*
* class ValidationError extends Data.TaggedError("ValidationError")<{
*   field: string
* }> {}
*
* const task: Effect.Effect<number, NetworkError | ValidationError> =
*   Effect.fail(new NetworkError({ statusCode: 504 }))
*
* const program = Effect.tapErrorTag(task, "NetworkError", (error) =>
*   Effect.sync(() => { output.push(`expected error: ${error.statusCode}`) })
* )
*
* void output.push(Effect.runSyncExit(program))
* output // => ["expected error: 504", Exit.fail(new NetworkError({ statusCode: 504 }))]
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const tapErrorTag = tapErrorTag$1;
/**
* Runs an effectful operation with the full `Cause` when the source effect
* fails.
*
* **When to use**
*
* Use when failure observation needs typed failures, defects, and interruptions
* rather than only the typed error value.
*
* **Details**
*
* Use this to log or inspect typed failures, defects, and interruptions. When
* the operation succeeds, the original cause is preserved. If the operation
* fails, its error is also represented in the returned effect.
*
* The observer is skipped if the running fiber is interrupted in an
* interruptible region.
*
* **Example** (Observing full failure causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.fail("Something went wrong")
*
* const program = Effect.tapCause(
*   task,
*   (cause) => Effect.sync(() => { output.push(`Logging cause: ${Cause.squash(cause)}`) })
* )
*
* void output.push(Effect.runSyncExit(program))
* output // => ["Logging cause: Something went wrong", Exit.fail("Something went wrong")]
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const tapCause = tapCause$1;
/**
* Executes a side effect conditionally when a failed effect's cause matches a predicate.
*
* **Details**
*
* This function allows you to tap into the cause of an effect's failure only when
* the cause matches a specific predicate. This is useful for conditional logging,
* monitoring, or other side effects based on the type of failure.
*
* The observer is skipped if the running fiber is interrupted in an
* interruptible region.
*
* **Example** (Observing selected failure causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.fail("Network timeout")
*
* // Only log causes that contain failures (not interrupts or defects)
* const program = Effect.tapCauseIf(
*   task,
*   Cause.hasFails,
*   (cause) => Effect.sync(() => { output.push(`Logging failure cause: ${Cause.squash(cause)}`) })
* )
*
* void output.push(Effect.runSyncExit(program))
* output // => ["Logging failure cause: Network timeout", Exit.fail("Network timeout")]
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const tapCauseIf = tapCauseIf$1;
/**
* Executes a side effect conditionally when a failed effect's cause passes a filter.
*
* **When to use**
*
* Use when you need to observe only failure causes selected by a `Filter`,
* while giving the side effect both the selected value and the original
* `Cause`.
*
* **Details**
*
* A successful filter result runs the side effect with the selected value and
* original cause. A failed filter result skips the side effect and preserves the
* original cause.
*
* The observer is skipped if the running fiber is interrupted in an
* interruptible region.
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
* @see {@link tapCauseIf} for selecting causes with a boolean predicate
* @see {@link tapCause} for observing every failure cause
* @see {@link catchCauseFilter} for recovering from selected causes instead of only observing them
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const tapCauseFilter = tapCauseFilter$1;
/**
* Runs an effectful operation when the source effect dies with a defect.
*
* **Details**
*
* Use this for diagnostics such as logging unexpected thrown exceptions or
* values passed to `die`. Recoverable failures are not handled. When the
* operation succeeds, the original defect is preserved; if the operation fails,
* its error is also represented in the returned effect.
*
* **Example** (Observing defects)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* // Simulate a severe failure in the system
* const task2: Effect.Effect<number> = Effect.die(
*   "Something went wrong"
* )
*
* // Log the defect using tapDefect
* const tapping2 = Effect.tapDefect(
*   task2,
*   (defect) => Effect.sync(() => { output.push(`defect: ${defect}`) })
* )
*
* void output.push(Effect.runSyncExit(tapping2))
* output // => ["defect: Something went wrong", Exit.die("Something went wrong")]
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const tapDefect = tapDefect$1;
/**
* Retries an effect until it succeeds, discarding failures.
*
* **Details**
*
* Yields between attempts so other fibers can run.
*
* **Example** (Retrying until success)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* let attempts = 0
*
* const flaky = Effect.gen(function*() {
*   attempts++
*   yield* Effect.sync(() => { output.push(`Attempt ${attempts}`) })
*   if (attempts < 3) {
*     return yield* Effect.fail("Not ready")
*   }
*   return "Ready"
* })
*
* const program = Effect.eventually(flaky)
*
* void output.push(await Effect.runPromise(program))
* output // => ["Attempt 1", "Attempt 2", "Attempt 3", "Ready"]
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const eventually = eventually$1;
/**
* Retries typed failures from an effect according to a retry policy.
*
* **When to use**
*
* Use when you need to rerun an effect after transient typed failures, such as
* network issues or temporary resource unavailability.
*
* **Details**
*
* The policy can be a `Schedule`, a schedule builder, or a `Retry.Options`
* object using `schedule`, `times`, `while`, or `until`. If a retry eventually
* succeeds, the returned effect succeeds with that value. If the policy stops
* while the effect is still failing, the last failure is propagated.
*
* Scheduled delays use the context's `Clock`.
*
* **Gotchas**
*
* The source effect is always evaluated once before any retry policy is
* applied. For example, `Schedule.recurs(3)` allows up to three retries after
* the initial attempt.
*
* Defects take precedence over typed errors. A failure whose cause contains a
* defect is not retried and is propagated with every typed error converted to a
* defect. A typed error alongside an interruption is retried.
*
* **Example** (Retrying with a schedule)
*
* ```ts import.meta.vitest
* import { Data, Effect, Schedule } from "effect"
*
* class AttemptError extends Data.TaggedError("AttemptError")<{ readonly attempt: number }> {}
*
* let attempt = 0
* const task = Effect.callback<string, AttemptError>((resume) => {
*   attempt++
*   if (attempt <= 2) {
*     resume(Effect.fail(new AttemptError({ attempt })))
*   } else {
*     resume(Effect.succeed("Success!"))
*   }
* })
*
* const policy = Schedule.recurs(5)
* const program = Effect.retry(task, policy)
*
* await Effect.runPromise(program) // => "Success!"
* ```
*
* @see {@link retryOrElse} for a version that allows you to run a fallback.
* @see {@link repeat} if your retry condition is based on successful outcomes rather than errors.
* @stability stable
* @category error handling
* @since 2.0.0
*/
const retry = retry$1;
/**
* Retries a failing effect and runs a fallback effect if retries are exhausted.
*
* **When to use**
*
* Use when you want to handle failures gracefully by specifying an alternative
* action after repeated failures.
*
* **Details**
*
* The `Effect.retryOrElse` function attempts to retry a failing effect multiple
* times according to a defined {@link Schedule} policy.
*
* If the retries are exhausted and the effect still fails, it runs a fallback
* effect instead.
*
* Scheduled delays use the context's `Clock`.
*
* **Gotchas**
*
* Defects take precedence over typed errors. A failure whose cause contains a
* defect is not retried and is propagated with every typed error converted to a
* defect. A typed error alongside an interruption is retried. When the cause
* contains a defect, `orElse` does not run.
* This applies to source failures only; policy failures propagate unchanged.
*
* **Example** (Falling back after retries are exhausted)
*
* ```ts import.meta.vitest
* import { Data, Effect, Schedule } from "effect"
* const output: Array<unknown> = []
*
* class NetworkTimeoutError extends Data.TaggedError("NetworkTimeoutError")<{}> {}
*
* let attempt = 0
* const networkRequest = Effect.gen(function*() {
*   attempt++
*   yield* Effect.sync(() => { output.push(`Network attempt ${attempt}`) })
*   if (attempt < 3) {
*     return yield* Effect.fail(new NetworkTimeoutError())
*   }
*   return "Network data"
* })
*
* // Retry up to 2 times, then fall back to cached data
* const program = Effect.retryOrElse(
*   networkRequest,
*   Schedule.recurs(2),
*   (error, retryCount) =>
*     Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push(`All ${retryCount} retries failed, using cache`) })
*       return "Cached data"
*     })
* )
*
* void output.push(await Effect.runPromise(program))
* output // => ["Network attempt 1", "Network attempt 2", "Network attempt 3", "Network data"]
* ```
*
* @see {@link retry} for a version that does not run a fallback effect.
* @stability stable
* @category error handling
* @since 2.0.0
*/
const retryOrElse = retryOrElse$1;
/**
* Exposes an effect's full failure cause in the error channel as `Cause<E>`.
*
* **Details**
*
* Use `sandbox` when downstream error handling needs to distinguish typed
* failures, defects, and interruptions. Use `Effect.catch(Effect.failCause)` to
* restore the original typed error channel after cause-level handling.
*
* Interrupting the running fiber in an interruptible region bypasses the
* error channel.
*
* **Example** (Exposing failures as causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
*
* const task = Effect.fail("Something went wrong")
*
* // Sandbox exposes the full cause as the error type
* const program = Effect.gen(function*() {
*   const result = yield* Effect.flip(Effect.sandbox(task))
*   return `Caught cause: ${Cause.squash(result)}`
* })
*
* Effect.runSync(program) // => "Caught cause: Something went wrong"
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const sandbox = sandbox$1;
/**
* Discards both the success and failure values of an effect.
*
* **When to use**
*
* Use when an effect should run for its side effects while both success and
* failure values are discarded.
*
* **Details**
*
* Use the `log` option to emit the full {@link Cause} when the effect fails,
* and `message` to prepend a custom log message.
* Set `log: "Unhandled"` to read `References.UnhandledLogLevel` when the
* failure occurs; `undefined` disables logging. Minimum log level filtering
* still applies.
*
* **Gotchas**
*
* Defects take precedence over typed errors. If the cause also contains a
* defect, the failure is not ignored and is propagated with every typed error
* converted to a defect. An interruption alongside a typed error does not
* prevent the error from being ignored.
*
* **Example** (Discarding success and failure values)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* //      ┌─── Effect<number, string, never>
* //      ▼
* const task = Effect.fail("Uh oh!").pipe(Effect.as(5))
*
* //      ┌─── Effect<void, never, never>
* //      ▼
* const program = task.pipe(Effect.ignore)
* Effect.runSync(program) // => undefined
* ```
*
* **Example** (Logging failures while ignoring results)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task = Effect.fail("Uh oh!")
*
* const program = task.pipe(Effect.ignore)
* Effect.runSync(program) // => undefined
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const ignore = ignore$1;
/**
* Ignores the effect's failure cause, including defects and interruptions.
*
* **When to use**
*
* Use when a best-effort effect should never fail, even from defects or
* interruption, and optional cause logging is enough.
*
* **Details**
*
* Use the `log` option to emit the full {@link Cause} when the effect fails,
* and `message` to prepend a custom log message.
* Set `log: "Unhandled"` to read `References.UnhandledLogLevel` when the
* failure occurs; `undefined` disables logging. Minimum log level filtering
* still applies.
*
* **Example** (Ignoring failures and logging causes)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task = Effect.fail("boom")
*
* const program = task.pipe(Effect.ignoreCause)
* Effect.runSync(program) // => undefined
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const ignoreCause = ignoreCause$1;
/**
* Applies an `ExecutionPlan` to an effect, retrying with step-provided resources
* until it succeeds or the plan is exhausted.
*
* **Details**
*
* Each attempt updates `ExecutionPlan.CurrentMetadata` (attempt and step index),
* and retry timing is derived per step (the first attempt uses the remaining
* attempts schedule; later retries apply the step schedule at least once).
*
* Attempts can be observed from outside the effect by passing
* `options.onEvent`, which receives an `ExecutionPlan.Event` before each
* attempt and after it settles. The handler is awaited inline before and after
* every attempt, so events are strictly ordered; keep it cheap. It cannot
* fail, which keeps observation from changing the plan's outcome, and its
* requirements are added to the resulting effect. Terminal events run like
* finalizers, so they are emitted even when the attempt is interrupted.
*
* **Example** (Retrying with an execution plan)
*
* ```ts import.meta.vitest
* import { Context, Effect, ExecutionPlan, Layer } from "effect"
*
* const Endpoint = Context.Service<{ url: string }>("Endpoint")
*
* const fetchUrl = Effect.gen(function*() {
*   const endpoint = yield* Effect.service(Endpoint)
*   if (endpoint.url === "bad") {
*     return yield* Effect.fail("Unavailable")
*   }
*   return endpoint.url
* })
*
* const plan = ExecutionPlan.make(
*   { provide: Layer.succeed(Endpoint, { url: "bad" }), attempts: 2 },
*   { provide: Layer.succeed(Endpoint, { url: "good" }) }
* )
*
* const program = Effect.withExecutionPlan(fetchUrl, plan)
* Effect.runSync(program) // => "good"
* ```
*
* **Example** (Observing execution-plan attempts)
*
* ```ts import.meta.vitest
* import { Context, Effect, ExecutionPlan, Layer } from "effect"
*
* const Endpoint = Context.Service<{ url: string }>("Endpoint")
*
* const fetchUrl = Effect.gen(function*() {
*   const endpoint = yield* Effect.service(Endpoint)
*   if (endpoint.url === "bad") {
*     return yield* Effect.fail("Unavailable")
*   }
*   return endpoint.url
* })
*
* const plan = ExecutionPlan.make(
*   { provide: Layer.succeed(Endpoint, { url: "bad" }) },
*   { provide: Layer.succeed(Endpoint, { url: "good" }) }
* )
*
* const events: Array<string> = []
* const program = Effect.withExecutionPlan(fetchUrl, plan, {
*   onEvent: (event) => Effect.sync(() => events.push(`${event._tag}:${event.stepIndex}`))
* })
*
* await Effect.runPromise(program) // => "good"
*
* events // => ["AttemptStart:0", "AttemptFailure:0", "AttemptStart:1", "AttemptSuccess:1"]
* ```
*
* @stability unstable
* @category error handling
* @since 3.16.0
*/
const withExecutionPlan = withExecutionPlan$1;
/**
* Runs an effect and reports any errors to the configured `ErrorReporter`s.
*
* **Details**
*
* If the `defectsOnly` option is set to `true`, only defects (unrecoverable
* errors) will be reported, while regular failures will be ignored.
*
* @stability unstable
* @category error handling
* @since 4.0.0
*/
const withErrorReporting = withErrorReporting$1;
/**
* Recovers from a typed failure by producing a fallback success value.
*
* **Details**
*
* If the source effect succeeds, its value is preserved. If it fails in the
* error channel, `orElseSucceed` evaluates the fallback with that error and
* succeeds with the returned value, removing the typed error from the returned
* effect.
*
* Defects and interruptions are not recovered by this operator.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Replacing failures with a value)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* const validate = (age: number): Effect.Effect<number, string> => {
*   if (age < 0) {
*     return Effect.fail("NegativeAgeError")
*   } else if (age < 18) {
*     return Effect.fail("IllegalAgeError")
*   } else {
*     return Effect.succeed(age)
*   }
* }
*
* const program = Effect.orElseSucceed(validate(-1), (error) => error === "IllegalAgeError" ? 18 : 0)
*
* Effect.runSyncExit(program) // => Exit.succeed(0)
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const orElseSucceed = orElseSucceed$1;
/**
* Runs a sequence of effects and returns the result of the first successful
* one.
*
* **When to use**
*
* Use when you have prioritized fallback `Effect`s, such as attempting
* multiple APIs, reading configuration from several sources, or trying
* alternative resource locations in order.
*
* **Details**
*
* This function executes the provided effects in sequence, stopping at the
* first success. If an effect succeeds, its result is returned immediately and
* no further effects in the sequence are executed.
*
* If all effects fail, the returned effect fails with the error from the last
* effect. If the collection is empty, the returned effect defects with an
* `Error` whose message is `"Received an empty collection of effects"`.
*
* **Example** (Trying alternatives until one succeeds)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const primary = Effect.fail("primary unavailable")
* const secondary = Effect.succeed("secondary result")
* const tertiary = Effect.sync(() => {
*   throw new Error("not evaluated")
* })
*
* const program = Effect.firstSuccessOf([
*   primary,
*   secondary,
*   tertiary
* ])
*
* Effect.runSync(program) // => "secondary result"
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const firstSuccessOf = firstSuccessOf$1;
/**
* Adds a time limit to an effect, triggering a timeout if the effect exceeds
* the duration.
*
* **When to use**
*
* Use when you need a timeout of an `Effect` to be represented as a typed
* failure.
*
* **Details**
*
* The `timeout` function allows you to specify a time limit for an
* effect's execution. If the effect does not complete within the given time, a
* `TimeoutError` is raised after the source fiber finishes its cleanup.
*
* Any contender the timeout starts (source or timer) is initially
* interruptible, even when the timeout runs in an uninterruptible region. The
* timer uses the context's `Clock`.
*
* **Gotchas**
*
* If the timeout wins, the source is interrupted and the returned effect waits
* for the source fiber to finish, including its finalizers. The duration
* determines when interruption is requested, not a deadline for completion.
* If the source enters its own uninterruptible region, completion can be
* delayed until that region finishes. The eventual source result is
* discarded and the timeout failure is still returned.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Failing when work takes too long)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const timedEffect = Effect.never.pipe(Effect.timeout(0))
* const error = await Effect.runPromise(Effect.flip(timedEffect))
* error._tag // => "TimeoutError"
* ```
*
* @see {@link timeoutOption} for returning `Option.none` on timeout.
* @see {@link timeoutOrElse} for a version that allows specifying both success and timeout handlers.
*
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const timeout = timeout$1;
/**
* Runs an effect with a time limit and represents only the timeout case as
* `Option.none`.
*
* **When to use**
*
* Use when a timeout of an `Effect` should be handled as `Option.none`.
*
* **Details**
*
* If the source effect succeeds before the timeout, the returned effect
* succeeds with `Option.some(value)`. If the timeout wins, the source effect is
* interrupted and the returned effect succeeds with `Option.none`. If the
* source effect fails before the timeout, that failure is preserved.
*
* Any contender the timeout starts (source or timer) is initially
* interruptible, even when the timeout runs in an uninterruptible region. The
* timer uses the context's `Clock`.
*
* **Gotchas**
*
* If the timeout wins, the source is interrupted and the returned effect waits
* for the source fiber to finish, including its finalizers. The duration
* determines when interruption is requested, not a deadline for completion.
* If the source enters its own uninterruptible region, completion can be
* delayed until that region finishes. The eventual source result is
* discarded and the timeout still produces `Option.none`.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Returning None on timeout)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const timedOutEffect = Effect.never.pipe(Effect.timeoutOption(0))
* await Effect.runPromise(timedOutEffect) // => Option.none()
* ```
*
* @see {@link timeout} for a version that raises a `TimeoutError`.
* @see {@link timeoutOrElse} for a version that allows specifying both success and timeout handlers.
*
* @stability stable
* @category delays & timeouts
* @since 3.1.0
*/
const timeoutOption = timeoutOption$1;
/**
* Applies a timeout to an effect, lazily evaluating `orElse` after interrupting
* the source and waiting for its cleanup if the timeout is reached.
*
* **Details**
*
* Any contender the timeout starts (source or timer) is initially
* interruptible, even when the timeout runs in an uninterruptible region. The
* timer uses the context's `Clock`.
*
* **Gotchas**
*
* If the timeout wins, the source is interrupted and the returned effect waits
* for the source fiber to finish, including its finalizers. The duration
* determines when interruption is requested, not a deadline for completion.
* If the source enters its own uninterruptible region, completion can be
* delayed until that region finishes. The eventual source result is
* discarded and the timeout still selects `orElse`.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Falling back on timeout)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.timeoutOrElse(Effect.never, {
*   duration: 0,
*   orElse: () => Effect.sync(() => { output.push("Query timed out, using cached data") }).pipe(
*     Effect.as("Cached result")
*   )
* })
*
* void output.push(await Effect.runPromise(program))
* output // => ["Query timed out, using cached data", "Cached result"]
* ```
*
* @see {@link timeout} for failing with a `TimeoutError`.
* @see {@link timeoutOption} for returning `Option.none` on timeout.
*
* @stability stable
* @category delays & timeouts
* @since 4.0.0
*/
const timeoutOrElse = timeoutOrElse$1;
/**
* Delays the start of an effect by the specified duration using the context's
* `Clock`.
*
* **Example** (Delaying an effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.delay(Effect.sync(() => { output.push("Delayed message") }), 0)
*
* await Effect.runPromise(program)
* output // => ["Delayed message"]
* ```
*
* @see {@link sleep} for waiting with the current clock
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const delay = delay$1;
/**
* Returns an effect that suspends the current fiber for the specified duration
* using the context's `Clock`, without blocking a JavaScript thread.
*
* **Example** (Pausing without blocking)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Start") })
*   yield* Effect.sleep(0)
*   yield* Effect.sync(() => { output.push("End") })
* })
*
* await Effect.runPromise(program)
* output // => ["Start", "End"]
* ```
*
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const sleep = sleep$1;
/**
* Returns the runtime duration of an effect together with its result.
*
* **Details**
*
* The original success, failure, or interruption is preserved; only the success
* value is paired with the duration.
*
* **Example** (Measuring execution time)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const [, value] = yield* Effect.timed(Effect.succeed("ok"))
*   return value
* })
*
* Effect.runSync(program) // => "ok"
* ```
*
* @stability stable
* @category delays & timeouts
* @since 2.0.0
*/
const timed = timed$1;
/**
* Runs multiple effects concurrently and returns the first successful result.
*
* **When to use**
*
* Use when early failures should be ignored until a success occurs
* or all effects fail.
*
* **Details**
*
* Early failures do not finish the race; `raceAll` keeps waiting until one
* effect succeeds or every effect has failed. If one succeeds, any
* still-running contenders are interrupted. If every effect fails, the
* returned effect fails with a cause containing the collected failure reasons.
*
* Any contender the race starts is initially interruptible, even when the race
* runs in an uninterruptible region.
*
* The returned effect completes only after the interrupted participants have
* finished, including their finalizers.
*
* **Gotchas**
*
* If a losing effect enters its own uninterruptible region, the race waits
* for that region to finish. The losing result is discarded.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Racing many effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const raced = Effect.raceAll([
*   Effect.succeed("Fast"),
*   Effect.never
* ])
* await Effect.runPromise(raced) // => "Fast"
* ```
*
* @see {@link race} for a version that handles only two effects.
* @stability stable
* @category racing
* @since 2.0.0
*/
const raceAll = raceAll$1;
/**
* Runs multiple effects concurrently and completes with the first effect to
* finish, whether it succeeds or fails.
*
* **Details**
*
* The race requests interruption of any still-running losers. Use `raceAll`
* when early failures should be ignored until a success occurs or all effects
* fail.
*
* Any contender the race starts is initially interruptible, even when the race
* runs in an uninterruptible region.
*
* The returned effect completes only after the interrupted participants have
* finished, including their finalizers.
*
* **Gotchas**
*
* If a losing effect enters its own uninterruptible region, the race waits
* for that region to finish. The losing result is discarded.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Taking the first settled result)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const raced = Effect.raceAllFirst([
*   Effect.fail("First failed"),
*   Effect.never
* ])
* await Effect.runPromise(Effect.flip(raced)) // => "First failed"
* ```
*
* @stability stable
* @category racing
* @since 4.0.0
*/
const raceAllFirst = raceAllFirst$1;
/**
* Races two effects and returns the first successful result.
*
* **Details**
*
* If one effect succeeds, `onWinner` can observe the winning fiber. The other
* effect is interrupted if it is still running. If both fail, the race fails.
*
* Any contender the race starts is initially interruptible, even when the race
* runs in an uninterruptible region.
*
* The returned effect completes only after the interrupted participants have
* finished, including their finalizers.
*
* **Gotchas**
*
* If a losing effect enters its own uninterruptible region, the race waits
* for that region to finish. The losing result is discarded.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Racing two effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const fastFail = Effect.fail("fast-fail")
* const slowSuccess = Effect.succeed("slow-success")
*
* const program = Effect.gen(function*() {
*   const result = yield* Effect.race(fastFail, slowSuccess)
*   yield* Effect.sync(() => { output.push(`winner: ${result}`) })
* })
*
* await Effect.runPromise(program)
* output // => ["winner: slow-success"]
* ```
*
* @stability stable
* @category racing
* @since 2.0.0
*/
const race = race$1;
/**
* Races two effects and returns the result of the first one to complete, whether
* it succeeds or fails.
*
* **When to use**
*
* Use when any completion, including failure, should decide the race.
*
* **Details**
*
* The losing effect is interrupted if it is still running. `onWinner` can
* observe the winning fiber.
*
* Any contender the race starts is initially interruptible, even when the race
* runs in an uninterruptible region.
*
* The returned effect completes only after the interrupted participants have
* finished, including their finalizers.
*
* **Gotchas**
*
* If a losing effect enters its own uninterruptible region, the race waits
* for that region to finish. The losing result is discarded.
*
* Waiting for fiber cleanup does not ensure external work stops: a Promise
* can keep running unless the operation honors cancellation. Fibers started
* with `forkDetach` are not awaited.
*
* **Example** (Observing the winning fiber)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const fastFail = Effect.fail("fast-fail")
* const slowSuccess = Effect.never
*
* const program = Effect.gen(function*() {
*   const message = yield* Effect.match(Effect.raceFirst(fastFail, slowSuccess), {
*     onFailure: (error) => `failed: ${error}`,
*     onSuccess: (value) => `succeeded: ${value}`
*   })
*   yield* Effect.sync(() => { output.push(message) })
* })
*
* await Effect.runPromise(program)
* output // => ["failed: fast-fail"]
* ```
*
* @stability stable
* @category racing
* @since 2.0.0
*/
const raceFirst = raceFirst$1;
/**
* Filters elements of an iterable using a predicate, refinement, or effectful
* predicate.
*
* **Example** (Filtering success values)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // Sync predicate
* const evens = Effect.filter([1, 2, 3, 4], (n) => n % 2 === 0)
*
* // Effectful predicate
* const checked = Effect.filter([1, 2, 3], (n) => Effect.succeed(n > 1))
*
* void output.push(Effect.runSync(evens))
* void output.push(Effect.runSync(checked))
* output // => [[2, 4], [2, 3]]
* ```
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const filter = filter$1;
/**
* Filters and maps elements of an iterable with a `Filter`.
*
* **When to use**
*
* Use when you need to filter an iterable with a `Filter` inside an `Effect`,
* collecting each filter success value.
*
* **Details**
*
* `Result.succeed` values are collected in the returned array, and
* `Result.fail` values are skipped.
*
* @see {@link filter} for keeping original elements with a boolean predicate, refinement, or effectful predicate
* @see {@link filterMapEffect} for using an effectful `Filter`
*
* @stability stable
* @category collecting
* @since 2.0.0
*/
const filterMap = filterMap$1;
/**
* Filters and maps elements of an iterable effectfully with a `FilterEffect`.
*
* **When to use**
*
* Use when you need to filter each iterable element effectfully and transform
* accepted elements into successful output values.
*
* **Details**
*
* `Result.succeed` values are collected in the returned array, and
* `Result.fail` values are skipped.
*
* **Gotchas**
*
* With concurrent execution, successful values are collected in completion
* order, not input order.
*
* @see {@link filterMap} for using a synchronous `Filter`
* @see {@link filter} for keeping original elements with a predicate
*
* @stability stable
* @category collecting
* @since 4.0.0
*/
const filterMapEffect = filterMapEffect$1;
/**
* Filters an effect, providing an alternative effect if the predicate fails.
*
* **When to use**
*
* Use when a successful value that fails a predicate should continue with an
* effectful fallback instead of failing the effect.
*
* **Details**
*
* This function applies a predicate to the result of an effect. If the
* predicate evaluates to `false`, it executes the `orElse` effect instead. The
* `orElse` effect can produce an alternative value or perform additional
* computations.
*
* **Example** (Filtering with a fallback effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // An effect that produces a number
* const program = Effect.succeed(5)
*
* // Filter for even numbers, provide alternative for odd numbers
* const filtered = Effect.filterOrElse(
*   program,
*   (n) => n % 2 === 0,
*   (n) => Effect.succeed(`Number ${n} is odd`)
* )
*
* Effect.runSync(filtered) // => "Number 5 is odd"
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filterOrElse = filterOrElse$1;
/**
* Filters an effect with a `Filter`, providing an alternative effect on failure.
*
* **When to use**
*
* Use when a successful effect value should be accepted and transformed by a
* `Filter`, while rejected values should continue with an alternative effect
* built from the filter failure.
*
* **Details**
*
* `Result.succeed` becomes the returned success value, and `Result.fail` is
* passed to `orElse`.
*
* @see {@link filterOrElse} for using a predicate and fallback effect
* @see {@link filterMapOrFail} for failing the effect when the filter fails
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const filterMapOrElse = filterMapOrElse$1;
/**
* Filters an effect, failing with a custom error if the predicate fails.
*
* **Details**
*
* This function applies a predicate to the result of an effect. If the
* predicate evaluates to `false`, the effect fails with either a custom
* error (if `orFailWith` is provided) or a `NoSuchElementError`.
*
* **Example** (Filtering with a custom failure)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // An effect that produces a number
* const program = Effect.succeed(5)
*
* // Filter for even numbers, fail for odd numbers
* const filtered = Effect.filterOrFail(
*   program,
*   (n) => n % 2 === 0,
*   (n) => `Expected even number, got ${n}`
* )
*
* Effect.runSync(Effect.flip(filtered)) // => "Expected even number, got 5"
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filterOrFail = filterOrFail$1;
/**
* Filters and maps an effect with a `Filter`, failing when the filter fails.
*
* **When to use**
*
* Use when validating and transforming one effect success with a synchronous
* `Filter`, while rejected values should fail the effect.
*
* **Details**
*
* `Result.succeed` becomes the returned success value. `Result.fail` is mapped
* with `orFailWith` when provided, or fails with `NoSuchElementError`.
*
* @see {@link filterMapOrElse} for continuing with a fallback effect when the filter fails
* @see {@link filterOrFail} for validating with a predicate instead of a `Filter`
* @see {@link filterMap} for filtering and mapping iterable elements
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const filterMapOrFail = filterMapOrFail$1;
/**
* Runs an effect conditionally based on the result of an effectful boolean
* condition.
*
* **When to use**
*
* Use when you need an effectful check to decide whether another effect should
* run while representing the skipped case explicitly.
*
* **Details**
*
* The condition effect is evaluated first. If it succeeds with `true`, the
* source effect is run and its success value is wrapped in `Option.some`. If it
* succeeds with `false`, the source effect is skipped and the result is
* `Option.none`. If the condition effect fails, that failure is preserved.
*
* **Example** (Conditionally running an effect)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* const shouldLog = true
*
* const program = Effect.when(
*   Effect.sync(() => { output.push("Condition is true!") }),
*   Effect.succeed(shouldLog)
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Condition is true!", Option.some(undefined)]
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const when = when$1;
/**
* Handles both success and failure cases of an effect without performing side
* effects.
*
* **When to use**
*
* Use when you need to fold an `Effect` into a value by handling success and
* failure differently without triggering side effects.
*
* **Details**
*
* `match` lets you define custom handlers for both success and failure
* scenarios. You provide separate functions to handle each case, allowing you
* to process the result if the effect succeeds, or handle the error if the
* effect fails.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Matching success and failure values)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class ExampleError extends Data.TaggedError("ExampleError")<{ readonly message: string }> {}
*
* const success: Effect.Effect<number, ExampleError> = Effect.succeed(42)
*
* const program1 = Effect.match(success, {
*   onFailure: (error) => `failure: ${error.message}`,
*   onSuccess: (value) => `success: ${value}`
* })
*
* // Run and log the result of the successful effect
* Effect.runSync(program1) // => "success: 42"
*
* const failure: Effect.Effect<number, ExampleError> = Effect.fail(
*   new ExampleError({ message: "Uh oh!" })
* )
*
* const program2 = Effect.match(failure, {
*   onFailure: (error) => `failure: ${error.message}`,
*   onSuccess: (value) => `success: ${value}`
* })
*
* // Run and log the result of the failed effect
* Effect.runSync(program2) // => "failure: Uh oh!"
* ```
*
* @see {@link matchEffect} if you need to perform side effects in the handlers.
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const match = match$1;
/**
* Handles both success and failure cases of an effect without performing side
* effects, with eager evaluation for resolved effects.
*
* **When to use**
*
* Use when you need to handle both success and failure cases of an
* already-resolved `Effect` with optimized handling.
*
* **Details**
*
* `matchEager` works like `match` but provides better performance for resolved
* effects (Success or Failure). When the effect is already resolved, it applies
* the handlers immediately without fiber scheduling. For unresolved effects,
* it falls back to the regular `match` behavior.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Pattern matching eagerly when possible)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const result = yield* Effect.matchEager(Effect.succeed(42), {
*     onFailure: (error) => `Failed: ${error}`,
*     onSuccess: (value) => `Success: ${value}`
*   })
*   void output.push(result)
* })
*
* Effect.runSync(program)
* output // => ["Success: 42"]
* ```
*
* @see {@link match} for the non-eager version.
* @see {@link matchEffect} if you need to perform side effects in the handlers.
* @stability stable
* @category pattern matching
* @since 4.0.0
*/
const matchEager = matchEager$1;
/**
* Handles failures by matching the cause of failure.
*
* **When to use**
*
* Use when you need to fold an `Effect` while the failure handler inspects the
* full `Cause`.
*
* **Details**
*
* The `matchCause` function allows you to handle failures with access to the
* full cause of the failure within a fiber.
*
* The failure handler is skipped if the running fiber is interrupted in an
* interruptible region.
*
* **Example** (Matching on success or failure causes)
*
* ```ts import.meta.vitest
* import { Cause, Effect } from "effect"
*
* const task = Effect.fail("Something went wrong")
*
* const program = Effect.matchCause(task, {
*   onFailure: (cause) => `Failed: ${Cause.squash(cause)}`,
*   onSuccess: (value) => `Success: ${value}`
* })
*
* Effect.runSync(program) // => "Failed: Something went wrong"
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
* @see {@link matchCauseEffect} if you need to perform side effects in the
* handlers.
* @see {@link match} if you don't need to handle the cause of the failure.
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const matchCause = matchCause$1;
/**
* Handles failures by matching the cause of failure with eager evaluation.
*
* **When to use**
*
* Use when you expect an `Effect` to already be resolved and want to match the
* `Cause` without regular effect pipeline overhead.
*
* **Details**
*
* `matchCauseEager` works like `matchCause` but provides better performance for resolved
* effects by immediately applying the matching function instead of deferring it
* through the effect pipeline.
*
* Unless the effect is already an `Exit`, the failure handler is skipped if
* the running fiber is interrupted in an interruptible region.
*
* **Example** (Eagerly matching already completed effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const handleResult = Effect.matchCauseEager(Effect.succeed(42), {
*   onSuccess: (value) => `Success: ${value}`,
*   onFailure: (cause) => `Failed: ${cause}`
* })
* Effect.runSync(handleResult) // => "Success: 42"
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
*
* @stability stable
* @category pattern matching
* @since 4.0.0
*/
const matchCauseEager = matchCauseEager$1;
/**
* Handles success or failure eagerly with effectful handlers when the effect is already resolved.
*
* **When to use**
*
* Use when you need effectful success and cause-aware failure handlers for
* `Effect` inputs that may already be resolved.
*
* **Details**
*
* If the effect is an `Exit`, the matching handler runs immediately; otherwise it behaves like
* {@link matchCauseEffect}.
*
* Unless the effect is already an `Exit`, the failure handler is skipped if
* the running fiber is interrupted in an interruptible region.
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
* @see {@link matchCauseEffect} for the non-eager effectful variant
* @see {@link matchCauseEager} for eager cause matching with pure handlers
* @see {@link matchEffect} for effectful matching on typed failures instead of full causes
*
* @stability stable
* @category pattern matching
* @since 4.0.0
*/
const matchCauseEffectEager = matchCauseEffectEager$1;
/**
* Handles failures with access to the cause and allows performing side effects.
*
* **When to use**
*
* Use when you need to fold an `Effect` with effectful success handlers and
* `Cause`-aware failure handlers.
*
* **Details**
*
* The `matchCauseEffect` function works similarly to {@link matchCause}, but it
* also allows you to perform additional side effects based on the failure
* cause. This function provides access to the complete cause of the failure,
* making it possible to differentiate between various failure types, and allows
* you to respond accordingly while performing side effects (like logging or
* other operations).
*
* The failure handler is skipped if the running fiber is interrupted in an
* interruptible region.
*
* **Example** (Effectfully matching on causes)
*
* ```ts import.meta.vitest
* import { Cause, Data, Effect, Result } from "effect"
* const output: Array<unknown> = []
*
* class TaskError extends Data.TaggedError("TaskError")<{ readonly message: string }> {}
*
* const task = Effect.fail(new TaskError({ message: "Task failed" }))
*
* const program = Effect.matchCauseEffect(task, {
*   onFailure: (cause) =>
*     Effect.gen(function*() {
*       if (Cause.hasFails(cause)) {
*         const error = Cause.findError(cause)
*         if (Result.isSuccess(error)) {
*           yield* Effect.sync(() => { output.push(`Handling error: ${error.success.message}`) })
*         }
*         return "recovered from error"
*       } else {
*         yield* Effect.sync(() => { output.push("Handling interruption or defect") })
*         return "recovered from interruption/defect"
*       }
*     }),
*   onSuccess: (value) =>
*     Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push(`Success: ${value}`) })
*       return `processed ${value}`
*     })
* })
*
* void output.push(Effect.runSync(program))
* output // => ["Handling error: Task failed", "recovered from error"]
* ```
*
* @see {@link catchCause} for fiber interruption versus interruption in a cause
* @see {@link matchCause} if you don't need side effects and only want to handle the result or failure.
* @see {@link matchEffect} if you don't need to handle the cause of the failure.
*
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const matchCauseEffect = matchCauseEffect$1;
/**
* Handles both success and failure by running effectful handlers.
*
* **When to use**
*
* Use when you need to handle an `Effect`'s failure or success with handlers
* that return effects.
*
* **Details**
*
* Use `matchEffect` when either branch needs to return an `Effect`, such as
* performing logging, recovery, notification, or other effectful work. The
* returned effect succeeds or fails according to the handler that is run.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Matching success and failure with effectful handlers)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class ExampleError extends Data.TaggedError("ExampleError")<{ readonly message: string }> {}
*
* const success: Effect.Effect<number, ExampleError> = Effect.succeed(42)
* const failure: Effect.Effect<number, ExampleError> = Effect.fail(
*   new ExampleError({ message: "Uh oh!" })
* )
*
* const program1 = Effect.matchEffect(success, {
*   onFailure: (error) =>
*     Effect.succeed(`failure: ${error.message}`),
*   onSuccess: (value) =>
*     Effect.succeed(`success: ${value}`)
* })
*
* Effect.runSync(program1) // => "success: 42"
*
* const program2 = Effect.matchEffect(failure, {
*   onFailure: (error) =>
*     Effect.succeed(`failure: ${error.message}`),
*   onSuccess: (value) =>
*     Effect.succeed(`success: ${value}`)
* })
*
* Effect.runSync(program2) // => "failure: Uh oh!"
* ```
*
* @see {@link match} if you don't need side effects and only want to handle the
* result or failure.
* @stability stable
* @category pattern matching
* @since 2.0.0
*/
const matchEffect = matchEffect$2;
/**
* Determines whether an effect fails.
*
* **Details**
*
* Defects are not converted; if the effect dies, the resulting effect dies too.
*
* **Example** (Checking whether an effect fails)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const failed = yield* Effect.isFailure(Effect.fail("Uh oh!"))
*   yield* Effect.sync(() => { output.push(failed) })
* })
*
* Effect.runSync(program)
* output // => [true]
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isFailure = isFailure$2;
/**
* Returns whether an effect completes successfully.
*
* **Details**
*
* Returns `false` for failures in the error channel, but defects still fail the
* effect.
*
* **Example** (Checking whether an effect succeeds)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const ok = yield* Effect.isSuccess(Effect.succeed("done"))
*   const failed = yield* Effect.isSuccess(Effect.fail("Uh oh"))
*   yield* Effect.sync(() => { output.push(`ok: ${ok}`) })
*   yield* Effect.sync(() => { output.push(`failed: ${failed}`) })
* })
*
* Effect.runSync(program)
* output // => ["ok: true", "failed: false"]
* ```
*
* @stability stable
* @category predicates
* @since 2.0.0
*/
const isSuccess = isSuccess$2;
/**
* Returns the complete context.
*
* **When to use**
*
* Use to read the complete `Context` available to the current effect.
*
* **Details**
*
* This function allows you to access all services that are currently available
* in the effect's environment. This can be useful for debugging, introspection,
* or when you need to pass the entire context to another function.
*
* **Example** (Reading the full context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
* const Database = Context.Service<{
*   query: (sql: string) => string
* }>("Database")
*
* const program = Effect.gen(function*() {
*   const allServices = yield* Effect.context()
*
*   // Check if specific services are available
*   const loggerOption = Context.getOption(allServices, Logger)
*   const databaseOption = Context.getOption(allServices, Database)
*
*   yield* Effect.sync(() => { output.push(`Logger available: ${Option.isSome(loggerOption)}`) })
*   yield* Effect.sync(() => { output.push(`Database available: ${Option.isSome(databaseOption)}`) })
* })
*
* const context = Context.make(Logger, { log: () => {} })
*   .pipe(Context.add(Database, { query: () => "result" }))
*
* const provided = Effect.provideContext(program, context)
* Effect.runSync(provided)
* output // => ["Logger available: true", "Database available: true"]
* ```
*
* @see {@link contextWith} for deriving an effect from the complete context
* @see {@link service} for reading one service from the context
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const context = context$1;
/**
* Transforms the current context using the provided function.
*
* **When to use**
*
* Use to derive an effect from the complete `Context`.
*
* **Details**
*
* This function allows you to access the complete context and perform
* computations based on all available services. This is useful when you need
* to conditionally execute logic based on what services are available.
*
* **Example** (Deriving values from the context)
*
* ```ts import.meta.vitest
* import { Context, Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
* const Cache = Context.Service<{
*   get: (key: string) => string | null
* }>("Cache")
*
* const program = Effect.contextWith((services: Context.Context<Context.Service.Identifier<typeof Cache>>) => {
*   const cacheOption = Context.getOption(services, Cache)
*   const hasCache = Option.isSome(cacheOption)
*
*   if (hasCache) {
*     return Effect.gen(function*() {
*       const cache = yield* Effect.service(Cache)
*       yield* Effect.sync(() => { output.push("Using cached data") })
*       return cache.get("user:123") || "default"
*     })
*   } else {
*     return Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push("No cache available, using fallback") })
*       return "fallback data"
*     })
*   }
* })
*
* const withCache = Effect.provideService(program, Cache, {
*   get: () => "cached_value"
* })
* void output.push(Effect.runSync(withCache))
* output // => ["Using cached data", "cached_value"]
* ```
*
* @see {@link context} for reading the complete context as a value
* @see {@link service} for reading one service from the context
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const contextWith = contextWith$1;
/**
* Provides dependencies to an effect using layers or a context. A layer already
* built by an enclosing `provide` or runtime is reused. Sibling `provide` calls
* build their own copies. Use `options.local` to build a fresh layer subtree.
*
* **Example** (Providing dependencies with a layer)
*
* ```ts import.meta.vitest
* import { Context, Effect, Layer } from "effect"
*
* interface Database {
*   readonly query: (sql: string) => Effect.Effect<string>
* }
*
* const Database = Context.Service<Database>("Database")
*
* const DatabaseLayer = Layer.succeed(Database)({
*   query: Effect.fn("Database.query")((sql: string) => Effect.succeed(`Result for: ${sql}`))
* })
*
* const program = Effect.gen(function*() {
*   const db = yield* Database
*   return yield* db.query("SELECT * FROM users")
* })
*
* const provided = Effect.provide(program, DatabaseLayer)
*
* await Effect.runPromise(provided) // => "Result for: SELECT * FROM users"
* ```
*
* @stability stable
* @category providing services
* @since 2.0.0
*/
const provide = provide$1;
/**
* Provides a context to an effect, fulfilling its service requirements.
*
* **Details**
*
* This function provides multiple services at once by supplying a context
* that contains all the required services. It removes the provided services
* from the effect's requirements, making them available to the effect.
*
* **Example** (Providing a complete context)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* // Define service keys
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
* const Database = Context.Service<{
*   query: (sql: string) => string
* }>("Database")
*
* // Create a context with multiple services
* const context = Context.make(Logger, { log: (message) => { output.push(message) } })
*   .pipe(Context.add(Database, { query: () => "result" }))
*
* // An effect that requires both services
* const program = Effect.gen(function*() {
*   const logger = yield* Effect.service(Logger)
*   const db = yield* Effect.service(Database)
*   logger.log("Querying database")
*   return db.query("SELECT * FROM users")
* })
*
* const provided = Effect.provideContext(program, context)
* void output.push(Effect.runSync(provided))
* output // => ["Querying database", "result"]
* ```
*
* @stability stable
* @category providing services
* @since 4.0.0
*/
const provideContext = provideContext$1;
/**
* Runs an effect with the provided context as its complete environment.
*
* **When to use**
*
* Use when you already have a `Context` containing every service required by
* the effect and want the wrapped effect to run with exactly that context.
*
* **Gotchas**
*
* `setContext` replaces the current context for the wrapped effect. Services
* from an outer context are not inherited unless they are also present in the
* context passed to `setContext`.
*
* **Example** (Running with a complete context)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
*
* class Config extends Context.Service<Config, {
*   readonly greeting: string
* }>()("Config") {}
*
* const program = Effect.gen(function*() {
*   const config = yield* Effect.service(Config)
*   return `${config.greeting}, World!`
* })
*
* const context = Context.make(Config, { greeting: "Hello" })
*
* const runnable = Effect.setContext(program, context)
*
* Effect.runSync(runnable) // => "Hello, World!"
* ```
*
* @see {@link provideContext} for partially satisfying an effect's context requirements.
* @see {@link updateContext} for deriving the required context from the current one.
*
* @stability stable
* @category providing services
* @since 4.0.0
*/
const setContext = setContext$1;
/**
* Accesses a service from the context.
*
* **Example** (Accessing a required service)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
*
* interface Database {
*   readonly query: (sql: string) => Effect.Effect<string>
* }
*
* const Database = Context.Service<Database>("Database")
*
* const program = Effect.gen(function*() {
*   const db = yield* Effect.service(Database)
*   return yield* db.query("SELECT * FROM users")
* })
*
* const runnable = Effect.provideService(program, Database, {
*   query: (sql) => Effect.succeed(`Result for: ${sql}`)
* })
* Effect.runSync(runnable) // => "Result for: SELECT * FROM users"
* ```
*
* @stability stable
* @category accessors
* @since 4.0.0
*/
const service = service$1;
/**
* Optionally accesses a service from the environment.
*
* **When to use**
*
* Use to read an optional dependency from the current context without making
* that dependency part of the effect's required environment.
*
* **Details**
*
* This function attempts to access a service from the environment. If the
* service is available, it returns `Some(service)`. If the service is not
* available, it returns `None`. Unlike `service`, this function does not
* require the service to be present in the environment.
*
* **Example** (Accessing an optional service)
*
* ```ts import.meta.vitest
* import { Context, Effect, Option } from "effect"
* const output: Array<unknown> = []
*
* // Define a service key
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
*
* // Use serviceOption to optionally access the logger
* const program = Effect.gen(function*() {
*   const maybeLogger = yield* Effect.serviceOption(Logger)
*
*   if (Option.isSome(maybeLogger)) {
*     maybeLogger.value.log("Service is available")
*   } else {
*     void output.push("Service not available")
*   }
* })
*
* Effect.runSync(program)
* output // => ["Service not available"]
* ```
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const serviceOption = serviceOption$1;
/**
* Provides part of the required context while leaving the rest unchanged.
*
* **Details**
*
* This function allows you to transform the context required by an effect,
* providing part of the context and leaving the rest to be fulfilled later.
*
* **Example** (Updating the context before running)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
*
* // Define services
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
* const Config = Context.Service<{
*   name: string
* }>("Config")
*
* const program = Effect.service(Config).pipe(
*   Effect.map((config) => `Hello ${config.name}!`)
* )
*
* // Transform services by providing Config while keeping Logger requirement
* const configured = program.pipe(
*   Effect.updateContext((context: Context.Context<Context.Service.Identifier<typeof Logger>>) =>
*     Context.add(context, Config, { name: "World" })
*   )
* )
*
* // The effect now requires only Logger service
* const result = Effect.provideService(configured, Logger, {
*   log: () => {}
* })
* Effect.runSync(result) // => "Hello World!"
* ```
*
* @stability stable
* @category providing services
* @since 4.0.0
*/
const updateContext = updateContext$1;
/**
* Runs an effect with a service implementation transformed by the provided
* function.
*
* **Details**
*
* The service must be available in the effect's context; `updateService`
* replaces it for the wrapped effect with the value returned by the updater.
*
* **Example** (Replacing a service for one effect)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* // Define a counter service
* const Counter = Context.Service<{ count: number }>("Counter")
*
* const program = Effect.gen(function*() {
*   const updatedCounter = yield* Effect.service(Counter)
*   yield* Effect.sync(() => { output.push(`Updated count: ${updatedCounter.count}`) })
*   return updatedCounter.count
* }).pipe(
*   Effect.updateService(Counter, (counter) => ({ count: counter.count + 1 }))
* )
*
* // Provide initial service and run
* const result = Effect.provideService(program, Counter, { count: 0 })
* void output.push(Effect.runSync(result))
* output // => ["Updated count: 1", 1]
* ```
*
* @stability stable
* @category providing services
* @since 2.0.0
*/
const updateService = updateService$1;
/**
* Updates a service for the lifetime of the current scope and restores its
* previous value when the scope closes.
*
* **When to use**
*
* Use when you need a setup effect to change a service for subsequent effects
* in the same scope.
*
* **Details**
*
* The updater receives the currently visible service value. A
* `Context.Service` remains in the requirements, while a `Context.Reference`
* uses its default when no override is present and adds no service requirement.
* The returned effect always requires `Scope`. The optional `reset` function
* receives the original, updated, and current values when the scope closes,
* allowing changes to be merged during restoration. It defaults to returning
* the original value.
*
* **Example** (Updating a reference within a scope)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* const CurrentNumber = Context.Reference<number>("CurrentNumber", {
*   defaultValue: () => 1
* })
*
* const program = Effect.gen(function*() {
*   const before = yield* CurrentNumber
*   const during = yield* Effect.scoped(
*     Effect.gen(function*() {
*       yield* Effect.updateServiceScoped(
*         CurrentNumber,
*         (value) => value + 1,
*         {
*           // Optional: when omitted, the original value is restored
*           reset: (original, updated, current) =>
*             Math.max(original, updated, current) + 1
*         }
*       )
*       return yield* CurrentNumber
*     })
*   )
*   const after = yield* CurrentNumber
*
*   void output.push([before, during, after])
* })
*
* await Effect.runPromise(program)
* output // => [[1, 2, 3]]
* ```
*
* @see {@link updateService} for updating a service only within a wrapped effect
*
* @stability stable
* @category providing services
* @since 4.0.0
*/
const updateServiceScoped = updateServiceScoped$1;
/**
* Provides one concrete service implementation to an effect.
*
* **When to use**
*
* Use to satisfy one service requirement with an already-built implementation.
*
* **Details**
*
* The service requirement identified by the `Context.Key` is removed from the
* effect requirements after the implementation is provided.
*
* **Example** (Providing a service value)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* // Define a service for configuration
* const Config = Context.Service<{
*   apiUrl: string
*   timeout: number
* }>("Config")
*
* const fetchData = Effect.gen(function*() {
*   const config = yield* Effect.service(Config)
*   yield* Effect.sync(() => { output.push(`Fetching from: ${config.apiUrl}`) })
*   yield* Effect.sync(() => { output.push(`Timeout: ${config.timeout}ms`) })
*   return "data"
* })
*
* // Provide the service implementation
* const program = Effect.provideService(fetchData, Config, {
*   apiUrl: "https://api.example.com",
*   timeout: 5000
* })
*
* void output.push(Effect.runSync(program))
* output // => ["Fetching from: https://api.example.com", "Timeout: 5000ms", "data"]
* ```
*
* @see {@link provide} for providing multiple layers to an effect.
* @see {@link provideServiceEffect} for acquiring the service implementation effectfully.
* @see {@link provideContext} for providing a complete context.
* @stability stable
* @category providing services
* @since 2.0.0
*/
const provideService = provideService$1;
/**
* Provides one service to an effect using an effectful acquisition.
*
* **When to use**
*
* Use when the service implementation must be created by an effect and its
* acquisition failure should remain in the returned effect.
*
* **Details**
*
* `provideServiceEffect` runs the acquisition effect to produce the service
* implementation, removes that service from the wrapped effect's requirements,
* and leaves any other requirements to be provided later. Acquisition failures
* are included in the returned effect's error channel.
*
* **Example** (Providing a service with an effect)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* // Define a database connection service
* interface DatabaseConnection {
*   readonly query: (sql: string) => Effect.Effect<string>
* }
* const Database = Context.Service<DatabaseConnection>("Database")
*
* // Effect that creates a database connection
* const createConnection = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Establishing database connection...") })
*   yield* Effect.sync(() => { output.push("Database connected!") })
*   return {
*     query: (sql: string) => Effect.succeed(`Result for: ${sql}`)
*   }
* })
*
* const program = Effect.gen(function*() {
*   const db = yield* Effect.service(Database)
*   return yield* db.query("SELECT * FROM users")
* })
*
* // Provide the service through an effect
* const withDatabase = Effect.provideServiceEffect(
*   program,
*   Database,
*   createConnection
* )
*
* void output.push(await Effect.runPromise(withDatabase))
* output // => ["Establishing database connection...", "Database connected!", "Result for: SELECT * FROM users"]
* ```
*
* @stability stable
* @category providing services
* @since 2.0.0
*/
const provideServiceEffect = provideServiceEffect$1;
/**
* Returns the current scope for resource management.
*
* **Example** (Accessing the current scope)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const currentScope = yield* Effect.scope
*   yield* Effect.sync(() => { output.push("Got scope for resource management") })
*
*   // Use the scope to manually manage resources if needed
*   const resource = yield* Effect.acquireRelease(
*     Effect.sync(() => { output.push("Acquiring resource") }).pipe(Effect.as("resource")),
*     () => Effect.sync(() => { output.push("Releasing resource") })
*   )
*
*   return resource
* })
*
* void output.push(Effect.runSync(Effect.scoped(program)))
* output // => ["Got scope for resource management", "Acquiring resource", "Releasing resource", "resource"]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const scope = scope$1;
/**
* Runs an effect with a scope that closes when the effect completes.
*
* **When to use**
*
* Use to acquire scoped resources for the duration of a single workflow.
*
* **Details**
*
* Finalizers for resources acquired inside the workflow run as soon as the
* workflow completes, whether by success, failure, or interruption.
*
* **Example** (Running a scoped acquisition)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const resource = Effect.acquireRelease(
*   Effect.sync(() => { output.push("Acquiring resource") }).pipe(Effect.as("resource")),
*   () => Effect.sync(() => { output.push("Releasing resource") })
* )
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const res = yield* resource
*     yield* Effect.sync(() => { output.push(`Using ${res}`) })
*     return res
*   })
* )
*
* Effect.runSync(program)
* output // => ["Acquiring resource", "Using resource", "Releasing resource"]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const scoped = scoped$1;
/**
* Creates a scoped effect by providing access to the scope.
*
* **When to use**
*
* Use when resource acquisition needs direct access to the scope being created,
* for example to register finalizers manually.
*
* **Example** (Working with an explicit scope)
*
* ```ts import.meta.vitest
* import { Effect, Scope } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.scopedWith((scope) =>
*   Effect.gen(function*() {
*     yield* Effect.sync(() => { output.push("Inside scoped context") })
*
*     // Manually add a finalizer to the scope
*     yield* Scope.addFinalizer(scope, Effect.sync(() => { output.push("Manual finalizer") }))
*
*     // Create a scoped resource
*     const resource = yield* Effect.scoped(
*       Effect.acquireRelease(
*         Effect.sync(() => { output.push("Acquiring resource") }).pipe(Effect.as("resource")),
*         () => Effect.sync(() => { output.push("Releasing resource") })
*       )
*     )
*
*     return resource
*   })
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Inside scoped context", "Acquiring resource", "Releasing resource", "Manual finalizer", "resource"]
* ```
*
* @stability stable
* @category resource management
* @since 3.11.0
*/
const scopedWith = scopedWith$1;
/**
* Constructs a scoped resource from an acquisition effect and a release
* finalizer.
*
* **When to use**
*
* Use to acquire a scoped resource with an explicit release finalizer.
*
* **Details**
*
* After successful acquisition, release is registered on the scope. If the
* scope is open, `Scope.close` runs it according to the scope's finalizer
* strategy and passes it the closing `Exit`. If the scope is already closed,
* release runs immediately with that `Exit`.
*
* By default, acquisition is protected by an uninterruptible region. Pass
* `{ interruptible: true }` to allow the acquisition effect to be interrupted.
*
* **Example** (Acquiring and releasing a resource)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* // Simulate a resource that needs cleanup
* interface FileHandle {
*   readonly path: string
*   readonly content: string
* }
*
* // Acquire a file handle
* const acquire = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Opening file") })
*   return { path: "/tmp/file.txt", content: "file content" }
* })
*
* // Release the file handle
* const release = (handle: FileHandle, exit: Exit.Exit<unknown, unknown>) =>
*   Effect.sync(() => { output.push(
*     `Closing file ${handle.path} with exit: ${
*       Exit.isSuccess(exit) ? "success" : "failure"
*     }`
*   ) })
*
* // Create a scoped resource
* const resource = Effect.acquireRelease(acquire, release)
*
* // Use the resource within a scope
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const handle = yield* resource
*     yield* Effect.sync(() => { output.push(`Using file: ${handle.path}`) })
*     return handle.content
*   })
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Opening file", "Using file: /tmp/file.txt", "Closing file /tmp/file.txt with exit: success", "file content"]
* ```
*
* @see {@link acquireDisposable} for resources that implement JavaScript disposal protocols
* @see {@link acquireUseRelease} for bracketing acquire, use, and release in one effect
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const acquireRelease = acquireRelease$1;
/**
* Acquires a scoped resource that implements JavaScript disposal protocols.
*
* **When to use**
*
* Use when you work with JavaScript `Disposable` or `AsyncDisposable` resources
* that should be closed with the surrounding scope.
*
* **Details**
*
* The resource is automatically disposed when the surrounding
* {@link Scope} is closed, using {@link Symbol.dispose} for
* synchronous disposables or {@link Symbol.asyncDispose} for asynchronous
* disposables.
*
* This is similar to {@link acquireRelease}, but uses the standard
* JavaScript disposal protocol instead of requiring an explicit release
* function. It works with JavaScript `Disposable` and `AsyncDisposable`
* resources.
*
* **Example** (Acquiring a disposable resource)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* class Resource implements Disposable {
*   [Symbol.dispose]() {
*     void output.push("disposed")
*   }
* }
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     yield* Effect.acquireDisposable(Effect.succeed(new Resource()))
*     void output.push("acquired")
*   })
* )
*
* Effect.runSync(program)
* output // => ["acquired", "disposed"]
* ```
*
* @see {@link acquireRelease} for resources that need an explicit finalizer
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const acquireDisposable = acquireDisposable$1;
/**
* Runs resource acquisition, usage, and release as one bracketed effect.
*
* **When to use**
*
* Use to bracket acquire, use, and release logic in one effect.
*
* **Details**
*
* `acquireUseRelease` does the following:
*
*   1. Ensures that the `Effect` value that acquires the resource will not be
*      interrupted. Note that acquisition may still fail due to internal
*      reasons (such as an uncaught exception).
*   2. Ensures that the `release` `Effect` value will not be interrupted,
*      and will be executed as long as the acquisition `Effect` value
*      successfully acquires the resource.
*
* `use` runs with the interruptibility of the surrounding region. In an
* interruptible region, it can be interrupted, and `release` receives an `Exit`
* whose cause contains the interruption. In an uninterruptible region, `use`
* runs to completion unless it explicitly restores interruptibility.
*
* The returned effect waits for release to finish, including when interrupted.
*
* If the `release` `Effect` value fails, then the entire `Effect` value will
* fail, even if the `use` `Effect` value succeeds. If this fail-fast behavior
* is not desired, errors produced by the `release` `Effect` value can be caught
* and ignored.
*
* **Example** (Acquiring resources with cleanup)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* interface Database {
*   readonly connection: string
*   readonly query: (sql: string) => Effect.Effect<string>
* }
*
* const program = Effect.acquireUseRelease(
*   // Acquire - connect to database
*   Effect.gen(function*() {
*     yield* Effect.sync(() => { output.push("Connecting to database...") })
*     return {
*       connection: "db://localhost:5432",
*       query: (sql: string) => Effect.succeed(`Result for: ${sql}`)
*     }
*   }),
*   // Use - perform database operations
*   (db) =>
*     Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push(`Connected to ${db.connection}`) })
*       const result = yield* db.query("SELECT * FROM users")
*       yield* Effect.sync(() => { output.push(`Query result: ${result}`) })
*       return result
*     }),
*   // Release - close database connection
*   (db, exit) =>
*     Effect.gen(function*() {
*       if (Exit.isSuccess(exit)) {
*         yield* Effect.sync(() => { output.push(`Closing connection to ${db.connection} (success)`) })
*       } else {
*         yield* Effect.sync(() => { output.push(`Closing connection to ${db.connection} (failure)`) })
*       }
*     })
* )
*
* await Effect.runPromise(program)
* output // => ["Connecting to database...", "Connected to db://localhost:5432", "Query result: Result for: SELECT * FROM users", "Closing connection to db://localhost:5432 (success)"]
* ```
*
* @see {@link acquireRelease} for scoped resources whose use happens later
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const acquireUseRelease = acquireUseRelease$1;
/**
* Adds a finalizer to the current scope.
*
* **When to use**
*
* Use to register low-level cleanup in the current scope.
*
* **Details**
*
* If the scope is open, `Scope.close` runs the finalizer according to the
* scope's finalizer strategy and passes it the closing `Exit`. If the scope is
* already closed, the finalizer runs immediately with that `Exit`.
*
* **Example** (Registering scope finalizers)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     // Add a finalizer that runs when the scope closes
*     yield* Effect.addFinalizer((exit) =>
*       Effect.sync(() => { output.push(
*         Exit.isSuccess(exit)
*           ? "Cleanup: Operation completed successfully"
*           : "Cleanup: Operation failed, cleaning up resources"
*       ) })
*     )
*
*     yield* Effect.sync(() => { output.push("Performing main operation...") })
*
*     // This could succeed or fail
*     return "operation result"
*   })
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Performing main operation...", "Cleanup: Operation completed successfully", "operation result"]
* ```
*
* @see {@link acquireRelease} for resource acquisition with a release finalizer
* @see {@link ensuring} for attaching a finalizer to one effect
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const addFinalizer = addFinalizer$2;
/**
* Returns an effect that, if this effect _starts_ execution, then the
* specified `finalizer` is guaranteed to be executed, whether this effect
* succeeds, fails, or is interrupted.
*
* **Details**
*
* Finalizers offer very powerful guarantees, but they are low-level, and
* should generally not be used for releasing resources. For higher-level
* logic built on `ensuring`, see the `acquireRelease` family of methods.
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* **Example** (Always running cleanup)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Task started") })
*   yield* Effect.sync(() => { output.push("Task completed") })
*   return 42
* })
*
* // Ensure cleanup always runs, regardless of success or failure
* const program = Effect.ensuring(
*   task,
*   Effect.sync(() => { output.push("Cleanup: This always runs!") })
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Task started", "Task completed", "Cleanup: This always runs!", 42]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const ensuring = ensuring$1;
/**
* Runs the specified effect if this effect fails, providing the error to the
* effect if it exists. The provided effect will not be interrupted.
*
* **Example** (Running cleanup on failure)
*
* ```ts import.meta.vitest
* import { Cause, Data, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* class TaskError extends Data.TaggedError("TaskError")<{ readonly message: string }> {}
*
* const error = new TaskError({ message: "Something went wrong" })
* const task = Effect.fail(error)
*
* const program = Effect.onError(
*   task,
*   (cause) => Effect.sync(() => { output.push(`Cleanup on error: ${Cause.squash(cause)}`) })
* )
*
* void output.push(Effect.runSyncExit(program))
* output // => ["Cleanup on error: TaskError: Something went wrong", Exit.fail(error)]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const onError = onError$1;
/**
* Runs the finalizer only when this effect fails and the `Cause` matches the
* provided predicate.
*
* **Details**
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* **Example** (Running cleanup for selected failures)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.fail("boom")
*
* const program = Effect.onErrorIf(
*   task,
*   Cause.hasFails,
*   (cause) =>
*     Effect.gen(function*() {
*       yield* Effect.sync(() => { output.push(`Cause: ${Cause.squash(cause)}`) })
*     })
* )
*
* void output.push(Effect.runSyncExit(program))
* output // => ["Cause: boom", Exit.fail("boom")]
* ```
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onErrorIf = onErrorIf$1;
/**
* Runs the finalizer only when this effect fails and the cause matches the provided `Filter`.
*
* **When to use**
*
* Use when cleanup or diagnostics should run only for failures whose full
* `Cause` is accepted or transformed by a `Filter`, and the finalizer needs the
* filter's pass value plus the original cause.
*
* **Details**
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* @see {@link onError} for cleanup on every failure
* @see {@link onErrorIf} for selecting failures with a boolean predicate
* @see {@link onExitFilter} for selecting from every exit instead of only failures
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onErrorFilter = onErrorFilter$1;
/**
* Runs an optional finalizer with the effect's `Exit` value when the effect
* completes.
*
* **When to use**
*
* Use when you are building a low-level `Effect` operator that must inspect the
* source effect's `Exit`, may skip finalization by returning `undefined`, or
* must choose whether finalization is forced into an uninterruptible region.
*
* **Details**
*
* This low-level operator preserves the source effect's result unless the
* finalizer fails. If both the source effect and the finalizer fail, the two
* causes are merged. Prefer `onExit` for normal cleanup logic.
*
* @see {@link onExit} for ordinary exit-aware cleanup whose finalizer always returns an effect
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onExitPrimitive = onExitPrimitive$1;
/**
* Ensures that a cleanup function runs whether this effect succeeds, fails, or
* is interrupted.
*
* **Details**
*
* If both the effect and the cleanup function fail, the two causes are merged.
*
* Cleanup runs in an uninterruptible region. `Fiber.interrupt` waits for it
* to finish. Wrap a part of cleanup in `Effect.interruptible` to allow that
* part to be interrupted.
*
* **Gotchas**
*
* If interruption is already pending, a part of cleanup wrapped in
* `Effect.interruptible` is interrupted before it starts.
*
* **Example** (Observing every exit)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.succeed(42)
*
* const program = Effect.onExit(task, (exit) =>
*   Effect.sync(() => { output.push(
*     Exit.isSuccess(exit)
*       ? `Task succeeded with: ${exit.value}`
*       : `Task failed: ${Exit.isFailure(exit) ? exit.cause : "interrupted"}`
*   ) }))
*
* void output.push(Effect.runSync(program))
* output // => ["Task succeeded with: 42", 42]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const onExit = onExit$1;
/**
* Runs the cleanup effect only when the `Exit` satisfies the provided
* predicate.
*
* **Details**
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* **Example** (Observing selected exits)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.onExitIf(
*   Effect.succeed(42),
*   Exit.isSuccess,
*   (exit) =>
*     Exit.isSuccess(exit)
*       ? Effect.sync(() => { output.push(`Succeeded with: ${exit.value}`) })
*       : Effect.void
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Succeeded with: 42", 42]
* ```
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onExitIf = onExitIf$1;
/**
* Runs the cleanup effect only when the `Exit` matches the provided `Filter`.
*
* **When to use**
*
* Use when cleanup should run only for `Exit` values selected by a `Filter`,
* and the cleanup needs the extracted pass value together with the original
* `Exit`.
*
* **Details**
*
* `Result.fail` skips cleanup, and `Result.succeed` runs cleanup with the
* selected value and the original `Exit`.
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* @see {@link onExit} for cleanup on every exit
* @see {@link onExitIf} for selecting exits with a boolean predicate
* @see {@link onErrorFilter} for selecting only failure causes
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onExitFilter = onExitFilter$1;
/**
* Returns an effect that lazily computes a result and caches it for subsequent
* evaluations.
*
* **When to use**
*
* Use when you need an expensive or time-consuming operation to be evaluated
* once and reused by later callers.
*
* **Details**
*
* This function wraps an effect and ensures that its result is computed only
* once. Once the result is computed, it is cached, meaning that subsequent
* evaluations of the same effect will return the cached result without
* re-executing the logic.
*
* Concurrent callers share the pending computation, which is interrupted only
* once every caller waiting on it has been interrupted. Interrupted
* computations are never cached, so the next evaluation starts a fresh
* computation.
*
* **Example** (Memoizing an effect until invalidated)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
* const record = (value: unknown) => Effect.sync(() => { output.push(value) })
*
* let i = 1
* const expensiveTask = Effect.sync(() => {
*   void output.push("expensive task...")
*   return `result ${i++}`
* })
*
* const program = Effect.gen(function*() {
*   void output.push("non-cached version:")
*   yield* expensiveTask.pipe(Effect.andThen(record))
*   yield* expensiveTask.pipe(Effect.andThen(record))
*   void output.push("cached version:")
*   const cached = yield* Effect.cached(expensiveTask)
*   yield* cached.pipe(Effect.andThen(record))
*   yield* cached.pipe(Effect.andThen(record))
* })
*
* await Effect.runPromise(program)
* output // => ["non-cached version:", "expensive task...", "result 1", "expensive task...", "result 2", "cached version:", "expensive task...", "result 3", "result 3"]
* ```
*
* @see {@link cachedWithTTL} for a similar function that includes a
* time-to-live duration for the cached value.
* @see {@link cachedInvalidateWithTTL} for a similar function that includes an
* additional effect for manually invalidating the cached value.
* @stability stable
* @category caching
* @since 2.0.0
*/
const cached = cached$1;
/**
* Returns an effect that caches its result for a fixed duration or a duration
* computed from its `Exit`, known as "timeToLive" (TTL).
*
* **When to use**
*
* Use when you need a costly effect result to be reused for a bounded duration
* before being recomputed.
*
* **Details**
*
* This function is used to cache the result of an effect for a specified amount
* of time. This means that the first time the effect is evaluated, its result
* is computed and stored.
*
* If the effect is evaluated again within the specified `timeToLive`, the
* cached result will be used, avoiding recomputation.
*
* After the specified duration has passed, the cache expires, and the effect
* will be recomputed upon the next evaluation.
*
* `timeToLive` accepts a `Duration.Input` or a function from `Exit<A, E>` to
* `Duration.Input`. The function runs once after each fresh computation,
* including failures, so successes and failures can have different TTLs. It
* does not run when the cache is created or when a cached result is reused.
* Interrupted computations are never cached and do not call the function.
*
* The TTL starts when the computation completes. Concurrent callers share the
* pending computation, which is interrupted only once every caller waiting on
* it has been interrupted. The next evaluation then starts a fresh
* computation. A zero TTL expires immediately, and an infinite TTL
* keeps the result indefinitely.
*
* **Example** (Memoizing an effect with TTL)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
* const record = (value: unknown) => Effect.sync(() => { output.push(value) })
*
* let i = 1
* const expensiveTask = Effect.sync(() => {
*   void output.push("expensive task...")
*   return `result ${i++}`
* })
*
* const program = Effect.gen(function*() {
*   const cached = yield* Effect.cachedWithTTL(expensiveTask, "1 hour")
*   yield* cached.pipe(Effect.andThen(record))
*   yield* cached.pipe(Effect.andThen(record))
*   yield* cached.pipe(Effect.andThen(record))
* })
*
* Effect.runSync(program)
* output // => ["expensive task...", "result 1", "result 1", "result 1"]
* ```
*
* **Example** (Caching successes while retrying failures)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* let attempts = 0
* const task = Effect.suspend(() =>
*   ++attempts === 1 ? Effect.fail("temporary failure") : Effect.succeed(42)
* )
* const program = Effect.gen(function*() {
*   const cached = yield* task.pipe(
*     Effect.cachedWithTTL((exit) => Exit.isSuccess(exit) ? "1 hour" : 0)
*   )
*   yield* Effect.exit(cached)
*   return yield* cached
* })
*
* Effect.runSync(program) // => 42
* ```
*
* @see {@link cached} for a similar function that caches the result
* indefinitely.
* @see {@link cachedInvalidateWithTTL} for a similar function that includes an
* additional effect for manually invalidating the cached value.
* @stability stable
* @category caching
* @since 2.0.0
*/
const cachedWithTTL = cachedWithTTL$1;
/**
* Creates a cached effect result for a fixed duration or a duration computed
* from its `Exit` and allows manual invalidation before expiration.
*
* **When to use**
*
* Use when an effect result should be cached for a bounded time and callers
* also need a manual invalidation effect to force recomputation before
* expiration.
*
* **Details**
*
* This function behaves similarly to {@link cachedWithTTL} by caching the
* result of an effect for a specified period of time. However, it introduces an
* additional feature: it provides an effect that allows you to manually
* invalidate the cached result before it naturally expires.
*
* This gives you more control over the cache, allowing you to refresh the
* result when needed, even if the original cache has not yet expired.
*
* Once the cache is invalidated, the next time the effect is evaluated, the
* result will be recomputed, and the cache will be refreshed.
*
* **Example** (Memoizing with TTL and invalidation)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
* const record = (value: unknown) => Effect.sync(() => { output.push(value) })
*
* let i = 1
* const expensiveTask = Effect.sync(() => {
*   void output.push("expensive task...")
*   return `result ${i++}`
* })
*
* const program = Effect.gen(function*() {
*   const [cached, invalidate] = yield* Effect.cachedInvalidateWithTTL(
*     expensiveTask,
*     "1 hour"
*   )
*   yield* cached.pipe(Effect.andThen(record))
*   yield* cached.pipe(Effect.andThen(record))
*   yield* invalidate
*   yield* cached.pipe(Effect.andThen(record))
* })
*
* Effect.runSync(program)
* output // => ["expensive task...", "result 1", "result 1", "expensive task...", "result 2"]
* ```
*
* @see {@link cached} for a similar function that caches the result
* indefinitely.
* @see {@link cachedWithTTL} for a similar function that caches the result for
* a specified duration but does not include an effect for manual invalidation.
* @stability stable
* @category caching
* @since 2.0.0
*/
const cachedInvalidateWithTTL = cachedInvalidateWithTTL$1;
/**
* Fails with an `Interrupt` reason that names the current fiber. This does not
* request interruption of the fiber itself, so a cause handler can recover.
*
* **Example** (Creating an interrupted effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   return yield* Effect.interrupt
*   yield* Effect.succeed("This won't execute and is unreachable")
* })
*
* Effect.runSyncExit(program)._tag // => "Failure"
* ```
*
* @see {@link catchCause} for recovering from an interruption in the cause
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interrupt = interrupt$3;
/**
* Runs an effect in an interruptible region.
*
* **Details**
*
* If interruption is pending when the fiber enters this region, it takes
* effect before the wrapped effect starts.
*
* **Example** (Allowing interruption)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.interruptible(Effect.never).pipe(
*   Effect.timeoutOption(0)
* )
* await Effect.runPromise(program) // => Option.none()
* ```
*
* @see {@link uninterruptible} for how regions defer interruption
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interruptible = interruptible$1;
/**
* Runs the specified finalizer effect if this effect is interrupted.
*
* **Details**
*
* Like {@link onExit} cleanup, the finalizer runs in an uninterruptible region.
*
* **Example** (Running cleanup on interruption)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.forever(Effect.succeed("working..."))
*
* const program = Effect.onInterrupt(
*   task,
*   () => Effect.sync(() => { output.push("Task was interrupted, cleaning up...") })
* )
*
* const fiber = Effect.runFork(program)
* await Effect.runPromise(Fiber.interrupt(fiber))
* output // => ["Task was interrupted, cleaning up..."]
* ```
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const onInterrupt = onInterrupt$1;
/**
* Runs an effect in an uninterruptible region.
*
* **Details**
*
* An interruption request remains pending while the fiber is uninterruptible.
* It takes effect when the fiber returns to an interruptible region or enters
* one explicitly with `interruptible`.
*
* **Example** (Preventing interruption)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const criticalTask = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Starting critical section...") })
*   yield* Effect.sync(() => { output.push("Critical section completed") })
* })
*
* const program = Effect.uninterruptible(criticalTask)
*
* Effect.runSync(program)
* output // => ["Starting critical section...", "Critical section completed"]
* ```
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const uninterruptible = uninterruptible$1;
/**
* Disables interruption and provides a restore function to restore the
* interruptible state within the effect.
*
* **Details**
*
* `restore(effect)` runs `effect` in the surrounding region. If that region
* was interruptible, a pending interruption takes effect before `effect`
* starts; if it was uninterruptible, the request remains pending.
*
* **Example** (Restoring interruption in protected regions)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.uninterruptibleMask((restore) =>
*   Effect.gen(function*() {
*     yield* Effect.sync(() => { output.push("Uninterruptible phase...") })
*     // Restore interruptibility for this part
*     yield* restore(
*       Effect.gen(function*() {
*         yield* Effect.sync(() => { output.push("Interruptible phase...") })
*       })
*     )
*
*     yield* Effect.sync(() => { output.push("Back to uninterruptible") })
*   })
* )
*
* Effect.runSync(program)
* output // => ["Uninterruptible phase...", "Interruptible phase...", "Back to uninterruptible"]
* ```
*
* @see {@link uninterruptible} for how regions defer interruption
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const uninterruptibleMask = uninterruptibleMask$1;
/**
* Runs an effect in an interruptible region while providing `restore` for
* locally restoring the previous interruptibility.
*
* **Details**
*
* A pending interruption takes effect when the fiber enters the interruptible
* region. Otherwise, `restore` can run a section in the surrounding region.
*
* **Example** (Controlling interruptibility locally)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.interruptibleMask((restore) =>
*   Effect.gen(function*() {
*     yield* Effect.sync(() => { output.push("Interruptible phase...") })
*     // Make this part uninterruptible
*     yield* restore(
*       Effect.gen(function*() {
*         yield* Effect.sync(() => { output.push("Uninterruptible phase...") })
*       })
*     )
*
*     yield* Effect.sync(() => { output.push("Back to interruptible") })
*   })
* )
*
* Effect.runSync(Effect.uninterruptible(program))
* output // => ["Interruptible phase...", "Uninterruptible phase...", "Back to interruptible"]
* ```
*
* @see {@link uninterruptible} for how regions defer interruption
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interruptibleMask = interruptibleMask$1;
/**
* Creates an AbortSignal that is managed by the provided scope.
*
* **When to use**
*
* Use to obtain a scope-managed `AbortSignal` for APIs that accept cancellation
* through a signal.
*
* **Details**
*
* Each acquisition creates a fresh `AbortController`. Closing the owning scope
* runs a finalizer that aborts the controller and the effect succeeds with the
* controller's signal.
*
* **Gotchas**
*
* The signal is aborted when its owning scope closes, so avoid keeping it for
* work that outlives that scope.
*
* @see {@link scoped} for binding resource lifetime to a scope
*
* @stability stable
* @category interruption
* @since 4.0.0
*/
const abortSignal = abortSignal$1;
/**
* Repeats this effect forever (until the first error).
*
* **Example** (Repeating forever)
*
* ```ts import.meta.vitest
* import { Effect, Option } from "effect"
*
* const program = Effect.forever(Effect.never).pipe(Effect.timeoutOption(0))
* await Effect.runPromise(program) // => Option.none()
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const forever = forever$2;
/**
* Repeats an effect based on a specified schedule or until the first failure.
*
* **When to use**
*
* Use to rerun an effect after successful executions.
*
* **Details**
*
* This function executes an effect repeatedly according to the given schedule.
* Each repetition occurs after the initial execution of the effect, meaning
* that the schedule determines the number of additional repetitions. For
* example, using `Schedule.once` will result in the effect being executed twice
* (once initially and once as part of the repetition).
*
* If the effect succeeds, it is repeated according to the schedule. If it
* fails, the repetition stops immediately, and the failure is returned.
*
* Delays between repetitions use the context's `Clock`.
*
* You can combine schedules for more advanced repetition logic, such as adding
* delays, limiting recursions, or dynamically adjusting based on the outcome of
* each execution.
*
* **Gotchas**
*
* The source effect is always evaluated once before the schedule is stepped.
* The schedule controls additional repetitions, not the initial execution.
*
* If the effect or policy fails with a cause that contains a defect, the
* failure is propagated with every typed error converted to a defect.
* An interruption alongside a typed error does not block the typed error path.
*
* **Example** (Repeating successful effects with a schedule)
*
* ```ts import.meta.vitest
* // Success Example
* import { Effect, Schedule } from "effect"
* const output: Array<unknown> = []
*
* const action = Effect.sync(() => { output.push("success") })
* const policy = Schedule.recurs(2)
* const program = Effect.repeat(action, policy)
*
* void output.push(Effect.runSync(program))
* output // => ["success", "success", "success", 2]
* ```
*
* **Example** (Stopping repetition on failure)
*
* ```ts import.meta.vitest
* // Failure Example
* import { Effect, Schedule } from "effect"
* const output: Array<unknown> = []
*
* let count = 0
*
* // Define a callback effect that simulates an action with possible failures
* const action = Effect.callback<string, string>((resume) => {
*   if (count > 1) {
*     void output.push("failure")
*     resume(Effect.fail("Uh oh!"))
*   } else {
*     count++
*     void output.push("success")
*     resume(Effect.succeed("yay!"))
*   }
* })
*
* const policy = Schedule.recurs(2)
* const program = Effect.repeat(action, policy)
*
* void output.push((await Effect.runPromiseExit(program))._tag)
* output // => ["success", "success", "failure", "Failure"]
* ```
*
* @see {@link retry} for failure-based repetition
* @see {@link repeatOrElse} for fallback handling when repetition fails
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const repeat = repeat$1;
/**
* Repeats an effect according to a schedule and runs a fallback effect if
* repetition fails before the schedule completes.
*
* **When to use**
*
* Use when successful repetitions should follow a schedule, but failures from
* the repeated effect or schedule need an effectful fallback.
*
* **Details**
*
* If the repeated effect or schedule step fails, `orElse` receives the failure
* and the latest schedule metadata when at least one schedule step has run;
* otherwise it receives `None`. If the schedule completes normally, the
* returned effect succeeds with the schedule's output.
*
* Scheduled delays use the context's `Clock`.
*
* **Gotchas**
*
* Defects take precedence over typed errors from either the effect or policy.
* If the cause contains a defect, `orElse` does not run and every typed error
* is converted to a defect. An interruption alongside a typed error does not
* prevent `orElse` from running.
*
* **Example** (Recovering after repetition stops)
*
* ```ts import.meta.vitest
* import { Effect, Option, Schedule } from "effect"
* const output: Array<unknown> = []
*
* let attempt = 0
* const task = Effect.gen(function*() {
*   attempt++
*   if (attempt <= 2) {
*     yield* Effect.sync(() => { output.push(`Attempt ${attempt} failed`) })
*     return yield* Effect.fail(`Error ${attempt}`)
*   }
*   yield* Effect.sync(() => { output.push(`Attempt ${attempt} succeeded`) })
*   return "success"
* })
*
* const program = Effect.repeatOrElse(
*   task,
*   Schedule.recurs(3),
*   (error, previous) =>
*     Effect.sync(() => { output.push(
*       `Final failure: ${error}, after ${
*         Option.isSome(previous) ? previous.value.attempt : 0
*       } attempts`
*     ) }).pipe(Effect.map(() => 0))
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Attempt 1 failed", "Final failure: Error 1, after 0 attempts", 0]
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const repeatOrElse = repeatOrElse$1;
/**
* Returns an array of `n` identical effects.
*
* **When to use**
*
* Use when you need an array of identical effect values without running them
* yet.
*
* **Details**
*
* This only creates the array of effects. It does not run or collect them.
*
* @see {@link all} for running the returned effects and collecting results
* @see {@link replicateEffect} for repeating an effect and collecting results in one step with concurrency and discard options
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const replicate = replicate$1;
/**
* Performs this effect `n` times and collects results with `Effect.all` semantics.
*
* **When to use**
*
* Use when you want to run the repeated effects immediately, with optional
* concurrency control or result discarding.
*
* **Details**
*
* Use `concurrency` to control parallelism and `discard: true` to ignore results.
*
* **Example** (Replicating an effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const results = yield* Effect.replicateEffect(3)(Effect.succeed(1))
*   yield* Effect.sync(() => { output.push(results) })
* })
*
* Effect.runSync(program)
* output // => [[1, 1, 1]]
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const replicateEffect = replicateEffect$1;
/**
* Runs an effect repeatedly according to a schedule and returns the schedule's
* final output.
*
* **When to use**
*
* Use to rerun a successful effect according to a `Schedule` when the schedule
* does not need a custom initial input.
*
* **Details**
*
* The schedule is first stepped with `undefined`. After each successful
* execution, the effect's success value is fed to the schedule to decide
* whether to run again. The returned effect fails if the effect or schedule
* fails, and otherwise succeeds with the schedule output when the schedule
* completes.
*
* Scheduled delays use the context's `Clock`.
*
* **Example** (Scheduling repeated execution)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
* const output: Array<unknown> = []
*
* const task = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("Task executing...") })
*   return 1
* })
*
* const program = Effect.schedule(task, Schedule.recurs(2))
*
* void output.push(Effect.runSync(program))
* output // => ["Task executing...", "Task executing...", 2]
* ```
*
* @see {@link scheduleFrom} for a variant that allows the schedule's decision
* to depend on the result of this effect.
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const schedule = /*#__PURE__*/ dual(2, (self, schedule) => scheduleFrom(self, void 0, schedule));
/**
* Runs an effect repeatedly according to a schedule that is initialized with a
* specific schedule input.
*
* **Details**
*
* `initial` is passed to the schedule before the first execution, not to the
* effect itself. After each successful execution, the effect's success value is
* fed back into the schedule to decide whether to continue. The returned effect
* succeeds with the schedule output when the schedule completes and fails if
* the effect or schedule fails.
*
* Scheduled delays use the context's `Clock`.
*
* **Example** (Scheduling from an initial value)
*
* ```ts import.meta.vitest
* import { Effect, Schedule } from "effect"
* const output: Array<unknown> = []
*
* const task = (input: number) =>
*   Effect.gen(function*() {
*     yield* Effect.sync(() => { output.push(`Processing: ${input}`) })
*     return input + 1
*   })
*
* // Start with 0, repeat 3 times
* const program = Effect.scheduleFrom(
*   task(0),
*   0,
*   Schedule.recurs(2)
* )
*
* void output.push(Effect.runSync(program))
* output // => ["Processing: 0", "Processing: 0", 2]
* ```
*
* @stability stable
* @category repetition
* @since 2.0.0
*/
const scheduleFrom = scheduleFrom$1;
/**
* Returns the current tracer from the context.
*
* **Example** (Accessing the current tracer)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const currentTracer = yield* Effect.tracer
*   return typeof currentTracer.span
* })
*
* Effect.runSync(program) // => "function"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const tracer = tracer$1;
/**
* Provides a tracer to an effect.
*
* **Example** (Providing a tracer)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const tracer = yield* Effect.tracer
*   return yield* Effect.withTracer(Effect.succeed("completed"), tracer)
* })
*
* Effect.runSync(program) // => "completed"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withTracer = withTracer$1;
/**
* Enables or disables tracing for spans created by the given effect.
*
* **Details**
*
* When `enabled` is `false`, spans created inside the effect are not registered
* with the current tracer and do not propagate as normal trace parents.
*
* **Example** (Enabling or disabling tracing)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.succeed(42).pipe(
*   Effect.withSpan("my-span"),
*   // the span will not be registered with the tracer
*   Effect.withTracerEnabled(false)
* )
* Effect.runSync(program) // => 42
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withTracerEnabled = withTracerEnabled$1;
/**
* Enables or disables tracer timing for the given Effect.
*
* **Example** (Enabling or disabling tracing timing)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.succeed(42).pipe(
*   Effect.withSpan("my-span"),
*   // the span will not have timing information
*   Effect.withTracerTiming(false)
* )
* Effect.runSync(program) // => 42
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withTracerTiming = withTracerTiming$1;
/**
* Adds an annotation to each span in this effect.
*
* **Example** (Annotating all spans)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.succeed("result")
*
* // Add single annotation
* const annotated1 = Effect.annotateSpans(program, "user", "john")
*
* // Add multiple annotations
* const annotated2 = Effect.annotateSpans(program, {
*   operation: "data-processing",
*   version: "1.0.0",
*   environment: "production"
* })
*
* Effect.runSync(Effect.all([annotated1, annotated2])) // => ['result', 'result']
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const annotateSpans = annotateSpans$1;
/**
* Adds an annotation to the current span if available.
*
* **Details**
*
* Does nothing when there is no current span or when the nearest parent span is
* an `ExternalSpan`.
*
* **Example** (Annotating the current span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   yield* Effect.annotateCurrentSpan("userId", "123")
*   yield* Effect.annotateCurrentSpan({
*     operation: "user-lookup"
*   })
*   return "success"
* })
*
* const traced = Effect.withSpan(program, "user-operation")
* Effect.runSync(traced) // => "success"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const annotateCurrentSpan = annotateCurrentSpan$1;
/**
* Returns the currently active local tracing span.
*
* **Details**
*
* The effect fails with `NoSuchElementError` when there is no parent span or
* when the nearest parent span is an `ExternalSpan`. Use `currentParentSpan` to
* read either kind.
*
* **Example** (Reading the current span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const span = yield* Effect.currentSpan
*   return span.name
* })
*
* const traced = Effect.withSpan(program, "my-span")
* Effect.runSync(traced) // => "my-span"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const currentSpan = currentSpan$1;
/**
* Returns the current parent span from the effect context.
*
* **Details**
*
* The effect succeeds with either a local span or external span when one is
* present, and fails with `NoSuchElementError` when no parent span is
* available.
*
* **Example** (Reading the parent span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const childOperation = Effect.gen(function*() {
*   const parentSpan = yield* Effect.currentParentSpan
*   return parentSpan._tag
* })
*
* const program = Effect.withSpan(childOperation, "child-span")
*
* const traced = Effect.withSpan(program, "parent-span")
* Effect.runSync(traced) // => "Span"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const currentParentSpan = currentParentSpan$1;
/**
* Returns the tracing span annotations currently carried in the effect context.
*
* **Details**
*
* These annotations are applied to spans created inside the context, such as
* spans created by `withSpan`, `useSpan`, or `makeSpan`.
*
* **Example** (Providing span annotations)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const annotations = yield* Effect.spanAnnotations
*   return annotations
* }).pipe(Effect.annotateSpans({ userId: "123", operation: "data-processing" }))
*
* Effect.runSync(program) // => { userId: '123', operation: 'data-processing' }
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const spanAnnotations = spanAnnotations$1;
/**
* Returns the tracing span links currently carried in the effect context.
*
* **Details**
*
* These links are attached to spans created inside the context. Span links
* connect related spans without making one span the parent of another.
*
* **Example** (Providing span links)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   // Get the current span links
*   const links = yield* Effect.spanLinks
*   return links
* })
*
* Effect.runSync(program).length // => 0
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const spanLinks = spanLinks$1;
/**
* Adds a link with the provided span to all spans in this effect.
*
* **Details**
*
* This is useful for connecting spans that are related but not in a direct
* parent-child relationship. For example, you might want to link spans from
* parallel operations or connect spans across different traces.
*
* **Example** (Linking one span to another span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.withSpan(Effect.gen(function*() {
*   const parentSpan = yield* Effect.currentSpan
*   return yield* Effect.spanLinks.pipe(
*     Effect.linkSpans(parentSpan, { relationship: "follows" })
*   )
* }), "parent-operation")
*
* Effect.runSync(program).length // => 1
* ```
*
* **Example** (Linking multiple spans at once)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const span1 = yield* Effect.makeSpan("span-1")
*   const span2 = yield* Effect.makeSpan("span-2")
*
*   return yield* Effect.spanLinks.pipe(
*     Effect.linkSpans([span1, span2], {
*       type: "dependency",
*       source: "multiple-operations"
*     })
*   )
* })
*
* Effect.runSync(program).length // => 2
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const linkSpans = linkSpans$1;
/**
* Creates a new tracing span and returns it without managing its lifetime.
*
* **Details**
*
* The span is not added to the current span stack and is not ended
* automatically. Use `withSpan`, `useSpan`, or `makeSpanScoped` when the span
* should be installed as context or closed automatically.
*
* **Example** (Creating a span manually)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const span = yield* Effect.makeSpan("my-operation")
*   return span.name
* })
*
* Effect.runSync(program) // => "my-operation"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const makeSpan = makeSpan$1;
/**
* Create a new span for tracing, and automatically close it when the Scope
* finalizes.
*
* **Details**
*
* The span is not added to the current span stack, so no child spans will be
* created for it.
*
* **Example** (Creating a scoped standalone span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const span = yield* Effect.makeSpanScoped("scoped-operation")
*     return span.name
*     // Span automatically closes when scope ends
*   })
* )
*
* Effect.runSync(program) // => "scoped-operation"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const makeSpanScoped = makeSpanScoped$1;
/**
* Create a new span for tracing, and automatically close it when the effect
* completes.
*
* **Details**
*
* The span is not added to the current span stack, so no child spans will be
* created for it.
*
* **Example** (Running an effect with a standalone span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.useSpan(
*   "user-operation",
*   (span) => Effect.succeed(`${span.name}: success`)
* )
* Effect.runSync(program) // => "user-operation: success"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const useSpan = useSpan$1;
/**
* Wraps the effect with a child span for tracing.
*
* **Example** (Wrapping an effect in a child span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task = Effect.succeed("result")
*
* const traced = Effect.withSpan(task, "my-task", {
*   attributes: { version: "1.0" }
* })
* Effect.runSync(traced) // => "result"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withSpan = withSpan$1;
/**
* Wraps the effect with a scoped child span for tracing.
*
* **Details**
*
* The span is ended when the Scope is finalized.
*
* **Example** (Creating a scoped child span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const task = Effect.succeed("working")
*     yield* Effect.withSpanScoped(task, "scoped-task")
*     return "completed"
*   })
* )
* Effect.runSync(program) // => "completed"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withSpanScoped = withSpanScoped$1;
/**
* Adds the provided span to the current span stack.
*
* **Example** (Setting a parent span)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.gen(function*() {
*   const span = yield* Effect.makeSpan("parent-span")
*   const childTask = Effect.succeed("child operation")
*   yield* Effect.withParentSpan(childTask, span)
*   return "completed"
* })
* Effect.runSync(program) // => "completed"
* ```
*
* @stability stable
* @category tracing
* @since 2.0.0
*/
const withParentSpan = withParentSpan$1;
/**
* Executes a request using the provided resolver.
*
* **When to use**
*
* Use when you need resolver-driven batching for a typed `Request`.
*
* **Example** (Executing a request through a resolver)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Request, RequestResolver } from "effect"
* const output: Array<unknown> = []
*
* interface GetUser extends Request.Request<string> {
*   readonly _tag: "GetUser"
*   readonly id: number
* }
* const GetUser = Request.tagged<GetUser>("GetUser")
*
* const resolver = RequestResolver.make<GetUser>(
*   Effect.fnUntraced(function*(entries) {
*     for (const entry of entries) {
*       yield* Request.complete(entry, Exit.succeed(`user-${entry.request.id}`))
*     }
*   })
* )
*
* const program = Effect.gen(function*() {
*   const name = yield* Effect.request(GetUser({ id: 1 }), resolver)
*   yield* Effect.sync(() => { output.push(name) })
* })
*
* await Effect.runPromise(program)
* output // => ["user-1"]
* ```
*
* @see {@link requestUnsafe} for the low-level entry point when you already have a `Context` and need to enqueue outside an `Effect`
*
* @stability stable
* @category running
* @since 2.0.0
*/
const request = request$1;
/**
* Registers a request with a resolver and delivers the exit value via `onExit`.
*
* **When to use**
*
* Use when you already have a `Context` and need to enqueue a request outside
* an `Effect` while receiving completion through `onExit`.
*
* **Details**
*
* It returns a canceler that removes the pending request entry.
*
* @see {@link request} for the `Effect`-returning API used for normal request execution
*
* @stability stable
* @category unsafe
* @since 4.0.0
*/
const requestUnsafe = requestUnsafe$1;
/**
* Forks this effect into a child fiber and returns its handle.
*
* **Details**
*
* You can use the `forkChild` method whenever you want to execute an effect in a
* new fiber, concurrently and without "blocking" the fiber executing other
* effects. Using fibers can be tricky, so instead of using this method
* directly, consider higher-level methods such as `Effect.race`,
* `Effect.raceFirst`, or `Effect.all` with a concurrency option.
*
* The fiber returned by this method has methods to interrupt the fiber and to
* wait for it to finish executing the effect. See `Fiber` for more
* information.
*
* Whenever you use this method to launch a new fiber, the new fiber is
* attached to the parent fiber's scope. This means when the parent fiber
* terminates, the child fiber will be terminated as well, ensuring that no
* fibers leak. This behavior is called "auto supervision", and if this
* behavior is not desired, you may use the `forkDetach` or `forkIn` methods.
*
* Fork options:
*
* - `startImmediately` defaults to `false`: the fork returns before the new
*   fiber runs, without promising a scheduler turn. With `true`, the fiber
*   runs synchronously until it suspends, yields, or completes before the fork
*   returns.
* - `uninterruptible` defaults to `false`, even in an uninterruptible caller.
*   With `true`, the fiber starts uninterruptible: `Fiber.interrupt` waits for
*   completion without replacing its result. Explicit `Effect.interruptible`
*   regions can still be interrupted. `"inherit"` copies the caller's
*   interruptibility at the fork.
*
* **Example** (Forking a child fiber)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const task = Effect.succeed("result")
*
* const program = Effect.gen(function*() {
*   const fiber = yield* task.pipe(Effect.forkChild)
*   const result = yield* Fiber.join(fiber)
*   return result
* })
*
* await Effect.runPromise(program) // => "result"
* ```
*
* @stability stable
* @category forking
* @since 4.0.0
*/
const forkChild = forkChild$1;
/**
* Forks the effect in the specified scope. The fiber will be interrupted
* when the scope is closed.
*
* **Details**
*
* The scope owns the fiber, not the forker: it can outlive the forker's
* completion or interruption. Closing the scope from another fiber interrupts
* it and waits for completion, including finalizers.
*
* Forking and registration are interruption-safe: interrupting the forker
* cannot leave the new fiber outside the scope. If the scope is already
* closed, the effect is not started and the returned fiber is interrupted.
*
* Fork options:
*
* - `startImmediately` defaults to `false`: the fork returns before the new
*   fiber runs, without promising a scheduler turn. With `true`, the fiber
*   runs synchronously until it suspends, yields, or completes before the fork
*   returns.
* - `uninterruptible` defaults to `false`, even in an uninterruptible caller.
*   With `true`, the fiber starts uninterruptible: `Fiber.interrupt` waits for
*   completion without replacing its result. Explicit `Effect.interruptible`
*   regions can still be interrupted. `"inherit"` copies the caller's
*   interruptibility at the fork.
*
* **Gotchas**
*
* A fiber that closes its own scope is not interrupted or awaited by that
* close. An uninterruptible fiber can delay scope closure.
*
* **Example** (Forking into a supplied scope)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const task = Effect.never
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const scope = yield* Effect.scope
*     const fiber = yield* Effect.forkIn(task, scope)
*     // Fiber will be interrupted when scope closes
*     return "done"
*   })
* )
*
* await Effect.runPromise(program) // => "done"
* ```
*
* @stability stable
* @category forking
* @since 2.0.0
*/
const forkIn = forkIn$1;
/**
* Forks the fiber in a `Scope`, interrupting it when the scope is closed.
*
* **Details**
*
* The scope owns the fiber, not the forker: it can outlive the forker's
* completion or interruption. Closing the scope from another fiber interrupts
* it and waits for completion, including finalizers.
*
* Forking and registration are interruption-safe: interrupting the forker
* cannot leave the new fiber outside the scope. If the scope is already
* closed, the effect is not started and the returned fiber is interrupted.
*
* Fork options:
*
* - `startImmediately` defaults to `false`: the fork returns before the new
*   fiber runs, without promising a scheduler turn. With `true`, the fiber
*   runs synchronously until it suspends, yields, or completes before the fork
*   returns.
* - `uninterruptible` defaults to `false`, even in an uninterruptible caller.
*   With `true`, the fiber starts uninterruptible: `Fiber.interrupt` waits for
*   completion without replacing its result. Explicit `Effect.interruptible`
*   regions can still be interrupted. `"inherit"` copies the caller's
*   interruptibility at the fork.
*
* **Gotchas**
*
* A fiber that closes its own scope is not interrupted or awaited by that
* close. An uninterruptible fiber can delay scope closure.
*
* **Example** (Forking into the current scope)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const backgroundTask = Effect.never
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     yield* backgroundTask.pipe(Effect.forkScoped)
*
*     // Fiber will be interrupted when scope closes
*     return "scope completed"
*   })
* )
*
* await Effect.runPromise(program) // => "scope completed"
* ```
*
* @stability stable
* @category forking
* @since 2.0.0
*/
const forkScoped = forkScoped$1;
/**
* Forks the effect into a new fiber with no parent and no scope, so its lifetime
* is independent of the forking fiber.
*
* **Details**
*
* The detached fiber inherits the forking fiber's context. It continues running
* until it completes or is explicitly interrupted through the returned handle,
* even after the forking fiber terminates.
*
* Fork options:
*
* - `startImmediately` defaults to `false`: the fork returns before the new
*   fiber runs, without promising a scheduler turn. With `true`, the fiber
*   runs synchronously until it suspends, yields, or completes before the fork
*   returns.
* - `uninterruptible` defaults to `false`, even in an uninterruptible caller.
*   With `true`, the fiber starts uninterruptible: `Fiber.interrupt` waits for
*   completion without replacing its result. Explicit `Effect.interruptible`
*   regions can still be interrupted. `"inherit"` copies the caller's
*   interruptibility at the fork.
*
* **Example** (Forking a detached fiber)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const daemonTask = Effect.succeed("daemon result")
*
* const program = Effect.gen(function*() {
*   const fiber = yield* daemonTask.pipe(Effect.forkDetach)
*   return yield* Fiber.join(fiber)
* })
*
* await Effect.runPromise(program) // => "daemon result"
* ```
*
* @stability stable
* @category forking
* @since 4.0.0
*/
const forkDetach = forkDetach$1;
/**
* Waits for all child fibers forked by this effect to complete before this
* effect completes.
*
* **When to use**
*
* Use to let an effect start child work concurrently while still delaying its
* own completion until that child work is done.
*
* **Gotchas**
*
* Child fibers that already exist before the wrapped effect starts are not
* awaited.
*
* If interrupted while awaiting child fibers after the wrapped effect fails,
* both the original failure and the interruption are retained in the cause.
* An enclosing uninterruptible region keeps the child wait uninterruptible.
*
* @see {@link forkChild} for forking child fibers that are awaited by this operator
* @see {@link forkDetach} for forking fibers outside the child scope
* @see {@link forkIn} for forking into an explicit scope
* @see {@link forkScoped} for forking fibers tied to the current scope
*
* @stability stable
* @category forking
* @since 2.0.0
*/
const awaitAllChildren = awaitAllChildren$1;
/**
* Accesses the fiber currently executing the effect.
*
* **Example** (Accessing the current fiber)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const fiber = yield* Effect.fiber
*   yield* Effect.sync(() => { output.push(typeof fiber.id) })
* })
*
* Effect.runSync(program)
* output // => ["number"]
* ```
*
* @stability stable
* @category accessors
* @since 4.0.0
*/
const fiber = fiber$1;
/**
* Accesses the current fiber id executing the effect.
*
* **Example** (Accessing the current fiber id)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.fiberId.pipe(Effect.map((id) => typeof id))
* Effect.runSync(program) // => "number"
* ```
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const fiberId = fiberId$1;
/**
* Runs an effect in the background, returning a fiber that can
* be observed or interrupted.
*
* **When to use**
*
* Use when you need to start an effect in the background and receive a fiber.
*
* **Details**
*
* The fiber starts immediately and runs synchronously until it suspends,
* yields, or completes. It starts interruptible unless `uninterruptible: true`
* is set.
*
* **Example** (Running an effect in the background)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
* const output: Array<unknown> = []
*
* //      ┌─── Effect<string, never, never>
* //      ▼
* const program = Effect.sync(() => { output.push("running...") }).pipe(Effect.as("done"))
*
* //      ┌─── Fiber<string, never>
* //      ▼
* const fiber = Effect.runFork(program)
*
* void output.push(await Effect.runPromise(Fiber.join(fiber)))
* output // => ["running...", "done"]
* ```
*
* @see {@link RunOptions} for configuring the fiber
* @see {@link forkChild} for starting a child of the current fiber
* @stability stable
* @category running
* @since 2.0.0
*/
const runFork = runFork$1;
/**
* Runs an effect in the background with the provided services.
*
* **When to use**
*
* Use when an effect still requires services, you already have a `Context`, and
* you want a background fiber.
*
* **Details**
*
* The fiber starts immediately and runs synchronously until it suspends,
* yields, or completes. It starts interruptible unless `uninterruptible: true`
* is set.
*
* **Example** (Running with services in the background)
*
* ```ts import.meta.vitest
* import { Context, Effect, Fiber } from "effect"
* const output: Array<unknown> = []
*
* interface Logger {
*   log: (message: string) => void
* }
*
* const Logger = Context.Service<Logger>("Logger")
*
* const services = Context.make(Logger, {
*   log: (message) => void output.push(message)
* })
*
* const program = Effect.gen(function*() {
*   const logger = yield* Logger
*   logger.log("Hello from service!")
*   return "done"
* })
*
* const fiber = Effect.runForkWith(services)(program)
* void output.push(await Effect.runPromise(Fiber.join(fiber)))
* output // => ["Hello from service!", "done"]
* ```
*
* @see {@link RunOptions} for configuring the fiber
* @see {@link forkChild} for starting a child of the current fiber
* @stability stable
* @category running
* @since 4.0.0
*/
const runForkWith = runForkWith$1;
/**
* Forks an effect with the provided services, registers `onExit` as a fiber observer, and returns an interruptor.
*
* **When to use**
*
* Use when embedding an effect into callback-style code with explicit services
* and a synchronous interruptor.
*
* **Details**
*
* The returned interruptor calls `fiber.interruptUnsafe`, optionally with an interruptor id.
*
* **Example** (Running with services and a callback)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
* const output: Array<unknown> = []
*
* interface Logger {
*   log: (message: string) => Effect.Effect<void>
* }
*
* const Logger = Context.Service<Logger>("Logger")
*
* const services = Context.make(Logger, {
*   log: (message) => Effect.sync(() => { output.push(message) })
* })
*
* const program = Effect.gen(function*() {
*   const logger = yield* Logger
*   yield* logger.log("Started")
*   return "done"
* })
*
* await new Promise<void>((resolve) => {
*   Effect.runCallbackWith(services)(program, {
*     onExit: (exit) => {
*       void output.push(exit._tag)
*       resolve()
*     }
*   })
* })
* output // => ["Started", "Success"]
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runCallbackWith = runCallbackWith$1;
/**
* Runs an effect asynchronously, registering `onExit` as a fiber observer and
* returning an interruptor.
*
* **Details**
*
* The interruptor calls `fiber.interruptUnsafe` with the optional interruptor
* id.
*
* **Example** (Running with a callback)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.sync(() => { output.push("working") })
*   return "done"
* })
*
* await new Promise<void>((resolve) => {
*   Effect.runCallback(program, {
*     onExit: (exit) => {
*       Effect.runSync(
*         Exit.match(exit, {
*           onFailure: () => Effect.sync(() => { output.push("failed") }),
*           onSuccess: (value) => Effect.sync(() => { output.push(`success: ${value}`) })
*         })
*       )
*       resolve()
*     }
*   })
* })
*
* output // => ["working", "success: done"]
* ```
*
* @stability stable
* @category running
* @since 2.0.0
*/
const runCallback = runCallback$1;
/**
* Executes an effect and returns the result as a `Promise`.
*
* **When to use**
*
* Use when you need to execute an effect and work with the
* result using `Promise` syntax, typically for compatibility with other
* promise-based code.
*
* If the effect succeeds, the promise will resolve with the result. If the
* effect fails, the promise will reject with an error.
*
* **Example** (Running a successful effect as a Promise)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* await Effect.runPromise(Effect.succeed(1)) // => 1
* ```
*
* **Example** (Running effects as promises)
*
* ```ts import.meta.vitest
* //Example: Handling a Failing Effect as a Rejected Promise
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* await Effect.runPromise(Effect.fail("my error")).catch(() => {
*   void output.push("rejected")
* })
* output // => ["rejected"]
* ```
*
* @see {@link runPromiseExit} for a version that returns an `Exit` type instead of rejecting.
* @stability stable
* @category running
* @since 2.0.0
*/
const runPromise = runPromise$1;
/**
* Executes an effect as a Promise with the provided services.
*
* **When to use**
*
* Use when you already have a `Context` and need Promise interop that rejects on
* effect failure.
*
* **Example** (Running with services as a promise)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
*
* interface Config {
*   apiUrl: string
* }
*
* const Config = Context.Service<Config>("Config")
*
* const context = Context.make(Config, {
*   apiUrl: "https://api.example.com"
* })
*
* const program = Effect.gen(function*() {
*   const config = yield* Config
*   return `Connecting to ${config.apiUrl}`
* })
*
* await Effect.runPromiseWith(context)(program) // => "Connecting to https://api.example.com"
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runPromiseWith = runPromiseWith$1;
/**
* Runs an effect and returns a `Promise` that resolves to an `Exit`, which
* represents the outcome (success or failure) of the effect.
*
* **When to use**
*
* Use when you need to determine if an effect succeeded
* or failed, including any defects, and you want to work with a `Promise`.
*
* **Details**
*
* The `Exit` type represents the result of the effect. Successful effects are
* wrapped in `Success`, and failed effects are wrapped in `Failure` with a
* `Cause`.
*
* **Example** (Observing promise results as Exit)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* // Execute a successful effect and get the Exit result as a Promise
* await Effect.runPromiseExit(Effect.succeed(1)) // => Exit.succeed(1)
*
* // Execute a failing effect and get the Exit result as a Promise
* await Effect.runPromiseExit(Effect.fail("my error")) // => Exit.fail("my error")
* ```
*
* @see {@link runPromise} for a version that rejects on failure.
*
* @stability stable
* @category running
* @since 2.0.0
*/
const runPromiseExit = runPromiseExit$1;
/**
* Runs an effect and returns a Promise of Exit with provided services.
*
* **When to use**
*
* Use when you already have a `Context` and need Promise interop that preserves
* success and failure as an `Exit`.
*
* **Example** (Running with services as an Exit promise)
*
* ```ts import.meta.vitest
* import { Context, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* interface Database {
*   query: (sql: string) => string
* }
*
* const Database = Context.Service<Database>("Database")
*
* const services = Context.make(Database, {
*   query: (sql) => `Result for: ${sql}`
* })
*
* const program = Effect.gen(function*() {
*   const db = yield* Database
*   return db.query("SELECT * FROM users")
* })
*
* const exit = await Effect.runPromiseExitWith(services)(program)
* if (Exit.isSuccess(exit)) {
*   void output.push(`Success: ${exit.value}`)
* }
* output // => ["Success: Result for: SELECT * FROM users"]
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runPromiseExitWith = runPromiseExitWith$1;
/**
* Executes an effect synchronously and returns its success value.
*
* **When to use**
*
* Use when you need to execute an effect that is guaranteed to complete
* synchronously.
*
* **Details**
*
* If the effect fails, dies, or is interrupted, `runSync` throws the squashed
* cause instead of returning a value. Typed errors can be thrown directly,
* including non-Error values. Asynchronous work throws `Cause.AsyncFiberError`.
* Use `runSyncExit` when you want the failure captured as an `Exit`.
*
* **Example** (Running a synchronous effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.sync(() => {
*   void output.push("Hello, World!")
*   return 1
* })
*
* const result = Effect.runSync(program)
* void output.push(result)
* output // => ["Hello, World!", 1]
* ```
*
* **Example** (Throwing for failed or async effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* try {
*   // Attempt to run an effect that fails
*   Effect.runSync(Effect.fail("my error"))
* } catch (e) {
*   void output.push("failed effect")
* }
* try {
*   // Attempt to run an effect that involves async work
*   Effect.runSync(Effect.promise(() => Promise.resolve(1)))
* } catch (e) {
*   void output.push("async effect")
* }
* output // => ["failed effect", "async effect"]
* ```
*
* @see {@link runSyncExit} for a version that returns an `Exit` type instead of
* throwing an error.
* @stability stable
* @category running
* @since 2.0.0
*/
const runSync = runSync$1;
/**
* Executes an effect synchronously with provided services.
*
* **When to use**
*
* Use when you already have a `Context`, the effect is known to complete
* synchronously, and failures should throw.
*
* **Example** (Running synchronously with services)
*
* ```ts import.meta.vitest
* import { Context, Effect } from "effect"
*
* interface MathService {
*   add: (a: number, b: number) => number
* }
*
* const MathService = Context.Service<MathService>("MathService")
*
* const context = Context.make(MathService, {
*   add: (a, b) => a + b
* })
*
* const program = Effect.gen(function*() {
*   const math = yield* MathService
*   return math.add(2, 3)
* })
*
* const result = Effect.runSyncWith(context)(program)
* result // => 5
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runSyncWith = runSyncWith$1;
/**
* Runs an effect synchronously and captures the outcome safely as an `Exit` type, which
* represents the outcome (success or failure) of the effect.
*
* **When to use**
*
* Use to find out whether an effect succeeded or failed,
* including any defects, without dealing with asynchronous operations.
*
* **Details**
*
* The `Exit` type represents the result of the effect. Successful effects are
* wrapped in `Success`, and failed effects are wrapped in `Failure` with a
* `Cause`.
*
* If the effect contains asynchronous operations, `runSyncExit` will
* return an `Failure` with a `Die` cause, indicating that the effect cannot be
* resolved synchronously.
*
* **Example** (Observing synchronous results as Exit)
*
* ```ts import.meta.vitest
* import { Effect, Exit } from "effect"
*
* Effect.runSyncExit(Effect.succeed(1)) // => Exit.succeed(1)
*
* Effect.runSyncExit(Effect.fail("my error")) // => Exit.fail("my error")
* ```
*
* **Example** (Capturing async work as a Die cause)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit } from "effect"
*
* const exit = Effect.runSyncExit(Effect.promise(() => Promise.resolve(1)))
* const isAsyncDie = Exit.isFailure(exit) && Exit.hasDies(exit) && exit.cause.reasons.some(
*   (reason) => Cause.isDieReason(reason) && Cause.isAsyncFiberError(reason.defect)
* )
*
* isAsyncDie // => true
* ```
*
* @see {@link runSync} for a version that throws on failure.
*
* @stability stable
* @category running
* @since 2.0.0
*/
const runSyncExit = runSyncExit$1;
/**
* Runs an effect synchronously with provided services, returning an Exit result safely.
*
* **When to use**
*
* Use when you already have a `Context` and need a synchronous `Exit` instead of
* throwing on failure.
*
* **Example** (Running synchronously with services as Exit)
*
* ```ts import.meta.vitest
* import { Context, Effect, Exit } from "effect"
* const output: Array<unknown> = []
*
* // Define a logger service
* const Logger = Context.Service<{
*   log: (msg: string) => void
* }>("Logger")
*
* const program = Effect.gen(function*() {
*   const logger = yield* Effect.service(Logger)
*   logger.log("Computing result...")
*   return 42
* })
*
* // Prepare context
* const context = Context.make(Logger, {
*   log: (msg) => void output.push(`[LOG] ${msg}`)
* })
*
* const exit = Effect.runSyncExitWith(context)(program)
*
* if (Exit.isSuccess(exit)) {
*   void output.push(`Success: ${exit.value}`)
* } else {
*   void output.push(`Failure: ${exit.cause}`)
* }
* output // => ["[LOG] Computing result...", "Success: 42"]
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runSyncExitWith = runSyncExitWith$1;
/**
* Creates an Effect-returning function without tracing.
*
* **When to use**
*
* Use when you are defining a reusable Effect function whose implementation
* would otherwise be a normal function returning {@link gen}, especially when
* tracing spans or stack-frame capture are not needed.
*
* **Details**
*
* Compared to a plain function that returns {@link gen}, `Effect.fnUntraced`
* reuses the generator body instead of allocating a fresh generator closure
* around the arguments on every call. It does not record an Effect stack-frame
* boundary and does not create tracing spans. Use {@link fn} when you need
* those stack frames or spans. Additional arguments after the generator body
* act like `pipe` transforms: each transform receives the previous result and
* the original function arguments. Generator bodies may declare a `this`
* parameter; pass `{ self }` before the body to bind `this` when the function
* is created. Annotate the generator return type with
* `Effect.fn.Return<A, E, R>` when the produced `Effect` type needs to be
* stated explicitly.
*
* **Example** (Defining untraced effect functions)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fnUntraced(function*(
*   value: string
* ) {
*   return yield* Effect.succeed(value.length)
* })
*
* //      ┌─── Effect.Effect<number>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => 5
* ```
*
* **Example** (Transforming the returned Effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fnUntraced(
*   function*(value: string) {
*     return yield* Effect.succeed(value.length)
*   },
*   (effect, value) =>
*     effect.pipe(Effect.map((length) => `${value}: ${length}`))
* )
*
* //      ┌─── Effect.Effect<string>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => "hello: 5"
* ```
*
* **Example** (Annotating an untraced non-parametric function)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fnUntraced(function*(
*   value: string
* ): Effect.fn.Return<number> {
*   return yield* Effect.succeed(value.length)
* })
*
* //      ┌─── Effect.Effect<number>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => 5
* ```
*
* **Example** (Annotating an untraced parametric function)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fnUntraced(function*<A>(
*   value: A
* ): Effect.fn.Return<A> {
*   return yield* Effect.succeed(value)
* })
*
* //      ┌─── Effect.Effect<string>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => "hello"
* ```
*
* @stability stable
* @category constructors
* @since 3.12.0
*/
const fnUntraced = fnUntraced$1;
/**
* Creates a reusable traced function from an Effect body.
*
* **When to use**
*
* Use when you are defining a reusable Effect function whose implementation
* would otherwise be a normal function returning {@link gen}, and you want
* tracing spans or stack-frame capture.
*
* **Details**
*
* Compared to a plain function that returns {@link gen}, `Effect.fn` reuses the
* generator body instead of allocating a fresh generator closure around the
* arguments on every call. Call `Effect.fn(body, ...)` for a generic
* stack-frame boundary without creating a span. Call
* `Effect.fn("operationName", options?)(body, ...)` when that boundary should
* have a readable operation name and the returned `Effect` should create a
* tracing span when run. {@link SpanOptionsNoTrace} configures span metadata
* such as attributes, links, parent or root selection, kind, sampling, and log
* level. Each call captures its call-site stack, which is costly on hot paths.
* Pass `captureStackTrace: false` in the named form's options, or call
* `Effect.fn({ captureStackTrace: false })(body, ...)`, to skip it while
* keeping the definition location and, for the named form, the tracing span.
* Additional arguments after the generator body act like `pipe` transforms:
* each transform receives the previous result and the original
* function arguments. When those transforms return an `Effect`, the returned
* effect includes stack-frame metadata and, for the named form, a tracing span.
* Generator bodies may declare a `this` parameter; pass `{ self }` before the
* body to bind `this` when the function is created.
*
* **Example** (Defining traced effect functions)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fn("calculateLength")(function*(value: string) {
*   return yield* Effect.succeed(value.length)
* })
*
* //      ┌─── Effect.Effect<number>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => 5
* ```
*
* **Example** (Transforming the returned Effect)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fn("formatLength")(
*   function*(value: string) {
*     return yield* Effect.succeed(value.length)
*   },
*   (effect, value) =>
*     effect.pipe(Effect.map((length) => `${value}: ${length}`))
* )
*
* //      ┌─── Effect.Effect<string>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => "hello: 5"
* ```
*
* **Example** (Binding this)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* class Counter {
*   count = 0
*
*   increment = Effect.fn("Counter.increment")(
*     { self: this },
*     function*(this: Counter, by: number) {
*       this.count += by
*       return yield* Effect.succeed(this.count)
*     }
*   )
* }
*
* const counter = new Counter()
*
* //      ┌─── Effect.Effect<number>
* //      ▼
* const program = counter.increment(1)
* Effect.runSync(program) // => 1
* ```
*
* **Example** (Annotating a traced non-parametric function)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fn("calculateLength")(function*(
*   value: string
* ): Effect.fn.Return<number> {
*   return yield* Effect.succeed(value.length)
* })
*
* //      ┌─── Effect.Effect<number>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => 5
* ```
*
* **Example** (Annotating a traced parametric function)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const f = Effect.fn("succeed")(function*<A>(
*   value: A
* ): Effect.fn.Return<A> {
*   return yield* Effect.succeed(value)
* })
*
* //      ┌─── Effect.Effect<string>
* //      ▼
* const program = f("hello")
* Effect.runSync(program) // => "hello"
* ```
*
* @stability stable
* @category constructors
* @since 3.11.0
*/
const fn = fn$1;
/**
* Retrieves the `Clock` service from the context and provides it to the
* specified effectful function.
*
* **Example** (Accessing the Clock service)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.clockWith((clock) =>
*   clock.currentTimeMillis.pipe(
*     Effect.map(() => "Clock is available")
*   )
* )
*
* Effect.runSync(program) // => "Clock is available"
* ```
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const clockWith = clockWith$1;
/**
* Creates a logger function that logs at the specified level.
*
* **Details**
*
* If no level is provided, the logger uses the fiber's current log level and
* extracts any `Cause` values from the message list.
*
* **Example** (Logging at a dynamic level)
*
* ```ts import.meta.vitest
* import { Effect, Logger, References } from "effect"
* const output: Array<unknown> = []
*
* const logWarn = Effect.logWithLevel("Warn")
*
* const program = Effect.gen(function*() {
*   yield* logWarn("Cache miss")
* })
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* const runnable = program.pipe(
*   Effect.provideService(References.MinimumLogLevel, "Debug"),
*   Effect.provide(Logger.layer([logger]))
* )
* Effect.runSync(runnable)
* output // => ["Warn: Cache miss"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logWithLevel = logWithLevel$1;
/**
* Logs one or more messages using the default log level.
*
* **Example** (Logging at the default level)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const result = 2 + 2
*   yield* Effect.log("Result:", result)
*   return result
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* const runnable = Effect.provide(program, Logger.layer([logger]))
* void output.push(Effect.runSync(runnable))
* output // => ["Info: Result: 4", 4]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const log = /*#__PURE__*/ logWithLevel$1();
/**
* Logs one or more messages at the FATAL level.
*
* **Example** (Logging fatal messages)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logFatal("Critical system failure")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* const runnable = Effect.provide(program, Logger.layer([logger]))
* Effect.runSync(runnable)
* output // => ["Fatal: Critical system failure"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logFatal = /*#__PURE__*/ logWithLevel$1("Fatal");
/**
* Logs one or more messages at the WARNING level.
*
* **Example** (Logging warnings)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logWarning("API rate limit approaching")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* Effect.runSync(Effect.provide(program, Logger.layer([logger])))
* output // => ["Warn: API rate limit approaching"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logWarning = /*#__PURE__*/ logWithLevel$1("Warn");
/**
* Logs one or more messages at the ERROR level.
*
* **Example** (Logging errors)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logError("Database connection failed")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* Effect.runSync(Effect.provide(program, Logger.layer([logger])))
* output // => ["Error: Database connection failed"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logError = /*#__PURE__*/ logWithLevel$1("Error");
/**
* Logs one or more messages at the INFO level.
*
* **Example** (Logging information)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logInfo("Application starting up")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* Effect.runSync(Effect.provide(program, Logger.layer([logger])))
* output // => ["Info: Application starting up"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logInfo = /*#__PURE__*/ logWithLevel$1("Info");
/**
* Logs one or more messages at the DEBUG level.
*
* **Example** (Logging debug messages)
*
* ```ts import.meta.vitest
* import { Effect, Logger, References } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logDebug("Debug mode enabled")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* const runnable = program.pipe(
*   Effect.provideService(References.MinimumLogLevel, "Debug"),
*   Effect.provide(Logger.layer([logger]))
* )
* Effect.runSync(runnable)
* output // => ["Debug: Debug mode enabled"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logDebug = /*#__PURE__*/ logWithLevel$1("Debug");
/**
* Logs one or more messages at the TRACE level.
*
* **Example** (Logging trace messages)
*
* ```ts import.meta.vitest
* import { Effect, Logger, References } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.logTrace("Entering function processData")
* })
*
* const logger = Logger.make<unknown, void>(({ logLevel, message }) => {
*   void output.push(`${logLevel}: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* })
* const runnable = program.pipe(
*   Effect.provideService(References.MinimumLogLevel, "Trace"),
*   Effect.provide(Logger.layer([logger]))
* )
* Effect.runSync(runnable)
* output // => ["Trace: Entering function processData"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const logTrace = /*#__PURE__*/ logWithLevel$1("Trace");
/**
* Adds a logger to the set of loggers which will output logs for this effect.
*
* **Example** (Adding a logger to an effect)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* // Create a custom logger that logs to the console
* const customLogger = Logger.make<unknown, void>(({ message }) =>
*   void output.push(`[CUSTOM]: ${Array.isArray(message) ? message.map(String).join(" ") : String(message)}`)
* )
*
* const program = Effect.gen(function*() {
*   yield* Effect.log("This will go to both default and custom logger")
*   return "completed"
* })
*
* // Add the custom logger to the effect
* const programWithLogger = Effect.withLogger(program, customLogger)
*
* Effect.runSync(Effect.provide(programWithLogger, Logger.layer([])))
* output // => ["[CUSTOM]: This will go to both default and custom logger"]
* ```
*
* @stability stable
* @category logging
* @since 4.0.0
*/
const withLogger = /*#__PURE__*/ dual(2, (effect, logger) => updateService$1(effect, CurrentLoggers, (loggers) => /* @__PURE__ */ new Set([...loggers, logger])));
/**
* Runs an effect in a new child fiber whose context adds `supervisor` to the
* Supervisor in place, and joins it.
*
* **Details**
*
* It forks so that the region's own fiber is observed, as well as everything
* it forks: inside, `Fiber.getCurrent()` is the child, and a Supervisor
* already in place sees the caller block on that child.
*
* @stability experimental
* @category forking
* @since 4.1.2
*/
const withSupervisor = /*#__PURE__*/ dual(2, (self, supervisor) => withFiber$1((fiber) => {
	const current = fiber.getRef(Supervisor);
	return flatMap$2(provideService$1(forkChild$1(self, {
		startImmediately: true,
		uninterruptible: "inherit"
	}), Supervisor, current === void 0 ? supervisor : combine(current, supervisor)), (child) => onInterrupt$1(fiberJoin(child), () => fiberInterrupt(child)));
}));
/**
* Adds an annotation to each log line in this effect.
*
* **Example** (Adding log annotations)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   yield* Effect.log("Starting operation")
* })
*
* // Add annotations to all log messages
* const annotatedProgram = Effect.annotateLogs(program, {
*   userId: "user123",
*   operation: "data-processing"
* })
*
* // Also supports single key-value annotations
* const singleAnnotated = Effect.annotateLogs(program, "requestId", "req-456")
*
* const logger = Logger.make<unknown, void>(({ message }) =>
*   void output.push(Array.isArray(message) ? message.join(" ") : String(message))
* )
* const run = (effect: Effect.Effect<void>) =>
*   Effect.runSync(Effect.provide(effect, Logger.layer([logger])))
* run(annotatedProgram)
* run(singleAnnotated)
* output // => ["Starting operation", "Starting operation"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const annotateLogs = /*#__PURE__*/ dual((args) => isEffect(args[0]), (effect, ...args) => updateService$1(effect, CurrentLogAnnotations, (annotations) => {
	const newAnnotations = args.length === 1 ? {
		...annotations,
		...args[0]
	} : { ...annotations };
	if (args.length === 1) return newAnnotations;
	else assignProperty(newAnnotations, args[0], args[1]);
	return newAnnotations;
}));
/**
* Adds log annotations to the current scope.
*
* **When to use**
*
* Use to attach log annotations that last until the current scope closes.
*
* **Details**
*
* This differs from `annotateLogs`, which only annotates a specific effect.
* `annotateLogsScoped` updates annotations for the entire current `Scope` and
* restores the previous annotations when the scope closes.
*
* **Example** (Adding scoped log annotations)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     yield* Effect.log("before")
*     yield* Effect.annotateLogsScoped({ requestId: "req-123" })
*     yield* Effect.log("inside scope")
*   })
* )
*
* const logger = Logger.make<unknown, void>(({ message }) =>
*   void output.push(Array.isArray(message) ? message.join(" ") : String(message))
* )
* Effect.runSync(Effect.provide(program, Logger.layer([logger])))
* output // => ["before", "inside scope"]
* ```
*
* @see {@link annotateLogs} for annotating one effect
*
* @stability stable
* @category logging
* @since 3.1.0
*/
const annotateLogsScoped = annotateLogsScoped$1;
/**
* Adds a span to each log line in this effect.
*
* **Example** (Adding a log span)
*
* ```ts import.meta.vitest
* import { Effect, Logger } from "effect"
* const output: Array<unknown> = []
*
* const databaseOperation = Effect.gen(function*() {
*   yield* Effect.log("Connecting to database")
*   yield* Effect.log("Executing query")
*   yield* Effect.log("Processing results")
*   return "data"
* })
*
* const httpRequest = Effect.gen(function*() {
*   yield* Effect.log("Making HTTP request")
*   const data = yield* Effect.withLogSpan(databaseOperation, "db-operation")
*   yield* Effect.log("Sending response")
*   return data
* })
*
* const program = Effect.withLogSpan(httpRequest, "http-handler")
*
* const logger = Logger.make<unknown, void>(({ message }) =>
*   void output.push(Array.isArray(message) ? message.join(" ") : String(message))
* )
* void output.push(Effect.runSync(Effect.provide(program, Logger.layer([logger]))))
* output // => ["Making HTTP request", "Connecting to database", "Executing query", "Processing results", "Sending response", "data"]
* ```
*
* @stability stable
* @category logging
* @since 2.0.0
*/
const withLogSpan = /*#__PURE__*/ dual(2, (effect, label) => flatMap$2(currentTimeMillis, (now) => updateService$1(effect, CurrentLogSpans, (spans) => {
	return [[label, now], ...spans];
})));
/**
* Updates a metric after each effect execution, optionally mapping its `Exit` to
* the metric's input.
*
* **Example** (Counting executions)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const counter = Metric.counter("effect_executions", {
*   description: "Counts effect executions"
* }).pipe(Metric.withConstantInput(1))
*
* const program = Effect.succeed("Hello").pipe(
*   Effect.track(counter)
* )
*
* Effect.runSync(program)
* Effect.runSync(Metric.value(counter)).count // => 1
* ```
*
* **Example** (Mapping exits)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Metric } from "effect"
*
* const exitTracker = Metric.frequency("exit_types", {
*   description: "Tracks success/failure/defect counts"
* })
*
* const mapExitToString = (exit: Exit.Exit<string, Error>) => {
*   if (Exit.isSuccess(exit)) return "success"
*   if (Exit.isFailure(exit)) return "failure"
*   return "defect"
* }
*
* const effect = Effect.succeed("result").pipe(
*   Effect.track(exitTracker, mapExitToString)
* )
* Effect.runSync(effect)
* Effect.runSync(Metric.value(exitTracker)).occurrences.get("success") // => 1
* ```
*
* @stability stable
* @category metrics
* @since 4.0.0
*/
const track = /*#__PURE__*/ dual((args) => isEffect(args[0]), (self, metric, f) => onExit(self, (exit) => {
	const input = f === void 0 ? exit : f(exit);
	return update(metric, input);
}));
/**
* Updates the provided `Metric` every time the wrapped `Effect` succeeds with
* a value.
*
* **Details**
*
* Also accepts an optional function which can be used to map the success value
* of the `Effect` into a valid `Input` for the `Metric`.
*
* **Example** (Counting successful results)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const successCounter = Metric.counter("successes").pipe(
*   Metric.withConstantInput(1)
* )
*
* const program = Effect.succeed(42).pipe(
*   Effect.trackSuccesses(successCounter)
* )
*
* Effect.runSync(program)
* Effect.runSync(Metric.value(successCounter)).count // => 1
* ```
*
* **Example** (Mapping successes before tracking)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* // Track successful request sizes
* const requestSizeGauge = Metric.gauge("request_size_bytes")
*
* const program = Effect.succeed("Hello World!").pipe(
*   Effect.trackSuccesses(requestSizeGauge, (value: string) => value.length)
* )
*
* Effect.runSync(program)
* Effect.runSync(Metric.value(requestSizeGauge)).value // => 12
* ```
*
* @stability stable
* @category metrics
* @since 4.0.0
*/
const trackSuccesses = /*#__PURE__*/ dual((args) => isEffect(args[0]), (self, metric, f) => tap(self, (value) => {
	const input = f === void 0 ? value : f(value);
	return update(metric, input);
}));
/**
* Updates the provided `Metric` every time the wrapped `Effect` fails with an
* **expected** error.
*
* **Details**
*
* Also accepts an optional function which can be used to map the error value
* of the `Effect` into a valid `Input` for the `Metric`.
*
* **Example** (Counting expected failures)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const errorCounter = Metric.counter("errors").pipe(
*   Metric.withConstantInput(1)
* )
*
* const program = Effect.fail("Network timeout").pipe(
*   Effect.trackErrors(errorCounter)
* )
*
* Effect.runSyncExit(program)
* Effect.runSync(Metric.value(errorCounter)).count // => 1
* ```
*
* **Example** (Mapping errors before tracking)
*
* ```ts import.meta.vitest
* import { Data, Effect, Metric } from "effect"
*
* class ConnectionFailedError extends Data.TaggedError("ConnectionFailedError")<{}> {}
*
* // Track error types using frequency metric
* const errorTypeFrequency = Metric.frequency("error_types")
*
* const program = Effect.fail(new ConnectionFailedError()).pipe(
*   Effect.trackErrors(errorTypeFrequency, (error: ConnectionFailedError) => error._tag)
* )
*
* Effect.runSyncExit(program)
* Effect.runSync(Metric.value(errorTypeFrequency)).occurrences.get("ConnectionFailedError") // => 1
* ```
*
* @stability stable
* @category metrics
* @since 4.0.0
*/
const trackErrors = /*#__PURE__*/ dual((args) => isEffect(args[0]), (self, metric, f) => tapError(self, (error) => {
	const input = f === void 0 ? error : f(error);
	return update(metric, input);
}));
/**
* Updates the provided `Metric` every time the wrapped `Effect` fails with an
* **unexpected** error (i.e. a defect).
*
* **Details**
*
* Also accepts an optional function which can be used to map the defect value
* of the `Effect` into a valid `Input` for the `Metric`.
*
* **Example** (Counting defects)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const defectCounter = Metric.counter("defects").pipe(
*   Metric.withConstantInput(1)
* )
*
* const program = Effect.die("Critical system failure").pipe(
*   Effect.trackDefects(defectCounter)
* )
*
* Effect.runSyncExit(program)
* Effect.runSync(Metric.value(defectCounter)).count // => 1
* ```
*
* **Example** (Mapping defects before tracking)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* // Track defect types using frequency metric
* const defectTypeFrequency = Metric.frequency("defect_types")
*
* const program = Effect.die(new Error("Null pointer exception")).pipe(
*   Effect.trackDefects(defectTypeFrequency, (defect: unknown) => {
*     if (defect instanceof Error) return defect.constructor.name
*     return typeof defect
*   })
* )
*
* Effect.runSyncExit(program)
* Effect.runSync(Metric.value(defectTypeFrequency)).occurrences.get("Error") // => 1
* ```
*
* @stability stable
* @category metrics
* @since 4.0.0
*/
const trackDefects = /*#__PURE__*/ dual((args) => isEffect(args[0]), (self, metric, f) => tapDefect(self, (defect) => {
	const input = f === void 0 ? defect : f(defect);
	return update(metric, input);
}));
/**
* Updates the provided `Metric` with the `Duration` of time (in nanoseconds)
* that the wrapped `Effect` took to complete.
*
* **Details**
*
* Also accepts an optional function which can be used to map the `Duration`
* that the wrapped `Effect` took to complete into a valid `Input` for the
* `Metric`.
*
* **Example** (Recording execution duration)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* const executionTimer = Metric.timer("execution_time")
*
* const program = Effect.succeed("done").pipe(
*   Effect.trackDuration(executionTimer)
* )
*
* Effect.runSync(program)
* Effect.runSync(Metric.value(executionTimer)).count // => 1
* ```
*
* **Example** (Mapping duration before tracking)
*
* ```ts import.meta.vitest
* import { Effect, Metric } from "effect"
*
* // Track execution time in milliseconds using custom mapping
* const durationGauge = Metric.gauge("execution_millis")
*
* const program = Effect.succeed("done").pipe(
*   Effect.trackDuration(durationGauge, () => 1)
* )
*
* Effect.runSync(program)
* Effect.runSync(Metric.value(durationGauge)).value // => 1
* ```
*
* @stability stable
* @category metrics
* @since 4.0.0
*/
const trackDuration = /*#__PURE__*/ dual((args) => isEffect(args[0]), (self, metric, f) => clockWith((clock) => {
	const startTime = clock.monotonicTimeNanosUnsafe();
	return onExit(self, () => {
		const endTime = clock.monotonicTimeNanosUnsafe();
		const duration = subtract(fromInputUnsafe(endTime), fromInputUnsafe(startTime));
		const input = f === void 0 ? duration : f(duration);
		return update(metric, input);
	});
}));
/**
* Service that holds the current transaction state.
*
* **Details**
*
* Nested {@link tx} calls reuse this same service instance. Yield it inside a
* transaction body to read {@link TransactionMeta} fields such as `attempt`
* and `retryReason`.
*
* **Example** (Reading transaction metadata)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const program = Effect.tx(Effect.gen(function*() {
*   const tx = yield* Effect.Transaction
*   return [tx.attempt, tx.retryReason, tx.elapsed, tx.elapsedSincePrevious]
* }))
*
* Effect.runSync(program) // => [1, undefined, 0, 0]
* ```
*
* @see {@link tx} for the outermost transaction boundary that creates this service
* @see {@link TransactionMeta} for the journal and attempt metadata
*
* @stability stable
* @category transactions
* @since 4.0.0
*/
var Transaction = class extends (/*#__PURE__*/ Service()("effect/Effect/Transaction")) {};
/**
* Defines a transaction boundary. Transactions are "all or nothing" with respect to changes
* made to transactional values (i.e. TxRef) that occur within the transaction body.
*
* **Details**
*
* If called inside an active transaction, `tx` composes with the current transaction and reuses
* its journal and retry state instead of creating a nested boundary.
*
* Effect transactions are optimistic with retry. A transaction is retried when
* its body explicitly calls `Effect.txRetry` and any accessed transactional
* value changes, or when any accessed transactional value changes because a
* different transaction commits before the current one.
*
* The outermost `tx` call creates the transaction boundary and commits or rolls back the full
* composed transaction.
*
* **Example** (Running a transaction)
*
* ```ts import.meta.vitest
* import { Effect, TxRef } from "effect"
* const output: Array<unknown> = []
*
* const program = Effect.gen(function*() {
*   const ref1 = yield* TxRef.make(0)
*   const ref2 = yield* TxRef.make(0)
*
*   // Nested tx calls compose into the same transaction
*   yield* Effect.tx(Effect.gen(function*() {
*     yield* TxRef.set(ref1, 10)
*     yield* Effect.tx(TxRef.set(ref2, 20))
*     const sum = (yield* TxRef.get(ref1)) + (yield* TxRef.get(ref2))
*     void output.push(`Transaction sum: ${sum}`)
*   }))
*
*   void output.push(`Final ref1: ${yield* TxRef.get(ref1)}`)
*   void output.push(`Final ref2: ${yield* TxRef.get(ref2)}`)
* })
*
* Effect.runSync(program)
* output // => ["Transaction sum: 30", "Final ref1: 10", "Final ref2: 20"]
* ```
*
* @stability stable
* @category transactions
* @since 4.0.0
*/
const tx = (effect) => withFiber((fiber) => {
	const state = getOrUndefined$1(fiber.context, Transaction);
	if (state && !completedTransactions.has(state)) return effect;
	const clock = fiber.getRef(ClockRef);
	const now = clock.currentTimeMillisUnsafe();
	const mutable = {
		journal: /* @__PURE__ */ new Map(),
		retry: false,
		attempt: 1,
		retryReason: void 0,
		start: now,
		now,
		elapsed: 0,
		elapsedSincePrevious: 0
	};
	let result;
	return uninterruptibleMask((restore) => {
		const run = restore(effect).pipe(provideService(Transaction, mutable), tapCause((cause) => {
			if (!mutable.retry) return void_;
			if (!hasInterruptsOnly$1(cause)) return sync(() => clearTransaction(mutable));
			return restore(awaitPendingTransaction(mutable));
		}), tap(() => mutable.retry ? restore(awaitPendingTransaction(mutable)) : void_), exit);
		return flatMap(whileLoop({
			while: () => !result,
			body: () => {
				if (mutable.attempt > 1) stampTransaction(mutable, clock.currentTimeMillisUnsafe());
				return run;
			},
			step(exit) {
				if (mutable.retry || !isTransactionConsistent(mutable)) {
					mutable.attempt++;
					mutable.retryReason = mutable.retry ? "retry" : "conflict";
					return clearTransaction(mutable);
				}
				if (isSuccess$1(exit)) commitTransaction(fiber, mutable);
				clearTransaction(mutable);
				completedTransactions.add(mutable);
				result = exit;
			}
		}), () => result);
	});
});
const completedTransactions = /*#__PURE__*/ new WeakSet();
const stampTransaction = (state, now) => {
	state.elapsedSincePrevious = now - state.now;
	state.now = now;
	state.elapsed = now - state.start;
};
const isTransactionConsistent = (state) => {
	for (const [ref, { version }] of state.journal) if (ref.version !== version) return false;
	return true;
};
const awaitPendingTransaction = (state) => {
	const refs = Array.from(state.journal.keys());
	return callbackNoSignal((resume) => {
		if (!isTransactionConsistent(state)) return resume(void_);
		const key = {};
		const clearPending = () => {
			for (const clear of refs) clear.pending.delete(key);
		};
		const onCall = () => {
			clearPending();
			resume(void_);
		};
		for (const ref of refs) ref.pending.set(key, onCall);
		return sync(clearPending);
	}, refs);
};
function commitTransaction(fiber, state) {
	for (const [ref, { value, written }] of state.journal) {
		if (!written) continue;
		if (!Object.is(value, ref.value)) {
			ref.version = ref.version + 1;
			ref.value = value;
		}
		for (const pending of ref.pending.values()) fiber.currentDispatcher.scheduleTask(pending, 0);
		ref.pending.clear();
	}
}
function clearTransaction(state) {
	state.retry = false;
	state.journal.clear();
}
/**
* Retries the current transaction by signaling that it must be retried.
*
* **Details**
*
* NOTE: the transaction retries on any change to transactional values (i.e. TxRef) accessed in its body.
*
* **Example** (Retrying transactions)
*
* ```ts import.meta.vitest
* import { Deferred, Effect, TxRef } from "effect"
*
* const program = Effect.gen(function*() {
*   const ref = yield* TxRef.make(0)
*   const update = yield* Deferred.make<void>()
*
*   yield* Effect.forkChild(
*     Deferred.await(update).pipe(Effect.andThen(Effect.tx(TxRef.set(ref, 1))))
*   )
*
*   return yield* Effect.tx(Effect.gen(function*() {
*     const value = yield* TxRef.get(ref)
*     if (value === 0) {
*       yield* Deferred.succeed(update, undefined)
*       return yield* Effect.txRetry
*     }
*     return value
*   }))
* })
*
* await Effect.runPromise(program) // => 1
* ```
*
* @stability stable
* @category transactions
* @since 4.0.0
*/
const txRetry = /*#__PURE__*/ flatMap(Transaction, (state) => {
	const mutable = state;
	mutable.retry = true;
	return interrupt;
});
/**
* Converts an error-first callback API into a function that returns an
* `Effect`.
*
* **Details**
*
* The original function is called with the supplied arguments plus a final
* callback. A truthy callback error fails the returned effect, while a
* successful callback value becomes the effect success. Use `onError` to map
* callback errors and `onSyncError` to turn synchronous throws into typed
* failures; otherwise synchronous throws become defects.
*
* **Example** (Converting callbacks to effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const uppercase = (
*   input: string,
*   callback: (error: Error | null, value?: string) => void
* ) => queueMicrotask(() => callback(null, input.toUpperCase()))
*
* const effectfulUppercase = Effect.effectify(uppercase)
* const program = effectfulUppercase("hello")
*
* await Effect.runPromise(program) // => "HELLO"
* ```
*
* **Example** (Mapping callback errors to typed failures)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const fail = (
*   input: string,
*   callback: (error: Error | null, value?: string) => void
* ) => queueMicrotask(() => callback(new Error("unavailable")))
*
* const effectfulFail = Effect.effectify(
*   fail,
*   (error, args) => new Error(`Failed to process ${args[0]}: ${error.message}`)
* )
*
* const program = Effect.flip(effectfulFail("hello"))
*
* const error = await Effect.runPromise(program)
* error.message // => "Failed to process hello: unavailable"
* ```
*
* @stability stable
* @category converting
* @since 4.0.0
*/
const effectify = (fn, onError, onSyncError) => (...args) => callback((resume) => {
	let synchronous = true;
	let pending;
	try {
		fn(...args, (err, result) => {
			const effect = err ? onError ? suspend(() => fail(onError(err, args))) : fail(err) : succeed(result);
			if (synchronous) pending ??= effect;
			else resume(effect);
		});
	} catch (err) {
		pending = onSyncError ? fail(onSyncError(err, args)) : die(err);
	}
	synchronous = false;
	if (pending) resume(pending);
});
/**
* Ensures that an effect's success type extends a given type `A`.
*
* **Details**
*
* This helper is checked at compile time and does not change the effect's
* runtime behavior.
*
* **Example** (Constraining the success type)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // Define a constraint that the success type must be a number
* const satisfiesNumber = Effect.satisfiesSuccessType<number>()
*
* // This works - Effect<42, never, never> extends Effect<number, never, never>
* const validEffect = satisfiesNumber(Effect.succeed(42))
* Effect.runSync(validEffect) // => 42
*
* // This would cause a TypeScript compilation error:
* // const invalidEffect = satisfiesNumber(Effect.succeed("string"))
* //                                      ^^^^^^^^^^^^^^^^^^^^^^
* // Type 'string' is not assignable to type 'number'
* ```
*
* @stability stable
* @category utility types
* @since 4.0.0
*/
const satisfiesSuccessType = () => (effect) => effect;
/**
* Ensures that an effect's error type extends a given type `E`.
*
* **Details**
*
* This helper is checked at compile time and does not change the effect's
* runtime behavior.
*
* **Example** (Constraining the error type)
*
* ```ts import.meta.vitest
* import { Data, Effect } from "effect"
*
* class ValidationError extends Data.TaggedError("ValidationError")<{}> {}
*
* // Define a constraint that the error type must be a ValidationError
* const satisfiesError = Effect.satisfiesErrorType<ValidationError>()
*
* // This works - Effect<number, ValidationError, never> extends the constrained type
* const validEffect = satisfiesError(Effect.fail(new ValidationError()))
* Effect.runSync(Effect.flip(validEffect))._tag // => "ValidationError"
*
* // This would cause a TypeScript compilation error:
* // const invalidEffect = satisfiesError(Effect.fail("string error"))
* //                                     ^^^^^^^^^^^^^^^^^^^^^^^^^^^
* // Type 'string' is not assignable to type 'ValidationError'
* ```
*
* @stability stable
* @category utility types
* @since 4.0.0
*/
const satisfiesErrorType = () => (effect) => effect;
/**
* Ensures that an effect's requirements type extends a given type `R`.
*
* **Details**
*
* This helper is checked at compile time and does not change the effect's
* runtime behavior.
*
* **Example** (Constraining the services type)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // Define a constraint that requires a string as the requirements type
* const satisfiesStringServices = Effect.satisfiesServicesType<string>()
*
* // This works - effect requires string
* const validEffect: Effect.Effect<number, never, "config"> = Effect.succeed(42)
* const constrainedEffect = satisfiesStringServices(validEffect)
*
* // This would cause a TypeScript compilation error if uncommented:
* // const invalidEffect: Effect.Effect<number, never, number> = Effect.succeed(42)
* // const constrainedInvalid = satisfiesStringServices(invalidEffect)
* ```
*
* @stability stable
* @category utility types
* @since 4.0.0
*/
const satisfiesServicesType = () => (effect) => effect;
/**
* Applies `map` eagerly when an effect is already resolved.
*
* **When to use**
*
* Use when an already-resolved effect should apply a success transformation
* immediately while pending effects still use regular mapping.
*
* **Details**
*
* Success effects apply the mapping function immediately. Failure effects pass
* through unchanged, and pending effects fall back to regular `map` behavior.
*
* **Example** (Mapping already completed effects)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // For resolved effects, the mapping is applied immediately
* const resolved = Effect.succeed(5)
* const mapped = Effect.mapEager(resolved, (n) => n * 2) // Applied eagerly
*
* // For pending effects, behaves like regular map
* const pending = Effect.delay(Effect.succeed(5), 0)
* const mappedPending = Effect.mapEager(pending, (n) => n * 2) // Uses regular map
*
* await Effect.runPromise(Effect.all([mapped, mappedPending])) // => [10, 10]
* ```
*
* @stability stable
* @category mapping
* @since 4.0.0
*/
const mapEager = mapEager$1;
/**
* Applies `mapError` eagerly when an effect is already resolved.
*
* **When to use**
*
* Use when an already-resolved failed effect should apply an error
* transformation immediately while pending effects still use regular error
* mapping.
*
* **Details**
*
* Success effects pass through unchanged because there is no error to
* transform. Failure effects apply the mapping function immediately, and
* pending effects fall back to regular `mapError` behavior.
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* **Example** (Mapping errors eagerly when possible)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // For resolved failure effects, the error mapping is applied immediately
* const failed = Effect.fail("original error")
* const mapped = Effect.mapErrorEager(failed, (err: string) => `mapped: ${err}`) // Applied eagerly
*
* // For pending effects, behaves like regular mapError
* const pending = Effect.delay(Effect.fail("error"), 0)
* const mappedPending = Effect.mapErrorEager(
*   pending,
*   (err: string) => `mapped: ${err}`
* ) // Uses regular mapError
*
* void output.push(await Effect.runPromise(Effect.all([
*   Effect.flip(mapped),
*   Effect.flip(mappedPending)
* ])))
* output // => [['mapped: original error', 'mapped: error']]
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const mapErrorEager = mapErrorEager$1;
/**
* Applies `mapBoth` eagerly when an effect is already resolved.
*
* **When to use**
*
* Use when an already-resolved effect should transform either success or
* failure immediately while pending effects still use regular channel mapping.
*
* **Details**
*
* Success effects apply `onSuccess` immediately, and failure effects apply
* `onFailure` immediately. Pending effects fall back to regular `mapBoth`
* behavior.
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* **Example** (Mapping both channels eagerly when possible)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // For resolved effects, the appropriate mapping is applied immediately
* const success = Effect.succeed(5)
* const mapped = Effect.mapBothEager(success, {
*   onFailure: (err: string) => `Failed: ${err}`,
*   onSuccess: (n: number) => n * 2
* }) // onSuccess applied eagerly
*
* const failure = Effect.fail("error")
* const mappedError = Effect.mapBothEager(failure, {
*   onFailure: (err: string) => `Failed: ${err}`,
*   onSuccess: (n: number) => n * 2
* }) // onFailure applied eagerly
*
* void output.push(Effect.runSync(mapped))
* void output.push(Effect.runSync(Effect.flip(mappedError)))
* output // => [10, "Failed: error"]
* ```
*
* @stability stable
* @category mapping
* @since 4.0.0
*/
const mapBothEager = mapBothEager$1;
/**
* Applies `flatMap` eagerly when an effect is already resolved.
*
* **When to use**
*
* Use when an already-resolved successful effect should bind immediately to the
* next effect while pending effects still use regular flat mapping.
*
* **Details**
*
* Success effects apply the flatMap function immediately. Failure effects pass
* through unchanged, and pending effects fall back to regular `flatMap`
* behavior.
*
* **Example** (Flat mapping eagerly when possible)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* // For resolved effects, the flatMap is applied immediately
* const resolved = Effect.succeed(5)
* const flatMapped = Effect.flatMapEager(resolved, (n) => Effect.succeed(n * 2)) // Applied eagerly
*
* // For pending effects, behaves like regular flatMap
* const pending = Effect.delay(Effect.succeed(5), 0)
* const flatMappedPending = Effect.flatMapEager(
*   pending,
*   (n) => Effect.succeed(n * 2)
* ) // Uses regular flatMap
*
* await Effect.runPromise(Effect.all([flatMapped, flatMappedPending])) // => [10, 10]
* ```
*
* @stability stable
* @category sequencing
* @since 4.0.0
*/
const flatMapEager = flatMapEager$1;
/**
* Applies `catch` eagerly when an effect is already resolved.
*
* **When to use**
*
* Use when an already-resolved failed effect should recover immediately while
* pending effects still use regular error recovery.
*
* **Details**
*
* Success effects pass through unchanged because there is no error to catch.
* Failure effects apply the catch function immediately, and pending effects
* fall back to regular `catch` behavior.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Catching failures eagerly when possible)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
* const output: Array<unknown> = []
*
* // For resolved failure effects, the catch function is applied immediately
* const failed = Effect.fail("original error")
* const recovered = Effect.catchEager(
*   failed,
*   (err: string) => Effect.succeed(`recovered from: ${err}`)
* ) // Applied eagerly
*
* // For success effects, returns success as-is
* const success = Effect.succeed(42)
* const unchanged = Effect.catchEager(
*   success,
*   (err: string) => Effect.succeed(`recovered from: ${err}`)
* ) // Returns success as-is
*
* // For pending effects, behaves like regular catch
* const pending = Effect.delay(Effect.fail("error"), 0)
* const recoveredPending = Effect.catchEager(
*   pending,
*   (err: string) => Effect.succeed(`recovered from: ${err}`)
* ) // Uses regular catch
*
* void output.push(await Effect.runPromise(Effect.all([
*   recovered,
*   unchanged,
*   recoveredPending
* ])))
* output // => [['recovered from: original error', 42, 'recovered from: error']]
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchEager = catchEager$1;
/**
* Creates untraced function effects with eager evaluation optimization.
*
* **Details**
*
* Executes generator functions eagerly when all yielded effects are synchronous,
* stopping at the first async effect and deferring to normal execution.
* Additional arguments after the generator body act like `pipe` transforms, and
* `{ self }` before the body binds `this`, as with {@link fnUntraced}.
*
* **Example** (Defining eager untraced effect functions)
*
* ```ts import.meta.vitest
* import { Effect } from "effect"
*
* const computation = Effect.fnUntracedEager(function*() {
*   yield* Effect.succeed(1)
*   yield* Effect.succeed(2)
*   return "computed eagerly"
* })
*
* const effect = computation() // Executed immediately if all effects are sync
* Effect.runSync(effect) // => "computed eagerly"
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fnUntracedEager = fnUntracedEager$1;

export { Array_, BaseProto, BigInt$1 as BigInt, Class, Class$1, Class$2, ClockRef, ConsoleRef, CurrentLogAnnotations, CurrentLogSpans, CurrentLoggers, CurrentStackFrame, DisablePropagation, Done, Done$1, Effect_exports, EncodingError, Error$1 as Error, Error$2 as Error$1, FiberImpl, IllegalArgumentError, LogLevelOrder, LogToStderr, MinimumLogLevel, MinimumTraceLevel, MixedScheduler, NoSuchElementError, NodeInspectSymbol, Number$1 as Number, Option_exports, ParentSpan, PipeInspectableProto, PreventSchedulerYield, Prototype, Prototype$1, Reference, Scheduler, Scope, Service, StackTrace, String$1 as String, TaggedError, Tracer, TracerEnabled, TracerTimingEnabled, TracerTimingEnabled$1, Tuple, UnknownError, _await, acquireRelease, acquireUseRelease, add, addDelay, addFinalizer, addFinalizer$1, addFinalizerExit, all, all$2 as all$1, all$3 as all$2, andThen, andThen$1, annotateCurrentSpan, annotateLogs, appendAll, args, array, as, asEquivalence, asSome, asSome$1, asVoid, asVoidAll, assignProperty, build, buildWithMemoMap, buildWithScope, byReferenceUnsafe, cached, callback, callbackNoSignal, catchCause, catchCause$1, catchDefect, catchDone, catchEager, catchFilter, catchIf, catchReason, catchTag, catchTags, catch_, causeFail, causePretty, close, combine$1 as combine, combine$2 as combine$1, constFalse, constTrue, constVoid, constant, contains, context, contextWith, counter, currentFiberTypeId, currentTimeMillis, currentTimeNanos, days, decode, delay, die, die$1, die$2, divideUnsafe, done, done$1, doneExitFromCause, doneUnsafe, dual, effect, effectContext, effectDiscard, effectIsExit, effectify, empty, empty$1, empty$2, empty$3, encode, endSpanUnsafe, ensure, ensuring, equals$1 as equals, evaluate, exists, exit, exitFail, exitFailCause, exitInterrupt, exitSucceed, exitVoid, exitZipRight, exponential, fail, fail$1, fail$2, fail$3, fail$5 as fail$4, failCause, failCause$1, failCause$2, failCauseSync, failSync, fiberAwait, fiberAwaitAll, fiberInterrupt, fiberInterruptAll, fiberJoin, fiberJoinAll, fiberRunIn, filter, filter$3 as filter$1, filterDisablePropagation, filterDone, filterOrFail, findErrorOption, findFail, findFirst, findFirst$2 as findFirst$1, findFirstIndex, findLast, findRecoverableError, firstSomeOf, flatMap, flatMap$1, flatMap$2, flatMap$3, flatMap$4, flatMapEager, flatMapNullishOr, flatten, flatten$3 as flatten$1, flow, fn, fnUntraced, fnUntraced$1, forEach, forever, forever$1, fork, forkChild, forkDetach, forkIn, forkScoped, forkUnsafe, format, format$1, formatJson, formatPath, formatPropertyKey, fresh, fromInput, fromInputUnsafe, fromIterable, fromNullOr, fromNullishOr$2 as fromNullishOr, fromOption$2 as fromOption, fromReasons, fromResult, fromStep, fromUndefinedOr, gen, get, get$1, getCurrentFiber, getOption, getOrElse, getOrElse$1, getOrNull, getOrThrow, getOrThrow$1, getOrThrowWith, getOrThrowWith$1, getOrUndefined, getOrUndefined$1, getOrUndefined$2, getStackTraceLimit, getUnsafe, has, hasDies, hasFails, hasInterrupts, hasInterrupts$1, hasInterruptsOnly, hasProperty, hash, headUnsafe, histogram, hours, identity, ignore, ignoreCause, infinity, interrupt, interrupt$1, interrupt$2, interruptWith, interruptible, isArray, isArrayNonEmpty, isBigInt, isBoolean, isCanonicalArrayIndex, isCause, isDieReason, isDone, isDone$1, isDoneCause, isDoneUnsafe, isDuration, isEffect, isEffect$1, isError, isExit, isExit$1, isFailReason, isFailure$1 as isFailure, isFailure$3 as isFailure$1, isFinite, isFunction, isGreaterThan, isGreaterThanOrEqualTo, isGreaterThanOrEqualTo$1, isInterruptReason, isLayer, isLessThan, isLessThanOrEqualTo$1 as isLessThanOrEqualTo, isNegative, isNever, isNone, isNotNull, isNotNullish, isNotUndefined, isNull, isNullish, isNumber, isObject, isObjectKeyword, isOption, isPropertyKey, isReadonlyArrayNonEmpty, isSchedule, isSome, isString, isSuccess$1 as isSuccess, isSuccess$3 as isSuccess$1, isTagged, isTimeoutError, isUndefined, isUnknown, iterateConcurrent, iterateEager, lastNonEmpty, liftThrowable, logDebug, logError, logWarning, logWithLevel, loggerMake, make, make$1, make$2, make$4 as make$3, make$5 as make$4, make$6 as make$5, makeDieReason, makeEquivalence, makeEquivalence$1, makeFailReason, makeLatch, makeLatchUnsafe, makeMemoMapUnsafe, makePrimitive, makeSpan, makeSpanUnsafe, makeUnsafe, makeUnsafe$1, map, map$1, map$2, map$3, map$4, map$5, mapBothEager, mapEager, mapError, mapError$1, mapError$3 as mapError$2, mapErrorEager, mapInput, match, match$3 as match$1, match$4 as match$2, match$5 as match$3, matchCauseEffect, matchEffect, matchEffect$1, max, max$1, memoize, memoizeIdempotent, merge, merge$1, merge$2, mergeAll, millis, minutes, modifyDelay, monotonicTimeNanos, nanos, negativeInfinity, never, none, normalize, normalizeNonEmpty, number, of, omit, onError, onExit, onExitPrimitive, onExitPrimitive$1, onExitUnsafe, onInterrupt, optimize, option, or, orDie, orElse, orElseSucceed, ownEnumerableKeys, parts, passthrough, pipe, pipeArguments, pretty, prettyErrors, promise, provide, provide$2 as provide$1, provide$3 as provide$2, provideContext, provideMerge, provideService, provideServiceEffect, race, raceFirst, random, random$1, reasonAnnotations, redact, reduce$2 as reduce, repeat, resolveConcurrency, result, retry, runCallbackWith, runFork, runForkWith, runPromise, runSync, runSyncExit, runSyncExitWith, runSyncWith, scope, scope$1, scopeAddFinalizer, scoped, scopedWith, seconds, service, serviceOption, set, setStackTraceLimit, sleep, snapshotUnsafe, some, sort, spaced, squash, strictEqual, string, structure, structuredMessage, succeed, succeed$1, succeed$2, succeed$3, succeed$4, succeed$5, succeedContext, succeedNone, succeedNone$1, suspend, suspend$1, symbol, symbol$1, symbolRedactable, sync, sync$1, sync$2, taggedEnum, tap, tapCause, tapError, timeout, timeoutOption, timeoutOrElse, toArray, toJson, toMillis, toNanos, toSeconds, toStep, toStringUnknown, tracerLogger, tryPromise, try_, try_$2 as try_$1, uninterruptible, uninterruptibleMask, uninterruptibleMask$1, unwrap, upTo, update, updateContext, updateService, useSpan, void_, void_$1, void_$2, weeks, when, whileLoop, while_, withAttributes, withFiber, withFiber$1, withParentSpan, withSpan, withTracerEnabled, yieldNow, zero, zipWith };