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
			toast.success(isEditing ? "Transação atualizada" : "Transação criada");
			form.reset({ type: "IN", amount: undefined, description: "" });
			onSuccess?.();
		},
		onError: () => {
			toast.error("Não foi possível salvar a transação");
		},
	});

	return (
		<form
			id="transaction-form"
			autoComplete="off"
			onSubmit={form.handleSubmit((data) => mutateAsync(data))}
			className="flex flex-col gap-5"
		>
			<FieldGroup className="gap-4">
				<div className="grid gap-4 sm:grid-cols-2">
					<FormFieldSelect
						control={form.control}
						name="type"
						label="Tipo"
						options={typeOptions}
						placeholder="Selecione"
						disabled={isPending}
					/>
					<FormFieldNumber
						control={form.control}
						name="amount"
						label="Valor"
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
					placeholder="Ex.: compra de estoque, frete, venda..."
					disabled={isPending}
				/>
			</FieldGroup>

			<div className="flex items-center justify-between gap-3 border-t border-border/70 pt-4">
				<p className="text-xs text-muted-foreground">
					{isEditing ? `Editando #${editingTransaction?.id}` : "Lançamento rápido"}
				</p>
				<Button type="submit" disabled={isPending} className="min-w-28">
					{isPending ? "Salvando..." : isEditing ? "Atualizar" : "Registrar"}
				</Button>
			</div>
		</form>
	);
}
