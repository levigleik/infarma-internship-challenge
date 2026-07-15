"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChevronsUpDown, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBRL } from "@/lib/utils";
import type { TransactionData } from "../../types/types-transaction";

export type TransactionColumnActions = {
	onEdit: (transaction: TransactionData) => void;
	onDelete: (transaction: TransactionData) => void;
};

function formatDate(value: unknown) {
	if (!value) return "—";
	return new Date(value as string).toLocaleDateString("pt-BR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export function getTransactionColumns(
	actions: TransactionColumnActions,
): ColumnDef<TransactionData>[] {
	return [
		{
			accessorKey: "id",
			header: ({ column }) => (
				<button
					type="button"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase"
				>
					ID
					<ChevronsUpDown className="size-3 opacity-60" />
				</button>
			),
			cell: ({ cell }) => (
				<span className="font-mono text-xs text-muted-foreground tabular-nums">
					#{String(cell.getValue())}
				</span>
			),
			size: 72,
		},
		{
			accessorKey: "type",
			header: ({ column }) => (
				<button
					type="button"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase"
				>
					Tipo
					<ChevronsUpDown className="size-3 opacity-60" />
				</button>
			),
			cell: ({ cell }) => {
				const value = String(cell.getValue() ?? "");
				const isIn = value === "IN";
				return (
					<span
						className={
							isIn
								? "inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300"
								: "inline-flex rounded-full bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-rose-700 uppercase dark:text-rose-300"
						}
					>
						{isIn ? "Entrada" : "Saída"}
					</span>
				);
			},
		},
		{
			accessorKey: "description",
			header: () => (
				<span className="text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
					Descrição
				</span>
			),
			cell: ({ cell }) => (
				<span className="max-w-[18rem] truncate font-medium text-foreground">
					{String(cell.getValue() ?? "—")}
				</span>
			),
		},
		{
			accessorKey: "amount",
			header: ({ column }) => (
				<button
					type="button"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase"
				>
					Valor
					<ChevronsUpDown className="size-3 opacity-60" />
				</button>
			),
			cell: ({ cell }) => {
				const value = Number(cell.getValue() ?? 0);
				const type = cell.row.original.type;
				return (
					<span
						className={
							type === "OUT"
								? "font-medium tracking-tight text-rose-600 tabular-nums"
								: "font-medium tracking-tight text-emerald-600 tabular-nums"
						}
					>
						{type === "OUT" ? "−" : "+"}
						{formatBRL(value)}
					</span>
				);
			},
		},
		{
			accessorKey: "createdAt",
			header: ({ column }) => (
				<button
					type="button"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase"
				>
					Data
					<ChevronsUpDown className="size-3 opacity-60" />
				</button>
			),
			cell: ({ cell }) => (
				<span className="text-sm text-muted-foreground">
					{formatDate(cell.getValue())}
				</span>
			),
		},
		{
			id: "actions",
			header: "",
			size: 96,
			enableSorting: false,
			cell: ({ row }) => {
				const transaction = row.original;
				return (
					<div className="flex items-center justify-end gap-0.5 opacity-70 transition-opacity group-hover/row:opacity-100">
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={() => actions.onEdit(transaction)}
						>
							<Pencil className="size-3.5" />
						</Button>
						<Button
							variant="ghost"
							size="icon-sm"
							className="text-destructive hover:text-destructive"
							onClick={() => actions.onDelete(transaction)}
						>
							<Trash2 className="size-3.5" />
						</Button>
					</div>
				);
			},
		},
	];
}
