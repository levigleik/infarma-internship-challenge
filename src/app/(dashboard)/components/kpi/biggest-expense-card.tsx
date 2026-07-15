"use client";

import { useQuery } from "@tanstack/react-query";
import { getTransactionData } from "@/app/(dashboard)/functions/api-transaction-functions";
import { formatBRL } from "@/lib/utils";

export function BiggestExpenseCard() {
	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const outs = data.filter((tx) => tx.type === "OUT");
	const biggest = outs.reduce<(typeof outs)[number] | null>(
		(max, tx) => (!max || tx.amount > max.amount ? tx : max),
		null,
	);
	const share =
		biggest && outs.length
			? (biggest.amount / outs.reduce((s, tx) => s + tx.amount, 0)) * 100
			: 0;

	return (
		<article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-rose-200/80 bg-linear-to-br from-rose-50 via-white to-orange-50/70 p-5 sm:p-6">
			<div
				aria-hidden
				className="pointer-events-none absolute -top-16 right-0 size-48 rounded-full bg-rose-300/30 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -bottom-20 left-0 size-44 rounded-full bg-orange-200/40 blur-3xl"
			/>

			<div className="relative">
				<p className="text-[11px] font-medium tracking-[0.22em] text-rose-800/70 uppercase">
					Maior gasto
				</p>
				<p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-slate-600">
					A saída que mais pesou no caixa até agora.
				</p>
			</div>

			<div className="relative mt-auto pt-10">
				{isLoading ? (
					<p className="text-sm text-slate-500">Carregando...</p>
				) : biggest ? (
					<>
						<p className="text-[11px] tracking-[0.18em] text-rose-700/60 uppercase">
							Valor
						</p>
						<p className="mt-2 text-4xl font-medium tracking-tighter tabular-nums text-rose-700 sm:text-5xl">
							{formatBRL(biggest.amount)}
						</p>
						<div className="mt-6 border-t border-rose-200/70 pt-5">
							<p className="text-base font-medium text-slate-900">
								{biggest.description}
							</p>
							<div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
								<span>
									{new Date(biggest.createdAt).toLocaleDateString("pt-BR", {
										day: "2-digit",
										month: "short",
										year: "numeric",
									})}
								</span>
								<span className="tabular-nums">
									{share.toFixed(0)}% das saídas
								</span>
								<span>#{biggest.id}</span>
							</div>
						</div>
					</>
				) : (
					<div className="rounded-2xl border border-dashed border-rose-200 bg-white/60 px-4 py-8 text-center">
						<p className="text-sm text-slate-600">
							Nenhuma saída registrada ainda.
						</p>
						<p className="mt-1 text-xs text-slate-500">
							Quando houver, o maior gasto aparece aqui.
						</p>
					</div>
				)}
			</div>
		</article>
	);
}
