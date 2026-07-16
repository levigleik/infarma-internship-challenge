/**
 * Atalhos de tipo do contrato da API.
 *
 * Fonte de verdade: schemas Zod (`transaction.schema.ts` + Prisma Zod Generator).
 * Não depende de `openapi.d.ts` (artefato opcional do `npm run openapi:generate`).
 *
 * Para tipos gerados a partir do OpenAPI (paths/operations), rode:
 *   npm run openapi:generate
 * e importe de `@/types/openapi`.
 */
import type {
	CreateTransactionDTO,
	PublicTransaction,
	UpdateTransactionDTO,
} from "@/app/api/transaction/transaction.schema";

export type Transaction = PublicTransaction;
export type CreateTransaction = CreateTransactionDTO;
export type UpdateTransaction = UpdateTransactionDTO;
export type TransactionList = Transaction[];
export type TransactionId = string;

export type ApiError = {
	error: string;
	details?: unknown;
};

export type ListTransactionsResponse = TransactionList;
export type CreateTransactionResponse = Transaction;
export type GetTransactionResponse = Transaction;
