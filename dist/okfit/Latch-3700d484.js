import { makeLatch, makeLatchUnsafe } from "./Effect-6ccf44c2.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Latch.js
/**
* Creates a `Latch` synchronously, outside of `Effect`.
*
* **When to use**
*
* Use when you need to allocate a `Latch` synchronously outside an Effect
* workflow.
*
* **Details**
*
* The latch starts closed by default; pass `true` to create it open.
*
* **Example** (Creating a latch unsafely)
*
* ```ts import.meta.vitest
* import { Effect, Fiber, Latch } from "effect"
*
* const latch = Latch.makeUnsafe(false)
* const waiter = latch.await.pipe(Effect.as("opened"))
*
* const program = Effect.gen(function*() {
*   const fiber = yield* Effect.forkChild(waiter)
*   yield* latch.open
*   return yield* Fiber.join(fiber)
* })
*
* await Effect.runPromise(program) // => "opened"
* ```
*
* @see {@link make} for creating a latch inside Effect code
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const makeUnsafe = makeLatchUnsafe;
/**
* Creates a `Latch` inside `Effect`.
*
* **When to use**
*
* Use to create a latch for coordinating fibers inside Effect code.
*
* **Details**
*
* The latch starts closed by default; pass `true` to create it open.
*
* **Example** (Creating a latch)
*
* ```ts import.meta.vitest
* import { Effect, Fiber, Latch } from "effect"
*
* const program = Effect.gen(function*() {
*   const latch = yield* Latch.make(false)
*   const waiter = latch.await.pipe(Effect.as("opened"))
*
*   const fiber = yield* Effect.forkChild(waiter)
*   yield* latch.open
*   return yield* Fiber.join(fiber)
* })
*
* await Effect.runPromise(program) // => "opened"
* ```
*
* @see {@link makeUnsafe} for synchronous allocation outside Effect code
*
* @stability stable
* @category constructors
* @since 4.0.0
*/
const make = makeLatch;

export { make, makeUnsafe };