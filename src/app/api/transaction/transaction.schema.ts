import { z } from "zod";
import { TransactionSchema } from "@/../prisma/generated/schemas";

export const PublicTransactionSchema = TransactionSchema;

export { TransactionSchema };

const amountSchema = z
	.number({ error: "Informe um valor válido" })
	.positive("O valor deve ser maior que zero");

const descriptionSchema = z
	.string({ error: "Informe uma descrição" })
	.trim()
	.min(1, "A descrição é obrigatória");

export const transactionSchema = TransactionSchema.pick({
	type: true,
}).extend({
	amount: amountSchema,
	description: descriptionSchema,
});

export const createTransactionSchema = transactionSchema;

export const updateTransactionSchema = transactionSchema.partial().extend({
	amount: amountSchema.optional(),
	description: descriptionSchema.optional(),
});

export type CreateTransactionDTO = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDTO = z.infer<typeof updateTransactionSchema>;
export type PublicTransaction = z.infer<typeof PublicTransactionSchema>;
