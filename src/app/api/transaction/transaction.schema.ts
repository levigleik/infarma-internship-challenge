import { z } from "zod";
import { TransactionSchema } from "@/../prisma/generated/schemas";

export const PublicTransactionSchema = TransactionSchema;

export { TransactionSchema };

const amountSchema = z
	.number({ error: "Informe um valor válido" })
	.positive("O valor deve ser maior que zero");

export const transactionSchema = TransactionSchema.pick({
	type: true,
	description: true,
}).extend({
	amount: amountSchema,
});

export const createTransactionSchema = transactionSchema;

export const updateTransactionSchema = transactionSchema.partial().extend({
	amount: amountSchema.optional(),
});

export type CreateTransactionDTO = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDTO = z.infer<typeof updateTransactionSchema>;
export type PublicTransaction = z.infer<typeof PublicTransactionSchema>;
