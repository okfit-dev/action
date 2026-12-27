import { ActionEnvironment, ActionOutputs } from "@effected/github-actions";
import { Effect, FileSystem, Option, Path } from "effect";
import { writeAnnotations } from "./annotations.js";
import { OkfitError } from "./errors.js";
import { readInputs } from "./inputs.js";
import type { Okfit } from "./okfit.js";
import { checkNode, findOkfit, isPrivileged, validate } from "./okfit.js";
import { countOf, fails, locate } from "./report.js";
import { renderSummary, totals } from "./summary.js";
import { visible } from "./text.js";

/** Every output of `action.yml`. */
export const OUTPUT_NAMES = ["errors", "warnings", "info", "report", "okfit-version", "okfit-source"] as const;

export interface ProgramOptions {
	/** The directory of the okfit in this action. */
	readonly bundledOkfit: string;
	readonly nodeVersion: string;
}

const describe = (okfit: Okfit, event: string): string => {
	const which =
		okfit.source === "project"
			? "the one the project has installed"
			: isPrivileged(event)
				? `the copy in this action, the only one that may run for ${event}`
				: "the copy in this action";
	return `Checked with okfit ${visible(okfit.version)}, ${which}.`;
};

export const program = Effect.fn("okfit-action")(function* ({ bundledOkfit, nodeVersion }: ProgramOptions) {
	const env = yield* ActionEnvironment;
	const outputs = yield* ActionOutputs;
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;

	const inputs = yield* readInputs;
	const event = Option.getOrElse(yield* env.getOptional("GITHUB_EVENT_NAME"), () => "");
	// Real paths, because okfit reports the real path of the project.
	const workspace = yield* fs.realPath((yield* env.pickGitHub("workspace")).workspace);
	const directory = yield* fs
		.realPath(path.resolve(workspace, inputs.workingDirectory))
		.pipe(
			Effect.mapError(
				() => new OkfitError({ reason: `The working-directory "${visible(inputs.workingDirectory)}" does not exist.` }),
			),
		);

	const okfit = yield* findOkfit({ choice: inputs.okfit, directory, bundled: bundledOkfit, event });
	yield* outputs.set("okfit-version", okfit.version);
	yield* outputs.set("okfit-source", okfit.source);
	yield* checkNode(okfit, nodeVersion);

	const { report, json } = yield* validate(okfit, directory, inputs);
	const { temp } = yield* env.pickRunner("temp");
	const file = path.join(yield* fs.makeTempDirectory({ directory: temp, prefix: "okfit-" }), "report.json");
	yield* fs.writeFileString(file, json);
	yield* outputs.set("report", file);

	const counts = countOf(report.diagnostics);
	yield* outputs.set("errors", String(counts.errors));
	yield* outputs.set("warnings", String(counts.warnings));
	yield* outputs.set("info", String(counts.info));

	const findings = locate(path, workspace, report);
	const failed = fails(counts, inputs.failOn);
	const ran = describe(okfit, event);
	yield* writeAnnotations(findings);
	yield* outputs.summary(renderSummary({ report, findings, counts, failed, ran }));
	yield* Effect.logInfo(ran);
	yield* Effect.logInfo(report.bundles.length === 0 ? "There is no OKF bundle in this project." : totals(counts));
	if (failed) {
		return yield* new OkfitError({ reason: `okfit found ${totals(counts)} (fail-on: ${inputs.failOn}).` });
	}
});
