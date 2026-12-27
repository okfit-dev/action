import { Schema } from "effect";

/** A failure of the step, as one sentence for the person who reads the log. */
export class OkfitError extends Schema.TaggedError<OkfitError>()("OkfitError", { reason: Schema.String }) {
	override get message(): string {
		return this.reason;
	}
}
