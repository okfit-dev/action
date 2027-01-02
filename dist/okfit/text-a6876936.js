import { Fmt } from "./Viewport-bdada082.js";
import { UntrustedText } from "./UntrustedText-cad55180.js";

// src/render/text.ts
/**
* Text drawn on one terminal line: each run of line breaks (LF, CR, U+2028, U+2029) first prints as one space, so a
* value from a file cannot forge a second line (this runs before `Fmt.sanitize`, which now turns U+2028 and U+2029 into
* a space each and would split a mixed run into several, and turns a CRLF into two spaces where a run is one); `Fmt.sanitize` removes escape sequences and control
* characters, turns a tab into a space and removes bidi, zero-width, TAG and other invisible characters; and the
* kit's `UntrustedText.line` in `whitespace: "preserve"` mode, the stronger one-line form, also removes private-use
* code points and every bidi mark and turns the braille blank, a no-break or wide space into one space. The
* spaces already in the text stay as they are and neither end is trimmed, so a row padded with two spaces keeps its
* columns. The result is not capped. Prose is removed, never revealed: the one place okfit shows these characters is
* the verify diff preview (`commands/verify-preview.tsx`).
*
* @internal
*/
const oneLine = (text) => UntrustedText.line(Fmt.sanitize(text.replace(/[\r\n\u2028\u2029]+/g, " ")), {
	limit: Number.POSITIVE_INFINITY,
	whitespace: "preserve"
});
/** `1 rule`, `2 rules`. @internal */
const countOf = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;

export { countOf, oneLine };