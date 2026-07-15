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
	const [sorting, setSorting] = useState<SortingState>([]);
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
		<div className="flex flex-col gap-6">
			{editingTransaction ? (
				<section className="max-w-md rounded-xl border bg-card p-4">
					<div className="mb-4 flex items-start justify-between gap-2">
						<div>
							<h2 className="text-base font-semibold tracking-tight">
								Editar transação
							</h2>
							<p className="text-sm text-muted-foreground">
								#{editingTransaction.id}
							</p>
						</div>
						<button
							type="button"
							className="text-sm text-muted-foreground hover:text-foreground"
							onClick={() => setEditingTransaction(undefined)}
						>
							Cancelar
						</button>
					</div>
					<FormTransactionData
						editingTransaction={editingTransaction}
						onSuccess={() => setEditingTransaction(undefined)}
					/>
				</section>
			) : null}

			<div className="overflow-hidden rounded-xl border">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<TableHead key={header.id} style={{ width: header.getSize() }}>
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
									className="h-24 text-center text-muted-foreground"
								>
									Carregando...
								</TableCell>
							</TableRow>
						) : table.getRowModel().rows.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center text-muted-foreground"
								>
									Nenhuma transação encontrada
								</TableCell>
							</TableRow>
						) : (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={row.getIsSelected() && "selected"}
									className={isDeleting ? "opacity-60" : undefined}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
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
