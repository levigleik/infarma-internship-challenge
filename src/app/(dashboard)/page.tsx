import { FormTransactionData } from "./components/form/form-transaction-data";
import { BiggestExpenseCard } from "./components/kpi/biggest-expense-card";
import { KpiCards } from "./components/kpi/kpi-cards";
import { TableTransaction } from "./components/table/table-transaction";

export default function Home() {
	return (
		<main className="flex w-full flex-1 flex-col gap-8 py-8">
			<div>
				<h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
				<p className="text-sm text-muted-foreground">
					Resumo das suas movimentações financeiras
				</p>
			</div>

			<KpiCards />

			<section className="grid gap-4 lg:grid-cols-2">
				<div className="rounded-xl border bg-card p-4">
					<div className="mb-4">
						<h2 className="text-base font-semibold tracking-tight">
							Nova transação
						</h2>
						<p className="text-sm text-muted-foreground">
							Registre uma entrada ou saída
						</p>
					</div>
					<FormTransactionData />
				</div>

				<BiggestExpenseCard />
			</section>

			<section className="space-y-3">
				<div>
					<h2 className="text-base font-semibold tracking-tight">
						Transações
					</h2>
					<p className="text-sm text-muted-foreground">
						Histórico de entradas e saídas
					</p>
				</div>
				<TableTransaction />
			</section>
		</main>
	);
}
