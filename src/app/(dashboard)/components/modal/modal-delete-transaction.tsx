"use client";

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
import { formatBRL } from "@/lib/utils";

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
			<DialogContent
				className="gap-0 overflow-hidden rounded-[1.35rem] border-0 p-0 shadow-[0_24px_64px_-20px_oklch(0.5_0.18_28/0.4)] sm:max-w-md"
				showCloseButton={!isPending}
			>
				<DialogHeader className="border-b border-white/20 bg-[oklch(0.42_0.14_28)] px-6 py-5 text-left text-white">
					<p className="text-[10px] font-bold tracking-[0.18em] text-white uppercase">
						Exclusão
					</p>
					<DialogTitle className="font-display mt-1 text-xl font-semibold tracking-tight text-white">
						Excluir lançamento?
					</DialogTitle>
					<DialogDescription className="text-[13px] font-medium text-white">
						Esta ação não pode ser desfeita. O registro será removido do
						histórico e os totais serão recalculados.
					</DialogDescription>
				</DialogHeader>

				{transaction ? (
					<div className="bg-[var(--paper)] px-6 py-5">
						<div className="rounded-2xl border border-dashed border-[oklch(0.2_0.03_250/0.15)] bg-[oklch(0.97_0.015_95)] px-4 py-4">
							<div className="flex items-start justify-between gap-3">
								<div className="min-w-0">
									<p className="truncate text-[15px] font-semibold text-ink">
										{transaction.description}
									</p>
									<p className="mt-1 text-[12px] text-muted-foreground">
										<span className="font-mono-num">#{transaction.id}</span>
										{" · "}
										{transaction.type === "IN" ? "Entrada" : "Saída"}
									</p>
								</div>
								<span
									className={`font-mono-num shrink-0 text-[15px] font-bold ${
										transaction.type === "OUT"
											? "text-[var(--coral)]"
											: "text-[var(--in)]"
									}`}
								>
									{formatBRL(transaction.amount)}
								</span>
							</div>
						</div>
					</div>
				) : null}

				{/* m-0 cancela -mx-4/-mb-4 do DialogFooter (quebra com Content p-0) */}
				<DialogFooter className="m-0 mx-0 mb-0 gap-2 rounded-b-[1.35rem] border-t border-[oklch(0.2_0.03_250/0.08)] bg-[oklch(0.96_0.015_95)] px-6 py-5 sm:justify-end">
					<Button
						type="button"
						variant="outline"
						className="rounded-full"
						disabled={isPending}
						onClick={() => onOpenChange(false)}
					>
						Cancelar
					</Button>
					<Button
						type="button"
						className="rounded-full bg-[var(--coral)] font-semibold text-white hover:bg-[var(--coral)]/90"
						disabled={isPending || !transaction}
						onClick={onConfirm}
					>
						{isPending ? "Excluindo…" : "Excluir"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
