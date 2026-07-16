"use client";

import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Pie,
	PieChart,
	XAxis,
	YAxis,
} from "recharts";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	type ChartConfig,
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import { formatBRL } from "@/lib/utils";
import {
	buildComposition,
	buildDailyCashFlow,
	summarizeTransactions,
} from "../../lib/filter-transactions";
import type { TransactionData } from "../../types/types-transaction";

const flowConfig = {
	income: {
		label: "Entradas",
		color: "var(--in)",
	},
	expense: {
		label: "Saídas",
		color: "var(--out)",
	},
} satisfies ChartConfig;

const compositionConfig = {
	income: {
		label: "Entradas",
		color: "var(--in)",
	},
	expense: {
		label: "Saídas",
		color: "var(--out)",
	},
} satisfies ChartConfig;

type CashFlowChartsProps = {
	transactions: TransactionData[];
	isLoading?: boolean;
};

export function CashFlowCharts({
	transactions,
	isLoading = false,
}: CashFlowChartsProps) {
	const daily = buildDailyCashFlow(transactions);
	const composition = buildComposition(transactions);
	const summary = summarizeTransactions(transactions);
	const hasFlow = daily.length > 0;
	const hasComposition = composition.length > 0;

	return (
		<div className="grid gap-5 lg:grid-cols-12">
			<Card className="border-[oklch(0.2_0.03_250/0.08)] shadow-none lg:col-span-8">
				<CardHeader className="pb-2">
					<CardTitle className="font-display text-lg font-semibold tracking-tight">
						Fluxo diário
					</CardTitle>
					<CardDescription>
						Comparativo de entradas e saídas por dia, com base nos filtros
						aplicados.
					</CardDescription>
				</CardHeader>
				<CardContent>
					{isLoading ? (
						<div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">
							Carregando gráfico…
						</div>
					) : !hasFlow ? (
						<div className="flex h-[260px] flex-col items-center justify-center gap-1 text-center">
							<p className="text-sm font-medium text-foreground">
								Sem dados para exibir
							</p>
							<p className="max-w-xs text-[13px] text-muted-foreground">
								Registre lançamentos ou ajuste os filtros para visualizar o
								fluxo diário.
							</p>
						</div>
					) : (
						<ChartContainer
							config={flowConfig}
							className="aspect-auto h-[280px] w-full"
						>
							<BarChart data={daily} margin={{ left: 8, right: 8, top: 8 }}>
								<CartesianGrid vertical={false} strokeDasharray="3 3" />
								<XAxis
									dataKey="label"
									tickLine={false}
									axisLine={false}
									tickMargin={8}
									fontSize={11}
								/>
								<YAxis
									tickLine={false}
									axisLine={false}
									width={56}
									tickFormatter={(v) =>
										new Intl.NumberFormat("pt-BR", {
											notation: "compact",
											compactDisplay: "short",
										}).format(Number(v))
									}
									fontSize={11}
								/>
								<ChartTooltip
									content={
										<ChartTooltipContent
											formatter={(value, name) => (
												<span className="font-mono-num font-medium">
													{name === "income" || name === "Entradas"
														? "Entradas"
														: "Saídas"}
													: {formatBRL(Number(value))}
												</span>
											)}
										/>
									}
								/>
								<ChartLegend content={<ChartLegendContent />} />
								<Bar
									dataKey="income"
									name="Entradas"
									fill="var(--color-income, var(--in))"
									radius={[6, 6, 0, 0]}
									maxBarSize={28}
								/>
								<Bar
									dataKey="expense"
									name="Saídas"
									fill="var(--color-expense, var(--out))"
									radius={[6, 6, 0, 0]}
									maxBarSize={28}
								/>
							</BarChart>
						</ChartContainer>
					)}
				</CardContent>
			</Card>

			<Card className="border-[oklch(0.2_0.03_250/0.08)] shadow-none lg:col-span-4">
				<CardHeader className="pb-2">
					<CardTitle className="font-display text-lg font-semibold tracking-tight">
						Composição
					</CardTitle>
					<CardDescription>
						Proporção entre o total de entradas e o total de saídas no recorte
						atual.
					</CardDescription>
				</CardHeader>
				<CardContent>
					{isLoading ? (
						<div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">
							Carregando gráfico…
						</div>
					) : !hasComposition ? (
						<div className="flex h-[260px] flex-col items-center justify-center gap-1 text-center">
							<p className="text-sm font-medium text-foreground">
								Sem dados para exibir
							</p>
							<p className="max-w-[14rem] text-[13px] text-muted-foreground">
								Quando houver valores, a distribuição aparece aqui.
							</p>
						</div>
					) : (
						<>
							<ChartContainer
								config={compositionConfig}
								className="mx-auto aspect-square max-h-[220px] w-full"
							>
								<PieChart>
									<ChartTooltip
										content={
											<ChartTooltipContent
												formatter={(value, name) => (
													<span className="font-mono-num font-medium">
														{String(name)}: {formatBRL(Number(value))}
													</span>
												)}
											/>
										}
									/>
									<Pie
										data={composition}
										dataKey="value"
										nameKey="name"
										innerRadius={58}
										outerRadius={88}
										strokeWidth={2}
									>
										{composition.map((entry) => (
											<Cell key={entry.name} fill={entry.fill} />
										))}
									</Pie>
								</PieChart>
							</ChartContainer>
							<div className="mt-2 grid grid-cols-2 gap-3 text-center">
								<div className="rounded-xl bg-[oklch(0.95_0.03_145)] px-3 py-2.5">
									<p className="text-[10px] font-bold tracking-[0.12em] text-[var(--in)] uppercase">
										Entradas
									</p>
									<p className="font-mono-num mt-1 text-sm font-semibold text-ink">
										{formatBRL(summary.income)}
									</p>
								</div>
								<div className="rounded-xl bg-[oklch(0.96_0.03_30)] px-3 py-2.5">
									<p className="text-[10px] font-bold tracking-[0.12em] text-[var(--out)] uppercase">
										Saídas
									</p>
									<p className="font-mono-num mt-1 text-sm font-semibold text-ink">
										{formatBRL(summary.expense)}
									</p>
								</div>
							</div>
						</>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
