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

function SortHeader({
	label,
	onClick,
}: {
	label: string;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-ink"
		>
			{label}
			<ChevronsUpDown className="size-3 opacity-40" />
		</button>
	);
}

export function getTransactionColumns(
	actions: TransactionColumnActions,
): ColumnDef<TransactionData>[] {
	return [
		{
			accessorKey: "id",
			header: ({ column }) => (
				<SortHeader
					label="ID"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				/>
			),
			cell: ({ cell }) => (
				<span className="font-mono-num text-[12px] font-medium text-muted-foreground">
					#{String(cell.getValue())}
				</span>
			),
			size: 72,
		},
		{
			accessorKey: "type",
			header: ({ column }) => (
				<SortHeader
					label="Tipo"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				/>
			),
			cell: ({ cell }) => {
				const isIn = String(cell.getValue() ?? "") === "IN";
				return (
					<span
						className={
							isIn
								? "inline-flex items-center rounded-full bg-[var(--night)] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[var(--lime)] uppercase"
								: "inline-flex items-center rounded-full bg-[oklch(0.94_0.04_30)] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[var(--coral)] uppercase"
						}
					>
						{isIn ? "Entrada" : "Saída"}
					</span>
				);
			},
			size: 110,
		},
		{
			accessorKey: "description",
			header: () => (
				<span className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
					Descrição
				</span>
			),
			cell: ({ cell }) => (
				<span className="block max-w-[15rem] truncate text-[14px] font-semibold tracking-tight text-ink sm:max-w-[22rem]">
					{String(cell.getValue() ?? "—")}
				</span>
			),
		},
		{
			accessorKey: "amount",
			header: ({ column }) => (
				<SortHeader
					label="Valor"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				/>
			),
			cell: ({ cell }) => {
				const value = Number(cell.getValue() ?? 0);
				const isOut = cell.row.original.type === "OUT";
				return (
					<span
						className={`font-mono-num text-[14px] font-bold tracking-tight ${
							isOut ? "text-[var(--coral)]" : "text-[var(--in)]"
						}`}
					>
						{isOut ? "−" : "+"}
						{formatBRL(value)}
					</span>
				);
			},
		},
		{
			accessorKey: "createdAt",
			header: ({ column }) => (
				<SortHeader
					label="Data"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				/>
			),
			cell: ({ cell }) => (
				<span className="text-[13px] text-muted-foreground">
					{formatDate(cell.getValue())}
				</span>
			),
		},
		{
			id: "actions",
			header: () => <span className="sr-only">Ações</span>,
			size: 96,
			enableSorting: false,
			cell: ({ row }) => {
				const transaction = row.original;
				return (
					<div className="flex items-center justify-end gap-0.5 sm:opacity-70 sm:transition-opacity sm:group-hover/row:opacity-100 sm:focus-within:opacity-100">
						<Button
							variant="ghost"
							size="icon-sm"
							className="rounded-full text-ink hover:bg-[var(--night)] hover:text-white"
							onClick={() => actions.onEdit(transaction)}
							aria-label={`Editar lançamento ${transaction.id}`}
						>
							<Pencil className="size-3.5" />
						</Button>
						<Button
							variant="ghost"
							size="icon-sm"
							className="rounded-full text-ink hover:bg-[oklch(0.94_0.04_30)] hover:text-[var(--out)]"
							onClick={() => actions.onDelete(transaction)}
							aria-label={`Excluir lançamento ${transaction.id}`}
						>
							<Trash2 className="size-3.5" />
						</Button>
					</div>
				);
			},
		},
	];
}
