import { z } from "zod";
import { TransactionSchema } from "../../../../prisma/generated/schemas";

const TransactionBaseSchema = TransactionSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
}).extend({
	amount: z
		.number({ error: "Informe um valor válido" })
		.positive("O valor deve ser maior que zero"),
});

export const TransactionPayloadSchema = TransactionBaseSchema;

export const TransactionFormSchema = TransactionBaseSchema;
