import { createService } from "@/app/api/generic/genericFactory.service";
import { prisma } from "@/lib/prisma";
import type {
	Prisma,
	Transaction,
} from "../../../../prisma/generated/prisma/client";

const transactionCrudService = createService<
	Transaction,
	typeof prisma.transaction
>("transaction", prisma.transaction);

/**
 * Escritas de transação financeira sempre dentro de `prisma.$transaction`
 * (atomicidade / isolamento no SQLite).
 */
export const transactionService = {
	...transactionCrudService,

	create: (args: Prisma.TransactionCreateArgs) =>
		prisma.$transaction(async (tx) => {
			return tx.transaction.create(args);
		}),

	update: (args: Prisma.TransactionUpdateArgs) =>
		prisma.$transaction(async (tx) => {
			const existing = await tx.transaction.findUnique({
				where: args.where,
			});

			if (!existing) {
				throw new Error("transaction not found.");
			}

			return tx.transaction.update(args);
		}),

	deleteOne: (args: { where: Prisma.TransactionWhereUniqueInput }) =>
		prisma.$transaction(async (tx) => {
			const existing = await tx.transaction.findUnique({
				where: args.where,
			});

			if (!existing) {
				throw new Error("transaction not found.");
			}

			await tx.transaction.delete({ where: args.where });
			return existing;
		}),
};
