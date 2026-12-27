#!/usr/bin/env node
// src/bin.ts
/**
* CLI entry point for okfit.
*
* @packageDocumentation
*/
if (import.meta.url.endsWith(".ts")) {
	const { register } = await import([
		"tsx",
		"esm",
		"api"
	].join("/"));
	register();
}
const { main } = await import("../main.js");
main();

export {  };