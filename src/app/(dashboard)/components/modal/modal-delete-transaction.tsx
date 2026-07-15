"use client";

import { formatBRL } from "@/lib/utils";
import type { TransactionData } from "@/app/(dashboard)/types/types-transaction";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

type ModalDeleteTransactionProps = {
	transaction?: TransactionData;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: () => void;
	isPending?: boolean;
};

export function ModalDeleteTransaction({
	transaction,
	open,
	onOpenChange,
	onConfirm,
	isPending = false,
}: ModalDeleteTransactionProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md" showCloseButton={!isPending}>
				<DialogHeader>
					<DialogTitle>Excluir transação</DialogTitle>
					<DialogDescription>
						Essa ação não pode ser desfeita. Confirme se deseja remover o
						lançamento permanentemente.
					</DialogDescription>
				</DialogHeader>

				{transaction ? (
					<div className="rounded-xl border bg-muted/40 px-4 py-3 text-sm">
						<div className="flex items-center justify-between gap-3">
							<span className="font-medium text-foreground">
								{transaction.description}
							</span>
							<span
								className={
									transaction.type === "OUT"
										? "font-medium tabular-nums text-rose-600"
										: "font-medium tabular-nums text-emerald-600"
								}
							>
								{formatBRL(transaction.amount)}
							</span>
						</div>
						<p className="mt-1 text-xs text-muted-foreground">
							#{transaction.id} · {transaction.type === "IN" ? "Entrada" : "Saída"}
						</p>
					</div>
				) : null}

				<DialogFooter className="gap-2 border-t-0 bg-transparent sm:justify-end">
					<Button
						type="button"
						variant="outline"
						disabled={isPending}
						onClick={() => onOpenChange(false)}
					>
						Cancelar
					</Button>
					<Button
						type="button"
						variant="destructive"
						disabled={isPending || !transaction}
						onClick={onConfirm}
					>
						{isPending ? "Excluindo..." : "Excluir"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
