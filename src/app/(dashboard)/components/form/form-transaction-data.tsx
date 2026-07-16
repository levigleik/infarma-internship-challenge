"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
	postTransactionData,
	putTransactionData,
} from "@/app/(dashboard)/functions/api-transaction-functions";
import type {
	TransactionData,
	TransactionForm,
} from "@/app/(dashboard)/types/types-transaction";
import {
	TransactionFormSchema,
	TransactionPayloadSchema,
} from "@/app/(dashboard)/validation/validation-transaction";
import { FormFieldNumber } from "@/components/form/form-field-number";
import { FormFieldSelect } from "@/components/form/form-field-select";
import { FormFieldText } from "@/components/form/form-field-text";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

const typeOptions = [
	{ value: "IN", label: "Entrada" },
	{ value: "OUT", label: "Saída" },
];

interface FormTransactionDataProps {
	editingTransaction?: TransactionData;
	onSuccess?: () => void;
}

export function FormTransactionData({
	editingTransaction,
	onSuccess,
}: FormTransactionDataProps) {
	const queryClient = useQueryClient();
	const isEditing = Boolean(editingTransaction);

	const form = useForm<TransactionForm>({
		resolver: zodResolver(TransactionFormSchema),
		defaultValues: {
			type: editingTransaction?.type ?? "IN",
			amount: editingTransaction?.amount,
			description: editingTransaction?.description ?? "",
		},
	});

	const { mutateAsync, isPending } = useMutation({
		mutationFn: async (data: TransactionForm) => {
			const payload = TransactionPayloadSchema.parse(data);
			if (editingTransaction) {
				return putTransactionData(payload, editingTransaction.id);
			}
			return postTransactionData(payload);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["transaction-get"] });
			toast.success(
				isEditing ? "Lançamento atualizado" : "Lançamento registrado",
			);
			form.reset({ type: "IN", amount: undefined, description: "" });
			onSuccess?.();
		},
		onError: () => {
			toast.error("Não foi possível salvar o lançamento");
		},
	});

	return (
		<form
			id="transaction-form"
			autoComplete="off"
			onSubmit={form.handleSubmit((data) => mutateAsync(data))}
			className="flex flex-1 flex-col gap-6"
		>
			<FieldGroup className="gap-5">
				<div className="grid gap-5 sm:grid-cols-2">
					<FormFieldSelect
						control={form.control}
						name="type"
						label="Tipo"
						options={typeOptions}
						placeholder="Selecione o tipo"
						disabled={isPending}
					/>
					<FormFieldNumber
						control={form.control}
						name="amount"
						label="Valor (R$)"
						placeholder="0,00"
						min={0.01}
						step={0.01}
						disabled={isPending}
					/>
				</div>
				<FormFieldText
					control={form.control}
					name="description"
					label="Descrição"
					placeholder="Ex.: frete, estoque, recebimento de cliente"
					disabled={isPending}
				/>
			</FieldGroup>

			<div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[oklch(0.2_0.03_250/0.12)] pt-5">
				<p className="max-w-[16rem] text-[12px] leading-snug text-muted-foreground">
					{isEditing
						? `Editando lançamento #${editingTransaction?.id}`
						: "Campos obrigatórios com validação automática"}
				</p>
				<Button
					type="submit"
					disabled={isPending}
					className="min-w-[10rem] rounded-full bg-[var(--night)] px-6 font-semibold text-white shadow-[0_8px_24px_-8px_oklch(0.18_0.03_250/0.55)] hover:bg-[var(--night)]/90 hover:text-white"
				>
					{isPending
						? "Salvando…"
						: isEditing
							? "Salvar alterações"
							: "Registrar lançamento"}
				</Button>
			</div>
		</form>
	);
}
