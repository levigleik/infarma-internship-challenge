"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	flexRender,
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
	deleteTransactionData,
	getTransactionData,
} from "@/app/(dashboard)/functions/api-transaction-functions";
import type { TransactionData } from "@/app/(dashboard)/types/types-transaction";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { getTransactionColumns } from "../columns/columns-table-transaction";
import { FormTransactionData } from "../form/form-transaction-data";

export function TableTransaction() {
	const queryClient = useQueryClient();
	const [sorting, setSorting] = useState<SortingState>([
		{ id: "createdAt", desc: true },
	]);
	const [editingTransaction, setEditingTransaction] = useState<
		TransactionData | undefined
	>();

	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const { mutate: deleteTransaction, isPending: isDeleting } = useMutation({
		mutationFn: (id: number) => deleteTransactionData(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["transaction-get"] });
			toast.success("Transação removida");
		},
		onError: () => {
			toast.error("Não foi possível remover a transação");
		},
	});

	const columns = useMemo(
		() =>
			getTransactionColumns({
				onEdit: (transaction) => setEditingTransaction(transaction),
				onDelete: (transaction) => {
					if (confirm("Remover esta transação?")) {
						deleteTransaction(transaction.id);
					}
				},
			}),
		[deleteTransaction],
	);

	const table = useReactTable({
		data,
		columns,
		state: { sorting },
		onSortingChange: setSorting,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
	});

	return (
		<div className="flex flex-col gap-4">
			{editingTransaction ? (
				<div className="rounded-3xl border border-primary/20 bg-primary/5 p-5">
					<div className="mb-4 flex items-start justify-between gap-3">
						<div>
							<p className="text-[11px] font-medium tracking-[0.18em] text-primary uppercase">
								Edição
							</p>
							<h3 className="mt-1 text-lg font-medium tracking-tight">
								Transação #{editingTransaction.id}
							</h3>
						</div>
						<Button
							type="button"
							variant="ghost"
							size="sm"
							onClick={() => setEditingTransaction(undefined)}
						>
							Cancelar
						</Button>
					</div>
					<div className="max-w-xl">
						<FormTransactionData
							editingTransaction={editingTransaction}
							onSuccess={() => setEditingTransaction(undefined)}
						/>
					</div>
				</div>
			) : null}

			<div className="overflow-hidden rounded-3xl border bg-card/80 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
				<Table>
					<TableHeader className="bg-muted/40">
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id} className="hover:bg-transparent">
								{headerGroup.headers.map((header) => (
									<TableHead
										key={header.id}
										style={{ width: header.getSize() }}
										className="h-11 px-4"
									>
										{header.isPlaceholder
											? null
											: flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-28 px-4 text-center text-muted-foreground"
								>
									Carregando...
								</TableCell>
							</TableRow>
						) : table.getRowModel().rows.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-28 px-4 text-center text-muted-foreground"
								>
									Nenhuma transação ainda — registre a primeira ao lado.
								</TableCell>
							</TableRow>
						) : (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									className={`group/row ${isDeleting ? "opacity-60" : ""}`}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id} className="px-4 py-3.5">
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
