import { TransactionSchema } from "../../../../prisma/generated/schemas";

const TransactionBaseSchema = TransactionSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});

export const TransactionPayloadSchema = TransactionBaseSchema;

export const TransactionFormSchema = TransactionBaseSchema;
