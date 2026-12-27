import { ActionLogger } from "@effected/github-actions";
import { Effect } from "effect";
import type { Finding } from "./report.js";
import { visible } from "./text.js";

const annotate = ({ diagnostic, place, file }: Finding) =>
	Effect.gen(function* () {
		const logger = yield* ActionLogger;
		const { range, severity } = diagnostic;
		// GitHub shows a path as it is, so one with hidden characters goes into the message, where they are visible.
		const shown = file !== undefined && visible(file) === file ? file : undefined;
		const properties = {
			title: `okfit: ${visible(diagnostic.code)}`,
			...(shown === undefined ? {} : { file: shown }),
			...(shown === undefined || range === undefined
				? {}
				: { startLine: range.line + 1, startColumn: range.character + 1 }),
		};
		const message =
			shown === undefined ? `${visible(place)}: ${visible(diagnostic.message)}` : visible(diagnostic.message);
		if (severity === "info") return yield* logger.notice(message, properties);
		yield* logger.annotated(properties, severity === "error" ? Effect.logError(message) : Effect.logWarning(message));
	});

/** One annotation for each finding, in the order given. GitHub shows only the first few of each level. */
export const writeAnnotations = (findings: ReadonlyArray<Finding>): Effect.Effect<void, never, ActionLogger> =>
	Effect.forEach(findings, annotate, { discard: true });
