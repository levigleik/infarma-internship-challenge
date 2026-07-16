"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	flexRender,
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { deleteTransactionData } from "@/app/(dashboard)/functions/api-transaction-functions";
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

type TableTransactionProps = {
	transactions: TransactionData[];
	isLoading?: boolean;
};

export function TableTransaction({
	transactions,
	isLoading = false,
}: TableTransactionProps) {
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

	const { mutate: deleteTransaction, isPending: isDeleting } = useMutation({
		mutationFn: (id: number) => deleteTransactionData(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["transaction-get"] });
			toast.success("Lançamento excluído");
			setDeleteOpen(false);
			setDeletingTransaction(undefined);
		},
		onError: () => {
			toast.error("Não foi possível excluir o lançamento");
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
		data: transactions,
		columns,
		state: { sorting },
		onSortingChange: setSorting,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
	});

	return (
		<div className="flex flex-col gap-3">
			<div className="surface-ticket overflow-hidden rounded-[1.35rem]">
				<div className="flex items-center justify-between gap-3 border-b border-dashed border-[oklch(0.2_0.03_250/0.12)] bg-[var(--night)] px-5 py-3.5 text-on-dark">
					<p className="text-[13px] font-medium">
						{isLoading ? (
							"Carregando lançamentos…"
						) : (
							<>
								<span className="font-mono-num font-bold text-[var(--lime)]">
									{transactions.length}
								</span>{" "}
								<span className="text-on-dark-muted">
									{transactions.length === 1
										? "lançamento listado"
										: "lançamentos listados"}
								</span>
							</>
						)}
					</p>
					<p className="hidden text-[11px] font-medium text-on-dark-muted sm:block">
						Ordenação pelo cabeçalho da coluna
					</p>
				</div>

				<div className="overflow-x-auto">
					<Table>
						<TableHeader>
							{table.getHeaderGroups().map((headerGroup) => (
								<TableRow
									key={headerGroup.id}
									className="border-[oklch(0.2_0.03_250/0.08)] hover:bg-transparent"
								>
									{headerGroup.headers.map((header) => (
										<TableHead
											key={header.id}
											style={{ width: header.getSize() }}
											className="h-12 bg-[oklch(0.96_0.015_95)] px-5"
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
								<TableRow className="hover:bg-transparent">
									<TableCell
										colSpan={columns.length}
										className="h-32 px-5 text-center text-sm text-muted-foreground"
									>
										Carregando histórico…
									</TableCell>
								</TableRow>
							) : table.getRowModel().rows.length === 0 ? (
								<TableRow className="hover:bg-transparent">
									<TableCell
										colSpan={columns.length}
										className="h-40 px-5 text-center"
									>
										<p className="font-display text-lg font-semibold text-ink">
											Nenhum lançamento encontrado
										</p>
										<p className="mt-1 text-[13px] text-muted-foreground">
											Ajuste os filtros ou registre um novo movimento no
											formulário.
										</p>
									</TableCell>
								</TableRow>
							) : (
								table.getRowModel().rows.map((row, i) => (
									<TableRow
										key={row.id}
										className={`group/row border-[oklch(0.2_0.03_250/0.06)] transition-colors hover:bg-[oklch(0.96_0.03_125/0.35)] ${
											isDeleting ? "opacity-60" : ""
										} ${i % 2 === 1 ? "bg-[oklch(0.98_0.01_95)]" : ""}`}
									>
										{row.getVisibleCells().map((cell) => (
											<TableCell key={cell.id} className="px-5 py-4">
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
