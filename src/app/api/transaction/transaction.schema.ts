import type { z } from "zod";
import { TransactionSchema } from "@/../prisma/generated/schemas";

export const PublicTransactionSchema = TransactionSchema;

export { TransactionSchema };

export const transactionSchema = TransactionSchema.pick({
	type: true,
	amount: true,
	description: true,
});
export const createTransactionSchema = transactionSchema;

export const updateTransactionSchema = transactionSchema.partial();

export type CreateTransactionDTO = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDTO = z.infer<typeof updateTransactionSchema>;
export type PublicTransaction = z.infer<typeof PublicTransactionSchema>;
