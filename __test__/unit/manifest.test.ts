import { assert, describe, it } from "@effect/vitest";
import { ActionInput, ActionManifest } from "@effected/github-actions";
import { Effect } from "effect";
import { readInputs } from "../../src/inputs.js";
import { OUTPUT_NAMES } from "../../src/program.js";
import { manifest } from "../utils/runner.js";

describe("action.yml", () => {
	it.effect("declares the inputs the code reads and the outputs it writes", () =>
		Effect.gen(function* () {
			const recording = ActionInput.recording(ActionManifest.runnerInputs(manifest));
			yield* readInputs.pipe(Effect.provide(recording.layer));
			const diff = ActionManifest.diff(manifest, { inputs: yield* recording.names, outputs: OUTPUT_NAMES });
			assert.isTrue(diff.inSync, JSON.stringify(diff));
		}),
	);

	it.effect("has the defaults of the code", () =>
		Effect.gen(function* () {
			const declared = yield* readInputs.pipe(Effect.provide(ActionInput.layer(ActionManifest.runnerInputs(manifest))));
			assert.deepStrictEqual(yield* readInputs.pipe(Effect.provide(ActionInput.layer({}))), declared);
		}),
	);
});
