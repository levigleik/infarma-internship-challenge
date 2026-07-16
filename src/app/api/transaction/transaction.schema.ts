import { z } from "zod";
import "zod-openapi";
import { TransactionSchema as PrismaTransactionSchema } from "@/../prisma/generated/schemas";

/**
 * Schema de domínio gerado pelo prisma-zod-generator.
 * Fonte única: Prisma → Zod → OpenAPI + tipagem TypeScript.
 */
export const TransactionSchema = PrismaTransactionSchema.meta({
	id: "Transaction",
	description: "Transação financeira (entrada ou saída)",
	example: {
		id: 1,
		type: "OUT",
		amount: 49.9,
		description: "Compra de medicamentos",
		createdAt: "2026-07-15T12:00:00.000Z",
		updatedAt: "2026-07-15T12:00:00.000Z",
	},
});

/** Resposta pública da API (mesmo contrato do modelo Prisma). */
export const PublicTransactionSchema = TransactionSchema;

const amountSchema = z
	.number({ error: "Informe um valor válido" })
	.positive("O valor deve ser maior que zero")
	.meta({
		description: "Valor da transação (deve ser maior que zero)",
		example: 150.5,
	});

const descriptionSchema = z
	.string({ error: "Informe uma descrição" })
	.trim()
	.min(1, "A descrição é obrigatória")
	.meta({
		description: "Descrição da transação",
		example: "Pagamento de fornecedor",
	});

/** Schema base de escrita (sem id OpenAPI). */
export const transactionSchema = TransactionSchema.pick({
	type: true,
}).extend({
	amount: amountSchema,
	description: descriptionSchema,
});

export const createTransactionSchema = transactionSchema.meta({
	id: "CreateTransaction",
	description: "Payload para criar uma transação",
	example: {
		type: "IN",
		amount: 1000,
		description: "Recebimento de cliente",
	},
});

export const updateTransactionSchema = transactionSchema
	.partial()
	.extend({
		amount: amountSchema.optional(),
		description: descriptionSchema.optional(),
	})
	.meta({
		id: "UpdateTransaction",
		description: "Payload parcial para atualizar uma transação",
		example: {
			amount: 200,
			description: "Ajuste de valor",
		},
	});

/** ID de path — string numérica (App Router sempre entrega params como string). */
export const TransactionIdSchema = z
	.string()
	.regex(/^\d+$/, "ID deve ser numérico")
	.meta({
		id: "TransactionId",
		description: "ID numérico da transação",
		example: "1",
	});

/** Path param `/api/transaction/{id}`. */
export const TransactionIdParamsSchema = z.object({
	id: TransactionIdSchema,
});

export type CreateTransactionDTO = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDTO = z.infer<typeof updateTransactionSchema>;
export type PublicTransaction = z.infer<typeof PublicTransactionSchema>;
export type TransactionIdParams = z.infer<typeof TransactionIdParamsSchema>;
