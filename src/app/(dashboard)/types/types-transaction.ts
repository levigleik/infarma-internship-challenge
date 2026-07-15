import type { z } from "zod";
import type {
	TransactionFormSchema,
	TransactionPayloadSchema,
} from "@/app/(dashboard)/validation/validation-transaction";
import type { DefaultGetData } from "@/types/api-types";
import type { Transaction } from "../../../../prisma/generated/prisma/client";

export type TransactionPayload = z.infer<typeof TransactionPayloadSchema>;
export type TransactionForm = z.infer<typeof TransactionFormSchema>;
export type TransactionData = Transaction;
export type GetTransactionParameters = DefaultGetData;
