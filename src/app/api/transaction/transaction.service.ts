import { createService } from "@/app/api/generic/genericFactory.service";
import { prisma } from "@/lib/prisma";
import type { Transaction } from "../../../../prisma/generated/prisma/client";

const transactionCrudService = createService<
	Transaction,
	typeof prisma.transaction
>("transaction", prisma.transaction);

export const transactionService = {
	...transactionCrudService,
};
