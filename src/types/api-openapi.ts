/**
 * Tipagem gerada a partir do OpenAPI (`npm run openapi:generate`).
 *
 * `src/types/openapi.d.ts` é artefato gerado (está no `.gitignore`).
 * Rode o script antes de usar estes exports se o arquivo ainda não existir.
 *
 * Preferência no app:
 * - Validação runtime: schemas Zod em `transaction.schema.ts`
 * - Tipos de domínio: `z.infer<typeof schema>`
 * - Tipos do contrato HTTP (client externo/SDK): estes exports
 *
 * @example
 * ```ts
 * import type { CreateTransaction, Transaction } from "@/types/api-openapi";
 * ```
 */
import type { components, operations, paths } from "./openapi";

export type { components, operations, paths };

export type Transaction = components["schemas"]["Transaction"];
export type CreateTransaction = components["schemas"]["CreateTransaction"];
export type UpdateTransaction = components["schemas"]["UpdateTransaction"];
export type TransactionList = components["schemas"]["TransactionList"];
export type TransactionId = components["schemas"]["TransactionId"];
export type ApiError = components["schemas"]["ApiError"];

export type ListTransactionsResponse =
	operations["listTransactions"]["responses"][200]["content"]["application/json"];
export type CreateTransactionResponse =
	operations["createTransaction"]["responses"][201]["content"]["application/json"];
export type GetTransactionResponse =
	operations["getTransaction"]["responses"][200]["content"]["application/json"];

/** Paths tipados da API (útil para clients type-safe). */
export type ApiPaths = paths;
