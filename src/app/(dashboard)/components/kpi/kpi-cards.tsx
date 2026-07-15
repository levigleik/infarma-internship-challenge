import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { formatBRL } from "@/lib/utils";

type KpiCardsProps = {
	totalIncome?: number;
	totalExpense?: number;
};

export function KpiCards({ totalIncome = 0, totalExpense = 0 }: KpiCardsProps) {
	const balance = totalIncome - totalExpense;

	return (
		<div className="grid gap-3 sm:grid-cols-3">
			<div className="rounded-xl border bg-card p-4">
				<div className="flex items-center justify-between text-muted-foreground">
					<span className="text-sm">Total Entradas</span>
					<ArrowUpRight className="size-4" />
				</div>
				<p
					id="total-entradas"
					className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-emerald-600"
				>
					{formatBRL(totalIncome)}
				</p>
			</div>

			<div className="rounded-xl border bg-card p-4">
				<div className="flex items-center justify-between text-muted-foreground">
					<span className="text-sm">Total Saídas</span>
					<ArrowDownRight className="size-4" />
				</div>
				<p
					id="total-saidas"
					className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-rose-600"
				>
					{formatBRL(totalExpense)}
				</p>
			</div>

			<div className="rounded-xl border bg-card p-4">
				<div className="flex items-center justify-between text-muted-foreground">
					<span className="text-sm">Saldo Final</span>
					<Wallet className="size-4" />
				</div>
				<p
					id="saldo-final"
					className={`mt-3 text-2xl font-semibold tracking-tight tabular-nums ${
						balance < 0 ? "text-rose-600" : "text-emerald-600"
					}`}
				>
					{formatBRL(balance)}
				</p>
			</div>
		</div>
	);
}
