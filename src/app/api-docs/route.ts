import { ApiReference } from "@scalar/nextjs-api-reference";

/**
 * UI interativa da API (Scalar — referência OpenAPI/Swagger moderna).
 * Spec: GET /api/openapi
 *
 * Abra: http://localhost:3000/api-docs
 */
export const GET = ApiReference({
	url: "/api/openapi",
	pageTitle: "Infarma API — Docs",
	theme: "default",
	layout: "modern",
	defaultHttpClient: {
		targetKey: "js",
		clientKey: "fetch",
	},
	metaData: {
		title: "Infarma API Docs",
		description:
			"Documentação OpenAPI gerada automaticamente a partir de Zod + Prisma",
	},
});
