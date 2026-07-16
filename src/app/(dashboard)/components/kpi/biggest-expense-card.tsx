"use client";

import type { TransactionData } from "@/app/(dashboard)/types/types-transaction";
import { formatBRL } from "@/lib/utils";

type BiggestExpenseCardProps = {
	transactions: TransactionData[];
	isLoading?: boolean;
};

export function BiggestExpenseCard({
	transactions,
	isLoading = false,
}: BiggestExpenseCardProps) {
	const outs = transactions.filter((tx) => tx.type === "OUT");
	const biggest = outs.reduce<(typeof outs)[number] | null>(
		(max, tx) => (!max || tx.amount > max.amount ? tx : max),
		null,
	);
	const totalOut = outs.reduce((s, tx) => s + tx.amount, 0);
	const share = biggest && totalOut > 0 ? (biggest.amount / totalOut) * 100 : 0;

	return (
		<article className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.5rem] bg-[oklch(0.42_0.14_28)] p-6 text-white shadow-[0_20px_50px_-24px_oklch(0.4_0.14_28/0.55)] sm:p-7">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 opacity-[0.08]"
				style={{
					backgroundImage:
						"repeating-linear-gradient(-32deg, transparent, transparent 12px, white 12px, white 13px)",
				}}
			/>

			<div className="relative">
				<div className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-1">
					<span className="size-1.5 rounded-full bg-white" />
					<p className="text-[10px] font-bold tracking-[0.18em] text-white uppercase">
						Destaque de despesa
					</p>
				</div>
				<p className="font-display mt-5 text-[1.65rem] leading-[1.15] font-semibold tracking-tight text-white sm:text-[1.85rem]">
					Maior saída
					<br />
					<span className="italic text-white">do período filtrado</span>
				</p>
				<p className="mt-2 max-w-[16rem] text-[13px] leading-relaxed font-medium text-white">
					Identifica o lançamento de despesa com maior valor no recorte atual.
				</p>
			</div>

			<div className="relative mt-auto pt-10">
				{isLoading ? (
					<div className="space-y-3">
						<div className="h-3 w-20 animate-pulse rounded bg-white/40" />
						<div className="h-12 w-44 animate-pulse rounded bg-white/30" />
					</div>
				) : biggest ? (
					<>
						<p className="text-[11px] font-bold tracking-[0.14em] text-white uppercase">
							Valor
						</p>
						<p className="font-display mt-2 text-[2.6rem] leading-none font-semibold tracking-tight text-white sm:text-[3rem]">
							{formatBRL(biggest.amount)}
						</p>

						<div className="mt-6 rounded-2xl border border-white/30 bg-black/25 p-4">
							<p className="text-[15px] font-semibold tracking-tight text-white">
								{biggest.description}
							</p>
							<div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-medium text-white">
								<span>
									{new Date(biggest.createdAt).toLocaleDateString("pt-BR", {
										day: "2-digit",
										month: "short",
										year: "numeric",
									})}
								</span>
								<span className="text-white/60">·</span>
								<span className="font-mono-num">
									{share.toFixed(0)}% das saídas
								</span>
								<span className="text-white/60">·</span>
								<span className="font-mono-num">#{biggest.id}</span>
							</div>
							<div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/30">
								<div
									className="h-full rounded-full bg-white transition-all duration-700"
									style={{ width: `${Math.min(100, share)}%` }}
								/>
							</div>
						</div>
					</>
				) : (
					<div className="rounded-2xl border border-dashed border-white/45 bg-black/20 px-5 py-10 text-center">
						<p className="text-sm font-semibold text-white">
							Nenhuma saída neste recorte
						</p>
						<p className="mt-1 text-[12px] font-medium text-white">
							Quando houver despesas filtradas, o maior valor será exibido aqui.
						</p>
					</div>
				)}
			</div>
		</article>
	);
}
