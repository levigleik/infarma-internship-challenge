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
			<DialogContent className="sm:max-w-lg">
				<DialogHeader>
					<DialogTitle>Editar transação</DialogTitle>
					<DialogDescription>
						{transaction
							? `Atualize os dados do lançamento #${transaction.id}.`
							: "Atualize os dados do lançamento."}
					</DialogDescription>
				</DialogHeader>

				{transaction ? (
					<FormTransactionData
						key={transaction.id}
						editingTransaction={transaction}
						onSuccess={() => onOpenChange(false)}
					/>
				) : null}
			</DialogContent>
		</Dialog>
	);
}
