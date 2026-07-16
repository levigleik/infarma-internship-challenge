import {
	Controller,
	type Control,
	type FieldValues,
	type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Option = {
	value: string;
	label: string;
};

type FormFieldSelectProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	options: Option[];
	disabled?: boolean;
	className?: string;
};

export function FormFieldSelect<T extends FieldValues>({
	control,
	name,
	label,
	placeholder = "Selecione...",
	disabled,
	options,
	className,
}: FormFieldSelectProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid} className={cn(className)}>
					{label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
					<Select
						value={field.value}
						disabled={disabled}
						items={options}
						onValueChange={(value) => {
							if (value == null) return;
							field.onChange(value);
						}}
					>
						<SelectTrigger
							id={field.name}
							disabled={disabled}
							aria-invalid={fieldState.invalid}
							className="h-10 w-full"
						>
							<SelectValue placeholder={placeholder} />
						</SelectTrigger>
						<SelectContent align="start" alignItemWithTrigger={false}>
							{options.map((opt) => (
								<SelectItem key={opt.value} value={opt.value}>
									{opt.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	);
}
