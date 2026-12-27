import { ActionInput } from "@effected/github-actions";
import { Config, Effect } from "effect";
import { OkfitError } from "./errors.js";
import { visible } from "./text.js";

/** The lowest severity that fails the step. */
export type FailOn = "error" | "warning" | "never";

/** Which okfit the workflow asked for. */
export type OkfitChoice = "auto" | "project" | "bundled";

export interface Inputs {
	readonly workingDirectory: string;
	readonly config: string;
	readonly bundle: string;
	readonly failOn: FailOn;
	readonly okfit: OkfitChoice;
}

const text = (name: string, fallback: string) => ActionInput.trimmed(name).pipe(Config.withDefault(fallback));

const choice = <const A extends string>(name: string, fallback: A, values: ReadonlyArray<A>) =>
	Effect.gen(function* () {
		const given = yield* text(name, fallback);
		const value = values.find((one) => one === given);
		if (value !== undefined) return value;
		return yield* new OkfitError({
			reason: `The input ${name} is "${visible(given)}". It must be one of: ${values.join(", ")}.`,
		});
	});

/** The step's inputs. The defaults are those of `action.yml`; a test keeps the two equal. */
export const readInputs: Effect.Effect<Inputs, Config.ConfigError | OkfitError> = Effect.gen(function* () {
	return {
		workingDirectory: yield* text("working-directory", "."),
		config: yield* text("config", ""),
		bundle: yield* text("bundle", ""),
		failOn: yield* choice<FailOn>("fail-on", "error", ["error", "warning", "never"]),
		okfit: yield* choice<OkfitChoice>("okfit", "auto", ["auto", "project", "bundled"]),
	};
});
