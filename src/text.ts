import { CommandNeutralizer } from "@effected/github-actions";

/**
 * Untrusted text on one line, with every line break and hidden character spelled as an escape. A quote and a backslash
 * stay as written, so an ordinary message reads as okfit wrote it.
 */
export const visible = (text: string): string =>
	CommandNeutralizer.quote(text)
		.slice(1, -1)
		.replace(/\\(["\\])/g, "$1");

/** `1 error`, `2 errors`. */
export const count = (n: number, noun: string): string => `${n} ${noun}${n === 1 ? "" : "s"}`;
