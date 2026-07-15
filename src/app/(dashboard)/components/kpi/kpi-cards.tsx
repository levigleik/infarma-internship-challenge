"use client";

import { useQuery } from "@tanstack/react-query";
import { getTransactionData } from "@/app/(dashboard)/functions/api-transaction-functions";
import { formatBRL } from "@/lib/utils";

export function KpiCards() {
	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const income = data
		.filter((tx) => tx.type === "IN")
		.reduce((sum, tx) => sum + tx.amount, 0);
	const expense = data
		.filter((tx) => tx.type === "OUT")
		.reduce((sum, tx) => sum + tx.amount, 0);
	const balance = income - expense;
	const ratio = income > 0 ? Math.min(100, (expense / income) * 100) : 0;

	return (
		<section className="grid gap-3 lg:grid-cols-12">
			<div className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-linear-to-br from-sky-50 via-white to-teal-50/80 px-6 py-7 sm:px-8 sm:py-8 lg:col-span-7">
				<div
					aria-hidden
					className="pointer-events-none absolute -top-20 -right-12 size-64 rounded-full bg-teal-300/25 blur-3xl"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full bg-sky-300/20 blur-3xl"
				/>

				<div className="relative flex h-full flex-col justify-between gap-10">
					<div>
						<p className="text-[11px] font-medium tracking-[0.22em] text-sky-800/70 uppercase">
							Saldo em caixa
						</p>
						<p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
							Visão consolidada das entradas e saídas registradas.
						</p>
					</div>

					<div>
						<p
							id="saldo-final"
							className={`text-4xl font-medium tracking-tighter tabular-nums sm:text-5xl md:text-6xl ${
								balance < 0 ? "text-rose-600" : "text-slate-900"
							}`}
						>
							{isLoading ? "—" : formatBRL(balance)}
						</p>
						<div className="mt-6">
							<div className="mb-2 flex items-center justify-between text-[11px] tracking-wide text-slate-500 uppercase">
								<span>Percentual de saída</span>
								<span className="tabular-nums">{ratio.toFixed(0)}%</span>
							</div>
							<div className="h-1.5 overflow-hidden rounded-full bg-slate-200/80">
								<div
									className="h-full rounded-full bg-linear-to-r from-teal-500 to-rose-500 transition-all duration-500"
									style={{ width: `${ratio}%` }}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
				<div className="flex flex-col justify-between rounded-3xl border border-emerald-500/15 bg-emerald-50/70 px-5 py-5 dark:bg-emerald-950/30">
					<p className="text-[11px] font-medium tracking-[0.18em] text-emerald-800/70 uppercase dark:text-emerald-300/70">
						Entradas
					</p>
					<p
						id="total-entradas"
						className="mt-8 text-3xl font-medium tracking-tight tabular-nums text-emerald-700 dark:text-emerald-300"
					>
						{isLoading ? "—" : formatBRL(income)}
					</p>
					<p className="mt-2 text-xs text-emerald-800/60 dark:text-emerald-200/50">
						{data.filter((tx) => tx.type === "IN").length} lançamentos
					</p>
				</div>

				<div className="flex flex-col justify-between rounded-3xl border border-rose-500/15 bg-rose-50/70 px-5 py-5 dark:bg-rose-950/30">
					<p className="text-[11px] font-medium tracking-[0.18em] text-rose-800/70 uppercase dark:text-rose-300/70">
						Saídas
					</p>
					<p
						id="total-saidas"
						className="mt-8 text-3xl font-medium tracking-tight tabular-nums text-rose-700 dark:text-rose-300"
					>
						{isLoading ? "—" : formatBRL(expense)}
					</p>
					<p className="mt-2 text-xs text-rose-800/60 dark:text-rose-200/50">
						{data.filter((tx) => tx.type === "OUT").length} lançamentos
					</p>
				</div>
			</div>
		</section>
	);
}
