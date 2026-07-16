import type { TransactionData } from "../types/types-transaction";

export type TransactionTypeFilter = "ALL" | "IN" | "OUT";
export type TransactionPeriodFilter = "ALL" | "7D" | "30D" | "MONTH";

export type TransactionFiltersState = {
	type: TransactionTypeFilter;
	period: TransactionPeriodFilter;
	search: string;
};

export const defaultTransactionFilters: TransactionFiltersState = {
	type: "ALL",
	period: "ALL",
	search: "",
};

function startOfDay(date: Date) {
	const d = new Date(date);
	d.setHours(0, 0, 0, 0);
	return d;
}

function periodStart(
	period: TransactionPeriodFilter,
	now = new Date(),
): Date | null {
	if (period === "ALL") return null;
	if (period === "7D") {
		const d = startOfDay(now);
		d.setDate(d.getDate() - 6);
		return d;
	}
	if (period === "30D") {
		const d = startOfDay(now);
		d.setDate(d.getDate() - 29);
		return d;
	}
	// MONTH — mês civil atual
	return new Date(now.getFullYear(), now.getMonth(), 1);
}

export function filterTransactions(
	transactions: TransactionData[],
	filters: TransactionFiltersState,
): TransactionData[] {
	const from = periodStart(filters.period);
	const q = filters.search.trim().toLowerCase();

	return transactions.filter((tx) => {
		if (filters.type !== "ALL" && tx.type !== filters.type) return false;

		if (from) {
			const created = new Date(tx.createdAt);
			if (created < from) return false;
		}

		if (q && !tx.description.toLowerCase().includes(q)) return false;

		return true;
	});
}

export function summarizeTransactions(transactions: TransactionData[]) {
	const income = transactions
		.filter((tx) => tx.type === "IN")
		.reduce((sum, tx) => sum + tx.amount, 0);
	const expense = transactions
		.filter((tx) => tx.type === "OUT")
		.reduce((sum, tx) => sum + tx.amount, 0);

	return {
		income,
		expense,
		balance: income - expense,
		incomeCount: transactions.filter((tx) => tx.type === "IN").length,
		expenseCount: transactions.filter((tx) => tx.type === "OUT").length,
		totalCount: transactions.length,
		expenseShareOfIncome:
			income > 0 ? Math.min(100, (expense / income) * 100) : 0,
	};
}

/** Agrupa por dia (YYYY-MM-DD) para o gráfico de fluxo. */
export function buildDailyCashFlow(transactions: TransactionData[]) {
	const map = new Map<
		string,
		{ date: string; label: string; income: number; expense: number }
	>();

	const sorted = [...transactions].sort(
		(a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
	);

	for (const tx of sorted) {
		const d = new Date(tx.createdAt);
		const key = d.toISOString().slice(0, 10);
		const existing = map.get(key) ?? {
			date: key,
			label: d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
			income: 0,
			expense: 0,
		};
		if (tx.type === "IN") existing.income += tx.amount;
		else existing.expense += tx.amount;
		map.set(key, existing);
	}

	return Array.from(map.values());
}

export function buildComposition(transactions: TransactionData[]) {
	const { income, expense } = summarizeTransactions(transactions);
	return [
		{ name: "Entradas", value: income, fill: "var(--in)" },
		{ name: "Saídas", value: expense, fill: "var(--out)" },
	].filter((item) => item.value > 0);
}
