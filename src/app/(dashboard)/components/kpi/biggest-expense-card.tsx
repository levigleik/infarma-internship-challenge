"use client";

import { useQuery } from "@tanstack/react-query";
import { TrendingDown } from "lucide-react";
import { getTransactionData } from "@/app/(dashboard)/functions/api-transaction-functions";
import { formatBRL } from "@/lib/utils";

export function BiggestExpenseCard() {
	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const biggest = data
		.filter((tx) => tx.type === "OUT")
		.reduce<(typeof data)[number] | null>(
			(max, tx) => (!max || tx.amount > max.amount ? tx : max),
			null,
		);

	return (
		<div className="flex flex-col justify-between rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-sm font-medium text-rose-700 dark:text-rose-400">
						Maior gasto
					</p>
					<p className="mt-1 text-sm text-muted-foreground">
						Transação de saída com maior valor
					</p>
				</div>
				<div className="flex size-10 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600">
					<TrendingDown className="size-5" />
				</div>
			</div>

			<div className="mt-8">
				{isLoading ? (
					<p className="text-sm text-muted-foreground">Carregando...</p>
				) : biggest ? (
					<>
						<p className="text-3xl font-semibold tracking-tight tabular-nums text-rose-600">
							{formatBRL(biggest.amount)}
						</p>
						<p className="mt-2 text-sm font-medium text-foreground">
							{biggest.description}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{new Date(biggest.createdAt).toLocaleDateString("pt-BR", {
								day: "2-digit",
								month: "long",
								year: "numeric",
							})}
						</p>
					</>
				) : (
					<p className="text-sm text-muted-foreground">
						Nenhuma saída registrada ainda
					</p>
				)}
			</div>
		</div>
	);
}
