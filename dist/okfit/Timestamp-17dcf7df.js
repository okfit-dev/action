import { DateTimeUtcFromString, String, check, decodeTo, makeFilter, transform } from "./Schema-b8c1f87f.js";

// ../core/src/Timestamp.ts
const OFFSET_RE = /(?:Z|[+-]\d{2}:\d{2})$/u;
const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/u;
const isCalendarDay = (value) => {
	const [year, month, day] = value.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};
const ZERO_MILLIS = /\.000(?=Z$)/;
/**
* ISO 8601 string with an explicit offset (`Z`, `+hh:mm` or `-hh:mm`) to `DateTime.Utc`.
* A date-only `YYYY-MM-DD` value (OKF 0.3 section 5) reads as the start of that day in UTC; an impossible
* calendar day fails. Offset-less date-times fail before parsing and are reported as `value-malformed`.
* Encoding always writes a date-time: `2026-03-01T08:00:00Z` for a whole second, non-zero milliseconds kept.
* @public
*/
const Timestamp = String.pipe(check(makeFilter((value) => OFFSET_RE.test(value) || DATE_ONLY_RE.test(value) && isCalendarDay(value) || "Expected an ISO 8601 timestamp with an explicit offset (Z, +hh:mm or -hh:mm) or a calendar date (YYYY-MM-DD)")), decodeTo(String, transform({
	decode: (value) => DATE_ONLY_RE.test(value) ? `${value}T00:00:00Z` : value,
	encode: (iso) => iso.replace(ZERO_MILLIS, "")
})), decodeTo(DateTimeUtcFromString));

export { Timestamp };