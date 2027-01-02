import { BigInt as BigInt$2, ClockRef, Done as Done$1, Done$1 as Done, PipeInspectableProto, Prototype, Reference, Scope, TracerTimingEnabled$1 as TracerTimingEnabled, addFinalizer$1 as addFinalizer, addFinalizerExit, all as all$1, all$1 as all$2, andThen as andThen$1, andThen$1 as andThen, args, as, asSome$1 as asSome, asVoid, asVoidAll, assignProperty, callbackNoSignal, catchCause as catchCause$1, catchDone, catchEager, catch_ as catch_$1, causeFail, close, constTrue, constVoid, constant, context, contextWith, die as die$3, die$2, done$1 as done, doneExitFromCause, doneUnsafe, dual, effect, empty$2, empty$3, endSpanUnsafe, ensuring as ensuring$2, evaluate, exit, exitFail, exitFailCause, exitInterrupt as exitInterrupt$1, exitSucceed, exitVoid, exitZipRight, fail as fail$2, fail$2 as fail$3, fail$4, failCause as failCause$2, failCause$2 as failCause$3, fiberAwait, fiberAwaitAll, fiberInterrupt, fiberInterruptAll, fiberJoin, fiberJoinAll, fiberRunIn, filterDone, findErrorOption, findRecoverableError, flatMap as flatMap$2, flatMap$2 as flatMap$1, flatMapEager, flatten as flatten$1, fnUntraced, forEach, forever, forkChild, forkIn, forkUnsafe, format$1 as format, fromReasons, fromResult, gen, get$1, getCurrentFiber, hasProperty, headUnsafe, identity, ignoreCause, interrupt as interrupt$1, interrupt$1 as interrupt$2, interruptWith, isArray, isArrayNonEmpty, isCanonicalArrayIndex, isCause, isDieReason, isDone$1 as isDone, isDoneCause, isEffect, isExit$1 as isExit, isFailReason, isFailure as isFailure$1, isFailure$1 as isFailure, isGreaterThan as isGreaterThan$2, isNone, isObject, isReadonlyArrayNonEmpty, isSome, isString, isSuccess$1 as isSuccess, isTagged, makeDieReason, makeFailReason, makePrimitive, makeSpanUnsafe, makeUnsafe as makeUnsafe$1, makeUnsafe$1 as makeUnsafe$2, map as map$3, map$3 as map$4, map$4 as map$5, mapEager, mapError as mapError$2, matchCauseEffect, matchEffect$1 as matchEffect, memoize, never, none, normalize, normalizeNonEmpty, of, onError, onExit as onExit$1, onExitPrimitive as onExitPrimitive$1, onExitPrimitive$1 as onExitPrimitive, onExitUnsafe, onInterrupt, ownEnumerableKeys, pipeArguments, promise, provide$2 as provide, provideContext, raceFirst, reasonAnnotations, runFork, runForkWith, runPromise, scope$1 as scope, scopeAddFinalizer, scopedWith, some, squash, succeed as succeed$2, succeed$1 as succeed$4, succeed$3, succeed$4 as succeed$1, succeed$5, succeedNone$1 as succeedNone, suspend as suspend$3, suspend$1 as suspend$2, sync as sync$1, sync$2 as sync, tap, tapError as tapError$2, toJson, tryPromise, uninterruptible, uninterruptibleMask as uninterruptibleMask$1, uninterruptibleMask$1 as uninterruptibleMask, void_ as void_$1, void_$1 as void_$2, void_$2 as void_, when, whileLoop, withFiber as withFiber$1, withFiber$1 as withFiber, yieldNow } from "./Effect-6ccf44c2.js";
import { ArraySchema, BooleanLiterals, Int as Int$1, Literals as Literals$1, Pointer, Record as Record$1, Redacted as Redacted$1, SchemaError, String as String$2, Transformation, URL as URL$1, Union, applyToSelfOrLastLinkEncoding, compose, decodeTo as decodeTo$1, decodeTo$1 as decodeTo, decodeUnknownEffect$1 as decodeUnknownEffect, getIndexSignatureKeys, make as make$9, passthrough, split, splitKeyValue, toCodecStringTree, toEncoded, transform$1 as transform, transformEffect$1 as transformEffect, unknown } from "./Schema-b8c1f87f.js";
import { make as make$10, makeUnsafe as makeUnsafe$3 } from "./Latch-3700d484.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Fiber.js
const await_ = fiberAwait;
/**
* Waits for all fibers in the provided iterable to complete and returns
* an array of their exit values.
*
* **When to use**
*
* Use when you need every fiber outcome as data, including failures and
* interruptions.
*
* **Details**
*
* Interrupting the waiting fiber only stops the wait; it does not itself
* interrupt the awaited fibers. Existing parent-child lifetime rules still
* apply.
*
* The returned array is ordered like the input iterable.
*
* **Gotchas**
*
* Failures are captured as `Exit.Failure` values. Use {@link joinAll} when you
* want the first failed fiber to fail the returned Effect.
*
* **Example** (Awaiting multiple fiber exits)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Fiber } from "effect"
*
* const program = Effect.gen(function*() {
*   const fiber1 = yield* Effect.forkChild(Effect.succeed(1))
*   const fiber2 = yield* Effect.forkChild(Effect.succeed(2))
*   return yield* Fiber.awaitAll([fiber1, fiber2])
* })
*
* const actual = await Effect.runPromise(program)
* actual // => [Exit.succeed(1), Exit.succeed(2)]
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const awaitAll = fiberAwaitAll;
/**
* Joins a fiber, blocking until it completes. If the fiber succeeds,
* returns its value. If it fails, the error is propagated.
*
* **When to use**
*
* Use when you need a forked fiber's failure to fail the current Effect because
* that fiber is part of the current workflow.
*
* **Details**
*
* Interrupting the waiting fiber only stops the wait; it does not itself
* interrupt the awaited fiber. Existing parent-child lifetime rules still
* apply.
*
* **Gotchas**
*
* Joining a failed fiber propagates the fiber's Cause. Use {@link await_ await} when
* you need to inspect the `Exit` instead of failing.
*
* **Example** (Joining a fiber)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const program = Effect.gen(function*() {
*   const fiber = yield* Effect.forkChild(Effect.succeed(42))
*   return yield* Fiber.join(fiber)
* })
*
* const actual = await Effect.runPromise(program)
* actual // => 42
* ```
*
* @see {@link await_ await} for inspecting the fiber outcome as an Exit
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const join = fiberJoin;
/**
* Waits for all fibers to succeed and returns their values in input order.
*
* **When to use**
*
* Use when you need every fiber to succeed and want the successful values
* rather than the `Exit` values.
*
* **Details**
*
* Interrupting the waiting fiber only stops the wait; it does not itself
* interrupt the awaited fibers. Existing parent-child lifetime rules still
* apply.
*
* If any fiber fails, the returned `Effect` fails with that fiber's cause and
* stops waiting for additional results. This does not interrupt the remaining
* fibers.
*
* **Gotchas**
*
* A failure stops waiting, but it does not interrupt any other fibers. Use
* {@link interruptAll} separately when remaining fibers should be stopped.
*
* @see {@link awaitAll} for collecting every fiber outcome as an Exit
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const joinAll = fiberJoinAll;
/**
* Interrupts a fiber, causing it to stop executing and clean up any
* acquired resources.
*
* **When to use**
*
* Use when you need to cancel a forked fiber and wait for its cleanup to
* complete.
*
* **Details**
*
* The returned Effect completes only after the interrupted fiber has completed.
*
* **Gotchas**
*
* Interruption is cooperative. A fiber can continue running while it is inside
* uninterruptible work or finalizers.
*
* **Example** (Interrupting a fiber)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const program = Effect.gen(function*() {
*   const fiber = yield* Effect.forkChild(
*     Effect.delay("1 second")(Effect.succeed(42))
*   )
*   yield* Fiber.interrupt(fiber)
* })
*
* await Effect.runPromise(program)
* ```
*
* @see {@link interruptAs} for specifying the interrupting fiber ID
* @see {@link await_ await} for observing the interrupted fiber's Exit
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interrupt = fiberInterrupt;
/**
* Interrupts all fibers in the provided iterable, causing them to stop executing
* and clean up any acquired resources.
*
* **When to use**
*
* Use when you need to cancel several forked fibers and wait for their cleanup
* to complete.
*
* **Details**
*
* The current fiber is recorded as the interruptor. The returned Effect
* completes only after all interrupted fibers have completed.
*
* **Gotchas**
*
* Interruption is cooperative for each fiber. The returned Effect can wait for
* uninterruptible work and finalizers in any interrupted fiber.
*
* **Example** (Interrupting multiple fibers)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const program = Effect.gen(function*() {
*   const fiber1 = yield* Effect.forkChild(Effect.never)
*   const fiber2 = yield* Effect.forkChild(Effect.never)
*   const fiber3 = yield* Effect.forkChild(Effect.never)
*   yield* Fiber.interruptAll([fiber1, fiber2, fiber3])
* })
*
* await Effect.runPromise(program)
* ```
*
* @see {@link interruptAllAs} for specifying the interrupting fiber ID
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interruptAll = fiberInterruptAll;
/**
* Returns the current fiber if called from within a fiber context,
* otherwise returns `undefined`.
*
* **When to use**
*
* Use when you need low-level runtime integrations that need access to the currently
* executing fiber.
*
* **Gotchas**
*
* This is a synchronous accessor, not an Effect. It returns `undefined` outside
* an active fiber runtime context.
*
* **Example** (Getting the current fiber)
*
* ```ts import.meta.vitest
* import { Effect, Fiber } from "effect"
*
* const program = Effect.gen(function*() {
*   const current = Fiber.getCurrent()
*   return current !== undefined
* })
*
* const actual = await Effect.runPromise(program)
* actual // => true
* ```
*
* @stability stable
* @category getters
* @since 4.0.0
*/
const getCurrent = getCurrentFiber;
/**
* Adds a fiber to a `Scope` and returns the same fiber.
*
* **When to use**
*
* Use when a manually managed fiber should be interrupted when a Scope closes.
*
* **Details**
*
* When the scope is closed, the fiber is interrupted. If the scope is already
* closed, the fiber is interrupted immediately.
*
* **Gotchas**
*
* This does not wait for the fiber to complete. It only registers the
* interruption finalizer and returns the same fiber.
*
* @see {@link interrupt} for interrupting and waiting for completion
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const runIn = fiberRunIn;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/MutableList.js
/**
* Mutable lists for collecting ordered values and draining them from the front.
* A `MutableList<A>` can append values to the end, prepend values to the
* beginning, take one or more values from the front, inspect its contents as an
* array, filter values, remove values, and clear itself. All operations update
* the same list object in place and keep its `length` field current. Taking
* from an empty list returns the `Empty` symbol.
*
* @stability stable
* @since 4.0.0
*/
/**
* Defines the unique symbol used to represent an empty result when taking elements from a MutableList.
* This symbol is returned by `take` when the list is empty, allowing for safe type checking.
*
* **When to use**
*
* Use to detect that `take` returned no element before handling the result as a
* list item.
*
* **Example** (Checking for empty results)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
*
* MutableList.take(list) === MutableList.Empty // => true
* ```
*
* @stability stable
* @category symbols
* @since 4.0.0
*/
const Empty = /*#__PURE__*/ Symbol.for("effect/MutableList/Empty");
/**
* Creates an empty MutableList.
*
* **Example** (Creating an empty mutable list)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
*
* list.length // => 0
* MutableList.append(list, "first")
* MutableList.take(list) // => "first"
* list.length // => 0
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$8 = () => ({
	head: void 0,
	tail: void 0,
	length: 0
});
const compactHead = (self) => {
	const head = self.head;
	if (head.offset >= 1024 && head === self.tail && head.mutable && (head.array.length - head.offset) * 8 <= head.offset) self.head = self.tail = {
		array: head.array.slice(head.offset),
		mutable: true,
		offset: 0,
		next: void 0
	};
};
const emptyBucket = () => ({
	array: [],
	mutable: true,
	offset: 0,
	next: void 0
});
/**
* Appends an element to the end of the MutableList.
* This operation is optimized for high-frequency usage.
*
* **Example** (Appending elements)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<number>()
* MutableList.append(list, 1)
* MutableList.append(list, 2)
* MutableList.append(list, 3)
*
* MutableList.toArray(list) // => [1, 2, 3]
* list.length // => 3
* ```
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const append = (self, message) => {
	if (!self.tail) self.head = self.tail = emptyBucket();
	else if (!self.tail.mutable) {
		self.tail.next = emptyBucket();
		self.tail = self.tail.next;
	}
	self.tail.array.push(message);
	self.length++;
};
/**
* Prepends an element to the beginning of the MutableList.
* This operation is optimized for high-frequency usage.
*
* **Example** (Prepending elements)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
* MutableList.append(list, "last")
* MutableList.prepend(list, "third")
* MutableList.prepend(list, "second")
* MutableList.prepend(list, "first")
*
* MutableList.toArray(list) // => ["first", "second", "third", "last"]
* ```
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const prepend = (self, message) => {
	self.head = {
		array: [message],
		mutable: true,
		offset: 0,
		next: self.head
	};
	if (!self.tail) self.tail = self.head;
	self.length++;
};
/**
* Removes all elements from the MutableList, resetting it to an empty state.
* This operation is highly optimized and releases all internal memory.
*
* **Example** (Clearing a mutable list)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<number>()
* MutableList.appendAll(list, [1, 2, 3, 4, 5])
*
* MutableList.clear(list)
*
* MutableList.toArray(list) // => []
* list.length // => 0
* MutableList.take(list) === MutableList.Empty // => true
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const clear = (self) => {
	self.head = self.tail = void 0;
	self.length = 0;
};
/**
* Takes up to N elements from the beginning of the MutableList and returns them as an array.
* The taken elements are removed from the list. This operation is optimized for performance
* and includes zero-copy optimizations when possible.
*
* **Details**
*
* Finite fractional values of `n` are rounded down. `NaN` and non-positive
* values leave the list unchanged and return an empty array.
*
* **Example** (Taking batches)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<number>()
* MutableList.appendAll(list, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
*
* MutableList.takeN(list, 3) // => [1, 2, 3]
* MutableList.toArray(list) // => [4, 5, 6, 7, 8, 9, 10]
* list.length // => 7
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const takeN = (self, n) => {
	n = normalize(n);
	if (n <= 0 || !self.head) return [];
	n = Math.min(n, self.length);
	if (n === self.length && self.head?.offset === 0 && !self.head.next) {
		const array = self.head.array;
		clear(self);
		return array;
	}
	const array = new Array(n);
	let index = 0;
	let chunk = self.head;
	while (chunk) {
		while (chunk.offset < chunk.array.length) {
			array[index++] = chunk.array[chunk.offset];
			if (chunk.mutable) chunk.array[chunk.offset] = void 0;
			chunk.offset++;
			if (index === n) {
				self.head = chunk.offset === chunk.array.length && chunk.next ? chunk.next : chunk;
				self.length -= n;
				if (self.length === 0) clear(self);
				else compactHead(self);
				return array;
			}
		}
		chunk = chunk.next;
	}
	clear(self);
	return array;
};
/**
* Removes up to `n` elements from the beginning of the `MutableList` without
* returning them.
*
* **When to use**
*
* Use to discard a bounded number of values from the head of a `MutableList`
* when the removed values are not needed.
*
* **Details**
*
* Finite fractional values of `n` are rounded down. If `n` is `NaN` or
* non-positive, or the list is empty, the list is left unchanged. If the
* normalized count is greater than or equal to the current length, the list is
* cleared.
*
* @see {@link takeN} for removing up to `n` values and returning them as an array
* @see {@link clear} for removing every value from the list
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const takeNVoid = (self, n) => {
	n = normalize(n);
	if (n <= 0 || !self.head) return;
	n = Math.min(n, self.length);
	if (n === self.length && self.head?.offset === 0 && !self.head.next) {
		clear(self);
		return;
	}
	let count = 0;
	let chunk = self.head;
	while (chunk) {
		const size = chunk.array.length - chunk.offset;
		if (count + size > n) {
			chunk.offset += n - count;
			self.head = chunk;
			self.length -= n;
			compactHead(self);
			return;
		}
		count += size;
		chunk = chunk.next;
	}
	clear(self);
};
/**
* Takes all elements from the MutableList and returns them as an array.
* The list becomes empty after this operation. This is equivalent to takeN(list, list.length).
*
* **Example** (Draining all elements)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
* MutableList.appendAll(list, ["apple", "banana", "cherry"])
*
* MutableList.takeAll(list) // => ["apple", "banana", "cherry"]
* list.length // => 0
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const takeAll$2 = (self) => takeN(self, self.length);
/**
* Takes a single element from the beginning of the MutableList.
* Returns the element if available, or the Empty symbol if the list is empty.
* The taken element is removed from the list.
*
* **Example** (Taking one element)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
* MutableList.appendAll(list, ["first", "second", "third"])
*
* MutableList.take(list) // => "first"
* MutableList.toArray(list) // => ["second", "third"]
* list.length // => 2
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const take$1 = (self) => {
	if (!self.head) return Empty;
	const message = self.head.array[self.head.offset];
	if (self.head.mutable) self.head.array[self.head.offset] = void 0;
	self.head.offset++;
	self.length--;
	if (self.head.offset === self.head.array.length) {
		if (self.head.next) self.head = self.head.next;
		else clear(self);
	} else compactHead(self);
	return message;
};
/**
* Filters the MutableList in place, keeping only elements that satisfy the predicate.
* This operation modifies the list and rebuilds its internal structure for efficiency.
* The predicate receives each element's current index.
*
* **Example** (Filtering in place)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<number>()
* MutableList.appendAll(list, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
*
* MutableList.filter(list, (n) => n % 2 === 0)
*
* MutableList.toArray(list) // => [2, 4, 6, 8, 10]
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const filter$1 = (self, f) => {
	const array = [];
	let chunk = self.head;
	let index = 0;
	while (chunk) {
		for (let i = chunk.offset; i < chunk.array.length; i++) if (f(chunk.array[i], index++)) array.push(chunk.array[i]);
		chunk = chunk.next;
	}
	if (array.length === 0) {
		clear(self);
		return;
	}
	self.head = self.tail = {
		array,
		mutable: true,
		offset: 0,
		next: void 0
	};
	self.length = array.length;
};
/**
* Removes all occurrences of a value from the `MutableList` using JavaScript
* strict equality semantics.
*
* **When to use**
*
* Use when in-place removal should use JavaScript identity/strict equality
* rather than Effect structural equality.
*
* **Details**
*
* The list is modified in place.
*
* **Gotchas**
*
* Values are compared with `!==`, so this does not use Effect structural
* equality.
*
* **Example** (Removing matching values)
*
* ```ts import.meta.vitest
* import { MutableList } from "effect"
*
* const list = MutableList.make<string>()
* MutableList.appendAll(list, ["apple", "banana", "apple", "cherry", "apple"])
*
* MutableList.remove(list, "apple")
*
* MutableList.toArray(list) // => ["banana", "cherry"]
* ```
*
* @stability stable
* @category mutations
* @since 4.0.0
*/
const remove = (self, value) => filter$1(self, (v) => v !== value);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Queue.js
const TypeId$7 = "~effect/Queue";
const EnqueueTypeId = "~effect/Queue/Enqueue";
const DequeueTypeId = "~effect/Queue/Dequeue";
const variance = {
	_A: identity,
	_E: identity
};
const QueueProto = {
	[TypeId$7]: variance,
	[EnqueueTypeId]: variance,
	[DequeueTypeId]: variance,
	...PipeInspectableProto,
	toJSON() {
		return {
			_id: "effect/Queue",
			state: this.state._tag,
			size: sizeUnsafe(this)
		};
	}
};
/**
* Creates a `Queue` with optional capacity and overflow strategy.
*
* **Details**
*
* By default the queue is unbounded and uses the `"suspend"` strategy. Provide
* `capacity` for a bounded queue and choose `"suspend"`, `"dropping"`, or
* `"sliding"` to control what happens when the queue is full. The returned
* queue can be offered to, taken from, failed, ended, interrupted, or shut down.
*
* **Example** (Creating queues)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.make<number, string | Cause.Done>()
*
*   // add messages to the queue
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*   yield* Queue.offerAll(queue, [3, 4, 5])
*
*   // take messages from the queue
*   const messages = yield* Queue.takeAll(queue)
*
*   // signal that the queue is done
*   yield* Queue.end(queue)
*   const done = yield* Effect.flip(Queue.take(queue))
*
*   // signal that another queue has failed
*   const failedQueue = yield* Queue.make<number, string>()
*   const failed = yield* Queue.fail(failedQueue, "boom")
*   return { messages, done, failed }
* })
*
* await Effect.runPromise(program) // => { messages: [1, 2, 3, 4, 5], done: Cause.Done(), failed: true }
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const make$7 = (options) => withFiber((fiber) => {
	const self = Object.create(QueueProto);
	self.dispatcher = fiber.currentDispatcher;
	self.capacity = options?.capacity ?? Number.POSITIVE_INFINITY;
	self.strategy = options?.strategy ?? "suspend";
	self.messages = make$8();
	self.scheduleRunning = false;
	self.state = {
		_tag: "Open",
		takers: /* @__PURE__ */ new Set(),
		offers: /* @__PURE__ */ new Set(),
		awaiters: /* @__PURE__ */ new Set()
	};
	return succeed$1(self);
});
/**
* Creates a bounded queue with the specified capacity that uses backpressure strategy.
*
* **Details**
*
* When the queue reaches capacity, producers will be suspended until space becomes available.
* This ensures all messages are processed but may slow down producers.
*
* **Example** (Creating bounded queues)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<string>(5)
*
*   // This will succeed as queue has capacity
*   yield* Queue.offer(queue, "first")
*   yield* Queue.offer(queue, "second")
*
*   const size = yield* Queue.size(queue)
*   return size
* })
*
* await Effect.runPromise(program) // => 2
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const bounded = (capacity) => make$7({ capacity });
/**
* Creates a bounded queue with sliding strategy. When the queue reaches capacity,
* new elements are added and the oldest elements are dropped.
*
* **When to use**
*
* Use when you need producer offers not to block and can accept dropping the
* oldest messages, such as when maintaining a rolling window of recent values.
*
* **Example** (Creating sliding queues)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.sliding<number>(3)
*
*   // Fill the queue to capacity
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*   yield* Queue.offer(queue, 3)
*
*   // This will succeed, dropping the oldest element (1)
*   yield* Queue.offer(queue, 4)
*
*   const all = yield* Queue.takeAll(queue)
*   return all
* })
*
* await Effect.runPromise(program) // => [2, 3, 4]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const sliding = (capacity) => make$7({
	capacity,
	strategy: "sliding"
});
/**
* Creates an unbounded queue that can grow to any size without blocking producers.
*
* **When to use**
*
* Use when you need producers to add messages without backpressure and accept
* unbounded memory growth.
*
* **Example** (Creating unbounded queues)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.unbounded<string>()
*
*   // Producers can always add messages without blocking
*   yield* Queue.offer(queue, "message1")
*   yield* Queue.offer(queue, "message2")
*   yield* Queue.offerAll(queue, ["message3", "message4", "message5"])
*
*   // Check current size
*   const size = yield* Queue.size(queue)
*
*   // Take all messages
*   const messages = yield* Queue.takeAll(queue)
*   return { size, messages }
* })
*
* await Effect.runPromise(program) // => { size: 5, messages: ["message1", "message2", "message3", "message4", "message5"] }
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const unbounded$1 = () => make$7();
/**
* Offers one message to the queue. Returns `false` without waiting if the queue
* is closing or done.
*
* **Details**
*
* On an open queue, the result depends on the strategy:
*
* - A suspending queue waits only if it cannot accept the message immediately.
*   Even a zero-capacity queue can hand a message to a waiting taker.
* - A dropping queue returns `false` if the message does not fit, or `true` if
*   it fits.
* - A sliding queue returns `true` without waiting, discarding messages as
*   needed.
* - An unbounded queue always accepts the message and returns `true` without
*   waiting.
*
* **Example** (Offering a value)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(3)
*
*   // Successfully add messages to queue
*   const success1 = yield* Queue.offer(queue, 1)
*   const success2 = yield* Queue.offer(queue, 2)
*
*   // Queue state
*   const size = yield* Queue.size(queue)
*   return { offered: [success1, success2], size }
* })
*
* await Effect.runPromise(program) // => { offered: [true, true], size: 2 }
* ```
*
* @stability stable
* @category offering
* @since 2.0.0
*/
const offer = /*#__PURE__*/ dual(2, (self, message) => self.strategy === "suspend" ? offerOrWait(self, message) : suspend$2(() => offerUnsafe(self, message) ? exitTrue : exitFalse));
/**
* Adds a message to the queue synchronously. Returns `false` without adding the
* message if the queue is closing or done, or if it is full with a non-sliding
* strategy (`"suspend"` or `"dropping"`). A queue with non-positive capacity can
* still accept a message when a taker is waiting. A sliding queue with
* non-positive capacity discards the message when no taker is waiting.
*
* **When to use**
*
* Use when you are already in synchronous queue internals or a performance
* boundary where wrapping the mutation in `Effect` is intentionally avoided.
*
* **Gotchas**
*
* This is an unsafe operation that directly modifies the queue without Effect wrapping.
* Use this only when you're certain about the synchronous nature of the operation.
*
* **Example** (Offering a value synchronously)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* // Create a queue effect and extract the queue for unsafe operations
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(3)
*
*   // Add messages synchronously using unsafe API
*   const success1 = Queue.offerUnsafe(queue, 1)
*   const success2 = Queue.offerUnsafe(queue, 2)
*
*   // Check current size
*   const size = Queue.sizeUnsafe(queue)
*   return { offered: [success1, success2], size }
* })
*
* await Effect.runPromise(program) // => { offered: [true, true], size: 2 }
* ```
*
* @stability stable
* @category offering
* @since 4.0.0
*/
const offerUnsafe = (self, message) => {
	if (self.state._tag !== "Open") return false;
	else if (self.messages.length >= self.capacity) {
		if (self.capacity <= 0 && self.state.takers.size > (self.strategy === "sliding" ? 0 : self.messages.length)) {
			append(self.messages, message);
			if (self.strategy === "sliding") takeNVoid(self.messages, self.messages.length - self.state.takers.size);
			releaseTakers(self);
			return true;
		} else if (self.strategy === "sliding") {
			if (self.capacity > 0) {
				take$1(self.messages);
				append(self.messages, message);
			}
			return true;
		}
		return false;
	}
	append(self.messages, message);
	scheduleReleaseTaker(self);
	return true;
};
/**
* Fails the queue with a cause. If the queue is already done, `false` is
* returned.
*
* **Example** (Failing queues with a cause)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, string>(10)
*
*   // Create a cause and fail the queue
*   const cause = Cause.fail("Queue processing failed")
*   const failed = yield* Queue.failCause(queue, cause)
*
*   // The queue is now done with the specified failure cause
*   const exit = yield* Effect.exit(Queue.take(queue))
*   return [failed, exit]
* })
*
* await Effect.runPromise(program) // => [true, Exit.failCause(Cause.fail("Queue processing failed"))]
* ```
*
* @stability stable
* @category completion
* @since 4.0.0
*/
const failCause$1 = /*#__PURE__*/ dual(2, (self, cause) => sync(() => failCauseUnsafe(self, cause)));
/**
* Fails the queue with a cause synchronously. If the queue is already done, `false` is
* returned.
*
* **When to use**
*
* Use when queue completion must be driven from synchronous internals while
* preserving the full failure `Cause`.
*
* **Gotchas**
*
* This is an unsafe operation that directly modifies the queue without Effect wrapping.
*
* **Example** (Failing queues with a cause synchronously)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, string>(10)
*
*   // Create a cause and fail the queue synchronously
*   const cause = Cause.fail("Processing error")
*   const failed = Queue.failCauseUnsafe(queue, cause)
*
*   // The queue is now done with the specified failure cause
*   const exit = Queue.takeUnsafe(queue)
*   return [failed, exit]
* })
*
* await Effect.runPromise(program) // => [true, Exit.failCause(Cause.fail("Processing error"))]
* ```
*
* @stability stable
* @category completion
* @since 4.0.0
*/
const failCauseUnsafe = (self, cause) => {
	if (self.state._tag !== "Open") return false;
	const exit = exitFailCause(cause);
	const fail = exitZipRight(exit, exitFailDone);
	if (self.state.offers.size === 0 && self.messages.length === 0) {
		finalize(self, fail);
		return true;
	}
	self.state = {
		...self.state,
		_tag: "Closing",
		exit: fail
	};
	scheduleReleaseTaker(self);
	return true;
};
/**
* Signals queue completion.
*
* **When to use**
*
* Use to stop accepting new offers while allowing already queued messages to be
* consumed.
*
* **Details**
*
* Returns `false` if the queue is already done.
*
* **Example** (Ending queues)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, Cause.Done>(10)
*
*   // Add some messages
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*
*   // Signal completion - no more messages will be accepted
*   const ended = yield* Queue.end(queue)
*
*   // Trying to offer more messages will return false
*   const offerResult = yield* Queue.offer(queue, 3)
*
*   // But we can still take existing messages
*   const message = yield* Queue.take(queue)
*   return [ended, offerResult, message]
* })
*
* await Effect.runPromise(program) // => [true, false, 1]
* ```
*
* @stability stable
* @category completion
* @since 4.0.0
*/
const end = (self) => failCause$1(self, causeFail(Done()));
/**
* Signals queue completion synchronously.
*
* **When to use**
*
* Use when implementing low-level queue integrations that must complete a queue
* without wrapping the operation in `Effect`.
*
* **Details**
*
* Returns `false` if the queue is already done.
*
* **Gotchas**
*
* This is an unsafe operation that directly modifies the queue without Effect wrapping.
*
* **Example** (Ending queues synchronously)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* // Create a queue and use unsafe operations
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, Cause.Done>(10)
*
*   // Add some messages
*   Queue.offerUnsafe(queue, 1)
*   Queue.offerUnsafe(queue, 2)
*
*   // End the queue synchronously
*   const ended = Queue.endUnsafe(queue)
*
*   // Existing messages can still be consumed while the queue is closing
*   const states = [queue.state._tag]
*
*   Queue.takeUnsafe(queue)
*   Queue.takeUnsafe(queue)
*
*   // After buffered messages are consumed, the queue is done
*   states.push(queue.state._tag)
*   return { ended, states }
* })
*
* await Effect.runPromise(program) // => { ended: true, states: ["Closing", "Done"] }
* ```
*
* @stability stable
* @category completion
* @since 4.0.0
*/
const endUnsafe = (self) => failCauseUnsafe(self, causeFail(Done()));
/**
* Shuts down the queue immediately, discarding buffered messages and resuming
* pending operations.
*
* **Details**
*
* Returns `true` when the queue is shut down by this call, or `false` when it
* has already been shut down or completed.
*
* **Example** (Shutting down queues)
*
* ```ts import.meta.vitest
* import { Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(2)
*
*   // Add messages
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*
*   // Shutdown clears buffered messages and prevents further offers
*   const wasShutdown = yield* Queue.shutdown(queue)
*
*   // Queue is now done and cleared
*   const size = yield* Queue.size(queue)
*   return { wasShutdown, size }
* })
*
* await Effect.runPromise(program) // => { wasShutdown: true, size: 0 }
* ```
*
* @see {@link shutdownUnsafe} for synchronous shutdown
* @stability stable
* @category completion
* @since 2.0.0
*/
const shutdown = (self) => sync(() => shutdownUnsafe(self));
/**
* Shuts down the queue synchronously, discarding buffered messages and resuming
* pending operations.
*
* **When to use**
*
* Use when a synchronous callback must discard buffered messages and settle
* pending queue operations before returning.
*
* **Details**
*
* An open queue completes with an interruption. A queue already closing retains
* its completion cause. Call `failCauseUnsafe` first to shut down with a specific
* failure. Returns `true` when the queue is shut down by this call, or `false`
* when it has already been shut down or completed.
*
* @see {@link shutdown} for the effectful variant
* @see {@link failCauseUnsafe} to set a failure before discarding buffered messages
* @stability stable
* @category completion
* @since 4.0.0
*/
const shutdownUnsafe = (self) => {
	if (self.state._tag === "Done") return false;
	clear(self.messages);
	const offers = self.state.offers;
	finalize(self, self.state._tag === "Open" ? exitInterrupt : self.state.exit);
	for (const entry of offers) resumeUnoffered(entry);
	return true;
};
/**
* Takes all currently available messages, waiting until at least one message
* is available when the queue is empty.
*
* **When to use**
*
* Use when consumers should process the next non-empty batch of buffered
* messages instead of repeatedly taking one message at a time.
*
* **Details**
*
* Returns a non-empty array. If the queue completes or fails before a message
* can be taken, the effect fails with the queue's terminal error.
*
* **Example** (Taking all available values)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, Cause.Done>(5)
*
*   // Add several messages
*   yield* Queue.offerAll(queue, [1, 2, 3, 4, 5])
*
*   // Take all available messages
*   const messages1 = yield* Queue.takeAll(queue)
*   return messages1
* })
*
* await Effect.runPromise(program) // => [1, 2, 3, 4, 5]
* ```
*
* @stability stable
* @category taking
* @since 2.0.0
*/
const takeAll$1 = (self) => takeBetween(self, 1, Number.POSITIVE_INFINITY);
/**
* Takes between `min` and `max` messages from the queue.
*
* **Details**
*
* The operation waits when fewer than the required minimum messages are
* available. It returns at most `max` messages. Finite fractional bounds are
* rounded down, while `NaN` and non-positive bounds are treated as `0`. If the
* queue is closing, drains the currently available messages even when fewer
* than `min` are available. Once the queue is done, the effect fails with the
* queue's terminal error.
*
* **Example** (Taking a bounded batch of values)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(10)
*
*   // Add several messages
*   yield* Queue.offerAll(queue, [1, 2, 3, 4, 5, 6, 7, 8])
*
*   // Take between 2 and 5 messages
*   const batch1 = yield* Queue.takeBetween(queue, 2, 5)
*
*   // Take between 1 and 10 messages (but only 3 remain)
*   const batch2 = yield* Queue.takeBetween(queue, 1, 10)
*
*   // No more messages available, will wait or return done
*   // const batch3 = yield* Queue.takeBetween(queue, 1, 3)
*   return [batch1, batch2]
* })
*
* await Effect.runPromise(program) // => [[1, 2, 3, 4, 5], [6, 7, 8]]
* ```
*
* @stability stable
* @category taking
* @since 2.0.0
*/
const takeBetween = /*#__PURE__*/ dual(3, (self, min, max) => {
	min = normalize(min);
	max = normalize(max);
	return suspendTake(() => takeBetweenUnsafe(self, min, max) ?? andThen(awaitTake(self, () => canTake(self, min)), takeBetween(self, min, max)));
});
/**
* Takes a single message from the queue, or wait for a message to be
* available.
*
* **Details**
*
* If the queue is done, it will fail with `Done`. If the
* queue fails, the Effect will fail with the error.
*
* **Example** (Taking one value)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<string, Cause.Done>(3)
*
*   // Add some messages
*   yield* Queue.offer(queue, "first")
*   yield* Queue.offer(queue, "second")
*
*   // Take messages one by one
*   const msg1 = yield* Queue.take(queue)
*   const msg2 = yield* Queue.take(queue)
*
*   // End the queue
*   yield* Queue.end(queue)
*
*   // Taking from an ended queue fails with Done
*   const result = yield* Effect.exit(Queue.take(queue))
*   return [[msg1, msg2], result]
* })
*
* await Effect.runPromise(program) // => [["first", "second"], Exit.fail(Cause.Done())]
* ```
*
* @stability stable
* @category taking
* @since 2.0.0
*/
const take = /*#__PURE__*/ makePrimitive({
	op: "QueueTake",
	[evaluate](fiber) {
		const self = this[args];
		const exit = takeUnsafe(self);
		return exit !== void 0 ? exit[evaluate](fiber) : andThen(awaitTake(self, () => canTake(self, 1)), take(self));
	}
});
/**
* Attempts to take one item from the queue without waiting.
*
* **Details**
*
* Returns `Option.some` when an item is immediately available. Returns
* `Option.none` when no item is available, when the queue is done, or when the
* immediate take observes a queue failure.
*
* **Example** (Polling without blocking)
*
* ```ts import.meta.vitest
* import { Effect, Option, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(10)
*
*   // Poll returns Option.none if empty
*   const maybe1 = yield* Queue.poll(queue)
*
*   // Add an item
*   yield* Queue.offer(queue, 42)
*
*   // Poll returns Option.some with the item
*   const maybe2 = yield* Queue.poll(queue)
*   return [maybe1, maybe2]
* })
*
* await Effect.runPromise(program) // => [Option.none(), Option.some(42)]
* ```
*
* @stability stable
* @category taking
* @since 2.0.0
*/
const poll = (self) => suspendTake(() => {
	const result = takeUnsafe(self);
	if (result === void 0) return succeed$1(none());
	if (result._tag === "Success") return succeed$1(some(result.value));
	return succeed$1(none());
});
/**
* Attempts to take one message from the queue synchronously.
*
* **When to use**
*
* Use when polling queue internals must not suspend or register a waiting taker,
* and `undefined` is an acceptable result for an empty queue.
*
* **Details**
*
* Returns an `Exit` for an immediately available message or for the queue's
* terminal state. Returns `undefined` when no message is immediately available.
* This operation does not wait or register a taker.
*
* **Example** (Taking one value synchronously)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Queue } from "effect"
*
* // Create a queue and use unsafe operations
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number>(10)
*
*   // Add some messages
*   Queue.offerUnsafe(queue, 1)
*   Queue.offerUnsafe(queue, 2)
*
*   // Take a message synchronously
*   const result1 = Queue.takeUnsafe(queue)
*
*   const result2 = Queue.takeUnsafe(queue)
*
*   // No more messages - returns undefined
*   const result3 = Queue.takeUnsafe(queue)
*   return [result1, result2, result3]
* })
*
* await Effect.runPromise(program) // => [Exit.succeed(1), Exit.succeed(2), undefined]
* ```
*
* @stability stable
* @category taking
* @since 4.0.0
*/
const takeUnsafe = (self) => {
	if (self.state._tag === "Done") return self.state.exit;
	if (self.messages.length > 0) {
		const message = take$1(self.messages);
		releaseCapacity(self);
		return exitSucceed(message);
	} else if (self.capacity <= 0 && self.state.offers.size > 0) {
		const message = takeOfferUnsafe(self.state.offers);
		releaseCapacity(self);
		return exitSucceed(message);
	}
};
/**
* Returns the current number of buffered messages in the queue synchronously.
*
* **When to use**
*
* Use when you need an immediate `Queue` size snapshot for diagnostics or
* internals and do not need the read wrapped in `Effect`.
*
* **Details**
*
* After `endUnsafe`, a queue remains `Closing` while buffered messages are
* drained, and its size continues to include those messages. A `Done` queue
* reports a size of `0`. This unsafe operation reads the queue state directly
* without Effect wrapping.
*
* **Example** (Checking queue size synchronously)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, Cause.Done>(10)
*
*   // Check size of empty queue
*   const size1 = Queue.sizeUnsafe(queue)
*
*   // Add some messages
*   Queue.offerUnsafe(queue, 1)
*   Queue.offerUnsafe(queue, 2)
*   Queue.offerUnsafe(queue, 3)
*
*   // Check size after adding messages
*   const size2 = Queue.sizeUnsafe(queue)
*
*   // End the queue
*   Queue.endUnsafe(queue)
*
*   // Ending retains the buffered size while the queue is Closing
*   const size3 = Queue.sizeUnsafe(queue)
*   return [size1, size2, size3]
* })
*
* await Effect.runPromise(program) // => [0, 3, 3]
* ```
*
* @stability stable
* @category sizes
* @since 4.0.0
*/
const sizeUnsafe = (self) => self.state._tag === "Done" ? 0 : self.messages.length;
const exitFalse = /*#__PURE__*/ exitSucceed(false);
const exitTrue = /*#__PURE__*/ exitSucceed(true);
const exitFailDone = /*#__PURE__*/ exitFail(/*#__PURE__*/ Done());
const exitInterrupt = /*#__PURE__*/ exitInterrupt$1();
const releaseTakers = (self) => {
	if (self.state._tag === "Done" || self.state.takers.size === 0) return;
	for (const taker of self.state.takers) {
		if (!taker.ready()) continue;
		self.state.takers.delete(taker);
		taker.resume(exitVoid);
		if (self.messages.length === 0) break;
	}
};
const scheduleReleaseTaker = (self) => {
	if (self.scheduleRunning || self.state._tag === "Done" || self.state.takers.size === 0) return;
	self.scheduleRunning = true;
	self.dispatcher.scheduleTask(() => {
		self.scheduleRunning = false;
		releaseTakers(self);
	}, 0);
};
const takeBetweenUnsafe = (self, min, max) => {
	if (self.state._tag === "Done") return self.state.exit;
	else if (max <= 0 || min <= 0) return exitSucceed([]);
	else if (!canTake(self, min)) return;
	const messages = self.messages.length > 0 ? takeN(self.messages, max) : [takeOfferUnsafe(self.state.offers)];
	releaseCapacity(self);
	return exitSucceed(messages);
};
const suspendTake = /*#__PURE__*/ makePrimitive({
	op: "QueueTake",
	[evaluate](fiber) {
		const effect = this[args]();
		return isExit(effect) ? effect[evaluate](fiber) : effect;
	}
});
const canTake = (self, min) => self.messages.length >= (self.state._tag === "Closing" ? 1 : Math.min(min, self.capacity || 1)) || self.capacity <= 0 && self.state._tag !== "Done" && self.state.offers.size > 0;
const awaitTake = (self, ready) => callbackNoSignal((resume) => {
	if (self.state._tag === "Done") return resume(self.state.exit);
	if (ready()) return resume(exitVoid);
	const taker = {
		ready,
		resume
	};
	self.state.takers.add(taker);
	return sync(() => {
		if (self.state._tag !== "Done") self.state.takers.delete(taker);
	});
}, self);
const offerOrWait = (self, message) => callbackNoSignal((resume) => offerUnsafe(self, message) ? resume(exitTrue) : waitToOffer(self, {
	_tag: "Single",
	message,
	resume
}), self);
const waitToOffer = (self, entry) => {
	if (self.state._tag !== "Open") return resumeUnoffered(entry);
	const offers = self.state.offers;
	offers.add(entry);
	return sync(() => {
		if (self.state._tag === "Done") return;
		offers.delete(entry);
		if (self.state._tag === "Closing" && offers.size === 0 && self.messages.length === 0) finalize(self, self.state.exit);
	});
};
const resumeUnoffered = (entry) => entry._tag === "Single" ? entry.resume(exitFalse) : entry.resume(exitSucceed(entry.remaining.slice(entry.offset)));
const takeOfferUnsafe = (offers) => {
	const entry = offers.values().next().value;
	if (entry._tag === "Single") {
		offers.delete(entry);
		entry.resume(exitTrue);
		return entry.message;
	}
	const message = entry.remaining[entry.offset++];
	if (entry.offset === entry.remaining.length) {
		offers.delete(entry);
		entry.resume(exitSucceed([]));
	}
	return message;
};
const releaseCapacity = (self) => {
	if (self.state._tag === "Done") return isDoneCause(self.state.exit.cause);
	else if (self.state.offers.size === 0) {
		if (self.state._tag === "Closing" && self.messages.length === 0) {
			finalize(self, self.state.exit, true);
			return isDoneCause(self.state.exit.cause);
		}
		return false;
	}
	for (const entry of self.state.offers) {
		let n = self.capacity - self.messages.length;
		if (n <= 0) break;
		else if (entry._tag === "Single") {
			append(self.messages, entry.message);
			self.state.offers.delete(entry);
			entry.resume(exitTrue);
		} else {
			for (; entry.offset < entry.remaining.length; entry.offset++) {
				if (n === 0) return false;
				append(self.messages, entry.remaining[entry.offset]);
				n--;
			}
			self.state.offers.delete(entry);
			entry.resume(exitSucceed([]));
		}
		const state = self.state;
		if (state._tag === "Done") return isDoneCause(state.exit.cause);
	}
	return false;
};
const finalize = (self, exit, deferNotify = false) => {
	if (self.state._tag === "Done") return;
	const openState = self.state;
	self.state = {
		_tag: "Done",
		exit
	};
	if (openState.takers.size === 0 && openState.awaiters.size === 0) return;
	const notify = () => {
		for (const taker of openState.takers) taker.resume(exit);
		openState.takers.clear();
		for (const awaiter of openState.awaiters) awaiter(exit);
		openState.awaiters.clear();
	};
	if (deferNotify) self.dispatcher.scheduleTask(notify, 0);
	else notify();
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Semaphore.js
/**
* Creates a `Semaphore` synchronously with the specified total
* number of permits.
*
* **When to use**
*
* Use to construct a semaphore synchronously when an immediate value is
* required outside an Effect workflow.
*
* **Example** (Creating an unsafe semaphore)
*
* ```ts import.meta.vitest
* import { Effect, Semaphore } from "effect"
*
* const semaphore = Semaphore.makeUnsafe(3)
*
* const task = (id: number) =>
*   semaphore.withPermits(1)(
*     Effect.gen(function*() {
*       yield* Effect.yieldNow
*       return id
*     })
*   )
*
* // Only 3 tasks can run concurrently
* const program = Effect.all([
*   task(1),
*   task(2),
*   task(3),
*   task(4),
*   task(5)
* ], { concurrency: "unbounded" })
*
* await Effect.runPromise(program) // => [1, 2, 3, 4, 5]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeUnsafe = (permits) => new SemaphoreImpl(permits);
const firstAvailableWaiter = (self) => {
	if (self.free < self.waiterPermitsLowerBound) return void 0;
	for (const waiter of self.waiters) if (waiter.permits <= self.free) return waiter;
};
const takePermits = (self, n, onAcquire, restore = identity, spanName, options) => withFiber((fiber) => {
	if (self.free >= n && firstAvailableWaiter(self) === void 0) {
		self.taken += n;
		return onAcquire(fiber);
	}
	const span = spanName === void 0 ? void 0 : makeSpanUnsafe(fiber, spanName, options);
	const waiter = {
		permits: n,
		resume: void 0
	};
	const remove = (exit) => {
		if (self.waiters.delete(waiter)) {
			if (self.waiters.size === 0) self.waiterPermitsLowerBound = 1e400;
			self.releaseUnsafe(fiber, 0);
			if (span) endSpanUnsafe(span, exit, fiber.getRef(ClockRef), fiber.getRef(TracerTimingEnabled));
		}
	};
	self.waiters.add(waiter);
	if (n < self.waiterPermitsLowerBound) self.waiterPermitsLowerBound = n;
	onExitUnsafe(fiber, remove);
	const wait = restore(callbackNoSignal((resume) => {
		const first = firstAvailableWaiter(self);
		if (first === waiter) resume(void_);
		else {
			waiter.resume = resume;
			if (first?.resume !== void 0) self.releaseUnsafe(fiber, 0);
		}
	}, self));
	const claim = withFiber(() => {
		if (firstAvailableWaiter(self) !== waiter) return loop;
		self.taken += n;
		const acquired = onAcquire(fiber);
		remove(exitVoid);
		return acquired;
	});
	const loop = flatMap$1(wait, () => claim);
	return loop;
});
const TypeId$6 = "~effect/Semaphore";
const withPermitsImpl = (self, n, spanName, options) => (effect) => uninterruptibleMask((restore) => takePermits(self, n, (fiber) => {
	onExitUnsafe(fiber, () => {
		self.releaseUnsafe(fiber, n);
	});
	return restore(effect);
}, restore, spanName, options));
var SemaphoreImpl = class {
	[TypeId$6] = TypeId$6;
	waiters = /*#__PURE__*/ new Set();
	waiterPermitsLowerBound = 1e400;
	taken = 0;
	permits;
	constructor(permits) {
		this.permits = permits;
	}
	get free() {
		return this.permits - this.taken;
	}
	take(n) {
		return takePermits(this, n, () => succeed$1(n));
	}
	takeScoped(n) {
		return uninterruptibleMask((restore) => flatMap$1(scope, (scope) => takePermits(this, n, () => scopeAddFinalizer(scope, this.release(n)), restore)));
	}
	takeIfAvailable(n) {
		return suspend$2(() => {
			if (this.free < n) return succeed$1(false);
			this.taken += n;
			return succeed$1(true);
		});
	}
	releaseUnsafe(fiber, n) {
		this.taken -= n;
		if (this.waiters.size > 0 && this.free >= this.waiterPermitsLowerBound) fiber.currentDispatcher.scheduleTask(() => {
			let remaining = this.free;
			const woken = [];
			for (const waiter of this.waiters) {
				if (remaining < this.waiterPermitsLowerBound) break;
				if (waiter.permits > remaining) continue;
				remaining -= waiter.permits;
				woken.push(waiter);
			}
			for (const waiter of woken) {
				if (!this.waiters.has(waiter)) continue;
				const resume = waiter.resume;
				waiter.resume = void 0;
				resume?.(void_);
			}
		}, 0);
		return this.free;
	}
	resize(permits) {
		return withFiber((fiber) => {
			this.permits = permits;
			if (this.free < 0) return void_;
			this.releaseUnsafe(fiber, 0);
			return void_;
		});
	}
	release(n) {
		return withFiber((fiber) => succeed$1(this.releaseUnsafe(fiber, n)));
	}
	get releaseAll() {
		return withFiber((fiber) => succeed$1(this.releaseUnsafe(fiber, this.taken)));
	}
	withPermits(n) {
		return withPermitsImpl(this, n);
	}
	withPermit = /*#__PURE__*/ this.withPermits(1);
	withPermitsIfAvailable(n) {
		return (self) => uninterruptibleMask((restore) => {
			if (this.free < n) return succeedNone;
			this.taken += n;
			return onExitPrimitive(restore(asSome(self)), () => {
				this.releaseUnsafe(getCurrentFiber(), n);
			}, true);
		});
	}
};
/**
* Creates a `Semaphore` initialized with the specified total number of permits.
*
* **When to use**
*
* Use to create a semaphore inside Effect code for bounding concurrency with
* automatic or manual permit management.
*
* **Example** (Creating a semaphore)
*
* ```ts import.meta.vitest
* import { Effect, Semaphore } from "effect"
*
* const program = Effect.gen(function*() {
*   const semaphore = yield* Semaphore.make(2)
*
*   const task = (id: number) =>
*     semaphore.withPermits(1)(
*       Effect.gen(function*() {
*         yield* Effect.yieldNow
*         return id
*       })
*     )
*
*   // Run 4 tasks, but only 2 can run concurrently
*   return yield* Effect.all([task(1), task(2), task(3), task(4)])
* })
*
* await Effect.runPromise(program) // => [1, 2, 3, 4]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const make$6 = (permits) => sync(() => new SemaphoreImpl(permits));
/**
* Runs an effect with a single permit and releases the permit when the effect
* completes.
*
* **When to use**
*
* Use to guard an effect with exactly one semaphore permit while automatically
* releasing that permit when the effect exits.
*
* @see {@link withPermits} for acquiring more than one permit
* @see {@link withPermitsIfAvailable} for running only when permits are immediately available
* @see {@link take} for manually acquiring permits
* @see {@link release} for manually returning permits
*
* @stability stable
* @category combinators
* @since 4.0.0
*/
const withPermit = (self, effect) => {
	if (!effect) return self.withPermit;
	return self.withPermit(effect);
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/BigInt.js
/**
* Exposes the global bigint constructor for JavaScript bigint coercion.
*
* **When to use**
*
* Use to access native JavaScript bigint constructor coercion from the Effect
* module namespace.
*
* **Gotchas**
*
* This follows native `BigInt` coercion rules. It throws for invalid strings or
* non-integral numbers, and whitespace-only strings coerce to `0n`.
*
* @see {@link fromString} for parsing strings into an `Option`
* @see {@link fromNumber} for converting safe integers into an `Option`
*
* **Example** (Constructing bigints)
*
* ```ts import.meta.vitest
* import { BigInt } from "effect"
*
* BigInt.BigInt(123) // => 123n
* BigInt.BigInt("456") // => 456n
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const BigInt$1 = globalThis.BigInt;
/**
* Provides an `Order` instance for `bigint` that allows comparing and sorting BigInt values.
*
* **When to use**
*
* Use when you need to sort or compare bigint values through APIs that accept
* an ordering instance.
*
* **Example** (Comparing bigints with Order)
*
* ```ts import.meta.vitest
* import { BigInt } from "effect"
*
* const a = 123n
* const b = 456n
* const c = 123n
*
* BigInt.Order(a, b) // => -1
* BigInt.Order(b, a) // => 1
* BigInt.Order(a, c) // => 0
* ```
*
* @stability stable
* @category instances
* @since 2.0.0
*/
const Order = BigInt$2;
/**
* Returns `true` if the first argument is greater than the second, otherwise `false`.
*
* **When to use**
*
* Use to test whether one `bigint` is strictly greater than another.
*
* **Example** (Checking greater-than comparisons)
*
* ```ts import.meta.vitest
* import { BigInt } from "effect"
*
* BigInt.isGreaterThan(2n, 3n) // => false
* BigInt.isGreaterThan(3n, 3n) // => false
* BigInt.isGreaterThan(4n, 3n) // => true
* ```
*
* @stability stable
* @category predicates
* @since 4.0.0
*/
const isGreaterThan$1 = /*#__PURE__*/ isGreaterThan$2(Order);
/**
* Converts a `bigint` to a `number` safely.
*
* **When to use**
*
* Use to convert a `bigint` to a JavaScript number only when it is a safe
* integer.
*
* **Details**
*
* If the `bigint` is outside the safe integer range for JavaScript (`Number.MAX_SAFE_INTEGER`
* and `Number.MIN_SAFE_INTEGER`), it returns `Option.none()`.
*
* **Example** (Converting bigints to numbers)
*
* ```ts import.meta.vitest
* import { BigInt as BI, Option } from "effect"
*
* BI.toNumber(42n) // => Option.some(42)
* BI.toNumber(9007199254740992n) // => Option.none()
* BI.toNumber(-9007199254740992n) // => Option.none()
* ```
*
* @see {@link fromNumber} for converting a safe integer number to `bigint`
*
* @stability stable
* @category converting
* @since 2.0.0
*/
const toNumber = (b) => {
	if (b > BigInt$1(Number.MAX_SAFE_INTEGER) || b < BigInt$1(Number.MIN_SAFE_INTEGER)) return none();
	return some(Number(b));
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/ByteSize.js
/**
* Represents exact, non-negative, integral byte counts.
*
* Decimal units use powers of 1,000 and binary units use powers of 1,024.
*
* @stability unstable
* @since 4.0.0
*/
const bigint0 = /*#__PURE__*/ BigInt(0);
const bigint1 = /*#__PURE__*/ BigInt(1);
const decimalBase = /*#__PURE__*/ BigInt(1e3);
const binaryBase = /*#__PURE__*/ BigInt(1024);
const decimalUnits = [
	{
		symbol: "B",
		factor: bigint1,
		names: [
			"B",
			"byte",
			"bytes"
		]
	},
	{
		symbol: "kB",
		factor: decimalBase,
		names: [
			"kB",
			"kilobyte",
			"kilobytes"
		]
	},
	{
		symbol: "MB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(2),
		names: [
			"MB",
			"megabyte",
			"megabytes"
		]
	},
	{
		symbol: "GB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(3),
		names: [
			"GB",
			"gigabyte",
			"gigabytes"
		]
	},
	{
		symbol: "TB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(4),
		names: [
			"TB",
			"terabyte",
			"terabytes"
		]
	},
	{
		symbol: "PB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(5),
		names: [
			"PB",
			"petabyte",
			"petabytes"
		]
	},
	{
		symbol: "EB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(6),
		names: [
			"EB",
			"exabyte",
			"exabytes"
		]
	},
	{
		symbol: "ZB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(7),
		names: [
			"ZB",
			"zettabyte",
			"zettabytes"
		]
	},
	{
		symbol: "YB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(8),
		names: [
			"YB",
			"yottabyte",
			"yottabytes"
		]
	},
	{
		symbol: "RB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(9),
		names: [
			"RB",
			"ronnabyte",
			"ronnabytes"
		]
	},
	{
		symbol: "QB",
		factor: decimalBase ** /*#__PURE__*/ BigInt(10),
		names: [
			"QB",
			"quettabyte",
			"quettabytes"
		]
	}
];
const binaryUnits = [
	decimalUnits[0],
	{
		symbol: "KiB",
		factor: binaryBase,
		names: [
			"KiB",
			"kibibyte",
			"kibibytes"
		]
	},
	{
		symbol: "MiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(2),
		names: [
			"MiB",
			"mebibyte",
			"mebibytes"
		]
	},
	{
		symbol: "GiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(3),
		names: [
			"GiB",
			"gibibyte",
			"gibibytes"
		]
	},
	{
		symbol: "TiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(4),
		names: [
			"TiB",
			"tebibyte",
			"tebibytes"
		]
	},
	{
		symbol: "PiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(5),
		names: [
			"PiB",
			"pebibyte",
			"pebibytes"
		]
	},
	{
		symbol: "EiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(6),
		names: [
			"EiB",
			"exbibyte",
			"exbibytes"
		]
	},
	{
		symbol: "ZiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(7),
		names: [
			"ZiB",
			"zebibyte",
			"zebibytes"
		]
	},
	{
		symbol: "YiB",
		factor: binaryBase ** /*#__PURE__*/ BigInt(8),
		names: [
			"YiB",
			"yobibyte",
			"yobibytes"
		]
	}
];
const allUnits = [...decimalUnits, .../*#__PURE__*/ binaryUnits.slice(1)];
const unitsByName = /*#__PURE__*/ new Map(/*#__PURE__*/ allUnits.flatMap((unit) => unit.names.map((name) => [name, unit])));
const unitsBySymbol = /*#__PURE__*/ new Map(/*#__PURE__*/ allUnits.map((unit) => [unit.symbol, unit]));
const make$5 = (value) => value;
const invalid = (message) => {
	throw new Error(`Invalid ByteSize: ${message}`);
};
const fromNumber = (input) => {
	if (!Number.isSafeInteger(input) || input < 0) return invalid(`expected a non-negative safe integer, received ${input}`);
	return make$5(BigInt(input));
};
const maxSafeInteger = /*#__PURE__*/ BigInt(Number.MAX_SAFE_INTEGER);
const scaleDecimal = (quantity, factor) => {
	const match = /^(\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(quantity);
	if (match === null) return void 0;
	const fraction = match[2] ?? "";
	const numerator = BigInt(match[1] + fraction) * factor;
	const shift = Number(match[3] ?? 0) - fraction.length;
	if (shift >= 0) return numerator * BigInt(10) ** BigInt(shift);
	const scale = BigInt(10) ** BigInt(-shift);
	return numerator % scale === bigint0 ? numerator / scale : void 0;
};
const fromQuantity = (quantity, unit) => {
	if (typeof quantity === "bigint") {
		if (quantity < bigint0) return invalid(`expected a non-negative quantity, received ${quantity}`);
		return make$5(quantity * unit.factor);
	}
	if (binaryUnits.includes(unit)) {
		const value = quantity * Number(unit.factor);
		if (Number.isSafeInteger(value) && value >= 0) return make$5(BigInt(value));
	} else {
		const value = scaleDecimal(String(quantity), unit.factor);
		if (value !== void 0 && value <= maxSafeInteger) return make$5(value);
	}
	return invalid(`expected an exact non-negative safe-integer byte result, received ${quantity} ${unit.symbol}`);
};
/**
* Parses a byte-size string and throws for invalid syntax, unsupported units,
* or quantities that do not represent non-negative integral bytes.
*
* **Details**
*
* Accepts decimal fractions, canonical SI and IEC symbols, lowercase unit
* names, and whitespace around the quantity and unit. Parsing uses exact
* bigint arithmetic, including above the safe integer range.
*
* @see {@link fromString} for non-throwing validation
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromStringUnsafe = (input) => {
	const match = /^\s*(\d+(?:\.\d+)?)\s*([A-Za-z]+)\s*$/.exec(input);
	if (match === null) return invalid(`unsupported syntax ${JSON.stringify(input)}`);
	const unit = unitsByName.get(match[2]);
	if (unit === void 0) return invalid(`unsupported unit ${JSON.stringify(match[2])}`);
	const value = scaleDecimal(match[1], unit.factor);
	if (value === void 0) return invalid(`${JSON.stringify(input)} does not represent an integral number of bytes`);
	return make$5(value);
};
/**
* Decodes a trusted input into a byte size and throws for invalid input.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const fromInputUnsafe = (input) => {
	switch (typeof input) {
		case "bigint":
			if (input < bigint0) return invalid(`expected a non-negative bigint, received ${input}`);
			return make$5(input);
		case "number": return fromNumber(input);
		case "string": return fromStringUnsafe(input);
	}
	return invalid(`unsupported input ${input}`);
};
/**
* Creates a byte size from a non-negative byte count.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const bytes = (value) => typeof value === "bigint" ? fromInputUnsafe(value) : fromNumber(value);
const unitConstructor = (symbol) => (value) => fromQuantity(value, unitsBySymbol.get(symbol));
/**
* Creates a binary mebibyte value.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const mebibytes = /*#__PURE__*/ unitConstructor("MiB");
/**
* Checks whether the first byte size is greater than the second.
*
* @stability unstable
* @category predicates
* @since 4.0.0
*/
const isGreaterThan = isGreaterThan$1;

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/MutableRef.js
const TypeId$5 = "~effect/MutableRef";
const MutableRefProto = {
	[TypeId$5]: TypeId$5,
	...PipeInspectableProto,
	toJSON() {
		return {
			_id: "MutableRef",
			current: toJson(this.current)
		};
	}
};
/**
* Creates a new MutableRef with the specified initial value.
*
* **When to use**
*
* Use to create a synchronous `MutableRef` initialized with a value.
*
* **Example** (Creating mutable refs)
*
* ```ts import.meta.vitest
* import { MutableRef } from "effect"
*
* // Create a counter reference
* const counter = MutableRef.make(0)
*
* MutableRef.get(counter) // => 0
*
* // Create a configuration reference
* const config = MutableRef.make({ debug: false, timeout: 5000 })
*
* MutableRef.get(config) // => { debug: false, timeout: 5000 }
*
* // Create a string reference
* const status = MutableRef.make("idle")
* MutableRef.set(status, "running")
*
* MutableRef.get(status) // => "running"
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$4 = (value) => {
	const ref = Object.create(MutableRefProto);
	ref.current = value;
	return ref;
};
/**
* Gets the current value of the MutableRef.
*
* **When to use**
*
* Use to read the current `MutableRef` value without mutating it.
*
* **Example** (Reading current values)
*
* ```ts import.meta.vitest
* import { MutableRef } from "effect"
*
* const ref = MutableRef.make("hello")
*
* MutableRef.get(ref) // => "hello"
*
* MutableRef.set(ref, "world")
*
* MutableRef.get(ref) // => "world"
*
* // Reading complex objects
* const config = MutableRef.make({ port: 3000, host: "localhost" })
* const currentConfig = MutableRef.get(config)
*
* currentConfig // => { port: 3000, host: "localhost" }
*
* // Multiple reads return the same value
* const value1 = MutableRef.get(ref)
* const value2 = MutableRef.get(ref)
*
* value1 === value2 // => true
* ```
*
* @stability stable
* @category getters
* @since 2.0.0
*/
const get = (self) => self.current;
/**
* Sets the MutableRef to a new value and returns the reference.
*
* **When to use**
*
* Use when you need an in-place `MutableRef` replacement that returns the same
* `MutableRef`.
*
* **Example** (Setting values)
*
* ```ts import.meta.vitest
* import { MutableRef } from "effect"
*
* const ref = MutableRef.make("initial")
*
* // Set a new value
* MutableRef.set(ref, "updated")
*
* MutableRef.get(ref) // => "updated"
*
* // Chain set operations (since it returns the ref)
* const result = MutableRef.set(ref, "final")
*
* result === ref // => true
* MutableRef.get(ref) // => "final"
*
* // Set complex objects
* const config = MutableRef.make({ debug: false, verbose: false })
* MutableRef.set(config, { debug: true, verbose: true })
*
* MutableRef.get(config) // => { debug: true, verbose: true }
*
* // Pipe-able version
* const setValue = MutableRef.set("new value")
* setValue(ref)
*
* MutableRef.get(ref) // => "new value"
*
* // Useful for state management
* const state = MutableRef.make<"idle" | "loading" | "success" | "error">("idle")
* MutableRef.set(state, "loading")
* // ... perform async operation
* MutableRef.set(state, "success")
*
* MutableRef.get(state) // => "success"
* ```
*
* @stability stable
* @category mutations
* @since 2.0.0
*/
const set = /*#__PURE__*/ dual(2, (self, value) => {
	self.current = value;
	return self;
});

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/PubSub.js
/**
* Broadcasts values from publishers to many subscribers.
*
* Publishers add messages with `publish` or `publishAll`, and each active
* `Subscription` receives its own copy of every accepted message. Unlike a
* queue, subscribers do not compete for messages. This module includes bounded,
* dropping, sliding, and unbounded hubs, optional replay buffers for late
* subscribers, message-taking helpers, capacity and shutdown operations, a
* type guard, and low-level types for custom hub strategies.
*
* @stability stable
* @since 2.0.0
*/
const TypeId$4 = "~effect/PubSub";
/**
* Returns `true` if a value is a `PubSub`.
*
* **Details**
*
* This is a type guard that checks for the `PubSub` runtime marker.
*
* **Example** (Checking if a value is a PubSub)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(10)
*   return [PubSub.isPubSub(pubsub), PubSub.isPubSub({}), PubSub.isPubSub(null)]
* })
*
* const actual = await Effect.runPromise(program)
* actual // => [true, false, false]
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isPubSub = (u) => hasProperty(u, TypeId$4);
const SubscriptionTypeId = "~effect/PubSub/Subscription";
/**
* Creates a PubSub with a custom atomic implementation and strategy.
*
* **Example** (Creating a PubSub with a custom strategy)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.gen(function*() {
*   // Create custom PubSub with specific atomic implementation and strategy
*   const pubsub = yield* PubSub.make<string>({
*     atomicPubSub: () => PubSub.makeAtomicBounded(100),
*     strategy: () => new PubSub.BackPressureStrategy()
*   })
*
*   // Use the created PubSub
*   const published = yield* PubSub.publish(pubsub, "Hello")
*   yield* PubSub.shutdown(pubsub)
*   return published
* })
*
* const actual = await Effect.runPromise(program)
* actual // => true
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const make$3 = (options) => sync$1(() => makePubSubUnsafe(options.atomicPubSub(), /* @__PURE__ */ new Map(), makeUnsafe$1(), makeUnsafe$3(false), make$4(false), options.strategy(), make$4(none())));
/**
* Creates an unbounded `PubSub`.
*
* **Example** (Creating an unbounded PubSub)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   // Create unbounded PubSub
*   const pubsub = yield* PubSub.unbounded<string>()
*
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Can publish unlimited messages
*   for (let i = 0; i < 3; i++) {
*     yield* PubSub.publish(pubsub, `message-${i}`)
*   }
*
*   return yield* PubSub.takeAll(subscription)
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => ["message-0", "message-1", "message-2"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const unbounded = (options) => make$3({
	atomicPubSub: () => makeAtomicUnbounded(options),
	strategy: () => new DroppingStrategy()
});
/**
* Creates an unbounded atomic PubSub implementation with optional replay buffer.
*
* **When to use**
*
* Use to create the low-level storage layer for a custom `PubSub` whose active
* subscribers may retain an unbounded number of pending messages.
*
* **Gotchas**
*
* Messages published while subscribers are active can be retained without a
* capacity limit until those subscribers take them or unsubscribe.
*
* @see {@link makeAtomicBounded} for a bounded atomic implementation that enforces capacity
* @see {@link make} for wrapping an atomic implementation with a delivery strategy
* @see {@link unbounded} for the high-level effectful constructor for unbounded `PubSub` values
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeAtomicUnbounded = (options) => {
	const replay = options?.replay;
	return new UnboundedPubSub(replay && replay > 0 ? new ReplayBuffer(Math.ceil(replay)) : void 0);
};
/**
* Publishes a message to the `PubSub` as an `Effect`, returning whether the
* message was accepted.
*
* **When to use**
*
* Use when you need to publish from effectful code and let the configured
* PubSub strategy handle surplus messages.
*
* **Details**
*
* The effect succeeds with `false` if the `PubSub` is shut down. If the message
* cannot be accepted immediately, the configured strategy decides how surplus
* messages are handled.
*
* **Example** (Publishing a message)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(10)
*
*   // Publish a message
*   const published = yield* PubSub.publish(pubsub, "Hello World")
*
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   yield* PubSub.publish(pubsub, "Hello")
*   const message = yield* PubSub.take(subscription)
*   return { published, message }
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => { published: true, message: "Hello" }
* ```
*
* @see {@link publishUnsafe} for a synchronous non-blocking attempt that does not run effectful surplus handling
*
* @stability stable
* @category publishing
* @since 2.0.0
*/
const publish = /*#__PURE__*/ dual(2, (self, value) => suspend$3(() => {
	if (self.shutdownFlag.current || isSome(self.ended.current)) return succeed$2(false);
	if (self.pubsub.publish(value)) {
		self.strategy.completeSubscribersUnsafe(self.pubsub, self.subscribers);
		return succeed$2(true);
	}
	return self.strategy.handleSurplus(self.pubsub, self.subscribers, [value], self.shutdownFlag, self.ended, self);
}));
/**
* Attempts to publish a message synchronously without applying the PubSub
* strategy's effectful surplus handling.
*
* **When to use**
*
* Use when you need a non-blocking synchronous publish attempt where `false`
* is an acceptable result when the message cannot be accepted immediately.
*
* **Details**
*
* Returns `false` if the `PubSub` is shut down or the message cannot be
* accepted immediately, for example when a bounded PubSub is full. Prefer
* `publish` when backpressure or sliding behavior should be honored.
*
* **Example** (Publishing without suspending)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(2)
*   return PubSub.publishUnsafe(pubsub, "Hello")
* })
*
* const actual = await Effect.runPromise(program)
* actual // => true
* ```
*
* @see {@link publish} for effectful publishing that honors the configured surplus strategy
*
* @stability stable
* @category publishing
* @since 4.0.0
*/
const publishUnsafe = /*#__PURE__*/ dual(2, (self, value) => {
	if (self.shutdownFlag.current || isSome(self.ended.current)) return false;
	if (self.pubsub.publish(value)) {
		self.strategy.completeSubscribersUnsafe(self.pubsub, self.subscribers);
		return true;
	}
	return false;
});
/**
* Subscribes to receive messages from the `PubSub`. The resulting subscription can
* be evaluated multiple times within the scope to take a message from the `PubSub`
* each time.
*
* **Example** (Subscribing to messages)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(10)
*
*   // Subscribe within a scope for automatic cleanup
*   const first = yield* Effect.scoped(Effect.gen(function*() {
*     const subscription = yield* PubSub.subscribe(pubsub)
*
*     // Publish some messages
*     yield* PubSub.publish(pubsub, "Hello")
*     yield* PubSub.publish(pubsub, "World")
*
*     // Take messages one by one
*     const msg1 = yield* PubSub.take(subscription)
*     const msg2 = yield* PubSub.take(subscription)
*
*     // Subscription is automatically cleaned up when scope exits
*     return [msg1, msg2]
*   }))
*
*   const second = yield* Effect.scoped(Effect.gen(function*() {
*     const sub1 = yield* PubSub.subscribe(pubsub)
*     const sub2 = yield* PubSub.subscribe(pubsub)
*
*     // Multiple subscribers can receive the same messages
*     yield* PubSub.publish(pubsub, "Broadcast")
*
*     return yield* Effect.all([
*       PubSub.take(sub1),
*       PubSub.take(sub2)
*     ])
*   }))
*   return [first, second]
* })
*
* const actual = await Effect.runPromise(program)
* actual // => [["Hello", "World"], ["Broadcast", "Broadcast"]]
* ```
*
* @stability stable
* @category subscriptions
* @since 2.0.0
*/
const subscribe = (self) => uninterruptible(contextWith((services) => {
	const localScope = get$1(services, Scope);
	const scope = forkUnsafe(self.scope);
	const subscription = makeSubscriptionUnsafe(self.pubsub, self.subscribers, self.strategy, self.ended);
	return addFinalizer(scope, unsubscribe(subscription)).pipe(andThen$1(addFinalizerExit(localScope, (exit) => close(scope, exit))), as(subscription));
}));
const unsubscribe = (self) => uninterruptible(withFiber$1((state) => {
	set(self.shutdownFlag, true);
	return forEach(takeAll$2(self.pollers), (d) => interruptWith(d, state.id), {
		discard: true,
		concurrency: "unbounded"
	}).pipe(tap(() => sync$1(() => {
		self.subscribers.delete(self.subscription);
		self.subscription.unsubscribe();
		self.replayWindow.close();
		self.strategy.onPubSubEmptySpaceUnsafe(self.pubsub, self.subscribers);
	})), when(self.shutdownHook.open), asVoid);
}));
/**
* Takes all available messages from the subscription, suspending if no items
* are available.
*
* **Example** (Taking all available messages)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(10)
*
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Publish multiple messages
*   yield* PubSub.publishAll(pubsub, ["msg1", "msg2", "msg3"])
*
*   // Take all available messages at once
*   return yield* PubSub.takeAll(subscription)
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => ["msg1", "msg2", "msg3"]
* ```
*
* @stability stable
* @category subscriptions
* @since 4.0.0
*/
const takeAll = (self) => suspend$3(function loop(value) {
	if (self.shutdownFlag.current) return interrupt$1;
	let as = self.pollers.length === 0 ? self.subscription.pollUpTo(Number.POSITIVE_INFINITY) : [];
	if (value) as = value.concat(as);
	self.strategy.onPubSubEmptySpaceUnsafe(self.pubsub, self.subscribers);
	if (self.replayWindow.remaining > 0) return succeed$2(self.replayWindow.takeAll().concat(as));
	else if (!isArrayNonEmpty(as)) return flatMap$2(pollForItem(self), (item) => loop([item]));
	return succeed$2(as);
});
const pollForItem = (self) => callbackNoSignal((resume) => {
	if (self.shutdownFlag.current) return resume(interrupt$1);
	if (isSome(self.ended.current)) {
		const message = self.pollers.length === 0 ? self.subscription.poll() : Empty;
		if (message !== Empty) {
			self.strategy.onPubSubEmptySpaceUnsafe(self.pubsub, self.subscribers);
			return resume(succeed$2(message));
		}
		return resume(succeed$2(self.ended.current.value));
	}
	const deferred = makeUnsafe$2();
	let set = self.subscribers.get(self.subscription);
	if (!set) {
		set = /* @__PURE__ */ new Set();
		self.subscribers.set(self.subscription, set);
	}
	set.add(self.pollers);
	append(self.pollers, deferred);
	self.strategy.completePollersUnsafe(self.pubsub, self.subscribers, self.subscription, self.pollers);
	if (deferred.effect) return resume(deferred.effect);
	deferred.resumes = [resume];
	return sync$1(() => remove(self.pollers, deferred));
}, self);
/**
* Takes up to the specified number of messages from the subscription without
* suspending. Finite fractional values are rounded down, while `NaN` and
* non-positive values are treated as `0`.
*
* **Example** (Taking up to a maximum number of messages)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(10)
*
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Publish multiple messages
*   yield* PubSub.publishAll(pubsub, ["msg1", "msg2", "msg3", "msg4", "msg5"])
*
*   // Take up to 3 messages
*   const upTo3 = yield* PubSub.takeUpTo(subscription, 3)
*
*   // Take up to 5 more (only 2 remaining)
*   const upTo5 = yield* PubSub.takeUpTo(subscription, 5)
*
*   // No more messages available
*   const noMore = yield* PubSub.takeUpTo(subscription, 10)
*   return [upTo3, upTo5, noMore]
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => [["msg1", "msg2", "msg3"], ["msg4", "msg5"], []]
* ```
*
* @stability stable
* @category subscriptions
* @since 4.0.0
*/
const takeUpTo = /*#__PURE__*/ dual(2, (self, max) => suspend$3(() => {
	if (self.shutdownFlag.current) return interrupt$1;
	let limit = normalize(max);
	let replay = void 0;
	if (self.replayWindow.remaining >= limit) return succeed$2(self.replayWindow.takeN(limit));
	else if (self.replayWindow.remaining > 0) {
		replay = self.replayWindow.takeAll();
		limit = limit - replay.length;
	}
	const as = self.pollers.length === 0 ? self.subscription.pollUpTo(limit) : [];
	self.strategy.onPubSubEmptySpaceUnsafe(self.pubsub, self.subscribers);
	return replay ? succeed$2(replay.concat(as)) : succeed$2(as);
}));
/**
* Synchronously returns the number of messages currently available in the
* subscription, or `Option.none()` when it is shut down.
*
* **When to use**
*
* Use when you need synchronous polling outside a managed workflow and want
* shutdown observed as data instead of interruption.
*
* **Example** (Checking remaining messages synchronously)
*
* ```ts import.meta.vitest
* import { Effect, Option, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(2)
*   const subscription = yield* PubSub.subscribe(pubsub)
*   return PubSub.remainingUnsafe(subscription)
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => Option.some(0)
* ```
*
* @see {@link remaining} for the effectful variant that interrupts on shutdown
*
* @stability stable
* @category getters
* @since 4.0.0
*/
const remainingUnsafe = (self) => {
	if (self.shutdownFlag.current) return none();
	return some(self.subscription.size() + self.replayWindow.remaining);
};
const AbsentValue = /*#__PURE__*/ Symbol.for("effect/PubSub/AbsentValue");
const addSubscribers = (subscribers, subscription, pollers) => {
	if (!subscribers.has(subscription)) subscribers.set(subscription, /* @__PURE__ */ new Set());
	subscribers.get(subscription).add(pollers);
};
const removeSubscribers = (subscribers, subscription, pollers) => {
	if (!subscribers.has(subscription)) return;
	const set = subscribers.get(subscription);
	set.delete(pollers);
	if (set.size === 0) subscribers.delete(subscription);
};
const makeSubscriptionUnsafe = (pubsub, subscribers, strategy, ended) => new SubscriptionImpl(pubsub, subscribers, pubsub.subscribe(), make$8(), makeUnsafe$3(false), make$4(false), strategy, pubsub.replayWindow(), ended);
var UnboundedPubSub = class {
	publisherHead = {
		value: AbsentValue,
		replayIndex: void 0,
		subscribers: 0,
		next: null
	};
	publisherTail = this.publisherHead;
	publisherIndex = 0;
	subscribersIndex = 0;
	capacity = Number.MAX_SAFE_INTEGER;
	replayBuffer;
	constructor(replayBuffer) {
		this.replayBuffer = replayBuffer;
	}
	replayWindow() {
		return this.replayBuffer ? new ReplayWindowImpl(this.replayBuffer) : emptyReplayWindow;
	}
	isEmpty() {
		return this.publisherHead === this.publisherTail;
	}
	isFull() {
		return false;
	}
	size() {
		return this.publisherIndex - this.subscribersIndex;
	}
	publish(value) {
		const replayIndex = this.replayBuffer?.offer(value);
		const subscribers = this.publisherTail.subscribers;
		if (subscribers !== 0) {
			const node = {
				value,
				replayIndex,
				subscribers,
				next: null
			};
			this.publisherTail.next = node;
			this.publisherTail = this.publisherTail.next;
			this.publisherIndex += 1;
		}
		return true;
	}
	publishAll(elements) {
		if (this.publisherTail.subscribers !== 0) for (const a of elements) this.publish(a);
		else if (this.replayBuffer) this.replayBuffer.offerAll(elements);
		return [];
	}
	slide() {
		if (this.publisherHead !== this.publisherTail) {
			const node = this.publisherHead.next;
			const value = node.value;
			this.publisherHead = this.publisherHead.next;
			this.publisherHead.value = AbsentValue;
			this.subscribersIndex += 1;
			this.replayBuffer?.slide(value, node.replayIndex);
		}
	}
	subscribe() {
		this.publisherTail.subscribers += 1;
		return new UnboundedPubSubSubscription(this, this.publisherTail, this.publisherIndex, false);
	}
};
var UnboundedPubSubSubscription = class {
	self;
	subscriberHead;
	subscriberIndex;
	unsubscribed;
	constructor(self, subscriberHead, subscriberIndex, unsubscribed) {
		this.self = self;
		this.subscriberHead = subscriberHead;
		this.subscriberIndex = subscriberIndex;
		this.unsubscribed = unsubscribed;
	}
	isEmpty() {
		if (this.unsubscribed) return true;
		let empty = true;
		let loop = true;
		while (loop) if (this.subscriberHead === this.self.publisherTail) loop = false;
		else if (this.subscriberHead.next.value !== AbsentValue) {
			empty = false;
			loop = false;
		} else {
			this.subscriberHead = this.subscriberHead.next;
			this.subscriberIndex += 1;
		}
		return empty;
	}
	size() {
		if (this.unsubscribed) return 0;
		return this.self.publisherIndex - Math.max(this.subscriberIndex, this.self.subscribersIndex);
	}
	poll() {
		if (this.unsubscribed) return Empty;
		let loop = true;
		let polled = Empty;
		while (loop) if (this.subscriberHead === this.self.publisherTail) loop = false;
		else {
			const elem = this.subscriberHead.next.value;
			if (elem !== AbsentValue) {
				polled = elem;
				this.subscriberHead.subscribers -= 1;
				if (this.subscriberHead.subscribers === 0) {
					this.self.publisherHead = this.self.publisherHead.next;
					this.self.publisherHead.value = AbsentValue;
					this.self.subscribersIndex += 1;
				}
				loop = false;
			}
			this.subscriberHead = this.subscriberHead.next;
			this.subscriberIndex += 1;
		}
		return polled;
	}
	pollUpTo(n) {
		n = normalize(n);
		const builder = [];
		let i = 0;
		while (i !== n) {
			const a = this.poll();
			if (a === Empty) i = n;
			else {
				builder.push(a);
				i += 1;
			}
		}
		return builder;
	}
	unsubscribe() {
		if (!this.unsubscribed) {
			this.unsubscribed = true;
			this.self.publisherTail.subscribers -= 1;
			while (this.subscriberHead !== this.self.publisherTail) {
				if (this.subscriberHead.next.value !== AbsentValue) {
					this.subscriberHead.subscribers -= 1;
					if (this.subscriberHead.subscribers === 0) {
						this.self.publisherHead = this.self.publisherHead.next;
						this.self.publisherHead.value = AbsentValue;
						this.self.subscribersIndex += 1;
					}
				}
				this.subscriberHead = this.subscriberHead.next;
			}
		}
	}
};
var SubscriptionImpl = class {
	[SubscriptionTypeId] = { _A: identity };
	pubsub;
	subscribers;
	subscription;
	pollers;
	shutdownHook;
	shutdownFlag;
	strategy;
	replayWindow;
	ended;
	constructor(pubsub, subscribers, subscription, pollers, shutdownHook, shutdownFlag, strategy, replayWindow, ended) {
		this.pubsub = pubsub;
		this.subscribers = subscribers;
		this.subscription = subscription;
		this.pollers = pollers;
		this.shutdownHook = shutdownHook;
		this.shutdownFlag = shutdownFlag;
		this.strategy = strategy;
		this.replayWindow = replayWindow;
		this.ended = ended;
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
var PubSubImpl = class {
	[TypeId$4] = { _A: identity };
	pubsub;
	subscribers;
	scope;
	shutdownHook;
	shutdownFlag;
	strategy;
	ended;
	constructor(pubsub, subscribers, scope, shutdownHook, shutdownFlag, strategy, ended) {
		this.pubsub = pubsub;
		this.subscribers = subscribers;
		this.scope = scope;
		this.shutdownHook = shutdownHook;
		this.shutdownFlag = shutdownFlag;
		this.strategy = strategy;
		this.ended = ended;
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
const makePubSubUnsafe = (pubsub, subscribers, scope, shutdownHook, shutdownFlag, strategy, ended) => new PubSubImpl(pubsub, subscribers, scope, shutdownHook, shutdownFlag, strategy, ended);
/**
* Represents the dropping strategy for bounded `PubSub` values.
*
* **When to use**
*
* Use to keep publishers fast by dropping new messages when the `PubSub` is at
* capacity.
*
* **Details**
*
* A publish that arrives while the `PubSub` is full is dropped instead of
* waiting for capacity.
*
* **Gotchas**
*
* Subscribers may miss messages published while they are subscribed.
*
* **Example** (Applying a dropping strategy)
*
* ```ts import.meta.vitest
* import { Effect, PubSub } from "effect"
*
* const program = Effect.scoped(Effect.gen(function*() {
*   // Explicitly create a PubSub with a dropping strategy
*   const pubsub = yield* PubSub.make<string>({
*     atomicPubSub: () => PubSub.makeAtomicBounded(2),
*     strategy: () => new PubSub.DroppingStrategy()
*   })
*
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Fill the PubSub
*   const pub1 = yield* PubSub.publish(pubsub, "msg1") // true
*   const pub2 = yield* PubSub.publish(pubsub, "msg2") // true
*   const pub3 = yield* PubSub.publish(pubsub, "msg3") // false (dropped)
*
*   // Subscribers will only see the first two messages
*   const messages = yield* PubSub.takeAll(subscription)
*   return { published: [pub1, pub2, pub3], messages }
* }))
*
* const actual = await Effect.runPromise(program)
* actual // => { published: [true, true, false], messages: ["msg1", "msg2"] }
* ```
*
* @stability stable
* @category models
* @since 4.0.0
*/
var DroppingStrategy = class {
	get shutdown() {
		return void_$1;
	}
	handleSurplus(_pubsub, _subscribers, _elements, _isShutdown) {
		return succeed$2(false);
	}
	onPubSubEmptySpaceUnsafe(_pubsub, _subscribers) {}
	completePollersUnsafe(pubsub, subscribers, subscription, pollers) {
		return strategyCompletePollersUnsafe(this, pubsub, subscribers, subscription, pollers);
	}
	completeSubscribersUnsafe(pubsub, subscribers) {
		return strategyCompleteSubscribersUnsafe(this, pubsub, subscribers);
	}
};
const strategyCompletePollersUnsafe = (strategy, pubsub, subscribers, subscription, pollers) => {
	let keepPolling = true;
	while (keepPolling && !subscription.isEmpty()) {
		const poller = take$1(pollers);
		if (poller === Empty) {
			removeSubscribers(subscribers, subscription, pollers);
			if (pollers.length === 0) keepPolling = false;
			else addSubscribers(subscribers, subscription, pollers);
		} else {
			const pollResult = subscription.poll();
			if (pollResult === Empty) prepend(pollers, poller);
			else {
				doneUnsafe(poller, succeed$3(pollResult));
				strategy.onPubSubEmptySpaceUnsafe(pubsub, subscribers);
			}
		}
	}
};
const strategyCompleteSubscribersUnsafe = (strategy, pubsub, subscribers) => {
	for (const [subscription, pollersSet] of subscribers) for (const pollers of pollersSet) strategy.completePollersUnsafe(pubsub, subscribers, subscription, pollers);
};
var ReplayBuffer = class {
	capacity;
	head = {
		value: AbsentValue,
		index: 0,
		next: null
	};
	tail = this.head;
	slideValues = [];
	size = 0;
	index = 0;
	publisherIndex = 0;
	constructor(capacity) {
		this.capacity = capacity;
	}
	slide(value, publisherIndex) {
		this.slideValues[this.index % this.capacity] = {
			value,
			index: publisherIndex
		};
		this.index++;
	}
	offer(a) {
		const index = this.publisherIndex++;
		this.tail.value = a;
		this.tail.index = index;
		this.tail.next = {
			value: AbsentValue,
			index: 0,
			next: null
		};
		this.tail = this.tail.next;
		if (this.size === this.capacity) {
			const dropped = this.head;
			this.head = dropped.next;
			dropped.next = null;
			dropped.value = AbsentValue;
		} else this.size += 1;
		return index;
	}
	offerAll(as) {
		for (const a of as) this.offer(a);
	}
};
var ReplayWindowImpl = class {
	buffer;
	values;
	index = 0;
	remaining;
	slideIndex;
	newestIndex = -1;
	constructor(buffer) {
		this.buffer = buffer;
		this.remaining = buffer.size;
		this.slideIndex = buffer.index;
		this.values = new Array(this.remaining);
		let node = buffer.head;
		for (let i = 0; i < this.remaining; i++) {
			this.values[i] = node.value;
			this.newestIndex = node.index;
			node = node.next;
		}
	}
	close() {
		this.values.length = 0;
		this.remaining = 0;
	}
	sync() {
		const slides = this.buffer.index - this.slideIndex;
		if (slides === 0 || this.remaining === 0) return;
		const count = Math.min(slides, this.buffer.capacity);
		const start = this.buffer.index - count;
		for (let i = 0; i < count; i++) {
			const entry = this.buffer.slideValues[(start + i) % this.buffer.capacity];
			if (entry.index > this.newestIndex) {
				this.index = (this.index + 1) % this.values.length;
				this.values[(this.index + this.remaining - 1) % this.values.length] = entry.value;
				this.newestIndex = entry.index;
			}
		}
		this.slideIndex = this.buffer.index;
	}
	take() {
		if (this.remaining === 0) return;
		this.sync();
		const value = this.values[this.index];
		this.values[this.index] = AbsentValue;
		this.index = (this.index + 1) % this.values.length;
		this.remaining--;
		if (this.remaining === 0) this.close();
		return value;
	}
	takeN(n) {
		n = normalize(n);
		const len = Math.min(n, this.remaining);
		const items = new Array(len);
		for (let i = 0; i < len; i++) items[i] = this.take();
		return items;
	}
	takeAll() {
		return this.takeN(this.remaining);
	}
};
const emptyReplayWindow = {
	remaining: 0,
	take: () => void 0,
	takeN: () => [],
	takeAll: () => [],
	close: () => void 0
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Channel.js
/**
* Provides low-level building blocks for streaming data through Effect.
*
* A `Channel` can read input elements, write output elements, fail with a typed
* error, and finish with a typed result while managing resources safely.
* Streams and sinks are built on channels, so most application code uses those
* higher-level modules instead. This module is useful when implementing stream
* operators or specialized streaming workflows.
*
* Every channel runs in a scope supplied by its consumer, called the channel
* scope. The run functions create that scope and close it before they return,
* however the channel ends: completion, failure, defect, an early stop by a
* downstream operator, or interruption. `toPull` and `toPullScoped` use the
* scope they are given and leave closing it to its owner. Operators that run
* inner channels, such as `flatMap` and `concat`, may give each inner channel
* a child scope that closes sooner.
*
* `acquireUseRelease`, `ensuring`, `onExit`, and `scoped` finalize when their
* channel ends on its own (completion, failure, or defect), before downstream
* observes that end. `callback`, `callbackArray`, `unwrap`, and
* `acquireRelease` register finalizers in the channel scope, so they run when
* that scope closes. A channel that is abandoned because a downstream operator
* stopped pulling from it is finalized no later than when its channel scope
* closes. Under `toPull`, that can be after the pull has returned its final
* result, so close the scope to release what the channel still holds.
*
* @stability stable
* @since 2.0.0
*/
/**
* Runtime identifier stored on `Channel` values and used by `isChannel` to
* recognize them.
*
* @stability stable
* @category type IDs
* @since 4.0.0
*/
const TypeId$3 = "~effect/Channel";
/**
* Checks whether a value is a `Channel`.
*
* **Example** (Checking for channels)
*
* ```ts import.meta.vitest
* import { Channel } from "effect"
*
* const channel = Channel.succeed(42)
* Channel.isChannel(channel) // => true
* Channel.isChannel("not a channel") // => false
* ```
*
* @stability stable
* @category guards
* @since 3.5.4
*/
const isChannel = (u) => hasProperty(u, TypeId$3);
const ChannelProto = {
	[TypeId$3]: {
		_Env: identity,
		_InErr: identity,
		_InElem: identity,
		_OutErr: identity,
		_OutElem: identity
	},
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Creates a `Channel` from a transformation function that operates on upstream pulls.
*
* **Example** (Creating channels from transforms)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.fromTransform((upstream, scope) =>
*   Effect.succeed(upstream)
* )
* await Effect.runPromise(Channel.runCollect(channel)) // => []
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromTransform = (transform) => {
	const self = Object.create(ChannelProto);
	self.transform = (upstream, scope) => catchCause$1(transform(upstream, scope), (cause) => succeed$2(failCause$2(cause)));
	return self;
};
/**
* Transforms a Channel by applying a function to its Pull implementation.
*
* **Example** (Transforming pull behavior)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Transform a channel by modifying its pull behavior
* const originalChannel = Channel.fromIterable([1, 2, 3])
*
* const transformedChannel = Channel.transformPull(
*   originalChannel,
*   (pull, scope) =>
*     Effect.succeed(
*       Effect.map(pull, (value) => value * 2)
*     )
* )
* await Effect.runPromise(Channel.runCollect(transformedChannel)) // => [2, 4, 6]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const transformPull$1 = (self, f) => fromTransform((upstream, scope) => flatMap$2(toTransform(self)(upstream, scope), (pull) => f(pull, scope)));
/**
* Creates a `Channel` from an `Effect` that produces a `Pull`.
*
* **Example** (Creating channels from pulls)
*
* ```ts import.meta.vitest
* import { Cause, Channel, Effect } from "effect"
*
* const channel = Channel.fromPull(Effect.sync(() => {
*   let emitted = false
*   return Effect.suspend(() => {
*     if (emitted) return Cause.done()
*     emitted = true
*     return Effect.succeed(42)
*   })
* }))
* await Effect.runPromise(Channel.runCollect(channel)) // => [42]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromPull$1 = (effect) => fromTransform((_, __) => effect);
/**
* Creates a `Channel` from a transformation function that operates on upstream
* pulls, but also provides a forked scope that closes when the resulting
* Channel completes.
*
* **When to use**
*
* Use when building channels that require scoped resource lifecycle management,
* providing both the channel scope and a forked scope that automatically closes
* when the channel completes.
*
* @see {@link fromTransform} for a simpler transformation without a forked scope
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromTransformBracket = (f) => fromTransform(fnUntraced(function* (upstream, scope) {
	const closableScope = forkUnsafe(scope);
	const onCause = (cause) => close(closableScope, doneExitFromCause(cause));
	const pull = yield* onError(f(upstream, scope, closableScope), onCause);
	return onError(pull, onCause);
}));
/**
* Converts a `Channel` back to its underlying transformation function.
*
* **Example** (Extracting channel transforms)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.succeed(42)
* const transform = Channel.toTransform(channel)
* typeof transform // => "function"
* Effect.runSync(Channel.runCollect(channel)) // => [42]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const toTransform = (channel) => channel.transform;
/**
* The default chunk size used by channels for batching operations.
*
* **Example** (Reading the default chunk size)
*
* ```ts import.meta.vitest
* import { Channel } from "effect"
*
* Channel.DefaultChunkSize // => 4096
* ```
*
* @stability stable
* @category constants
* @since 4.0.0
*/
const DefaultChunkSize = 4096;
const asyncQueue = (scope, f, options) => make$7({
	capacity: options?.bufferSize,
	strategy: options?.strategy
}).pipe(tap((queue) => addFinalizer(scope, shutdown(queue))), tap((queue) => provide(f(queue), scope).pipe(catchCause$1((cause) => failCause$1(queue, cause)), forkIn(scope, { startImmediately: true }))));
/**
* Creates a `Channel` that interacts with a callback function using a queue, emitting arrays.
*
* **Details**
*
* The callback effect runs in the channel scope. Finalizers it registers, for
* example with `Effect.acquireRelease`, run when that scope closes, not when
* the queue ends.
*
* **Example** (Creating array channels from callbacks)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Queue } from "effect"
*
* const channel = Channel.callbackArray<number>(Effect.fn(function*(queue) {
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*   yield* Queue.end(queue)
* }))
* await Effect.runPromise(Channel.runCollect(channel)) // => [[1, 2]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const callbackArray = (f, options) => fromTransform((_, scope) => map$3(asyncQueue(scope, f, options), takeAll$1));
/**
* Creates a `Channel` that lazily evaluates to another channel.
*
* **Example** (Suspending channel creation)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.suspend(() => Channel.succeed(42))
* Effect.runSync(Channel.runCollect(channel)) // => [42]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const suspend$1 = (evaluate) => fromTransform((upstream, scope) => suspend$3(() => toTransform(evaluate())(upstream, scope)));
/**
* Creates a `Channel` from an iterator.
*
* **Example** (Creating channels from iterators)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const numbers = [1, 2, 3, 4, 5]
* const channel = Channel.fromIterator(() => numbers[Symbol.iterator]())
* Effect.runSync(Channel.runCollect(channel)) // => [1, 2, 3, 4, 5]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromIterator = (iterator) => fromPull$1(sync$1(() => {
	const iter = iterator();
	return suspend$3(() => {
		const state = iter.next();
		return state.done ? done(state.value) : succeed$2(state.value);
	});
}));
/**
* Creates a `Channel` from an iterator that emits arrays of elements.
*
* **Details**
*
* Finite fractional `chunkSize` values are rounded down. `NaN` and non-positive
* values are treated as `1` so every successful pull emits a non-empty array.
*
* **Example** (Batching iterator output)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Create a channel from a simple iterator
* const numberIterator = (): Iterator<number, string> => {
*   let count = 0
*   return {
*     next: () => {
*       if (count < 3) {
*         return { value: count++, done: false }
*       }
*       return { value: "finished", done: true }
*     }
*   }
* }
*
* const channel = Channel.fromIteratorArray(() => numberIterator(), 2)
* Effect.runSync(Channel.runCollect(channel)) // => [[0, 1], [2]]
* ```
*
* **Example** (Batching generator output)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Create channel from a generator function
* function* fibonacci(): Generator<number, void, unknown> {
*   let a = 0, b = 1
*   for (let i = 0; i < 5; i++) {
*     yield a
*     ;[a, b] = [b, a + b]
*   }
* }
*
* const fibChannel = Channel.fromIteratorArray(() => fibonacci(), 3)
* Effect.runSync(Channel.runCollect(fibChannel)) // => [[0, 1, 1], [2, 3]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromIteratorArray = (iterator, chunkSize = DefaultChunkSize) => {
	const size = normalizeNonEmpty(chunkSize);
	return fromPull$1(sync$1(() => {
		const iter = iterator();
		let done$12 = none();
		return suspend$3(() => {
			if (done$12._tag === "Some") return done(done$12.value);
			const buffer = [];
			while (buffer.length < size) {
				const state = iter.next();
				if (state.done) {
					if (buffer.length === 0) return done(state.value);
					done$12 = some(state.value);
					break;
				}
				buffer.push(state.value);
			}
			return succeed$2(buffer);
		});
	}));
};
/**
* Creates a `Channel` that emits arrays of elements from an iterable.
*
* **Details**
*
* Finite fractional `chunkSize` values are rounded down. `NaN` and non-positive
* values are treated as `1`.
*
* **Example** (Batching iterable output)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const numbers = [1, 2, 3, 4, 5]
* const channel = Channel.fromIterableArray(numbers, 4)
* Effect.runSync(Channel.runCollect(channel)) // => [[1, 2, 3, 4], [5]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromIterableArray = (iterable, chunkSize = DefaultChunkSize) => fromIteratorArray(() => iterable[Symbol.iterator](), chunkSize);
/**
* Creates a `Channel` that emits a single value and then ends.
*
* **Example** (Creating channels that succeed)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.succeed(42)
* Effect.runSync(Channel.runCollect(channel)) // => [42]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const succeed = (value) => fromEffect$1(succeed$2(value));
/**
* Represents a `Channel` that emits no elements.
*
* **Example** (Creating empty channels)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Create an empty channel
* const emptyChannel = Channel.empty
*
* // Use empty channel in composition
* const combined = Channel.concatWith(emptyChannel, () => Channel.succeed(42))
* // Will immediately provide the second channel's output
*
* // Empty channel can be used as a no-op in conditional logic
* const conditionalChannel = (shouldEmit: boolean) =>
*   shouldEmit ? Channel.succeed("data") : Channel.empty
*
* Effect.runSync(Channel.runCollect(conditionalChannel(true))) // => ["data"]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const empty$1 = /*#__PURE__*/ fromPull$1(/*#__PURE__*/ succeed$2(/*#__PURE__*/ done()));
/**
* Constructs a channel that fails immediately with the specified error.
*
* **Example** (Failing with an error)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Exit } from "effect"
*
* const failedChannel = Channel.fail("Something went wrong")
* Effect.runSync(Effect.exit(Channel.runCollect(failedChannel))) // => Exit.fail("Something went wrong")
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fail$1 = (error) => fromPull$1(succeed$2(fail$2(error)));
/**
* Constructs a channel that fails immediately with the specified `Cause`.
*
* **When to use**
*
* Use when the channel failure must preserve a full `Cause`, such as defects,
* interruptions, or combined failures.
*
* **Example** (Failing with causes)
*
* ```ts import.meta.vitest
* import { Cause, Channel, Effect, Exit } from "effect"
*
* const simpleCause = Cause.fail("Simple error")
* const failedChannel = Channel.failCause(simpleCause)
* Effect.runSync(Effect.exit(Channel.runCollect(failedChannel))) // => Exit.failCause(simpleCause)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const failCause = (cause) => fromPull$1(failCause$2(cause));
/**
* Constructs a channel that fails immediately with the specified defect.
*
* **Example** (Dying with defects)
*
* ```ts import.meta.vitest
* import { Cause, Channel, Effect, Exit } from "effect"
*
* const defect = "Unrecoverable error"
* const diedChannel = Channel.die(defect)
* Effect.runSync(Effect.exit(Channel.runCollect(diedChannel))) // => Exit.failCause(Cause.die(defect))
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const die$1 = (defect) => failCause(die$2(defect));
/**
* Uses an effect to write a single value to the channel.
*
* **Example** (Creating channels from effects)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const successChannel = Channel.fromEffect(
*   Effect.succeed("Hello from effect!")
* )
* Effect.runSync(Channel.runCollect(successChannel)) // => ["Hello from effect!"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromEffect$1 = (effect) => fromPull$1(sync$1(() => {
	let done$10 = false;
	return suspend$3(() => {
		if (done$10) return done();
		done$10 = true;
		return effect;
	});
}));
/**
* Uses an effect and discards its result.
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromEffectDrain$1 = (effect) => fromPull$1(flatMap$2(effect, () => done()));
/**
* Creates a channel from a queue that emits arrays of elements.
*
* **Example** (Creating batched channels from queues)
*
* ```ts import.meta.vitest
* import { Cause, Channel, Effect, Queue } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.bounded<number, Cause.Done>(4)
*   yield* Queue.offerAll(queue, [1, 2, 3, 4])
*   yield* Queue.end(queue)
*   const arrayChannel = Channel.fromQueueArray(queue)
*   return yield* Channel.runCollect(arrayChannel)
* })
* await Effect.runPromise(program) // => [[1, 2, 3, 4]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromQueueArray = (queue) => fromPull$1(succeed$2(takeAll$1(queue)));
/**
* Creates a channel from a PubSub subscription that outputs arrays of values.
*
* **Details**
*
* This constructor creates a channel that reads from a PubSub subscription and outputs
* arrays of values in chunks. It's useful when you want to process multiple values at once
* for better performance.
*
* **Example** (Batching subscription values)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect, Option, PubSub } from "effect"
*
* class StreamError extends Data.TaggedError("StreamError")<{
*   readonly message: string
* }> {}
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<number>(16)
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Create a channel that reads arrays of values
*   const channel = Channel.fromSubscriptionArray(subscription)
*
*   // Publish some values
*   yield* PubSub.publish(pubsub, 1)
*   yield* PubSub.publish(pubsub, 2)
*   yield* PubSub.publish(pubsub, 3)
*   yield* PubSub.publish(pubsub, 4)
*
*   // The channel will output arrays like [1, 2, 3] and [4]
*   return channel
* })
* const result = Effect.scoped(Effect.flatMap(program, Channel.runHead))
* await Effect.runPromise(result) // => Option.some([1, 2, 3, 4])
* ```
*
* **Example** (Processing subscription values in batches)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect, Option, PubSub } from "effect"
*
* class BatchProcessingError extends Data.TaggedError("BatchProcessingError")<{
*   readonly reason: string
* }> {}
*
* const batchProcessor = Effect.gen(function*() {
*   const pubsub = yield* PubSub.bounded<string>(32)
*   const subscription = yield* PubSub.subscribe(pubsub)
*
*   // Create a channel that processes items in batches
*   const batchChannel = Channel.fromSubscriptionArray(subscription)
*
*   // Transform to process each batch
*   const processedChannel = Channel.map(batchChannel, (batch) =>
*     batch.map((item) => item.toUpperCase())
*   )
*
*   yield* PubSub.publishAll(pubsub, ["one", "two"])
*   return processedChannel
* })
* const batch = Effect.scoped(Effect.flatMap(batchProcessor, Channel.runHead))
* await Effect.runPromise(batch) // => Option.some(["ONE", "TWO"])
* ```
*
* **Example** (Aggregating subscription metrics)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Option, PubSub } from "effect"
*
* const metricsAggregator = Effect.gen(function*() {
*   const metricsPubSub = yield* PubSub.bounded<
*     { timestamp: number; value: number }
*   >(100)
*   const subscription = yield* PubSub.subscribe(metricsPubSub)
*
*   // Create a channel that collects metrics in chunks
*   const metricsChannel = Channel.fromSubscriptionArray(subscription)
*
*   // Transform to calculate aggregate statistics
*   const aggregatedChannel = Channel.map(metricsChannel, (metrics) => {
*     const values = metrics.map((m) => m.value)
*     const sum = values.reduce((a, b) => a + b, 0)
*     const avg = sum / values.length
*     const min = Math.min(...values)
*     const max = Math.max(...values)
*
*     return {
*       count: values.length,
*       sum,
*       average: avg,
*       min,
*       max,
*       firstTimestamp: Math.min(...metrics.map((m) => m.timestamp)),
*       lastTimestamp: Math.max(...metrics.map((m) => m.timestamp))
*     }
*   })
*
*   yield* PubSub.publish(metricsPubSub, { timestamp: 1, value: 10 })
*   return aggregatedChannel
* })
* const metric = Effect.scoped(Effect.flatMap(metricsAggregator, Channel.runHead))
* const result = await Effect.runPromise(metric)
* Option.map(result, ({ count, sum, average, min, max }) => ({ count, sum, average, min, max })) // => Option.some({ count: 1, sum: 10, average: 10, min: 10, max: 10 })
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromSubscriptionArray = (subscription) => fromPull$1(succeed$2(onInterrupt(takeAll(subscription), () => done())));
/**
* Creates a channel from a PubSub that outputs arrays of values.
*
* **Details**
*
* This constructor creates a channel that reads from a PubSub by automatically
* subscribing to it and collecting values into arrays. The channel outputs
* arrays of values in chunks, making it ideal for batch processing scenarios.
*
* **Example** (Batching PubSub values)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect, Option, PubSub } from "effect"
*
* class BatchError extends Data.TaggedError("BatchError")<{
*   readonly message: string
* }> {}
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.unbounded<number>({ replay: 4 })
*
*   // Create a channel that reads arrays of values
*   const channel = Channel.fromPubSubArray(pubsub)
*
*   // Publish some values
*   yield* PubSub.publish(pubsub, 1)
*   yield* PubSub.publish(pubsub, 2)
*   yield* PubSub.publish(pubsub, 3)
*   yield* PubSub.publish(pubsub, 4)
*
*   // The channel will output arrays like [1, 2, 3] and [4]
*   return channel
* })
* const result = Effect.scoped(Effect.flatMap(program, Channel.runHead))
* await Effect.runPromise(result) // => Option.some([1, 2, 3, 4])
* ```
*
* **Example** (Processing PubSub orders in batches)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Option, PubSub } from "effect"
*
* interface Order {
*   readonly id: string
*   readonly customerId: string
*   readonly items: ReadonlyArray<string>
*   readonly total: number
*   readonly submittedAt: number
* }
*
* const orderBatchProcessor = Effect.gen(function*() {
*   const orderPubSub = yield* PubSub.unbounded<Order>({ replay: 1 })
*
*   // Create a channel that processes orders in batches
*   const orderChannel = Channel.fromPubSubArray(orderPubSub)
*
*   // Transform to process each batch of orders
*   const processedChannel = Channel.map(orderChannel, (orderBatch) => {
*     const totalRevenue = orderBatch.reduce((sum, order) => sum + order.total, 0)
*     const customerCount = new Set(orderBatch.map((order) =>
*       order.customerId
*     )).size
*
*     return {
*       batchSize: orderBatch.length,
*       totalRevenue,
*       uniqueCustomers: customerCount,
*       firstSubmittedAt: Math.min(...orderBatch.map((order) => order.submittedAt)),
*       orders: orderBatch
*     }
*   })
*
*   yield* PubSub.publish(orderPubSub, {
*     id: "1", customerId: "a", items: ["book"], total: 10, submittedAt: 1
*   })
*   return processedChannel
* })
* const order = Effect.scoped(Effect.flatMap(orderBatchProcessor, Channel.runHead))
* const result = await Effect.runPromise(order)
* Option.map(result, (batch) => [batch.batchSize, batch.totalRevenue, batch.uniqueCustomers]) // => Option.some([1, 10, 1])
* ```
*
* **Example** (Processing PubSub logs in batches)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Option, PubSub } from "effect"
*
* interface LogEntry {
*   readonly timestamp: number
*   readonly level: "info" | "warn" | "error"
*   readonly message: string
*   readonly source: string
* }
*
* const logAggregator = Effect.gen(function*() {
*   const logPubSub = yield* PubSub.unbounded<LogEntry>({ replay: 1 })
*
*   // Create a channel that collects logs in batches
*   const logChannel = Channel.fromPubSubArray(logPubSub)
*
*   // Transform to analyze log batches
*   const analysisChannel = Channel.map(logChannel, (logBatch) => {
*     const errorCount = logBatch.filter((log) => log.level === "error").length
*     const warnCount = logBatch.filter((log) => log.level === "warn").length
*     const infoCount = logBatch.filter((log) => log.level === "info").length
*
*     const timeRange = {
*       start: Math.min(...logBatch.map((log) => log.timestamp)),
*       end: Math.max(...logBatch.map((log) => log.timestamp))
*     }
*
*     return {
*       batchId: `${timeRange.start}-${timeRange.end}`,
*       totalEntries: logBatch.length,
*       errorCount,
*       warnCount,
*       infoCount,
*       timeRange,
*       sources: [...new Set(logBatch.map((log) => log.source))]
*     }
*   })
*
*   yield* PubSub.publish(logPubSub, {
*     timestamp: 1,
*     level: "info",
*     message: "ready",
*     source: "app"
*   } satisfies LogEntry)
*   return analysisChannel
* })
* const log = Effect.scoped(Effect.flatMap(logAggregator, Channel.runHead))
* const result = await Effect.runPromise(log)
* Option.map(result, (batch) => [batch.batchId, batch.totalEntries, batch.infoCount]) // => Option.some(["1-1", 1, 1])
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromPubSubArray = (pubsub) => unwrap$1(map$3(subscribe(pubsub), fromSubscriptionArray));
/**
* Creates a channel from a lazily supplied Web `ReadableStream`.
*
* **Details**
*
* Read failures are mapped with `onError`. Finalization cancels the reader and
* releases its lock, or only releases the lock when `releaseLockOnEnd` is set.
* A rejected cancel hook becomes a defect.
*
* **Example** (Reading from a Web stream)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.fromReadableStream({
*   evaluate: () => new ReadableStream({
*     start(controller) {
*       controller.enqueue(1)
*       controller.close()
*     }
*   }),
*   onError: (cause) => new Error(String(cause))
* })
*
* await Effect.runPromise(Channel.runCollect(channel)) // => [[1]]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromReadableStream$1 = (options) => fromTransform((_, scope) => readableStreamToPullUnsafe({
	scope,
	readable: options.evaluate(),
	onError: options.onError,
	releaseLockOnEnd: options.releaseLockOnEnd
}));
const readableStreamToPullUnsafe = (options) => {
	const reader = options.readable.getReader();
	const exit = options.exit ?? make$4(void 0);
	const pull = suspend$3(() => {
		if (exit.current) return exit.current;
		return matchCauseEffect(tryPromise({
			try: () => reader.read(),
			catch: options.onError
		}), {
			onFailure: (cause) => exit.current ?? failCause$2(cause),
			onSuccess: ({ done: done$13, value }) => {
				if (exit.current) return exit.current;
				return done$13 ? done() : succeed$2(of(value));
			}
		});
	});
	return as(addFinalizer(options.scope, options.releaseLockOnEnd ? sync$1(() => reader.releaseLock()) : promise(() => reader.cancel().catch((error) => reader.closed.then(() => Promise.reject(error), constVoid))).pipe(ensuring$2(sync$1(() => reader.releaseLock())))), pull);
};
/**
* Maps the output of this channel using the specified function.
*
* **Example** (Mapping channel output)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class TransformError extends Data.TaggedError("TransformError")<{
*   readonly reason: string
* }> {}
*
* // Basic mapping of channel values
* const numbersChannel = Channel.fromIterable([1, 2, 3, 4, 5])
* const doubledChannel = Channel.map(numbersChannel, (n) => n * 2)
* Effect.runSync(Channel.runCollect(doubledChannel)) // => [2, 4, 6, 8, 10]
*
* // Transform string data
* const wordsChannel = Channel.fromIterable(["hello", "world", "effect"])
* const upperCaseChannel = Channel.map(wordsChannel, (word) => word.toUpperCase())
* Effect.runSync(Channel.runCollect(upperCaseChannel)) // => ["HELLO", "WORLD", "EFFECT"]
*
* // Complex object transformation
* type User = { id: number; name: string }
* type UserDisplay = { displayName: string; isActive: boolean }
*
* const usersChannel = Channel.fromIterable([
*   { id: 1, name: "Alice" },
*   { id: 2, name: "Bob" }
* ])
* const displayChannel = Channel.map(usersChannel, (user): UserDisplay => ({
*   displayName: `User: ${user.name}`,
*   isActive: true
* }))
* Effect.runSync(Channel.runCollect(displayChannel)) // => [{ displayName: "User: Alice", isActive: true }, { displayName: "User: Bob", isActive: true }]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const map$2 = /*#__PURE__*/ dual(2, (self, f) => transformPull$1(self, (pull) => sync$1(() => {
	let i = 0;
	return map$3(pull, (o) => f(o, i++));
})));
/**
* Maps the done value of this channel using the specified function.
*
* @stability stable
* @category sequencing
* @since 4.0.0
*/
const mapDone = /*#__PURE__*/ dual(2, (self, f) => mapDoneEffect(self, (o) => succeed$2(f(o))));
/**
* Maps the done value of this channel using the specified effectful function.
*
* **When to use**
*
* Use when the terminal done value transformation needs services or can fail,
* while emitted elements should pass through unchanged.
*
* @stability stable
* @category sequencing
* @since 4.0.0
*/
const mapDoneEffect = /*#__PURE__*/ dual(2, (self, f) => transformPull$1(self, (pull) => succeed$2(catchDone(pull, (done$8) => flatMap$2(f(done$8), done)))));
const concurrencyIsSequential = (concurrency) => concurrency === void 0 || concurrency !== "unbounded" && concurrency <= 1;
/**
* Maps each output element with an effectful function, preserving the source
* channel's done value.
*
* **When to use**
*
* Use when transforming each channel output needs an Effect, service
* dependency, failure channel, or configured concurrency.
*
* **Details**
*
* The mapping function receives the output element and its zero-based index.
* By default elements are mapped sequentially. Use `options.concurrency` to
* map multiple elements concurrently, and `options.unordered` to allow
* concurrently mapped outputs to be emitted as soon as they complete.
*
* **Example** (Mapping channel output with effects)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const numbersChannel = Channel.fromIterable([1, 2, 3, 4, 5])
* const processedChannel = Channel.mapEffect(
*   numbersChannel,
*   (n) => Effect.succeed(n * n)
* )
* await Effect.runPromise(Channel.runCollect(processedChannel)) // => [1, 4, 9, 16, 25]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const mapEffect$1 = /*#__PURE__*/ dual((args) => isChannel(args[0]), (self, f, options) => concurrencyIsSequential(options?.concurrency) ? mapEffectSequential(self, f) : mapEffectConcurrent(self, f, options));
const mapEffectSequential = (self, f) => fromTransform((upstream, scope) => {
	let i = 0;
	return map$3(toTransform(self)(upstream, scope), flatMap$2((o) => f(o, i++)));
});
const mapEffectConcurrent = (self, f, options) => fromTransformBracket(fnUntraced(function* (upstream, scope, forkedScope) {
	let i = 0;
	const pull = yield* toTransform(self)(upstream, scope);
	const concurrencyN = options.concurrency === "unbounded" ? Number.MAX_SAFE_INTEGER : Math.min(options.concurrency, Number.MAX_SAFE_INTEGER);
	const queue = yield* bounded(0);
	yield* addFinalizer(forkedScope, shutdown(queue));
	const runFork = runForkWith(yield* context());
	const trackFiber = runIn(forkedScope);
	if (options.unordered) {
		const semaphore = makeUnsafe(concurrencyN);
		const release = constant(semaphore.release(1));
		const handle = matchCauseEffect({
			onFailure: (cause) => flatMap$2(failCause$1(queue, cause), release),
			onSuccess: (value) => flatMap$2(offer(queue, value), release)
		});
		yield* semaphore.take(1).pipe(flatMap$2(() => pull), flatMap$2((value) => {
			const index = i++;
			trackFiber(runFork(handle(suspend$3(() => f(value, index)))));
			return void_$1;
		}), forever({ disableYield: true }), catchCause$1((cause) => semaphore.withPermits(concurrencyN - 1)(failCause$1(queue, cause))), forkIn(forkedScope));
	} else {
		const effects = yield* bounded(concurrencyN - 2);
		yield* addFinalizer(forkedScope, shutdown(effects));
		yield* take(effects).pipe(flatten$1, flatMap$2((value) => offer(queue, value)), forever({ disableYield: true }), catchCause$1((cause) => failCause$1(queue, cause)), forkIn(forkedScope));
		let errorCause;
		const onExit = (exit) => {
			if (exit._tag === "Success") return;
			errorCause = exit.cause;
			failCauseUnsafe(queue, exit.cause);
		};
		yield* pull.pipe(flatMap$2((value) => {
			if (errorCause) return failCause$2(errorCause);
			const index = i++;
			const fiber = runFork(suspend$3(() => f(value, index)));
			trackFiber(fiber);
			fiber.addObserver(onExit);
			return offer(effects, join(fiber));
		}), forever({ disableYield: true }), catchCause$1((cause) => offer(effects, failCause$3(cause)).pipe(andThen$1(failCause$1(effects, cause)))), forkIn(forkedScope));
	}
	return take(queue);
}));
/**
* Maps each output element to a channel and flattens the child channel
* outputs.
*
* **Details**
*
* The source channel's done value is preserved. Child channel done values are
* used only for child-channel completion. By default child channels are run
* sequentially. Use `options.concurrency` and `options.bufferSize` to run child
* channels concurrently.
*
* **Example** (Flat mapping channel output)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class ProcessError extends Data.TaggedError("ProcessError")<{
*   readonly cause: string
* }> {}
*
* // Create a channel that outputs numbers
* const numberChannel = Channel.fromIterable([1, 2, 3])
*
* // FlatMap each number to create new channels
* const flatMappedChannel = Channel.flatMap(
*   numberChannel,
*   (n) =>
*     Channel.fromIterable(Array.from({ length: n }, (_, i) => `item-${n}-${i}`))
* )
*
* Effect.runSync(Channel.runCollect(flatMappedChannel)) // => ["item-1-0", "item-2-0", "item-2-1", "item-3-0", "item-3-1", "item-3-2"]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const flatMap = /*#__PURE__*/ dual((args) => isChannel(args[0]), (self, f, options) => concurrencyIsSequential(options?.concurrency) ? flatMapSequential(self, f) : flatMapConcurrent(self, f, options));
const flatMapSequential = (self, f) => fromTransform((upstream, scope) => map$3(toTransform(self)(upstream, scope), (pull) => {
	let childPull;
	let childScope;
	const makePull = flatMap$2(pull, (value) => {
		childScope ??= forkUnsafe(scope);
		return flatMapEager(toTransform(f(value))(upstream, childScope), (pull) => {
			childPull = catchHalt(pull);
			return childPull;
		});
	});
	const catchHalt = catchDone((_) => {
		childPull = void 0;
		if (childScope.state._tag === "Empty") return makePull;
		const close$2 = close(childScope, void_$2);
		childScope = void 0;
		return flatMap$2(close$2, () => makePull);
	});
	return suspend$3(() => childPull ?? makePull);
}));
const flatMapConcurrent = (self, f, options) => self.pipe(map$2(f), mergeAll(options));
/**
* Flattens a channel of channels.
*
* **Example** (Flattening nested channels)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class FlattenError extends Data.TaggedError("FlattenError")<{
*   readonly cause: string
* }> {}
*
* // Create a channel that outputs channels
* const nestedChannels = Channel.fromIterable([
*   Channel.fromIterable([1, 2]),
*   Channel.fromIterable([3, 4]),
*   Channel.fromIterable([5, 6])
* ])
*
* // Flatten the nested channels
* const flattenedChannel = Channel.flatten(nestedChannels)
*
* Effect.runSync(Channel.runCollect(flattenedChannel)) // => [1, 2, 3, 4, 5, 6]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const flatten = (channels) => flatMap(channels, identity);
/**
* Flattens a channel that outputs arrays into a channel that outputs individual elements.
*
* **Example** (Flattening arrays of channel output)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class FlattenError extends Data.TaggedError("FlattenError")<{
*   readonly message: string
* }> {}
*
* // Create a channel that outputs arrays
* const arrayChannel = Channel.fromIterable([
*   [1, 2, 3],
*   [4, 5],
*   [6, 7, 8, 9]
* ])
*
* // Flatten the arrays into individual elements
* const flattenedChannel = Channel.flattenArray(arrayChannel)
*
* Effect.runSync(Channel.runCollect(flattenedChannel)) // => [1, 2, 3, 4, 5, 6, 7, 8, 9]
* ```
*
* @stability stable
* @category transforming
* @since 4.0.0
*/
const flattenArray = (self) => transformPull$1(self, (pull) => {
	let array;
	let index = 0;
	const pump = suspend$3(function loop() {
		if (array === void 0) return flatMap$2(pull, (array_) => {
			switch (array_.length) {
				case 0: return loop();
				case 1: return succeed$2(array_[0]);
				default:
					array = array_;
					return succeed$2(array_[index++]);
			}
		});
		const next = array[index++];
		if (index >= array.length) {
			array = void 0;
			index = 0;
		}
		return succeed$2(next);
	});
	return succeed$2(pump);
});
/**
* Filters arrays of elements emitted by a channel, applying the filter
* to each element within the arrays and only emitting non-empty filtered arrays.
*
* **Example** (Filtering array output)
*
* ```ts import.meta.vitest
* import { Array, Channel, Effect } from "effect"
*
* const nonEmptyArrayPredicate = Array.isReadonlyArrayNonEmpty
*
* // Create a channel that outputs arrays of mixed data
* const arrayChannel = Channel.fromIterable([
*   Array.make(1, 2, 3, 4, 5),
*   Array.make(6, 7, 8, 9, 10),
*   Array.make(11, 12, 13, 14, 15)
* ]).pipe(Channel.filter(nonEmptyArrayPredicate))
*
* // Filter arrays to keep only even numbers
* const evenArraysChannel = Channel.filterArray(arrayChannel, (n) => n % 2 === 0)
* Effect.runSync(Channel.runCollect(evenArraysChannel)) // => [[2, 4], [6, 8, 10], [12, 14]]
* // Note: Only non-empty filtered arrays are emitted
*
* // Arrays that would become empty after filtering are discarded entirely
* const oddChannel = Channel.fromIterable([
*   Array.make(1, 3, 5),
*   Array.make(2, 4),
*   Array.make(7, 9)
* ]).pipe(Channel.filter(nonEmptyArrayPredicate))
* const filteredOddChannel = Channel.filterArray(oddChannel, (n) => n % 2 === 0)
* Effect.runSync(Channel.runCollect(filteredOddChannel)) // => [[2, 4]]
* ```
*
* @stability stable
* @category filtering
* @since 4.0.0
*/
const filterArray = /*#__PURE__*/ dual(2, (self, predicate) => transformPull$1(self, (pull) => succeed$2(flatMap$2(pull, function loop(arr) {
	const passes = [];
	for (let i = 0; i < arr.length; i++) if (predicate(arr[i])) passes.push(arr[i]);
	return isReadonlyArrayNonEmpty(passes) ? succeed$2(passes) : flatMap$2(pull, loop);
}))));
/**
* Maps over a channel statefully with an accumulator, where each element can produce multiple output values.
*
* **Example** (Mapping with accumulated state)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Create a channel with numbers
* const numbersChannel = Channel.fromIterable([1, 2, 3, 4])
*
* // Use mapAccum to create running sums and emit both current and sum
* const runningSum = Channel.mapAccum(
*   numbersChannel,
*   () => 0, // initial accumulator state
*   (sum, current) => {
*     const newSum = sum + current
*     // Return [newState, outputValues]
*     return [newSum, [current, newSum]] as const
*   }
* )
* // Using with Effect for async processing
* const asyncMapAccum = Channel.mapAccum(
*   numbersChannel,
*   () => "",
*   (acc, value) =>
*     Effect.gen(function*() {
*       const newAcc = acc + value.toString()
*       return [newAcc, [`${value}-processed`, newAcc]] as const
*     })
* )
* Effect.runSync(Channel.runCollect(runningSum)) // => [1, 1, 2, 3, 3, 6, 4, 10]
* Effect.runSync(Channel.runCollect(asyncMapAccum)) // => ["1-processed", "1", "2-processed", "12", "3-processed", "123", "4-processed", "1234"]
* ```
*
* @stability stable
* @category sequencing
* @since 4.0.0
*/
const mapAccum$1 = /*#__PURE__*/ dual((args) => isChannel(args[0]), (self, initial, f, options) => fromTransform((upstream, scope) => map$3(toTransform(self)(upstream, scope), (pull) => {
	let state = initial();
	let current;
	let index = 0;
	let cause;
	const pullNext = matchCauseEffect(pull, {
		onFailure(cause_) {
			cause = cause_;
			const b = options?.onHalt && options.onHalt(state);
			return b && b.length > 0 ? succeed$2([state, b]) : failCause$2(cause_);
		},
		onSuccess(a) {
			const b = f(state, a);
			return isArray(b) ? succeed$2(b) : b;
		}
	});
	return suspend$3(function loop() {
		if (current === void 0) {
			if (cause) return failCause$2(cause);
			return flatMap$2(pullNext, ([newState, values]) => {
				state = newState;
				if (values.length === 0) return loop();
				else if (values.length === 1) return succeed$2(values[0]);
				current = values;
				return loop();
			});
		}
		const next = current[index++];
		if (index >= current.length) {
			current = void 0;
			index = 0;
		}
		return succeed$2(next);
	});
})));
/**
* Catches any cause of failure from the channel and allows recovery by
* creating a new channel based on the caught cause.
*
* **Example** (Recovering from failure causes)
*
* ```ts import.meta.vitest
* import { Cause, Channel, Data, Effect } from "effect"
*
* class ProcessError extends Data.TaggedError("ProcessError")<{
*   readonly reason: string
* }> {}
*
* class RecoveryError extends Data.TaggedError("RecoveryError")<{
*   readonly message: string
* }> {}
*
* // Create a failing channel
* const failingChannel = Channel.fail(
*   new ProcessError({ reason: "network error" })
* )
*
* // Catch the cause and provide recovery
* const recoveredChannel = Channel.catchCause(failingChannel, (cause) => {
*   if (Cause.hasFails(cause)) {
*     return Channel.succeed("Recovered from failure")
*   }
*   return Channel.succeed("Recovered from interruption")
* })
*
* Effect.runSync(Channel.runCollect(recoveredChannel)) // => ["Recovered from failure"]
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const catchCause = /*#__PURE__*/ dual(2, (self, f) => fromTransform((upstream, scope) => {
	let forkedScope = forkUnsafe(scope);
	return map$3(toTransform(self)(upstream, forkedScope), (pull) => {
		let currentPull = pull.pipe(catchCause$1((cause) => {
			if (isDoneCause(cause)) return failCause$2(cause);
			const toClose = forkedScope;
			forkedScope = forkUnsafe(scope);
			return close(toClose, failCause$3(cause)).pipe(andThen$1(toTransform(f(cause))(upstream, forkedScope)), flatMap$2((childPull) => {
				currentPull = childPull;
				return childPull;
			}));
		}));
		return suspend$3(() => currentPull);
	});
}));
/**
* Recovers from channel failures whose full `Cause` is selected by a `Filter`.
*
* **When to use**
*
* Use when you need to recover a channel only from causes selected by a
* `Filter`, while giving the recovery both the selected value and the original
* `Cause`.
*
* **Details**
*
* When the filter succeeds, the recovery function receives the selected value
* and the original cause. When the filter fails, the returned channel fails
* with the residual cause produced by the filter.
*
* @see {@link catchCauseIf} for selecting causes with a predicate
* @see {@link catchFilter} for selecting typed errors with a `Filter`
* @see {@link catchCause} for recovering from every cause
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchCauseFilter = /*#__PURE__*/ dual(3, (self, filter, f) => catchCause(self, (cause) => {
	const result = filter(cause);
	return isFailure(result) ? failCause(result.failure) : f(result.success, cause);
}));
const catch_ = /*#__PURE__*/ dual(2, (self, f) => catchCauseFilter(self, findRecoverableError, (e) => f(e)));
/**
* Runs an effect when the channel fails with a typed error, then preserves the
* original channel failure.
*
* **Details**
*
* The effect is not run for normal channel completion. If the observer effect
* fails, that failure can fail the returned channel.
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const tapError$1 = /*#__PURE__*/ dual(2, (self, f) => transformPull$1(self, (pull) => succeed$2(tapError$2(pull, (err) => isDone(err) ? void_$1 : asVoid(f(err))))));
/**
* Recovers from typed channel errors that match a predicate or refinement.
*
* **When to use**
*
* Use to recover from typed channel errors when a predicate or refinement
* selects the failures that should switch to a recovery channel.
*
* **Details**
*
* Matching errors are handled by the recovery function. Non-matching errors
* are handled by `orElse` when provided. Without `orElse`, non-matching errors
* are re-failed.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* @see {@link catch_ catch} for recovering from every typed channel error
* @see {@link catchFilter} for selecting typed errors with a `Filter`
* @see {@link catchTag} for selecting tagged typed errors
* @see {@link catchCauseFilter} for selecting full causes with a `Filter`
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchIf$1 = /*#__PURE__*/ dual((args) => isChannel(args[0]), (self, predicate, f, orElse) => catch_(self, (err) => {
	return predicate(err) ? f(err) : orElse ? orElse(err) : fail$1(err);
}));
/**
* Transforms the typed errors of a channel using the specified function.
*
* **Details**
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const mapError$1 = /*#__PURE__*/ dual(2, (self, f) => transformPull$1(self, (pull) => succeed$2(mapError$2(pull, (err) => isDone(err) ? err : f(err)))));
/**
* Merges multiple channels with specified concurrency and buffering options.
*
* **When to use**
*
* Use when channel outputs are themselves channels and multiple inner channels
* should run with configured concurrency and buffering.
*
* **Example** (Merging nested channels)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class MergeAllError extends Data.TaggedError("MergeAllError")<{
*   readonly reason: string
* }> {}
*
* // Create channels that output other channels
* const nestedChannels = Channel.fromIterable([
*   Channel.fromIterable([1, 2]),
*   Channel.fromIterable([3, 4]),
*   Channel.fromIterable([5, 6])
* ])
*
* // Merge all channels with bounded concurrency
* const mergedChannel = Channel.mergeAll({
*   concurrency: 1,
*   bufferSize: 16
* })(nestedChannels)
*
* await Effect.runPromise(Channel.runCollect(mergedChannel)) // => [1, 2, 3, 4, 5, 6]
* ```
*
* @stability stable
* @category combining
* @since 2.0.0
*/
const mergeAll = /*#__PURE__*/ dual(2, (channels, { bufferSize = 16, concurrency, switch: switch_ = false }) => fromTransformBracket(fnUntraced(function* (upstream, scope, forkedScope) {
	const concurrencyN = concurrency === "unbounded" ? Number.MAX_SAFE_INTEGER : Math.max(1, concurrency);
	const semaphore = switch_ ? void 0 : makeUnsafe(concurrencyN);
	const doneLatch = yield* make$10(true);
	const fibers = /* @__PURE__ */ new Map();
	const queue = yield* bounded(bufferSize);
	yield* addFinalizer(forkedScope, shutdown(queue));
	const pull = yield* toTransform(channels)(upstream, scope);
	yield* gen(function* () {
		while (true) {
			let pullFiber;
			if (semaphore) {
				if (fibers.size < concurrencyN) yield* semaphore.take(1);
				else {
					pullFiber = yield* forkChild(pull);
					yield* raceFirst(semaphore.take(1), andThen$1(join(pullFiber), never));
				}
			}
			const channel = pullFiber === void 0 ? yield* pull : yield* join(pullFiber);
			const childScope = forkUnsafe(forkedScope);
			const childPull = yield* toTransform(channel)(upstream, childScope);
			while (fibers.size >= concurrencyN) {
				const [fiber, fiberScope] = headUnsafe(fibers);
				fibers.delete(fiber);
				if (fibers.size === 0) yield* doneLatch.open;
				yield* interrupt(fiber);
				yield* ignoreCause(close(fiberScope, interrupt$2()));
			}
			const fiber = yield* childPull.pipe(tap(() => yieldNow), flatMap$2((value) => offer(queue, value)), forever({ disableYield: true }), onError(fnUntraced(function* (cause) {
				const exit$1 = doneExitFromCause(cause);
				const closeExit = yield* exit(close(childScope, exit$1));
				if (!fibers.has(fiber)) return;
				const failure = asVoidAll([exit$1, closeExit]);
				if (isFailure$1(failure)) yield* failCause$1(queue, failure.cause);
				fibers.delete(fiber);
				if (semaphore) yield* semaphore.release(1);
				if (fibers.size === 0) yield* doneLatch.open;
			})), forkChild);
			doneLatch.closeUnsafe();
			fibers.set(fiber, childScope);
		}
	}).pipe(catchCause$1((cause) => {
		const halt = filterDone(cause);
		if (isSuccess(halt)) return doneLatch.whenOpen(failCause$1(queue, cause));
		return failCause$1(queue, cause);
	}), forkIn(forkedScope));
	return take(queue);
})));
/**
* Returns a new channel, which is the merge of this channel and the specified
* channel.
*
* **Example** (Merging channels)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* // Create two channels
* const leftChannel = Channel.fromIterable([1, 2, 3])
* const rightChannel = Channel.fromIterable(["a", "b", "c"])
*
* // The default "both" strategy waits for both channels to complete
* const mergedChannel = Channel.merge(leftChannel, rightChannel)
*
* const values = await Effect.runPromise(Channel.runCollect(mergedChannel))
* values.map(String).sort() // => ["1", "2", "3", "a", "b", "c"]
* ```
*
* @stability stable
* @category combining
* @since 4.0.0
*/
const merge$1 = /*#__PURE__*/ dual((args) => isChannel(args[0]) && isChannel(args[1]), (left, right, options) => fromTransformBracket(fnUntraced(function* (upstream, _scope, forkedScope) {
	const strategy = options?.haltStrategy ?? "both";
	const queue = yield* bounded(0);
	yield* addFinalizer(forkedScope, shutdown(queue));
	let done = 0;
	function onExit(side, cause) {
		done++;
		if (!isDoneCause(cause)) return failCause$1(queue, cause);
		switch (strategy) {
			case "both": return done === 2 ? failCause$1(queue, cause) : void_$1;
			case "left":
			case "right": return side === strategy ? failCause$1(queue, cause) : void_$1;
			case "either": return failCause$1(queue, cause);
		}
	}
	const runSide = (side, channel, scope) => toTransform(channel)(upstream, scope).pipe(flatMap$2((pull) => pull.pipe(flatMap$2((value) => offer(queue, value)), forever)), onError((cause) => onExitPrimitive$1(doneExitFromCause(cause), (exit) => close(scope, exit)).pipe(matchCauseEffect({
		onFailure: (cause) => onExit(side, cause),
		onSuccess: () => onExit(side, cause)
	}))), forkIn(forkedScope, { startImmediately: true }));
	yield* runSide("left", left, forkUnsafe(forkedScope));
	yield* runSide("right", right, forkUnsafe(forkedScope));
	return take(queue);
})));
/**
* Runs an effect concurrently with a channel while emitting only the channel's
* output elements.
*
* **When to use**
*
* Use when a side effect should run for the lifetime of a channel and only the
* channel's output elements should be emitted.
*
* **Details**
*
* The effect's successful value is ignored. If the effect fails while the
* channel is running, the returned channel fails with that error.
*
* @stability stable
* @category combining
* @since 4.0.0
*/
const mergeEffect$1 = /*#__PURE__*/ dual(2, (self, effect) => merge$1(self, fromEffectDrain$1(effect), { haltStrategy: "left" }));
/**
* Splits upstream string chunks into lines, recognizing `\n`, `\r\n`, and
* standalone `\r` as line terminators. The behavior matches
* `String.linesIterator` regardless of how the input is chunked.
*
* **Details**
*
* A line terminator at the very end of the stream does **not** produce a
* trailing empty line (consistent with `String.linesIterator`). Conversely,
* if the stream ends without a terminator the final partial line is still
* emitted.
*
* **Example** (Splitting string chunks into lines)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const result = await Effect.runPromise(Stream.runCollect(
*   Stream.splitLines(Stream.make("hel", "lo\r\nwor", "ld\n"))
* ))
* result // => ["hello", "world"]
* ```
*
* @stability stable
* @category splitting
* @since 2.0.0
*/
const splitLines$1 = () => fromTransform((upstream, _scope) => sync$1(() => {
	let stringBuilder = "";
	let midCRLF = false;
	let done$11 = none();
	function splitLinesArray(chunk) {
		const chunkBuilder = [];
		function pushLine(segment) {
			if (stringBuilder.length === 0) chunkBuilder.push(segment);
			else {
				chunkBuilder.push(stringBuilder + segment);
				stringBuilder = "";
			}
		}
		for (let i = 0; i < chunk.length; i++) {
			const str = chunk[i];
			if (str.length !== 0) {
				let from = 0;
				let indexOfCR = str.indexOf("\r");
				let indexOfLF = str.indexOf("\n");
				if (midCRLF) {
					if (indexOfLF === 0) {
						from = 1;
						indexOfLF = str.indexOf("\n", from);
					}
					midCRLF = false;
				}
				while (indexOfCR !== -1 || indexOfLF !== -1) if (indexOfCR === -1 || indexOfLF !== -1 && indexOfLF < indexOfCR) {
					pushLine(str.substring(from, indexOfLF));
					from = indexOfLF + 1;
					indexOfLF = str.indexOf("\n", from);
				} else {
					pushLine(str.substring(from, indexOfCR));
					if (str.length === indexOfCR + 1) {
						midCRLF = true;
						from = str.length;
						indexOfCR = -1;
					} else {
						from = indexOfCR + (indexOfLF === indexOfCR + 1 ? 2 : 1);
						indexOfCR = str.indexOf("\r", from);
						indexOfLF = str.indexOf("\n", from);
					}
				}
				stringBuilder = stringBuilder + str.substring(from);
			}
		}
		return isReadonlyArrayNonEmpty(chunkBuilder) ? chunkBuilder : null;
	}
	const pullOrFlush = suspend$3(() => {
		if (done$11._tag === "Some") return done(done$11.value);
		return matchEffect(upstream, {
			onSuccess: loop,
			onFailure: failCause$2,
			onDone: (leftover) => {
				done$11 = some(leftover);
				if (stringBuilder.length > 0) {
					const last = stringBuilder;
					stringBuilder = "";
					midCRLF = false;
					return succeed$2([last]);
				}
				return done(leftover);
			}
		});
	});
	function loop(chunk) {
		const lines = splitLinesArray(chunk);
		return lines !== null ? succeed$2(lines) : pullOrFlush;
	}
	return pullOrFlush;
}));
/**
* Decodes incoming `Uint8Array` chunks into strings using `TextDecoder`.
*
* **Details**
*
* Input chunks are decoded with streaming enabled so multi-byte characters may
* span `Uint8Array` boundaries. On normal completion, incomplete trailing
* characters become U+FFFD or, with `fatal: true`, a defect. The optional
* `encoding` and `options` are passed to `TextDecoder`.
*
* @stability stable
* @category decoding
* @since 4.0.0
*/
const decodeText$1 = (encoding, options) => fromTransform((upstream, _scope) => sync$1(() => {
	const decoder = new TextDecoder(encoding, options);
	const streamOptions = { stream: true };
	let pull = upstream.pipe(map$3(map$4((bytes) => decoder.decode(bytes, streamOptions))), catchDone((leftover) => {
		pull = done(leftover);
		const last = decoder.decode();
		return last.length > 0 ? succeed$2(of(last)) : pull;
	}));
	return suspend$3(() => pull);
}));
/**
* Returns a new channel that pipes the output of this channel into the
* specified channel. The returned channel has the input type of this channel,
* and the output type of the specified channel, terminating with the value of
* the specified channel.
*
* **Example** (Piping one channel into another)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class PipeError extends Data.TaggedError("PipeError")<{
*   readonly stage: string
* }> {}
*
* // Create source and transform channels
* const sourceChannel = Channel.fromIterable([1, 2, 3])
* const transformChannel = Channel.map(sourceChannel, (n: number) => n * 2)
*
* // Pipe the source into the transform
* const pipedChannel = Channel.pipeTo(sourceChannel, transformChannel)
*
* Effect.runSync(Channel.runCollect(pipedChannel)) // => [2, 4, 6]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const pipeTo = /*#__PURE__*/ dual(2, (self, that) => fromTransform((upstream, scope) => flatMap$2(toTransform(self)(upstream, scope), (upstream) => toTransform(that)(upstream, scope))));
const isUpstreamFailure = (reason) => reason._tag === "Die" && isDone(reason.defect) && isCause(reason.defect.value);
/** @internal */
const hasUpstreamFailure = (cause) => cause.reasons.some(isUpstreamFailure);
/** @internal */
const upstreamFailureToDefect = (pull) => catchCause$1(pull, (cause) => isDoneCause(cause) ? failCause$2(cause) : die$3(Done$1(cause)));
/** @internal */
const unwrapUpstreamFailure = (cause) => hasUpstreamFailure(cause) ? fromReasons(cause.reasons.flatMap((reason) => isUpstreamFailure(reason) ? reason.defect.value.reasons : [reason])) : cause;
const failUnwrapped = (cause) => failCause$2(unwrapUpstreamFailure(cause));
/**
* The type parameters are explicit because the restored error type includes
* the upstream error, which is not part of the input effect's type.
*
* The handler runs uninterruptibly, because an interrupted fiber skips
* interruptible handlers and would otherwise expose the encoded failure.
*
* @internal
*/
const restoreUpstreamFailure = (effect) => uninterruptibleMask$1((restore) => catchCause$1(restore(effect), failUnwrapped));
/**
* Constructs a `Channel` from a scoped effect that will result in a
* `Channel` if successful.
*
* **Details**
*
* The effect runs in the channel scope, so finalizers it registers run when
* that scope closes.
*
* **Example** (Unwrapping channel effects)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class UnwrapError extends Data.TaggedError("UnwrapError")<{
*   readonly reason: string
* }> {}
*
* // Create an effect that produces a channel
* const channelEffect = Effect.succeed(
*   Channel.fromIterable([1, 2, 3])
* )
*
* // Unwrap the effect to get the channel
* const unwrappedChannel = Channel.unwrap(channelEffect)
*
* Effect.runSync(Channel.runCollect(unwrappedChannel)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const unwrap$1 = (channel) => fromTransform((upstream, scope) => {
	let pull;
	return succeed$2(suspend$3(() => {
		if (pull) return pull;
		return channel.pipe(provide(scope), flatMap$2((channel) => toTransform(channel)(upstream, scope)), flatMap$2((pull_) => pull = pull_));
	}));
});
/**
* Interrupts a channel when another effect completes.
*
* **When to use**
*
* Use to race channel execution against an external effect whose success can
* become the channel's done value.
*
* **Details**
*
* If the effect completes first, its success value becomes the returned
* channel's done value. If the channel completes first, the original channel's
* done value is preserved.
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interruptWhen$1 = /*#__PURE__*/ dual(2, (self, effect) => merge$1(self, fromPull$1(succeed$2(flatMap$2(effect, done))), { haltStrategy: "either" }));
/**
* Returns a channel with an exit-aware finalizer that is guaranteed to run once
* the channel begins execution, whether it succeeds or fails.
*
* **Details**
*
* The finalizer runs when the channel ends on its own (completion, failure, or
* defect), before downstream observes that end. If a downstream operator stops
* pulling first, it runs no later than when the channel scope closes.
*
* **Example** (Running exit finalizers)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect, Exit } from "effect"
*
* class ExitError extends Data.TaggedError("ExitError")<{
*   readonly stage: string
* }> {}
*
* // Create a channel
* const dataChannel = Channel.fromIterable([1, 2, 3])
*
* // Attach exit handler
* const exits: Array<Exit.Exit<void, ExitError>> = []
* const channelWithExit = Channel.onExit(dataChannel, (exit) => {
*   exits.push(exit)
*   return Effect.void
* })
* const observed = [await Effect.runPromise(Channel.runCollect(channelWithExit)), exits] // => [[1, 2, 3], [Exit.void]]
* ```
*
* @stability stable
* @category resource management
* @since 4.0.0
*/
const onExit = /*#__PURE__*/ dual(2, (self, finalizer) => fromTransformBracket((upstream, scope, forkedScope) => addFinalizerExit(forkedScope, finalizer).pipe(andThen$1(toTransform(self)(upstream, scope)))));
/**
* Runs an effect when the channel completes successfully.
*
* **Details**
*
* The effect runs before the original done value is propagated. The effect is
* not run when the channel fails. If the effect fails, the returned channel
* fails with that error.
*
* @stability stable
* @category hooks
* @since 4.0.0
*/
const onEnd$1 = /*#__PURE__*/ dual(2, (self, onEnd) => transformPull$1(self, (pull) => succeed$2(catchDone(pull, (leftover) => flatMap$2(onEnd, () => done(leftover))))));
/**
* Returns a channel with a finalizer effect that is guaranteed to run once the
* channel begins execution, whether it succeeds or fails.
*
* **Details**
*
* The finalizer runs when the channel ends on its own (completion, failure, or
* defect), before downstream observes that end. If a downstream operator stops
* pulling first, it runs no later than when the channel scope closes.
*
* **Example** (Ensuring cleanup runs)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class EnsureError extends Data.TaggedError("EnsureError")<{
*   readonly operation: string
* }> {}
*
* // Create a channel
* const dataChannel = Channel.fromIterable([1, 2, 3])
*
* // Ensure cleanup always runs
* const events: Array<string> = []
* const channelWithCleanup = Channel.ensuring(
*   dataChannel,
*   Effect.sync(() => events.push("cleanup"))
* )
* const observed = [await Effect.runPromise(Channel.runCollect(channelWithCleanup)), events] // => [[1, 2, 3], ["cleanup"]]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const ensuring$1 = /*#__PURE__*/ dual(2, (self, finalizer) => onExit(self, (_) => finalizer));
const runWith = (self, f, onHalt) => suspend$3(() => {
	const scope = makeUnsafe$1();
	const makePull = toTransform(self)(done(), scope);
	return catchDone(flatMap$2(makePull, f), onHalt ? onHalt : succeed$2).pipe(onExit$1((exit) => close(scope, exit)));
});
/**
* Runs a channel and discards all output elements, returning only the final result.
*
* **Example** (Draining channel output at runtime)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class DrainError extends Data.TaggedError("DrainError")<{
*   readonly stage: string
* }> {}
*
* // Create a channel that outputs elements and completes with a result
* const resultChannel = Channel.fromIterable([1, 2, 3])
* const completedChannel = Channel.concat(resultChannel, Channel.end("completed"))
*
* // Drain all elements and get only the final result
* const drainEffect = Channel.runDrain(completedChannel)
*
* Effect.runSync(drainEffect) // => "completed"
* ```
*
* @stability stable
* @category running
* @since 2.0.0
*/
const runDrain$1 = (self) => runWith(self, (pull) => forever(pull, { disableYield: true }));
/**
* Runs a channel and applies an effect to each output element.
*
* **Example** (Running effects for each output)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class ForEachError extends Data.TaggedError("ForEachError")<{
*   readonly element: unknown
* }> {}
*
* // Create a channel with numbers
* const numbersChannel = Channel.fromIterable([1, 2, 3])
*
* // Run forEach to process each element
* const processed: Array<number> = []
* const forEachEffect = Channel.runForEach(
*   numbersChannel,
*   (n) => Effect.sync(() => processed.push(n))
* )
*
* await Effect.runPromise(forEachEffect)
* processed // => [1, 2, 3]
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runForEach$1 = /*#__PURE__*/ dual(2, (self, f) => runWith(self, (pull) => forever(flatMap$2(pull, f), { disableYield: true })));
/**
* Concatenates a channel's `Uint8Array` chunks into a single `Uint8Array`.
*
* **Gotchas**
*
* This materializes the full content in memory. The source channel must not
* reuse or mutate emitted buffers, which are retained until collection completes.
*
* **Example** (Joining channel byte chunks)
*
* ```ts import.meta.vitest
* import { Channel, Effect } from "effect"
*
* const channel = Channel.fromArray([
*   [new Uint8Array([1, 2])],
*   [new Uint8Array([3, 4])]
* ] as const)
*
* const bytes = Effect.runSync(Channel.mkUint8Array(channel))
* Array.from(bytes) // => [1, 2, 3, 4]
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const mkUint8Array$1 = (self) => map$3(runFold(self, () => ({
	bytes: 0,
	arrays: []
}), (acc, chunk) => {
	for (let i = 0; i < chunk.length; i++) {
		acc.bytes += chunk[i].length;
		acc.arrays.push(chunk[i]);
	}
	return acc;
}), ({ arrays, bytes }) => {
	const result = new Uint8Array(bytes);
	let offset = 0;
	for (let i = 0; i < arrays.length; i++) {
		const array = arrays[i];
		result.set(array, offset);
		offset += array.length;
	}
	return result;
});
/**
* Runs a channel and folds over all output elements with an accumulator.
*
* **Example** (Folding channel output)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class FoldError extends Data.TaggedError("FoldError")<{
*   readonly operation: string
* }> {}
*
* // Create a channel with numbers
* const numbersChannel = Channel.fromIterable([1, 2, 3, 4, 5])
*
* // Fold to calculate sum
* const sumEffect = Channel.runFold(numbersChannel, () => 0, (acc, n) => acc + n)
*
* Effect.runSync(sumEffect) // => 15
* ```
*
* @stability stable
* @category running
* @since 4.0.0
*/
const runFold = /*#__PURE__*/ dual(3, (self, initial, f) => suspend$3(() => {
	let state = initial();
	return runWith(self, (pull) => whileLoop({
		while: constTrue,
		body: () => pull,
		step: (value) => {
			state = f(state, value);
		}
	}), () => succeed$2(state));
}));
/**
* Converts a channel to a scoped `Pull` for low-level consumption.
*
* **Details**
*
* The channel runs in the provided `Scope`, which the pull leaves open; close
* it to release any resources the channel still holds. Consume the pull only
* while that scope remains open. Pulls are serialized so only one pull is
* evaluated at a time.
*
* **Example** (Converting channels to pulls)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect } from "effect"
*
* class PullError extends Data.TaggedError("PullError")<{
*   readonly step: string
* }> {}
*
* // Create a channel
* const numbersChannel = Channel.fromIterable([1, 2, 3])
*
* const program = Effect.scoped(Effect.gen(function*() {
*   const pull = yield* Channel.toPull(numbersChannel)
*   return [yield* pull, yield* pull, yield* pull]
* }))
* await Effect.runPromise(program) // => [1, 2, 3]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const toPull$1 = /*#__PURE__*/ fnUntraced(function* (self) {
	const semaphore = makeUnsafe(1);
	const context$1 = yield* context();
	const scope = get$1(context$1, Scope);
	return (yield* toTransform(self)(done(), scope)).pipe(provideContext(context$1), semaphore.withPermits(1));
}, /*#__PURE__*/ catchCause$1((cause) => succeed$2(failCause$2(cause))));
/**
* Converts a channel to a Pull within an existing scope.
*
* **Details**
*
* The channel runs in the provided scope, which the pull leaves open; close it
* to release any resources the channel still holds.
*
* **Example** (Converting channels to scoped pulls)
*
* ```ts import.meta.vitest
* import { Channel, Data, Effect, Scope } from "effect"
*
* class ScopedPullError extends Data.TaggedError("ScopedPullError")<{
*   readonly reason: string
* }> {}
*
* // Create a channel
* const numbersChannel = Channel.fromIterable([1, 2, 3])
*
* // Convert to Pull with explicit scope
* const scopedPullEffect = Effect.gen(function*() {
*   const scope = yield* Effect.scope
*   const pull = yield* Channel.toPullScoped(numbersChannel, scope)
*   return [yield* pull, yield* pull, yield* pull]
* })
* await Effect.runPromise(Effect.scoped(scopedPullEffect)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const toPullScoped = (self, scope) => toTransform(self)(done(), scope);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/internal/stream.js
const TypeId$2 = "~effect/Stream";
const streamVariance = {
	_R: identity,
	_E: identity,
	_A: identity
};
const Stream = function(channel) {
	this.channel = channel;
};
Stream.prototype = {
	[TypeId$2]: streamVariance,
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/** @internal */
const fromChannel$1 = (channel) => new Stream(channel);

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Stream.js
/**
* Describes effectful sources that emit values over time.
*
* A `Stream<A, E, R>` can emit many `A` values, fail with `E`, and require
* services `R` while it is being consumed. Streams are useful for data that is
* pulled in steps, such as values from collections, queues, pubsubs, schedules,
* callbacks, async iterables, or platform streams. The APIs here cover the full
* stream lifecycle: create a stream, transform or combine it, control buffering
* and timing, handle failures, and finally consume it.
*
* Every stream runs in a scope supplied by its consumer, called the stream's
* scope. The run functions create that scope and close it before they return,
* however the stream ends: completion, failure, defect, an early stop by a
* downstream operator such as `take`, or interruption. `toPull` uses the scope
* it is given and leaves closing it to its owner. Operators that run inner
* streams, such as `flatMap` and `concat`, may give each inner stream a child
* scope that closes sooner.
*
* `ensuring`, `onExit`, and `scoped` finalize when their stream ends on its own
* (completion, failure, or defect), before downstream observes that end.
* `callback` and `unwrap` register finalizers in the stream's scope, so they
* run when that scope closes. A stream that is abandoned because a downstream
* operator such as `take` stopped pulling from it is finalized no later than
* when its scope closes. Under `toPull`, that can be after the pull has
* returned its final result, so close the scope to release what the stream
* still holds. `toQueue` and `toPubSub` use the given scope for the queue or
* pubsub and for the fiber that feeds it. That fiber runs the stream like a run
* function, so the stream's resources are released when it ends, without
* waiting for the scope to close.
*
* @stability stable
* @since 2.0.0
*/
/**
* Runtime identifier stored on `Stream` values and used by `isStream` to
* recognize them.
*
* **Details**
*
* This marker is part of the runtime representation of `Stream` values. Prefer
* `isStream` when narrowing unknown values.
*
* @see {@link isStream} for the public guard that checks this identifier
*
* @stability stable
* @category type IDs
* @since 4.0.0
*/
const TypeId$1 = "~effect/Stream";
/**
* Checks whether a value is a Stream.
*
* **Example** (Checking whether a value is a Stream)
*
* ```ts import.meta.vitest
* import { Stream } from "effect"
*
* Stream.isStream(Stream.make(1, 2, 3)) // => true
* Stream.isStream({ data: [1, 2, 3] }) // => false
* ```
*
* @stability stable
* @category guards
* @since 4.0.0
*/
const isStream = (u) => hasProperty(u, TypeId$1);
/**
* Creates a stream from a array-emitting `Channel`.
*
* **Example** (Creating a stream from an array-emitting channel)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Stream } from "effect"
*
* const channel = Channel.succeed([1, 2, 3] as const)
* const stream = Stream.fromChannel(channel)
* await Effect.runPromise(Stream.runCollect(stream)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromChannel = fromChannel$1;
/**
* Creates a stream from an effect.
*
* **Example** (Creating a stream from an effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.fromEffect(Effect.succeed(42))
* await Effect.runPromise(Stream.runCollect(stream)) // => [42]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromEffect = (effect) => fromChannel(fromEffect$1(map$3(effect, of)));
/**
* Creates a stream that runs the effect and emits no elements.
*
* **Example** (Draining an effect into a stream)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* let drained = false
* await Effect.runPromise(
*   Stream.fromEffectDrain(Effect.sync(() => {
*     drained = true
*   })).pipe(Stream.runDrain)
* )
* drained // => true
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromEffectDrain = (effect) => fromPull(succeed$2(flatMap$2(effect, () => done())));
/**
* Creates a stream from a pull effect, such as one produced by `Stream.toPull`.
*
* **Details**
*
* A pull effect yields chunks on demand and completes when the upstream stream ends.
* See `Stream.toPull` for a matching producer.
*
* **Example** (Creating a stream from a pull effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const source = Stream.make(1, 2, 3)
*     const pull = yield* Stream.toPull(source)
*     const stream = Stream.fromPull(Effect.succeed(pull))
*     return yield* Stream.runCollect(stream)
*   })
* )
*
* await Effect.runPromise(program) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromPull = (pull) => fromChannel(fromPull$1(pull));
/**
* Derives a stream by transforming its pull effect.
*
* **Example** (Transforming a pull effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3)
*
* const transformed = Stream.transformPull(stream, (pull) => Effect.succeed(pull))
*
* await Effect.runPromise(Stream.runCollect(transformed)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const transformPull = (self, f) => fromChannel(fromTransform((_, scope) => flatMap$2(toPullScoped(self.channel, scope), (pull) => f(pull, scope))));
/**
* Transforms a stream by effectfully transforming its pull effect.
*
* **Details**
*
* A forked scope is also provided to the transformation function, which is
* closed once the resulting stream has finished processing.
*
* **Example** (Transforming a stream by effectfully transforming its pull effect)
*
* ```ts import.meta.vitest
* import { Effect, Scope, Stream } from "effect"
*
* const finalized: Array<boolean> = []
* const stream = Stream.make(1, 2, 3)
*
* const transformed = Stream.transformPullBracket(
*   stream,
*   (pull, _scope, forkedScope) =>
*     Effect.gen(function*() {
*       yield* Scope.addFinalizer(forkedScope, Effect.sync(() => finalized.push(true)))
*       return pull
*     })
* )
*
* await Effect.runPromise(Stream.runCollect(transformed)) // => [1, 2, 3]
* finalized // => [true]
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const transformPullBracket = (self, f) => fromChannel(fromTransformBracket((_, scope, forkedScope) => flatMap$2(toPullScoped(self.channel, scope), (pull) => f(pull, scope, forkedScope))));
/**
* Creates a channel from a stream.
*
* **Example** (Converting a stream to a channel)
*
* ```ts import.meta.vitest
* import { Channel, Effect, Stream } from "effect"
*
* const channel = Stream.toChannel(Stream.make(1, 2, 3))
* const values = await Effect.runPromise(Channel.runCollect(channel))
* values.flat() // => [1, 2, 3]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const toChannel = (stream) => stream.channel;
/**
* Creates a stream from a callback that can emit values into a queue.
*
* **When to use**
*
* Use when you need callback-based code to emit stream values by offering to a
* `Queue`, or signal stream completion through the `Queue` module APIs.
*
* **Details**
*
* The callback effect runs in the stream's scope. Finalizers it registers, for
* example with `Effect.acquireRelease`, run when that scope closes, not when
* the queue ends.
*
* By default it uses an "unbounded" buffer size. You can customize the buffer
* size and strategy by passing an object as the second argument with the
* `bufferSize` and `strategy` fields.
*
* **Example** (Creating a stream from a callback that can emit values into a queue)
*
* ```ts import.meta.vitest
* import { Effect, Queue, Stream } from "effect"
*
* const stream = Stream.callback<number>((queue) =>
*   Effect.sync(() => {
*     // Emit values to the stream
*     Queue.offerUnsafe(queue, 1)
*     Queue.offerUnsafe(queue, 2)
*     Queue.offerUnsafe(queue, 3)
*     // Signal completion
*     Queue.endUnsafe(queue)
*   })
* )
*
* await Effect.runPromise(Stream.runCollect(stream)) // => [1, 2, 3]
* ```
*
* **Example** (Unregistering a listener when the stream scope closes)
*
* ```ts import.meta.vitest
* import { Effect, Queue, Stream } from "effect"
*
* const listeners = new Set<(value: number) => void>()
*
* const stream = Stream.callback<number>(Effect.fnUntraced(function*(queue) {
*   const listener = (value: number) => {
*     Queue.offerUnsafe(queue, value)
*   }
*   yield* Effect.acquireRelease(
*     Effect.sync(() => listeners.add(listener)),
*     () => Effect.sync(() => listeners.delete(listener))
*   )
*   listeners.forEach((notify) => notify(1))
* }))
*
* const values = await Effect.runPromise(Stream.runCollect(stream.pipe(Stream.take(1))))
* values // => [1]
* listeners.size // => 0
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const callback = (f, options) => fromChannel(callbackArray(f, options));
/**
* Creates an empty stream.
*
* **Example** (Creating an empty stream)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* await Effect.runPromise(Stream.runCollect(Stream.empty)) // => []
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const empty = /*#__PURE__*/ fromChannel(empty$1);
/**
* Creates a stream from a sequence of values.
*
* **Example** (Creating a stream from a sequence of values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3)
*
* await Effect.runPromise(Stream.runCollect(stream)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const make$2 = (...values) => fromArray(values);
/**
* Creates a lazily constructed stream.
*
* **Details**
*
* The stream factory is evaluated each time the stream is run.
*
* **Example** (Creating a lazily constructed stream)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* await Effect.runPromise(Stream.suspend(() => Stream.make(1, 2, 3)).pipe(Stream.runCollect)) // => [1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const suspend = (stream) => {
	const suspended = fromChannel(suspend$1(() => stream().channel));
	suspendedStreams.set(suspended, stream);
	return suspended;
};
const suspendedStreams = /*#__PURE__*/ new WeakMap();
/**
* Terminates with the specified error.
*
* **Example** (Failing a stream)
*
* ```ts import.meta.vitest
* import { Effect, Exit, Stream } from "effect"
*
* await Effect.runPromise(Effect.exit(Stream.runCollect(Stream.fail("Uh oh!")))) // => Exit.fail("Uh oh!")
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fail = (error) => fromChannel(fail$1(error));
/**
* The stream that dies with the specified defect.
*
* **Example** (Dying with a defect)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Exit, Stream } from "effect"
*
* const defect = new Error("Boom")
* const stream = Stream.die(defect)
*
* await Effect.runPromise(Effect.exit(Stream.runCollect(stream))) // => Exit.failCause(Cause.die(defect))
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const die = (defect) => fromChannel(die$1(defect));
/**
* Creates a new `Stream` from an iterable collection of values.
*
* **Details**
*
* - `chunkSize`: Maximum number of values emitted per chunk. Finite fractional
*   values are rounded down, while `NaN` and non-positive values are treated as
*   `1`.
*
* **Example** (Creating a stream from an iterable)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const numbers = [1, 2, 3]
*
* const program = Effect.gen(function*() {
*   const stream = Stream.fromIterable(numbers)
*   const values = yield* Stream.runCollect(stream)
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromIterable = (iterable, options) => Array.isArray(iterable) && options?.chunkSize === void 0 ? fromArray(iterable) : fromChannel(fromIterableArray(iterable, options?.chunkSize));
/**
* Creates a stream from an array of values.
*
* **Example** (Creating a stream from an array of values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const stream = Stream.fromArray([1, 2, 3])
*   const values = yield* Stream.runCollect(stream)
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const fromArray = (array) => isReadonlyArrayNonEmpty(array) ? fromChannel(succeed(array)) : empty;
/**
* Creates a stream that pulls values from a `Queue.Dequeue`.
*
* **Details**
*
* The stream emits non-empty batches of queued values and ends when the queue
* fails with `Cause.Done`; other queue failures are propagated.
*
* **Example** (Creating a stream from a queue of values)
*
* ```ts import.meta.vitest
* import { Cause, Effect, Queue, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const queue = yield* Queue.unbounded<number, Cause.Done>()
*   yield* Queue.offer(queue, 1)
*   yield* Queue.offer(queue, 2)
*   yield* Queue.offer(queue, 3)
*   yield* Queue.end(queue)
*
*   const stream = Stream.fromQueue(queue)
*   const values = yield* Stream.runCollect(stream)
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromQueue = (queue) => fromChannel(fromQueueArray(queue));
/**
* Creates a stream from a subscription to a `PubSub`.
*
* **Example** (Creating a stream from a subscription to a PubSub)
*
* ```ts import.meta.vitest
* import { Effect, Fiber, PubSub, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const pubsub = yield* PubSub.unbounded<number>({ replay: 3 })
*
*   const fiber = yield* Stream.fromPubSub(pubsub).pipe(
*     Stream.take(3),
*     Stream.runCollect,
*     Effect.forkChild
*   )
*
*   yield* PubSub.publish(pubsub, 1)
*   yield* PubSub.publish(pubsub, 2)
*   yield* PubSub.publish(pubsub, 3)
*
*   const values = yield* Fiber.join(fiber)
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromPubSub = (pubsub) => fromChannel(fromPubSubArray(pubsub));
/**
* Creates a stream from a lazily supplied Web `ReadableStream`.
*
* **Details**
*
* The stream reads from a `ReadableStreamDefaultReader` and maps read failures
* with `onError`. Finalization cancels the reader and releases its lock, or
* only releases the lock when `releaseLockOnEnd` is set. A rejected cancel
* hook becomes a defect.
*
* **Example** (Creating a stream from a ReadableStream)
*
* ```ts import.meta.vitest
* import { Data, Effect, Stream } from "effect"
*
* class StreamError extends Data.TaggedError("StreamError")<{ readonly cause: unknown }> {}
*
* const readableStream = new ReadableStream({
*   start(controller) {
*     controller.enqueue(1)
*     controller.enqueue(2)
*     controller.enqueue(3)
*     controller.close()
*   }
* })
*
* const program = Effect.gen(function*() {
*   const stream = Stream.fromReadableStream({
*     evaluate: () => readableStream,
*     onError: (cause) => new StreamError({ cause })
*   })
*   const values = yield* Stream.runCollect(stream)
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const fromReadableStream = (options) => fromChannel(fromReadableStream$1(options));
/**
* Creates a stream by repeatedly evaluating an effectful page function.
*
* **When to use**
*
* Use to consume paginated APIs where each step returns a batch of values
* together with an optional next state.
*
* **Details**
*
* This is similar to {@link unfold}, but each step can emit zero or more values
* and independently decide whether another state should be requested.
*
* **Example** (Paginating stream state)
*
* ```ts import.meta.vitest
* import { Effect, Option, Stream } from "effect"
*
* const stream = Stream.paginate(0, (n: number) =>
*   Effect.succeed(
*     [
*       [n],
*       n < 3 ? Option.some(n + 1) : Option.none<number>()
*     ] as const
*   ))
*
* await Effect.runPromise(Stream.runCollect(stream)) // => [0, 1, 2, 3]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const paginate = (s, f) => fromPull(sync$1(() => {
	let state = s;
	let done$6 = false;
	return suspend$3(function loop() {
		if (done$6) return done();
		return flatMap$2(f(state), ([a, s]) => {
			if (isNone(s)) done$6 = true;
			else state = s.value;
			if (!isReadonlyArrayNonEmpty(a)) return loop();
			return succeed$2(a);
		});
	});
}));
/**
* Creates a stream produced from an `Effect`.
*
* **Details**
*
* The effect runs in the stream's scope, so finalizers it registers run when
* that scope closes.
*
* **Example** (Unwrapping a stream effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const effect = Effect.succeed(Stream.make(1, 2, 3))
*
* const stream = Stream.unwrap(effect)
*
* const program = Effect.gen(function*() {
*   const chunk = yield* Stream.runCollect(stream)
*   chunk // => [ 1, 2, 3 ]
* })
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const unwrap = (effect) => fromChannel(unwrap$1(map$3(effect, toChannel)));
/**
* Transforms the elements of this stream using the supplied function.
*
* **Example** (Mapping stream values)
*
* ```ts import.meta.vitest
* import { Effect, Option, Stream } from "effect"
*
* const stream = Stream.fromArray([1, 2, 3]).pipe(Stream.map((n, i) => n + i))
* await Effect.runPromise(Stream.runCollect(stream)) // => [1, 3, 5]
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map$1 = /*#__PURE__*/ dual(2, (self, f) => suspend(() => {
	let i = 0;
	return fromChannel(map$2(self.channel, map$4((o) => f(o, i++))));
}));
/**
* Maps over elements of the stream with the specified effectful function.
*
* **When to use**
*
* Use when each stream element transformation needs an Effect, service
* dependency, failure channel, or configured concurrency.
*
* **Example** (Effectfully mapping stream values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const events: Array<string> = []
* const stream = Stream.make(1, 2, 3)
*
* const mappedStream = stream.pipe(
*   Stream.mapEffect((n) =>
*     Effect.sync(() => {
*       events.push(`Processing: ${n}`)
*       return n * 2
*     })
*   )
* )
*
* const program = Effect.gen(function*() {
*   const result = yield* Stream.runCollect(mappedStream)
*   result // => [2, 4, 6]
* })
*
* await Effect.runPromise(program)
* events // => ["Processing: 1", "Processing: 2", "Processing: 3"]
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const mapEffect = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, f, options) => self.channel.pipe(flattenArray, mapEffect$1(f, options), map$2(of), fromChannel));
/**
* Runs a sink for all stream elements while still emitting them downstream.
*
* **Example** (Tapping values with a sink)
*
* ```ts import.meta.vitest
* import { Effect, Ref, Sink, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const seen = yield* Ref.make<Array<number>>([])
*   const sink = Sink.forEach((value: number) =>
*     Ref.update(seen, (items) => [...items, value])
*   )
*   const result = yield* Stream.make(1, 2, 3).pipe(
*     Stream.tapSink(sink),
*     Stream.runCollect
*   )
*   const tapped = yield* Ref.get(seen)
*   tapped // => [ 1, 2, 3 ]
*   result // => [ 1, 2, 3 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const tapSink = /*#__PURE__*/ dual(2, (self, sink) => transformPullBracket(self, fnUntraced(function* (pull, _, scope) {
	const upstreamLatch = makeUnsafe$3();
	const sinkLatch = makeUnsafe$3();
	let chunk = void 0;
	let causeSink = void 0;
	let sinkDone = false;
	let streamDone = false;
	const sinkUpstream = upstreamLatch.whenOpen(suspend$3(() => {
		if (chunk) {
			const arr = chunk;
			chunk = void 0;
			if (!streamDone) upstreamLatch.closeUnsafe();
			return as(sinkLatch.open, arr);
		}
		return done();
	}));
	yield* suspend$3(() => sink.transform(sinkUpstream, scope)).pipe((eff) => onExitPrimitive$1(eff, (exit) => {
		sinkDone = true;
		if (isFailure$1(exit)) causeSink = exit.cause;
		return sinkLatch.open;
	}, true), forkIn(scope));
	const pullAndOffer = pull.pipe(flatMap$2((chunk_) => {
		if (causeSink) return failCause$2(causeSink);
		if (sinkDone) return succeed$2(chunk_);
		chunk = chunk_;
		sinkLatch.closeUnsafe();
		upstreamLatch.openUnsafe();
		return as(sinkLatch.await, chunk_);
	}), catchDone(() => {
		if (causeSink) return failCause$2(causeSink);
		if (sinkDone) return done();
		streamDone = true;
		sinkLatch.closeUnsafe();
		upstreamLatch.openUnsafe();
		return flatMap$2(sinkLatch.await, () => causeSink ? failCause$2(causeSink) : done());
	}));
	return suspend$3(() => {
		if (causeSink) return failCause$2(causeSink);
		else if (sinkDone) return pull;
		return pullAndOffer;
	});
})));
/**
* Runs the provided stream in the background while this stream runs, interrupting it
* when this stream completes and failing if the background stream fails or defects.
*
* **Example** (Draining a stream in the background)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const events: Array<string> = []
* const foreground = Stream.make(1, 2)
* const background = Stream.fromEffect(Effect.sync(() => events.push("background task")))
*
* const program = Effect.gen(function*() {
*   const values = yield* foreground.pipe(
*     Stream.drainFork(background),
*     Stream.runCollect
*   )
*   values // => [1, 2]
* })
*
* await Effect.runPromise(program)
* events // => ["background task"]
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const drainFork = /*#__PURE__*/ dual(2, (self, that) => mergeEffect(self, runDrain(that)));
/**
* Concatenates two streams, emitting all elements from the first stream
* followed by all elements from the second stream.
*
* **Example** (Concatenating streams)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.concat(Stream.make(1, 2, 3), Stream.make(4, 5, 6))
*
* await Effect.runPromise(Effect.gen(function*() {
*   const values = yield* Stream.runCollect(stream)
*   values // => [ 1, 2, 3, 4, 5, 6 ]
* }))
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const concat = /*#__PURE__*/ dual(2, (self, that) => {
	const stream = fromChannel(flatten(fromIterator(() => concatChannels(self, that))));
	concatParts.set(stream, [self, that]);
	return stream;
});
const concatParts = /*#__PURE__*/ new WeakMap();
function* concatChannels(self, that) {
	const stack = [that, self];
	while (stack.length > 0) {
		const stream = stack.pop();
		const parts = concatParts.get(stream);
		if (parts !== void 0) {
			stack.push(parts[1], parts[0]);
			continue;
		}
		const evaluate = suspendedStreams.get(stream);
		if (evaluate === void 0) {
			yield stream.channel;
			continue;
		}
		try {
			stack.push(evaluate());
		} catch (defect) {
			stack.push(die(defect));
		}
		yield empty$1;
	}
}
/**
* Merges two streams, emitting elements from both as they arrive.
*
* **Details**
*
* By default, the merged stream ends when both streams end. Use
* `haltStrategy` to change the termination behavior.
*
* **Example** (Merging stream values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const fast = Stream.make(1, 2, 3)
* const slow = Stream.fromEffect(Effect.delay(Effect.succeed(4), "50 millis"))
*
* const program = Effect.gen(function*() {
*   const result = yield* Stream.runCollect(Stream.merge(fast, slow))
*   result // => [ 1, 2, 3, 4 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category merging
* @since 2.0.0
*/
const merge = /*#__PURE__*/ dual((args) => isStream(args[0]) && isStream(args[1]), (self, that, options) => fromChannel(merge$1(toChannel(self), toChannel(that), options)));
/**
* Merges this stream with a background effect, keeping the stream's elements.
*
* **When to use**
*
* Use when an effect should run concurrently for the lifetime of a stream while
* only the stream's elements remain in the output.
*
* **Details**
*
* The effect runs concurrently, fails the stream if it fails, and is interrupted
* when the stream completes.
*
* **Example** (Merging with a background effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const events: Array<string> = []
* const program = Effect.gen(function*() {
*   const values = yield* Stream.make(1, 2, 3).pipe(
*     Stream.mergeEffect(Effect.sync(() => events.push("side task"))),
*     Stream.runCollect
*   )
*
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* events // => ["side task"]
* ```
*
* @stability stable
* @category merging
* @since 4.0.0
*/
const mergeEffect = /*#__PURE__*/ dual(2, (self, effect) => self.channel.pipe(mergeEffect$1(effect), fromChannel));
/**
* Filters a stream to the elements that satisfy a predicate.
*
* **Example** (Filtering stream values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const stream = Stream.make(1, 2, 3, 4).pipe(
*     Stream.filter((n) => n % 2 === 0)
*   )
*   const values = yield* Stream.runCollect(stream)
*   values // => [ 2, 4 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const filter = /*#__PURE__*/ dual(2, (self, predicate) => fromChannel(filterArray(toChannel(self), predicate)));
/**
* Peeks at errors effectfully without changing the stream unless the tap fails.
*
* **Example** (Effectfully peeking at errors)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const errors: Array<string> = []
* const stream = Stream.make(1, 2).pipe(
*   Stream.concat(Stream.fail("boom")),
*   Stream.tapError((error) => Effect.sync(() => errors.push(error))),
*   Stream.catch(() => Stream.make(999))
* )
*
* const program = Effect.gen(function*() {
*   const values = yield* Stream.runCollect(stream)
*   values // => [1, 2, 999]
* })
*
* await Effect.runPromise(program)
* errors // => ["boom"]
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const tapError = /*#__PURE__*/ dual(2, (self, f) => self.channel.pipe(tapError$1(f), fromChannel));
/**
* Recovers from errors that match a predicate by switching to a recovery stream.
*
* **Details**
*
* When a failure matches the filter, the stream switches to the recovery
* stream. Non-matching failures propagate downstream, so the error type is
* preserved unless the filter narrows it.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Catching matching failures)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2).pipe(
*   Stream.concat(Stream.fail(42)),
*   Stream.catchIf(
*     (error): error is 42 => error === 42,
*     () => Stream.make(999)
*   )
* )
*
* const program = Effect.gen(function*() {
*   const values = yield* Stream.runCollect(stream)
*   values // => [ 1, 2, 999 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category error handling
* @since 4.0.0
*/
const catchIf = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, predicate, f, orElse) => fromChannel(catchIf$1(toChannel(self), predicate, (e) => f(e).channel, orElse && ((e) => orElse(e).channel))));
/**
* Recovers from failures whose `_tag` matches the provided value by switching to
* the stream returned by `f`.
*
* **When to use**
*
* Use when you need to handle a specific error case from a stream whose error
* type is a tagged union with a readonly `_tag` field.
*
* **Gotchas**
*
* If the cause contains a defect, the handler is skipped and every typed error
* is converted to a defect, preserving reason order and interrupts. An
* interruption alongside a typed error does not prevent recovery.
*
* **Example** (Catching tagged failures)
*
* ```ts import.meta.vitest
* import { Data, Effect, Stream } from "effect"
*
* class HttpError extends Data.TaggedError("HttpError")<{ message: string }> {}
*
* const stream = Stream.fail(new HttpError({ message: "timeout" }))
*
* const recovered = Stream.catchTag(stream, "HttpError", (error) =>
*   Stream.make(`Recovered: ${error.message}`)
* )
*
* const program = Effect.gen(function*() {
*   const values = yield* Stream.runCollect(recovered)
*   values // => [ 'Recovered: timeout' ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const catchTag = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, k, f, orElse) => {
	const pred = Array.isArray(k) ? (e) => hasProperty(e, "_tag") && k.includes(e._tag) : isTagged(k);
	return catchIf(self, pred, f, orElse);
});
/**
* Transforms the errors emitted by this stream using `f`.
*
* **Details**
*
* Maps every typed error in the cause, preserving defects, interrupts and
* reason order. Unlike typed recovery, mapping does not convert errors to defects.
*
* **Example** (Mapping stream errors)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const result = yield* Stream.fail("bad").pipe(
*     Stream.mapError((error) => `mapped: ${error}`),
*     Stream.catch((error) => Stream.make(`recovered from ${error}`)),
*     Stream.runCollect
*   )
*   result // => [ 'recovered from mapped: bad' ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category error handling
* @since 2.0.0
*/
const mapError = /*#__PURE__*/ dual(2, (self, f) => fromChannel(mapError$1(self.channel, f)));
/**
* Emits byte chunks until the configured limit would be exceeded, then drops
* the crossing chunk and switches to a fallback stream.
*
* **Example** (Truncating at a byte limit)
*
* ```ts import.meta.vitest
* import { ByteSize, Effect, Stream } from "effect"
*
* const program = Stream.make(
*   new Uint8Array([1, 2]),
*   new Uint8Array([3, 4, 5])
* ).pipe(
*   Stream.limitBytes(ByteSize.bytes(4), () => Stream.empty),
*   Stream.runCollect,
*   Effect.map((chunks) => chunks.map((chunk) => [...chunk]))
* )
*
* await Effect.runPromise(program) // => [[1, 2]]
* ```
*
* @stability unstable
* @category filtering
* @since 4.0.0
*/
const limitBytes = /*#__PURE__*/ dual(3, (self, bytes, onLimitReached) => suspend(() => {
	const limit = fromInputUnsafe(bytes);
	let size = BigInt(0);
	let limitReached = false;
	return concat(takeWhile(self, (chunk) => {
		const nextSize = size + BigInt(chunk.length);
		if (nextSize > limit) {
			limitReached = true;
			return false;
		}
		size = nextSize;
		return true;
	}), suspend(() => limitReached ? onLimitReached() : empty));
}));
/**
* Takes the longest initial prefix of elements that satisfy the predicate.
*
* **Example** (Taking while a predicate holds)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.range(1, 5).pipe(
*   Stream.takeWhile((n) => n % 3 !== 0)
* )
*
* const program = Effect.gen(function*() {
*   const result = yield* Stream.runCollect(stream)
*   result // => [ 1, 2 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category filtering
* @since 2.0.0
*/
const takeWhile = /*#__PURE__*/ dual(2, (self, predicate) => transformPull(self, (pull, _scope) => sync$1(() => {
	let i = 0;
	let done$2 = false;
	const pump = flatMap$2(suspend$3(() => done$2 ? done() : pull), (chunk) => {
		const out = [];
		for (let j = 0; j < chunk.length; j++) {
			if (!predicate(chunk[j], i++)) {
				done$2 = true;
				break;
			}
			out.push(chunk[j]);
		}
		return isReadonlyArrayNonEmpty(out) ? succeed$2(out) : done$2 ? done() : pump;
	});
	return pump;
})));
/**
* Maps elements statefully, emitting zero or more outputs per input.
*
* **Example** (Statefully mapping stream values)
*
* ```ts import.meta.vitest
* import { Console, Effect, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const totals = yield* Stream.make(0, 1, 2, 3, 4, 5, 6).pipe(
*     Stream.mapAccum(() => 0, (total, n) => {
*       const next = total + n
*       return [next, [next]] as const
*     }),
*     Stream.runCollect
*   )
*
*   totals // => [0, 1, 3, 6, 10, 15, 21]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const mapAccum = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, initial, f, options) => fromChannel(mapAccum$1(self.channel, initial, (state, arr) => {
	const acc = empty$2();
	for (let index = 0; index < arr.length; index++) {
		const [newState, values] = f(state, arr[index]);
		state = newState;
		for (let i = 0; i < values.length; i++) acc.push(values[i]);
	}
	return [state, isArrayNonEmpty(acc) ? of(acc) : emptyArr];
}, options?.onHalt ? { onHalt(state) {
	const arr = options.onHalt(state);
	return isReadonlyArrayNonEmpty(arr) ? of(arr) : emptyArr;
} } : void 0)));
const emptyArr = /*#__PURE__*/ empty$2();
/**
* Applies a sink transducer to the stream and emits each sink result.
*
* **Example** (Transducing with a sink)
*
* ```ts import.meta.vitest
* import { Effect, Sink, Stream } from "effect"
*
* const program = Effect.gen(function* () {
*   const result = yield* Stream.make(1, 2, 3, 4).pipe(
*     Stream.transduce(Sink.take(2)),
*     Stream.runCollect
*   )
*
*   result // => [ [ 1, 2 ], [ 3, 4 ], [] ]
* })
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category aggregation
* @since 2.0.0
*/
const transduce = /*#__PURE__*/ dual(2, (self, sink) => transformPull(self, (upstream, scope) => sync$1(() => {
	let done$4;
	let leftover;
	const upstreamWithLeftover = suspend$3(() => {
		if (leftover !== void 0) {
			const chunk = leftover;
			leftover = void 0;
			return succeed$2(chunk);
		}
		return upstream;
	}).pipe(catch_$1((error) => {
		done$4 = fail$3(error);
		return done();
	}));
	const pull = map$3(suspend$3(() => sink.transform(upstreamWithLeftover, scope)), ([value, leftover_]) => {
		leftover = leftover_;
		return of(value);
	});
	return suspend$3(() => done$4 ? done$4 : pull);
})));
/**
* Pipes this stream through a channel that consumes and emits chunked elements.
*
* **Details**
*
* The channel receives `NonEmptyReadonlyArray` chunks and can transform both the
* output elements and error type.
*
* **Example** (Piping through a channel)
*
* ```ts import.meta.vitest
* import { Array, Channel, Effect, Stream } from "effect"
*
* type NumberChunk = readonly [number, ...Array<number>]
*
* const doubleChunks = Channel.identity<NumberChunk, never, unknown>().pipe(
*   Channel.map((chunk) => Array.map(chunk, (n) => n * 2))
* )
*
* const program = Effect.gen(function*() {
*   const result = yield* Stream.fromArray([1, 2, 3]).pipe(
*     Stream.rechunk(2),
*     Stream.pipeThroughChannel(doubleChunks),
*     Stream.runCollect
*   )
*   result // => [ 2, 4, 6 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category sequencing
* @since 2.0.0
*/
const pipeThroughChannel = /*#__PURE__*/ dual(2, (self, channel) => fromChannel(pipeTo(self.channel, channel)));
/**
* Decodes Uint8Array chunks into strings using TextDecoder with an optional encoding.
*
* **Example** (Decoding Uint8Array chunks into strings using TextDecoder with an optional encoding)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const encoder = new TextEncoder()
* const stream = Stream.make(
*   encoder.encode("Hello"),
*   encoder.encode(" World")
* )
*
* const program = Effect.gen(function*() {
*   const decoded = yield* stream.pipe(
*     Stream.decodeText,
*     Stream.runCollect
*   )
*   decoded // => [ 'Hello', ' World' ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category text
* @since 2.0.0
*/
const decodeText = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, options) => self.channel.pipe(pipeTo(decodeText$1(options?.encoding)), fromChannel));
/**
* Splits a stream of strings into lines, handling `\n`, `\r`, and `\r\n` delimiters across chunks.
*
* **Example** (Splitting streamed text into lines)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* await Effect.runPromise(Effect.gen(function* () {
*   const lines = yield* Stream.runCollect(
*     Stream.make("a\nb\r\n", "c\n").pipe(Stream.splitLines)
*   )
*   lines // => [ 'a', 'b', 'c' ]
* }))
* ```
*
* @stability stable
* @category text
* @since 2.0.0
*/
const splitLines = (self) => self.channel.pipe(pipeTo(splitLines$1()), fromChannel);
/**
* Interrupts the evaluation of this stream when the provided effect
* completes. The given effect will be forked as part of this stream, and its
* success will be discarded. This combinator will also interrupt any
* in-progress element being pulled from upstream.
*
* **Details**
*
* If the effect completes with a failure before the stream completes, the
* returned stream will emit that failure.
*
* **Example** (Interrupting when an effect completes)
*
* ```ts import.meta.vitest
* import { Deferred, Effect, Stream } from "effect"
*
* const program = Effect.gen(function*() {
*   const interrupt = yield* Deferred.make<void>()
*   const stream = Stream.make(1, 2, 3).pipe(
*     Stream.tap((value) =>
*       value === 2
*         ? Deferred.succeed(interrupt, void 0)
*         : Effect.void
*     ),
*     Stream.interruptWhen(Deferred.await(interrupt))
*   )
*
*   const result = yield* Stream.runCollect(stream)
*   result // => [ 1 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category interruption
* @since 2.0.0
*/
const interruptWhen = /*#__PURE__*/ dual(2, (self, effect) => fromChannel(interruptWhen$1(self.channel, effect)));
/**
* Runs the provided effect when the stream ends successfully.
*
* **Example** (Running an effect on end)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const events: Array<string> = []
* const program = Effect.gen(function*() {
*   const values = yield* Stream.make(1, 2, 3).pipe(
*     Stream.onEnd(Effect.sync(() => events.push("ended"))),
*     Stream.runCollect
*   )
*   values // => [1, 2, 3]
* })
*
* await Effect.runPromise(program)
* events // => ["ended"]
* ```
*
* @stability stable
* @category sequencing
* @since 3.6.0
*/
const onEnd = /*#__PURE__*/ dual(2, (self, onEnd) => fromChannel(onEnd$1(self.channel, onEnd)));
/**
* Executes the provided finalizer after this stream's finalizers run.
*
* **Details**
*
* The finalizer runs when the stream ends on its own (completion, failure, or
* defect), before downstream observes that end. If a downstream operator stops
* pulling first, it runs no later than when the stream's scope closes.
*
* **Example** (Ensuring finalization)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const events: Array<string> = []
* const stream = Stream.fromArray([1, 2]).pipe(
*   Stream.ensuring(Effect.sync(() => events.push("cleanup")))
* )
*
* const program = Effect.gen(function*() {
*   const collected = yield* Stream.runCollect(stream)
*   collected // => [1, 2]
* })
*
* await Effect.runPromise(program)
* events // => ["cleanup"]
* ```
*
* @stability stable
* @category resource management
* @since 2.0.0
*/
const ensuring = /*#__PURE__*/ dual(2, (self, finalizer) => fromChannel(ensuring$1(self.channel, finalizer)));
/**
* Runs a stream with a sink and returns the sink result.
*
* **Example** (Running a stream with a sink)
*
* ```ts import.meta.vitest
* import { Effect, Sink, Stream } from "effect"
*
* const program = Stream.run(Stream.make(1, 2, 3), Sink.sum)
*
* await Effect.runPromise(program) // => 6
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const run = /*#__PURE__*/ dual(2, (self, sink) => scopedWith((scope) => toPullScoped(self.channel, scope).pipe(flatMap$2((upstream) => runSink(sink, upstream, scope)), map$3(([a]) => a))));
/**
* Runs `sink` against `upstream`. Upstream failures bypass the sink's error
* handlers and are restored once the sink has exited.
*/
const runSink = (sink, upstream, scope) => restoreUpstreamFailure(sink.transform(upstreamFailureToDefect(upstream), scope));
/**
* Runs the stream and collects all elements into an array.
*
* **Example** (Collecting stream values)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3, 4, 5)
*
* const program = Effect.gen(function*() {
*   const collected = yield* Stream.runCollect(stream)
*   collected // => [ 1, 2, 3, 4, 5 ]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const runCollect = (self) => runFold(self.channel, () => [], (acc, chunk) => {
	for (let i = 0; i < chunk.length; i++) acc.push(chunk[i]);
	return acc;
});
/**
* Runs the provided effectful callback for each element of the stream.
*
* **Example** (Running an effect for each value)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3)
* const values: Array<string> = []
*
* const program = Effect.gen(function*() {
*   yield* Stream.runForEach(stream, (n) => Effect.sync(() => values.push(`Processing: ${n}`)))
* })
*
* await Effect.runPromise(program)
* values // => ["Processing: 1", "Processing: 2", "Processing: 3"]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const runForEach = /*#__PURE__*/ dual(2, (self, f) => runForEach$1(self.channel, (arr) => {
	let i = 0;
	return whileLoop({
		while: () => i < arr.length,
		body: () => f(arr[i++]),
		step: constVoid
	});
}));
/**
* Consumes the stream in chunks, passing each non-empty array to the callback.
*
* **Example** (Consuming stream chunks)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3, 4, 5)
* const chunks: Array<string> = []
* const program = Effect.gen(function*() {
*   yield* Stream.runForEachArray(
*     stream,
*     (chunk) => Effect.sync(() => chunks.push(chunk.join(", ")))
*   )
* })
*
* await Effect.runPromise(program)
* chunks // => ["1, 2, 3, 4, 5"]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const runForEachArray = /*#__PURE__*/ dual(2, (self, f) => runForEach$1(self.channel, f));
/**
* Runs the stream for its effects, discarding emitted elements.
*
* **Example** (Draining a stream run)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const values: Array<number> = []
* const program = Effect.gen(function*() {
*   const stream = Stream.make(1, 2, 3).pipe(
*     Stream.mapEffect((n) => Effect.sync(() => values.push(n)))
*   )
*
*   yield* Stream.runDrain(stream)
* })
*
* await Effect.runPromise(program)
* values // => [1, 2, 3]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const runDrain = (self) => runDrain$1(self.channel);
/**
* Returns a scoped pull for manually consuming the stream's output chunks.
*
* **Details**
*
* The stream runs in the provided scope, which the pull leaves open; close it
* to release any resources the stream still holds. The pull fails with
* `Cause.Done` when the stream ends and with the stream error on failure.
*
* **Example** (Creating a scoped pull)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3)
*
* const program = Effect.scoped(
*   Effect.gen(function*() {
*     const pull = yield* Stream.toPull(stream)
*     const chunk = yield* pull
*     chunk // => [ 1, 2, 3 ]
*   })
* )
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const toPull = (self) => toPull$1(self.channel);
/**
* Concatenates all emitted strings into a single string.
*
* **Example** (Joining strings from a stream)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make("Hello", " ", "World", "!")
* const program = Effect.gen(function*() {
*   const text = yield* Stream.mkString(stream)
*   text // => "Hello World!"
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const mkString = (self) => runFold(self.channel, () => "", (acc, chunk) => acc + chunk.join(""));
/**
* Concatenates the stream's `Uint8Array` chunks into a single `ArrayBuffer`.
*
* **Gotchas**
*
* This materializes the full content in memory. The source stream must not
* reuse or mutate emitted buffers, which are retained until collection completes.
*
* **Example** (Joining byte chunks into an ArrayBuffer)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const program = Stream.make(
*   new Uint8Array([1, 2]),
*   new Uint8Array([3, 4])
* ).pipe(
*   Stream.mkArrayBuffer,
*   Effect.map((buffer) => [...new Uint8Array(buffer)])
* )
*
* await Effect.runPromise(program) // => [1, 2, 3, 4]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const mkArrayBuffer = (self) => map$3(mkUint8Array$1(self.channel), (bytes) => bytes.buffer);
/**
* Concatenates the stream's `Uint8Array` chunks into a single `Uint8Array`.
*
* **Gotchas**
*
* This materializes the full content in memory. The source stream must not
* reuse or mutate emitted buffers, which are retained until collection completes.
*
* **Example** (Joining Uint8Array chunks)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(new Uint8Array([1, 2]), new Uint8Array([3, 4]))
* const program = Effect.gen(function*() {
*   const bytes = yield* Stream.mkUint8Array(stream)
*   const values = Array.from(bytes) // => [1, 2, 3, 4]
* })
*
* await Effect.runPromise(program)
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const mkUint8Array = (self) => mkUint8Array$1(self.channel);
/**
* Converts the stream to a `ReadableStream` using the provided services.
*
* **When to use**
*
* Use when bridging to Web Streams and you already have the `Context` required
* to run the stream outside an `Effect`.
*
* **Details**
*
* See https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream.
*
* When `signal` aborts, the stream is interrupted even if the reader has
* stopped pulling, and the `ReadableStream` closes.
*
* **Example** (Converting to a ReadableStream with services)
*
* ```ts import.meta.vitest
* import { Context, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3, 4, 5)
* const readableStream = Stream.toReadableStreamWith(stream, Context.empty())
* const values = await globalThis.Array.fromAsync(readableStream)
* values // => [ 1, 2, 3, 4, 5 ]
* ```
*
* @stability stable
* @category destructors
* @since 4.0.0
*/
const toReadableStreamWith = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, context, options) => {
	let currentResolve = void 0;
	let fiber = void 0;
	let cancelled = false;
	const latch = makeUnsafe$3(false);
	const signal = options?.signal;
	const onAbort = () => fiber.interruptUnsafe();
	return new ReadableStream({
		start(controller) {
			fiber = runFork(provideContext(runForEach$1(transformPull$1(self.channel, (pull) => succeed$2(latch.whenOpen(pull))), (chunk) => sync$1(() => {
				latch.closeUnsafe();
				for (let i = 0; i < chunk.length; i++) controller.enqueue(chunk[i]);
				currentResolve();
				currentResolve = void 0;
			})), context));
			fiber.addObserver((exit) => {
				signal?.removeEventListener("abort", onAbort);
				if (cancelled) return;
				if (exit._tag === "Failure" && signal?.aborted !== true) controller.error(squash(exit.cause));
				else controller.close();
			});
			if (signal !== void 0 && fiber.pollUnsafe() === void 0) {
				if (signal.aborted) onAbort();
				else signal.addEventListener("abort", onAbort, { once: true });
			}
		},
		pull() {
			return new Promise((resolve) => {
				currentResolve = resolve;
				latch.openUnsafe();
			});
		},
		cancel() {
			if (!fiber) return;
			cancelled = true;
			return runPromise(asVoid(interrupt(fiber)));
		}
	}, options?.strategy);
});
/**
* Converts a stream to a `ReadableStream`.
*
* **Details**
*
* See https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream.
*
* **Example** (Converting a stream to a ReadableStream)
*
* ```ts import.meta.vitest
* import { Stream } from "effect"
*
* const readableStream = Stream.toReadableStream(Stream.make(1, 2, 3))
* const values = await globalThis.Array.fromAsync(readableStream)
* values // => [ 1, 2, 3 ]
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const toReadableStream = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, options) => toReadableStreamWith(self, empty$3(), options));
/**
* Creates an Effect that builds a ReadableStream from the stream.
*
* **When to use**
*
* Use when bridging to Web Streams from inside an `Effect` so the required
* services can be captured from the current context.
*
* **Details**
*
* See https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream.
*
* **Example** (Creating a ReadableStream effect)
*
* ```ts import.meta.vitest
* import { Effect, Stream } from "effect"
*
* const stream = Stream.make(1, 2, 3, 4, 5)
*
* const effect = Effect.gen(function*() {
*   const readableStream = yield* Stream.toReadableStreamEffect(stream)
*   readableStream instanceof ReadableStream // => true
* })
*
* await Effect.runPromise(effect)
* ```
*
* @stability stable
* @category destructors
* @since 2.0.0
*/
const toReadableStreamEffect = /*#__PURE__*/ dual((args) => isStream(args[0]), (self, options) => map$3(context(), (context) => toReadableStreamWith(self, context, options)));

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/ConfigProvider.js
/**
* Data sources used by `Config` to load raw configuration values. A
* `ConfigProvider` reads paths from places such as environment variables,
* JavaScript objects, `.env` contents, or directories, and returns a uniform
* `Node` shape that config schemas can decode. The module also includes helpers
* for composing providers, changing paths, and installing providers through
* layers.
*
* @stability stable
* @since 4.0.0
*/
/**
* Creates a `Value` node representing a terminal string leaf.
*
* **When to use**
*
* Use when building nodes inside a custom `ConfigProvider`'s `get`
* callback.
*
* **Details**
*
* The function returns a new plain object.
*
* **Example** (Creating a value node)
*
* ```ts import.meta.vitest
* import { ConfigProvider } from "effect"
*
* ConfigProvider.makeValue("3000") // => { _tag: "Value", value: "3000" }
* ```
*
* @see {@link makeRecord} – for object-like containers
* @see {@link makeArray} – for array-like containers
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeValue(value) {
	return {
		_tag: "Value",
		value
	};
}
/**
* Creates a `Record` node representing an object-like container with known
* child keys.
*
* **When to use**
*
* Use when you need to describe a directory or JSON object inside a custom
* provider.
*
* **Details**
*
* The optional `value` allows a node to be both a container and a leaf at the
* same time (for example, an env var `A=x` that also has children `A_FOO` and
* `A_BAR`).
*
* **Example** (Creating a record node)
*
* ```ts import.meta.vitest
* import { ConfigProvider } from "effect"
*
* const node = ConfigProvider.makeRecord(new Set(["host", "port"]))
* node._tag // => "Record"
* if (node._tag === "Record") {
*   node.keys // => new Set(["host", "port"])
*   node.value // => undefined
* }
* ```
*
* @see {@link makeValue} – for terminal leaves
* @see {@link makeArray} – for array-like containers
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeRecord(keys, value) {
	return {
		_tag: "Record",
		keys,
		value
	};
}
/**
* Creates an `Array` node representing an indexed container with a known
* length.
*
* **When to use**
*
* Use when you need to describe a JSON array or numerically indexed env vars
* inside a custom provider.
*
* **Details**
*
* The optional `value` allows a node to be both a container and a leaf at the
* same time.
*
* **Example** (Creating an array node)
*
* ```ts import.meta.vitest
* import { ConfigProvider } from "effect"
*
* ConfigProvider.makeArray(3) // => { _tag: "Array", length: 3, value: undefined }
* ```
*
* @see {@link makeValue} – for terminal leaves
* @see {@link makeRecord} – for object-like containers
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function makeArray(length, value) {
	return {
		_tag: "Array",
		length,
		value
	};
}
/**
* Context reference for the active raw configuration provider, registered in the context with a
* default value of `fromEnv()`. Because it is a `Context.Reference`, it is
* available without explicit provision; `Config` schemas automatically resolve
* it.
*
* **When to use**
*
* Use to override the active raw configuration provider for an entire program,
* or retrieve the current provider inside an Effect.
*
* **Example** (Providing a custom provider)
*
* ```ts import.meta.vitest
* import { ConfigProvider, Effect } from "effect"
*
* const provider = ConfigProvider.fromUnknown({ port: 8080 })
*
* const program = Effect.gen(function*() {
*   const current = yield* ConfigProvider.ConfigProvider
*   return current
* }).pipe(
*   Effect.provideService(ConfigProvider.ConfigProvider, provider)
* )
*
* Effect.runSync(program) === provider // => true
* ```
*
* @see {@link layer} – install a provider as a Layer
* @see {@link layerAdd} – add a fallback provider as a Layer
*
* @stability stable
* @category services
* @since 4.0.0
*/
const ConfigProvider = /*#__PURE__*/ Reference("effect/ConfigProvider", { defaultValue: () => fromEnv() });
const Proto$1 = {
	...PipeInspectableProto,
	toJSON() {
		return { _id: "ConfigProvider" };
	}
};
const identityPath = (path) => path;
function makeProvider(load, mapInput) {
	const self = Object.create(Proto$1);
	self.load = load;
	self.mapInput = mapInput;
	return self;
}
function makeSource(get, transform) {
	return makeProvider((path) => get(transform(path)), (f) => makeSource(get, (path) => f(transform(path))));
}
/**
* Creates a `ConfigProvider` from a raw lookup function.
*
* **When to use**
*
* Use when implementing a provider backed by a custom store, such as a
* database, remote API, or in-memory map.
*
* **Details**
*
* The `get` callback receives a `Path` and must return
* `Effect<Node | undefined, SourceError>`. Return `undefined` when the path does
* not exist, a `Node` when it does, and fail with `SourceError` only when the
* source cannot be read.
*
* Providers created by `make` also implement the path-transformation
* capability used by {@link mapInput}, {@link constantCase}, and
* {@link nested}.
*
* **Example** (Creating a simple in-memory provider)
*
* ```ts import.meta.vitest
* import { ConfigProvider, Effect } from "effect"
*
* const data: Record<string, string> = {
*   host: "localhost",
*   port: "5432"
* }
*
* const provider = ConfigProvider.make((path) => {
*   const key = path.join(".")
*   const value = data[key]
*   return Effect.succeed(
*     value !== undefined ? ConfigProvider.makeValue(value) : undefined
*   )
* })
*
* Effect.runSync(provider.load(["host"])) // => ConfigProvider.makeValue("localhost")
* ```
*
* @see {@link fromEnv} – pre-built provider for environment variables
* @see {@link fromUnknown} – pre-built provider for JSON objects
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function make$1(get) {
	return makeSource(get, identityPath);
}
/**
* Provides a layer that installs a `ConfigProvider` as the active provider for
* all downstream effects, replacing any previously installed provider.
*
* **When to use**
*
* Use to set the config source for an entire application or test suite.
*
* **Details**
*
* Accepts either a plain `ConfigProvider` or an `Effect` that produces one.
* When given an Effect, it is evaluated once when the layer is built.
*
* **Example** (Reading config from a JSON object)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect, Layer } from "effect"
*
* const TestLayer = ConfigProvider.layer(
*   ConfigProvider.fromUnknown({ port: 8080 })
* )
*
* const program = Effect.gen(function*() {
*   const port = yield* Config.Number("port")
*   return port
* })
*
* Effect.runSync(Effect.provide(program, TestLayer)) // => 8080
* ```
*
* @see {@link layerAdd} – add a provider without replacing the existing one
*
* @stability stable
* @category layers
* @since 4.0.0
*/
const layer = (self) => isEffect(self) ? effect(ConfigProvider)(self) : succeed$4(ConfigProvider)(self);
/**
* Creates a `ConfigProvider` backed by an in-memory JavaScript value
* (typically a parsed JSON object).
*
* **When to use**
*
* Use when you need deterministic config from an in-memory JavaScript value,
* such as in tests, embedded config, or parsed JSON.
*
* **Details**
*
* Path traversal follows standard JS rules: string segments index into object
* keys, numeric segments index into arrays. Returns `undefined` for any
* path that cannot be resolved. Never fails with `SourceError`.
*
* Primitive values (`number`, `boolean`, `bigint`) are stringified via
* `String(...)`.
*
* Literal empty strings are treated as missing values when loaded as values by
* default. Pass `{ preserveEmptyStrings: true }` to keep empty strings as
* explicit values.
*
* **Gotchas**
*
* Object keys and array lengths reflect the original input shape. A leaf value
* of `""` is treated as missing when that leaf is loaded, but the parent
* container still reports its original keys or length.
*
* **Example** (Providing config from a plain object)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const provider = ConfigProvider.fromUnknown({
*   database: {
*     host: "localhost",
*     port: 5432
*   }
* })
*
* const host = Config.String("host").parse(
*   provider.pipe(ConfigProvider.nested("database"))
* )
*
* Effect.runSync(host) // => "localhost"
* ```
*
* @see {@link fromEnv} – for environment variables
* @see {@link make} – for custom backing stores
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function fromUnknown(root, options) {
	const preserveEmptyStrings = options?.preserveEmptyStrings === true;
	return make$1((path) => succeed$2(nodeAtJson(root, path, preserveEmptyStrings)));
}
function nodeAtJson(root, path, preserveEmptyStrings) {
	let cur = root;
	for (const seg of path) {
		if (cur === null || cur === void 0) return void 0;
		if (Array.isArray(cur)) {
			if (typeof seg !== "number" || !Number.isInteger(seg) || seg < 0 || seg >= cur.length) return void 0;
			cur = cur[seg];
			continue;
		}
		if (isObject(cur)) {
			if (typeof seg !== "string") return void 0;
			if (!Object.hasOwn(cur, seg)) return void 0;
			cur = cur[seg];
			continue;
		}
		return;
	}
	return describeUnknown(cur, preserveEmptyStrings);
}
function describeUnknown(u, preserveEmptyStrings) {
	if (u === void 0 || u === null) return void 0;
	if (typeof u === "string") return stringNode(u, preserveEmptyStrings);
	if (typeof u === "number" || typeof u === "boolean" || typeof u === "bigint") return makeValue(String(u));
	if (Array.isArray(u)) return makeArray(u.length);
	if (isObject(u)) return makeRecord(new Set(Object.keys(u)));
	return makeValue(format(u));
}
function stringNode(value, preserveEmptyStrings) {
	const normalized = emptyStringAsMissing(value, preserveEmptyStrings);
	return normalized === void 0 ? void 0 : makeValue(normalized);
}
function emptyStringAsMissing(value, preserveEmptyStrings) {
	return value === "" && !preserveEmptyStrings ? void 0 : value;
}
/**
* Creates a `ConfigProvider` backed by an explicit environment record.
*
* **When to use**
*
* Use when a restricted runtime cannot evaluate the automatic environment
* detection performed by {@link fromEnv}, or whenever the environment record
* must be supplied explicitly.
*
* **Details**
*
* `undefined` values are ignored. Path lookup and child discovery otherwise
* use the same environment-variable semantics as {@link fromEnv}.
*
* Environment variable names are captured at construction time to establish
* record keys and array lengths. The supplied record remains live for value
* lookups, so updates to known paths are observed by later loads. Keys added
* after construction can be loaded directly, but do not appear in captured
* parent record keys or array lengths.
*
* Literal empty strings are treated as missing values by default. Pass
* `{ preserveEmptyStrings: true }` to keep empty strings as explicit values.
*
* @see {@link fromEnv} – automatically reads the runtime environment
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function fromEnvRecord(env, options) {
	const preserveEmptyStrings = options?.preserveEmptyStrings === true;
	const trie = buildEnvTrie(env);
	return make$1((path) => succeed$2(nodeAtEnv(trie, env, path, preserveEmptyStrings)));
}
/**
* Creates a `ConfigProvider` backed by environment variables.
*
* **When to use**
*
* Use to read configuration from `process.env`, which is the default when no
* provider is explicitly set, or pass a custom env record for testing.
*
* **Details**
*
* Path segments are joined with `_` for lookup, and env var names are split on
* `_` for child key discovery. This means `DATABASE_HOST=localhost` is
* accessible at both path `["DATABASE_HOST"]` and `["DATABASE", "HOST"]`, and
* the children of `MY_APP_HOST` and `MY_APP_PORT` are found at both
* `["MY_APP"]` and `["MY", "APP"]`. If all immediate children of a node have
* purely numeric names, the node is reported as an `Array`; otherwise as a
* `Record`.
*
* The default environment merges `process.env` and `import.meta.env` (when
* available). Override by passing `{ env: { ... } }`, which behaves like
* {@link fromEnvRecord}.
*
* Literal empty strings are treated as missing values when loaded as values by
* default. Pass `{ preserveEmptyStrings: true }` to keep empty strings as
* explicit values. Child discovery still reflects the environment variable
* names present in the source.
*
* Never fails with `SourceError` — all lookups are synchronous.
*
* **Gotchas**
*
* Without `env`, the environment is read once, when the first lookup effect
* runs, not when the provider is created. Later lookups, including those
* through providers derived with {@link mapInput}, {@link nested}, or
* {@link constantCase}, reuse that snapshot and do not observe later
* environment changes. Use `fromEnvRecord({ ...process.env })` to take the
* snapshot at a chosen moment.
*
* Discovered child keys never contain `_`, because `API_KEY` cannot be told
* apart from `API` containing `KEY`. A record schema at `["MY_APP"]` therefore
* sees the key `API` for `MY_APP_API_KEY`. Use a struct that declares `API_KEY`
* to read such variables.
*
* **Example** (Reading from a custom env record)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const provider = ConfigProvider.fromEnv({
*   env: {
*     DATABASE_HOST: "localhost",
*     DATABASE_PORT: "5432"
*   }
* })
*
* const host = Config.String("HOST").parse(
*   provider.pipe(ConfigProvider.nested("DATABASE"))
* )
*
* Effect.runSync(host) // => "localhost"
* ```
*
* @see {@link fromUnknown} – for JSON objects
* @see {@link fromEnvRecord} – for explicit records in restricted runtimes
* @see {@link constantCase} – bridge camelCase keys to SCREAMING_SNAKE_CASE
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
function fromEnv(options) {
	if (options?.env !== void 0) return fromEnvRecord(options.env, options);
	let provider;
	return make$1((path) => suspend$3(() => (provider ??= fromEnvRecord({
		...globalThis.process?.env,
		...import.meta.env
	}, options)).load(path)));
}
function buildEnvTrie(env) {
	const trie = {};
	for (const [name, value] of Object.entries(env)) {
		if (value === void 0) continue;
		const segments = name.split("_");
		let node = trie;
		for (const seg of segments) {
			const children = node.children ??= Object.create(null);
			node = children[seg] ??= {};
		}
	}
	return trie;
}
function nodeAtEnv(trie, env, path, preserveEmptyStrings) {
	const key = path.map(String).join("_");
	const leafValue = emptyStringAsMissing(Object.hasOwn(env, key) ? env[key] : void 0, preserveEmptyStrings);
	const trieNode = path.length === 0 ? trie : trieNodeAt(trie, key.split("_"));
	const children = trieNode?.children ? Object.keys(trieNode.children) : [];
	if (children.length === 0) return leafValue === void 0 ? void 0 : makeValue(leafValue);
	if (children.every(isCanonicalArrayIndex)) return makeArray(Math.max(...children.map((k) => parseInt(k, 10))) + 1, leafValue);
	return makeRecord(new Set(children), leafValue);
}
function trieNodeAt(root, segments) {
	let node = root;
	for (const segment of segments) {
		node = node.children?.[segment];
		if (!node) return void 0;
	}
	return node;
}

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Config.js
/**
* Descriptions of configuration values that can be read from a
* `ConfigProvider`. A `Config<T>` explains which keys to read, how to decode
* and validate them, and how to combine defaults, fallbacks, nested paths, and
* multiple settings. Configs are also Effects, so they can be yielded in
* `Effect.gen` after a provider has been supplied.
*
* @stability stable
* @since 4.0.0
*/
const TypeId = "~effect/Config";
/**
* Represents the error type produced when config loading or validation fails.
*
* **When to use**
*
* Use when you need to inspect config loading or validation failures.
*
* **Details**
*
* Wraps either:
* - A `SourceError` — the provider could not read data (I/O failure).
* - A `SchemaError` — the data was found but did not match the schema
*   (wrong type, out of range, missing key, etc.).
*
* @see {@link orElse} – recover from a ConfigError
* @see {@link withDefault} – provide a fallback when relevant input is absent
*
* @stability stable
* @category errors
* @since 4.0.0
*/
var ConfigError = class {
	_tag = "ConfigError";
	name = "ConfigError";
	cause;
	constructor(cause) {
		this.cause = cause;
		Object.defineProperty(this, "message", {
			value: cause.toString(),
			enumerable: false,
			configurable: true
		});
	}
	toString() {
		return `ConfigError(${this.message})`;
	}
};
const Proto = {
	.../*#__PURE__*/ Prototype({
		label: "Config",
		evaluate(fiber) {
			return this.parse(fiber.getRef(ConfigProvider));
		}
	}),
	[TypeId]: TypeId,
	toJSON() {
		return { _id: "Config" };
	}
};
function make(evaluator) {
	const self = Object.create(Proto);
	self.evaluator = evaluator;
	self.parse = (provider) => flatMapEager(evaluator(provider, []), fromResult);
	return self;
}
const evaluateAt = (self, provider, pathPrefix) => self.evaluator(provider, pathPrefix);
/**
* Transforms the parsed value of a config with a pure function.
*
* **When to use**
*
* Use when you need to transform a parsed config value with a function that
* cannot fail.
*
* **Gotchas**
*
* A function that throws, such as a brand constructor with checks, produces a
* defect rather than a `ConfigError`. Validate in the schema passed to
* {@link schema} instead, where `Schema.fromBrand` applies the constructor's
* checks. For other fallible transformations, use {@link mapEffect} and fail
* with a `ConfigError`.
*
* **Example** (Uppercasing a string config)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const upper = Config.String("name").pipe(
*   Config.map((s) => s.toUpperCase())
* )
*
* const provider = ConfigProvider.fromUnknown({ name: "alice" })
* Effect.runSync(upper.parse(provider)) // => "ALICE"
* ```
*
* @see {@link mapEffect} – when the transformation can fail
* @see {@link schema} – when a schema can validate the value
*
* @stability stable
* @category mapping
* @since 2.0.0
*/
const map = /*#__PURE__*/ dual(2, (self, f) => {
	return make((provider, pathPrefix) => map$3(evaluateAt(self, provider, pathPrefix), map$5(f)));
});
/**
* Provides a fallback config when parsing fails with a `ConfigError`.
*
* **When to use**
*
* Use when you need to try an alternative config source after the primary one
* fails.
*
* **Details**
*
* Unlike {@link withDefault}, this handles both semantic absence and **all**
* `ConfigError`s. The fallback function receives the error and returns a new
* `Config`.
*
* **Gotchas**
*
* The fallback's result replaces the original failure. If the fallback is
* absent, an outer {@link withDefault} or {@link option} can recover it. If the
* fallback fails, only its error propagates. Defects and interruptions never
* reach the fallback; they propagate unchanged.
*
* **Example** (Trying another port before using a default)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const port = Config.Int("PORT").pipe(
*   Config.orElse(() => Config.Int("BACKUP_PORT")),
*   Config.withDefault(3000)
* )
* const provider = ConfigProvider.fromUnknown({ PORT: "invalid", BACKUP_PORT: "8080" })
* await Effect.runPromise(port.parse(provider)) // => 8080
*
* const missingBackup = ConfigProvider.fromUnknown({ PORT: "invalid" })
* await Effect.runPromise(port.parse(missingBackup)) // => 3000
* ```
*
* @see {@link withDefault} – fallback only on semantic absence
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const orElse = /*#__PURE__*/ dual(2, (self, that) => {
	return make((provider, pathPrefix) => matchCauseEffect(evaluateAt(self, provider, pathPrefix), {
		onFailure: (cause) => {
			const error = findErrorOption(cause);
			return isSome(error) && cause.reasons.every(isFailReason) ? evaluateAt(that(error.value), provider, pathPrefix) : failCause$2(cause);
		},
		onSuccess: (resolution) => isFailure(resolution) ? evaluateAt(that(resolution.failure), provider, pathPrefix) : succeed$2(resolution)
	}));
});
/**
* Combines multiple configs into a single config that parses all of them.
*
* **When to use**
*
* Use when you need to group related configs into a tuple or named struct.
*
* **Details**
*
* Accepts a tuple (preserves positions), an iterable, or a record of configs.
* Returns a config whose parsed value mirrors the input shape.
* Record inputs use own enumerable string and symbol properties.
* Non-enumerable and inherited properties are ignored.
*
* A combined config is absent when any child is absent and no child fails.
* Validation and source errors propagate even when another child is absent.
* An outer {@link withDefault} replaces the entire absent group, while
* {@link option} returns `None`. Apply defaults to individual children to
* preserve the values of other children.
*
* Unlike a `Schema.Struct` passed to {@link schema}, `all` combines independent
* lookups. A struct validates an existing object and fails when required fields
* are missing; `all` can recover missing children through a group default.
*
* **Example** (Defaulting an incomplete config group)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const dbConfig = Config.all({
*   host: Config.String("host"),
*   port: Config.Number("port")
* }).pipe(Config.withDefault({ host: "localhost", port: 5432 }))
*
* const provider = ConfigProvider.fromUnknown({ host: "db.internal", port: 6000 })
* await Effect.runPromise(dbConfig.parse(provider)) // => { host: "db.internal", port: 6000 }
*
* const missingPort = ConfigProvider.fromUnknown({ host: "db.internal" })
* await Effect.runPromise(dbConfig.parse(missingPort)) // => { host: "localhost", port: 5432 }
* ```
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
function all(arg) {
	const configs = globalThis.Array.isArray(arg) ? arg : Symbol.iterator in arg ? [...arg] : arg;
	return make((provider, pathPrefix) => globalThis.Array.isArray(configs) ? mapEager(all$1(configs.map((config) => evaluateAt(config, provider, pathPrefix))), all$2) : mapEager(all$1(Object.fromEntries(ownEnumerableKeys(configs).map((key) => [key, evaluateAt(configs[key], provider, pathPrefix)]))), all$2));
}
/**
* Provides a fallback value when the config is absent.
*
* **When to use**
*
* Use when you need to make a config key optional with a sensible default.
*
* **Gotchas**
*
* Validation and source errors still propagate. For an {@link all} group, any
* absent child causes the default to replace the entire group unless another
* child fails. Apply defaults to individual children to preserve other values.
*
* A schema that successfully decodes absent input keeps its decoded value
* instead of using the default. Schema configs first represent a missing or
* incompatible provider shape as `undefined`; the default is used only when
* the schema rejects that value and no relevant input was found.
*
* **Example** (Defaulting a missing port)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const port = Config.Number("port").pipe(Config.withDefault(3000))
*
* const provider = ConfigProvider.fromUnknown({})
* Effect.runSync(port.parse(provider)) // => 3000
* ```
*
* @see {@link option} – returns `Option` instead of a default value
* @see {@link orElse} – catches all errors, not just absent input
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const withDefault = /*#__PURE__*/ dual(2, (self, defaultValue) => {
	return make((provider, pathPrefix) => mapEager(evaluateAt(self, provider, pathPrefix), (resolution) => isFailure(resolution) ? succeed$5(defaultValue) : resolution));
});
/**
* Makes a config optional: returns `Some(value)` on success and `None` when the
* config is absent.
*
* **When to use**
*
* Use when you need to handle a config key that may or may not be present.
*
* **Gotchas**
*
* Validation and source errors still propagate. For an {@link all} group, any
* absent child produces `None` unless another child fails. Successful values
* are always wrapped in `Some`, including `undefined` when the schema
* explicitly accepts it. Schema configs first represent a missing or
* incompatible provider shape as `undefined`; `None` is returned only when the
* schema rejects that value and no relevant input was found.
*
* **Example** (Reading optional config)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect, Option } from "effect"
*
* const maybePort = Config.option(Config.Number("port"))
*
* const provider = ConfigProvider.fromUnknown({})
* Effect.runSync(maybePort.parse(provider)) // => Option.none()
* ```
*
* @see {@link withDefault} – provide a concrete fallback value instead
*
* @stability stable
* @category combinators
* @since 2.0.0
*/
const option = (self) => self.pipe(map(some), withDefault(none()));
const isSourceError = (u) => isTagged(u, "SourceError");
const cursorToString = () => "<configuration>";
const mapReasons = (f) => (self) => catchCause$1(self, (cause) => failCause$2(fromReasons(cause.reasons.map(f))));
const loadCursor = (provider, path) => provider.load(path).pipe(mapReasons((reason) => isFailReason(reason) ? makeDieReason(reason.error).annotate(reasonAnnotations(reason)) : reason), mapEager((node) => ({
	provider,
	path,
	node,
	toString: cursorToString
})));
function loadChildren(cursor, keys) {
	const children = keys ?? (cursor.node?._tag === "Array" ? cursor.node : void 0);
	if (!children) return void_$1;
	const out = keys ? {} : [];
	const loop = (i) => {
		if (i < children.length) {
			const key = keys ? keys[i] : i;
			return flatMap$2(loadCursor(cursor.provider, [...cursor.path, key]), (child) => {
				if (!keys || child.node !== void 0) assignProperty(out, key, child);
				return loop(i + 1);
			});
		}
		return succeed$2(out);
	};
	return loop(0);
}
const decodeFromCursor = (ast, decode) => decodeTo(unknown, ast, new Transformation(transformEffect((input) => decode(input)), passthrough()));
const isScalarInput = (ast) => {
	switch (ast._tag) {
		case "Union": return ast.types.every(isScalarInput);
		case "Objects":
		case "Arrays":
		case "Suspend": return false;
		default: return true;
	}
};
const hasProviderInput = (ast, node) => {
	switch (ast._tag) {
		case "Objects": return node?._tag === "Record";
		case "Arrays": return node?._tag === "Array";
		case "Union": return ast.types.some((ast) => hasProviderInput(ast, node));
		case "Suspend": return hasProviderInput(ast.thunk(), node);
		default: return node?.value !== void 0;
	}
};
const toConfigCursorAST = /*#__PURE__*/ memoize((root) => {
	const seen = /* @__PURE__ */ new WeakSet();
	const recur = applyToSelfOrLastLinkEncoding((ast) => {
		seen.add(ast);
		switch (ast._tag) {
			case "Objects": return decodeFromCursor(ast.recur(recur, (ast) => ast), (cursor) => suspend$3(() => {
				if (cursor.node?._tag !== "Record") return void_$1;
				const node = cursor.node;
				const keys = /* @__PURE__ */ new Set();
				for (const property of ast.propertySignatures) if (typeof property.name === "string") keys.add(property.name);
				if (ast.indexSignatures.length > 0) {
					const input = {};
					for (const key of node.keys) assignProperty(input, key, void 0);
					for (const is of ast.indexSignatures) for (const key of getIndexSignatureKeys(input, is.parameter)) if (typeof key === "string") keys.add(key);
				}
				return loadChildren(cursor, [...keys]);
			}));
			case "Arrays": return decodeFromCursor(ast.recur(recur), (cursor) => suspend$3(() => loadChildren(cursor)));
			case "Union":
				for (const member of ast.types) recur(member);
				if (!isScalarInput(ast)) return ast.recur(recur);
				break;
			case "Suspend": {
				const target = ast.thunk();
				if (!seen.has(target)) recur(target);
				return ast.recur(recur);
			}
			case "Declaration":
			case "Any": throw new globalThis.Error("Config.schema does not support opaque StringTree encodings", { cause: ast });
		}
		return decodeFromCursor(ast, (cursor) => succeed$2(cursor.node?.value));
	});
	return recur(root);
});
/**
* Creates a `Config<T>` from a `Schema.Codec`.
*
* **When to use**
*
* Use when you need to read structured or schema-validated configuration.
*
* **Details**
*
* The optional `path` sets the local path segment(s) for the config lookup.
* It is appended to the logical path prefix accumulated from outer
* {@link nested} calls. Pass a single string for a flat key or an array for
* nested paths.
*
* Convenience constructors such as `String`, `Number`, and `Boolean` delegate
* to this API.
*
* The codec is converted to its canonical `StringTree` form. Its encoded shape
* determines how provider data is loaded: scalar schemas read a co-located
* scalar value, object schemas read declared properties and matching record
* keys, and array schemas read indexed children. A mixed-shape union loads each
* member according to that member's shape before applying the union's mode and
* checks.
*
* At the config's lookup path, a missing node or a node that cannot provide the
* representation required by the schema is decoded as `undefined`. Missing
* object properties remain omitted so the schema's property semantics still
* apply. Decoding success always wins, even when no provider input was found.
* For example,
* `Schema.UndefinedOr(Schema.String)` decodes to `undefined` and is not replaced
* by {@link withDefault}. If decoding fails and no relevant representation was
* found, the config is absent. Invalid data in a relevant representation is a
* validation failure. Provider `SourceError`s are always failures.
*
* **Gotchas**
*
* Plain `Schema.Array` and `Schema.Record` schemas use structural provider
* input. Use {@link Array} or {@link Record} when a flat separated string must
* also be accepted.
*
* `Schema.Struct` and {@link all} describe different lookup models. An
* existing object, even an empty one, is validated as a whole by a struct;
* missing required fields cause a validation failure. An `all` group combines
* independent lookups and is absent if any child is absent and none fail.
*
* The canonical `StringTree` encoding must expose a concrete scalar, object,
* array, or union shape. Opaque encodings such as `Schema.Any`,
* `Schema.Unknown`, `Schema.ObjectKeyword`, `Schema.Json`, and
* `Schema.MutableJson` are rejected synchronously when this config is
* constructed, including when they are nested in another schema. Suspended
* recursive schemas remain supported when their eventual shape is concrete.
* Declarations such as `Schema.URL` also remain supported when their canonical
* encoding has a concrete shape. To read arbitrary JSON from one scalar value,
* use `Schema.fromJsonString(Schema.Json)`.
*
* **Example** (Reading a structured config)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect, Schema } from "effect"
*
* const DbConfig = Config.schema(
*   Schema.Struct({
*     host: Schema.String,
*     port: Schema.Int
*   }),
*   "db"
* )
*
* const provider = ConfigProvider.fromUnknown({
*   db: { host: "localhost", port: 5432 }
* })
*
* Effect.runSync(DbConfig.parse(provider)) // => { host: "localhost", port: 5432 }
* ```
*
* @see {@link String} / {@link Number} / {@link Boolean} – shortcuts for
*   single-value configs
*
* @stability stable
* @category schemas
* @since 4.0.0
*/
function schema(codec, path) {
	const codecStringTree = toCodecStringTree(codec);
	const encodedAst = toEncoded(codecStringTree.ast);
	const decodeCursor = decodeUnknownEffect(make$9(toConfigCursorAST(codecStringTree.ast)));
	const localPath = typeof path === "string" ? [path] : path ?? [];
	return make((provider, pathPrefix) => {
		const fullPath = [...pathPrefix, ...localPath];
		return loadCursor(provider, fullPath).pipe(flatMapEager((cursor) => decodeCursor(cursor).pipe(mapEager(succeed$5), catchEager((issue) => {
			const error = new ConfigError(new SchemaError(fullPath.length > 0 ? new Pointer(fullPath, issue) : issue));
			return hasProviderInput(encodedAst, cursor.node) ? fail$2(error) : succeed$2(fail$4(error));
		}))), mapReasons((reason) => isDieReason(reason) && isSourceError(reason.defect) ? makeFailReason(new ConfigError(reason.defect)).annotate(reasonAnnotations(reason)) : reason));
	});
}
const isPath = (u) => isString(u) || globalThis.Array.isArray(u);
/**
* Creates a config for a single string value.
*
* **When to use**
*
* Use when reading a single string env var or config key.
*
* **Details**
*
* Shortcut for `Config.schema(Schema.String, name)`.
*
* **Example** (Reading a string config)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const host = Config.String("HOST")
*
* const provider = ConfigProvider.fromUnknown({ HOST: "localhost" })
* Effect.runSync(host.parse(provider)) // => "localhost"
* ```
*
* @see {@link NonEmptyString} – rejects empty strings
* @see {@link schema} – for more complex types
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
function String$1(name) {
	return schema(String$2, name);
}
/**
* Creates a config for an integer value. Rejects floats.
*
* **When to use**
*
* Use to read a numeric config value that must be an integer.
*
* **Details**
*
* Shortcut for `Config.schema(Schema.Int, name)`.
*
* @see {@link Number} for accepting any number
* @see {@link Port} for accepting only integers in `1` through `65535`
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function Int(name) {
	return schema(Int$1, name);
}
/**
* Creates a config that only accepts one of the specified literal values.
*
* **When to use**
*
* Use to restrict a config to a fixed set of allowed literal values.
*
* **Details**
*
* Shortcut for `Config.schema(Schema.Literals(literals), name)`.
*
* **Example** (Restricting to a set of literals)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const env = Config.Literals(["development", "production"], "ENV")
* const provider = ConfigProvider.fromUnknown({ ENV: "development" })
* Effect.runSync(env.parse(provider)) // => "development"
* ```
*
* @see {@link Literal} for accepting one specific literal value
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
function Literals(literals, name) {
	return schema(Literals$1(literals), name);
}
function Array$1(value, pathOrOptions, options) {
	const hasPath = isPath(pathOrOptions);
	const resolvedOptions = hasPath ? options : pathOrOptions;
	const array = ArraySchema(value);
	const separator = resolvedOptions?.separator ?? ",";
	const arrayString = String$2.pipe(decodeTo$1(toCodecStringTree(array), {
		decode: split(resolvedOptions),
		encode: compose(passthrough({ strict: false }), transform((input) => input.join(separator)))
	}));
	return schema(Union([arrayString, array]), hasPath ? pathOrOptions : void 0);
}
function Record(key, value, pathOrOptions, options) {
	const hasPath = isPath(pathOrOptions);
	const record = Record$1(key, value);
	const split = splitKeyValue(hasPath ? options : pathOrOptions);
	const recordString = String$2.pipe(decodeTo$1(toCodecStringTree(record), {
		decode: split.decode,
		encode: compose(passthrough({ strict: false }), split.encode)
	}));
	return schema(Union([record, recordString]), hasPath ? pathOrOptions : void 0);
}
/**
* Creates a config for a boolean value parsed from common string
* representations.
*
* **When to use**
*
* Use to read boolean flags from string-like config sources.
*
* **Details**
*
* Accepted values: `true`, `false`, `yes`, `no`, `on`, `off`, `1`, `0`,
* `y`, `n`.
*
* **Example** (Reading a boolean flag)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const program = Config.Boolean("FEATURE_FLAG")
*
* const provider = ConfigProvider.fromEnv({
*   env: {
*     FEATURE_FLAG: "yes"
*   }
* })
*
* Effect.runSync(
*   program.pipe(Effect.provideService(ConfigProvider.ConfigProvider, provider))
* ) // => true
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
function Boolean(name) {
	return schema(BooleanLiterals, name);
}
/**
* Creates a config for a redacted string value. The parsed result is wrapped
* in a `Redacted` container that hides the value from logs and `toString`.
*
* **When to use**
*
* Use to read secret string settings that should not be exposed in logs or
* string output.
*
* **Details**
*
* Shortcut for `Config.schema(Schema.Redacted(Schema.String), name)`.
*
* **Example** (Reading a secret)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const program = Config.Redacted("API_KEY").pipe(Effect.map(String))
*
* const provider = ConfigProvider.fromEnv({
*   env: {
*     API_KEY: "sk-1234567890abcdef"
*   }
* })
*
* Effect.runSync(
*   program.pipe(Effect.provideService(ConfigProvider.ConfigProvider, provider))
* ) // => "<redacted>"
* ```
*
* @see {@link String} for non-secret string settings
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
function Redacted(name) {
	return schema(Redacted$1(String$2), name);
}
/**
* Creates a config for a `URL` value parsed from a string.
*
* **When to use**
*
* Use to read configuration values that must be valid URL strings.
*
* **Details**
*
* This is a shortcut for `Config.schema(Schema.URL, name)`.
*
* **Gotchas**
*
* Fails if the string cannot be parsed by the `URL` constructor.
*
* **Example** (Reading a URL)
*
* ```ts import.meta.vitest
* import { Config, ConfigProvider, Effect } from "effect"
*
* const program = Config.URL("URL").pipe(Effect.map((url) => url.href))
*
* const provider = ConfigProvider.fromEnv({
*   env: {
*     URL: "https://example.com"
*   }
* })
*
* Effect.runSync(
*   program.pipe(Effect.provideService(ConfigProvider.ConfigProvider, provider))
* ) // => "https://example.com/"
* ```
*
* @see {@link schema} for decoding configuration values with a custom codec
*
* @stability stable
* @category constructors
* @since 3.11.0
*/
function URL(name) {
	return schema(URL$1, name);
}

export { Array$1 as Array, Boolean, ConfigError, ConfigProvider, Int, Literals, Record, Redacted, String$1 as String, URL, all, append, awaitAll, await_, bytes, callback, catchTag, clear, concat, decodeText, die, drainFork, empty, end, endUnsafe, ensuring, fail, failCauseUnsafe, filter, fromChannel, fromEffect, fromEffectDrain, fromEnvRecord, fromInputUnsafe, fromIterable, fromPubSub, fromPull, fromQueue, fromReadableStream, fromTransform, fromUnknown, get, getCurrent, interrupt, interruptAll, interruptWhen, isGreaterThan, isPubSub, isStream, join, joinAll, layer, limitBytes, make$2 as make, make$4 as make$1, make$6 as make$2, make$7 as make$3, make$8 as make$4, makeUnsafe, map, map$1, mapAccum, mapDone, mapEffect, mapError, mebibytes, merge, mergeEffect, mkArrayBuffer, mkString, mkUint8Array, offer, offerUnsafe, onEnd, option, orElse, paginate, pipeThroughChannel, poll, publish, publishUnsafe, remainingUnsafe, run, runCollect, runDrain, runForEach, runForEachArray, runIn, schema, set, sliding, splitLines, subscribe, suspend, take, takeAll, takeAll$1, takeN, takeUpTo, tapError, tapSink, toNumber, toPull, toPullScoped, toReadableStream, toReadableStreamEffect, toTransform, transduce, unbounded, unbounded$1, unwrap, unwrap$1, withDefault, withPermit };