import { z } from "zod";
import "zod-openapi";

/** Erro genérico retornado pelas rotas da API. */
export const ApiErrorSchema = z
	.object({
		error: z.string().meta({
			description: "Mensagem de erro legível",
			example: "Validation failed",
		}),
		details: z.unknown().optional().meta({
			description: "Detalhes estruturados da validação (quando aplicável)",
		}),
	})
	.meta({
		id: "ApiError",
		description: "Resposta de erro padrão da API",
	});

export type ApiError = z.infer<typeof ApiErrorSchema>;
