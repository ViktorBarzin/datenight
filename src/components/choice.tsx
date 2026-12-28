import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@viktorbarzin/ui";
import { CATEGORIES, CATEGORY_LABELS } from "#/domain/types";

export interface ChoiceOption {
	value: string;
	label: string;
}

/** A labelled pick from a short list, drawn with the library's Select. */
export function Choice({
	label,
	value,
	options,
	onChange,
}: {
	label: string;
	value: string;
	options: ChoiceOption[];
	onChange: (value: string) => void;
}) {
	return (
		<Select
			items={options}
			value={value}
			onValueChange={(next) => {
				if (typeof next === "string") onChange(next);
			}}
		>
			<SelectTrigger aria-label={label} className="w-full">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				{options.map((o) => (
					<SelectItem key={o.value} value={o.value}>
						{o.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}

export const CATEGORY_OPTIONS: ChoiceOption[] = CATEGORIES.map((c) => ({
	value: c,
	label: CATEGORY_LABELS[c],
}));

export const RATING_OPTIONS: ChoiceOption[] = [
	{ value: "", label: "No rating" },
	...[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: "★".repeat(n) })),
];
