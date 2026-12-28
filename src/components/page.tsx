import { PageHeader } from "@viktorbarzin/ui/shell";
import type { ReactNode } from "react";

/** One signed-in page inside the App shell: its title, then its sections. */
export function Page({
	title,
	actions,
	children,
}: {
	title: ReactNode;
	actions?: ReactNode;
	children: ReactNode;
}) {
	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col">
			<PageHeader title={title} actions={actions} />
			<div className="flex flex-col gap-8 p-4 md:p-6">{children}</div>
		</div>
	);
}

export function Section({
	title,
	children,
	action,
}: {
	title: string;
	children: ReactNode;
	action?: ReactNode;
}) {
	return (
		<section className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-3">
				<h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
					{title}
				</h2>
				{action}
			</div>
			{children}
		</section>
	);
}

/** Each category's tint, from the colours in src/theme.css. */
export const CATEGORY_TINT: Record<string, string> = {
	shows: "bg-category-shows text-category-shows-foreground",
	food: "bg-category-food text-category-food-foreground",
	classes: "bg-category-classes text-category-classes-foreground",
	active: "bg-category-active text-category-active-foreground",
};

export function pounds(price: number | null): string {
	return price === null ? "price unknown" : `£${price} for two`;
}

export function longDate(day: string): string {
	return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", {
		weekday: "long",
		day: "numeric",
		month: "long",
		timeZone: "UTC",
	});
}
