import { z } from "zod";
import type { ZodOpenApiPathsObject } from "zod-openapi";
import {
	createTransactionSchema,
	PublicTransactionSchema,
	TransactionIdParamsSchema,
	updateTransactionSchema,
} from "@/app/api/transaction/transaction.schema";
import { ApiErrorSchema } from "../common.schemas";

const TransactionListSchema = z.array(PublicTransactionSchema).meta({
	id: "TransactionList",
	description: "Lista de transações",
});

const validationError = {
	description: "Dados inválidos",
	content: {
		"application/json": {
			schema: ApiErrorSchema,
		},
	},
} as const;

const notFoundError = {
	description: "Transação não encontrada",
	content: {
		"application/json": {
			schema: ApiErrorSchema,
		},
	},
} as const;

const serverError = {
	description: "Erro interno do servidor",
	content: {
		"application/json": {
			schema: ApiErrorSchema,
		},
	},
} as const;

export const transactionPaths: ZodOpenApiPathsObject = {
	"/api/transaction": {
		get: {
			operationId: "listTransactions",
			tags: ["Transactions"],
			summary: "Listar transações",
			description:
				"Retorna todas as transações ordenadas pela data de criação (mais recentes primeiro).",
			responses: {
				"200": {
					description: "Lista de transações",
					content: {
						"application/json": {
							schema: TransactionListSchema,
						},
					},
				},
				"500": serverError,
			},
		},
		post: {
			operationId: "createTransaction",
			tags: ["Transactions"],
			summary: "Criar transação",
			description: "Cria uma nova transação de entrada (IN) ou saída (OUT).",
			requestBody: {
				required: true,
				description: "Dados da nova transação",
				content: {
					"application/json": {
						schema: createTransactionSchema,
					},
				},
			},
			responses: {
				"201": {
					description: "Transação criada",
					content: {
						"application/json": {
							schema: PublicTransactionSchema,
						},
					},
				},
				"400": validationError,
				"500": serverError,
			},
		},
	},
	"/api/transaction/{id}": {
		get: {
			operationId: "getTransaction",
			tags: ["Transactions"],
			summary: "Buscar transação por ID",
			description: "Retorna uma transação específica pelo identificador.",
			requestParams: {
				path: TransactionIdParamsSchema,
			},
			responses: {
				"200": {
					description: "Transação encontrada",
					content: {
						"application/json": {
							schema: PublicTransactionSchema,
						},
					},
				},
				"400": validationError,
				"404": notFoundError,
				"500": serverError,
			},
		},
		put: {
			operationId: "updateTransaction",
			tags: ["Transactions"],
			summary: "Atualizar transação",
			description:
				"Atualiza parcialmente os campos de uma transação existente.",
			requestParams: {
				path: TransactionIdParamsSchema,
			},
			requestBody: {
				required: true,
				description: "Campos a atualizar",
				content: {
					"application/json": {
						schema: updateTransactionSchema,
					},
				},
			},
			responses: {
				"200": {
					description: "Transação atualizada",
					content: {
						"application/json": {
							schema: PublicTransactionSchema,
						},
					},
				},
				"400": validationError,
				"404": notFoundError,
				"500": serverError,
			},
		},
		delete: {
			operationId: "deleteTransaction",
			tags: ["Transactions"],
			summary: "Excluir transação",
			description: "Remove uma transação pelo identificador.",
			requestParams: {
				path: TransactionIdParamsSchema,
			},
			responses: {
				"200": {
					description: "Transação excluída",
					content: {
						"application/json": {
							schema: PublicTransactionSchema,
						},
					},
				},
				"400": validationError,
				"404": notFoundError,
				"500": serverError,
			},
		},
	},
};
