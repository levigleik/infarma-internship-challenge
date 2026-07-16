import { createDocument } from "zod-openapi";
import { ApiErrorSchema } from "./common.schemas";
import { transactionPaths } from "./paths/transaction.paths";

/**
 * Documento OpenAPI 3.1 gerado a partir dos schemas Zod.
 *
 * Fluxo de tipagem automática:
 * Prisma schema → prisma-zod-generator → Zod schemas → zod-openapi → OpenAPI
 *                                      ↘ z.infer → tipos TypeScript
 *
 * Schemas com `.meta({ id })` são registrados automaticamente em components.
 */
export function getOpenApiDocument() {
	return createDocument(
		{
			openapi: "3.1.0",
			info: {
				title: "Infarma API",
				version: "0.1.1",
				description:
					"API de controle financeiro (transações de entrada e saída). Documentação gerada automaticamente a partir dos schemas Zod (Prisma Zod Generator + validação de domínio).",
				contact: {
					name: "Infarma",
				},
			},
			servers: [
				{
					url: "/",
					description: "Servidor atual (relativo)",
				},
			],
			tags: [
				{
					name: "Transactions",
					description: "CRUD de transações financeiras",
				},
			],
			paths: {
				...transactionPaths,
			},
			components: {
				schemas: {
					// Garante componente de erro disponível para reuso
					ApiError: ApiErrorSchema,
				},
			},
		},
		{
			// Prisma gera `z.date()`; no JSON da API isso vira ISO-8601 (string).
			override: ({ jsonSchema, zodSchema, io }) => {
				const def = zodSchema._zod.def;
				if (def.type === "date") {
					jsonSchema.type = "string";
					jsonSchema.format = "date-time";
					if (io === "output") {
						jsonSchema.examples ??= ["2026-07-15T12:00:00.000Z"];
					}
				}
			},
		},
	);
}

export type OpenApiDocument = ReturnType<typeof getOpenApiDocument>;
