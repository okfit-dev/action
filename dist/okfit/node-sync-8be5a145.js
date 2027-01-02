import { existsSync, realpathSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dynamicImport, errorCode, errorCodeField, sealSpan } from "./importer-5c2589b6.js";
import { asSome, catch_, fail, fn, isNone, none, some, succeedNone, tryPromise, try_ } from "./Effect-6ccf44c2.js";
import { Defect, Literals, Redacted, String, TaggedError, make$1 as make, optionalKey } from "./Schema-b8c1f87f.js";
import { createRequire } from "node:module";
import { join } from "node:path";

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/installed.js
/**
* Whether `packageName` is installed at all, judged by resolving its manifest
* and then its root: any answer other than `MODULE_NOT_FOUND` — success, or
* `ERR_PACKAGE_PATH_NOT_EXPORTED` from an `exports` map — means the package
* directory was found.
*/
const isInstalled = (resolve, packageName) => {
	for (const specifier of [`${packageName}/package.json`, packageName]) try {
		resolve(specifier);
		return true;
	} catch (error) {
		if (errorCode(error) !== "MODULE_NOT_FOUND") return true;
	}
	return false;
};

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/internal/anchor.js
/** A path or a `file:` URL (string or object) as a filesystem path. */
const toPath = (location) => location instanceof URL || location.startsWith("file:") ? fileURLToPath(location) : location;
/** Whether `path` names an existing directory. Never throws. */
const isDirectory = (path) => {
	try {
		return statSync(path).isDirectory();
	} catch {
		return false;
	}
};
/**
* The file `createRequire` must be anchored on for `from`.
*
* `createRequire` resolves from the DIRECTORY of the file it is given, so a
* directory anchor needs a synthetic child: a path with a trailing separator is
* a directory by spelling, and an existing directory is one by fact. Anything
* else is a module file (which need not exist — only its directory matters).
*/
const anchorFile = (from) => {
	const path = toPath(from);
	if (path.endsWith("/") || path.endsWith("\\") || isDirectory(path)) return join(path, "__effected_anchor__.js");
	return path;
};
/** A `require` anchored at `from` — build it once when resolving several specifiers from one place. */
const requireFrom = (from) => createRequire(anchorFile(from));
/** Resolves `specifier` as the module at `from` would through `require.resolve`. Throws like `require.resolve`. */
const requireResolve = (specifier, from) => requireFrom(from).resolve(specifier);

