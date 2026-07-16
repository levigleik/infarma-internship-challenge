"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { getTransactionData } from "../functions/api-transaction-functions";
import {
	defaultTransactionFilters,
	filterTransactions,
	type TransactionFiltersState,
} from "../lib/filter-transactions";
import { CashFlowCharts } from "./charts/cash-flow-charts";
import { TransactionFilters } from "./filters/transaction-filters";
import { FormTransactionData } from "./form/form-transaction-data";
import { BiggestExpenseCard } from "./kpi/biggest-expense-card";
import { KpiCards } from "./kpi/kpi-cards";
import { TableTransaction } from "./table/table-transaction";

export function DashboardContent() {
	const [filters, setFilters] = useState<TransactionFiltersState>(
		defaultTransactionFilters,
	);

	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const filtered = useMemo(
		() => filterTransactions(data, filters),
		[data, filters],
	);

	return (
		<div className="flex flex-col gap-8 sm:gap-10">
			<section>
				<div className="mb-4">
					<p className="text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
						Visão geral
					</p>
					<h2 className="font-display mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
						Indicadores do período filtrado
					</h2>
					<p className="mt-1 max-w-2xl text-sm text-muted-foreground">
						Os cartões, os gráficos e a tabela usam o mesmo conjunto de
						lançamentos — altere os filtros para recalcular tudo.
					</p>
				</div>
				<div className="mb-5">
					<TransactionFilters
						value={filters}
						onChange={setFilters}
						resultCount={filtered.length}
					/>
				</div>
				<KpiCards transactions={filtered} isLoading={isLoading} />
			</section>

			<section>
				<div className="mb-4">
					<p className="text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
						Análise
					</p>
					<h2 className="font-display mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
						Gráficos de fluxo de caixa
					</h2>
					<p className="mt-1 max-w-2xl text-sm text-muted-foreground">
						Acompanhe a evolução diária e a proporção entre entradas e saídas.
					</p>
				</div>
				<CashFlowCharts transactions={filtered} isLoading={isLoading} />
			</section>

			<section className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
				<div className="surface-ticket relative overflow-hidden rounded-[1.35rem] lg:col-span-7">
					<div className="flex items-center justify-between gap-3 border-b border-dashed border-[oklch(0.2_0.03_250/0.12)] bg-[oklch(0.98_0.02_95)] px-6 py-4 sm:px-7">
						<div>
							<p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
								Cadastro
							</p>
							<p className="font-display mt-0.5 text-lg font-semibold tracking-tight text-ink">
								Novo lançamento
							</p>
						</div>
					</div>
					<div className="p-6 sm:p-7">
						<p className="mb-5 text-[13px] leading-relaxed text-muted-foreground">
							Informe o tipo (entrada ou saída), o valor e uma descrição clara.
							O saldo e os gráficos são atualizados após o registro.
						</p>
						<FormTransactionData />
					</div>
				</div>

				<div className="lg:col-span-5">
					<BiggestExpenseCard transactions={filtered} isLoading={isLoading} />
				</div>
			</section>

			<section>
				<div className="mb-4">
					<p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
						Histórico
					</p>
					<h2 className="font-display mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
						Lançamentos
					</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						Lista detalhada conforme os filtros. Clique no cabeçalho para
						ordenar; use as ações para editar ou excluir.
					</p>
				</div>
				<TableTransaction transactions={filtered} isLoading={isLoading} />
			</section>
		</div>
	);
}
