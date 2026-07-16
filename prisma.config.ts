import { defineConfig } from "@prisma/config";
import { env } from "./src/lib/env";

export default defineConfig({
	schema: "prisma/schema.prisma",
	migrations: {
		path: "prisma/migrations",
		seed: "tsx prisma/seed.ts",
	},
	datasource: {
		// Env centralizado com Zod (fallback se faltar .env)
		url: env.DATABASE_URL,
	},
});