// ../../node_modules/.pnpm/@effected+commands@0.31.1_effect@4.2.2/node_modules/@effected/commands/ModuleResolver.js
/**
* Why an installed optional module could not be loaded.
*
* @public
*/
const ModuleLoadReason = Literals(["unresolvable", "loadFailed"]);
/**
* An optional module that is installed and still could not be loaded.
*
* @remarks
* `reason` routes: `"unresolvable"` — the package is there but the specifier
* resolves to no file in it (a missing entry, a subpath or condition its
* `exports` do not offer, an unreadable manifest); `"loadFailed"` — the module
* was found and importing it failed: it threw, its native addon did not open,
* or a module IT imports is missing.
*
* `code` is the thrown value's own `code` when that is an error-code constant
* (`"ERR_DLOPEN_FAILED"`, `"ERR_MODULE_NOT_FOUND"`), and absent otherwise.
*
* What was thrown is never in `message`, which names the specifier as the
* caller spelled it and the code: a native package's plain `Error` often names
* install paths. It is on `underlying`, as a `Redacted` value, which prints as
* `<redacted>` in a log, an inspection and `JSON.stringify`, and which refuses
* to be encoded to JSON. Read it on purpose, with
* `Redacted.value(error.underlying)`.
*
* @public
*/
var ModuleLoadError = class extends TaggedError()("ModuleLoadError", {
	/** Which step failed. */
	reason: ModuleLoadReason,
	/** The specifier asked for, as the caller spelled it. */
	specifier: String,
	/** The thrown value's `code`, when it is an error-code constant. */
	code: optionalKey(String),
	/** What resolution or the module threw. */
	underlying: Redacted(Defect(), { disallowJsonEncode: true })
}) {
	get message() {
		const what = this.reason === "unresolvable" ? "is installed but does not resolve to a file" : "is installed but could not be loaded";
		return `The optional module ${JSON.stringify(this.specifier)} ${what}${this.code === void 0 ? "" : ` (${this.code})`}`;
	}
};
const loadError = (reason, specifier, thrown) => ModuleLoadError.make({
	reason,
	specifier,
	...errorCodeField(thrown),
	underlying: make(thrown)
});
/** The package a bare specifier names (`@acme/sdk/sub` is `@acme/sdk`); `undefined` for a path or a URL. */
const packageOf = (specifier) => /^(?:@[^/]+\/)?[^./@#][^/:]*(?=\/|$)/.exec(specifier)?.[0];
/** {@link ModuleResolver.resolve}'s rule, throwing what CommonJS resolution throws on a miss. */
const locate = (specifier, options) => {
	let resolved;
	if (options.esm !== void 0) try {
		const url = options.esm(specifier);
		if (url.startsWith("file:")) resolved = toPath(url);
	} catch {}
	resolved ??= requireResolve(specifier, options.from);
	return options.realPath === true ? realpathSync(resolved) : resolved;
};
/** Whether `thrown`, a miss from {@link locate}, means the package is absent rather than installed and unresolvable. */
const isAbsent = (specifier, from, thrown) => {
	if (errorCode(thrown) !== "MODULE_NOT_FOUND") return false;
	const packageName = packageOf(specifier);
	return packageName === void 0 || !isInstalled(requireFrom(from).resolve, packageName);
};
/** An entry spelled as an absolute path or a `file:` URL, as its path; `undefined` for a bare specifier. */
const entryPath = (entry) => {
	if (entry.startsWith("file:")) return toPath(entry);
	return entry.startsWith("/") || /^[A-Za-z]:[\\/]/.test(entry) || entry.startsWith("\\\\") ? entry : void 0;
};
/**
* Anchored module resolution, stale-install detection and an injectable
* loader, for a long-lived Node process that loads a project's own copy of a
* package.
*
* @remarks
* Published from `@effected/commands/node-sync` only. {@link ModuleResolver.load}
* is a dynamic import and {@link ModuleResolver.loadOptional} an `Effect`
* over one; the other members are synchronous.
*
* @example
* ```ts
* import { ModuleResolver } from "@effected/commands/node-sync";
* import { Option } from "effect";
*
* const entry = ModuleResolver.resolve("vitest/node", { from: projectRoot });
* if (Option.isSome(entry) && !ModuleResolver.isStale(entry.value)) {
*   const vitest = await ModuleResolver.load(entry.value);
* }
* ```
*
* @public
*/
var ModuleResolver = class ModuleResolver {
	constructor() {}
	/**
	* The absolute file path `specifier` resolves to from `options.from`, or
	* `Option.none()` when it does not resolve there.
	*
	* @remarks
	* ES-module resolution through `options.esm` is tried first when supplied;
	* CommonJS resolution from `options.from` answers otherwise. Every failure
	* — not installed, a subpath the package does not export, an unreadable
	* manifest — is `Option.none()`: the caller's question is "can I load it
	* from here", and each of those answers no. Never throws.
	*/
	static resolve = (specifier, options) => {
		try {
			return some(locate(specifier, options));
		} catch {
			return none();
		}
	};
	/**
	* Whether a previously resolved `entry` is gone from disk — the install
	* changed under a long-lived process (a lockfile regeneration renamed the
	* package manager's store directory).
	*
	* @remarks
	* `entry` is an absolute path or a `file:` URL; a bare specifier is not a
	* location and is never stale. The check is on the exact path that would be
	* imported, because a long-lived process's resolution caches can hand back
	* a path that no longer exists.
	*/
	static isStale = (entry) => {
		const path = entryPath(entry);
		return path !== void 0 && !existsSync(path);
	};
	/**
	* Imports `entry` — an absolute path, a `file:` URL or a bare specifier —
	* through `options.importer`.
	*
	* @remarks
	* A path is converted to a `file:` URL first (`pathToFileURL`, so a Windows
	* drive path imports correctly). The module namespace is returned as
	* `unknown`: the caller narrows it, because nothing here can know its shape.
	* Rejects as the importer rejects.
	*/
	static load = (entry, options) => {
		const path = entry.startsWith("file:") ? void 0 : entryPath(entry);
		const url = path === void 0 ? entry : pathToFileURL(path).href;
		return (options?.importer ?? dynamicImport)(url);
	};
	/**
	* Loads an optional dependency, one the program works without, such as a
	* native SDK in `optionalDependencies`: the module namespace, or
	* `Option.none()` when the package is not installed at `options.from`.
	*
	* @remarks
	* Absence is decided by resolution, before anything is imported. So a
	* package that is installed but imports a module that is missing fails as
	* `"loadFailed"`, and one whose entry does not resolve as `"unresolvable"`:
	* neither reads as "not installed".
	*
	* There is no separate answer for an unsupported platform, because nothing
	* reports one reliably. A package manager skips an optional dependency whose
	* `os`, `cpu` or `libc` does not match, which is `Option.none()` here. A
	* native package that is installed and finds no binding throws a plain
	* `Error`, which is `"loadFailed"`.
	*
	* Pass the calling module's `import.meta.url` as `from`, and its
	* `import.meta.resolve` as `esm`: CommonJS resolution alone cannot see a
	* package whose `exports` offer only the `import` condition, which then
	* fails as `"unresolvable"`.
	*
	* The namespace is `unknown`, as it is for {@link ModuleResolver.load}. A
	* type parameter would be a cast the call site does not show.
	*
	* @example
	* ```ts
	* import { ModuleResolver } from "@effected/commands/node-sync";
	*
	* const sdk = ModuleResolver.loadOptional("@acme/scanner", {
	*   from: import.meta.url,
	*   esm: import.meta.resolve,
	* });
	* ```
	*/
	static loadOptional = fn("effected.commands.ModuleResolver.loadOptional")(function* (specifier, options) {
		const entry = yield* try_({
			try: () => {
				const found = locate(specifier, options);
				return ModuleResolver.isStale(found) ? requireResolve(specifier, options.from) : found;
			},
			catch: (thrown) => ({ thrown })
		}).pipe(asSome, catch_(({ thrown }) => isAbsent(specifier, options.from, thrown) ? succeedNone : fail(loadError("unresolvable", specifier, thrown))));
		if (isNone(entry)) return none();
		const namespace = yield* tryPromise({
			try: () => ModuleResolver.load(entry.value, options),
			catch: (thrown) => loadError("loadFailed", specifier, thrown)
		});
		return some(namespace);
	}, sealSpan);
};

export { ModuleResolver };