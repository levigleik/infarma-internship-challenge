import { FormTransactionData } from "./components/form/form-transaction-data";
import { BiggestExpenseCard } from "./components/kpi/biggest-expense-card";
import { KpiCards } from "./components/kpi/kpi-cards";
import { TableTransaction } from "./components/table/table-transaction";

export default function Home() {
	const today = new Date().toLocaleDateString("pt-BR", {
		weekday: "long",
		day: "2-digit",
		month: "long",
	});

	return (
		<main className="relative flex w-full flex-1 flex-col gap-8 py-6 sm:gap-10 sm:py-10">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 -top-6 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,oklch(0.92_0.04_220),transparent_65%)]"
			/>

			<header className="flex flex-col gap-6 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
				<div className="space-y-3">
					<div className="flex items-center gap-2">
						<span className="size-2 rounded-full bg-primary" />
						<p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
							Infarma · Financeiro
						</p>
					</div>
					<div>
						<h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
							Caixa do dia
						</h1>
						<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground capitalize">
							{today}
						</p>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-6 sm:text-right">
					<div>
						<p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
							Módulo
						</p>
						<p className="mt-1 text-sm font-medium">Transações</p>
					</div>
					<div>
						<p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
							Escopo
						</p>
						<p className="mt-1 text-sm font-medium">Entradas & saídas</p>
					</div>
				</div>
			</header>

			<KpiCards />

			<section className="grid items-stretch gap-4 xl:grid-cols-12">
				<div className="flex h-full flex-col rounded-3xl border bg-card p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:p-6 xl:col-span-7">
					<div className="mb-6">
						<p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
							Novo lançamento
						</p>
						<h2 className="mt-1 text-xl font-medium tracking-tight">
							Registrar movimento
						</h2>
						<p className="mt-1 max-w-sm text-sm text-muted-foreground">
							Capture entradas e saídas sem sair do painel.
						</p>
					</div>
					<div className="flex flex-1 flex-col">
						<FormTransactionData />
					</div>
				</div>

				<div className="h-full xl:col-span-5">
					<BiggestExpenseCard />
				</div>
			</section>

			<section className="space-y-4">
				<div className="flex items-end justify-between gap-4">
					<div>
						<p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
							Histórico
						</p>
						<h2 className="mt-1 text-xl font-medium tracking-tight">
							Movimentações
						</h2>
					</div>
				</div>
				<TableTransaction />
			</section>
		</main>
	);
}
