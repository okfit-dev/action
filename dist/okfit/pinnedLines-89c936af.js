// ../../node_modules/.pnpm/@effected+cli-kit@0.45.0_@effected+env@0.16.0_effect@4.2.2__@effected+glob@0.28.0_effec_018a0c6a084ad735fd2f9a7fda6074b9/node_modules/@effected/cli-kit/ui/internal/pinnedLines.js
/**
* How many of `total` pinned lines fit `limit` rows, and how many are left out.
*
* @remarks
* A block that fits is shown whole. One that does not gives up its last row to a count of what is missing, so
* `shown + 1 === limit` and `more` is every line not shown: a cut is never silent. A limit under 1 is 1. The caller
* draws the count with {@link moreLine}.
*
* @internal
*/
const pinnedFit = (total, limit) => {
	const count = Math.max(0, Math.floor(total));
	const rows = Math.max(1, Math.floor(limit));
	if (count <= rows) return {
		shown: count,
		more: 0
	};
	return {
		shown: rows - 1,
		more: count - (rows - 1)
	};
};
/**
* The row that stands for `more` lines a pinned block left out.
*
* @internal
*/
const moreLine = (more) => `${more} more not shown`;

export { moreLine, pinnedFit };