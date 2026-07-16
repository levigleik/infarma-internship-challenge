"use client";

import type { TransactionData } from "@/app/(dashboard)/types/types-transaction";
import { formatBRL } from "@/lib/utils";
import { summarizeTransactions } from "../../lib/filter-transactions";

type KpiCardsProps = {
	transactions: TransactionData[];
	isLoading?: boolean;
};

export function KpiCards({ transactions, isLoading = false }: KpiCardsProps) {
	const {
		income,
		expense,
		balance,
		incomeCount,
		expenseCount,
		expenseShareOfIncome,
	} = summarizeTransactions(transactions);
	const positive = balance >= 0;

	return (
		<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
			<article className="surface-ticket relative overflow-hidden rounded-[1.5rem] p-6 sm:p-8 md:col-span-2 xl:col-span-7">
				<div
					aria-hidden
					className="pointer-events-none absolute -top-10 -right-8 font-display text-[8rem] leading-none font-semibold tracking-tighter text-[oklch(0.2_0.03_250/0.04)] select-none sm:text-[11rem]"
				>
					R$
				</div>
				<div
					aria-hidden
					className="absolute top-0 left-0 h-full w-1.5 bg-[var(--lime)]"
				/>

				<div className="relative flex min-h-[12.5rem] flex-col justify-between gap-8 pl-2">
					<div className="flex flex-wrap items-start justify-between gap-3">
						<div>
							<p className="text-[11px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
								Saldo do período
							</p>
							<p className="mt-1 text-[13px] text-muted-foreground">
								Resultado de entradas menos saídas
							</p>
						</div>
						<span
							className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
								positive
									? "bg-[oklch(0.92_0.08_125)] text-[oklch(0.35_0.1_145)]"
									: "bg-[oklch(0.93_0.05_30)] text-[oklch(0.45_0.15_28)]"
							}`}
						>
							{positive ? "Saldo positivo" : "Saldo negativo"}
						</span>
					</div>

					<div>
						<p
							id="saldo-final"
							className={`font-display text-[2.75rem] leading-[0.95] font-semibold tracking-tight sm:text-[3.75rem] ${
								positive ? "text-ink" : "text-[var(--coral)]"
							}`}
						>
							{isLoading ? "—" : formatBRL(balance)}
						</p>

						<div className="mt-7 max-w-md">
							<div className="mb-2 flex justify-between gap-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
								<span>Saídas em relação às entradas</span>
								<span className="font-mono-num normal-case">
									{expenseShareOfIncome.toFixed(0)}%
								</span>
							</div>
							<div className="relative h-3 overflow-hidden rounded-full bg-[oklch(0.93_0.02_95)]">
								<div
									className="absolute inset-y-0 left-0 rounded-full bg-[var(--night)] transition-all duration-700 ease-out"
									style={{
										width: `${Math.max(4, 100 - expenseShareOfIncome)}%`,
									}}
								/>
								<div
									className="absolute inset-y-0 right-0 rounded-full bg-[var(--coral)]/80 transition-all duration-700 ease-out"
									style={{ width: `${expenseShareOfIncome}%` }}
								/>
							</div>
							<div className="mt-2 flex justify-between text-[10px] font-medium text-muted-foreground">
								<span>Mais entradas</span>
								<span>Mais saídas</span>
							</div>
						</div>
					</div>
				</div>
			</article>

			<div className="grid gap-4 sm:grid-cols-2 md:col-span-2 xl:col-span-5 xl:grid-cols-1">
				<article className="group relative overflow-hidden rounded-[1.35rem] bg-[var(--night)] p-6 text-white shadow-[0_16px_40px_-20px_oklch(0.18_0.03_250/0.55)]">
					<div
						aria-hidden
						className="absolute -right-4 -bottom-6 font-display text-[6rem] leading-none text-[var(--lime)]/15 select-none transition-transform duration-500 group-hover:scale-110"
					>
						↑
					</div>
					<p className="text-[11px] font-bold tracking-[0.18em] text-[var(--lime)] uppercase">
						Total de entradas
					</p>
					<p
						id="total-entradas"
						className="font-display mt-5 text-[2.1rem] leading-none font-semibold tracking-tight text-on-dark sm:text-[2.35rem]"
					>
						{isLoading ? "—" : formatBRL(income)}
					</p>
					<p className="mt-3 text-[13px] font-medium text-on-dark-muted">
						<span className="font-mono-num font-semibold text-[var(--lime)]">
							{incomeCount}
						</span>{" "}
						{incomeCount === 1 ? "lançamento" : "lançamentos"} de crédito
					</p>
				</article>

				<article className="group relative overflow-hidden rounded-[1.35rem] border border-[oklch(0.68_0.17_30/0.25)] bg-linear-to-br from-[oklch(0.97_0.03_40)] to-white p-6 shadow-[0_12px_32px_-18px_oklch(0.55_0.18_28/0.35)]">
					<div
						aria-hidden
						className="absolute -right-3 -bottom-8 font-display text-[6rem] leading-none text-[var(--coral)]/15 select-none transition-transform duration-500 group-hover:scale-110"
					>
						↓
					</div>
					<p className="text-[11px] font-bold tracking-[0.18em] text-[var(--coral)] uppercase">
						Total de saídas
					</p>
					<p
						id="total-saidas"
						className="font-display mt-5 text-[2.1rem] leading-none font-semibold tracking-tight text-[var(--coral)] sm:text-[2.35rem]"
					>
						{isLoading ? "—" : formatBRL(expense)}
					</p>
					<p className="mt-3 text-[12px] text-muted-foreground">
						<span className="font-mono-num font-semibold text-ink">
							{expenseCount}
						</span>{" "}
						{expenseCount === 1 ? "lançamento" : "lançamentos"} de débito
					</p>
				</article>
			</div>
		</div>
	);
}
