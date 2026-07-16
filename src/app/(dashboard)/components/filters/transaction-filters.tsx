"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	defaultTransactionFilters,
	type TransactionFiltersState,
	type TransactionPeriodFilter,
	type TransactionTypeFilter,
} from "../../lib/filter-transactions";

type TransactionFiltersProps = {
	value: TransactionFiltersState;
	onChange: (next: TransactionFiltersState) => void;
	resultCount: number;
};

const typeItems = [
	{ value: "ALL", label: "Todos" },
	{ value: "IN", label: "Somente entradas" },
	{ value: "OUT", label: "Somente saídas" },
] as const;

const periodItems = [
	{ value: "ALL", label: "Todo o histórico" },
	{ value: "7D", label: "Últimos 7 dias" },
	{ value: "30D", label: "Últimos 30 dias" },
	{ value: "MONTH", label: "Mês atual" },
] as const;

/** Altura fixa do rótulo — alinha inputs, selects e botão na mesma linha. */
const fieldLabelClass =
	"flex h-4 items-center text-[12px] leading-none font-medium text-foreground";

const controlClass = "h-10 w-full min-w-0";

export function TransactionFilters({
	value,
	onChange,
	resultCount,
}: TransactionFiltersProps) {
	const isDefault =
		value.type === defaultTransactionFilters.type &&
		value.period === defaultTransactionFilters.period &&
		value.search === defaultTransactionFilters.search;

	return (
		<div className="surface-ticket rounded-[1.25rem] p-5 sm:p-6">
			<div className="mb-5 flex flex-wrap items-start justify-between gap-3">
				<div className="min-w-0">
					<p className="text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
						Filtros
					</p>
					<p className="mt-1 text-sm text-muted-foreground">
						Refine a lista, os indicadores e os gráficos abaixo.
					</p>
				</div>
				<p className="font-mono-num shrink-0 text-[12px] text-muted-foreground">
					<span className="font-semibold text-foreground">{resultCount}</span>{" "}
					{resultCount === 1 ? "resultado" : "resultados"}
				</p>
			</div>

			<div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
				{/* Busca */}
				<div className="flex min-w-0 flex-col gap-2">
					<Label htmlFor="filter-search" className={fieldLabelClass}>
						Buscar descrição
					</Label>
					<div className="relative min-w-0">
						<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="filter-search"
							value={value.search}
							onChange={(e) => onChange({ ...value, search: e.target.value })}
							placeholder="Ex.: frete, energia…"
							className={`${controlClass} pl-9`}
						/>
					</div>
				</div>

				{/* Tipo */}
				<div className="flex min-w-0 flex-col gap-2">
					<Label className={fieldLabelClass}>Tipo de lançamento</Label>
					<Select
						value={value.type}
						items={[...typeItems]}
						onValueChange={(type) => {
							if (type == null) return;
							onChange({ ...value, type: type as TransactionTypeFilter });
						}}
					>
						<SelectTrigger className={controlClass}>
							<SelectValue placeholder="Todos" />
						</SelectTrigger>
						<SelectContent align="start" alignItemWithTrigger={false}>
							{typeItems.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{/* Período */}
				<div className="flex min-w-0 flex-col gap-2">
					<Label className={fieldLabelClass}>Período</Label>
					<Select
						value={value.period}
						items={[...periodItems]}
						onValueChange={(period) => {
							if (period == null) return;
							onChange({
								...value,
								period: period as TransactionPeriodFilter,
							});
						}}
					>
						<SelectTrigger className={controlClass}>
							<SelectValue placeholder="Todo o histórico" />
						</SelectTrigger>
						<SelectContent align="start" alignItemWithTrigger={false}>
							{periodItems.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{/* Limpar — mesmo bloco label+controle para alinhar na base */}
				<div className="flex min-w-0 flex-col gap-2">
					<span className={fieldLabelClass} aria-hidden>
						{"\u00A0"}
					</span>
					<Button
						type="button"
						variant="outline"
						className={`${controlClass} rounded-xl`}
						disabled={isDefault}
						onClick={() => onChange(defaultTransactionFilters)}
					>
						<X className="size-3.5" />
						Limpar filtros
					</Button>
				</div>
			</div>
		</div>
	);
}
