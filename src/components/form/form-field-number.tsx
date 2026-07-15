import {
	Controller,
	type Control,
	type FieldValues,
	type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type FormFieldNumberProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	disabled?: boolean;
	className?: string;
	min?: number;
	step?: string | number;
};

export function FormFieldNumber<T extends FieldValues>({
	control,
	name,
	label,
	placeholder,
	disabled,
	className,
	min,
	step,
}: FormFieldNumberProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid} className={cn("w-full", className)}>
					{label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
					<Input
						id={field.name}
						type="number"
						placeholder={placeholder}
						disabled={disabled}
						min={min}
						step={step}
						value={field.value ?? ""}
						aria-invalid={fieldState.invalid}
						onChange={(e) => {
							field.onChange(
								e.target.value === "" ? "" : Number(e.target.value),
							);
						}}
						onBlur={field.onBlur}
						name={field.name}
						ref={field.ref}
					/>
					{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	);
}
