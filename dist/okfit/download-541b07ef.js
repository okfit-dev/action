import { causeMessage } from "./UntrustedText-cad55180.js";
import { errorCodeField, readField, sealSpan } from "./importer-5c2589b6.js";
import { Class$1 as Class, Reference, Service, TaggedError, _await, acquireRelease, addFinalizer, addFinalizer$1, all, andThen, annotateCurrentSpan, as, asVoid, build, cached, callback, catchDefect, catchDone, catchIf, catchTag, catch_, constVoid, counter, decode as decode$2, die, divideUnsafe, done$1 as done, dual, effect, encode, exists, exit, fail, fail$4 as fail$1, failCause, findErrorOption, flatMap, flatMap$3 as flatMap$2, flatMap$4 as flatMap$1, flatMapNullishOr, flatten$1 as flatten, fn, fnUntraced, forkChild, forkScoped, fromNullishOr, fromResult, fromUndefinedOr, gen, get$1 as get, getOrUndefined$2 as getOrUndefined, hasProperty, histogram, ignore, isFailure, isFailure$1, isNone, isSome, isSuccess$1 as isSuccess, logDebug, logWarning, make$1 as make$2, map, map$5 as map$1, mapError, match as match$1, match$3 as match, matchEffect, none, of, option, orElseSucceed, pipeArguments, promise, provide$1 as provide, provideService, raceFirst, random$1 as random, result, runSync, scoped, seconds, sleep, some, succeed, succeed$1 as succeed$2, succeed$2 as succeed$1, succeed$5 as succeed$3, suspend, symbol as symbol$1, symbol$1 as symbol, sync, tap, timeoutOption, timeoutOrElse, toSeconds, tryPromise, try_, try_$1, uninterruptible, void_, withFiber, withSpan, withTracerEnabled } from "./Effect-6ccf44c2.js";
import { FileSystem, Path, PlatformError, Stdio, badArgument, isPlatformError, systemError } from "./Walker-aed6ff97.js";
import { ArraySchema, Boolean, Class as Class$1, DateTimeUtc, Defect, InvalidValue, Literal, Literals, Number as Number$1, Record, Redacted, String as String$1, Struct, TaggedError as TaggedError$1, Unknown, brand, check, currentTimeNanos, decodeString, decodeTo, decodeUnknownEffect, decodeUnknownOption, encode as encode$1, encodeEffect, is, isRedacted, make$1 as make$3, make$2 as make$4, makeFilter, optionalKey, transformEffect, value, withConstructorDefault } from "./Schema-b8c1f87f.js";
import { AtomicFile, BY_MANAGER, CheckoutLockProcess, ChildProcessSpawner, Digest$1 as Digest, HttpMetrics, HttpRedaction, HttpTracing, LoadStop, MAX_MODULE_BYTES, PluginRecord, RECORD_FILE, ResponseBody, catchCauseAlways, checkEntry, copyLock, errorLine, findCached, fromReadable, get as get$1, getAndSet, isStandardCommand, lockOwner, make$1 as make$6, make$2 as make$7, make$3 as make$5, mapCauseValues, observeExitStatus, observeSpawn, parsePackage, pipeTo, registryUrl, set, sha1, sha256, sha384, sha512, syncEntry, toArrayBuffer, toReadable, untrustedLine, unveiled, updateAndGet, veil } from "./lock-ead362fc.js";
import { DecodeError, HttpClient, HttpClientError, MaxBodySize, StatusCodeError, TransportError, TypeId as TypeId$1, TypeId$1 as TypeId, empty$2 as empty, followRedirects, fromInput as fromInput$1, fromInput$1 as fromInput, fromSetCookie, fromWeb, inspect, layerMergedContext, make as make$8, remove, removeMany, transform } from "./HttpClient-e85b1998.js";
import { Readable } from "node:stream";
import * as Consumers from "node:stream/consumers";
import { Undici_exports } from "./Undici-15fc58db.js";
import { catchTag as catchTag$1, concat, decodeText, fail as fail$2, fromEffectDrain, fromPull, fromReadableStream, fromTransform, interrupt, interruptWhen, limitBytes, makeUnsafe, map$1 as map$2, mapAccum, mapEffect, mapError as mapError$1, mergeEffect, mkString, pipeThroughChannel, runCollect, runDrain, runForEach, tapSink, unwrap } from "./Config-744ecd36.js";

// ../../node_modules/.pnpm/@effected+source@0.6.1/node_modules/@effected/source/LineSplitter.js
const LF = 10;
const CR = 13;
const isHighSurrogate = (unit) => unit >= 55296 && unit <= 56319;
const isLowSurrogate = (unit) => unit >= 56320 && unit <= 57343;
const TEXT_BREAK = /[\r\n]/g;
const textUnits = (lfOnly) => {
	let pending = "";
	const end = (tail) => {
		const line = pending + tail;
		pending = "";
		return line;
	};
	return {
		widest: 2,
		empty: "",
		at: (chunk, index) => chunk.charCodeAt(index),
		slice: (chunk, from, to) => chunk.slice(from, to),
		nextBreak: (chunk, from) => {
			if (lfOnly) return chunk.indexOf("\n", from);
			TEXT_BREAK.lastIndex = from;
			return TEXT_BREAK.exec(chunk)?.index ?? -1;
		},
		cutAt: (cut, unit) => isHighSurrogate(unit(cut - 1)) && isLowSurrogate(unit(cut)) ? cut - 1 : cut,
		held: () => pending.length,
		heldAt: (index) => pending.charCodeAt(index),
		hold: (segment) => {
			pending += segment;
		},
		take: (count) => {
			const piece = pending.slice(0, count);
			pending = pending.slice(count);
			return piece;
		},
		end,
		head: (tail, count) => {
			const text = end(tail.slice(0, count)).slice(0, count);
			return isHighSurrogate(text.charCodeAt(text.length - 1)) ? text.slice(0, -1) : text;
		}
	};
};
const NO_BYTES = /* @__PURE__ */ new Uint8Array(0);
const NOT_UTF8 = { _tag: "LineNotUtf8" };
/** A UTF-8 byte that is not the first of its character. */
const isContinuation = (byte) => (byte & 192) === 128;
/**
* Bytes, decoded a line at a time. LF and CR never occur inside a UTF-8 sequence, so a split at either never cuts a
* character, and a line that is not UTF-8 spoils none of the lines around it.
*/
const byteUnits = (lfOnly, limit, report) => {
	const decoder = new TextDecoder("utf-8", {
		ignoreBOM: true,
		fatal: report
	});
	let buffer = NO_BYTES;
	let size = 0;
	let first = true;
	const hold = (segment) => {
		const need = size + segment.length;
		if (need > buffer.length) {
			const grown = new Uint8Array(Math.max(need, Math.min(limit, buffer.length * 2)));
			grown.set(buffer.subarray(0, size));
			buffer = grown;
		}
		buffer.set(segment, size);
		size = need;
	};
	/** `bytes` without the byte-order mark of the stream, once. */
	const opened = (bytes) => {
		const marked = first && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191;
		first = false;
		return marked ? bytes.subarray(3) : bytes;
	};
	const decode = (bytes) => {
		const line = opened(bytes);
		if (line.length === 0) return "";
		if (!report) return decoder.decode(line);
		try {
			return decoder.decode(line);
		} catch {
			return NOT_UTF8;
		}
	};
	/** What is held and `tail`, as one run of bytes. A line wholly inside one chunk is read from it with no copy. */
	const whole = (tail) => {
		if (size === 0) return tail;
		hold(tail);
		const bytes = buffer.subarray(0, size);
		buffer = NO_BYTES;
		size = 0;
		return bytes;
	};
	return {
		widest: 4,
		empty: NO_BYTES,
		at: (chunk, index) => chunk[index],
		slice: (chunk, from, to) => chunk.subarray(from, to),
		nextBreak: (chunk, from) => {
			if (lfOnly) return chunk.indexOf(LF, from);
			for (let index = from; index < chunk.length; index++) {
				const byte = chunk[index];
				if (byte === LF || byte === CR) return index;
			}
			return -1;
		},
		cutAt: (cut, unit) => {
			let at = cut;
			while (cut - at < 3 && isContinuation(unit(at))) at--;
			return isContinuation(unit(at)) ? cut : at;
		},
		held: () => size,
		heldAt: (index) => buffer[index],
		hold,
		take: (count) => {
			const piece = decode(buffer.subarray(0, count));
			buffer.copyWithin(0, count, size);
			size -= count;
			return piece;
		},
		end: (tail) => decode(whole(tail)),
		head: (tail, count) => {
			const bytes = opened(whole(tail.subarray(0, count)).subarray(0, count));
			return new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes, { stream: true });
		}
	};
};
const limitOf = (options, member) => {
	if (Number.isNaN(options.limit)) throw new RangeError(`LineSplitter.${member}: limit must be a number, received NaN, which would bound nothing`);
	return Math.floor(options.limit);
};
/** The one state machine, over either kind of chunk. */
const machine = (units, limit, options) => {
	const max = options.overflow === "truncate" ? Math.max(units.widest, limit) : limit;
	const continuation = options.overflow === "truncate" ? options.continuation ?? "" : "";
	/** The last chunk ended with a CR, so an LF that opens the next one is the same break. */
	let midCRLF = false;
	/** The current line was reported: its text up to the next break is dropped. */
	let dropping = false;
	/** The current line was cut at least once, so its next piece continues it. */
	let cut = false;
	/** An over-long line finished the splitter. */
	let finished = false;
	const marked = (piece) => cut && typeof piece === "string" ? `${continuation}${piece}` : piece;
	/** Emit pieces of the line until what is held and the rest of `segment`, which is returned, fit the limit. */
	const pieces = (segment, out) => {
		let rest = segment;
		while (units.held() + rest.length > max) {
			const held = units.held();
			const text = rest;
			const at = units.cutAt(max, (index) => index < held ? units.heldAt(index) : units.at(text, index - held));
			if (at > held) {
				units.hold(units.slice(rest, 0, at - held));
				rest = units.slice(rest, at - held, rest.length);
			}
			out.push(marked(units.take(at)));
			cut = true;
		}
		return rest;
	};
	return {
		get held() {
			return units.held();
		},
		push: (chunk) => {
			const out = [];
			if (finished || chunk.length === 0) return out;
			let from = midCRLF && units.at(chunk, 0) === LF ? 1 : 0;
			midCRLF = false;
			while (from < chunk.length) {
				const index = units.nextBreak(chunk, from);
				const ends = index !== -1;
				let segment = units.slice(chunk, from, ends ? index : chunk.length);
				if (!dropping && units.held() + segment.length > max) {
					if (options.overflow === "truncate") segment = pieces(segment, out);
					else {
						const head = units.head(segment, Math.max(0, Math.floor(options.head ?? 0)));
						out.push({
							_tag: "LineOverflow",
							head,
							limit
						});
						if (options.overflow === "fail") {
							finished = true;
							return out;
						}
						dropping = true;
					}
				}
				if (!ends) {
					if (!dropping) units.hold(segment);
					break;
				}
				if (!dropping) out.push(marked(units.end(segment)));
				dropping = false;
				cut = false;
				from = index + 1;
				if (units.at(chunk, index) === CR) {
					if (from === chunk.length) midCRLF = true;
					else if (units.at(chunk, from) === LF) from++;
				}
			}
			return out;
		},
		flush: () => {
			if (units.held() === 0) return [];
			const line = marked(units.end(units.empty));
			cut = false;
			return [line];
		}
	};
};
/**
* Splits the chunks of a stream into lines without ever holding more than a limit for the line not yet ended,
* whatever the stream carries.
*
* @remarks
* A line has no length until its break arrives, so a splitter with no bound holds whatever a child process or a peer
* chooses to send. This one takes the bound and what to do with a line past it: `"fail"`, `"drop"` or `"truncate"`.
*
* It is a push machine with no stream library behind it: {@link ChunkSplitter.push} each chunk, then
* {@link ChunkSplitter.flush} at the end. Where the chunks fall never changes a line: a break, a character and a
* byte-order mark split across two chunks each read as they would whole. An empty line is a line, and a stream that
* ends in a break has no empty line after it.
*
* {@link LineSplitter.text} takes text that is already decoded and counts UTF-16 code units. {@link LineSplitter.bytes}
* takes UTF-8, counts bytes, and decodes each line whole.
*
* In an Effect `Stream`, one splitter is the state of a `Stream.mapAccum`, and `flush` its `onHalt`.
*
* @example
* ```ts
* import { LineSplitter } from "@effected/source";
*
* const splitter = LineSplitter.text({ limit: 8, overflow: "truncate", continuation: "> " });
* splitter.push("one\r"); // ["one"]
* splitter.push("\ntwo, then"); // ["two, the"]
* splitter.flush(); // ["> n"]
* ```
*
* @public
*/
var LineSplitter = class {
	constructor() {}
	static text(options) {
		return machine(textUnits(options.lineBreaks === "lf"), limitOf(options, "text"), options);
	}
	static bytes(options) {
		const limit = limitOf(options, "bytes");
		const report = "invalidUtf8" in options && options.invalidUtf8 === "report";
		return machine(byteUnits(options.lineBreaks === "lf", limit, report), limit, options);
	}
};

