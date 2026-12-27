import { fileURLToPath } from "node:url";
import { Action } from "@effected/github-actions";
import { program } from "./program.js";

/* v8 ignore next 3 -- runs only on a runner */
if (process.env.GITHUB_ACTIONS) {
	await Action.run(
		program({ bundledOkfit: fileURLToPath(new URL("./okfit", import.meta.url)), nodeVersion: process.versions.node }),
	);
}
