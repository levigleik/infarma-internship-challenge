import {
	Controller,
	type Control,
	type FieldValues,
	type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type FormFieldTextProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	disabled?: boolean;
	className?: string;
};

export function FormFieldText<T extends FieldValues>({
	control,
	name,
	label,
	placeholder,
	disabled,
	className,
}: FormFieldTextProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid} className={cn(className)}>
					{label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
					<Input
						{...field}
						id={field.name}
						type="text"
						placeholder={placeholder}
						disabled={disabled}
						aria-invalid={fieldState.invalid}
					/>
					{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	);
}
