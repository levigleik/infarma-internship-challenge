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

const typeLabel: Record<string, string> = {
	IN: "Entrada",
	OUT: "Saída",
};

function formatDate(value: unknown) {
	if (!value) return "-";
	return new Date(value as string).toLocaleDateString("pt-BR", {
		day: "2-digit",
		month: "2-digit",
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
				<Button
					variant="ghost"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="-ms-2 h-8 rounded-sm px-2"
				>
					ID
					<ChevronsUpDown className="size-3" />
				</Button>
			),
			size: 70,
		},
		{
			accessorKey: "type",
			header: ({ column }) => (
				<Button
					variant="ghost"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="-ms-3 h-8 rounded-sm px-2"
				>
					Tipo
					<ChevronsUpDown className="size-3" />
				</Button>
			),
			cell: ({ cell }) => {
				const value = String(cell.getValue() ?? "");
				return typeLabel[value] ?? value ?? "-";
			},
		},
		{
			accessorKey: "amount",
			header: ({ column }) => (
				<Button
					variant="ghost"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="-ms-3 h-8 rounded-sm px-2"
				>
					Valor
					<ChevronsUpDown className="size-3" />
				</Button>
			),
			cell: ({ cell }) => {
				const value = Number(cell.getValue() ?? 0);
				const type = cell.row.original.type;
				return (
					<span
						className={
							type === "OUT"
								? "text-rose-600 tabular-nums"
								: "text-emerald-600 tabular-nums"
						}
					>
						{formatBRL(value)}
					</span>
				);
			},
		},
		{
			accessorKey: "description",
			header: "Descrição",
			cell: ({ cell }) => String(cell.getValue() ?? "-"),
		},
		{
			accessorKey: "createdAt",
			header: ({ column }) => (
				<Button
					variant="ghost"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
					className="-ms-3 h-8 rounded-sm px-2"
				>
					Criado em
					<ChevronsUpDown className="size-3" />
				</Button>
			),
			cell: ({ cell }) => formatDate(cell.getValue()),
		},
		{
			id: "actions",
			header: "",
			size: 96,
			enableSorting: false,
			cell: ({ row }) => {
				const transaction = row.original;
				return (
					<div className="flex items-center justify-end gap-1">
						<Button
							variant="ghost"
							size="icon"
							className="size-8"
							onClick={() => actions.onEdit(transaction)}
						>
							<Pencil className="size-4" />
						</Button>
						<Button
							variant="ghost"
							size="icon"
							className="size-8 text-destructive hover:text-destructive"
							onClick={() => actions.onDelete(transaction)}
						>
							<Trash2 className="size-4" />
						</Button>
					</div>
				);
			},
		},
	];
}
