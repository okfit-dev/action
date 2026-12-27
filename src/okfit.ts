import { Run } from "@effected/commands";
import { ModuleResolver } from "@effected/commands/node-sync";
import { ActionEnvironment, ChildEnv } from "@effected/github-actions";
import { Range, SemVer } from "@effected/semver";
import { Effect, FileSystem, Option, Path, Result, Schema } from "effect";
import { ChildProcess } from "effect/process";
import { OkfitError } from "./errors.js";
import type { Inputs, OkfitChoice } from "./inputs.js";
import type { Report } from "./report.js";
import { failureMessage, readReport } from "./report.js";
import { visible } from "./text.js";

/** An okfit CLI on disk. */
export interface Okfit {
	readonly source: "project" | "bundled";
	readonly version: string;
	/** The file Node runs. */
	readonly bin: string;
	/** The Node.js versions it runs on, as its `package.json` says. */
	readonly node: string | undefined;
}

const Manifest = Schema.fromJsonString(
	Schema.Struct({
		version: Schema.String,
		bin: Schema.Struct({ okfit: Schema.String }),
		engines: Schema.optionalKey(Schema.Struct({ node: Schema.optionalKey(Schema.String) })),
	}),
);

/**
 * Events that run with the repository's secrets and often check out a pull request's code. An okfit in that checkout may
 * be the pull request's own program, so only the copy in this action may run.
 */
const PRIVILEGED_EVENTS: ReadonlySet<string> = new Set(["pull_request_target", "workflow_run"]);

export const isPrivileged = (event: string): boolean => PRIVILEGED_EVENTS.has(event);

/** The okfit whose `package.json` is at `manifest`, or none when it is not a CLI that can run. */
const readOkfit = Effect.fn("readOkfit")(function* (source: Okfit["source"], manifest: string) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const found = yield* fs
		.readFileString(manifest)
		.pipe(Effect.flatMap(Schema.decodeUnknownEffect(Manifest)), Effect.option);
	if (Option.isNone(found)) return Option.none<Okfit>();
	const bin = path.resolve(path.dirname(manifest), found.value.bin.okfit);
	if (!(yield* fs.exists(bin).pipe(Effect.orElseSucceed(() => false)))) return Option.none<Okfit>();
	return Option.some<Okfit>({ source, version: found.value.version, bin, node: found.value.engines?.node });
});

/** `@okfit/cli` as the project would load it: its own dependency, or the one `@okfit/plugin` carries. */
const projectManifest = (directory: string): Option.Option<string> => {
	const cli = (from: string) => ModuleResolver.resolve("@okfit/cli/package.json", { from });
	const from = `${directory}/`;
	return cli(from).pipe(
		Option.orElse(() => ModuleResolver.resolve("@okfit/plugin/package.json", { from }).pipe(Option.flatMap(cli))),
	);
};

export interface FindOptions {
	readonly choice: OkfitChoice;
	/** The project's directory. */
	readonly directory: string;
	/** The directory of the copy in this action. */
	readonly bundled: string;
	/** The event that started the workflow. */
	readonly event: string;
}

/** Decide which okfit runs. In a privileged event nothing in the checkout is looked at. */
export const findOkfit = Effect.fn("findOkfit")(function* ({ choice, directory, bundled, event }: FindOptions) {
	const path = yield* Path.Path;
	const privileged = isPrivileged(event);
	if (choice === "project" && privileged) {
		return yield* new OkfitError({
			reason: `okfit: project is not allowed for the event ${event}. It runs with the repository's secrets, and the okfit in the checkout could be a pull request's own code. Use okfit: auto or bundled.`,
		});
	}
	if (choice !== "bundled" && !privileged) {
		const manifest = projectManifest(directory);
		const project = Option.isSome(manifest) ? yield* readOkfit("project", manifest.value) : Option.none<Okfit>();
		if (Option.isSome(project)) return project.value;
		if (choice === "project") {
			return yield* new OkfitError({
				reason:
					"okfit: project was asked for, but neither @okfit/cli nor @okfit/plugin is installed for the working directory. Install the project's dependencies before this step, or use okfit: auto.",
			});
		}
	}
	const own = yield* readOkfit("bundled", path.join(bundled, "package.json"));
	return Option.isSome(own)
		? own.value
		: yield* new OkfitError({ reason: "This release of the action was built without its copy of okfit." });
});

/** Refuse a Node.js that okfit does not support. A `package.json` with no readable range is not a reason to refuse. */
export const checkNode = (okfit: Okfit, nodeVersion: string): Effect.Effect<void, OkfitError> => {
	const range = Range.parseResult(okfit.node ?? "*");
	const version = SemVer.parseResult(nodeVersion);
	if (Result.isFailure(range) || Result.isFailure(version) || Range.satisfies(range.success)(version.success)) {
		return Effect.void;
	}
	return Effect.fail(
		new OkfitError({
			reason: `okfit ${visible(okfit.version)} needs Node.js ${visible(okfit.node ?? "")}, and this runner runs actions with Node.js ${nodeVersion}. Update the runner: GitHub's runner has had Node.js 24.11.1 since version 2.330.0.`,
		}),
	);
};

/**
 * What okfit has no use for: the job's own credentials, the step's inputs and output files, and the variable that lets
 * a project's profile code run.
 */
const withheld = {
	names: [...ChildEnv.actionAndStepPrivate.names, "OKFIT_TRUSTED_ROOTS"],
	prefixes: ChildEnv.actionAndStepPrivate.prefixes,
};

export interface Validated {
	readonly report: Report;
	/** The report as okfit printed it. */
	readonly json: string;
}

/** Run `okfit validate` in `directory` and read its report. Any end that is not a report fails with okfit's own message. */
export const validate = Effect.fn("validate")(function* (
	okfit: Okfit,
	directory: string,
	{ config, bundle }: Pick<Inputs, "config" | "bundle">,
) {
	const env = yield* ActionEnvironment;
	const args = [
		okfit.bin,
		"validate",
		"--format=json",
		...(config === "" ? [] : [`--config=${config}`]),
		...(bundle === "" ? [] : [`--bundle=${bundle}`]),
	];
	const command = ChildProcess.make(process.execPath, args, {
		cwd: directory,
		stdin: "ignore",
		...ChildEnv.withhold(yield* env.all, { ...withheld, platform: process.platform }),
	});
	const { exitCode, stdout, stderr } = yield* Run.collect(command, { maxOutputBytes: 64 * 1024 * 1024 }).pipe(
		Effect.mapError((error) => new OkfitError({ reason: `okfit did not finish: ${visible(error.message)}` })),
	);
	if (stderr.trim() !== "") yield* Effect.logInfo(stderr.trimEnd());
	if (exitCode !== 0 && exitCode !== 1 && exitCode !== 2) {
		const why = failureMessage(stdout).pipe(Option.getOrElse(() => "it printed no reason; see the log above"));
		return yield* new OkfitError({ reason: `okfit could not check the project (exit ${exitCode}): ${visible(why)}` });
	}
	const report = readReport(stdout);
	if (typeof report !== "string") return { report, json: stdout } satisfies Validated;
	const why = failureMessage(stdout).pipe(Option.getOrElse(() => report));
	const advice =
		okfit.source === "project" ? " Update the project's okfit, or use okfit: bundled for the copy in this action." : "";
	return yield* new OkfitError({ reason: `${visible(why)}${advice}` });
});
