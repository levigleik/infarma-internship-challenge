import { apiService } from "@/lib/api-service";
import type { DefaultDeleteReturn, DefaultPutReturn } from "@/types/api-types";
import type {
	GetTransactionParameters,
	TransactionData,
	TransactionPayload,
} from "../types/types-transaction";

export const getTransactionData = async (val: GetTransactionParameters) => {
	const { signal } = val;
	const { data } = await apiService.get<TransactionData[]>("/api/transaction", {
		signal,
	});
	return data;
};

export const getOneTransactionData = async (id: number) => {
	const { data } = await apiService.get<TransactionData>(
		`/api/transaction/${id}`,
	);
	return data;
};

export const postTransactionData = async (val: TransactionPayload) => {
	const { data } = await apiService.post<TransactionData>(
		"/api/transaction",
		val,
	);
	return data;
};

export const putTransactionData = async (
	val: TransactionPayload,
	id?: number,
) => {
	if (Number.isNaN(Number(id))) throw new Error("Invalid transaction id");
	const { data } = await apiService.put<DefaultPutReturn>(
		`/api/transaction/${id}`,
		val,
	);
	return data;
};

export const deleteTransactionData = async (id: number) => {
	const { data } = await apiService.delete<DefaultDeleteReturn>(
		`/api/transaction/${id}`,
	);
	return data;
};
