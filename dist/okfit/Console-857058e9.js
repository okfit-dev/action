import { ConsoleRef, sync$2 as sync, withFiber$1 as withFiber } from "./Effect-6ccf44c2.js";

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/Console.js
/**
* Context reference for the current console service in the Effect system, allowing access to the active console implementation from within the Effect context.
*
* **When to use**
*
* Use when you need an effect to run against a provided console implementation,
* such as tests or alternate runtimes, rather than the default console.
*
* **Details**
*
* When no override is provided, the reference resolves to `globalThis.console`.
*
* **Example** (Accessing the current console)
*
* ```ts import.meta.vitest
* import { Console, Effect } from "effect"
*
* const messages: Array<unknown> = []
* const testConsole: Console.Console = Object.assign(Object.create(console), {
*   log: (...args: ReadonlyArray<unknown>) => messages.push(...args)
* })
* const program = Console.consoleWith((console) =>
*   Effect.sync(() => {
*     console.log("Hello from current console!")
*   })
* )
*
* Effect.runSync(Effect.provideService(program, Console.Console, testConsole))
* messages // => ["Hello from current console!"]
* ```
*
* @see {@link consoleWith} for using the current console service inside an effect
*
* @stability stable
* @category services
* @since 2.0.0
*/
const Console = ConsoleRef;
/**
* Creates an Effect that provides access to the current console service and lets you perform operations with it within an Effect context.
*
* **Example** (Accessing the current console service)
*
* ```ts import.meta.vitest
* import { Console, Effect } from "effect"
*
* const messages: Array<unknown> = []
* const testConsole: Console.Console = Object.assign(Object.create(console), {
*   log: (...args: ReadonlyArray<unknown>) => messages.push(...args),
*   error: (...args: ReadonlyArray<unknown>) => messages.push(...args)
* })
* const program = Console.consoleWith((console) =>
*   Effect.sync(() => {
*     console.log("Hello, world!")
*     console.error("This is an error message")
*   })
* )
*
* Effect.runSync(Effect.provideService(program, Console.Console, testConsole))
* messages // => ["Hello, world!", "This is an error message"]
* ```
*
* @stability stable
* @category constructors
* @since 2.0.0
*/
const consoleWith = (f) => withFiber((fiber) => f(fiber.getRef(Console)));
/**
* Writes an error-level message to the console, typically displayed with error
* styling by the active console implementation.
*
* **Example** (Writing error messages)
*
* ```ts import.meta.vitest
* import { Console, Effect } from "effect"
*
* const messages: Array<ReadonlyArray<unknown>> = []
* const testConsole: Console.Console = Object.assign(Object.create(console), {
*   error: (...args: ReadonlyArray<unknown>) => messages.push(args)
* })
* const program = Effect.gen(function*() {
*   yield* Console.error("Something went wrong!")
*   yield* Console.error("Error details:", {
*     code: 500,
*     message: "Internal Server Error"
*   })
* })
*
* Effect.runSync(Effect.provideService(program, Console.Console, testConsole))
* const expected = [
*   ["Something went wrong!"],
*   ["Error details:", { code: 500, message: "Internal Server Error" }]
* ]
* messages // => expected
* ```
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const error = (...args) => consoleWith((console) => sync(() => {
	console.error(...args);
}));
/**
* Logs a general-purpose message to the console.
*
* **Example** (Writing log messages)
*
* ```ts import.meta.vitest
* import { Console, Effect } from "effect"
*
* const messages: Array<ReadonlyArray<unknown>> = []
* const testConsole: Console.Console = Object.assign(Object.create(console), {
*   log: (...args: ReadonlyArray<unknown>) => messages.push(args)
* })
* const program = Effect.gen(function*() {
*   yield* Console.log("Hello, world!")
*   yield* Console.log("User data:", { name: "John", age: 30 })
*   yield* Console.log("Processing", 42, "items")
* })
*
* Effect.runSync(Effect.provideService(program, Console.Console, testConsole))
* const expected = [
*   ["Hello, world!"],
*   ["User data:", { name: "John", age: 30 }],
*   ["Processing", 42, "items"]
* ]
* messages // => expected
* ```
*
* @stability stable
* @category accessors
* @since 2.0.0
*/
const log = (...args) => consoleWith((console) => sync(() => {
	console.log(...args);
}));

export { Console, error, log };