import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["__test__/unit/**/*.test.ts", "__test__/integration/**/*.int.test.ts"],
		globalSetup: ["vitest.setup.ts"],
		maxWorkers: 3,
		testTimeout: 30_000,
	},
});
