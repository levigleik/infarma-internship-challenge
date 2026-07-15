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
import { ModalDeleteTransaction } from "../modal/modal-delete-transaction";
import { ModalEditTransaction } from "../modal/modal-edit-transaction";

export function TableTransaction() {
	const queryClient = useQueryClient();
	const [sorting, setSorting] = useState<SortingState>([
		{ id: "createdAt", desc: true },
	]);
	const [editingTransaction, setEditingTransaction] = useState<
		TransactionData | undefined
	>();
	const [deletingTransaction, setDeletingTransaction] = useState<
		TransactionData | undefined
	>();
	const [editOpen, setEditOpen] = useState(false);
	const [deleteOpen, setDeleteOpen] = useState(false);

	const { data = [], isLoading } = useQuery({
		queryKey: ["transaction-get"],
		queryFn: ({ signal }) => getTransactionData({ signal }),
	});

	const { mutate: deleteTransaction, isPending: isDeleting } = useMutation({
		mutationFn: (id: number) => deleteTransactionData(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["transaction-get"] });
			toast.success("Transação removida");
			setDeleteOpen(false);
			setDeletingTransaction(undefined);
		},
		onError: () => {
			toast.error("Não foi possível remover a transação");
		},
	});

	const columns = useMemo(
		() =>
			getTransactionColumns({
				onEdit: (transaction) => {
					setEditingTransaction(transaction);
					setEditOpen(true);
				},
				onDelete: (transaction) => {
					setDeletingTransaction(transaction);
					setDeleteOpen(true);
				},
			}),
		[],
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

			<ModalEditTransaction
				transaction={editingTransaction}
				open={editOpen}
				onOpenChange={(open) => {
					setEditOpen(open);
					if (!open) setEditingTransaction(undefined);
				}}
			/>

			<ModalDeleteTransaction
				transaction={deletingTransaction}
				open={deleteOpen}
				isPending={isDeleting}
				onOpenChange={(open) => {
					if (isDeleting) return;
					setDeleteOpen(open);
					if (!open) setDeletingTransaction(undefined);
				}}
				onConfirm={() => {
					if (!deletingTransaction) return;
					deleteTransaction(deletingTransaction.id);
				}}
			/>
		</div>
	);
}
