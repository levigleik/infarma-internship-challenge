"use client";

import type { TransactionData } from "@/app/(dashboard)/types/types-transaction";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { FormTransactionData } from "../form/form-transaction-data";

type ModalEditTransactionProps = {
	transaction?: TransactionData;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function ModalEditTransaction({
	transaction,
	open,
	onOpenChange,
}: ModalEditTransactionProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="gap-0 overflow-hidden rounded-[1.35rem] border-0 p-0 shadow-[0_24px_64px_-20px_oklch(0.18_0.03_250/0.45)] sm:max-w-lg">
				<DialogHeader className="border-b border-dashed border-[oklch(0.2_0.03_250/0.12)] bg-[var(--night)] px-6 py-5 text-left">
					<p className="text-[10px] font-bold tracking-[0.18em] text-[var(--lime)] uppercase">
						Edição
					</p>
					<DialogTitle className="font-display mt-1 text-xl font-semibold tracking-tight text-on-dark">
						Editar lançamento
					</DialogTitle>
					<DialogDescription className="text-[13px] font-medium text-on-dark-muted">
						{transaction
							? `Altere os dados do lançamento #${transaction.id} e salve as mudanças.`
							: "Altere os dados e salve as mudanças."}
					</DialogDescription>
				</DialogHeader>

				<div className="bg-[var(--paper)] px-6 py-5">
					{transaction ? (
						<FormTransactionData
							key={transaction.id}
							editingTransaction={transaction}
							onSuccess={() => onOpenChange(false)}
						/>
					) : null}
				</div>
			</DialogContent>
		</Dialog>
	);
}