// ../../node_modules/.pnpm/@effected+files@0.18.1_effect@4.2.2/node_modules/@effected/files/AtomicDirectory.js
/**
* {@link AtomicDirectory.write} could not lay down or promote a directory.
*
* @remarks
* `operation` names the step that failed:
*
* - `validate` — `root` names no directory of its own (it normalises to a
*   basename of `.` or `..`), or a file path is empty, absolute, or climbs
*   out of the directory. Nothing was touched.
* - `clear` — leftover staging or a leftover old tree from an earlier run
*   could not be removed. The live directory is untouched.
* - `stage` — the staging directory could not be created.
* - `write` — a file, or one of its parent directories, could not be
*   written into staging, or synced there under
*   {@link AtomicDirectoryOptions.syncDirectory}. The live directory is
*   untouched.
* - `promote` — one of the two renames failed, or, with `replaced: true`,
*   both succeeded and the sync of the directory that holds `root` failed. If the first (live to
*   `.<name>.old`) failed, the live directory is untouched; if the second
*   (staging to live) failed, the live directory is absent, with the old
*   tree complete in `.<name>.old` and the new one complete in staging.
*   No tree is ever partial; the next call puts the old tree back under
*   `root` before it stages, then writes again.
* - `cleanup` — the new tree is live and complete, but removing the old
*   one from `.<name>.old` failed. The next call removes it, so a caller
*   that only needs the new tree in place may treat this as success.
*
* `path` is the path the step was working on: the offending relative path
* for a file's `validate`, the root as given for the root's, and an
* absolute or root-relative path otherwise. `cause` keeps the underlying
* failure, usually a `PlatformError`.
*
* @public
*/
var AtomicDirectoryError = class extends TaggedError$1()("AtomicDirectoryError", {
	/** The step that failed. */
	operation: Literals([
		"validate",
		"clear",
		"stage",
		"write",
		"promote",
		"cleanup"
	]),
	/**
	* `true` when the new tree is already live and complete and only {@link AtomicDirectoryOptions.syncDirectory}'s sync
	* of the directory that holds it failed, so the replacement may not survive a power loss. The old tree is still in
	* `.<name>.old`. Absent for every other failure.
	*/
	replaced: optionalKey(Literal(true)),
	/** The path the step was working on. */
	path: String$1,
	/** The underlying failure, preserved structurally. */
	cause: Defect()
}) {
	get message() {
		const detail = causeMessage(this.cause);
		const at = JSON.stringify(this.path);
		const head = this.replaced === true ? `the directory was replaced, but syncing ${at} failed` : `atomic directory ${this.operation} failed for ${at}`;
		return detail === void 0 ? head : `${head}: ${detail}`;
	}
};
/** `path` without trailing `/` or `\`, so a root's basename is its own name; a loop, since the regex form backtracks on long runs. */
const stripTrailingSeparators = (path) => {
	let end = path.length;
	while (end > 0 && (path[end - 1] === "/" || path[end - 1] === "\\")) end -= 1;
	return path.slice(0, end);
};
/**
* Atomic whole-directory replacement over core `FileSystem`.
*
* @remarks
* A static class with a private constructor, so each static keeps its TSDoc
* in the built declarations.
*
* @public
*/
var AtomicDirectory = class {
	constructor() {}
	/**
	* Replace the directory at `root` with exactly `files`, so a reader sees
	* the old tree, the new one, or briefly none, but never a partial tree.
	*
	* @remarks
	* The choreography, in order:
	*
	* 1. `root` is normalised (`/cache/pkg/.` is `/cache/pkg`), and a root
	*    whose basename is then `.` or `..` fails with operation
	*    `"validate"`. Every file path is validated too: an empty path, an
	*    absolute path, or one that climbs out of the directory fails with
	*    `"validate"`. Nothing on disk is touched until both pass.
	* 2. Two siblings of `root` are used: the staging directory
	*    `.<name>.staging` and the retired tree `.<name>.old` (so `/cache/pkg`
	*    stages in `/cache/.pkg.staging`). Both are owned by the writer, and
	*    any leftover of either from an earlier crash is removed with force.
	* 3. Staging is created, even for an empty file set, so the promotion
	*    always has a directory to move and an empty set yields an empty
	*    directory.
	* 4. Each file is written into staging, creating its parent directories.
	* 5. The live directory, if present, is renamed to `.<name>.old`, staging
	*    is renamed into its place, and then `.<name>.old` is removed.
	*
	* **Power loss.** Nothing is synced by default, not even the files'
	* content. Pass `{ syncDirectory: true }` to sync the staged tree before
	* step 5 and the directory that holds `root` between its second rename and
	* its removal; see {@link AtomicDirectoryOptions.syncDirectory}.
	*
	* **Same filesystem.** Staging and the old tree are siblings precisely so
	* both renames stay on one filesystem, where each is atomic. A `root`
	* whose parent is a mount point for a different filesystem than `root`
	* itself breaks that guarantee; such a layout is not supported.
	*
	* **The brief-absence window.** Between the two renames `root` does not
	* exist. A concurrent reader in that window sees the directory as
	* missing, never as a partial tree, so a cache reader should treat
	* absence as a miss. The two renames run uninterruptibly, so a fiber
	* interrupt (a timeout, a closing scope) cannot land between them. The
	* old tree is removed only after it has left `root`, so no reader sees
	* it half-deleted. A failure or crash between the renames leaves `root`
	* absent, the old tree complete in `.<name>.old` and the new one complete
	* in staging; the next call renames the old tree back under `root`
	* before it stages, so the absence lasts only until the next write
	* begins, then writes again.
	*
	* **One writer per root.** The sibling names are fixed, which is what
	* lets a later call clean up after a crashed one, so two concurrent
	* writers to the same `root` race each other. Serialize writes to one
	* `root`.
	*
	* **Symlinks.** A `root` that is a symbolic link is never written
	* through. A link to a directory is renamed to `.<name>.old` and removed,
	* and removal does not follow it, so the new tree takes the link's place
	* and the tree it pointed to is left alone. A dangling link fails with
	* operation `"promote"`, since a directory cannot be renamed over a
	* non-directory, and nothing is created where it points. Symlinked parent
	* directories of `root` are traversed, as with any path.
	*
	* A filesystem root such as `/` has no sibling to stage in and is a
	* defect. A relative `root` resolves against the process working
	* directory, as every `FileSystem` call does.
	*
	* @example
	* ```ts
	* import { AtomicDirectory } from "@effected/files";
	* import { Effect } from "effect";
	*
	* const program = AtomicDirectory.write(
	*   "/var/cache/app/packages/left-pad",
	*   new Map([
	*     ["package.json", '{"name":"left-pad"}'],
	*     ["lib/index.d.ts", "export {};"],
	*   ]),
	* );
	* // provide FileSystem and Path at the edge, e.g. NodeServices.layer
	* ```
	*
	* @param root - The directory to replace.
	* @param files - The complete new contents, as relative path and content pairs.
	* @param options - Whether the new tree and the directory that holds `root` are synced.
	* @returns An `Effect` that completes once `root` holds exactly `files`,
	* or fails with {@link AtomicDirectoryError}.
	*/
	static write = fn("effected.files.AtomicDirectory.write")(function* (root, files, options) {
		const fs = yield* FileSystem;
		const path = yield* Path;
		const normalised = path.normalize(root);
		const target = normalised.length > 1 ? stripTrailingSeparators(normalised) : normalised;
		const name = path.basename(target);
		if (name === "." || name === "..") return yield* new AtomicDirectoryError({
			operation: "validate",
			path: root,
			cause: /* @__PURE__ */ new Error("the root must name a directory of its own, not . or ..")
		});
		if (name === "" || path.dirname(target) === target) return yield* die(/* @__PURE__ */ new Error(`AtomicDirectory.write: root must name a directory below a parent, received ${JSON.stringify(root)}`));
		const staging = path.join(path.dirname(target), `.${name}.staging`);
		const retired = path.join(path.dirname(target), `.${name}.old`);
		const entries = Array.from(files);
		for (const [relative] of entries) {
			const full = path.join(staging, relative);
			const back = path.relative(staging, full);
			if (relative === "" || path.isAbsolute(relative) || back === "" || back === ".." || back.startsWith(`..${path.sep}`) || path.isAbsolute(back)) return yield* new AtomicDirectoryError({
				operation: "validate",
				path: relative,
				cause: /* @__PURE__ */ new Error("a file path must be relative and stay inside the directory")
			});
		}
		const step = (operation, at) => (effect) => mapError(effect, (cause) => new AtomicDirectoryError({
			operation,
			path: at,
			cause
		}));
		yield* fs.remove(staging, {
			recursive: true,
			force: true
		}).pipe(step("clear", staging));
		if ((yield* fs.exists(retired).pipe(step("clear", retired))) && !(yield* fs.exists(target).pipe(step("clear", target)))) yield* fs.rename(retired, target).pipe(step("clear", retired));
		yield* fs.remove(retired, {
			recursive: true,
			force: true
		}).pipe(step("clear", retired));
		yield* fs.makeDirectory(staging, { recursive: true }).pipe(step("stage", staging));
		for (const [relative, content] of entries) {
			const full = path.join(staging, relative);
			yield* fs.makeDirectory(path.dirname(full), { recursive: true }).pipe(step("write", full));
			yield* (typeof content === "string" ? fs.writeFileString(full, content) : fs.writeFile(full, content)).pipe(step("write", full));
		}
		if (options?.syncDirectory === true) {
			const written = /* @__PURE__ */ new Set();
			const directories = /* @__PURE__ */ new Set([staging]);
			for (const [relative] of entries) {
				const full = path.join(staging, relative);
				written.add(full);
				for (let above = path.dirname(full); !directories.has(above); above = path.dirname(above)) directories.add(above);
			}
			for (const entry of [...written, ...directories]) yield* syncEntry(fs, entry).pipe(step("write", entry));
		}
		yield* uninterruptible(gen(function* () {
			if (yield* fs.exists(target).pipe(step("promote", target))) yield* fs.rename(target, retired).pipe(step("promote", target));
			yield* fs.rename(staging, target).pipe(step("promote", target));
		}));
		if (options?.syncDirectory === true) {
			const parent = path.dirname(target);
			yield* syncEntry(fs, parent).pipe(mapError((cause) => new AtomicDirectoryError({
				operation: "promote",
				replaced: true,
				path: parent,
				cause
			})));
		}
		yield* fs.remove(retired, {
			recursive: true,
			force: true
		}).pipe(step("cleanup", retired));
	}, sealSpan);
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/telemetry.js
/**
* Span attribute and log annotation keys this package emits.
*
* @remarks
* Internal: the package index does not re-export it. `pnpm spans:check` rejects a call site that writes a key outside
* this object or the semantic-convention allowlist.
*/
const Attr$1 = {
	argumentCount: "effected.commands.argument_count",
	command: "effected.commands.command",
	escalated: "effected.commands.escalated",
	stopReason: "effected.commands.stop_reason",
	runOnceKey: "effected.commands.run_once_key",
	runOnceOutcome: "effected.commands.run_once_outcome",
	toolName: "effected.commands.tool_name",
	toolSource: "effected.commands.tool_source"
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/capture.js
/**
* Raised when a captured stream exceeds its byte budget.
*
* @remarks
* Internal and never exported from the package: `Run` maps it to the public
* `CommandOutputError`. `Data.TaggedError` is appropriate precisely because it
* is an in-process signal, not a contract. It holds the limit and none of the
* captured bytes, so one that leaves `Run` unclassified is inert.
*/
var OutputTooLarge = class extends TaggedError("OutputTooLarge") {
	get message() {
		return `@effected/commands: a child's ${this.line === true ? "streamed line" : "captured output"} passed its ${this.limit}-byte limit, and the run's failure left it unclassified; nothing captured is kept here`;
	}
};
/**
* Collects a byte stream into a string, failing once more than `limit` bytes
* have arrived.
*
* @remarks
* The budget is enforced **during** accumulation, not after: checking the
* length of an already-collected string would mean the memory was already
* spent, which is the exact failure the budget exists to prevent. Counting is
* on raw bytes, before decoding, because bytes are what the process actually
* produced.
*/
const collectBounded = (stream, limit) => flatMap(bounded(stream, limit), (checked) => mkString(decodeText(checked)));
/**
* Collects a byte stream into one `Uint8Array`, failing once more than
* `limit` bytes have arrived — `collectBounded` without the decode, for output
* that is data rather than text.
*/
const collectBoundedBytes = (stream, limit) => gen(function* () {
	const chunks = yield* runCollect(yield* bounded(stream, limit));
	const joined = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
	let offset = 0;
	for (const chunk of chunks) {
		joined.set(chunk, offset);
		offset += chunk.length;
	}
	return joined;
});
/** `stream`, failing with `OutputTooLarge` the moment more than `limit` bytes have passed through it. */
const bounded = (stream, limit) => map(make$5(0), (seen) => mapEffect(stream, (chunk) => flatMap(updateAndGet(seen, (total) => total + chunk.length), (total) => total > limit ? fail(new OutputTooLarge({ limit })) : succeed(chunk))));

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/deadline.js
/**
* The run's deadline passed and its child was stopped. Internal: `Run` maps it to `CommandFailedError` of kind
* `"timeout"`.
*
* @remarks
* It holds how the child ended and nothing the child wrote, so one that leaves `Run` unclassified is inert, and its
* message says what it is.
*/
var DeadlineExceeded = class extends TaggedError("DeadlineExceeded") {
	get message() {
		return "@effected/commands: a run's timeout elapsed and its child was stopped, and the run's failure left it unclassified";
	}
};
/**
* Signals the child, then waits for its exit status.
*
* @remarks
* A kill that fails (the child already exited, so its group is gone) is ignored: the exit status is the answer either
* way. Core's Node backend waits inside `kill` for the signalled group, another backend may not, so the exit status is
* awaited after it in both cases.
*/
const signalAndWait = (handle, options) => andThen(ignore(handle.kill(options)), option(handle.exitStatus));
/**
* Stops a running child: its first signal (`SIGTERM` unless the command names another), then, when `grace` is set and
* the child outlives it on the Effect `Clock`, `SIGKILL`, waiting at most one more `grace` for its exit status.
*
* @remarks
* With no `grace`, the first signal carries the command's own `forceKillAfter`, so the spawner escalates on native time
* exactly as a scope close would, and the wait is as long as the spawner makes it.
*/
const stopChild = (handle, policy, reason) => gen(function* () {
	const first = {
		...policy.killSignal === void 0 ? {} : { killSignal: policy.killSignal },
		...policy.grace === void 0 && policy.forceKillAfter !== void 0 ? { forceKillAfter: policy.forceKillAfter } : {}
	};
	if (policy.grace === void 0) {
		const status = yield* signalAndWait(handle, first);
		return {
			escalated: void 0,
			status: getOrUndefined(status)
		};
	}
	const answered = yield* timeoutOption(signalAndWait(handle, first), policy.grace);
	if (isSome(answered)) {
		yield* annotateCurrentSpan(Attr$1.escalated, false);
		return {
			escalated: false,
			status: getOrUndefined(answered.value)
		};
	}
	yield* annotateCurrentSpan(Attr$1.escalated, true);
	const killed = yield* timeoutOption(signalAndWait(handle, { killSignal: "SIGKILL" }), policy.grace);
	return {
		escalated: true,
		status: getOrUndefined(flatten(killed))
	};
}).pipe(tap(() => annotateCurrentSpan(Attr$1.stopReason, reason)), sealSpan, withSpan("effected.commands.deadline.stopChild", { level: "Debug" }));
/**
* Runs `work` (the drain of one spawned child) under an optional deadline, and stops the child on the deadline, or,
* when the policy has a grace, on an output overflow.
*
* @remarks
* The deadline is an `Effect.sleep`, so it runs on the Effect `Clock` (a `TestClock` drives it). It starts when the
* child has spawned. Once it fires the run fails with {@link DeadlineExceeded} whatever `work` does next: `work` keeps
* draining both pipes while the child is stopped, so a child that writes as it exits never blocks on a full pipe, and
* is interrupted once the stop has finished, so a grandchild that holds a pipe open cannot hold the run.
*/
const superviseChild = (handle, work, timeout, policy) => gen(function* () {
	if (timeout === void 0 && policy.grace === void 0) return yield* work;
	let finished;
	if (timeout === void 0) finished = yield* exit(work);
	else {
		const fired = yield* make$5(false);
		const stopped = yield* make$2();
		const watchdog = yield* forkChild(sleep(timeout).pipe(andThen(set(fired, true)), andThen(stopChild(handle, policy, "deadline")), flatMap((result) => succeed$1(stopped, result))));
		const raced = yield* raceFirst(map(exit(work), (exit) => some(exit)), as(_await(stopped), none()));
		if (isNone(raced) || (yield* get$1(fired))) return yield* new DeadlineExceeded({ stopped: yield* _await(stopped) });
		yield* interrupt(watchdog);
		finished = raced.value;
	}
	if (isFailure(finished) && policy.grace !== void 0) {
		const error = findErrorOption(finished.cause);
		if (isSome(error) && error.value instanceof OutputTooLarge) yield* stopChild(handle, policy, "output_limit");
	}
	return yield* finished;
});

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/lines.js
/**
* Split a byte stream into decoded lines, failing with `OutputTooLarge` the moment a line passes `limit` bytes, before
* those bytes are kept, so the bytes held for one line never outgrow the limit whatever the child writes. The lines
* completed before the over-long one are emitted first.
*/
const boundedLines = (limit) => (self) => mapAccum(self, () => LineSplitter.bytes({
	limit,
	overflow: "fail"
}), (splitter, chunk) => [splitter, splitter.push(chunk)], { onHalt: (splitter) => splitter.flush() }).pipe(mapEffect((element) => typeof element === "string" ? succeed(element) : fail(new OutputTooLarge({
	limit,
	line: true
}))));

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/metrics.js
/**
* Metric instruments this package emits.
*
* @remarks
* Internal: the package index does not re-export it. `pnpm spans:check` rejects an instrument declared anywhere else.
* Effect's `Metric` has no unit option; the unit rides the static `unit` attribute, where core's OTLP exporter reads it.
* Tag keys are a fixed set per instrument and every value comes from a closed set; never tag a command, its arguments,
* the working directory or the exit code number. `@effected/telemetry` holds the recording rule.
*/
/** Duration histogram boundaries, in seconds. */
const DURATION_BOUNDARIES$1 = [
	.005,
	.01,
	.025,
	.05,
	.1,
	.25,
	.5,
	1,
	2.5,
	5,
	10,
	30,
	60
];
/** One spawn, by how its process ended or that it never started. */
const spawnCount = counter("effected.commands.spawn.count", {
	description: "Child process spawns, by exit class",
	attributes: { unit: "{process}" },
	incremental: true
});
/** The wall-clock duration of one process, from spawn to its end. */
const spawnDuration = histogram("effected.commands.spawn.duration", {
	description: "Duration of one child process, from spawn to its end",
	attributes: { unit: "s" },
	boundaries: DURATION_BOUNDARIES$1
});
/** The subprocess family, as `@effected/telemetry`'s `observeSpawn` and `observeExitStatus` record it. */
const spawns = {
	count: spawnCount,
	duration: spawnDuration
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/Redaction.js
/**
* Argument tokens whose *following* positional (or `=`-joined value) is a
* secret. Lowercase; matching is case-insensitive.
*
* @remarks
* This is the heuristic backstop, not the primary mechanism — it can only know
* about flags someone thought to list. The primary mechanism is
* {@link Redaction.applyArgs}, which redacts by **value**: the caller says what
* its secrets are and every occurrence goes, whatever flag carried it.
*
* @public
*/
const SECRET_FLAGS = /* @__PURE__ */ new Set([
	"--access-token",
	"--api-key",
	"--auth",
	"--auth-token",
	"--otp",
	"--password",
	"--registry-token",
	"--token"
]);
/**
* npm config keys whose value is a credential (`//registry/:_authToken`,
* `//registry/:_password`).
*/
const AUTH_KEY = /:(?:_authtoken|_password)$/i;
/**
* The distinct, non-empty secret values, longest first.
*
* @remarks
* Longest-first is load-bearing: redacting `"ab"` before `"abcd"` rewrites
* `"abcd"` to `"***cd"`, leaking `"cd"` — a fragment of the longer secret.
* Empty values are dropped because `"abc".split("").join("***")` would insert
* the placeholder between every character.
*/
const prepare = (secrets) => [...new Set(secrets.map(value))].filter((value) => value.length > 0).sort((a, b) => b.length - a.length);
/** Replaces each prepared value with {@link REDACTED}, literally (never as a pattern). */
const replaceAll = (text, values) => {
	let out = text;
	for (const value of values) out = out.split(value).join("***");
	return out;
};
/** Whether `name` introduces a credential value. */
const isSecretName = (name, extra) => {
	const lower = name.toLowerCase();
	return SECRET_FLAGS.has(lower) || extra.has(lower) || AUTH_KEY.test(name);
};
/**
* Secret scrubbing for command arguments and captured output.
*
* @remarks
* Two mechanisms, deliberately layered. {@link Redaction.apply} and
* {@link Redaction.applyArgs} redact **by value** — the caller declares its
* secrets as `Redacted` and every occurrence is removed wherever it appears.
* {@link Redaction.scrubArgs} is a **flag heuristic** that runs in addition, for
* the secrets a caller forgot to declare.
*
* @public
*/
var Redaction = class {
	constructor() {}
	/**
	* Replaces every occurrence of every secret's value in `text` with
	* {@link REDACTED}.
	*
	* @remarks
	* Exact, literal matching — no pattern compilation, no encoding-aware search. A
	* secret that reaches the text base64-encoded, URL-encoded, or split across a
	* line break is **not** found; declare the encoded form as a secret too if that
	* is a real risk.
	*
	* A secret composed only of the placeholder's own characters (`*`, `**`, `***`)
	* cannot be fully removed, because the replacement reintroduces it. That is a
	* documented limitation, not a defect.
	*/
	static apply(text, secrets) {
		return secrets.length === 0 ? text : replaceAll(text, prepare(secrets));
	}
	/**
	* {@link Redaction.apply} over each entry of an argv array. An entry is
	* redacted whether it *is* a secret or merely *contains* one
	* (`--url=https://u:s3cr3t@host`).
	*/
	static applyArgs(args, secrets) {
		if (secrets.length === 0) return args;
		const values = prepare(secrets);
		return args.map((arg) => replaceAll(arg, values));
	}
	/**
	* Heuristic backstop: redact any argv value that is introduced by a known
	* secret-bearing flag or npm auth key, in either the separated
	* (`--token abc`) or inline (`--token=abc`) form.
	*
	* @remarks
	* This catches secrets the caller forgot to declare; it cannot catch a flag
	* nobody listed. Prefer {@link Redaction.applyArgs} with the actual
	* `Redacted` values — this runs *in addition*, never instead.
	*/
	static scrubArgs(args, options) {
		const extra = new Set((options?.flags ?? []).map((flag) => flag.toLowerCase()));
		const out = [];
		for (let index = 0; index < args.length; index++) {
			const arg = args[index] ?? "";
			const equals = arg.indexOf("=");
			if (equals > 0 && isSecretName(arg.slice(0, equals), extra)) {
				out.push(`${arg.slice(0, equals)}=***`);
				continue;
			}
			out.push(arg);
			if (isSecretName(arg, extra) && index + 1 < args.length) {
				out.push("***");
				index++;
			}
		}
		return out;
	}
	/** Flags treated as secret-bearing by {@link Redaction.scrubArgs}. See {@link SECRET_FLAGS}. */
	static SECRET_FLAGS = SECRET_FLAGS;
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/spawnCause.js
/**
* Describes a command whose program is `command` and whose arguments an error lists as `args`.
*
* @remarks
* `unlisted` are arguments an error does not list, a pipeline's: a `Redacted` among them is a secret all the same.
*/
const describe = (command, args, secrets = [], unlisted = []) => {
	const program = Redaction.apply(command, secrets);
	const given = args.map((arg) => isRedacted(arg) ? "***" : arg);
	const safe = Redaction.scrubArgs(Redaction.applyArgs(given, secrets));
	const cause = (error) => {
		const hidden = [
			...secrets,
			...[...args, ...unlisted].filter((arg) => isRedacted(arg)),
			...given.flatMap((arg, index) => arg === safe[index] ? [] : [make$3(arg), make$3(arg.slice(arg.indexOf("=") + 1))])
		];
		const text = (value) => Redaction.apply(value, hidden);
		return isPlatformError(error) ? platformError(error, [program, ...safe].join(" "), text) : thrown(error, text);
	};
	return {
		command: program,
		args: safe,
		cause
	};
};
/** A `PlatformError` of the same reason, whose command line is `line`. */
const platformError = ({ reason }, line, text) => {
	const optional = (value) => value === void 0 ? void 0 : text(value);
	const shared = {
		module: reason.module,
		method: reason.method,
		description: optional(reason.description),
		...reason.cause === void 0 ? {} : { cause: thrown(reason.cause, text) }
	};
	if (reason._tag === "BadArgument") return badArgument(shared);
	const at = reason.pathOrDescriptor;
	return systemError({
		...shared,
		_tag: reason._tag,
		syscall: optional(reason.syscall),
		pathOrDescriptor: typeof at !== "string" ? at : reason.module === "ChildProcess" ? line : text(at)
	});
};
/**
* `message` without the value Node quotes at the end of one that refuses an argument
* (`… must be a string without null bytes. Received 'the argument'`): it is escaped, so no value match finds a secret
* in it.
*/
const withoutQuoted = (message, code) => code === "ERR_INVALID_ARG_VALUE" ? message.replace(/ Received [\s\S]*$/, "") : message;
/**
* A copy of a thrown error with its message, stack and errno facts (`code`, `errno`, `syscall`, `path`) and none of its
* other fields, `spawnargs` above all. Text is scrubbed, a value with no text passes, and the class is `Error`'s.
*/
const thrown = (error, text) => {
	if (typeof error === "string") return text(error);
	if (typeof error !== "object" || error === null) return error;
	const textAt = (key) => {
		const value = readField(error, key);
		return typeof value === "string" ? value : void 0;
	};
	const { code } = errorCodeField(error);
	const said = textAt("message");
	const message = said === void 0 ? "The platform reported a failure that is not an Error" : text(withoutQuoted(said, code));
	const copy = new Error(message);
	const hide = (key, value) => Object.defineProperty(copy, key, {
		value,
		writable: true,
		configurable: true
	});
	const name = textAt("name");
	if (name !== void 0) hide("name", text(name));
	const stack = textAt("stack") ?? "";
	const at = said === void 0 ? -1 : stack.indexOf(said);
	hide("stack", said === void 0 || at === -1 ? `${copy.name}: ${message}` : `${text(stack.slice(0, at))}${message}${text(stack.slice(at + said.length))}`);
	const errno = readField(error, "errno");
	if (code !== void 0) Object.assign(copy, { code });
	if (typeof errno === "number") Object.assign(copy, { errno });
	for (const key of ["syscall", "path"]) {
		const value = textAt(key);
		if (value !== void 0) Object.assign(copy, { [key]: text(value) });
	}
	return copy;
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/Run.js
/**
* Default ceiling on captured bytes per stream (16 MiB).
*
* @remarks
* Collecting a child's output without a bound is a memory-exhaustion vector.
* Output genuinely larger than this belongs on {@link Run.stream}, which holds
* one line at a time, bounded by the same default.
*
* @public
*/
const DEFAULT_MAX_OUTPUT_BYTES = 16777216;
/**
* Default kill grace (five seconds) of a run with a {@link RunOptions.timeout}.
*
* @remarks
* Applies when the run sets no {@link RunOptions.killGrace} and the command
* sets no `forceKillAfter` of its own, so a child that ignores its first
* signal cannot outlive a timed-out run.
*
* @public
*/
const DEFAULT_KILL_GRACE = "5 seconds";
/** Characters of captured output `messageWithOutput` renders, from the tail. */
const MAX_OUTPUT_TAIL_CHARS = 2e3;
/**
* What one completed run produced.
*
* @public
*/
var CommandOutput = class extends Class$1("CommandOutput")({
	/** Captured standard output, redacted. */
	stdout: String$1,
	/** Captured standard error, redacted. */
	stderr: String$1,
	/** The process exit code. A non-zero value is NOT an error at this level. */
	exitCode: Number$1
}) {
	/** Whether the process exited zero. */
	get succeeded() {
		return this.exitCode === 0;
	}
};
/** What an error may say about `command`: its program, its arguments and the platform's failure to start it, scrubbed. */
const describeCommand = (command, secrets) => {
	if (isStandardCommand(command)) return describe(command.command, command.args, secrets);
	const parts = partsOf(command);
	const programs = parts.map((part) => part.command).join(" | ");
	return describe(programs, [], secrets, parts.flatMap((part) => part.args));
};
/** The commands of a pipeline, first to last; a standard command is its own only one. */
const partsOf = (command) => isStandardCommand(command) ? [command] : [...partsOf(command.left), ...partsOf(command.right)];
/** Captured text as an error should store it. */
const safeText = (text, secrets) => Redaction.apply(text, secrets ?? []);
/** Tail-bounded rendering: tools write warnings first and the real error last. */
const tail = (text) => {
	const trimmed = text.trim();
	if (trimmed.length <= MAX_OUTPUT_TAIL_CHARS) return trimmed;
	return `...[${trimmed.length - MAX_OUTPUT_TAIL_CHARS} chars truncated from head]...\n${trimmed.slice(-2e3)}`;
};
/**
* A command that could not be run, or that ran and failed.
*
* @remarks
* `kind` is the routing surface, never the message: `"nonZero"` (the process
* ran and exited non-zero), `"signaled"` (the process ran and a signal the run
* did not send ended it, named in `signal`), `"spawn"` (it never started — the
* executable is missing, or the platform refused), `"timeout"` (a
* caller-supplied ceiling elapsed, and the run stopped the child). Composed
* retry and fallback logic branches on `kind`; nothing in this package asks a
* caller to match on prose.
*
* `args` is **always** stored redacted. For `"spawn"`, `cause` is a copy of the platform's `PlatformError`, with the
* same reason tag, module, method, description and errno facts (`code`, `errno`, `syscall`, `path`), and shows no more
* of the command line than `command` and `args` do: Node's `spawnargs` is not in it. A plain argument no rule matches
* is in both. A sensitive one belongs in the command as a `Redacted`, or in {@link RunOptions.redact}.
*
* The captured `stdout` and `stderr` reach the caller and no span: a `Run` member's span ends with a stand-in of
* this error, the same `_tag`, `kind`, `command`, `args`, `exitCode` and `signal` with no captured stream, so a tracer
* that inspects or serializes the exit holds none of the child's output (see {@link Run}). Once the caller holds this
* error, where its output goes (the caller's own spans, logs and messages) is the caller's responsibility.
*
* @public
*/
var CommandFailedError = class extends TaggedError$1()("CommandFailedError", {
	/** Why it failed. */
	kind: Literals([
		"nonZero",
		"signaled",
		"spawn",
		"timeout"
	]),
	/** The executable (or `"a | b"` for a pipeline). */
	command: String$1,
	/** argv, redacted. */
	args: ArraySchema(String$1),
	/** The exit code, when the process ran and exited. */
	exitCode: optionalKey(Number$1),
	/** Captured standard error, redacted, when the process ran. */
	stderr: optionalKey(String$1),
	/** Captured standard output, redacted, when the process ran. */
	stdout: optionalKey(String$1),
	/** The absorbed platform failure, for `"spawn"`, showing no more of the command line than `args` does. */
	cause: optionalKey(Defect()),
	/**
	* The signal that ended the child: always set for `"signaled"`, and for `"timeout"` when the stopped child was
	* ended by one and its status could be read.
	*/
	signal: optionalKey(String$1),
	/**
	* For `"timeout"`: whether the child outlived the kill grace (`RunOptions.killGrace`, five seconds by default)
	* after its first signal and was sent `SIGKILL`. Absent when the run held no grace because the command's own
	* `forceKillAfter` decides.
	*/
	escalated: optionalKey(Boolean)
}) {
	/** The process ran and exited non-zero. */
	static nonZero = (command, output, secrets) => {
		const described = describeCommand(command, secrets);
		return failedOf({
			kind: "nonZero",
			command: described.command,
			args: described.args,
			exitCode: output.exitCode,
			stderr: output.stderr,
			stdout: output.stdout
		});
	};
	/** The process never started. `cause` is stored as a copy, scrubbed as `args` is. */
	static spawn = (command, cause, secrets) => {
		const described = describeCommand(command, secrets);
		return failedOf({
			kind: "spawn",
			command: described.command,
			args: described.args,
			cause: described.cause(cause)
		});
	};
	/**
	* The process ran and a signal the run did not send ended it.
	*
	* @remarks
	* `ended` carries the signal and both captured streams; the streams are redacted with `secrets` here.
	*/
	static signaled = (command, ended, secrets) => {
		const described = describeCommand(command, secrets);
		return failedOf({
			kind: "signaled",
			command: described.command,
			args: described.args,
			signal: ended.signal,
			stderr: safeText(ended.stderr, secrets),
			stdout: safeText(ended.stdout, secrets)
		});
	};
	/**
	* A caller-supplied ceiling elapsed and the child was stopped.
	*
	* @remarks
	* `ended` is how the stopped child ended, as far as it could be read: its exit code or the signal that ended it,
	* and whether it needed `SIGKILL`. None of the child's output is carried, so neither the error nor its message
	* repeats what the child wrote.
	*/
	static timedOut = (command, secrets, ended) => {
		const described = describeCommand(command, secrets);
		return failedOf({
			kind: "timeout",
			command: described.command,
			args: described.args,
			...ended?.exitCode === void 0 ? {} : { exitCode: ended.exitCode },
			...ended?.signal === void 0 ? {} : { signal: ended.signal },
			...ended?.escalated === void 0 ? {} : { escalated: ended.escalated }
		});
	};
	/**
	* Whether this is a spawn failure caused by the executable not existing —
	* the structural "tool is not installed" signal.
	*/
	get notFound() {
		return this.kind === "spawn" && this.cause instanceof PlatformError && this.cause.reason._tag === "NotFound";
	}
	/**
	* Names the command (its arguments redacted), the kind, and the exit code or signal. Never what the child wrote.
	*
	* @remarks
	* The message is also what a span's stand-in error renders, so it is what an exporter records for a failed run. The
	* captured streams stay on `stdout` and `stderr`, which no span receives; a caller that wants them in its own log
	* line asks for {@link CommandFailedError.messageWithOutput}.
	*/
	get message() {
		const parts = [`Command "${this.args.length > 0 ? `${this.command} ${this.args.join(" ")}` : this.command}" failed`];
		if (this.kind === "timeout") parts.push(this.escalated === true ? "(timed out; killed after the grace)" : "(timed out)");
		if (this.kind === "signaled") parts.push("(ended by a signal)");
		if (this.exitCode !== void 0) parts.push(`(exit ${this.exitCode})`);
		if (this.signal !== void 0) parts.push(`(${this.signal})`);
		return parts.join(" ");
	}
	/**
	* The `message` followed by the last 2000 characters of captured stderr, or of stdout when stderr holds no text,
	* for a caller that writes the failure to its own log.
	*
	* @remarks
	* stdout is the fallback because npm and friends route real errors there often enough that dropping it hides
	* causes. The text is the captured stream as stored, so already redacted. It is whatever the child wrote, so it
	* belongs only where the caller chose to put it. A span or log the caller writes it to is the caller's own.
	*/
	messageWithOutput() {
		const stream = this.stderr?.trim() ? this.stderr : this.stdout?.trim() ? this.stdout : void 0;
		return stream === void 0 ? this.message : `${this.message}:\n${tail(stream)}`;
	}
};
/**
* A command ran, but its output could not be used.
*
* @remarks
* Separate from {@link CommandFailedError} because the process itself
* succeeded: `"notJson"` (stdout is not JSON), `"schema"` (it is JSON but does
* not decode), `"tooLarge"` (capture exceeded its byte budget). Keeping the two
* distinguishable is the point — a schema drift and a crashed tool call for
* different responses.
*
* The context fields (`exitCode`, `stderr`, `stdout`) are populated by
* {@link Run.jsonLine}, whose payload framing parses regardless of exit code —
* when no payload arrives, the exit code and captured streams are the only
* evidence of what actually went wrong. Both streams are **always** stored
* redacted.
*
* None of that reaches a span: a `Run` member's span ends with a stand-in of
* this error, the same `_tag`, `kind`, `command` and `exitCode` with no captured
* stream, and with no `cause` for `"notJson"` and `"schema"`, whose parse or
* decode failure can quote the line that failed (see {@link Run}). The caller
* receives the whole error, and what it does with the output is its own.
*
* @public
*/
var CommandOutputError = class extends TaggedError$1()("CommandOutputError", {
	/** Which way the output was unusable. */
	kind: Literals([
		"notJson",
		"schema",
		"tooLarge"
	]),
	/** The executable that produced it. */
	command: String$1,
	/** The underlying parse or decode failure. */
	cause: optionalKey(Defect()),
	/** The exit code, when the combinator parses independently of it. */
	exitCode: optionalKey(Number$1),
	/** Captured standard error, redacted, when the process ran. */
	stderr: optionalKey(String$1),
	/** Captured standard output, redacted, when the process ran. */
	stdout: optionalKey(String$1)
}) {
	/**
	* Names the command, the kind, and the exit code when one is carried. Never what the child wrote.
	*
	* @remarks
	* The captured streams stay on `stdout` and `stderr`, for the reason {@link CommandFailedError}'s `message` gives;
	* {@link CommandOutputError.messageWithOutput} adds the stderr tail on request.
	*/
	get message() {
		const parts = [];
		if (this.kind === "notJson") parts.push(`Command "${this.command}" did not produce JSON`);
		else if (this.kind === "schema") parts.push(`Command "${this.command}" produced JSON that did not match the expected schema`);
		else parts.push(`Command "${this.command}" produced more output than the configured limit`);
		if (this.exitCode !== void 0) parts.push(`(exit ${this.exitCode})`);
		return parts.join(" ");
	}
	/**
	* The `message` followed by the last 2000 characters of captured stderr, when it holds text, for a caller that
	* writes the failure to its own log.
	*
	* @remarks
	* Only stderr: stdout is the output that could not be used, not an account of why. The text is redacted, as
	* stored, and belongs only where the caller chose to put it.
	*/
	messageWithOutput() {
		return this.stderr?.trim() ? `${this.message}:\n${tail(this.stderr)}` : this.message;
	}
};
/** A {@link CommandFailedError} typed by the literal `kind` it was built with. */
const failedOf = (fields) => new CommandFailedError(fields);
/** A {@link CommandOutputError} typed by the literal `kind` it was built with. */
const outputOf = (fields) => new CommandOutputError(fields);
/**
* The failure a span ends with in place of `error`: a command error of the same `_tag`, `kind`, command, redacted
* arguments, exit code and signal, with no captured stream and no `cause` that could quote one.
*
* @remarks
* Internal (the package index does not re-export it): `RunOnce.run` and `ToolDiscovery.resolve` use it too. A spawn's
* `cause` (the platform failure) and an overflow's (the byte limit) hold nothing the child wrote and stay; a
* `"notJson"` or `"schema"` cause is the parse or decode failure, whose text can quote the line, and goes. Any other
* failure is returned as it is.
*/
const commandStandIn = (error) => {
	if (error instanceof CommandFailedError) return failedOf({
		kind: error.kind,
		command: error.command,
		args: error.args,
		...error.exitCode === void 0 ? {} : { exitCode: error.exitCode },
		...error.signal === void 0 ? {} : { signal: error.signal },
		...error.escalated === void 0 ? {} : { escalated: error.escalated },
		...error.kind === "spawn" && error.cause !== void 0 ? { cause: error.cause } : {}
	});
	if (error instanceof CommandOutputError) return outputOf({
		kind: error.kind,
		command: error.command,
		...error.exitCode === void 0 ? {} : { exitCode: error.exitCode },
		...error.kind === "tooLarge" && error.cause !== void 0 ? { cause: error.cause } : {}
	});
	return error;
};
/** Applied inside every `Run` span: see `veil` in `@effected/telemetry`. */
const veiled = veil(commandStandIn);
/**
* The child ran and a signal the run did not send ended it. Internal: `classify` maps it to `CommandFailedError` of
* kind `"signaled"`.
*
* @remarks
* It holds the signal and nothing the child wrote. The captured streams wait in `signaledOutput`, keyed by the
* carrier, where only `classify` reads them. So a carrier that leaves `Run` unclassified, by a path nobody has thought
* of, is inert: no inspection, serialization or walk of it reaches the output, and its message says what it is.
*/
var ChildSignaled = class extends TaggedError("ChildSignaled") {
	get message() {
		return `@effected/commands: a child was ended by ${this.signal}, a signal the run did not send, and the run's failure left it unclassified; the child's output is withheld`;
	}
};
/** The captured streams of each `ChildSignaled`, by the carrier: nothing reachable from a carrier points here. */
const signaledOutput = /* @__PURE__ */ new WeakMap();
/** A `ChildSignaled` carrier for `signal`, with the streams kept aside for `classify`. */
const childSignaled = (signal, stdout, stderr) => {
	const carrier = new ChildSignaled({ signal });
	signaledOutput.set(carrier, {
		stdout,
		stderr
	});
	return carrier;
};
const lossy = new TextDecoder();
/**
* Spawns, collects both streams concurrently, and awaits exit. `collectStdout`
* decides stdout's form: text for every interpreting helper, bytes for
* `Run.bytes`. stderr is always text. A child a signal ended fails
* `ChildSignaled`, read from the spawner's exit status rather than its
* `exitCode` failure; a deadline the run enforced stays `DeadlineExceeded`.
*/
const drain = (command, options, tee, collectStdout) => scoped(gen(function* () {
	const spawner = yield* ChildProcessSpawner;
	const start = yield* currentTimeNanos;
	const grace = killGraceOf(command, options);
	const spawned = grace === void 0 ? command : backstopKill(command, grace);
	const handle = yield* observeSpawn(spawns, spawner.spawn(spawned));
	const limit = options?.maxOutputBytes ?? 16777216;
	const out = tee === void 0 ? handle.stdout : tapSink(handle.stdout, tee.stdout());
	const err = tee === void 0 ? handle.stderr : tapSink(handle.stderr, tee.stderr());
	const work = all([
		collectStdout(out, limit),
		collectBounded(err, limit),
		observeExitStatus(spawns, handle, start)
	], { concurrency: "unbounded" });
	const standard = isStandardCommand(spawned) ? spawned.options : void 0;
	const [stdout, stderr, status] = yield* superviseChild(handle, work, options?.timeout, {
		killSignal: standard?.killSignal,
		forceKillAfter: standard?.forceKillAfter,
		grace
	});
	if (status._tag === "Signaled") {
		const text = typeof stdout === "string" ? stdout : lossy.decode(stdout);
		return yield* childSignaled(status.signal, text, stderr);
	}
	return {
		stdout,
		stderr,
		exitCode: Number(status.code)
	};
}));
/** The run's kill grace: `killGrace`, else the default under a timeout unless the command sets its own `forceKillAfter`. */
const killGraceOf = (command, options) => {
	if (options?.killGrace !== void 0) return options.killGrace;
	if (options?.timeout === void 0) return void 0;
	return (isStandardCommand(command) ? command.options.forceKillAfter : void 0) === void 0 ? DEFAULT_KILL_GRACE : void 0;
};
/** `command` with `forceKillAfter: grace` on every part that sets none of its own. */
const backstopKill = (command, grace) => {
	if (isStandardCommand(command)) return command.options.forceKillAfter === void 0 ? Run.setKillOptions(command, { forceKillAfter: grace }) : command;
	return pipeTo(backstopKill(command.left, grace), backstopKill(command.right, grace), command.options);
};
/** Spawns, collects both streams concurrently as text, and awaits exit. */
const collectRaw = (command, options, tee) => map(drain(command, options, tee, collectBounded), ({ stdout, stderr, exitCode }) => {
	const secrets = options?.redact;
	return CommandOutput.make({
		stdout: safeText(stdout, secrets),
		stderr: safeText(stderr, secrets),
		exitCode
	});
});
/**
* Maps the raw failure modes onto this package's taxonomy. The ceiling itself is applied inside `drain`.
*
* @remarks
* It maps the cause, not only its typed failure. When a finalizer of the spawn's scope dies while it closes, core puts
* the `Die` beside the run's failure and elects that failure to a defect, so `Effect.catch` would never see it and an
* internal carrier (a `ChildSignaled` holding the child's output) would leave `Run` unclassified. Here every carrier is
* classified wherever it sits, and keeps its reason's kind: a carrier core elected stays a defect, now the classified
* error, beside the finalizer's own defect. Un-electing it would buy nothing (core elects again at every recovery, so
* no `catch` absorbs the finalizer's defect either way) and would make the exit report a typed failure no `catch` can
* reach. Any other typed failure is the spawner's and becomes kind `"spawn"`; any other defect is not ours and passes.
*
* It maps in an uninterruptible region (`catchCauseAlways`): with an interruption of the caller pending as that
* finalizer dies, core skips every recovery handler of an interruptible region, and a plain `catchCause` here would let
* the carrier out. The veil inside the span maps the same way, so the span ends with the classified error's stand-in.
*/
const classify = (command, options, raw) => {
	const classified = classifier(command, options);
	return catchCauseAlways(raw, (cause) => failCause(mapCauseValues(cause, classified)));
};
/** `classify` for a child nobody collects from, whose only raw failure is the platform's. */
const classifySpawn = (command, raw) => classify(command, void 0, raw);
/**
* One raw failure mode (or a defect, when `defect` is set) in this package's taxonomy: `classify`'s mapping, which
* `Run.stream` applies to its own failures too. Any typed failure it does not recognise is the spawner's and becomes
* kind `"spawn"`. A defect it does not recognise stays what it is, but a platform error among them is rebuilt as that
* kind's `cause` is: core elects a failed start to a defect when a finalizer dies beside it.
*/
const classifier = (command, options) => {
	const described = describeCommand(command, options?.redact);
	return (value, defect) => value instanceof OutputTooLarge ? outputOf({
		kind: "tooLarge",
		command: described.command,
		cause: value
	}) : value instanceof DeadlineExceeded ? CommandFailedError.timedOut(command, options?.redact, endedBy(value.stopped)) : value instanceof ChildSignaled ? CommandFailedError.signaled(command, {
		signal: value.signal,
		...signaledOutput.get(value) ?? {
			stdout: "",
			stderr: ""
		}
	}, options?.redact) : defect ? isPlatformError(value) ? described.cause(value) : value : CommandFailedError.spawn(command, value, options?.redact);
};
/** How a stopped child ended, in `CommandFailedError.timedOut`'s terms. */
const endedBy = (stopped) => ({
	exitCode: stopped.status?._tag === "Exited" ? Number(stopped.status.code) : void 0,
	signal: stopped.status?._tag === "Signaled" ? stopped.status.signal : void 0,
	escalated: stopped.escalated
});
/** `collectRaw`, classified. */
const collectClassified = (command, options, tee) => classify(command, options, collectRaw(command, options, tee));
/** Fails a run whose process exited non-zero. */
const requireZero = (command, output, options) => output.succeeded ? succeed(output) : fail(CommandFailedError.nonZero(command, output, options?.redact));
/**
* The command a span records: the program name, or a fixed `(shell)` for a shell string, whose command is the whole
* script (arguments, and any secret in them, included).
*/
const spanCommand = (command) => {
	if (isStandardCommand(command)) {
		const shell = command.options.shell;
		return shell !== void 0 && shell !== false ? "(shell)" : command.command;
	}
	return `${spanCommand(command.left)} | ${spanCommand(command.right)}`;
};
/** The standard streams of a child whose handle nobody keeps, so no pipe to it has a reader or a writer. */
const UNREAD = {
	stdin: "ignore",
	stdout: "ignore",
	stderr: "ignore"
};
/**
* `command` with each stream of `streams` it leaves unset filled in. In a pipeline that is the first command's stdin
* and the last one's stdout and stderr: the pipes between are core's.
*/
const ignoringUnset = (command, streams) => {
	if (isStandardCommand(command)) {
		const filled = Object.fromEntries(Object.entries(streams).filter(([stream]) => command.options[stream] === void 0));
		return make$6(command.command, command.args, {
			...command.options,
			...filled
		});
	}
	const { stdin, ...outputs } = streams;
	return pipeTo(ignoringUnset(command.left, stdin === void 0 ? {} : { stdin }), ignoringUnset(command.right, outputs), command.options);
};
/** Span attributes: what ran and how many arguments — never the arguments. */
const annotate = (command) => annotateCurrentSpan({
	[Attr$1.command]: spanCommand(command),
	[Attr$1.argumentCount]: describeCommand(command).args.length
});
/**
* How the exit of a child whose output was not kept fails, or `undefined` for a zero exit. It carries none of that
* output: `Run.stream` emitted it already, and a tail kept here could open mid-secret, past what redaction matches;
* `Run.detachSettled` never reads it.
*/
const exitError = (command, status, secrets) => {
	if (status._tag === "Exited" && Number(status.code) === 0) return void 0;
	const { command: program, args } = describeCommand(command, secrets);
	const base = {
		command: program,
		args
	};
	return status._tag === "Signaled" ? failedOf({
		kind: "signaled",
		...base,
		signal: status.signal
	}) : failedOf({
		kind: "nonZero",
		...base,
		exitCode: Number(status.code)
	});
};
/**
* Spawns `command` in the stream's scope and answers its lines, then its exit.
*
* @remarks
* The child's end is settled exactly once, by whichever comes first: the exit read after the last line, the timeout's
* stop, an over-long line's stop, or the scope's close (a consumer that stopped reading, or any failure). The scope's
* finalizer stops a child still running and waits for its exit, under the kill grace on the `Clock` when there is one,
* before the spawner's own release runs, so an abandoned stream leaves no child behind. Each settled child is counted
* once in the spawn metrics, by how it ended.
*/
const streamed = (command, options) => gen(function* () {
	const spawner = yield* ChildProcessSpawner;
	const start = yield* currentTimeNanos;
	const grace = killGraceOf(command, options);
	const spawned = grace === void 0 ? command : backstopKill(command, grace);
	const handle = yield* observeSpawn(spawns, spawner.spawn(spawned));
	const standard = isStandardCommand(spawned) ? spawned.options : void 0;
	const policy = {
		killSignal: standard?.killSignal,
		forceKillAfter: standard?.forceKillAfter,
		grace
	};
	const settled = yield* make$5(false);
	/** Whether this caller settles the child's end: `true` once, for the first to ask. */
	const claim = map(getAndSet(settled, true), (was) => !was);
	/** Stops the child, counting it by how it ended once its status could be read. */
	const stop = (reason) => tap(stopChild(handle, policy, reason), (stopped) => stopped.status === void 0 ? void_ : ignore(observeExitStatus(spawns, handle, start)));
	yield* addFinalizer(() => gen(function* () {
		if (!(yield* claim)) return;
		if (yield* catch_(handle.isRunning, () => succeed(true))) yield* stop("closed");
		else yield* ignore(observeExitStatus(spawns, handle, start));
	}));
	const stopped = yield* make$2();
	const deadline = flatMap(_await(stopped), (ended) => fail(new DeadlineExceeded({ stopped: ended })));
	const timeout = options?.timeout;
	if (timeout !== void 0) yield* forkScoped(andThen(sleep(timeout), uninterruptible(flatMap(claim, (owns) => owns ? flatMap(stop("deadline"), (ended) => succeed$1(stopped, ended)) : void_))));
	const lines = (options?.includeStderr === true ? handle.all : handle.stdout).pipe(boundedLines(options?.maxLineBytes ?? 16777216), catchTag$1("OutputTooLarge", (error) => fromEffectDrain(flatMap(uninterruptible(flatMap(claim, (owns) => owns ? as(stop("output_limit"), true) : succeed(false))), (stopped) => stopped ? fail(error) : deadline))));
	const exit = fromEffectDrain(gen(function* () {
		const status = yield* handle.exitStatus;
		if (!(yield* claim)) return yield* deadline;
		yield* ignore(observeExitStatus(spawns, handle, start));
		const failed = exitError(command, status, options?.redact);
		if (failed !== void 0) return yield* fail(failed);
	}));
	let out = concat(lines, exit);
	if (options?.includeStderr !== true) out = mergeEffect(out, runDrain(handle.stderr));
	if (timeout !== void 0) out = interruptWhen(out, deadline);
	const secrets = options?.redact;
	return secrets === void 0 || secrets.length === 0 ? out : map$2(out, (line) => safeText(line, secrets));
});
/**
* Structured running of core `ChildProcess.Command` values.
*
* @remarks
* These are free functions over core's contract, **not** a service: core's
* `ChildProcessSpawner` already is the subprocess service, and wrapping it in a
* second one is the re-declaration this package exists not to repeat. Tests
* script the spawner with {@link ScriptedSpawner}, not these.
*
* A non-zero exit is a *result* for {@link Run.collect}, {@link Run.exitCode},
* {@link Run.succeeds} and {@link Run.jsonLine}, and a typed *failure* for
* {@link Run.text}, {@link Run.lines}, {@link Run.json}, {@link Run.bytes},
* which alone hands back stdout undecoded, and {@link Run.stream}, which fails
* at its end, after every line — the split is
* deliberate, matching core (where a non-zero exit is a success) at the
* reporting level while giving the interpreting helpers the ergonomics callers
* actually want.
*
* The interpreting helpers also **trim**: {@link Run.text} strips leading and
* trailing whitespace from the whole result — not just a trailing newline —
* and {@link Run.lines} trims each line. Fixed-column output whose first
* column can be whitespace (`git status --porcelain`) silently loses that
* column through either, producing plausible wrong values rather than an
* error. Parse that kind of output from the untrimmed `stdout` of
* {@link Run.collect}'s {@link CommandOutput} instead.
*
* **What a span receives.** Every member but {@link Run.stream} is a span
* (`effected.commands.Run.<member>`) that covers the child's whole run and
* carries the command's name and argument count as attributes, never the
* arguments. Nothing the child printed is in what the span receives: not its
* attributes, and not its exit. A span ends with an empty token in place of the
* success value (a {@link CommandOutput}, the text, the lines, the bytes, the
* decoded JSON), and when the run fails, with a stand-in of the error that has
* the same `_tag`, `kind`, message, command, redacted arguments, exit code and
* signal but no captured stream and no parse or decode `cause`. The span still
* ends as a failure, so its status and error kind read as before. The caller
* receives the real value and the whole error, output included. Once it holds
* them, the caller's own spans, logs and messages are its responsibility: an
* `Effect.fn` of its own that returns the output hands that output to its span.
*
* **A failure can arrive as a defect.** When a finalizer of the run's scope
* dies while it closes, core puts its `Die` beside the run's failure and
* elects that failure to a defect too, so the caller's cause is
* `Die(CommandFailedError), Die(finalizer defect)`: the real error, captured
* streams included, in the defect channel, where no `Effect.catch` reaches.
* A caller that logs, records or reports defects hands that output on with
* them; map the cause through `OutputVeil.commandStandInCause` first, or
* wrap its own span with `OutputVeil`. If an interruption of the caller is
* pending at that moment, core skips every recovery handler of an
* interruptible region. `Run` classifies and veils in an uninterruptible
* region, so the span still ends with
* `Die(stand-in), Die(finalizer defect), Interrupt`; the unveil outside the
* span is skipped, so the caller receives the same stand-ins, without the
* output.
*
* **Two interruptions that read differently.** An interruption pending when
* the run fails (the child already ended, its scope still closing, no dying
* finalizer) ends the span with `Fail(stand-in), Interrupt` and gives the
* caller the interruption alone. An interruption that ends a running child
* means the run never fails: the span ends with the interruption alone, and so
* does the caller. Neither holds output. An interruption that arrives after
* the run returned its failure is different again. The un-veiling is done by
* then, so a command error that arrived as a defect stays in the caller's
* cause, captured streams included, beside the `Interrupt`; a typed failure
* stays too unless the interruption skips a recovery handler, which drops it.
* So an interruption in a cause does not mean the errors beside it are
* stand-ins. `OutputVeil.catchCauseAlways` maps a cause where no interruption
* can skip the mapping.
*
* @example
* ```ts
* import { Run } from "@effected/commands";
* import * as NodeServices from "@effect/platform-node/NodeServices";
* import { Effect } from "effect";
* import { ChildProcess } from "effect/process";
*
* const program = Effect.gen(function* () {
*   const sha = yield* Run.text(ChildProcess.make("git", ["rev-parse", "HEAD"]), { timeout: "10 seconds" });
*   const clean = yield* Run.succeeds(ChildProcess.make("git", ["diff", "--quiet"]));
*   return { sha, clean };
* });
*
* Effect.runPromise(program.pipe(Effect.provide(NodeServices.layer)));
* ```
*
* @public
*/
var Run = class Run {
	constructor() {}
	/**
	* Spawns `command`, collects stdout and stderr concurrently, and resolves
	* with the {@link CommandOutput} once the process exits.
	*
	* @remarks
	* A non-zero exit is a *result* here, not a failure — see {@link Run}'s
	* remarks for the split against {@link Run.text}, {@link Run.lines} and
	* {@link Run.json}.
	*
	* The declared failure is {@link RunCollectError}, exactly the kinds this
	* combinator can raise:
	*
	* - {@link CommandFailedError} of kind `"spawn"`: the process never started
	*   (executable missing, platform refused), **or** the platform failed while
	*   reading a stream or awaiting the exit — this arm absorbs every
	*   `PlatformError`, not only spawn-time ones.
	* - {@link CommandFailedError} of kind `"signaled"`: the process ran and a
	*   signal the run did not send ended it (its own `kill -KILL $$`, the
	*   kernel's OOM killer, another process). The signal is in `signal`, read
	*   from the spawner's exit status, and both captured streams are carried.
	* - {@link CommandFailedError} of kind `"timeout"`, only when
	*   {@link RunOptions.timeout} is set: the run stopped the child. It carries
	*   the stopped child's exit code or signal and, when the run held the
	*   {@link RunOptions.killGrace}, whether it needed `SIGKILL`.
	* - {@link CommandOutputError} of kind `"tooLarge"`: captured output
	*   exceeded {@link RunOptions.maxOutputBytes} (default
	*   {@link DEFAULT_MAX_OUTPUT_BYTES}).
	*
	* Never kind `"nonZero"` — a non-zero exit is a result — and never
	* `"notJson"` or `"schema"`, which belong to {@link Run.json} and
	* {@link Run.jsonLine}. An exhaustive `switch` on `kind` therefore has no
	* arm for them.
	*
	* Any of these can arrive as a defect instead: when a finalizer of the
	* run's scope dies as it closes, the caller's cause holds the real error,
	* its captured `stdout` and `stderr` included, as a `Die` beside the
	* finalizer's. A caller that logs or records defects should pass the cause
	* through `OutputVeil.commandStandInCause` before it does, so the record
	* holds the stand-in. Under an interruption pending as that finalizer dies
	* the caller receives the stand-ins already, but an interruption in the
	* cause is no proof of that, so map it regardless (see {@link Run}).
	*
	* @example A child whose stdout is read and bounded, stdin and stderr ignored
	* ```ts
	* import { Run } from "@effected/commands";
	* import { Effect } from "effect";
	* import { ChildProcess } from "effect/process";
	*
	* // stderr is "ignore", so it is never captured and never counted against
	* // maxOutputBytes: only stdout is read, and the run fails "tooLarge" the
	* // moment its 1025th byte arrives. The timeout stops a child that never
	* // answers, and killGrace sends SIGKILL to one that ignores SIGTERM; given
	* // explicitly, it bounds an interruption from outside the run too.
	* const version = (file: string) =>
	*   Run.collect(ChildProcess.make(file, ["--version"], { stdin: "ignore", stderr: "ignore" }), {
	*     maxOutputBytes: 1024,
	*     timeout: "30 seconds",
	*     killGrace: "2 seconds",
	*   }).pipe(
	*     Effect.map((output) => (output.exitCode === 0 ? output.stdout.trim() : undefined)),
	*     Effect.catchTag("CommandFailedError", (error) => {
	*       switch (error.kind) {
	*         case "spawn":
	*         case "signaled":
	*         case "timeout":
	*           return Effect.succeed(undefined);
	*       }
	*     }),
	*   );
	* ```
	*/
	static collect = unveiled(fn("effected.commands.Run.collect")(function* (command, options) {
		yield* annotate(command);
		return yield* collectClassified(command, options, void 0);
	}, veiled));
	/**
	* Like {@link Run.collect}, but also tees each stream to the `Stdio` in `R`
	* as it arrives, for a caller that wants live output alongside the captured
	* {@link CommandOutput}.
	*
	* @remarks
	* Reachability of the error arms is exactly {@link Run.collect}'s, but the
	* tee adds a second *source* for kind `"spawn"`: a failing `Stdio` sink
	* (EPIPE when the host's own stdout is a closed pipe) is classified there
	* too, even though the child started and ran.
	*/
	static collectTee = unveiled(fn("effected.commands.Run.collectTee")(function* (command, options) {
		yield* annotate(command);
		const stdio = yield* Stdio;
		return yield* collectClassified(command, options, stdio);
	}, veiled));
	/**
	* Runs `command` and resolves with its stdout as raw bytes on a zero exit —
	* NULs, invalid UTF-8 and all.
	*
	* @remarks
	* For output that is data rather than text: a blob from `git show :path`,
	* an archive on stdout, anything a check inspects byte for byte. Every
	* other helper decodes stdout as UTF-8, which replaces invalid sequences
	* with U+FFFD and so destroys exactly what such a check looks for.
	*
	* The semantics are {@link Run.text}'s: a non-zero exit fails
	* {@link CommandFailedError} of kind `"nonZero"`, a signal exit kind
	* `"signaled"`, more than {@link RunOptions.maxOutputBytes} on either stream fails
	* {@link CommandOutputError} of kind `"tooLarge"`, and an opted-in
	* {@link RunOptions.timeout} fails kind `"timeout"`. stdout and stderr are
	* drained concurrently, as every helper here drains them. Any of these
	* failures can arrive as a defect carrying the whole error, as
	* {@link Run.collect} describes.
	*
	* {@link RunOptions.redact} scrubs stderr and every error — a failure's
	* `stdout` is the bytes decoded as text, then redacted — but **never the
	* returned bytes**: redaction rewrites text, and rewriting a blob corrupts
	* it. A command whose stdout can carry a secret should not be read this
	* way.
	*/
	static bytes = unveiled(fn("effected.commands.Run.bytes")(function* (command, options) {
		yield* annotate(command);
		const drained = yield* classify(command, options, drain(command, options, void 0, collectBoundedBytes));
		if (drained.exitCode !== 0) {
			const secrets = options?.redact;
			const output = CommandOutput.make({
				stdout: safeText(lossy.decode(drained.stdout), secrets),
				stderr: safeText(drained.stderr, secrets),
				exitCode: drained.exitCode
			});
			return yield* fail(CommandFailedError.nonZero(command, output, secrets));
		}
		return drained.stdout;
	}, veiled));
	/**
	* Runs `command` and resolves with trimmed stdout on a zero exit.
	*
	* @remarks
	* A non-zero exit is a typed failure here — {@link CommandFailedError} —
	* unlike {@link Run.collect}, {@link Run.exitCode} and {@link Run.succeeds},
	* which treat it as a result.
	*
	* The trim strips **leading and trailing whitespace**, not just the trailing
	* newline. For parse-sensitive output where leading whitespace is data
	* (`git status --porcelain`, whose first entry's status column it would
	* silently eat), use {@link Run.collect} and read its {@link CommandOutput}'s
	* untrimmed `stdout` instead.
	*/
	static text = unveiled(fn("effected.commands.Run.text")(function* (command, options) {
		yield* annotate(command);
		const output = yield* collectClassified(command, options, void 0);
		return (yield* requireZero(command, output, options)).stdout.trim();
	}, veiled));
	/**
	* Runs `command` and resolves with stdout split into trimmed, non-empty
	* lines on a zero exit.
	*
	* @remarks
	* A non-zero exit is a typed failure here — {@link CommandFailedError} —
	* matching {@link Run.text} and {@link Run.json}.
	*/
	static lines = unveiled(fn("effected.commands.Run.lines")(function* (command, options) {
		yield* annotate(command);
		const output = yield* collectClassified(command, options, void 0);
		return (yield* requireZero(command, output, options)).stdout.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
	}, veiled));
	/**
	* Runs `command`, parses stdout as JSON and decodes it against `schema` on
	* a zero exit.
	*
	* @remarks
	* Fails with {@link CommandOutputError} when stdout is not JSON or does not
	* decode; a non-zero exit fails with {@link CommandFailedError}, matching
	* {@link Run.text} and {@link Run.lines}.
	*
	* This parses the **whole** of stdout and requires a zero exit. For a
	* protocol payload located by scanning stdout lines from the end — tolerant
	* of noise around it and of a non-zero exit — use {@link Run.jsonLine}
	* instead.
	*/
	static json = unveiled(fn("effected.commands.Run.json")(function* (command, schema, options) {
		yield* annotate(command);
		const described = describeCommand(command, options?.redact);
		const output = yield* collectClassified(command, options, void 0);
		const checked = yield* requireZero(command, output, options);
		const parsed = yield* try_({
			try: () => JSON.parse(checked.stdout),
			catch: (cause) => outputOf({
				kind: "notJson",
				command: described.command,
				cause
			})
		});
		return yield* decodeUnknownEffect(schema)(parsed).pipe(catch_((cause) => fail(outputOf({
			kind: "schema",
			command: described.command,
			cause
		}))));
	}, veiled));
	/**
	* Runs `command` and, **scanning stdout lines from the end**, resolves with
	* the first line that both parses as JSON and decodes against `schema` —
	* the framing variant of {@link Run.json}, for a child that reports through
	* a single JSON protocol payload near the end of its output.
	*
	* @remarks
	* The framing tolerates noise on **both sides** of the payload: noise before
	* it (a subprocess-loaded hook's own `console.log`, a tool's warnings) and
	* noise after it (a hook logging from `process.on("exit", ...)` fires after
	* the payload has flushed). Lines are split on
	* `\r?\n`, whitespace-only lines are dropped, and the scan runs from the last
	* line backwards until one decodes. The tolerance is positional, not
	* volumetric: the whole of stdout is still captured under
	* {@link RunOptions.maxOutputBytes} (default
	* {@link DEFAULT_MAX_OUTPUT_BYTES}, 16 MiB), so a child whose noise exceeds
	* the ceiling fails typed as `"tooLarge"` before any line is examined —
	* raise the ceiling for a child known to be loud in volume.
	*
	* The scan's consequence: when **multiple** lines decode under `schema`, the
	* **last** one wins. A child must therefore never emit two schema-valid
	* lines, and a consumer schema should be shaped so an accidental log line
	* cannot satisfy it — a discriminated envelope with a required literal field
	* (`ok: true | false`, the shape `@effected/workspaces`' `ReplayPayload`
	* uses) rather than a permissive record a stray `console.log(someObject)`
	* might match.
	*
	* Unlike {@link Run.json}, this parses **regardless of the exit code** — a
	* deliberate posture, not an oversight. A protocol payload discriminates
	* success in-band (its own `ok` field, its own error shape), so the payload
	* outranks the exit code: a child that crashes *after* flushing its payload
	* still reported, and a caller that wants exit-code semantics has
	* {@link Run.json}. When no line decodes anywhere, the typed
	* {@link CommandOutputError} carries the exit code and both captured streams
	* (redacted) as context, so the failure is diagnosable without re-running.
	* Its `kind` preserves the near-miss diagnostic: `"schema"` when at least
	* one line parsed as JSON but none decoded — with the **last parseable
	* line's** decode failure as `cause`, that line being the most probable
	* intended payload — and `"notJson"` only when no non-empty line was JSON at
	* all (carrying the last non-empty line's parse error). A spawn failure or
	* an opted-in timeout still fails with {@link CommandFailedError}.
	*/
	static jsonLine = unveiled(fn("effected.commands.Run.jsonLine")(function* (command, schema, options) {
		yield* annotate(command);
		const described = describeCommand(command, options?.redact);
		const output = yield* collectClassified(command, options, void 0);
		const context = {
			exitCode: output.exitCode,
			stderr: output.stderr,
			stdout: output.stdout
		};
		const candidates = output.stdout.split(/\r?\n/).filter((candidate) => candidate.trim().length > 0);
		if (candidates.length === 0) return yield* fail(outputOf({
			kind: "notJson",
			command: described.command,
			cause: /* @__PURE__ */ new Error("stdout carried no non-empty line"),
			...context
		}));
		let notJsonCause;
		let schemaCause;
		for (let index = candidates.length - 1; index >= 0; index--) {
			const candidate = candidates[index];
			if (candidate === void 0) continue;
			const parsed = try_$1(() => JSON.parse(candidate));
			if (isFailure$1(parsed)) {
				notJsonCause ??= parsed.failure;
				continue;
			}
			const decoded = yield* result(decodeUnknownEffect(schema)(parsed.success));
			if (isSuccess(decoded)) return decoded.success;
			schemaCause ??= decoded.failure;
		}
		return yield* fail(schemaCause !== void 0 ? outputOf({
			kind: "schema",
			command: described.command,
			cause: schemaCause,
			...context
		}) : outputOf({
			kind: "notJson",
			command: described.command,
			cause: notJsonCause,
			...context
		}));
	}, veiled));
	/**
	* Runs `command` and resolves with its exit code alone.
	*
	* @remarks
	* A non-zero exit is a *result* here, not a failure — see {@link Run}'s
	* remarks for the split against {@link Run.text}, {@link Run.lines} and
	* {@link Run.json}.
	*/
	static exitCode = unveiled(fn("effected.commands.Run.exitCode")(function* (command, options) {
		yield* annotate(command);
		return (yield* collectClassified(command, options, void 0)).exitCode;
	}, veiled));
	/**
	* Runs `command` and resolves with whether it exited zero, collapsing a
	* spawn, a signal exit or other classified failure to `false` rather than
	* propagating it.
	*/
	static succeeds = unveiled(fn("effected.commands.Run.succeeds")(function* (command, options) {
		yield* annotate(command);
		return yield* collectClassified(command, options, void 0).pipe(map((output) => output.succeeded), catch_(() => succeed(false)));
	}, veiled));
	/**
	* Decoded stdout lines as they arrive, for output too large or too long-lived to collect, then the child's exit.
	*
	* @remarks
	* Lines split as core's `Stream.splitLines` splits them (LF, CRLF or a lone CR, an empty line kept), are decoded as
	* UTF-8 and, with {@link RunOptions.redact}, scrubbed. The child is spawned when the stream is run and belongs to
	* the stream's scope.
	*
	* **The exit fails the stream, as it fails {@link Run.text}.** After the last line the stream waits for the exit: a
	* zero exit ends it, a non-zero exit fails it with {@link CommandFailedError} of kind `"nonZero"` (with `exitCode`),
	* and a signal the run did not send fails it with kind `"signaled"` (with `signal`). Either failure arrives after
	* every line, and carries no `stdout` or `stderr`: the lines reached the consumer already, and stderr, unless
	* `includeStderr` emits it, is read and discarded. There is no option to read past a failed exit, as there is none
	* on {@link Run.text}; a consumer for whom a non-zero exit is a result recovers it on the stream, with
	* `Stream.catchIf` on `kind === "nonZero"`, or uses {@link Run.collect} when the output fits in memory.
	*
	* **Every line is bounded.** A line longer than {@link RunStreamOptions.maxLineBytes} (default
	* {@link DEFAULT_MAX_OUTPUT_BYTES}) fails the stream with {@link CommandOutputError} of kind `"tooLarge"` the moment
	* it passes the bound, after the lines before it, and stops the child; nothing is truncated, as nothing is for
	* `maxOutputBytes`. So the stream holds at most one bounded line, however much or however the child writes.
	*
	* **The child never outlives the stream.** A consumer that stops reading early (`Stream.take`, an interruption, a
	* failure downstream) closes the stream's scope, which stops a child still running with its `killSignal` and waits
	* for its exit, escalating to `SIGKILL` after {@link RunOptions.killGrace} when one applies, as every other member
	* stops a child. An {@link RunOptions.timeout} runs from the spawn, whatever pace the consumer reads at, and fails
	* the stream with kind `"timeout"` once the child is stopped. A spawn or read failure is kind `"spawn"`.
	*
	* No span covers the stream (its life is the consumer's), and none of its errors carries what the child wrote.
	* The spawn metrics count each streamed child once, by how it ended.
	*
	* @example A follower that reports a failed exit after its last line
	* ```ts
	* import { Run } from "@effected/commands";
	* import { Clock, Effect, Stream } from "effect";
	* import { ChildProcess } from "effect/process";
	*
	* const follow = Run.stream(ChildProcess.make("tool", ["--watch"]), { timeout: "10 minutes", maxLineBytes: 65_536 }).pipe(
	*   Stream.runForEach((line) => Effect.log(line)),
	*   Effect.catchTag("CommandFailedError", (error) =>
	*     error.kind === "nonZero" ? Effect.logWarning(`tool exited ${error.exitCode}`) : Effect.fail(error),
	*   ),
	* );
	* ```
	*/
	static stream(command, options) {
		const classified = classifier(command, options);
		return unwrap(streamed(command, options)).pipe(mapError$1((error) => error instanceof CommandFailedError ? error : classified(error, false)));
	}
	/**
	* Spawns `command` and resolves with its pid without waiting for exit.
	*
	* @remarks
	* Unrefs the child **before** this scope closes, so it survives the
	* caller's scope closing — the Node backend's release skips the kill for an
	* unref'd child, and reversing that order kills it with the scope instead.
	* Fails with {@link CommandFailedError} if the process never starts. A child
	* that starts and fails at once is not seen here: use
	* {@link Run.detachSettled}.
	*
	* **The error holds the command's arguments.** `args`, the `message` that
	* renders them and `cause`, a copy of the platform's failure that shows no
	* more of the command than they do, have only the values of flags that look
	* like secrets removed, and the member's span ends with all three. A
	* sensitive argument, a URL with a token in it included, belongs in the
	* command as a `Redacted`, which none of them shows. A shell string is the
	* `command` itself, and is held whole. A pipeline's error names its programs
	* and none of their arguments.
	*
	* **Nothing the child writes is read.** A `stdin`, `stdout` or `stderr` the
	* command leaves unset is `"ignore"` here, not core's default pipe, and in a
	* pipeline that is the first command's stdin and the last one's stdout and
	* stderr. To keep the output, set `stdout` and `stderr` to the descriptor of
	* an open file. A stream the command sets is passed on as it is; a `"pipe"`
	* has no reader here, so a child that fills it blocks, and Node does not exit
	* while the child holds it open.
	*/
	static detach = unveiled(fn("effected.commands.Run.detach")(function* (command) {
		yield* annotate(command);
		return yield* classifySpawn(command, scoped(gen(function* () {
			const handle = yield* (yield* ChildProcessSpawner).spawn(ignoringUnset(command, UNREAD));
			yield* asVoid(handle.unref);
			return handle.pid;
		})));
	}, veiled));
	/**
	* Starts `command`, reports a failure that comes at once, and otherwise leaves the child running: {@link Run.detach}
	* for a caller that must know the child did not fail straight away, such as one that opens a browser.
	*
	* @remarks
	* The child is watched for {@link RunDetachSettledOptions.settle}, and whichever comes first decides:
	*
	* - it exits zero: `Option.none()`. It did its work, and there is no process left to name;
	* - it exits non-zero, or a signal ends it: {@link CommandFailedError} of kind `"nonZero"` (with `exitCode`) or
	*   `"signaled"` (with `signal`);
	* - the window passes: `Option.some(pid)`. The child runs on, and how it ends later is not reported.
	*
	* A process that never starts is kind `"spawn"`. Still running is not proof that the child works; ask it, where it
	* can answer.
	*
	* The child is unref'd as soon as it starts, so neither this effect's end nor the program's ends it, and an
	* interruption during the window leaves it running too.
	*
	* **Nothing the child writes is read or reported.** A `stdin`, `stdout` or `stderr` the command leaves unset is
	* `"ignore"`, exactly as {@link Run.detach} has it. To keep the output, set `stdout` and `stderr` to the descriptor of
	* an open file.
	*
	* **The error holds the command's arguments**, exactly as {@link Run.detach}'s does: pass a sensitive one as a
	* `Redacted`.
	*
	* @example
	* ```ts
	* import { Run } from "@effected/commands";
	* import { Effect, Redacted } from "effect";
	* import { ChildProcess } from "effect/process";
	*
	* const open = (url: string) =>
	*   Run.detachSettled(ChildProcess.make("xdg-open", [Redacted.make(url)]), { settle: "3 seconds" }).pipe(
	*     Effect.catchTag("CommandFailedError", (error) => Effect.logWarning(`no browser was opened (${error.kind})`)),
	*   );
	* ```
	*/
	static detachSettled = unveiled(fn("effected.commands.Run.detachSettled")(function* (command, options) {
		yield* annotate(command);
		const [pid, status] = yield* classifySpawn(command, scoped(gen(function* () {
			const handle = yield* (yield* ChildProcessSpawner).spawn(ignoringUnset(command, UNREAD));
			yield* asVoid(handle.unref);
			return [handle.pid, yield* timeoutOption(handle.exitStatus, options.settle)];
		})));
		if (isNone(status)) return some(pid);
		const failure = exitError(command, status.value, void 0);
		return failure === void 0 ? none() : yield* fail(failure);
	}, veiled));
	/**
	* Adds environment variables to a command WITHOUT losing the parent
	* environment: merges `env` over any existing command environment (new values
	* win, matching core's `ChildProcess.setEnv`) and sets `extendEnv: true`.
	*
	* @remarks
	* This combinator exists because of a core trap: `ChildProcess.setEnv` merges
	* into `options.env` but never sets `extendEnv`, and the Node spawner resolves
	* the child environment as `extendEnv ? { ...process.env, ...env } : env` — so
	* a command built with bare `setEnv({ SOME_VAR: x })` spawns a child whose
	* ENTIRE environment is that one variable: no `PATH`, no `HOME`. The failure is
	* silent at the type level and surfaces as "spawned tool cannot find its own
	* binary" at runtime.
	*
	* Deliberately forces `extendEnv: true` even where construction set it `false`
	* — inheriting the parent environment is this combinator's entire purpose. A
	* caller who wants a hermetic environment uses core's `setEnv` or construction
	* options (`ChildProcess.make(cmd, args, { env, extendEnv: false })`) directly.
	*
	* For a pipeline, applies to every command in the pipeline (mirroring core's
	* `setEnv`), preserving the pipe's own options. Composes core's public
	* vocabulary (`ChildProcess.make`, `ChildProcess.pipeTo`) — it re-declares
	* nothing.
	*/
	static extendEnv = dual(2, (self, env) => {
		if (isStandardCommand(self)) {
			const merged = self.options.env === void 0 ? env : {
				...self.options.env,
				...env
			};
			return make$6(self.command, self.args, {
				...self.options,
				env: merged,
				extendEnv: true
			});
		}
		return pipeTo(Run.extendEnv(self.left, env), Run.extendEnv(self.right, env), self.options);
	});
	/**
	* Sets how a command is killed when its scope closes — a {@link RunOptions.timeout}
	* expiring, an interruption — merging `kill` over the command's own
	* `killSignal` / `forceKillAfter`.
	*
	* @remarks
	* Core defaults a kill to `SIGTERM` with **no** `SIGKILL` follow-up: the
	* platform then waits for the child to exit with no time limit, so a tool
	* that ignores `SIGTERM` holds the run past its timeout indefinitely. Set
	* `forceKillAfter` to bound that wait — the spawner sends `SIGKILL` once it
	* elapses, timed on native time rather than the Effect `Clock` — and
	* `killSignal` to change the first signal:
	* `Run.collect(Run.setKillOptions(command, { forceKillAfter: "2 seconds" }), { timeout: "30 seconds" })`.
	*
	* For a run, {@link RunOptions.killGrace} is the bound that a `TestClock`
	* drives and that reports whether `SIGKILL` was needed; it uses
	* `killSignal` as its first signal and leaves a command's own
	* `forceKillAfter` to the scope's release. A command's own
	* `forceKillAfter` also stands in for the default grace under a timeout,
	* so it alone bounds that stop. `forceKillAfter` remains the
	* bound for a child spawned any other way.
	*
	* Works on any command, `ResolvedTool.command`'s included, so nobody has to
	* rebuild a `StandardCommand` from its fields to change these two. A field
	* `kill` leaves unset keeps the command's own value. For a pipeline, applies
	* to every command in it, preserving the pipe's own options.
	*/
	static setKillOptions = dual(2, (self, kill) => {
		if (isStandardCommand(self)) return make$6(self.command, self.args, {
			...self.options,
			...kill.killSignal === void 0 ? {} : { killSignal: kill.killSignal },
			...kill.forceKillAfter === void 0 ? {} : { forceKillAfter: kill.forceKillAfter }
		});
		return pipeTo(Run.setKillOptions(self.left, kill), Run.setKillOptions(self.right, kill), self.options);
	});
	/** Default ceiling on captured bytes per stream. See {@link DEFAULT_MAX_OUTPUT_BYTES}. */
	static DEFAULT_MAX_OUTPUT_BYTES = DEFAULT_MAX_OUTPUT_BYTES;
	/** Default kill grace of a run with a timeout. See {@link DEFAULT_KILL_GRACE}. */
	static DEFAULT_KILL_GRACE = DEFAULT_KILL_GRACE;
	/** The placeholder written in place of a redacted secret. See {@link REDACTED}. */
	static REDACTED = "***";
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/IntegrityHash.js
const SRI_RE = /^(sha1|sha256|sha384|sha512)-[A-Za-z0-9+/]+={0,2}$/;
const COREPACK_RE = /^(sha1|sha224|sha256|sha384|sha512)\.[0-9a-f]+$/;
const isSri = (value) => SRI_RE.test(value);
const isCorepack = (value) => COREPACK_RE.test(value);
/**
* Whether a string is a valid integrity hash in the SRI (`<algo>-<base64>`) or
* corepack (`<algo>.<hex>`) form.
*
* @public
*/
const isValidIntegrityHash = (value) => isSri(value) || isCorepack(value);
const algorithmOf = (value) => {
	if (isSri(value)) return some(value.slice(0, value.indexOf("-")));
	if (isCorepack(value)) return some(value.slice(0, value.indexOf(".")));
	return none();
};
/**
* Indicates that a string could not be parsed as a valid integrity hash.
*
* Raised by {@link IntegrityHashStatics.decode}. The offending string is preserved on
* `input`.
*
* @public
*/
var InvalidIntegrityHashError = class extends TaggedError$1()("InvalidIntegrityHashError", { 
/** The raw input string that failed validation. */
input: String$1 }) {
	get message() {
		return `Invalid integrity hash "${this.input}": expected an SRI (<algo>-<base64>) or corepack (<algo>.<hex>) form`;
	}
};
const brandedIntegrity = String$1.pipe(check(makeFilter((value) => isValidIntegrityHash(value) ? void 0 : "Expected an SRI or corepack integrity hash")), brand("IntegrityHash"));
const decode$1 = (input) => decodeUnknownEffect(brandedIntegrity)(input).pipe(mapError(() => new InvalidIntegrityHashError({ input })));
/**
* A subresource-integrity hash, covering the SRI (`sha512-<base64>`) and
* corepack (`sha512.<hex>`) textual forms, carrying taxonomy
* statics (`IntegrityHash.algorithmOf` and friends). Use it as a schema for an
* integrity field and reach for the statics to inspect a raw string.
*
* @public
*/
const IntegrityHash = Object.assign(brandedIntegrity, {
	isSri,
	isCorepack,
	isValid: isValidIntegrityHash,
	algorithmOf,
	decode: decode$1
});
const corepackRestricted = brandedIntegrity.pipe(check(makeFilter((value) => isCorepack(value) ? void 0 : "Expected a corepack (<algo>.<hex>) integrity hash")));
/**
* A subresource-integrity hash in the SRI `<algo>-<base64>` form only —
* `sha512-<base64>` as pnpm and npm lockfiles record it, and as pnpm's inline
* `configDependencies` integrity carries it. A corepack (`sha512.<hex>`) hash,
* a valid {@link (IntegrityHash:variable)} value, fails this schema.
*
* @remarks
* The SRI counterpart of {@link (CorepackIntegrityHash:variable)}, with the same
* posture: it decodes to the same {@link IntegrityHashBrand} as the
* unrestricted schema (no second brand), so a value it accepts assigns anywhere
* an `IntegrityHash` is expected.
*
* It validates SRI shape only: the digest is not base64-decoded or
* length-checked. A value this schema accepts, such as `sha512-oldHash==`, can
* therefore still fail `CorepackIntegrityHash.fromSri`, which decodes the
* digest to hex.
*
* Reach for `IntegrityHash.isSri(value)` to ask the same question about a raw
* string without decoding. Not to be confused with
* {@link InvalidSriIntegrityHashError}, which reports a failed SRI → corepack
* conversion, not a failed decode through this schema.
*
* @example
* ```ts
* import { SriIntegrityHash } from "@effected/npm";
* import { Schema } from "effect";
*
* const decode = Schema.decodeUnknownExit(SriIntegrityHash);
*
* decode("sha512-3q2+7w=="); // success
* decode("sha512.deadbeef"); // failure — corepack form
* ```
*
* @public
*/
const SriIntegrityHash = brandedIntegrity.pipe(check(makeFilter((value) => isSri(value) ? void 0 : "Expected an SRI (<algo>-<base64>) integrity hash")));
const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64_INVALID = 255;
const BASE64_INDEX = (() => {
	const table = /* @__PURE__ */ new Uint8Array(123);
	table.fill(BASE64_INVALID);
	for (let index = 0; index < 64; index += 1) table[BASE64_ALPHABET.charCodeAt(index)] = index;
	return table;
})();
const decodeBase64 = (value) => {
	const firstPad = value.indexOf("=");
	const body = firstPad === -1 ? value : value.slice(0, firstPad);
	const padding = firstPad === -1 ? "" : value.slice(firstPad);
	if (padding !== "" && padding !== "=" && padding !== "==") return void 0;
	const remainder = body.length % 4;
	if (body.length === 0 || remainder === 1) return void 0;
	if (padding.length > 0 && padding.length !== (4 - remainder) % 4) return void 0;
	let buffer = 0;
	let bits = 0;
	const bytes = [];
	for (let index = 0; index < body.length; index += 1) {
		const code = body.charCodeAt(index);
		if (code >= BASE64_INDEX.length) return void 0;
		const sextet = BASE64_INDEX[code];
		if (sextet === BASE64_INVALID) return void 0;
		buffer = buffer << 6 | sextet;
		bits += 6;
		if (bits >= 8) {
			bits -= 8;
			bytes.push(buffer >>> bits & 255);
		}
	}
	if ((buffer & (1 << bits) - 1) !== 0) return void 0;
	return bytes;
};
const SHA512_SRI_PREFIX = "sha512-";
const SHA512_COREPACK_PREFIX = "sha512.";
const SHA512_DIGEST_BYTES = 64;
const COREPACK_SHA512_RE = /^sha512\.[0-9a-f]{128}$/;
const unwrapJsonQuotes = (value) => value.length >= 2 && value.startsWith("\"") && value.endsWith("\"") ? value.slice(1, -1) : value;
const corepackOfSri = (input) => {
	const value = unwrapJsonQuotes(input);
	if (!value.startsWith(SHA512_SRI_PREFIX)) return void 0;
	const bytes = decodeBase64(value.slice(7));
	if (bytes === void 0 || bytes.length !== SHA512_DIGEST_BYTES) return void 0;
	return `${SHA512_COREPACK_PREFIX}${encode(Uint8Array.from(bytes))}`;
};
const sriOfCorepack = (value) => {
	if (!COREPACK_SHA512_RE.test(value)) return void 0;
	const bytes = decode$2(value.slice(7));
	return isSuccess(bytes) ? `${SHA512_SRI_PREFIX}${encode$1(bytes.success)}` : void 0;
};
const corepackFromSri = String$1.pipe(decodeTo(corepackRestricted, transformEffect({
	decode: (input) => {
		const corepack = corepackOfSri(input);
		return corepack === void 0 ? fail(new InvalidValue({ message: `Expected an SRI sha512-<base64> integrity hash carrying a 64-byte digest, got "${input}"` }, input)) : succeed(corepack);
	},
	encode: (value) => {
		const sri = sriOfCorepack(value);
		return sri === void 0 ? fail(new InvalidValue({ message: `Expected a corepack sha512.<128-hex-digit> integrity hash, got "${value}"` }, value)) : succeed(sri);
	}
})));
/**
* Indicates that a string could not be converted from npm's SRI form to the
* corepack integrity form.
*
* Raised by {@link (CorepackIntegrityHash:variable)}'s `fromSri`. The offending
* string is preserved on `input`. Only a canonical `sha512-<base64>` value
* carrying a 64-byte digest converts — corepack pins accept nothing weaker
* than sha512, so a sha256/sha1 SRI hash, malformed base64, a wrong-length
* digest and an already-corepack-form input all raise this error.
*
* @public
*/
var InvalidSriIntegrityHashError = class extends TaggedError$1()("InvalidSriIntegrityHashError", { 
/** The raw input string that failed conversion. */
input: String$1 }) {
	get message() {
		return `Invalid SRI integrity hash "${this.input}": expected a sha512-<base64> value carrying a 64-byte digest (corepack accepts only sha512)`;
	}
};
const fromSri = (input) => decodeUnknownEffect(corepackFromSri)(input).pipe(mapError(() => new InvalidSriIntegrityHashError({ input })));
/**
* A subresource-integrity hash in the corepack `<algo>.<hex>` form only —
* `sha512.deadbeef`, and corepack's own sha224 default pins
* (`sha224.877304e3…`). An SRI (`sha512-<base64>`) hash, a valid
* {@link (IntegrityHash:variable)} value, fails this schema.
*
* The schema value also carries the SRI bridge: the `FromSri` codec decodes
* npm's `sha512-<base64>` form (what `NpmRegistry.version()` returns, with one
* layer of JSON quotes tolerated) into the corepack form, and `fromSri` is its
* `Effect` convenience, failing with a typed
* {@link InvalidSriIntegrityHashError}. The conversion is deliberately one-way
* and sha512-only — corepack pins accept nothing weaker, so a sha256/sha1 SRI
* hash fails typed rather than minting a pin corepack would reject.
*
* @remarks
* The corepack pin tail (`<name>@<version>+<integrity>`) is the one place the
* kit meets this form, and two schemas name it: `PackageManagerPin.integrity`
* here and `@effected/package-json`'s `PackageManager.integrity`. Both consume
* **this** schema, so a value validated by one is accepted by the other.
*
* It decodes to the same {@link IntegrityHashBrand} the unrestricted schema
* does, so a corepack-validated value assigns anywhere an `IntegrityHash` is
* expected; there is no second brand. A `Schema.check` is erased from the built
* type, so this schema and the unrestricted one are the same declared type.
* Reach for `IntegrityHash.isCorepack(value)` to ask the same question about a
* raw string without decoding.
*
* @privateRemarks
* Sharing is not type-enforced: a consumer that quietly reverts to a private
* copy of the restriction compiles clean and, if the copy is faithful, passes
* every rejection test. What sees a re-fork is **object identity**, so each
* consumer's suite asserts its field schema IS this export
* (`PackageManagerPin.fields.integrity.schema === CorepackIntegrityHash`, and
* `PackageManager.fields.integrity.value === CorepackIntegrityHash` on the
* `@effected/package-json` side), each with a control against the unrestricted
* brand. Do not replace those with a behavioural test, which cannot fail.
*
* @example
* ```ts
* import { CorepackIntegrityHash } from "@effected/npm";
* import { Schema } from "effect";
*
* const decode = Schema.decodeUnknownExit(CorepackIntegrityHash);
*
* decode("sha512.deadbeef"); // success
* decode("sha512-3q2+7w=="); // failure — SRI form
* ```
*
* @public
*/
const CorepackIntegrityHash = Object.assign(corepackRestricted, {
	FromSri: corepackFromSri,
	fromSri
});

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/internal/nerfDartKeys.js
/**
* The nerf-dart keys npm tries for a URL, deepest first, never past the host.
* `undefined` for a URL that does not parse.
*
* @remarks
* The order is npm-registry-fetch 19.1.1's `regFromURI` (`lib/auth.js`, the
* walk behind `getAuth`). It starts at `//host[:port]` plus the URL's whole
* path and, one step at a time, strips either the trailing run of non-slash
* characters or one trailing `/`, stopping before `//`. So every level is
* tried with its trailing slash and then without it, and the request's own
* path is the first key: `https://h/a/b.tgz` yields `//h/a/b.tgz`, `//h/a/`,
* `//h/a`, `//h/` and `//h`. When `//h/a/` and `//h/a` are both configured,
* the slash form wins, because it comes first; a deeper slash-less key still
* beats a shallower slash key. A port is part of the host (`//h:8443/` then
* `//h:8443`), and `@npmcli/config` does not rewrite either spelling when it
* reads an npmrc, so both reach this lookup as written.
*
* Every key is a prefix of the request's own `//host[:port]/path` that ends
* on a segment boundary, so no key can widen the match: `//h` never matches
* `//hevil.com`, and `//h/pa` never matches `/path/`.
*
* This builds the same list without stripping: it scans the positions of `/`
* in the path once, so it finishes on any input. An empty path segment is a
* level of its own, as in npm: `https://h//pkg/x.tgz` yields `//h//pkg/x.tgz`,
* `//h//pkg/`, `//h//pkg`, `//h//`, `//h/` and `//h`, so a credential
* configured for `//h/` is still found.
*
* The host is lowercased and a default port dropped, as `URL` does; the query
* and fragment are not part of any key. At most {@link MAX_NERF_DART_KEYS}
* keys, the shallowest ones.
*
* @internal
*/
const nerfDartKeys = (url) => {
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		return;
	}
	const prefix = `//${parsed.host}`;
	const whole = prefix + parsed.pathname;
	const keys = [];
	const take = (end) => {
		const key = whole.slice(0, end);
		if (end > 2 && keys.length < 64 && keys.at(-1) !== key) keys.push(key);
	};
	let slash = whole.indexOf("/", prefix.length);
	while (slash !== -1 && keys.length < 64) {
		take(slash);
		take(slash + 1);
		slash = whole.indexOf("/", slash + 1);
	}
	take(whole.length);
	return keys.reverse();
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/internal/metrics.js
/**
* Metric instruments this package emits, and the tag keys and values each takes.
*
* @remarks
* Internal: the package index does not re-export it. `pnpm spans:check` rejects an instrument declared anywhere else.
* Effect's `Metric` has no unit option; the unit rides the static `unit` attribute, where core's OTLP exporter reads it.
* Tag keys are a fixed set per instrument and every value comes from a closed set; never tag a URL, registry,
* package name or status code number.
*
* The HTTP instruments are recorded through `@effected/http`'s `HttpMetrics`, which holds the tag rule every kit
* package shares; {@link outbound} hands it this package's instruments.
*/
/** Duration histogram boundaries, in seconds. */
const DURATION_BOUNDARIES = [
	.005,
	.01,
	.025,
	.05,
	.1,
	.25,
	.5,
	1,
	2.5,
	5,
	10,
	30,
	60
];
/** One completed request attempt, by method and status class. */
const httpRequests = counter("effected.npm.http.requests", {
	description: "Outbound HTTP request attempts, by method and status class",
	attributes: { unit: "{request}" },
	incremental: true
});
/** The duration of one request attempt, by method: from sending it until its response headers arrive. */
const httpDuration = histogram("effected.npm.http.duration", {
	description: "Duration of one outbound HTTP request attempt, until its response headers arrive",
	attributes: { unit: "s" },
	boundaries: DURATION_BOUNDARIES
});
/** The outbound HTTP family, as `@effected/http`'s `HttpMetrics` records it. */
const outbound = {
	requests: httpRequests,
	duration: httpDuration
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/internal/telemetry.js
/**
* Span attribute and log annotation keys this package emits.
*
* @remarks
* Internal: the package index does not re-export it. `pnpm spans:check` rejects a call site that writes a key outside
* this object or the semantic-convention allowlist.
*/
const Attr = {
	audience: "effected.npm.audience",
	credentialKind: "effected.npm.credential_kind",
	packageName: "effected.npm.package_name",
	packageVersion: "effected.npm.package_version",
	registry: "effected.npm.registry"
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/RegistryKind.js
/**
* Which well-known registry a URL points at.
*
* @remarks
* The distinction is behavioral, not cosmetic: npm's `--provenance` is
* meaningful only on the public npm registry, GitHub Packages needs classic
* `_authToken` auth rather than a trusted-publisher exchange, and JSR is not
* an npm-protocol registry at all — a JSR target must be routed away from the
* npm publish path entirely.
*
* @public
*/
const RegistryKind = Literals([
	"npm",
	"github-packages",
	"jsr",
	"custom"
]);
/** The hostname of a registry URL, or `undefined` when it does not parse. */
const hostnameOf = (registry) => {
	try {
		return new URL(registry).hostname.toLowerCase();
	} catch {
		try {
			return new URL(`https://${registry}`).hostname.toLowerCase();
		} catch {
			return;
		}
	}
};
/**
* Whether `hostname` is `domain` or a subdomain of it.
*
* @remarks
* The leading dot is load-bearing: a bare `endsWith(domain)` would classify
* `evil-npmjs.org` as the public npm registry, and that classification decides
* whether a token is sent and whether provenance is requested.
*/
const matchesDomain = (hostname, domain) => hostname !== void 0 && (hostname === domain || hostname.endsWith(`.${domain}`));
/**
* Classify a registry URL.
*
* @remarks
* An absent registry classifies as `"npm"`: no registry configured means the
* public npm registry, which is every npm client's default and this package's
* {@link DEFAULT_REGISTRY}.
*
* There is **one** classification rather than a boolean per registry, so a
* consumer `switch`es exhaustively instead of composing booleans that can
* disagree or negating one to mean "everything else".
*
* @param registry - A registry URL or bare host; absent or empty means the
*   public npm registry.
* @returns The registry's kind.
*
* @example
* ```ts
* import { classifyRegistry } from "@effected/npm";
*
* classifyRegistry("https://registry.npmjs.org/"); // => "npm"
* classifyRegistry("https://npm.pkg.github.com/"); // => "github-packages"
* classifyRegistry("https://npm.jsr.io/"); // => "jsr"
* classifyRegistry("https://registry.example.com/"); // => "custom"
* ```
*
* @public
*/
const classifyRegistry = (registry) => {
	if (registry === void 0 || registry === "") return "npm";
	const hostname = hostnameOf(registry);
	if (matchesDomain(hostname, "npmjs.org")) return "npm";
	if (matchesDomain(hostname, "pkg.github.com")) return "github-packages";
	if (matchesDomain(hostname, "jsr.io")) return "jsr";
	return "custom";
};
/**
* The host of a registry URL, for use as a label.
*
* @remarks
* The **port is kept**, unlike the hostname used for classification: two custom
* registries on the same host and different ports are different registries, and
* a label that collapsed them would be actively misleading in a publish report.
*
* A value that does not parse as a URL falls back to stripping the scheme and
* everything from the first `/`, because npm config values are written both as
* URLs and as bare hosts and a label must render either.
*
* @param registry - A registry URL or bare host.
* @returns The host portion.
*
* @public
*/
const registryHost = (registry) => {
	try {
		return new URL(registry).host;
	} catch {
		const withoutScheme = registry.startsWith("https://") ? registry.slice(8) : registry.startsWith("http://") ? registry.slice(7) : registry;
		const slash = withoutScheme.indexOf("/");
		return slash === -1 ? withoutScheme : withoutScheme.slice(0, slash);
	}
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/NpmRegistry.js
/**
* The public npm registry, used when a read names no other.
*
* @public
*/
const DEFAULT_REGISTRY = "https://registry.npmjs.org";
/**
* One published version of one package, on one registry.
*
* @public
*/
var PublishedVersion = class extends Class$1("PublishedVersion")({
	/** The package name as the registry reports it. */
	name: String$1,
	/** The version as the registry reports it. */
	version: String$1,
	/** The published integrity, when the registry recorded one. */
	integrity: optionalKey(IntegrityHash),
	/** The tarball URL, when the registry recorded one. */
	tarball: optionalKey(String$1)
}) {};
/**
* The dependency-shaped fields of one published version's manifest, as the
* registry serves them.
*
* @remarks
* What a resolver needs to ask of a candidate version before it picks one —
* its peers above all — read through the same registry, auth and routing as
* {@link NpmRegistryShape.version}, so the version list and the peer table can
* never come from two registry paths that disagree. A separate class rather
* than more fields on {@link PublishedVersion}: a version probe does not pay
* to validate dependency records it never reads, and a malformed record in an
* old version cannot turn a "is this published?" answer into a failure.
*
* Every field but `name` and `version` is absent when the document does not
* carry it, never an empty record: "declares no peers" and "the registry did
* not say" are the same answer on the wire, and an `{}` here would claim more
* than the document did.
*
* The class is also the decoder: `Schema.decodeUnknownEffect(VersionManifest)`
* over a version document (from a packument's `versions` map or the
* per-version endpoint) is exactly what {@link NpmRegistryShape.manifest}
* runs, apart from `engines` (see the field). Unknown keys are ignored.
*
* @public
*/
var VersionManifest = class extends Class$1("VersionManifest")({
	/** The package name as the version document reports it. */
	name: String$1,
	/** The version as the version document reports it. */
	version: String$1,
	/** `dependencies`: package name → specifier. */
	dependencies: optionalKey(Record(String$1, String$1)),
	/** `peerDependencies`: package name → range. */
	peerDependencies: optionalKey(Record(String$1, String$1)),
	/** `optionalDependencies`: package name → specifier. */
	optionalDependencies: optionalKey(Record(String$1, String$1)),
	/** `peerDependenciesMeta`: peer name → its metadata (`optional`). Other keys a publisher wrote are dropped. */
	peerDependenciesMeta: optionalKey(Record(String$1, Struct({ optional: optionalKey(Boolean) }))),
	/**
	* `engines`: engine name → range.
	*
	* @remarks
	* {@link NpmRegistryShape.manifest} keeps this only when the document holds
	* a string → string record and otherwise omits it: old publishes carry the
	* legacy array form (`["node >= 0.8"]`), and an advisory field in a form
	* nothing reads must not fail the peer read of a version that resolves
	* fine. The four dependency fields get no such leniency — a malformed one
	* fails the read with kind `"decode"`, because reading it as absent would
	* answer "no peers" for a version that has them.
	*/
	engines: optionalKey(Record(String$1, String$1))
}) {};
/**
* When one version of a package was published.
*
* @remarks
* A class rather than a bare `version → timestamp` record because the
* registry's `time` object mixes per-version entries with two non-version keys
* (`created`, `modified`), and every consumer that reads it raw has to
* re-derive that exclusion.
*
* @public
*/
var PublishTime = class extends Class$1("PublishTime")({
	/** The version this timestamp belongs to. */
	version: String$1,
	/** When it was published. */
	publishedAt: DateTimeUtc
}) {};
/**
* A registry read failed.
*
* @remarks
* `kind` is the routing surface: `"transport"` (the request never produced a
* response), `"status"` (the registry answered, unsuccessfully — `status`
* carries the code), `"decode"` (the body was not what the registry protocol
* says it is), `"credential"` (the target carried a publish-only workload
* credential, refused before any request was sent). **A 404 is not here**:
* an absent package or version is `Option.none()`, extending the
* `None`-is-success convention this package's resolver contracts already use.
*
* @public
*/
var RegistryReadError = class extends TaggedError$1()("RegistryReadError", {
	/** Why the read failed. */
	kind: Literals([
		"transport",
		"status",
		"decode",
		"credential"
	]),
	/** The package that was being read. */
	package: String$1,
	/** The registry that was being read from, with any userinfo and credential query values redacted. */
	registry: String$1,
	/** The HTTP status, for `kind: "status"`. */
	status: optionalKey(Number$1),
	/** The underlying failure. */
	cause: optionalKey(Defect())
}) {
	get message() {
		const where = `${this.package} on ${this.registry}`;
		return this.kind === "transport" ? `Could not reach the registry for ${where}` : this.kind === "status" ? `Registry read for ${where} failed with status ${this.status ?? "unknown"}` : this.kind === "decode" ? `Registry read for ${where} returned an unreadable body` : `Registry read for ${where} refused a workload credential: it is publish-only, pass a token or basic credential to read`;
	}
};
/**
* The `Authorization` header for a credential, or none at all.
*
* @remarks
* The scheme follows the credential's kind rather than being fixed, matching
* what npm sends for the same npmrc entry: a `_authToken` goes out as `Bearer`
* and an `_auth` blob as `Basic`, used verbatim with no re-encoding.
*/
const authorizationHeader$1 = (credential) => {
	if (credential === void 0) return {};
	switch (credential.kind) {
		case "token": return { authorization: `Bearer ${value(credential.token)}` };
		case "basic": return { authorization: `Basic ${value(credential.encoded)}` };
	}
};
/**
* Fails a read whose target carries a workload credential, before any request.
*
* @remarks
* The type already refuses one — `RegistryTarget.credential` is the
* token/basic union — so this is for a caller that cast past it or is not
* type-checked. The kind is widened to `string` on purpose: compared at its
* declared type, `"workload"` has no overlap and the check would not compile.
* Shared by the live service and the seeded double, so the two cannot diverge.
*/
const refuseWorkload = (target, name, registry) => {
	return target?.credential?.kind === "workload" ? fail(new RegistryReadError({
		kind: "credential",
		package: name,
		registry: HttpRedaction.url(registry)
	})) : void_;
};
/** The version-document fields `version` reads. Unknown keys are ignored. */
const VersionDocument = Struct({
	name: String$1,
	version: String$1,
	dist: optionalKey(Struct({
		integrity: optionalKey(String$1),
		tarball: optionalKey(String$1)
	}))
});
/**
* The version-document fields `manifest` reads: {@link VersionManifest}'s, with
* `engines` taken as-is so its legacy array form is dropped rather than fatal.
*/
const ManifestDocument = Struct({
	...VersionManifest.fields,
	engines: optionalKey(Unknown)
});
/** The only `engines` form {@link VersionManifest} keeps. */
const isEnginesRecord = is(Record(String$1, String$1));
/**
* The packument fields this package reads. Unknown keys are ignored.
*
* @remarks
* `time` values are `Unknown` because the map is not all timestamps: a fully
* unpublished package carries `time.unpublished` as an object (`{ time,
* versions }`), and a strict string record would fail that packument's every
* read as `"decode"` instead of answering "known, no versions".
*/
const Packument = Struct({
	"dist-tags": optionalKey(Record(String$1, String$1)),
	versions: optionalKey(Record(String$1, Unknown)),
	time: optionalKey(Record(String$1, Unknown))
});
/** The two `time` keys that are not versions. */
const NON_VERSION_TIME_KEYS = /* @__PURE__ */ new Set(["created", "modified"]);
/**
* The `integrity` field for a `PublishedVersion`, present only when the raw
* value is a valid integrity hash.
*
* @remarks
* Validated through the brand's own schema rather than cast: a registry that
* serves an integrity this package cannot classify yields *no* integrity, not
* a lie and not a failed read. Returns a spreadable object so the caller never
* passes an explicit `undefined` to an `optionalKey` field (which v4
* constructors reject).
*/
const integrityField = (raw) => raw === void 0 ? {} : match(decodeUnknownOption(IntegrityHash)(raw), {
	onNone: () => ({}),
	onSome: (integrity) => ({ integrity })
});
/** `https://host` + `/@scope%2Fname` — the slash in a scoped name must be encoded. */
const packageUrl = (registry, name, version) => {
	const base = registry.endsWith("/") ? registry.slice(0, -1) : registry;
	const encoded = encodeURIComponent(name);
	return version === void 0 ? `${base}/${encoded}` : `${base}/${encoded}/${encodeURIComponent(version)}`;
};
/** Builds the service over an already-resolved `HttpClient`. */
const make$1 = fnUntraced(function* () {
	const client = followRedirects(HttpMetrics.instrument(HttpTracing.withoutPropagation(yield* HttpClient), outbound));
	/**
	* Fetches and decodes one registry document, mapping absence to `None`.
	*
	* @remarks
	* The 404-is-absence rule is applied on the **status**, structurally, rather
	* than by matching the wording of a CLI's stderr.
	*/
	const read = (schema, url, name, registry, target) => andThen(refuseWorkload(target, name, registry), () => fetchDocument(schema, url, name, registry, target));
	/** The request and its mapping, for a target `read` has already vetted. */
	const fetchDocument = (schema, url, name, registry, target) => client.get(url, { headers: authorizationHeader$1(target?.credential) }).pipe(catch_((cause) => fail(new RegistryReadError({
		kind: "transport",
		package: name,
		registry: HttpRedaction.url(registry),
		cause: HttpRedaction.cause(cause)
	}))), flatMap((response) => {
		if (response.status === 404) return succeed(none());
		if (response.status < 200 || response.status >= 300) return fail(new RegistryReadError({
			kind: "status",
			package: name,
			registry: HttpRedaction.url(registry),
			status: response.status
		}));
		return response.json.pipe(flatMap((body) => decodeUnknownEffect(schema)(body)), map(some), catch_((cause) => fail(new RegistryReadError({
			kind: "decode",
			package: name,
			registry: HttpRedaction.url(registry),
			cause: HttpRedaction.cause(cause)
		}))));
	}));
	const packument = (name, target) => {
		const registry = target?.registry ?? "https://registry.npmjs.org";
		return read(Packument, packageUrl(registry, name), name, registry, target);
	};
	/**
	* Resolves one version document by reading the whole packument and
	* selecting it.
	*
	* @remarks
	* The read path for registries that do not implement the per-version
	* endpoint — GitHub Packages answers it with 405 regardless of credentials,
	* so `versionDocument` routes here up front for that kind, and falls back
	* here on a 405 from any other registry.
	*/
	const versionFromPackument = (schema, name, versionNumber, registry, target) => read(Packument, packageUrl(registry, name), name, registry, target).pipe(flatMap((document) => {
		if (isNone(document)) return succeed(none());
		const published = document.value.versions;
		if (published === void 0 || !Object.hasOwn(published, versionNumber)) return succeed(none());
		return decodeUnknownEffect(schema)(published[versionNumber]).pipe(map(some), catch_((cause) => fail(new RegistryReadError({
			kind: "decode",
			package: name,
			registry: HttpRedaction.url(registry),
			cause
		}))));
	}));
	/**
	* One version's document, decoded with `schema`, through the one routing
	* rule every per-version read shares: a `github-packages` target reads the
	* packument up front, any other registry tries the per-version endpoint and
	* falls back to the packument on a 405.
	*
	* @remarks
	* `version` and `manifest` both go through here, so the two cannot reach one
	* version by different paths. The caller has already opened the span.
	*/
	const versionDocument = (schema, name, versionNumber, target) => {
		const registry = target?.registry ?? "https://registry.npmjs.org";
		return classifyRegistry(registry) === "github-packages" ? versionFromPackument(schema, name, versionNumber, registry, target) : read(schema, packageUrl(registry, name, versionNumber), name, registry, target).pipe(catch_((error) => error.kind === "status" && error.status === 405 ? versionFromPackument(schema, name, versionNumber, registry, target) : fail(error)));
	};
	return {
		version: fn("effected.npm.NpmRegistry.version")(function* (name, versionNumber, target) {
			yield* annotateCurrentSpan({
				[Attr.packageName]: name,
				[Attr.packageVersion]: versionNumber,
				[Attr.registry]: HttpRedaction.url(target?.registry ?? "https://registry.npmjs.org")
			});
			const document = yield* versionDocument(VersionDocument, name, versionNumber, target);
			return map$1(document, (found) => PublishedVersion.make({
				name: found.name,
				version: found.version,
				...integrityField(found.dist?.integrity),
				...found.dist?.tarball === void 0 ? {} : { tarball: found.dist.tarball }
			}));
		}, sealSpan),
		manifest: fn("effected.npm.NpmRegistry.manifest")(function* (name, versionNumber, target) {
			yield* annotateCurrentSpan({
				[Attr.packageName]: name,
				[Attr.packageVersion]: versionNumber,
				[Attr.registry]: HttpRedaction.url(target?.registry ?? "https://registry.npmjs.org")
			});
			const document = yield* versionDocument(ManifestDocument, name, versionNumber, target);
			return map$1(document, ({ engines, ...fields }) => VersionManifest.make({
				...fields,
				...isEnginesRecord(engines) ? { engines } : {}
			}));
		}, sealSpan),
		versions: fn("effected.npm.NpmRegistry.versions")(function* (name, target) {
			yield* annotateCurrentSpan({
				[Attr.packageName]: name,
				[Attr.registry]: HttpRedaction.url(target?.registry ?? "https://registry.npmjs.org")
			});
			const document = yield* packument(name, target);
			return map$1(document, (found) => Object.keys(found.versions ?? {}));
		}, sealSpan),
		distTags: fn("effected.npm.NpmRegistry.distTags")(function* (name, target) {
			yield* annotateCurrentSpan({
				[Attr.packageName]: name,
				[Attr.registry]: HttpRedaction.url(target?.registry ?? "https://registry.npmjs.org")
			});
			const document = yield* packument(name, target);
			return map$1(document, (found) => ({ ...found["dist-tags"] ?? {} }));
		}, sealSpan),
		publishTimes: fn("effected.npm.NpmRegistry.publishTimes")(function* (name, target) {
			yield* annotateCurrentSpan({
				[Attr.packageName]: name,
				[Attr.registry]: HttpRedaction.url(target?.registry ?? "https://registry.npmjs.org")
			});
			const document = yield* packument(name, target);
			return map$1(document, (found) => {
				const entries = [];
				for (const [key, value] of Object.entries(found.time ?? {})) {
					if (NON_VERSION_TIME_KEYS.has(key) || typeof value !== "string") continue;
					const parsed = make$4(value);
					if (isNone(parsed)) continue;
					entries.push(PublishTime.make({
						version: key,
						publishedAt: parsed.value
					}));
				}
				return entries;
			});
		}, sealSpan)
	};
});
/** The default for an unstubbed {@link NpmRegistry.makeTest} member. */
const notStubbed = (method) => () => die(/* @__PURE__ */ new Error(`NpmRegistry.makeTest: ${method}() was called but not stubbed — no honest default exists for a test double; pass a \`${method}\` override, or use NpmRegistry.layerSeeded.`));
/**
* Reads package metadata from an npm-protocol registry over core `HttpClient`:
* one version, one version's dependency fields, every version, dist-tags and
* per-version publish times.
*
* @remarks
* No `npm view` subprocess is involved. The registry is a **per-call**
* argument, and a 404 is `Option.none()` rather than an error on every read,
* so an unknown package is never confused with one that has no versions or
* tags; and `integrity` is typed as this package's own {@link IntegrityHash}
* rather than a bare string. Failures are {@link RegistryReadError}. The live
* {@link NpmRegistry.layer} requires `HttpClient`; tests use
* {@link NpmRegistry.layerSeeded} or {@link NpmRegistry.layerTest}.
*
* Redirects are followed (up to ten) by the service itself, whichever client
* is provided. A redirect to another origin (a different scheme, host or
* port) drops the `Authorization` header before the next request, so a
* registry that hands a read off to a mirror or CDN never forwards the
* credential; a same-origin redirect keeps it. A failure's `cause` is a
* redacted copy of core's `HttpClientError`: method, URL, status and
* response headers survive, the credential does not.
*
* **Proxies and TLS trust are the client's, not this service's.** The service
* applies no npmrc transport setting (the proxies, the bypass lists,
* `strict-ssl`, the CA and client-certificate settings, top-level or per
* registry), because it owns no connection: every request goes through the
* `HttpClient` the caller provides. With core's `FetchHttpClient.layer`, a
* registry reachable only through a proxy, or signed by an internal CA,
* fails every read as kind `"transport"`, where `npm view` or `pnpm view`
* succeeds. On Node, provide `NpmHttpClient.layer` from `@effected/npm/node`
* instead, with the config and the environment: it applies the npmrc's
* proxy, bypass, CA, `strict-ssl` and client-certificate settings by npm's
* rules or, with `packageManager: "pnpm"`, by pnpm's, which differ. A
* runtime without `@effect/platform-node` (Cloudflare Workers) keeps a fetch
* client and has no proxy or custom CA support.
*
* @example
* ```ts
* import { NpmRegistry } from "@effected/npm";
* import { Effect, Option } from "effect";
* import { FetchHttpClient } from "effect/http";
*
* const program = Effect.gen(function* () {
*   const registry = yield* NpmRegistry;
*   const found = yield* registry.version("effect", "4.0.0");
*   return Option.map(found, (published) => published.tarball);
* });
*
* Effect.runPromise(program.pipe(Effect.provide(NpmRegistry.layer), Effect.provide(FetchHttpClient.layer)));
* ```
*
* @public
*/
var NpmRegistry = class NpmRegistry extends Service()("@effected/npm/NpmRegistry") {
	/** The live service. Resolves `HttpClient` once at construction, so every method's `R` is `never`. */
	static layer = effect(this, make$1());
	/**
	* An in-memory double: stub only the members the test exercises; every other
	* member **dies** with a defect naming itself.
	*
	* @remarks
	* No member has an honest default — a fabricated version list or integrity
	* would leak into consumer logic as fact. For a test that wants a working
	* registry rather than a stub, use {@link NpmRegistry.layerSeeded}.
	*/
	static makeTest = (overrides = {}) => ({
		version: notStubbed("version"),
		manifest: notStubbed("manifest"),
		versions: notStubbed("versions"),
		distTags: notStubbed("distTags"),
		publishTimes: notStubbed("publishTimes"),
		...overrides
	});
	/**
	* {@link NpmRegistry.makeTest} behind `Layer.succeed`.
	*
	* @remarks
	* A parameterized layer factory mints a fresh reference per call and layers
	* memoize by reference — bind the result to a `const` rather than calling it
	* at each composition site.
	*/
	static layerTest = (overrides = {}) => succeed$2(NpmRegistry, NpmRegistry.makeTest(overrides));
	/** A fully-working in-memory double over a {@link RegistrySeed}. */
	static makeSeeded = (seed) => {
		const own = (record, key) => record !== void 0 && Object.hasOwn(record, key) ? record[key] : void 0;
		const at = (target) => own(seed.registries, target?.registry ?? "https://registry.npmjs.org") ?? {};
		/** The package's seeded versions on the target, or `None` when it is not seeded there. */
		const seeded = (name, target) => fromUndefinedOr(own(at(target), name));
		const guarded = (name, target, answer) => map(refuseWorkload(target, name, target?.registry ?? "https://registry.npmjs.org"), () => answer());
		return {
			version: (name, version, target) => guarded(name, target, () => {
				const found = own(own(at(target), name), version);
				return found === void 0 ? none() : some(PublishedVersion.make({
					name,
					version,
					...integrityField(found.integrity),
					...found.tarball === void 0 ? {} : { tarball: found.tarball }
				}));
			}),
			manifest: (name, version, target) => guarded(name, target, () => {
				const found = own(own(at(target), name), version);
				if (found === void 0) return none();
				const { dependencies, peerDependencies, optionalDependencies, peerDependenciesMeta, engines } = found;
				return some(VersionManifest.make({
					name,
					version,
					...dependencies === void 0 ? {} : { dependencies },
					...peerDependencies === void 0 ? {} : { peerDependencies },
					...optionalDependencies === void 0 ? {} : { optionalDependencies },
					...peerDependenciesMeta === void 0 ? {} : { peerDependenciesMeta },
					...engines === void 0 ? {} : { engines }
				}));
			}),
			versions: (name, target) => guarded(name, target, () => map$1(seeded(name, target), (versions) => Object.keys(versions))),
			distTags: (name, target) => guarded(name, target, () => {
				const tags = own(seed.distTags, name);
				return tags !== void 0 ? some({ ...tags }) : map$1(seeded(name, target), () => ({}));
			}),
			publishTimes: (name, target) => guarded(name, target, () => map$1(seeded(name, target), (versions) => Object.entries(versions).flatMap(([version, facts]) => {
				if (facts.publishedAt === void 0) return [];
				const parsed = make$4(facts.publishedAt);
				return isNone(parsed) ? [] : [PublishTime.make({
					version,
					publishedAt: parsed.value
				})];
			})))
		};
	};
	/** {@link NpmRegistry.makeSeeded} behind `Layer.succeed`. */
	static layerSeeded = (seed) => succeed$2(NpmRegistry, NpmRegistry.makeSeeded(seed));
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/Npmrc.js
/** npm's `${VAR}` / `${VAR?}` expression, with backslash escapes (`@npmcli/config`'s `env-replace`). */
const ENV_EXPRESSION = /(?<!\\)(\\*)\$\{([^${}?]+)(\?)?\}/g;
/**
* npm's env substitution: `${VAR}` is replaced, `${VAR?}` is replaced or
* emptied, an unset `${VAR}` is left as written, and an odd run of
* backslashes escapes the expression. Returns the unset variables too.
*/
const substitute = (text, env) => {
	const missing = [];
	return {
		value: text.replace(ENV_EXPRESSION, (original, escapes, name, optional) => {
			if (escapes.length % 2 === 1) return original.slice((escapes.length + 1) / 2);
			const found = Object.hasOwn(env, name) ? env[name] : void 0;
			if (found === void 0 && optional !== "?") missing.push(name);
			return escapes.slice(escapes.length / 2) + (found ?? (optional === "?" ? "" : `\${${name}}`));
		}),
		missing
	};
};
/** An unquoted ini value: stops at an unescaped `;` or `#`, as the `ini` package npm uses does. */
const unquoted = (raw) => {
	let out = "";
	for (let index = 0; index < raw.length; index++) {
		const char = raw[index];
		if (char === "\\" && index + 1 < raw.length && ";#\\".includes(raw[index + 1])) {
			out += raw[index + 1];
			index++;
			continue;
		}
		if (char === ";" || char === "#") break;
		out += char;
	}
	return out.trim();
};
/** An ini value, quoted (`"…"` decoded as JSON where it can be, `'…'` stripped) or not. */
const iniValue = (raw) => {
	const value = raw.trim();
	if (value.length >= 2 && value.startsWith("\"") && value.endsWith("\"")) {
		try {
			const parsed = JSON.parse(value);
			if (typeof parsed === "string") return parsed;
		} catch {}
		return value.slice(1, -1);
	}
	if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1);
	return unquoted(value);
};
/**
* One setting read from an `.npmrc` text: its key, its value after `${VAR}`
* expansion, and the variables the value named that the environment did not set.
*
* @remarks
* `unset` lists each `${VAR}` (not `${VAR?}`) the environment lacked, in the
* key and then the value, in order of appearance. Such an expression is left
* in `key` or `value` exactly as written, as npm leaves it, so a caller that
* must not act on a literal `${VAR}` (a credential check, say) tests
* `unset.length > 0` rather than scanning the text.
*
* `array` marks a `key[]=v` line, the form npm uses for list settings such as
* `ca[]`. Its `key` has the `[]` removed, as `ini` names it.
*
* @public
*/
var NpmrcEntry = class extends Class$1("@effected/npm/NpmrcEntry")({
	/** The setting key; a `[section]` prefixes it with `section.`. */
	key: String$1,
	/** The value after quote decoding and `${VAR}` expansion. */
	value: String$1,
	/** Variables the key or the value named that the environment did not set. */
	unset: ArraySchema(String$1),
	/** `true` for an array setting (`key[]=v`); `key` is then written without the `[]`. */
	array: Boolean
}) {};
/**
* Parses one `.npmrc` text into its settings, in file order, expanding `${VAR}`
* from `env`. A pure function: no IO, and no failure — a malformed line is
* read the way the `ini` package npm uses reads it.
*
* @remarks
* **`${ENV}` expansion** follows npm's `env-replace`, in keys and values:
*
* - `${VAR}` becomes the value of `VAR` in `env`;
* - `${VAR?}` becomes the value of `VAR`, or the empty string when unset;
* - an unset `${VAR}` is left as written and recorded in `NpmrcEntry.unset`;
* - an odd run of backslashes before `${` escapes it: half the backslashes
*   (rounded up) are dropped and the expression is left unexpanded.
*
* An `env` entry counts only as an own property, so `${constructor}` never
* reaches the prototype.
*
* **Line rules.** Blank lines and lines starting `;` or `#` are skipped. A
* `[section]` header prefixes the keys after it with `section.` (npm itself
* never reads a sectioned key). A key written `key[]=v` is an array setting:
* an entry with `array: true` and the key without `[]`, one per line, in file
* order (read the list with {@link npmrcValues}). A key with
* no `=` has the value `"true"`. A value in double quotes is decoded as JSON
* where it is valid JSON, a single-quoted one is unquoted, and an unquoted one
* ends at an unescaped `;` or `#`. A key repeated in the file is returned each
* time; {@link npmrcValue} takes the last, as npm's merge does. Where a plain
* `key=v` and `key[]=v` share a name, `ini` folds both into one list; this
* parser keeps them as separate entries.
*
* @example
* ```ts
* const entries = parseNpmrc("registry=https://mirror.example/\n//host/:_authToken=${TOKEN}", { TOKEN: "t0k" });
* npmrcValue(entries, "//host/:_authToken"); // Option.some("t0k")
* ```
*
* @param text - The `.npmrc` text.
* @param env - The environment `${VAR}` expands from.
* @public
*/
const parseNpmrc = (text, env) => {
	const entries = [];
	let section = "";
	for (const rawLine of text.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (line === "" || line.startsWith(";") || line.startsWith("#")) continue;
		const header = /^\[([^\]]*)\]$/.exec(line);
		if (header !== null) {
			section = header[1].trim();
			continue;
		}
		const equals = line.indexOf("=");
		const rawKey = (equals === -1 ? line : line.slice(0, equals)).trim();
		if (rawKey === "") continue;
		const decodedKey = iniValue(rawKey);
		const array = decodedKey.endsWith("[]");
		const named = substitute(array ? decodedKey.slice(0, -2) : decodedKey, env);
		if (named.value === "") continue;
		const fullKey = section === "" ? named.value : `${section}.${named.value}`;
		const rawValue = equals === -1 ? "true" : iniValue(line.slice(equals + 1));
		const { value, missing } = substitute(rawValue, env);
		entries.push(NpmrcEntry.make({
			key: fullKey,
			value,
			unset: [...named.missing, ...missing],
			array
		}));
	}
	return entries;
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/RegistryCredential.js
/**
* A username and password could not be encoded as a {@link BasicCredential}.
*
* @remarks
* `reason` is the routing surface. `"colon-in-username"`: basic auth joins
* the pair as `user:password` and the server splits it at the first `:`, so a
* username containing one would authenticate as a different user. The
* username is runtime data (configuration, a secret store), so refusing it is
* an expected failure in the typed channel, never a throw.
*
* @public
*/
var BasicCredentialError = class extends TaggedError$1()("BasicCredentialError", { 
/** Why the pair could not be encoded. */
reason: Literals(["colon-in-username"]) }) {
	get message() {
		return "A basic-auth username cannot contain a colon";
	}
};
/**
* A {@link BasicCredential} from a username and password, encoding for you.
*
* @remarks
* A convenience over the primitive, for the caller that holds a pair rather
* than a blob. Prefer carrying the encoded form end to end where the
* configuration already has one.
*
* The password stays `Redacted` on the way in and the result stays `Redacted`
* on the way out, so the pair is never materialized in a loggable value.
*
* Returns a `Result` rather than throwing: inside an `Effect.gen`, a throw
* from a pure helper escapes as a defect no `catchTag` can see. Bridge it with
* `Effect.fromResult` when you are already in an Effect.
*
* @param username - The user half. A `:` here is not representable in basic
*   auth and is refused rather than silently corrupting the credential.
* @param password - The password half. It may contain `:`.
* @returns The encoded credential, or {@link BasicCredentialError} with
*   reason `"colon-in-username"`.
*
* @example
* ```ts
* import { basicCredentialFromPairResult } from "@effected/npm";
* import { Redacted, Result } from "effect";
*
* const result = basicCredentialFromPairResult("ci", Redacted.make("hunter2"));
* console.log(Result.isSuccess(result));
* // => true
* ```
*
* @public
*/
const basicCredentialFromPairResult = (username, password) => username.includes(":") ? fail$1(new BasicCredentialError({ reason: "colon-in-username" })) : succeed$3({
	kind: "basic",
	encoded: make$3(encode$1(`${username}:${value(password)}`))
});

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/NpmConfig.js
/**
* An npm configuration could not be loaded.
*
* @remarks
* `reason` routes: `"missing-env"` — a credential value (`_authToken`,
* `_auth`, `_password`) names an environment variable the environment does not
* set, so the credential it describes does not exist (`variable` names it,
* `path` names the file); `"read"` — an npmrc file exists but could not be
* read (`path`, with the platform failure as `cause`). A missing file is not an
* error: npm skips it, and so does {@link NpmConfig.load}.
*
* The message never carries a value from the file or the environment, only
* key, variable and path names, because the values this error is about are
* credentials.
*
* @public
*/
var NpmConfigError = class extends TaggedError$1()("NpmConfigError", {
	/** Why the configuration could not be loaded. */
	reason: Literals(["missing-env", "read"]),
	/** The npmrc file involved, when there is one. */
	path: optionalKey(String$1),
	/** The unset environment variable, for `"missing-env"`. */
	variable: optionalKey(String$1),
	/** The config key whose value named it, for `"missing-env"`. */
	key: optionalKey(String$1),
	/** The underlying failure, for `"read"`. */
	cause: optionalKey(Defect())
}) {
	get message() {
		const where = this.path === void 0 ? "the environment" : this.path;
		return this.reason === "missing-env" ? `npm config ${this.key ?? "value"} in ${where} names environment variable ${this.variable ?? "(unknown)"}, which is not set` : `Could not read npm config file ${where}`;
	}
};
/**
* Whether a `package.json` text declares workspaces: a non-null `workspaces`
* array or object (the `{ packages: [...] }` form). Malformed JSON, or a
* document that is not an object, declares none.
*/
const declaresWorkspaces = (text) => {
	let parsed;
	try {
		parsed = JSON.parse(text);
	} catch {
		return false;
	}
	if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return false;
	if (!Object.hasOwn(parsed, "workspaces")) return false;
	const workspaces = parsed.workspaces;
	return workspaces !== null && typeof workspaces === "object";
};
/**
* Whether a key holds a secret: its last `:`-segment is a credential field, or
* an inline client key or certificate (`key`, `cert`, PEM text in the npmrc).
*/
const isSecretKey = (key) => {
	const field = key.slice(key.lastIndexOf(":") + 1);
	return field === "_authToken" || field === "_auth" || field === "_password" || field === "key" || field === "cert";
};
/** A URL's `scheme://` and the userinfo (`user:pass@`) of its authority, up to the authority's last `@`. */
const URL_USERINFO = /^([A-Za-z][A-Za-z0-9+.-]*:\/\/)[^/?#]*@/;
/**
* A URL-valued setting with its userinfo removed, or `undefined` when it
* carries none. Textual, so the rest of the value is kept exactly as written.
*/
const withoutUserinfo = (value) => URL_USERINFO.test(value) ? value.replace(URL_USERINFO, "$1") : void 0;
/** The proxy settings: their values are URLs that may be written without a scheme. */
const PROXY_KEYS = /* @__PURE__ */ new Set([
	"proxy",
	"https-proxy",
	"http-proxy"
]);
/**
* Userinfo in a proxy URL written without a scheme (`alice:pw@proxy:3128`,
* `//alice:pw@proxy:3128`), the form pnpm accepts by giving the request's
* scheme to it. Greedy to the last `@` before any `/`, `?` or `#`, so a
* password holding `@` is removed whole.
*/
const SCHEMELESS_USERINFO = /^(\/\/)?[^/?#]*@/;
/**
* A setting's value with any userinfo removed, or `undefined` when it carries
* none: a URL's (`scheme://user:pass@host`) for every key, and a scheme-less
* authority's too for a proxy key. A non-proxy value is not read scheme-less,
* because `email=me@example.com` is not userinfo.
*/
const withoutCredentials = (key, value) => {
	const schemed = withoutUserinfo(value);
	if (schemed !== void 0 || !PROXY_KEYS.has(key)) return schemed;
	return SCHEMELESS_USERINFO.test(value) ? value.replace(SCHEMELESS_USERINFO, "$1") : void 0;
};
/**
* One npmrc's text as key/value pairs, with the credential rule on top:
* a credential key or value naming an unset variable fails `"missing-env"`, since npm
* would send the literal `${VAR}` text as the token, which is never a credential.
*/
const parseSource = (source, env) => {
	const pairs = [];
	for (const entry of parseNpmrc(source.text, env)) {
		if (entry.array) {
			pairs.push([
				entry.key,
				entry.value,
				true
			]);
			continue;
		}
		if (isSecretKey(entry.key) && entry.unset.length > 0) return fail$1(new NpmConfigError({
			reason: "missing-env",
			variable: entry.unset[0],
			key: entry.key,
			...source.path === void 0 ? {} : { path: source.path }
		}));
		pairs.push([
			entry.key,
			entry.value,
			false
		]);
	}
	return succeed$3(pairs);
};
/**
* The `npm_config_*` layer: case-insensitive prefix, an empty value skipped,
* and — except for a nerf-darted `//host/:key` — `_` after the first character
* read as `-` and the key lowercased, as `@npmcli/config` does.
*/
const envLayer = (env) => {
	const lines = [];
	for (const [name, value] of Object.entries(env)) {
		if (value === void 0 || value === "" || !/^npm_config_/i.test(name)) continue;
		let key = name.slice(11);
		if (!key.startsWith("//")) key = key.replace(/(?!^)_/g, "-").toLowerCase();
		lines.push(`${key}=${JSON.stringify(value)}`);
	}
	return lines.join("\n");
};
/**
* npm's and pnpm's transport settings, as the configuration holds them:
* proxies, the proxy bypass lists, TLS trust, a client certificate and the
* local address.
*
* @remarks
* **The root entry applies none of these.** `NpmRegistry` and
* `PackageTarball` send every request through the `HttpClient` the caller
* provides, and that client is where a proxy or a CA bundle takes effect.
* On Node, `NpmHttpClient.layer` from `@effected/npm/node` builds that client
* from this configuration; another client reads this record to build its
* own. See {@link NpmConfig.transport}, {@link NpmConfig.proxyFor} and
* {@link NpmConfig.tlsFor}.
*
* Each field names who reads it. npm 11 and npm 12 read these settings
* identically; pnpm (11 and 12) reads the same keys plus three of its own
* (`http-proxy`, `no-proxy`, and `proxy=false` as "no proxy"), so the record
* is the superset and a pnpm-only field is marked as such.
*
* Values are the settings after npmrc precedence and `npm_config_*`
* substitution, as written. The proxy URLs, the inline `cert` and the inline
* `key` are `Redacted`, a proxy URL with its userinfo included, because a
* corporate proxy URL commonly carries a password
* (`http://user:pass@proxy:3128`, or `user:pass@proxy:3128` written without
* a scheme, as pnpm accepts). The plain `NpmConfig.settings` record holds
* every proxy URL with its userinfo removed, in either form. An empty, `false` or `null` proxy URL is
* absent, as both managers read it. `cafile` is a path as written: its file
* is not read and the path is not resolved (pnpm resolves a relative one
* against the npmrc's directory). Not held: the per-registry `//host/:…` TLS
* settings (see {@link NpmConfig.tlsFor}). The `ca[]` and `noproxy[]` array
* forms are read as lists: `caList` holds every inline `ca` value, and the
* `noproxy` bypass list is the `noproxy[]` lines joined, then split on commas.
*
* **Top-level `certfile` and `keyfile` are not settings either manager
* reads.** Both read a client certificate file only per registry
* (`//host/:certfile`, `//host/:keyfile`); npm 12 refuses to run with a
* top-level pair until `npm config fix` moves it under the default registry,
* and npm 11 and pnpm ignore one. Neither is held here.
*
* **These values are as trustworthy as the npmrc they came from.** The
* project npmrc ships with the repository a tool runs in, so a cloned
* repository can set `https-proxy` and `strict-ssl=false` and route
* token-bearing reads through a host it controls. npm and pnpm honour that
* too. A CI tool that should not trust the checked-out repository can load
* the configuration without the project layer (`NpmConfig.fromSourcesResult`
* over the user and global files) before applying these settings.
*
* @public
*/
var NpmTransportSettings = class extends Class$1("NpmTransportSettings")({
	/** `https-proxy` (npm, pnpm): npm's proxy for every request; pnpm's for `https:` requests. */
	httpsProxy: optionalKey(Redacted(String$1)),
	/** `http-proxy` (pnpm only): pnpm's proxy for `http:` requests. npm has no such setting. */
	httpProxy: optionalKey(Redacted(String$1)),
	/** `proxy` (npm, pnpm): the fallback when `https-proxy` (and, for pnpm's `http:` requests, `http-proxy`) is not set. */
	proxy: optionalKey(Redacted(String$1)),
	/**
	* `proxy=false` (pnpm only): pnpm then uses no proxy at all, ignoring the
	* proxy environment variables. npm reads it as unset and still falls back
	* to the environment.
	*/
	proxyDisabled: Boolean,
	/** `noproxy` (npm, pnpm), split on commas and trimmed: domain suffixes that bypass the proxy. Empty when unset. */
	noproxy: ArraySchema(String$1),
	/** `no-proxy` (pnpm only), split the same way. pnpm reads it before `noproxy`; npm ignores it. */
	noProxy: ArraySchema(String$1),
	/**
	* `strict-ssl` (npm, pnpm): whether TLS certificates are verified. `false`
	* only for the literal value `false`, which is how both managers read it;
	* `0`, `FALSE`, `null`, an empty value and anything else verify.
	*/
	strictSsl: Boolean,
	/** `ca` (npm, pnpm): an inline PEM certificate authority, replacing the default trust store. Both use `cafile`'s certificates instead when both are set. */
	ca: optionalKey(String$1),
	/** Every inline `ca` value: the `ca[]=` lines, or the scalar `ca` as one entry. Empty when neither is set. */
	caList: ArraySchema(String$1).pipe(withConstructorDefault(succeed([]))),
	/** `cafile` (npm, pnpm): a path to a PEM bundle of trusted certificate authorities, as written. */
	cafile: optionalKey(String$1),
	/**
	* `cert` (pnpm; npm deprecated): an inline PEM client certificate. pnpm
	* sends it unless the registry has its own; npm still passes it when no
	* per-registry `certfile`/`keyfile` pair matches, but marks it deprecated.
	*/
	cert: optionalKey(Redacted(String$1)),
	/** `key` (pnpm; npm deprecated): the inline PEM client key paired with `cert`. */
	key: optionalKey(Redacted(String$1)),
	/** `local-address` (npm, pnpm): the local interface address to connect from. */
	localAddress: optionalKey(String$1)
}) {
	/**
	* `true` when no transport setting is configured: no proxy setting, no
	* bypass list, `strict-ssl` on, and no CA, client-certificate or
	* local-address setting.
	*
	* @remarks
	* A caller whose client applies none of these settings can warn when this
	* is `false` rather than fail later with a transport error. The proxy
	* environment variables are not settings, so they do not count here; see
	* {@link NpmConfig.proxyFor}. Nor do per-registry TLS settings; see
	* {@link NpmConfig.tlsFor}.
	*/
	get isDefault() {
		return this.httpsProxy === void 0 && this.httpProxy === void 0 && this.proxy === void 0 && !this.proxyDisabled && this.noproxy.length === 0 && this.noProxy.length === 0 && this.strictSsl && this.ca === void 0 && this.caList.length === 0 && this.cafile === void 0 && this.cert === void 0 && this.key === void 0 && this.localAddress === void 0;
	}
};
/**
* One registry's own TLS settings: the `//host/:…` keys of an npmrc.
*
* @remarks
* npm (11 and 12) reads only the `certfile` and `keyfile` pair, and only
* when both are set; a lone one is ignored. pnpm reads all six, and a
* registry's own `ca`, `cert` or `key` replaces the top-level setting for
* requests to it. The two also find a registry's keys differently (npm stops
* at the first key holding any auth, pnpm walks slash-terminated directory
* keys and then retries without the port); {@link NpmConfig.tlsFor} follows
* either. Paths are as written and their files are not read; the inline
* `cert` and `key` are `Redacted`.
*
* @public
*/
var NpmRegistryTls = class extends Class$1("NpmRegistryTls")({
	/** `//host/:ca` (pnpm only): an inline PEM certificate authority trusted for this registry. */
	ca: optionalKey(String$1),
	/** `//host/:cafile` (pnpm only): a path to this registry's certificate authority file. */
	cafile: optionalKey(String$1),
	/** `//host/:cert` (pnpm only): an inline PEM client certificate for this registry. */
	cert: optionalKey(Redacted(String$1)),
	/** `//host/:certfile` (npm, pnpm): a path to this registry's client certificate. npm reads it only with `keyfile`. */
	certfile: optionalKey(String$1),
	/** `//host/:key` (pnpm only): an inline PEM client key for this registry. */
	key: optionalKey(Redacted(String$1)),
	/** `//host/:keyfile` (npm, pnpm): a path to this registry's client key. npm reads it only with `certfile`. */
	keyfile: optionalKey(String$1)
}) {};
/** The six per-registry TLS fields, in {@link NpmRegistryTls} order. */
const REGISTRY_TLS_FIELDS = [
	"ca",
	"cafile",
	"cert",
	"certfile",
	"key",
	"keyfile"
];
/** The proxy environment variables npm reads, matched case-insensitively. */
const PROXY_ENV_KEYS = /* @__PURE__ */ new Set([
	"https_proxy",
	"http_proxy",
	"proxy",
	"no_proxy"
]);
/**
* The proxy environment, keyed in lower case, as `@npmcli/agent` builds it:
* every variable whose lower-cased name is a proxy key, the last one read
* winning when two spellings are set.
*/
const proxyEnv = (env) => {
	const found = /* @__PURE__ */ new Map();
	for (const [name, value] of Object.entries(env)) {
		const key = name.toLowerCase();
		if (value !== void 0 && PROXY_ENV_KEYS.has(key)) found.set(key, value);
	}
	return found;
};
/**
* A proxy variable as pnpm 12 reads it (`npmrc_auth.rs` `apply_proxy_cascade`,
* `env_pair`): the upper-case name, else the lower-case one. A mixed-case
* spelling is not read. (pnpm 11's `getProcessEnv` read lower case first.)
*/
const pnpmEnv = (env, name) => {
	const upper = name.toUpperCase();
	if (Object.hasOwn(env, upper) && env[upper] !== void 0) return env[upper];
	return Object.hasOwn(env, name) ? env[name] : void 0;
};
/** A comma-separated bypass list, trimmed, with empty entries dropped. */
const splitNoProxy = (value) => value === void 0 ? [] : value.split(",").map((entry) => entry.trim()).filter((entry) => entry.length > 0);
/**
* Whether `hostname` matches a bypass entry: `@npmcli/agent`'s `isNoProxy`,
* which pnpm's `checkNoProxy` repeats, comparing dot-separated labels from the
* right, so `example.com` (or `.example.com`) matches `example.com` and
* `registry.example.com` but not `badexample.com`.
*/
const bypassesProxy = (hostname, noProxy, dropEmptyHostLabels = false) => {
	const labelsOfHost = hostname.split(".");
	const host = (dropEmptyHostLabels ? labelsOfHost.filter((label) => label.length > 0) : labelsOfHost).reverse();
	return noProxy.some((entry) => {
		const labels = entry.split(".").filter((label) => label.length > 0).reverse();
		return labels.length > 0 && labels.every((label, index) => host[index] === label);
	});
};
/**
* `strict-ssl`, as both managers' request paths read the setting: only the
* literal `false` (after trimming, case-sensitive) turns verification off.
*
* @remarks
* npm 11 and 12: `@npmcli/config`'s `parseField` turns `false` into `false`,
* `null` and `undefined` into nothing, and leaves every other string a
* string; then `make-fetch-happen` sets `rejectUnauthorized` to
* `strictSSL !== false`, or to `NODE_TLS_REJECT_UNAUTHORIZED !== "0"` when
* nothing was set. pnpm's ini reader JSON-parses only `true`, `false` and
* `null`, and its dispatcher passes `rejectUnauthorized: strictSsl ?? true`.
* So `0`, `FALSE`, `no` or an empty value verify under both. `null` defers
* to that variable in npm and reads as `true` here, the stricter answer: a
* caller that passes `rejectUnauthorized: true` verifies even where npm,
* under `NODE_TLS_REJECT_UNAUTHORIZED=0`, would not.
*/
const strictSslOf = (value) => value.trim() !== "false";
/** npm's proxy for a request (`npm-registry-fetch` + `@npmcli/agent` `getProxy`); see {@link NpmConfig.proxyFor}. */
const npmProxy = (parsed, transport, env) => {
	const fromEnv = proxyEnv(env);
	const envProxy = (key) => {
		const value = fromEnv.get(key);
		return value === void 0 || value === "" ? void 0 : value;
	};
	const fromVariables = parsed.protocol === "https:" ? envProxy("https_proxy") : envProxy("https_proxy") ?? envProxy("http_proxy") ?? envProxy("proxy");
	const proxy = transport.httpsProxy ?? transport.proxy ?? (fromVariables === void 0 ? void 0 : make$3(fromVariables));
	const noProxy = transport.noproxy.length > 0 ? transport.noproxy : splitNoProxy(envProxy("no_proxy"));
	return proxy === void 0 || bypassesProxy(parsed.hostname, noProxy) ? none() : some(proxy);
};
/**
* pnpm's proxy for a request (`resolveProxySettings`, `getProxyDispatcher`,
* `checkNoProxy`, `parseProxyUrl`); see {@link NpmConfig.proxyFor}.
*/
const pnpmProxy = (parsed, transport, env) => {
	const variable = (...names) => {
		for (const name of names) {
			const value = pnpmEnv(env, name);
			if (value !== void 0) return value === "" ? false : make$3(value);
		}
	};
	const httpsProxy = transport.httpsProxy ?? (transport.proxyDisabled ? false : transport.proxy ?? variable("https_proxy"));
	const proxy = parsed.protocol === "https:" ? httpsProxy : transport.httpProxy ?? httpsProxy ?? variable("http_proxy", "proxy");
	if (proxy === void 0 || proxy === false) return none();
	const setting = transport.noProxy.length > 0 ? transport.noProxy : transport.noproxy;
	if (setting.length === 1 && setting[0] === "true") return none();
	const noProxy = setting.length > 0 ? setting : splitNoProxy(pnpmEnv(env, "no_proxy"));
	if (bypassesProxy(parsed.hostname, noProxy, true)) return none();
	const written = value(proxy);
	return some(written.includes("://") ? proxy : make$3(`${parsed.protocol}//${written}`));
};
/** The most keys a pnpm TLS lookup walks per host spelling: a URL's depth is caller input. */
const MAX_PNPM_TLS_KEYS = 64;
/**
* The keys pnpm's `pickSettingByUrl` tries for a request URL, in order: the
* URL's directory as a nerf-dart (`//host[:port]/a/`), each parent directory
* down to `//host[:port]/`, then the same without the port. Every key ends in
* `/`, as pnpm only matches that form.
*/
const pnpmTlsKeys = (parsed) => {
	const directory = parsed.pathname.slice(0, parsed.pathname.lastIndexOf("/") + 1);
	const keysFor = (host) => {
		const parts = `//${host}${directory}`.split("/");
		const keys = [];
		for (let count = parts.length - 1; count >= 3 && keys.length < MAX_PNPM_TLS_KEYS; count--) keys.push(`${parts.slice(0, count).join("/")}/`);
		return keys;
	};
	const keys = keysFor(parsed.host);
	return parsed.port === "" ? keys : [...keys, ...keysFor(parsed.hostname)];
};
/**
* The npm configuration a registry read needs: the default and scoped
* registries and per-registry credentials, resolved from npmrc files and the
* environment the way the npm CLI resolves them.
*
* @remarks
* Build one with {@link NpmConfig.load} (reads the project, user and global
* npmrc through `FileSystem`) or {@link NpmConfig.fromSourcesResult} (from text
* you already hold), then hand {@link NpmConfig.targetFor}'s answer to
* `NpmRegistry`, which sends the credential the established way:
*
* ```ts
* registry.distTags(name, config.targetFor(name))
* ```
*
* **A credential only ever goes to the host it was configured for.**
* `credentialFor(url)` looks a credential up by the URL being requested, as
* npm does: the nerf-dart key of that URL, walked up through its parent paths
* to `//host[:port]` and never further. Each level is tried with its trailing
* slash and then without it, as npm tries them, so an npmrc line written
* `//host/path/:_authToken`, `//host/path:_authToken`, `//host/:_authToken`
* or `//host:_authToken` is found; when both spellings of one level are
* configured, the one with the slash wins. Every key ends on a segment
* boundary of the request's own host and path, so `//host:_authToken` never
* matches `//hostevil.com`, and `//host/pa:_authToken` never matches
* `/path/`. A scoped
* registry on another host, a lookalike host (`registry.npmjs.org.evil.dev`),
* another port, or a tarball URL on a CDN therefore gets no credential unless
* one is configured for that host itself. An unscoped top-level `_authToken`
* or `_auth` names no host, so it is never used (npm refuses it too).
* An empty path segment is a level of its own, as in npm: a tarball at
* `https://host//pkg/-/pkg-1.0.0.tgz` (the shape Artifactory and Nexus emit)
* walks down through `//host//pkg/`, `//host//pkg`, `//host//`, `//host/` and
* `//host`, so a credential configured for the host is still found.
*
* **A credential only ever goes over `https:`, unless the configuration chose
* `http:` for that host.** This is a deliberate departure from npm, which
* matches the nerf-dart key and ignores the scheme, so it sends a registry's
* token to `http://` (or `ws://`) on the same host in cleartext. Here an
* `http:` URL gets a credential only when a configured registry (`registry`
* or an `@scope:registry`) names that same host and port with an `http:`
* URL, which is an explicit choice in the config (a local Verdaccio on
* `http://localhost:4873/`, say). Every other scheme gets none.
*
* Precedence, highest first: `npm_config_*` environment variables, the
* project npmrc, the user npmrc, the global npmrc. `${VAR}` and `${VAR?}`
* substitute from the environment in keys and values. The project is the
* nearest `package.json` or `node_modules` directory unless
* {@link NpmConfigLoadOptions.projectDir} names it or
* {@link NpmConfigLoadOptions.workspaceRoot} asks for the workspace root.
* **Not supported**: command-line flags, npm's builtin npmrc, `always-auth`,
* and the deprecated unscoped credentials.
*
* **Transport settings are read here and applied by the client.** `proxy`,
* `https-proxy`, `noproxy`, `strict-ssl`, `ca`, `cafile` and each registry's
* `certfile` and `keyfile` decide how npm connects, and the connection belongs
* to the `HttpClient` the caller provides to `NpmRegistry`. On Node, provide
* `NpmHttpClient.layer(config)` from `@effected/npm/node`, which applies them
* through {@link NpmConfig.proxyFor} and {@link NpmConfig.tlsFor}. With any
* other client, a registry behind a proxy or an internal CA fails every read
* as `RegistryReadError` `"transport"` where `npm view` succeeds.
*
* Credentials are held as `Redacted` values, so logging or serializing a
* config prints `<redacted>` for them. So are an inline client `key` or
* `cert` (PEM text written into the npmrc), and any userinfo in a URL-valued
* setting (`registry=https://user:pass@host/`): the setting keeps the URL
* without it, and the value as written is held in `secrets` under the same
* key. Userinfo is not sent as a credential; configure `_auth` for that host.
*
* @example
* ```ts
* import { NpmConfig, NpmRegistry } from "@effected/npm";
* import { Effect, Option } from "effect";
*
* const latest = (name: string) =>
*   Effect.gen(function* () {
*     const config = yield* NpmConfig.load({ cwd: process.cwd(), env: process.env });
*     const registry = yield* NpmRegistry;
*     const tags = yield* registry.distTags(name, config.targetFor(name));
*     return Option.flatMap(tags, (found) => Option.fromUndefinedOr(found.latest));
*   });
* ```
*
* @public
*/
var NpmConfig = class NpmConfig extends Class$1("NpmConfig")({
	/** Every non-credential setting, after precedence and substitution. */
	settings: Record(String$1, String$1),
	/**
	* Every secret setting, redacted: `_authToken`, `_auth`, `_password`,
	* an inline `key` or `cert`, and the as-written value of any URL setting
	* whose userinfo was removed from `settings`.
	*/
	secrets: Record(String$1, Redacted(String$1)),
	/** The npmrc files that were read, lowest precedence first. */
	files: ArraySchema(String$1),
	/**
	* The list settings: every `key[]=v` line, and the scalar line of a key
	* that also has `[]` lines, in file order. Read them with
	* {@link NpmConfig.list}.
	*/
	lists: Record(String$1, ArraySchema(String$1)).pipe(withConstructorDefault(succeed({})))
}) {
	/**
	* The values of a list setting such as `min-release-age-exclude` or `ca`:
	* the `key[]=v` lines of the highest-precedence source that defines the
	* key, else the key's scalar value as a one-element list, else an empty
	* list. Values are as written (a comma-packed value is not split).
	*
	* @remarks
	* Matches npm's own layering: each source shadows the key of the sources
	* below it as a whole (`@npmcli/config`'s `ConfigData` prototype chain), so
	* a higher source's scalar replaces a lower source's array and the
	* reverse. Within one source, a scalar line and `[]` lines for the same key
	* are all kept, in file order.
	*
	* @param key - The setting name, without `[]`.
	*/
	list(key) {
		if (Object.hasOwn(this.lists, key)) return this.lists[key];
		return Object.hasOwn(this.settings, key) ? [this.settings[key]] : [];
	}
	/** The default registry: the `registry` setting, else the public registry. */
	get registry() {
		return Object.hasOwn(this.settings, "registry") ? this.settings.registry : DEFAULT_REGISTRY;
	}
	/**
	* The registry a package is read from: its scope's `@scope:registry`
	* setting for a scoped name, else {@link NpmConfig.registry}.
	*/
	registryFor(name) {
		if (name.startsWith("@") && name.includes("/")) {
			const key = `${name.slice(0, name.indexOf("/"))}:registry`;
			if (Object.hasOwn(this.settings, key)) return this.settings[key];
		}
		return this.registry;
	}
	/**
	* The credential npm would send with a request to `url`, or `None`.
	*
	* @remarks
	* Looked up by the request URL's own host, port and path (see the class
	* remarks): never another host's credential. Keys are tried deepest first,
	* each level with its trailing slash before the same level without it, and
	* the first key holding a usable credential is the match. Within that key,
	* `_authToken` wins over `_auth`, which wins over `username` + `_password`
	* (decoded from base64, as npm stores it) — npm's order. An unparseable URL
	* has no credential, and neither does any scheme but `https:`, or `http:`
	* to a host a configured registry names with an `http:` URL.
	*/
	credentialFor(url) {
		if (!this.allowsScheme(url)) return none();
		const keys = nerfDartKeys(url);
		if (keys === void 0) return none();
		for (const key of keys) {
			const token = this.secret(`${key}:_authToken`);
			if (token !== void 0) return some({
				kind: "token",
				token
			});
			const auth = this.secret(`${key}:_auth`);
			if (auth !== void 0) return some({
				kind: "basic",
				encoded: auth
			});
			const username = Object.hasOwn(this.settings, `${key}:username`) ? this.settings[`${key}:username`] : void 0;
			const password = this.secret(`${key}:_password`);
			if (username !== void 0 && password !== void 0) {
				const decoded = decodeString(value(password));
				if (isFailure$1(decoded)) continue;
				const pair = basicCredentialFromPairResult(username, make$3(decoded.success));
				if (isSuccess(pair)) return some(pair.success);
			}
		}
		return none();
	}
	/**
	* The `NpmRegistry` target for a package: {@link NpmConfig.registryFor} and
	* the credential for that registry's URL for the package, if any.
	*
	* @remarks
	* The credential is looked up for the package's own request URL, which is
	* what npm does, so a token scoped to a registry path
	* (`//npm.pkg.github.com/acme/:_authToken`) is found for a registry
	* configured without a trailing slash.
	*/
	targetFor(name) {
		const registry = this.registryFor(name);
		const base = registry.endsWith("/") ? registry.slice(0, -1) : registry;
		const credential = this.credentialFor(`${base}/${encodeURIComponent(name)}`);
		return isSome(credential) ? {
			registry,
			credential: credential.value
		} : { registry };
	}
	/**
	* npm's and pnpm's transport settings from this configuration: proxies,
	* the bypass lists, `strict-ssl`, the CA, client-certificate and
	* local-address settings.
	*
	* @remarks
	* Read only; see {@link NpmTransportSettings}. Recomputed on each access.
	* A registry's own TLS settings are {@link NpmConfig.tlsFor}'s.
	*/
	get transport() {
		const text = (key) => {
			const value = Object.hasOwn(this.settings, key) ? this.settings[key] : void 0;
			return value === void 0 || value === "" ? void 0 : value;
		};
		const proxy = (key) => {
			const stripped = text(key);
			if (stripped === void 0 || stripped === "false" || stripped === "null") return void 0;
			return this.secret(key) ?? make$3(stripped);
		};
		const optional = (key, value) => value === void 0 ? {} : { [key]: value };
		const listText = (key) => {
			const values = this.list(key);
			return values.length === 0 ? void 0 : values.join(",");
		};
		const strictSsl = text("strict-ssl");
		return NpmTransportSettings.make({
			proxyDisabled: text("proxy")?.trim() === "false",
			noproxy: splitNoProxy(listText("noproxy")),
			noProxy: splitNoProxy(listText("no-proxy")),
			caList: this.list("ca"),
			strictSsl: strictSsl === void 0 ? true : strictSslOf(strictSsl),
			...optional("httpsProxy", proxy("https-proxy")),
			...optional("httpProxy", proxy("http-proxy")),
			...optional("proxy", proxy("proxy")),
			...optional("ca", text("ca")),
			...optional("cafile", text("cafile")),
			...optional("cert", this.secret("cert")),
			...optional("key", this.secret("key")),
			...optional("localAddress", text("local-address"))
		});
	}
	/**
	* The proxy a request to `url` would go through, or `None` for a direct
	* connection, by npm's rules or pnpm's.
	*
	* @remarks
	* **npm** (the default; npm 11 and 12 alike, `npm-registry-fetch` and
	* `@npmcli/agent`): the `https-proxy` setting, else `proxy`, for any
	* scheme; with neither set, the `HTTPS_PROXY` environment variable for an
	* `https:` URL, and `HTTPS_PROXY`, `HTTP_PROXY` or `PROXY` for any other,
	* each name matched in any case. The bypass list is the `noproxy` setting,
	* else `NO_PROXY`. `proxy=false` is unset, so the environment still
	* applies.
	*
	* **pnpm** (`packageManager: "pnpm"`): an `https:` URL uses `https-proxy`,
	* else `proxy`, else `HTTPS_PROXY`; any other URL uses `http-proxy`, else
	* that same `https:` answer, else `HTTP_PROXY`, else `PROXY`. `proxy=false`
	* turns proxying off entirely, the environment included. A variable is read
	* in upper case, else lower case, never mixed, as pnpm 12 reads it. The bypass list is
	* `no-proxy`, else `noproxy`, else `NO_PROXY`, and a bare `true` bypasses
	* every host. A proxy written without a scheme (`proxy.corp:3128`) takes the
	* request's.
	*
	* Under both, a host that matches a bypass entry label by label from the
	* right (`example.com` covers `registry.example.com`, never
	* `badexample.com`) connects directly, and an unparseable `url` is `None`.
	*
	* The answer is `Redacted` because a proxy URL can carry a password. Pass
	* the same environment record given to {@link NpmConfig.load}; nothing here
	* reads `process.env`.
	*
	* @param url - The request URL, such as a package's registry URL.
	* @param env - The environment, for the proxy variables.
	* @param options - Which package manager's rules to follow; see {@link ProxyForOptions}.
	*/
	proxyFor(url, env, options = {}) {
		let parsed;
		try {
			parsed = new URL(url);
		} catch {
			return none();
		}
		const transport = this.transport;
		return options.packageManager === "pnpm" ? pnpmProxy(parsed, transport, env) : npmProxy(parsed, transport, env);
	}
	/**
	* The registry's own TLS settings for a request to `url` (the npmrc's
	* `//host/:…` TLS keys), by npm's rules or pnpm's, or `None` when that
	* manager would use none for `url`.
	*
	* @remarks
	* Only an `https:` URL has TLS settings, and an unparseable `url` is
	* `None`. The two managers find a registry's keys differently:
	*
	* **npm** (the default; npm 11 and 12 alike, `npm-registry-fetch`'s
	* `regFromURI`/`hasAuth`): the walk {@link NpmConfig.credentialFor} uses,
	* deepest key first, each level with its trailing slash and then without
	* it, **stopping at the first key that holds any auth**: an `_authToken`,
	* an `_auth`, a `username` with a `_password`, or a `certfile` with a
	* `keyfile`. The answer is that key's `certfile`/`keyfile` pair, or `None`
	* when the stopping key holds a credential but no pair. A lone
	* `certfile`, or a pnpm-only `ca`, does not stop the walk, and npm reads
	* nothing else here.
	*
	* **pnpm** (`packageManager: "pnpm"`; `pickSettingByUrl`): only keys
	* ending in `/`, from the URL's directory (`https://host/a/b.tgz` tries
	* `//host/a/`) up to `//host[:port]/`, then the same again with the port
	* removed, so `//host/:cert` also applies to `https://host:8443/`. The
	* first key holding any of the six fields is the answer, all of its fields
	* together; a credential does not stop the walk. Keys written as a whole
	* URL (`https://host/:cafile`) are not matched.
	*
	* Neither rule reaches another host: a lookalike host, another host's path
	* or a different port (npm) never matches. See {@link NpmRegistryTls} for
	* which field each manager reads.
	*
	* @param url - The request URL, such as a package's registry URL.
	* @param options - Which package manager's rules to follow; see {@link ProxyForOptions}.
	*/
	tlsFor(url, options = {}) {
		let parsed;
		try {
			parsed = new URL(url);
		} catch {
			return none();
		}
		if (parsed.protocol !== "https:") return none();
		const present = (name) => {
			const value = Object.hasOwn(this.settings, name) ? this.settings[name] : void 0;
			return value !== void 0 && value !== "";
		};
		const presentSecret = (name) => {
			const value$1 = this.secret(name);
			return value$1 !== void 0 && value(value$1) !== "";
		};
		if (options.packageManager === "pnpm") {
			for (const key of pnpmTlsKeys(parsed)) {
				const fields = {};
				for (const field of REGISTRY_TLS_FIELDS) {
					const name = `${key}:${field}`;
					if (field === "cert" || field === "key") {
						const value = this.secret(name);
						if (value !== void 0 && presentSecret(name)) fields[field] = value;
					} else if (present(name)) fields[field] = this.settings[name];
				}
				if (Object.keys(fields).length > 0) return some(NpmRegistryTls.make(fields));
			}
			return none();
		}
		const keys = nerfDartKeys(url);
		if (keys === void 0) return none();
		for (const key of keys) {
			const pair = present(`${key}:certfile`) && present(`${key}:keyfile`);
			const credential = presentSecret(`${key}:_authToken`) || presentSecret(`${key}:_auth`) || present(`${key}:username`) && presentSecret(`${key}:_password`);
			if (pair) return some(NpmRegistryTls.make({
				certfile: this.settings[`${key}:certfile`],
				keyfile: this.settings[`${key}:keyfile`]
			}));
			if (credential) return none();
		}
		return none();
	}
	/**
	* Whether a credential may travel to `url` at all: `https:` always,
	* `http:` only to a host and port a configured registry names with an
	* `http:` URL, any other scheme never.
	*/
	allowsScheme(url) {
		let parsed;
		try {
			parsed = new URL(url);
		} catch {
			return false;
		}
		if (parsed.protocol === "https:") return true;
		if (parsed.protocol !== "http:") return false;
		for (const [key, value] of Object.entries(this.settings)) {
			if (key !== "registry" && !key.endsWith(":registry")) continue;
			try {
				const registry = new URL(value);
				if (registry.protocol === "http:" && registry.host === parsed.host) return true;
			} catch {}
		}
		return false;
	}
	secret(key) {
		return Object.hasOwn(this.secrets, key) ? this.secrets[key] : void 0;
	}
	/**
	* Resolves a configuration from npmrc texts and the environment, with no IO.
	*
	* @remarks
	* `sources` are lowest precedence first (global, user, project); the
	* environment's `npm_config_*` settings apply on top of all of them, unless
	* `options.npmEnvironment` is `false`. Fails `"missing-env"` when a
	* credential names an unset variable.
	*
	* @param sources - npmrc layers, lowest precedence first.
	* @param env - The environment, for `npm_config_*` and `${VAR}`.
	* @param options - See {@link NpmConfigSourcesOptions}.
	*/
	static fromSourcesResult(sources, env, options = {}) {
		const settings = {};
		const secrets = {};
		const files = [];
		const lists = {};
		const layers = options.npmEnvironment === false ? sources : [...sources, { text: envLayer(env) }];
		for (const source of layers) {
			const parsed = parseSource(source, env);
			if (isFailure$1(parsed)) return fail$1(parsed.failure);
			if (source.path !== void 0) files.push(source.path);
			const arrayKeys = new Set(parsed.success.filter(([, , array]) => array).map(([key]) => key));
			const own = {};
			for (const key of new Set(parsed.success.map(([key]) => key))) delete lists[key];
			for (const [key, value, array] of parsed.success) {
				if (arrayKeys.has(key)) Object.defineProperty(own, key, {
					value: [...Object.hasOwn(own, key) ? own[key] : [], value],
					writable: true,
					enumerable: true,
					configurable: true
				});
				if (array) continue;
				const define = (target, stored) => Object.defineProperty(target, key, {
					value: stored,
					writable: true,
					enumerable: true,
					configurable: true
				});
				delete secrets[key];
				delete settings[key];
				if (isSecretKey(key)) {
					define(secrets, make$3(value));
					continue;
				}
				const stripped = withoutCredentials(key, value);
				if (stripped !== void 0) define(secrets, make$3(value));
				define(settings, stripped ?? value);
			}
			for (const key of Object.keys(own)) Object.defineProperty(lists, key, {
				value: own[key],
				writable: true,
				enumerable: true,
				configurable: true
			});
		}
		return succeed$3(NpmConfig.make({
			settings,
			secrets,
			files,
			lists
		}));
	}
	/**
	* Loads the configuration npm would use from `options.cwd`: the project,
	* user and global npmrc and the environment.
	*
	* @remarks
	* The project npmrc is `.npmrc` in the project directory, chosen in this
	* order: `projectDir` when given; with `workspaceRoot: true`, the nearest
	* directory at or above `cwd` holding a `pnpm-workspace.yaml` or a
	* `package.json` with a `workspaces` field; otherwise (and when no
	* workspace root is found) the nearest directory at or above `cwd` holding
	* a `package.json` or a `node_modules`, else `cwd` itself. Relative
	* `userconfig`, `globalconfig` and `prefix` settings resolve against that
	* directory. The user npmrc is the
	* `userconfig` setting or `~/.npmrc`; the global npmrc is the
	* `globalconfig` setting or `<prefix>/etc/npmrc` (see
	* {@link NpmConfigLoadOptions.globalPrefix}). A path setting starting `~/`
	* resolves against the home directory. A file that does not exist is
	* skipped; one that cannot be read fails `"read"`. Every file is read once,
	* even when two layers name the same path.
	*
	* @param options - See {@link NpmConfigLoadOptions}.
	*/
	static load = fn("effected.npm.NpmConfig.load")(function* (options) {
		const fs = yield* FileSystem;
		const path = yield* Path;
		const env = options.env;
		const home = options.home ?? env.HOME ?? env.USERPROFILE;
		const read = (file) => fs.readFileString(file).pipe(map((text) => ({
			text,
			path: file
		})), catchTag("PlatformError", (error) => error.reason._tag === "NotFound" ? succeed(void 0) : fail(new NpmConfigError({
			reason: "read",
			path: file,
			cause: error
		}))));
		const resolveSetting = (value, base) => value.startsWith("~/") && home !== void 0 ? path.join(home, value.slice(2)) : path.resolve(base, value);
		const settingIn = (layers, key) => {
			for (const layer of layers) {
				if (layer === void 0) continue;
				const parsed = parseSource(layer, env);
				if (isFailure$1(parsed)) continue;
				let found;
				for (const [name, value] of parsed.success) if (name === key) found = value;
				if (found !== void 0) return found;
			}
		};
		const has = (file) => fs.exists(file).pipe(orElseSucceed(() => false));
		const isWorkspaceRoot = (dir) => gen(function* () {
			if (yield* has(path.join(dir, "pnpm-workspace.yaml"))) return true;
			const manifest = yield* fs.readFileString(path.join(dir, "package.json")).pipe(orElseSucceed(() => void 0));
			return manifest !== void 0 && declaresWorkspaces(manifest);
		});
		const isPackageDir = (dir) => gen(function* () {
			return (yield* has(path.join(dir, "package.json"))) || (yield* has(path.join(dir, "node_modules")));
		});
		/** The nearest directory at or above `start` that `matches`, if any. */
		const ascend = (start, matches) => gen(function* () {
			for (let dir = start;;) {
				if (yield* matches(dir)) return dir;
				const parent = path.dirname(dir);
				if (parent === dir) return void 0;
				dir = parent;
			}
		});
		const cwd = path.resolve(options.cwd);
		const projectDir = options.projectDir !== void 0 ? path.resolve(cwd, options.projectDir) : (options.workspaceRoot === true ? yield* ascend(cwd, isWorkspaceRoot) : void 0) ?? (yield* ascend(cwd, isPackageDir)) ?? cwd;
		const environment = { text: envLayer(env) };
		const projectFile = path.join(projectDir, ".npmrc");
		const project = yield* read(projectFile);
		const userSetting = settingIn([environment, project], "userconfig");
		const userFile = userSetting !== void 0 ? resolveSetting(userSetting, projectDir) : home !== void 0 ? path.join(home, ".npmrc") : void 0;
		const user = userFile === void 0 || userFile === projectFile ? void 0 : yield* read(userFile);
		const globalSetting = settingIn([
			environment,
			project,
			user
		], "globalconfig");
		const prefix = settingIn([
			environment,
			project,
			user
		], "prefix") ?? options.globalPrefix;
		const globalFile = globalSetting !== void 0 ? resolveSetting(globalSetting, projectDir) : prefix !== void 0 ? path.join(resolveSetting(prefix, projectDir), "etc", "npmrc") : void 0;
		const sources = [
			globalFile === void 0 || globalFile === projectFile || globalFile === userFile ? void 0 : yield* read(globalFile),
			user,
			project
		].filter((source) => source !== void 0);
		return yield* fromResult(NpmConfig.fromSourcesResult(sources, env));
	}, sealSpan);
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/internal/tarEntry.js
/**
* Reads one entry out of a gzipped npm tarball in memory: inflate under a cap,
* then walk the tar headers. Nothing touches a file system or a child process,
* so it runs wherever `DecompressionStream` does (Node, Workers).
*
* @remarks
* The archive is untrusted. Every length is bounded before it is used, a
* malformed archive is a value (`Result.fail`), never a throw, and the
* inflated size is capped while streaming, so a gzip bomb stops at the cap
* rather than in memory.
*
* @internal
*/
/** Inflated bytes read at most: pnpm's `MAX_TARBALL_BYTES` (`crates/cli/src/cli_args/changelog.rs:76`). */
const MAX_ARCHIVE_BYTES = 268435456;
const BLOCK$1 = 512;
const decoder = new TextDecoder();
const isGzip = (bytes) => bytes.length >= 2 && bytes[0] === 31 && bytes[1] === 139;
/**
* Inflate a gzip stream, reading at most `max` bytes out. A body that does not
* start with the gzip magic is returned as it is: a tar registry serves a plain
* tar, as pnpm's `extract_entry` accepts.
*
* Resolves to the bytes, or to the fault. Never rejects.
*/
const gunzip = async (bytes, max, signal) => {
	if (!isGzip(bytes)) return bytes.length > max ? fail$1("oversize") : succeed$3(bytes);
	let reader;
	try {
		reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
		const chunks = [];
		let total = 0;
		for (;;) {
			if (signal?.aborted === true) return fail$1("inflate");
			const { done, value } = await reader.read();
			if (done) break;
			total += value.length;
			if (total > max) {
				await reader.cancel().catch(() => void 0);
				return fail$1("oversize");
			}
			chunks.push(value);
		}
		const out = new Uint8Array(total);
		let at = 0;
		for (const chunk of chunks) {
			out.set(chunk, at);
			at += chunk.length;
		}
		return succeed$3(out);
	} catch {
		await reader?.cancel().catch(() => void 0);
		return fail$1("inflate");
	}
};
/** The text of a header field, up to its first NUL. */
const field = (header, start, length) => {
	const slice = header.subarray(start, start + length);
	const nul = slice.indexOf(0);
	return decoder.decode(nul === -1 ? slice : slice.subarray(0, nul));
};
/** An octal size field, or `undefined` for a form this reader does not take (base-256, junk). */
const octal = (header, start, length) => {
	const text = field(header, start, length).trim();
	if (text === "") return 0;
	if (!/^[0-7]+$/.test(text)) return void 0;
	const value = Number.parseInt(text, 8);
	return Number.isSafeInteger(value) ? value : void 0;
};
/** The `path` record of a pax extended header, whose records read `<len> <key>=<value>\n`. */
const paxPath = (data) => {
	let at = 0;
	while (at < data.length) {
		const space = data.indexOf(32, at);
		if (space === -1) return void 0;
		const length = Number.parseInt(decoder.decode(data.subarray(at, space)), 10);
		if (!Number.isSafeInteger(length) || length <= space - at + 1 || at + length > data.length) return void 0;
		const record = decoder.decode(data.subarray(space + 1, at + length - 1));
		const equals = record.indexOf("=");
		if (equals !== -1 && record.slice(0, equals) === "path") return record.slice(equals + 1);
		at += length;
	}
};
const isZeroBlock$1 = (tar, at) => {
	for (let i = at; i < at + BLOCK$1; i++) if (tar[i] !== 0) return false;
	return true;
};
/**
* The text of the regular file whose path is exactly `path`, or `None` when
* the archive holds none. The comparison is exact and case-sensitive, as
* pnpm's: `package/CHANGELOG.md` is not `package/changelog.md`.
*
* Fails `malformed` for a truncated entry or a size this reader cannot take.
* Total: it reads inside the buffer and never throws.
*/
const tarEntryText = (tar, path) => {
	let at = 0;
	let longName;
	let paxName;
	while (at + BLOCK$1 <= tar.length) {
		if (isZeroBlock$1(tar, at)) return succeed$3(none());
		const header = tar.subarray(at, at + BLOCK$1);
		const size = octal(header, 124, 12);
		if (size === void 0) return fail$1("malformed");
		const dataStart = at + BLOCK$1;
		if (dataStart + size > tar.length) return fail$1("malformed");
		const data = tar.subarray(dataStart, dataStart + size);
		const next = dataStart + Math.ceil(size / BLOCK$1) * BLOCK$1;
		const type = String.fromCharCode(header[156] ?? 0);
		if (type === "L") longName = field(data, 0, data.length);
		else if (type === "x") paxName = paxPath(data) ?? paxName;
		else if (type !== "g") {
			let name = field(header, 0, 100);
			if (field(header, 257, 5) === "ustar") {
				const prefix = field(header, 345, 155);
				if (prefix !== "") name = `${prefix}/${name}`;
			}
			name = paxName ?? longName ?? name;
			longName = void 0;
			paxName = void 0;
			if (name === path && (type === "0" || type === "\0")) return succeed$3(some(decoder.decode(data)));
		}
		at = next;
	}
	return succeed$3(none());
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/PackageTarball.js
/**
* Raised when a published tarball cannot be fetched, verified or extracted.
*
* @public
*/
var TarballError = class extends TaggedError$1()("TarballError", {
	/**
	* `notFound` — the registry recorded no tarball for this version, or the
	* tarball URL answered 404. `http` — any other transport or non-2xx
	* failure. `integrityMismatch` — the bytes did not match the integrity the
	* registry vouched for. `extractFailed` — the bytes could not be written or
	* unpacked.
	*
	* **The `notFound` split is load-bearing, not cosmetic.** A consumer that
	* cannot tell "this version legitimately does not exist" from "something
	* went wrong fetching a version that does" has to treat both the same way,
	* and the failure that results is silent: an integrity mismatch handled as
	* a missing version can send a caller down a lossy fallback on a run that
	* still reports success. Branch on `reason`.
	*/
	reason: Literals([
		"notFound",
		"http",
		"integrityMismatch",
		"extractFailed"
	]),
	/** The package being fetched. */
	package: String$1,
	/** The version being fetched. */
	version: String$1,
	/** The HTTP status, for `reason: "http"` and a 404 `notFound`. */
	status: optionalKey(Number$1),
	/** The integrity the registry vouched for, for `reason: "integrityMismatch"`. */
	expected: optionalKey(String$1),
	/** The integrity the downloaded bytes actually have. */
	actual: optionalKey(String$1),
	/** The underlying failure, preserved structurally. */
	cause: optionalKey(Defect())
}) {
	get message() {
		const what = `${this.package}@${this.version}`;
		switch (this.reason) {
			case "notFound": return `No published tarball for ${what}`;
			case "http": return `Could not download the tarball for ${what}${this.status === void 0 ? "" : ` (HTTP ${this.status})`}`;
			case "integrityMismatch": return `The tarball for ${what} did not match the integrity the registry published (expected ${this.expected ?? "unknown"}, got ${this.actual ?? "unknown"})`;
			default: return `Could not extract the tarball for ${what}`;
		}
	}
};
/**
* The `Authorization` header for a credential, or none at all.
*
* @remarks
* `Bearer` for a token and `Basic` for an `_auth` blob, as `NpmRegistry`
* sends them. Any other kind (a publish-only workload credential from a
* lookup that cast past the type) sends nothing: a read never spends a
* publish credential.
*/
const authorizationHeader = (credential) => {
	const kind = credential?.kind;
	if (credential === void 0 || kind !== "token" && kind !== "basic") return {};
	return credential.kind === "token" ? { authorization: `Bearer ${value(credential.token)}` } : { authorization: `Basic ${value(credential.encoded)}` };
};
/** Map an SRI algorithm name onto core's digest algorithm. */
const digestAlgorithmOf = (algorithm) => {
	switch (algorithm) {
		case "sha1": return sha1;
		case "sha256": return sha256;
		case "sha384": return sha384;
		case "sha512": return sha512;
		default: return;
	}
};
/** An SRI value without its base64 padding, for a padding-insensitive compare. */
const unpadded = (value) => value.replace(/=+$/, "");
/** Builds the service over already-resolved platform services. */
const make = fnUntraced(function* () {
	const fs = yield* FileSystem;
	const digester = yield* Digest;
	const http = followRedirects(HttpMetrics.instrument(HttpTracing.withoutPropagation(yield* HttpClient), outbound));
	const spawner = yield* ChildProcessSpawner;
	return { extract: fn("effected.npm.PackageTarball.extract")(function* (published, options) {
		const name = published.name;
		const version = published.version;
		const fail$4 = (reason, extra = {}) => new TarballError({
			reason,
			package: name,
			version,
			...extra
		});
		const url = published.tarball;
		if (url === void 0) return yield* fail(fail$4("notFound"));
		const credential = options?.credentials?.credentialFor(url);
		const headers = authorizationHeader(credential === void 0 || isNone(credential) ? void 0 : credential.value);
		const response = yield* http.get(url, { headers }).pipe(mapError((cause) => fail$4("http", { cause: HttpRedaction.cause(cause) })));
		if (Math.floor(response.status / 100) !== 2) return yield* fail(fail$4(response.status === 404 ? "notFound" : "http", { status: response.status }));
		const bytes = yield* response.arrayBuffer.pipe(map((buffer) => new Uint8Array(buffer)), mapError((cause) => fail$4("http", { cause: HttpRedaction.cause(cause) })));
		const expected = published.integrity;
		if (expected === void 0) yield* logDebug(`PackageTarball: the registry published no integrity for ${name}@${version}; the download is unverified`);
		else {
			const algorithm = flatMap$1(IntegrityHash.algorithmOf(expected), (found) => fromUndefinedOr(digestAlgorithmOf(found)));
			if (!IntegrityHash.isSri(expected) || isNone(algorithm)) yield* logWarning(`PackageTarball: cannot verify ${name}@${version} — "${expected}" is not an integrity form this can check`);
			else {
				const digest = yield* digester.digest(algorithm.value, bytes);
				const actual = `${expected.slice(0, expected.indexOf("-"))}-${encode$1(digest)}`;
				if (unpadded(actual) !== unpadded(expected)) return yield* fail(fail$4("integrityMismatch", {
					expected,
					actual
				}));
			}
		}
		const directory = yield* fs.makeTempDirectoryScoped({ prefix: "effected-tarball-" }).pipe(mapError((cause) => fail$4("extractFailed", { cause })));
		const archive = `${directory}/package.tgz`;
		yield* fs.writeFile(archive, bytes).pipe(mapError((cause) => fail$4("extractFailed", { cause })));
		if (!(yield* Run.succeeds(make$6("tar", [
			"-xzf",
			archive,
			"-C",
			directory
		])).pipe(provideService(ChildProcessSpawner, spawner)))) return yield* fail(fail$4("extractFailed"));
		return `${directory}/package`;
	}, sealSpan) };
});
/**
* {@link PackageTarball.changelog} with the byte cap as a parameter, so a test can
* exercise the cap without a quarter-gigabyte body. Not exported from the entry point.
*
* @internal
*/
const changelogWithin = fn("effected.npm.PackageTarball.changelog")(function* (max, target, name, version) {
	const registry = HttpRedaction.url(target.registry ?? "https://registry.npmjs.org");
	const fail$5 = (kind, extra = {}) => new RegistryReadError({
		kind,
		package: name,
		registry,
		...extra
	});
	const found = yield* (yield* NpmRegistry).version(name, version, target);
	const url = flatMapNullishOr(found, (published) => published.tarball);
	if (isNone(url)) return none();
	const sameOrigin = (() => {
		try {
			return new URL(url.value).origin === new URL(target.registry ?? "https://registry.npmjs.org").origin;
		} catch {
			return false;
		}
	})();
	const response = yield* followRedirects(HttpMetrics.instrument(HttpTracing.withoutPropagation(yield* HttpClient), outbound)).get(url.value, { headers: sameOrigin ? authorizationHeader(target.credential) : {} }).pipe(mapError((cause) => fail$5("transport", { cause: HttpRedaction.cause(cause) })));
	if (response.status === 404) return none();
	if (Math.floor(response.status / 100) !== 2) return yield* fail(fail$5("status", { status: response.status }));
	const chunks = [];
	let total = 0;
	yield* runForEach(response.stream, (chunk) => {
		total += chunk.length;
		if (total > max) return fail(fail$5("decode"));
		chunks.push(chunk);
		return void_;
	}).pipe(mapError((error) => error instanceof RegistryReadError ? error : fail$5("transport", { cause: HttpRedaction.cause(error) })));
	const body = new Uint8Array(total);
	let at = 0;
	for (const chunk of chunks) {
		body.set(chunk, at);
		at += chunk.length;
	}
	const inflated = yield* promise((signal) => gunzip(body, max, signal));
	const entry = flatMap$2(inflated, (tar) => tarEntryText(tar, "package/CHANGELOG.md"));
	return isSuccess(entry) ? entry.success : yield* fail(fail$5("decode"));
}, sealSpan);
/**
* Fetch, verify and extract a published tarball.
*
* @remarks
* The inbound half of the registry surface: `NpmRegistry` reads *metadata* and
* `PackagePublish` sends a tarball out, while this service reads a published
* tarball back. Use it to read something out of a published package **before
* any install has run**, such as a tool reproducing a package manager's
* config-dependency workflow, whose output is the input the install then
* consumes.
*
* Pair it with `resolveEntryPoint` from `@effected/package-json` to find
* the package's entry file inside the extracted directory. Loading that file is
* deliberately **not** part of this surface: a dynamic `import()` of a computed
* path is compiled into a context module by bundlers, and a kit-level loader
* would hand every bundling consumer that problem with no seam to fix it.
*
* **Extraction shells out to `tar`** through core's `ChildProcessSpawner`
* rather than taking a tarball-reader dependency, so the package keeps its
* core-only dependency footprint. `tar` is on every CI runner image; a consumer
* off a runner needs both a spawner and the `tar` binary.
*
* For a private registry, pass the `NpmConfig` the metadata read used as
* `credentials`: the tarball is authenticated by its own URL, so a registry
* token never follows the download to a CDN host it was not configured for.
*
* @example
* ```ts
* import { NpmConfig, NpmRegistry, PackageTarball } from "@effected/npm";
* import { Effect, Option } from "effect";
*
* const read = Effect.gen(function* () {
*   const config = yield* NpmConfig.load({ cwd: process.cwd(), env: process.env });
*   const registry = yield* NpmRegistry;
*   const tarball = yield* PackageTarball;
*   const found = yield* registry.version("@acme/config", "1.2.3", config.targetFor("@acme/config"));
*   if (Option.isNone(found)) return Option.none();
*   const directory = yield* tarball.extract(found.value, { credentials: config });
*   return Option.some(directory);
* }).pipe(Effect.scoped);
* ```
*
* @public
*/
var PackageTarball = class PackageTarball extends Service()("@effected/npm/PackageTarball") {
	/**
	* The live service, over core's `FileSystem`, `Digest.Digest`, `HttpClient` and
	* `ChildProcessSpawner`. `Digest.Digest` comes from `effect/crypto`: provide
	* `Digest.layerWebCrypto` or a platform family layer such as
	* `NodeCrypto.layerDigest` (`NodeServices.layer` does not include it).
	* Pair it with {@link NpmRegistry.layer} to obtain the
	* {@link PublishedVersion} that `extract` takes.
	*/
	static layer = effect(PackageTarball)(make());
	/**
	* The `CHANGELOG.md` a published version shipped, or `None`.
	*
	* @remarks
	* Reads the version through the {@link NpmRegistry} in `R` (so a caller's
	* configured or seeded registry is the one used), downloads its tarball and
	* reads `package/CHANGELOG.md` out of it in memory: no file system and no
	* `tar`; the requirements are `NpmRegistry` and `HttpClient`. The path is matched exactly and case-sensitively,
	* as pnpm's `extract_entry` matches it, so `package/changelog.md` is not a
	* changelog. `None` also answers an unpublished version, a version whose
	* document names no tarball, a tarball that answers 404 and an archive
	* without the file.
	*
	* The archive is untrusted: the download and the inflated bytes are each
	* capped at 256 MiB (pnpm's `MAX_TARBALL_BYTES`), and a corrupt or oversize
	* archive fails `RegistryReadError` with kind `"decode"`, never a defect.
	* A transport failure or a non-2xx answer is `"transport"` or `"status"`,
	* not `None`, so a flaky registry is not read as a changelog-less release.
	*
	* `target.credential` goes to the tarball only when its origin is the
	* registry's own; a tarball on a CDN host is fetched unauthenticated.
	* Integrity is not verified here: only the text of one file is read, and
	* nothing is written or executed.
	*
	* @param target - The registry and credential, as {@link NpmRegistry} takes them.
	* @param name - The package.
	* @param version - The exact version.
	*/
	static changelog = (target, name, version) => changelogWithin(MAX_ARCHIVE_BYTES, target, name, version);
};

// ../../node_modules/.pnpm/effect@4.2.2/node_modules/effect/dist/encoding/Tar.js
/**
* Encodes and decodes tar archives as streams in Effect channels.
*
* `decode` streams entry bodies from the archive input; `encode` streams them
* back into archive bytes. Neither buffers an entire entry body.
*
* The decoder reads the formats produced by common tools: v7, USTAR, PAX
* extended headers, and GNU long names and base-256 numbers. The encoder writes
* USTAR, adding PAX extended headers for fields that do not fit or for custom
* metadata. It does not access the file system or compress archives.
*
* @stability unstable
* @since 4.0.5
*/
const TarErrorTypeId = "~effect/encoding/Tar/TarError";
/**
* Error raised when a tar archive cannot be encoded or decoded.
*
* **Details**
*
* The `kind` field identifies the failure:
*
* - `InvalidHeader`: a header has a bad checksum, a malformed field, or a value
*   that cannot be written.
* - `Truncated`: the input ended inside a header or an entry body.
* - `SizeMismatch`: an entry body produced a byte count other than its declared
*   `size`.
* - `Unsupported`: the archive uses a feature this module does not read, such
*   as GNU sparse files.
* - `BodyConsumed`: an entry body was read after the decoder had moved past it.
*
* @stability unstable
* @category errors
* @since 4.0.5
*/
var TarError = class extends (/*#__PURE__*/ TaggedError("TarError")) {
	/**
	* Marks this value as a tar error for runtime guards.
	*
	* @stability unstable
	* @since 4.0.5
	*/
	[TarErrorTypeId] = TarErrorTypeId;
};
/**
* Checks whether a value is a `TarError`.
*
* @stability unstable
* @category guards
* @since 4.0.5
*/
const isTarError = (u) => hasProperty(u, TarErrorTypeId);
/**
* Creates a channel that decodes tar archive bytes into entries.
*
* **Details**
*
* Each output chunk holds one entry, and each entry body streams exactly
* `header.size` bytes straight from the input. Pulling the next entry skips
* whatever is left of the current body, like Go's `tar.Reader`. The decoder
* reads v7, USTAR, PAX extended headers (applying `path`, `linkpath`, `size`,
* `uid`, `gid`, `uname`, `gname` and `mtime`), GNU long names and links, and
* base-256 numbers. The records of a PAX global header apply to every entry
* that follows, except `path`, `linkpath` and `size`, which describe a single
* entry. Anything after the end-of-archive marker is ignored.
*
* **Gotchas**
*
* - Read each body before pulling the next entry: a body read afterwards fails
*   with a `BodyConsumed` `TarError`. Operators that pull ahead, such as
*   `Stream.buffer`, therefore can't sit between `decode` and the body reads.
* - Read bodies while the entry stream runs, for example in `Stream.mapEffect`:
*   once it has ended, as after `Stream.runCollect`, `Stream.runHead` or
*   `Stream.take`, every body fails with a `BodyConsumed` `TarError`.
* - A body reads the entry's bytes once: running it again continues where the
*   previous run stopped.
* - Directories, links, devices and FIFOs have no body, and their `size` is
*   reported as `0`.
* - Paths and link targets are returned as written in the archive, so they can
*   be absolute or contain `..`, and a symlink entry can redirect a later entry
*   outside the target directory. Validate both before writing entries to disk.
* - Names that are not valid UTF-8 are decoded with replacement characters.
* - PAX extended headers and GNU long names of more than 1 MiB fail with an
*   `InvalidHeader` `TarError`.
* - The channel completes only when its input ends: input after the
*   end-of-archive marker is read and discarded, so that the upstream done
*   value can be passed on.
* - GNU sparse entries fail with an `Unsupported` `TarError`.
*
* @see {@link encode} for the inverse operation
*
* @stability unstable
* @category decoding
* @since 4.0.5
*/
const decode = () => fromTransform((upstream, scope) => suspend(() => {
	const decoder = new Decoder();
	let done$2;
	let pulls = 0;
	const pullUpstream = upstream.pipe(map((chunks) => {
		pulls++;
		for (const chunk of chunks) decoder.push(chunk);
	}), catchDone((value) => {
		pulls++;
		done$2 = { value };
		decoder.end();
		return void_;
	}));
	const lock = makeUnsafe(1);
	const pullInput = (seen) => lock.withPermit(suspend(() => pulls === seen ? pullUpstream : void_));
	const run = (f, end) => suspend(function loop() {
		const seen = pulls;
		let result;
		try {
			result = f();
		} catch (error) {
			return isTarError(error) ? fail(error) : die(error);
		}
		if (result === NeedInput) return flatMap(pullInput(seen), loop);
		return result === void 0 ? done(end()) : succeed(result);
	});
	const body = (id) => fromPull(succeed(run(() => decoder.read(id), () => void 0)));
	const next = run(() => {
		const header = decoder.next();
		return header === NeedInput || header === void 0 ? header : of({
			header,
			body: body(decoder.generation)
		});
	}, () => done$2.value);
	return as(addFinalizer$1(scope, sync(() => decoder.close())), next);
}));
const invalidHeader = (message) => new TarError({
	kind: "InvalidHeader",
	message
});
const truncated = (at) => new TarError({
	kind: "Truncated",
	message: `unexpected end of tar archive at byte ${at}`
});
const unsupported = (message) => new TarError({
	kind: "Unsupported",
	message
});
const BLOCK = 512;
const PERMISSION_BITS = 4095;
const padding = (size) => (BLOCK - size % BLOCK) % BLOCK;
const isZeroBlock = (block) => {
	for (let i = 0; i < BLOCK; i++) if (block[i] !== 0) return false;
	return true;
};
const sumBlock = (block) => {
	let a = 0;
	let b = 0;
	let c = 0;
	let d = 0;
	for (let i = 0; i < BLOCK; i += 4) {
		a += block[i];
		b += block[i + 1];
		c += block[i + 2];
		d += block[i + 3];
	}
	return a + b + c + d;
};
const USTAR_MAGIC = [
	117,
	115,
	116,
	97,
	114,
	0
];
const GNU_MAGIC = [
	117,
	115,
	116,
	97,
	114,
	32,
	32,
	0
];
const STAR_TRAILER = [
	116,
	97,
	114,
	0
];
const hasBytes = (block, offset, bytes) => {
	for (let i = 0; i < bytes.length; i++) if (block[offset + i] !== bytes[i]) return false;
	return true;
};
const typeflags = {
	File: "0",
	Hardlink: "1",
	Symlink: "2",
	CharDevice: "3",
	BlockDevice: "4",
	Directory: "5",
	Fifo: "6"
};
const types = {
	.../*#__PURE__*/ Object.fromEntries(/*#__PURE__*/ Object.entries(typeflags).map(([type, typeflag]) => [typeflag, type])),
	"7": "File"
};
const typeOf = (typeflag, path) => {
	if (typeflag === "\0") return path.endsWith("/") ? "Directory" : "File";
	return types[typeflag] ?? "Other";
};
const isHeaderOnly = (type) => type !== "File" && type !== "Other";
const textDecoder$1 = /*#__PURE__*/ new TextDecoder("utf-8", { ignoreBOM: true });
const paxStringKeys = /*#__PURE__*/ new Set([
	"path",
	"linkpath",
	"uname",
	"gname"
]);
const paxHeaderKeys = /*#__PURE__*/ new Set([
	"path",
	"linkpath",
	"size",
	"uid",
	"gid",
	"uname",
	"gname",
	"mtime"
]);
const noPax = /*#__PURE__*/ Object.freeze({});
const parsePax = (data) => {
	const records = /* @__PURE__ */ new Map();
	let offset = 0;
	while (offset < data.length) {
		let space = offset;
		while (space < data.length && space - offset < 16 && data[space] !== 32) space++;
		const lengthField = String.fromCharCode.apply(null, data.subarray(offset, space));
		const length = /^\d+$/.test(lengthField) ? Number(lengthField) : NaN;
		const end = offset + length;
		if (!(length >= 5) || end > data.length || data[space] !== 32 || space + 1 >= end || data[end - 1] !== 10) throw invalidHeader("malformed PAX record");
		const record = data.subarray(space + 1, end - 1);
		const equals = record.indexOf(61);
		if (equals <= 0) throw invalidHeader("malformed PAX record");
		const key = textDecoder$1.decode(record.subarray(0, equals));
		const value = textDecoder$1.decode(record.subarray(equals + 1));
		if (key.includes("\0") || paxStringKeys.has(key) && value.includes("\0")) throw invalidHeader(`invalid PAX record ${key}`);
		records.set(key, value);
		offset = end;
	}
	return records;
};
const paxInteger = (key, value) => {
	const n = /^\d+$/.test(value) ? Number(value) : NaN;
	if (!Number.isSafeInteger(n)) throw invalidHeader(`invalid PAX ${key} ${JSON.stringify(value)}`);
	return n;
};
const paxMillis = (value) => {
	const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(value);
	if (match === null) throw invalidHeader(`invalid PAX mtime ${JSON.stringify(value)}`);
	const [, sign, seconds, fraction = ""] = match;
	const millis = Number(seconds) * 1e3 + Number(fraction.slice(0, 3).padEnd(3, "0"));
	if (sign === "") return millis;
	return -millis - (/[1-9]/.test(fraction.slice(3)) ? 1 : 0);
};
const applyPax = (header, records) => {
	const rest = {};
	for (const [key, value] of records) {
		if (key.startsWith("GNU.sparse.")) throw unsupported("GNU sparse files are not supported");
		if (!paxHeaderKeys.has(key)) {
			Object.defineProperty(rest, key, {
				value,
				enumerable: true,
				writable: true,
				configurable: true
			});
			continue;
		}
		if (value === "") continue;
		switch (key) {
			case "path":
				header.path = value;
				break;
			case "linkpath":
				header.linkTarget = value;
				break;
			case "uname":
			case "gname":
				header[key] = value;
				break;
			case "uid":
			case "gid":
			case "size":
				header[key] = paxInteger(key, value);
				break;
			case "mtime": header.mtimeMillis = paxMillis(value);
		}
	}
	return rest;
};
const readString = (block, offset, length) => {
	let end = offset;
	let ascii = true;
	const limit = offset + length;
	while (end < limit && block[end] !== 0) {
		if (block[end] >= 128) ascii = false;
		end++;
	}
	if (end === offset) return "";
	if (!ascii || end - offset > 256) return textDecoder$1.decode(block.subarray(offset, end));
	return String.fromCharCode.apply(null, block.subarray(offset, end));
};
const readOctal = (block, offset, length) => {
	let start = offset;
	let end = offset + length;
	while (start < end && (block[start] === 0 || block[start] === 32)) start++;
	while (end > start && (block[end - 1] === 0 || block[end - 1] === 32)) end--;
	let value = 0;
	for (let i = start; i < end; i++) {
		const c = block[i];
		if (c < 48 || c > 55) throw invalidHeader(`invalid octal number in the header field at offset ${offset}`);
		value = value * 8 + (c - 48);
	}
	return value;
};
const readNumber = (block, offset, length) => {
	if ((block[offset] & 128) === 0) return readOctal(block, offset, length);
	const negative = (block[offset] & 64) !== 0;
	let value = 0;
	for (let i = 0; i < length; i++) {
		let c = block[offset + i];
		if (negative) c ^= 255;
		if (i === 0) c &= 127;
		value = value * 256 + c;
		if (value > Number.MAX_SAFE_INTEGER) throw invalidHeader(`base-256 number in the header field at offset ${offset} is out of range`);
	}
	return negative ? -value - 1 : value;
};
const readUnsigned = (block, offset, length, field) => {
	const value = readNumber(block, offset, length);
	if (value < 0) throw invalidHeader(`negative ${field}`);
	return value;
};
const verifyChecksum = (block) => {
	const stored = readOctal(block, 148, 8);
	let unsigned = sumBlock(block) + 256;
	for (let i = 148; i < 156; i++) unsigned -= block[i];
	if (stored === unsigned) return true;
	let high = 0;
	for (let i = 0; i < BLOCK; i++) if (block[i] > 127 && (i < 148 || i >= 156)) high++;
	return stored === unsigned - 256 * high;
};
const parseHeader = (block) => {
	if (!verifyChecksum(block)) throw invalidHeader("header checksum mismatch");
	const isUstar = hasBytes(block, 257, USTAR_MAGIC);
	const isGnu = !isUstar && hasBytes(block, 257, GNU_MAGIC);
	const header = {
		typeflag: String.fromCharCode(block[156]),
		path: readString(block, 0, 100),
		linkTarget: readString(block, 157, 100),
		size: readUnsigned(block, 124, 12, "size"),
		mode: readUnsigned(block, 100, 8, "mode"),
		uid: readUnsigned(block, 108, 8, "uid"),
		gid: readUnsigned(block, 116, 8, "gid"),
		mtimeMillis: readNumber(block, 136, 12) * 1e3,
		uname: "",
		gname: "",
		devMajor: 0,
		devMinor: 0
	};
	if (!isUstar && !isGnu) return header;
	header.uname = readString(block, 265, 32);
	header.gname = readString(block, 297, 32);
	header.devMajor = readUnsigned(block, 329, 8, "devMajor");
	header.devMinor = readUnsigned(block, 337, 8, "devMinor");
	if (isUstar) {
		const prefix = hasBytes(block, 508, STAR_TRAILER) ? readString(block, 345, 131) : readString(block, 345, 155);
		if (prefix.length > 0) header.path = `${prefix}/${header.path}`;
	}
	return header;
};
const MAX_META_SIZE = 1048576;
const MAX_DATE_MILLIS = 864e13;
var ByteQueue = class {
	chunks = [];
	head = 0;
	offset = 0;
	length = 0;
	consumed = 0;
	push(chunk) {
		if (chunk.length === 0) return;
		this.chunks.push(chunk);
		this.length += chunk.length;
	}
	takeSome(max) {
		const chunk = this.chunks[this.head];
		const available = chunk.length - this.offset;
		if (max < available) {
			const out = chunk.subarray(this.offset, this.offset + max);
			this.offset += max;
			this.length -= max;
			this.consumed += max;
			return out;
		}
		const out = this.offset === 0 ? chunk : chunk.subarray(this.offset);
		this.chunks[this.head++] = void 0;
		this.length -= available;
		this.consumed += available;
		this.offset = 0;
		if (this.head === this.chunks.length) {
			this.chunks = [];
			this.head = 0;
		} else if (this.head >= 1024) {
			this.chunks = this.chunks.slice(this.head);
			this.head = 0;
		}
		return out;
	}
	take(n) {
		if (n === 0) return /* @__PURE__ */ new Uint8Array(0);
		const first = this.takeSome(n);
		if (first.length === n) return first;
		const out = new Uint8Array(n);
		out.set(first);
		let filled = first.length;
		while (filled < n) {
			const part = this.takeSome(n - filled);
			out.set(part, filled);
			filled += part.length;
		}
		return out;
	}
	clear() {
		this.chunks = [];
		this.head = 0;
		this.offset = 0;
		this.length = 0;
	}
};
const NeedInput = /*#__PURE__*/ Symbol("effect/encoding/Tar/NeedInput");
var Decoder = class {
	queue = /*#__PURE__*/ new ByteQueue();
	ended = false;
	finished = false;
	closed = false;
	generation = 0;
	remaining = 0;
	pad = 0;
	skip = 0;
	zeroBlock = false;
	at = 0;
	meta;
	pax;
	global;
	longName = "";
	longLink = "";
	push(chunk) {
		if (!this.finished) this.queue.push(chunk);
	}
	end() {
		this.ended = true;
	}
	close() {
		this.closed = true;
		this.generation++;
		this.queue.clear();
	}
	next() {
		try {
			return this.advance();
		} catch (error) {
			if (isTarError(error) && (error.kind === "InvalidHeader" || error.kind === "Unsupported")) throw new TarError({
				kind: error.kind,
				message: `${error.message} (header at byte ${this.at})`
			});
			throw error;
		}
	}
	advance() {
		this.generation++;
		this.skip += this.remaining + this.pad;
		this.remaining = 0;
		this.pad = 0;
		const queue = this.queue;
		while (true) {
			if (this.finished) return this.finish();
			while (this.skip > 0) {
				if (queue.length === 0) return this.needInput();
				this.skip -= queue.takeSome(this.skip).length;
			}
			if (this.meta !== void 0) {
				const { size, typeflag } = this.meta;
				const total = size + padding(size);
				if (queue.length < total) return this.needInput();
				const data = queue.take(total).subarray(0, size);
				this.meta = void 0;
				if (typeflag === "x") this.pax = parsePax(data);
				else if (typeflag === "g") this.addGlobal(parsePax(data));
				else if (typeflag === "L") this.longName = readString(data, 0, size);
				else this.longLink = readString(data, 0, size);
				continue;
			}
			if (queue.length < BLOCK) {
				if (queue.length === 0 && this.ended) return this.finish();
				return this.needInput();
			}
			this.at = queue.consumed;
			const block = queue.take(BLOCK);
			if (isZeroBlock(block)) {
				if (this.zeroBlock) return this.finish();
				this.zeroBlock = true;
				continue;
			}
			if (this.zeroBlock) throw invalidHeader("non-zero block after an end-of-archive block");
			const raw = parseHeader(block);
			switch (raw.typeflag) {
				case "x":
				case "g":
				case "L":
				case "K":
					if (raw.size > MAX_META_SIZE) throw invalidHeader(`extended header of ${raw.size} bytes exceeds the limit`);
					this.meta = raw;
					continue;
				case "S": throw unsupported("GNU sparse files are not supported");
			}
			const header = this.toHeader(raw);
			this.remaining = header.size;
			this.pad = padding(header.size);
			return header;
		}
	}
	read(id) {
		if (id !== this.generation) throw new TarError({
			kind: "BodyConsumed",
			message: this.closed ? "tar entry body read after the archive stream ended" : "tar entry body read after moving to the next entry"
		});
		if (this.remaining === 0) return void 0;
		if (this.queue.length === 0) return this.needInput();
		const chunks = of(this.queue.takeSome(this.remaining));
		this.remaining -= chunks[0].length;
		while (this.remaining > 0 && this.queue.length > 0) {
			const chunk = this.queue.takeSome(this.remaining);
			this.remaining -= chunk.length;
			chunks.push(chunk);
		}
		return chunks;
	}
	needInput() {
		if (this.ended) throw truncated(this.queue.consumed + this.queue.length);
		return NeedInput;
	}
	finish() {
		if (!this.finished && (this.pax !== void 0 || this.longName !== "" || this.longLink !== "")) throw truncated(this.queue.consumed);
		this.finished = true;
		this.queue.clear();
		return this.ended ? void 0 : NeedInput;
	}
	addGlobal(records) {
		for (const [key, value] of records) {
			if (key === "path" || key === "linkpath" || key === "size") continue;
			if (value !== "") (this.global ??= /* @__PURE__ */ new Map()).set(key, value);
			else this.global?.delete(key);
		}
		if (this.global?.size === 0) this.global = void 0;
	}
	toHeader(raw) {
		const records = this.global === void 0 ? this.pax : this.pax === void 0 ? this.global : new Map([...this.global, ...this.pax]);
		const rest = records === void 0 ? noPax : applyPax(raw, records);
		if (this.longName !== "") raw.path = this.longName;
		if (this.longLink !== "") raw.linkTarget = this.longLink;
		this.pax = void 0;
		this.longName = "";
		this.longLink = "";
		if (!(Math.abs(raw.mtimeMillis) <= MAX_DATE_MILLIS)) throw invalidHeader("mtime is out of range");
		const type = typeOf(raw.typeflag, raw.path);
		const header = {
			path: raw.path,
			type,
			typeflag: raw.typeflag,
			size: isHeaderOnly(type) ? 0 : raw.size,
			mode: raw.mode & PERMISSION_BITS,
			uid: raw.uid,
			gid: raw.gid,
			uname: raw.uname,
			gname: raw.gname,
			mtime: new Date(raw.mtimeMillis),
			pax: rest
		};
		if (raw.linkTarget !== "") header.linkTarget = raw.linkTarget;
		if (type === "CharDevice" || type === "BlockDevice") {
			header.devMajor = raw.devMajor;
			header.devMinor = raw.devMinor;
		}
		return header;
	}
};

// ../../node_modules/.pnpm/@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0/node_modules/@effect/platform-node/dist/NodeHttpIncomingMessage.js
/**
* Adapter base for exposing Node `http.IncomingMessage` values as Effect HTTP
* incoming messages.
*
* Server requests and Node client responses both arrive as Node readable
* streams with raw header objects, socket metadata, and one-shot body
* consumption. This module's `NodeHttpIncomingMessage` class keeps the original
* Node message available while presenting Effect's `HttpIncomingMessage` shape:
* typed headers, remote address lookup, stream access, and text, JSON,
* URL-encoded, and array-buffer body readers.
*
* @stability unstable
* @since 4.0.0
*/
const textDecoder = /*#__PURE__*/ new TextDecoder();
const formDecoder$1 = /*#__PURE__*/ new TextDecoder("utf-8", { ignoreBOM: true });
/**
* Adapts a Node `IncomingMessage` to Effect HTTP incoming messages.
*
* **When to use**
*
* Use to implement Node HTTP request or response adapters that expose the
* Effect HTTP incoming-message interface.
*
* **Details**
*
* The adapter exposes headers, remote address, stream access, and cached body
* decoders. Subclasses provide the error mapping for unknown Node errors.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
var NodeHttpIncomingMessage = class extends Class {
	/**
	* Marks this value as an HTTP incoming message for runtime guards.
	*
	* @since 4.0.0
	*/
	[TypeId];
	source;
	onError;
	remoteAddressOverride;
	destroyOnOverflow = true;
	closeOnDone = true;
	constructor(source, onError, remoteAddressOverride) {
		super();
		this[TypeId] = TypeId;
		this.source = source;
		this.onError = onError;
		this.remoteAddressOverride = remoteAddressOverride;
	}
	[symbol]() {
		return random(this);
	}
	[symbol$1](that) {
		return this === that;
	}
	get headers() {
		return fromInput(this.source.headers);
	}
	get remoteAddress() {
		return this.remoteAddressOverride ?? fromNullishOr(this.source.socket?.remoteAddress);
	}
	textEffect;
	get text() {
		if (this.textEffect) return this.textEffect;
		this.textEffect = map(this.arrayBuffer, (_) => textDecoder.decode(_));
		return this.textEffect;
	}
	get textUnsafe() {
		return runSync(this.text);
	}
	get json() {
		return flatMap(this.text, (text) => try_({
			try: () => text === "" ? null : JSON.parse(text),
			catch: this.onError
		}));
	}
	get jsonUnsafe() {
		return runSync(this.json);
	}
	get urlParamsBody() {
		return flatMap(this.arrayBuffer, (bytes) => try_({
			try: () => fromInput$1(new URLSearchParams(formDecoder$1.decode(bytes).replace(/^\?/, "%3F"))),
			catch: this.onError
		}));
	}
	/**
	* The readable the body is read from, `source` unless a subclass reads the
	* body from elsewhere.
	*/
	get bodySource() {
		return this.source;
	}
	get stream() {
		return fromReadable({
			evaluate: () => this.bodySource,
			onError: this.onError,
			closeOnDone: this.closeOnDone
		});
	}
	arrayBufferEffect;
	get arrayBuffer() {
		if (this.arrayBufferEffect) return this.arrayBufferEffect;
		this.arrayBufferEffect = withFiber((fiber) => toArrayBuffer(() => this.bodySource, {
			onError: this.onError,
			destroyOnOverflow: this.destroyOnOverflow,
			maxBytes: fiber.getRef(MaxBodySize)
		})).pipe(cached, runSync);
		this.textEffect = map(this.arrayBufferEffect, (_) => textDecoder.decode(_));
		return this.arrayBufferEffect;
	}
};

// ../../node_modules/.pnpm/@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0/node_modules/@effect/platform-node/dist/NodeHttpClient.js
/**
* Node.js implementations of the Effect `HttpClient`.
*
* This module supplies Node runtime backends for the platform-independent
* Effect HTTP client API. It re-exports the fetch-based `Fetch`, `RequestInit`,
* and `layerFetch` APIs, defines an Undici-backed client with dispatcher
* services and request options, and defines a lower-level `node:http` /
* `node:https` client with scoped HTTP agent layers.
*
* @stability unstable
* @since 4.0.0
*/
/**
* Service tag for the Undici `Dispatcher` used by the Undici-backed HTTP
* client.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
var Dispatcher$1 = class extends (/*#__PURE__*/ Service()("@effect/platform-node/NodeHttpClient/Dispatcher")) {};
const loadUndici = /*#__PURE__*/ promise(() => import("./Undici-4200158e.js"));
/**
* Fiber reference containing default Undici request options applied to requests
* sent by `makeUndici`.
*
* @stability unstable
* @category services
* @since 4.0.0
*/
const UndiciOptions = /*#__PURE__*/ Reference("@effect/platform-node/NodeHttpClient/UndiciOptions", { defaultValue: () => ({}) });
/**
* Creates an `HttpClient` that sends requests through the current Undici
* `Dispatcher`, converts Effect HTTP bodies to Undici bodies, and maps
* transport and decode failures to `HttpClientError`.
*
* @stability unstable
* @category constructors
* @since 4.0.0
*/
const makeUndici = /*#__PURE__*/ gen(function* () {
	const dispatcher = yield* Dispatcher$1;
	return make$8((request, url, signal, fiber) => convertBody(request).pipe(flatMap(({ body, headers }) => {
		const options = {
			...fiber.getRef(UndiciOptions),
			method: request.method,
			headers,
			origin: url.origin,
			path: url.pathname + url.search,
			body,
			headersTimeout: 36e5,
			bodyTimeout: 0
		};
		if (request.headers.upgrade !== void 0) return dispatchUpgrade(dispatcher, request, signal, {
			...options,
			headers: removeMany(headers, ["connection", "upgrade"]),
			upgrade: request.headers.upgrade
		});
		return tryPromise({
			try: () => dispatcher.request({
				...options,
				signal
			}),
			catch: (cause) => new HttpClientError({ reason: new TransportError({
				request,
				cause
			}) })
		});
	}), map((response) => new UndiciResponse(request, response, url.href.split("#")[0]))));
});
const dispatchUpgrade = (dispatcher, request, signal, options) => callback((resume) => {
	let controller;
	let body;
	let reason;
	const abort = (error) => {
		reason ??= error;
		if (body !== void 0) body.destroy(error);
		else controller?.abort(error);
	};
	const onAbort = () => abort(signal.reason);
	const fail$3 = (cause) => resume(fail(new HttpClientError({ reason: new TransportError({
		request,
		cause
	}) })));
	if (signal.aborted) onAbort();
	else signal.addEventListener("abort", onAbort, { once: true });
	const done = () => signal.removeEventListener("abort", onAbort);
	try {
		dispatcher.dispatch(options, {
			onRequestStart(c) {
				controller = c;
				if (reason !== void 0) c.abort(reason);
			},
			onRequestUpgrade(_, statusCode, headers, socket) {
				done();
				const body = new UpgradeResponseBody(void 0);
				body.push(null);
				resume(succeed({
					statusCode,
					headers,
					body,
					upgraded: takeOver(socket, void 0, signal)
				}));
			},
			onResponseStart(c, statusCode, headers) {
				if (statusCode < 200) return;
				body = new UpgradeResponseBody(c);
				resume(succeed({
					statusCode,
					headers,
					body
				}));
			},
			onResponseData(c, chunk) {
				if (!body.push(chunk)) c.pause();
			},
			onResponseEnd() {
				done();
				body.push(null);
			},
			onResponseError(_, cause) {
				done();
				if (body === void 0) fail$3(cause);
				else body.destroy(cause);
			}
		});
	} catch (cause) {
		done();
		fail$3(cause);
	}
	return sync(() => {
		done();
		abort(new globalThis.Error("The request was interrupted"));
	});
});
var UpgradeResponseBody = class extends Readable {
	controller;
	constructor(controller) {
		super();
		this.controller = controller;
	}
	_read() {
		this.controller?.resume();
	}
	_destroy(error, callback) {
		if (!this.readableEnded) this.controller?.abort(error ?? new globalThis.Error("The response body was destroyed"));
		callback(error);
	}
	arrayBuffer() {
		return Consumers.arrayBuffer(this);
	}
};
function convertBody(request) {
	const { body, headers } = request;
	switch (body._tag) {
		case "Empty": return succeed({
			body: null,
			headers
		});
		case "Uint8Array":
		case "Raw": return succeed({
			body: body.body,
			headers
		});
		case "FormData": return map(loadUndici, (undici) => ({
			body: convertFormData(body.formData, undici),
			headers: remove(headers, "content-type")
		}));
		case "Stream": return map(toReadable(body.stream), (body) => ({
			body,
			headers
		}));
	}
}
const convertFormData = (formData, undici) => {
	const converted = new undici.FormData();
	for (const [key, value] of formData) converted.append(key, value);
	return converted;
};
function noopErrorHandler(_) {}
const formDecoder = /*#__PURE__*/ new TextDecoder("utf-8", { ignoreBOM: true });
var UndiciResponse = class extends Class {
	[TypeId];
	[TypeId$1];
	request;
	source;
	url;
	constructor(request, source, url) {
		super();
		this[TypeId] = TypeId;
		this[TypeId$1] = TypeId$1;
		this.request = request;
		this.source = source;
		this.url = url;
		source.body.on("error", noopErrorHandler);
	}
	get status() {
		return this.source.statusCode;
	}
	get statusText() {}
	cachedHeaders;
	get headers() {
		return this.cachedHeaders ??= fromInput(this.source.headers);
	}
	cachedCookies;
	get cookies() {
		if (this.cachedCookies !== void 0) return this.cachedCookies;
		const header = this.source.headers["set-cookie"];
		return this.cachedCookies = header ? fromSetCookie(header) : empty;
	}
	get remoteAddress() {
		return none();
	}
	get stream() {
		return fromReadable({
			evaluate: () => this.source.body,
			onError: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		});
	}
	get json() {
		return flatMap(this.text, (text) => try_({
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
		if (this.textBody) return this.textBody;
		this.textBody = map(this.arrayBuffer, (_) => new TextDecoder().decode(_));
		return this.textBody;
	}
	get urlParamsBody() {
		return flatMap(this.arrayBuffer, (bytes) => try_({
			try: () => fromInput$1(new URLSearchParams(formDecoder.decode(bytes).replace(/^\?/, "%3F"))),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}));
	}
	formDataBody;
	get formData() {
		return this.formDataBody ??= flatMap(this.arrayBuffer, (body) => tryPromise({
			try: () => new globalThis.Response(body, { headers: this.headers }).formData(),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		})).pipe(cached, runSync);
	}
	arrayBufferBody;
	get arrayBuffer() {
		if (this.arrayBufferBody) return this.arrayBufferBody;
		this.arrayBufferBody = tryPromise({
			try: () => this.source.body.arrayBuffer(),
			catch: (cause) => new HttpClientError({ reason: new DecodeError({
				request: this.request,
				response: this,
				cause
			}) })
		}).pipe(cached, runSync);
		this.textBody = map(this.arrayBufferBody, (_) => new TextDecoder().decode(_));
		return this.arrayBufferBody;
	}
	get upgrade() {
		return upgradeSocket(this, this.source.upgraded);
	}
	toJSON() {
		return inspect(this, {
			_id: "effect/http/HttpClientResponse",
			request: this.request.toJSON(),
			status: this.status
		});
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};
/**
* Provides an Undici-backed `HttpClient` using the current `Dispatcher`
* service.
*
* @stability unstable
* @category layers
* @since 4.0.0
*/
const layerUndiciNoDispatcher = /*#__PURE__*/ layerMergedContext(makeUndici);
const loadUpgrade = /*#__PURE__*/ promise(() => import("./upgrade-00836bde.js"));
const takeOver = (conn, head, signal) => {
	if (head !== void 0 && head.length > 0) conn.unshift(head);
	conn.on("error", constVoid);
	if (signal.aborted) conn.destroy();
	else {
		const onAbort = () => conn.destroy();
		signal.addEventListener("abort", onAbort, { once: true });
		conn.once("close", () => signal.removeEventListener("abort", onAbort));
	}
	return conn;
};
const upgradeSocket = (response, upgraded) => {
	if (upgraded !== void 0) return flatMap(loadUpgrade, (_) => _.toSocket(upgraded));
	return fail(new HttpClientError({ reason: response.status === 101 ? new TransportError({
		request: response.request,
		description: "the runtime did not hand over the connection of the upgrade"
	}) : new StatusCodeError({
		request: response.request,
		response,
		description: "expected 101 Switching Protocols"
	}) }));
};
var NodeHttpResponse = class extends NodeHttpIncomingMessage {
	[TypeId$1];
	request;
	url;
	upgraded;
	constructor(request, source, url, upgraded) {
		super(source, (cause) => new HttpClientError({ reason: new DecodeError({
			request,
			response: this,
			cause
		}) }));
		this[TypeId$1] = TypeId$1;
		this.request = request;
		this.url = url;
		this.upgraded = upgraded;
	}
	get status() {
		return this.source.statusCode;
	}
	cachedHeaders;
	get headers() {
		return this.cachedHeaders ??= super.headers;
	}
	get upgrade() {
		return upgradeSocket(this, this.upgraded);
	}
	cachedCookies;
	get cookies() {
		if (this.cachedCookies !== void 0) return this.cachedCookies;
		const header = this.source.headers["set-cookie"];
		return this.cachedCookies = header ? fromSetCookie(header) : empty;
	}
	get formData() {
		return tryPromise({
			try: () => {
				const init = { headers: new globalThis.Headers(this.source.headers) };
				if (this.source.statusCode) init.status = this.source.statusCode;
				if (this.source.statusMessage) init.statusText = this.source.statusMessage;
				return new globalThis.Response(Readable.toWeb(this.source), init).formData();
			},
			catch: this.onError
		});
	}
	toJSON() {
		return inspect(this, {
			_id: "effect/http/HttpClientResponse",
			request: this.request.toJSON(),
			status: this.status
		});
	}
	pipe() {
		return pipeArguments(this, arguments);
	}
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/internal/originDispatcher.js
/**
* The per-origin undici dispatcher behind `NpmHttpClient`, and the pure
* resolution that decides, for one request URL, which proxy and which TLS
* options a connection uses.
*
* Reached only from `NpmHttpClient.ts`, and so only from the `./node`
* entry: this module imports undici through `@effect/platform-node/Undici`.
*
* @internal
*/
/** NUL, built at run time: a bundler may print a `\0` escape as a raw byte, which makes git read a bundle as binary. */
const NUL = String.fromCodePoint(0);
/**
* Inline PEM written on one npmrc line carries its newlines as `\n`; pnpm
* (`expand_inline_pem`) and Node's TLS both want real ones.
*/
const expandPem = (value) => value.replaceAll("\\n", "\n");
/** A per-registry TLS key, `//host[:port]/path/:field`, split into its prefix and field. */
const REGISTRY_FILE_KEY = /^(\/\/.*):(cafile|certfile|keyfile)$/;
/**
* Every file the transport could need, in setting order and without
* duplicates: the top-level `cafile`, then each registry's files the chosen
* manager reads (npm: a `certfile` and `keyfile` pair only; pnpm: `cafile`,
* `certfile` and `keyfile`, alone or together).
*
* @remarks
* Read up front because a dispatcher routes synchronously: the layer reads
* these once, through `FileSystem`, before the first request.
*/
const transportFiles = (config, packageManager) => {
	const found = [];
	const seen = /* @__PURE__ */ new Set();
	const add = (setting, path) => {
		if (path === void 0 || path === "" || seen.has(`${setting}${NUL}${path}`)) return;
		seen.add(`${setting}${NUL}${path}`);
		found.push({
			setting,
			path
		});
	};
	add("cafile", config.transport.cafile);
	const value = (key) => Object.hasOwn(config.settings, key) ? config.settings[key] : void 0;
	for (const key of Object.keys(config.settings)) {
		const match = REGISTRY_FILE_KEY.exec(key);
		if (match === null) continue;
		const prefix = match[1];
		const field = match[2];
		if (packageManager === "npm") {
			if (field === "cafile") continue;
			const certfile = value(`${prefix}:certfile`);
			const keyfile = value(`${prefix}:keyfile`);
			if (certfile === void 0 || certfile === "" || keyfile === void 0 || keyfile === "") continue;
		}
		add(field, value(key));
	}
	return found;
};
/** A host no bypass list names in practice: `.invalid` is reserved (RFC 2606). */
const PROBE_HOST = "npm-transport-check.invalid";
/** The proxy schemes undici's `ProxyAgent` dials: http and https proxies, and SOCKS5. */
const PROXY_PROTOCOLS = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"socks:",
	"socks5:"
]);
/**
* Whether a proxy {@link NpmConfig.proxyFor} could return is unusable: it
* does not parse as a URL, or its scheme is not one undici's `ProxyAgent`
* dials.
*
* @remarks
* Only answers `proxyFor` can give are checked: it is asked for an `https:`
* and an `http:` request to a reserved host, so a variable the manager does
* not read, a proxy the manager's precedence never reaches, and `proxy=false`
* under pnpm are never judged. A scheme-less `proxy.corp:8080` parses as a URL
* whose protocol is `proxy.corp:`, so the protocol is checked, not only the
* parse; pnpm gives such a proxy the request's scheme before it gets here.
*/
const hasUnusableProxy = (config, env, packageManager) => [`https://${PROBE_HOST}/`, `http://${PROBE_HOST}/`].some((url) => match(config.proxyFor(url, env, { packageManager }), {
	onNone: () => false,
	onSome: (proxy) => {
		const parsed = URL.parse(value(proxy));
		return parsed === null || !PROXY_PROTOCOLS.has(parsed.protocol);
	}
}));
/** A file the layer read, by the path written in the npmrc. */
const fileOf = (files, path) => path === void 0 || path === "" ? void 0 : files.get(path);
/**
* The client certificate and key a request presents, by the chosen manager's
* rules: npm takes a registry's `certfile`/`keyfile` pair, else the
* deprecated top-level `cert`/`key`; pnpm takes each of a registry's
* `cert`/`certfile` and `key`/`keyfile`, else the top-level one.
*/
const identityOf = (registry, context) => {
	const transport = context.config.transport;
	const topCert = transport.cert === void 0 ? void 0 : expandPem(value(transport.cert));
	const topKey = transport.key === void 0 ? void 0 : expandPem(value(transport.key));
	const own = getOrUndefined(registry);
	const ownCert = own === void 0 ? void 0 : own.cert !== void 0 ? expandPem(value(own.cert)) : fileOf(context.files, own.certfile);
	const ownKey = own === void 0 ? void 0 : own.key !== void 0 ? expandPem(value(own.key)) : fileOf(context.files, own.keyfile);
	const cert = ownCert ?? topCert;
	const key = ownKey ?? topKey;
	return {
		...cert === void 0 ? {} : { cert },
		...key === void 0 ? {} : { key }
	};
};
/**
* The certificate authorities a request trusts, or `undefined` for Node's
* default store.
*
* @remarks
* npm: `cafile`'s certificates replace `ca`. pnpm: `ca` and then `cafile`'s
* certificates, together; a registry's own `ca`/`cafile` replace both.
*/
const caOf = (registry, context) => {
	const transport = context.config.transport;
	const inline = transport.caList.length === 0 ? void 0 : transport.caList.map(expandPem);
	const file = fileOf(context.files, transport.cafile);
	if (context.packageManager === "pnpm") {
		const own = getOrUndefined(registry);
		if (own !== void 0 && (own.ca !== void 0 || own.cafile !== void 0)) {
			const list = [own.ca === void 0 ? void 0 : expandPem(own.ca), fileOf(context.files, own.cafile)].filter((entry) => entry !== void 0);
			return list.length === 0 ? void 0 : list;
		}
		const list = [...inline ?? [], file].filter((entry) => entry !== void 0);
		return list.length === 0 ? void 0 : list;
	}
	return file !== void 0 ? [file] : inline;
};
/** How a request to `url` connects, under {@link ConnectionContext}'s rules. Pure. */
const connectionFor = (url, context) => {
	const options = { packageManager: context.packageManager };
	const proxy = getOrUndefined(context.config.proxyFor(url, context.env, options));
	const registry = context.config.tlsFor(url, options);
	const transport = context.config.transport;
	const ca = caOf(registry, context);
	const tls = {
		rejectUnauthorized: transport.strictSsl,
		...ca === void 0 ? {} : { ca },
		...identityOf(registry, context),
		...transport.localAddress === void 0 ? {} : { localAddress: transport.localAddress }
	};
	const uri = proxy === void 0 ? void 0 : value(proxy);
	return {
		proxy: uri,
		tls,
		key: JSON.stringify([
			uri ?? null,
			tls.ca ?? null,
			tls.cert ?? null,
			tls.key ?? null,
			tls.rejectUnauthorized,
			tls.localAddress ?? null
		])
	};
};
/** Node TLS options from a {@link ConnectionTls}, with the readonly array copied. */
const nodeTls = (tls) => ({
	rejectUnauthorized: tls.rejectUnauthorized,
	...tls.ca === void 0 ? {} : { ca: [...tls.ca] },
	...tls.cert === void 0 ? {} : { cert: tls.cert },
	...tls.key === void 0 ? {} : { key: tls.key },
	...tls.localAddress === void 0 ? {} : { localAddress: tls.localAddress }
});
/** A child dispatcher for one {@link Connection}. */
const childFor = (connection) => connection.proxy === void 0 ? new Undici_exports.Agent({ connect: nodeTls(connection.tls) }) : new Undici_exports.ProxyAgent({
	uri: connection.proxy,
	requestTls: nodeTls(connection.tls),
	proxyTls: {
		rejectUnauthorized: connection.tls.rejectUnauthorized,
		...connection.tls.ca === void 0 ? {} : { ca: [...connection.tls.ca] }
	}
});
/**
* The URL a dispatched request connects to: the request's origin with its path
* appended verbatim.
*
* @remarks
* Never `new URL(path, origin)`: a path beginning `//` (an Artifactory or
* Nexus tarball URL such as `https://host//repo/-/pkg.tgz`) resolves as
* scheme-relative, so the routing would pick the proxy, CA and client
* certificate of the host named in the path while the connection still goes to
* `origin`. undici always passes an absolute path (query included).
*/
const requestUrl = (origin, path) => `${origin === void 0 ? "" : new URL(String(origin)).origin}${path}`;
/**
* An undici dispatcher that routes each request by its URL: it asks
* {@link connectionFor} which proxy and TLS options the request needs, and
* delegates to a child `Agent` or `ProxyAgent` created lazily for each
* distinct answer. Closing or destroying it closes every child.
*
* @remarks
* One client holds one dispatcher, but a proxy, a bypass list and a client
* certificate can each differ per registry, so a stock `Agent` or
* `ProxyAgent` cannot serve a configuration with more than one registry.
*/
var OriginDispatcher = class extends Undici_exports.Dispatcher {
	#children = /* @__PURE__ */ new Map();
	#context;
	#closed = false;
	constructor(context) {
		super();
		this.#context = context;
	}
	dispatch(options, handler) {
		if (this.#closed) throw new Error("The npm transport dispatcher is closed");
		const connection = connectionFor(requestUrl(options.origin, options.path), this.#context);
		let child = this.#children.get(connection.key);
		if (child === void 0) {
			child = childFor(connection);
			this.#children.set(connection.key, child);
		}
		return child.dispatch(options, handler);
	}
	close(callback) {
		this.#closed = true;
		const done = Promise.all([...this.#children.values()].map((child) => child.close())).then(() => void 0);
		if (callback === void 0) return done;
		done.then(callback, callback);
	}
	destroy(first, second) {
		this.#closed = true;
		const error = typeof first === "function" ? null : first ?? null;
		const callback = typeof first === "function" ? first : second;
		const done = Promise.all([...this.#children.values()].map((child) => child.destroy(error))).then(() => void 0);
		if (callback === void 0) return done;
		done.then(callback, callback);
	}
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/NpmTransportError.js
/**
* An npm transport setting could not be applied, so no HTTP client was built.
*
* @remarks
* Raised while building `NpmHttpClient.layer`, never per request. `setting`
* names the npmrc key: `"cafile"`, `"certfile"` or `"keyfile"` when that file
* (top-level `cafile`, or a registry's `//host/:cafile`, `:certfile` or
* `:keyfile`) could not be read, with `path` naming it as written and the
* platform failure as `cause`; `"proxy"` when a proxy `NpmConfig.proxyFor`
* would use does not parse as a URL, or names a scheme other than `http`,
* `https` or `socks5` (a scheme-less `proxy.corp:8080` under npm's rules).
*
* A proxy URL commonly carries a password, so a `"proxy"` failure holds
* neither the URL nor the parser's error, which repeats its input: the
* message names the setting only.
*
* Files are read when the layer is built, not when a request needs them:
* every file a setting names for any registry is read, so a missing
* `//host/:certfile` or `:keyfile` (or, under pnpm rules, `:cafile`) for
* a registry the program never contacts still fails the whole layer.
*
* A missing `cafile` fails typed when the layer is built, where pnpm skips
* it and npm carries on without it too:
* npm 12 reads it with a `maybeReadFile` that returns nothing on `ENOENT`
* (`workspaces/config/lib/definitions/definitions.js`), and pnpm treats a
* `cafile` it cannot find as unset. Either way the default trust store is
* used, and a registry signed by the missing CA then fails every read with a
* TLS error far from the setting that caused it.
*
* @public
*/
var NpmTransportError = class extends TaggedError$1()("NpmTransportError", {
	/** The npmrc setting that could not be applied. */
	setting: Literals([
		"cafile",
		"certfile",
		"keyfile",
		"proxy"
	]),
	/** The file that could not be read, as written in the npmrc, for the file settings. */
	path: optionalKey(String$1),
	/** The underlying failure, for the file settings. */
	cause: optionalKey(Defect())
}) {
	get message() {
		return this.setting === "proxy" ? "An npm proxy setting (or proxy environment variable) is not a usable proxy URL (http, https or socks5)" : `Could not read the npm ${this.setting} ${this.path ?? "(unknown path)"}`;
	}
};

// ../../node_modules/.pnpm/@effected+npm@0.42.1_@effect+platform-node@4.2.2_effect@4.2.2_redis@6.4.0__@effected+se_1437cd89f45dbbd8f7232df388a47bc8/node_modules/@effected/npm/NpmHttpClient.js
/**
* The Node HTTP client that honours an npm configuration's transport
* settings: `proxy`, `https-proxy` (and pnpm's `http-proxy`), `noproxy`,
* `ca`, `cafile`, `strict-ssl`, `cert`/`key`, `local-address`, and each
* registry's `//host/:certfile` and `:keyfile` (and, under pnpm's rules,
* `:ca`, `:cafile`, `:cert` and `:key`).
*
* @remarks
* `NpmRegistry` and `PackageTarball` send every request through the core
* `HttpClient` in their requirements, and a plain client knows nothing of an
* npmrc: behind a corporate proxy or against a registry signed by an
* internal CA, every read fails as `RegistryReadError` `"transport"`. Provide
* this layer as that client and they connect the way npm (or pnpm) would.
*
* It is `@effect/platform-node`'s undici client
* (`NodeHttpClient.layerUndiciNoDispatcher`) over a dispatcher that routes
* each request by its URL, because the proxy and the client certificate can
* differ per registry and a client holds one dispatcher. The decisions are
* `NpmConfig.proxyFor` and `NpmConfig.tlsFor`, so a bypass list, `proxy=false`
* under pnpm and a registry's own certificate follow the same rules those
* methods document. Connections are pooled per distinct proxy and TLS
* answer and closed with the layer's scope.
*
* The environment proxies (`HTTPS_PROXY`, `HTTP_PROXY`, `NO_PROXY` and their
* lower-case spellings) apply only when the caller passes `env`: the layer
* never reads `process.env`, so a layer built without `env` connects directly
* however the shell is configured.
*
* Every file a setting names (`cafile`, and each registry's files that the
* chosen manager reads) is read through `FileSystem` when the layer is
* built, and one that cannot be read fails the layer with
* {@link NpmTransportError}, as does a proxy URL that does not parse. Paths
* are used as written: a relative `cafile` resolves against the working
* directory, where pnpm resolves it against the npmrc's directory. The array
* settings `ca[]` and `noproxy[]` are applied: every `ca[]` line is trusted
* (npm reads `ca` as a string or a list; pnpm collects successive `ca` lines
* ahead of `cafile`'s certificates).
*
* Node only: it needs `@effect/platform-node`, an optional peer of this
* package. A runtime without it (Cloudflare Workers) keeps a plain fetch
* client and has no proxy or custom CA support. The settings are as
* trustworthy as the npmrc they came from; see `NpmTransportSettings`.
*
* Each call builds a new layer, and layers memoize by reference: bind the
* result to a `const` once and reuse it, or the dispatcher and its
* connections are built twice.
*
* @example
* ```ts
* import { NpmConfig, NpmRegistry } from "@effected/npm";
* import { NpmHttpClient } from "@effected/npm/node";
* import * as NodeFileSystem from "@effect/platform-node/NodeFileSystem";
* import { Effect, Layer } from "effect";
*
* const program = Effect.gen(function* () {
*   const config = yield* NpmConfig.load({ cwd: process.cwd(), env: process.env });
*   const registryLayer = NpmRegistry.layer.pipe(
*     Layer.provide(NpmHttpClient.layer(config, { env: process.env, packageManager: "pnpm" })),
*   );
*   return yield* Effect.gen(function* () {
*     const registry = yield* NpmRegistry;
*     return yield* registry.versions("effect", config.targetFor("effect"));
*   }).pipe(Effect.provide(registryLayer));
* }).pipe(Effect.provide(NodeFileSystem.layer));
* ```
*
* @public
*/
var NpmHttpClient = class {
	constructor() {}
	/**
	* An `HttpClient` that applies `config`'s transport settings; see
	* {@link NpmHttpClient}.
	*
	* @param config - The npm configuration whose transport settings apply.
	* @param options - The environment and whose rules to follow.
	*/
	static layer = (config, options = {}) => provide(layerUndiciNoDispatcher, effect(Dispatcher$1, makeDispatcher(config, options)));
};
/** Reads every transport file, then acquires the routing dispatcher for the layer's scope. */
const makeDispatcher = fn("effected.npm.NpmHttpClient.layer")(function* (config, options) {
	const env = options.env ?? {};
	const packageManager = options.packageManager ?? "npm";
	if (hasUnusableProxy(config, env, packageManager)) return yield* new NpmTransportError({ setting: "proxy" });
	const fs = yield* FileSystem;
	const files = /* @__PURE__ */ new Map();
	for (const file of transportFiles(config, packageManager)) {
		if (files.has(file.path)) continue;
		const text = yield* fs.readFileString(file.path).pipe(mapError((cause) => new NpmTransportError({
			setting: file.setting,
			path: file.path,
			cause
		})));
		files.set(file.path, text);
	}
	return yield* acquireRelease(sync(() => new OriginDispatcher({
		config,
		env,
		packageManager,
		files
	})), (dispatcher) => promise(() => dispatcher.destroy()));
}, sealSpan);

// ../engine/src/plugins/boundedDownload.ts
const MIB = 1048576;
/** The most one package may cost, in bytes. A reference so that a test can make them small. @internal */
const DownloadLimits = Reference("okfit/PluginDownloadLimits", { defaultValue: () => ({
	metadata: 32 * MIB,
	archive: 32 * MIB,
	inflated: 80 * MIB,
	files: 64 * MIB,
	entries: 2e4,
	record: MAX_MODULE_BYTES
}) });
const stop$2 = (message) => new LoadStop({ message });
/** The host of a URL, and nothing else of it: its user part and its query may hold a credential. @internal */
const hostOf = (url) => untrustedLine(registryHost(url));
/**
* `client` with every body read whole and at most `max` bytes of it. `read` is the last one, or why it was refused, for which
* the kit's errors have no place. The body of an answer that is no success is not read.
*
* @internal
*/
const boundedClient = (client, max, what) => {
	let last;
	return {
		client: transform(client, (answer, request) => gen(function* () {
			const response = yield* answer;
			const { status, headers } = response;
			if (status < 200 || status > 299) return fromWeb(request, new Response(null, {
				status,
				headers
			}));
			const bytes = yield* ResponseBody.readLimited(response, { maxBytes: max }).pipe(catchTag("HttpBodyTooLargeError", () => {
				const why = stop$2(`${hostOf(request.url)} sent ${what} larger than ${max} bytes`);
				last = why;
				const reason = new TransportError({
					request,
					description: why.message
				});
				return fail(new HttpClientError({ reason }));
			}));
			last = new Uint8Array(bytes);
			return fromWeb(request, new Response(last, {
				status,
				headers
			}));
		})),
		read: () => last
	};
};
/**
* The archive of a published version, once its bytes have the hash the registry gives: the caller must have seen that there is
* one worth checking. The credential, the redirects and the hash are the kit's own `PackageTarball`, which can only end by
* running `tar`. It does so when the hash is right and not before, so the program it is given here runs nothing and says that
* the moment has come, and the bytes that were hashed are the answer.
*
* @internal
*/
const verifiedArchive = (client, published, credentials) => gen(function* () {
	const archive = boundedClient(client, (yield* DownloadLimits).archive, "an archive");
	let verified = false;
	const nothing = make$7(() => suspend(() => {
		verified = true;
		return fail(systemError({
			_tag: "NotFound",
			module: "tar",
			method: "spawn"
		}));
	}));
	const services = yield* build(provide(PackageTarball.layer, [succeed$2(HttpClient, archive.client), succeed$2(ChildProcessSpawner, nothing)]));
	return yield* get(services, PackageTarball).extract(published, credentials === void 0 ? {} : { credentials }).pipe(matchEffect({
		onFailure: (error) => {
			const read = archive.read();
			if (read instanceof LoadStop) return fail(read);
			return verified && read !== void 0 ? succeed(read) : fail(error);
		},
		onSuccess: () => fail(stop$2("the archive could not be read"))
	}));
}).pipe(scoped);
/** The bytes of a gzip archive inflated, at most `max` of them. @internal */
const inflated = (bytes, max) => fromReadableStream({
	evaluate: () => new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
	onError: () => stop$2("the archive is damaged, or is not a gzip archive")
}).pipe(limitBytes(max, () => fail$2(stop$2(`the archive unpacks to more than ${max} bytes`))));

// ../engine/src/plugins/tar.ts
/** That the package's files are not where npm puts them. */
const NO_PACKAGE_DIRECTORY = "the archive does not hold its files in a directory `package/`, as one that npm packs does";
const DAMAGED = "the archive is damaged, or is no tar archive";
const TOO_MANY = "the package holds too many files";
/** The longest name, in characters: no disk takes a longer path. */
const MAX_NAME = 1024;
/** The longest part of a name between two slashes, in bytes: no disk takes a longer one. */
const MAX_PART = 255;
/**
* How many pax records may be in force for one entry; a package manager writes a handful. The decoder keeps every record of a
* global header and copies them all for each entry, so an archive with many of both would take minutes.
*/
const MAX_RECORDS = 64;
/** What no part of a name may hold: a separator or a stream of Windows, a control character, or a byte that is no UTF-8. */
const NOT_PLAIN = /[\\:\p{Cc}\uFFFD]/u;
/** A name as a disk that ignores case and Unicode form compares it. */
const folded = (name) => name.normalize("NFD").toLowerCase().toUpperCase().normalize("NFD");
const RECORD = folded(RECORD_FILE);
const stop$1 = (message) => new LoadStop({ message });
/** The path of an entry in its package, empty for the package's own directory. */
const nameOf = ({ path, type }) => {
	const bare = path.replace(/^(?:\.\/)+/u, "");
	const inside = type === "Directory" && !bare.endsWith("/") ? `${bare}/` : bare;
	if (!inside.startsWith("package/")) return fail(stop$1(NO_PACKAGE_DIRECTORY));
	const name = inside.slice(8, type === "Directory" ? -1 : void 0);
	if (inside === "package/" && type === "Directory") return succeed("");
	return name.length <= MAX_NAME && !NOT_PLAIN.test(name) && name.split("/").every((part) => part !== "" && part !== "." && part !== ".." && Buffer.byteLength(part) <= MAX_PART) ? succeed(name) : fail(stop$1(`the archive holds a name okfit does not unpack: ${JSON.stringify(name.slice(0, 80))}`));
};
/** Every name of the package so far. `take` says whether `name` may be one more, with the directories it is in. */
const makeNames = () => {
	const taken = /* @__PURE__ */ new Map();
	const take = (name, directory) => {
		const key = folded(name);
		const known = taken.get(key);
		if (known !== void 0) return directory && known.directory && known.name === name;
		taken.set(key, {
			name,
			directory
		});
		const end = name.lastIndexOf("/");
		return end < 0 || take(name.slice(0, end), true);
	};
	return {
		take,
		count: () => taken.size
	};
};
/**
* The files of a package, by their paths in it, from the bytes of its tar archive. Anything that is not a plain file or a
* directory of `package/` refuses the whole package, and so does what is over a limit, before it is read. A file named as
* okfit's own record, or in a directory named so, is left out.
*
* @internal
*/
const unpack = (archive, limits) => gen(function* () {
	const files = [];
	const names = makeNames();
	let total = 0;
	let entries = 0;
	yield* archive.pipe(pipeThroughChannel(decode()), runForEach(({ header, body }) => gen(function* () {
		entries += 1;
		if (Object.keys(header.pax).length > MAX_RECORDS) return yield* stop$1("the archive's headers hold too much");
		if (header.type !== "File" && header.type !== "Directory") return yield* stop$1("the archive holds a link or a special file, which okfit does not unpack");
		const name = yield* nameOf(header);
		if (name !== "" && !names.take(name, header.type === "Directory")) return yield* stop$1("the archive gives one name twice, or gives two that some disks take for one");
		if (Math.max(entries, names.count()) > limits.entries) return yield* stop$1(TOO_MANY);
		if (header.type === "Directory") return;
		total += header.size;
		if (total > limits.files) return yield* stop$1(`the package is larger than ${limits.files} bytes`);
		const bytes = new Uint8Array(header.size);
		let at = 0;
		yield* runForEach(body, (part) => sync(() => {
			bytes.set(part, at);
			at += part.length;
		}));
		if (folded(name).split("/", 1)[0] !== RECORD) files.push([name, bytes]);
	})));
	if (entries === 0) return yield* stop$1(NO_PACKAGE_DIRECTORY);
	return files;
}).pipe(catchTag("TarError", ({ kind }) => fail(stop$1(kind === "Unsupported" ? "the archive holds a sparse file, which okfit does not unpack" : DAMAGED))));

// ../engine/src/plugins/download.ts
/** The longest one package may take, all of it: the questions, the download and the unpacking. */
const TIME_LIMIT = seconds(60);
/** How old the lock of an install that was killed is before the next one takes it, when nobody can say that it was. */
const LOCK_STALE = seconds(30);
/** The hashes that are proof of anything today; the registry's `sha1` is not. */
const STRONG = [
	"sha256",
	"sha384",
	"sha512"
];
/** How many of the packages a plugin needs its refusal names. */
const NAMED_NEEDS = 5;
/** The kit's spans end with its errors, which name files of the user's home: none is made here. */
const untraced = withTracerEnabled(false);
const stop = (message) => new LoadStop({ message });
/** What a host said when it did not give what was asked, by its HTTP status. */
const statusText = (host, status) => status === 401 || status === 403 ? `${host} refused the request (HTTP ${status}): log in to it with npm, whose user settings okfit reads` : status === void 0 ? `${host} could not be reached, or its answer broke off` : `${host} answered with HTTP ${status}`;
const registryText = (host, { kind, status }) => kind === "status" || kind === "transport" ? statusText(host, status) : kind === "decode" ? `${host} answered with something that describes no package` : `the credential npm's settings give for ${host} is for publishing only`;
const tarballText = (host, { reason, status }) => {
	switch (reason) {
		case "http": return statusText(host, status);
		case "notFound": return `${host} has no archive of this version (HTTP 404)`;
		case "integrityMismatch": return `what ${host} sent does not have the hash the registry gives, so it was thrown away`;
		case "extractFailed": return "the archive could not be kept in the system's directory for temporary files";
	}
};
/** The names a table of a `package.json` holds. */
const namesIn = (table) => typeof table === "object" && table !== null ? Object.keys(table) : [];
/** The packages a plugin needs beside it, which okfit does not install: a peer it can do without is none. */
const needsOf = (manifest) => {
	const meta = manifest.peerDependenciesMeta;
	const optional = (name) => {
		const entry = typeof meta === "object" && meta !== null && Object.hasOwn(meta, name) ? Reflect.get(meta, name) : void 0;
		return typeof entry === "object" && entry !== null && "optional" in entry && entry.optional === true;
	};
	return [
		...namesIn(manifest.dependencies),
		...namesIn(manifest.optionalDependencies),
		...namesIn(manifest.peerDependencies).filter((name) => !optional(name))
	];
};
/** That a package is the one asked for, needs no other and has a module to import. Nothing of it is run or written. */
const judge = (files, { package: name, version }) => gen(function* () {
	const manifest = files.get("package.json");
	if (manifest === void 0) return yield* stop("its package.json does not exist");
	if (manifest.length > 1048576) return yield* stop(`its package.json is larger than ${MAX_MODULE_BYTES} bytes`);
	const found = yield* parsePackage(new TextDecoder().decode(manifest), name);
	if (found.manifest.name !== name) return yield* stop("the package in the archive gives no name");
	if (found.version !== version) {
		const is = found.version === void 0 ? "gives no version" : `is version ${found.version}`;
		return yield* stop(`the package in the archive ${is}`);
	}
	const needs = needsOf(found.manifest);
	if (needs.length > 0) {
		const named = needs.slice(0, NAMED_NEEDS).join(", ");
		const more = needs.length > NAMED_NEEDS ? ` and ${needs.length - NAMED_NEEDS} more` : "";
		return yield* stop(`the package needs others, which okfit does not install (${named}${more}): ${BY_MANAGER}`);
	}
	yield* checkEntry(found.manifest, files);
});
const PRESENT = { state: "present" };
const failed = (target, { message }) => ({
	state: "failed",
	reason: errorLine(target.copy === void 0 ? message : `${message}. The older copy stays in use`)
});
/** npm's settings without a project's: the user's npmrc, the global one and `npm_config_*`. */
const settings = ({ cache, env, globalPrefix }) => gen(function* () {
	const nowhere = (yield* Path).join(cache, ".no-project");
	return yield* NpmConfig.load({
		cwd: nowhere,
		projectDir: nowhere,
		env,
		...globalPrefix === void 0 ? {} : { globalPrefix }
	});
}).pipe(mapError(({ reason, variable }) => stop(reason === "missing-env" ? `npm's settings take a credential from the environment variable ${variable}, which is not set` : "a file of npm's settings could not be read")));
/** Puts `files` and the record that makes them count into `dir`, beside any other install that does the same. */
const commit = ({ cache, force }, target, files, from) => gen(function* () {
	const fs = yield* FileSystem;
	const path = yield* Path;
	const record = yield* encodeEffect(PluginRecord)({
		package: target.package,
		version: target.version,
		...from,
		files: Object.fromEntries(files.map(([name, bytes]) => [name, bytes.byteLength]))
	});
	if (record.length > (yield* DownloadLimits).record) return yield* stop("the package holds too many files");
	const parent = path.dirname(target.dir);
	yield* fs.makeDirectory(parent, { recursive: true });
	const write = gen(function* () {
		const cached = force ? void 0 : yield* findCached(cache, target);
		if (cached !== void 0 && (target.registry !== void 0 || cached.registry === from.registry)) return;
		yield* AtomicDirectory.write(target.dir, [...files, [RECORD_FILE, record]]).pipe(catchIf(({ operation }) => operation === "cleanup", () => void_));
	});
	yield* AtomicFile.withLock(copyLock(path, target.dir), write, {
		owner: lockOwner(yield* CheckoutLockProcess),
		staleAfter: LOCK_STALE,
		refreshEvery: divideUnsafe(LOCK_STALE, 3),
		timeout: TIME_LIMIT
	});
}).pipe(mapError((error) => error instanceof LoadStop ? error : stop("okfit's cache directory could not be written")));
/**
* Reads npm's settings and answers what puts one package into `dir` of the cache, which answers what became of it. Total:
* settings that cannot be read are the reason of each package that has no copy. The scope holds the HTTP client.
*
* @internal
*/
const downloader = (options) => gen(function* () {
	const config = yield* settings(options);
	const transport = yield* build(NpmHttpClient.layer(config, { env: options.env })).pipe(mapError(({ setting }) => stop(`npm's setting \`${setting}\` cannot be used, or the file it names cannot be read`)));
	const http = get(transport, HttpClient);
	const download = (target, registry) => gen(function* () {
		const { package: name, version } = target;
		if (registry === "") return yield* stop("the registry npm's settings give for it is no http or https URL: write the whole of it, as in https://npm.example.com/");
		const limits = yield* DownloadLimits;
		const metadata = boundedClient(http, limits.metadata, "a description of the package");
		const services = yield* build(provide(NpmRegistry.layer, succeed$2(HttpClient, metadata.client)));
		const host = hostOf(registry);
		const credential = config.credentialFor(`${registry}/${encodeURIComponent(name)}`);
		const found = yield* get(services, NpmRegistry).version(name, version, {
			registry,
			...isSome(credential) ? { credential: credential.value } : {}
		}).pipe(mapError((error) => {
			const read = metadata.read();
			return read instanceof LoadStop ? read : stop(registryText(host, error));
		}));
		if (isNone(found)) return yield* stop(`${host} has no version ${version} of it (HTTP 404), or shows it only to a user who is logged in`);
		const { integrity, tarball = "" } = found.value;
		if (integrity === void 0 || !IntegrityHash.isSri(integrity) || !exists(IntegrityHash.algorithmOf(integrity), (algorithm) => STRONG.includes(algorithm))) return yield* stop(`${host} gives no hash (sha256 or stronger) to check the package by, so it was not downloaded`);
		const archive = yield* verifiedArchive(http, found.value, config).pipe(mapError((error) => error instanceof LoadStop ? error : stop(tarballText(hostOf(tarball), error))));
		const files = yield* unpack(inflated(archive, limits.inflated), limits);
		yield* judge(new Map(files), target);
		yield* commit(options, target, files, {
			registry,
			integrity
		});
	}).pipe(scoped, timeoutOrElse({
		duration: TIME_LIMIT,
		orElse: () => fail(stop(`it took longer than ${toSeconds(TIME_LIMIT)} seconds`))
	}), catchDefect(() => fail(stop("okfit could not download it"))), match$1({
		onFailure: (error) => failed(target, error),
		onSuccess: () => ({ state: "installed" })
	}), untraced);
	return (target) => {
		const registry = registryUrl(target.registry ?? config.registryFor(target.package));
		return target.copy !== void 0 && (registry === "" || registry === target.copy.registry) && !options.force ? succeed(PRESENT) : download(target, registry);
	};
}).pipe(catch_((error) => succeed((target) => succeed(target.copy === void 0 || options.force ? failed(target, error) : PRESENT))), untraced);

export { downloader };