import { Badge, Card } from "@viktorbarzin/ui";

import { CATEGORY_LABELS, isCategory } from "#/domain/types";
import type { IdeaView } from "#/server/week.server";
import { Gallery } from "./gallery";
import { CATEGORY_TINT, pounds } from "./page";

/** One Idea, as the Shortlist and the Ideas page show it. */
export function IdeaCard({
	idea,
	index,
	children,
}: {
	idea: IdeaView;
	index?: number;
	children?: React.ReactNode;
}) {
	const label = isCategory(idea.category)
		? CATEGORY_LABELS[idea.category]
		: idea.category;
	return (
		<Card className="gap-2 p-4" data-testid="idea">
			<Gallery photos={idea.photos} title={idea.title} />
			<div className="flex flex-wrap items-center gap-2 text-xs">
				{index !== undefined ? (
					<span className="flex size-6 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
						{index}
					</span>
				) : null}
				<Badge variant="secondary" className={CATEGORY_TINT[idea.category]}>
					{label}
				</Badge>
				{idea.splurge ? <Badge variant="outline">Splurge</Badge> : null}
				{idea.saved ? <Badge variant="secondary">Saved by you</Badge> : null}
				<span className="ml-auto text-muted-foreground">
					{pounds(idea.priceGbp)}
				</span>
			</div>
			<h3 className="font-heading text-lg leading-snug font-semibold">
				{idea.title}
			</h3>
			<p className="text-sm text-muted-foreground">
				{idea.venue}
				{idea.area ? ` · ${idea.area}` : ""}
				{idea.activityKind ? ` · ${idea.activityKind}` : ""}
				{idea.endsOn ? ` · until ${idea.endsOn}` : ""}
			</p>
			{idea.why ? (
				<p className="text-sm">{idea.why}</p>
			) : idea.description ? (
				<p className="text-sm">{idea.description}</p>
			) : null}
			<div className="flex flex-wrap items-center gap-3 text-sm">
				{idea.bookingUrl || idea.url ? (
					<a
						className="text-primary underline underline-offset-4"
						href={idea.bookingUrl || idea.url}
						target="_blank"
						rel="noreferrer"
					>
						Open
					</a>
				) : null}
				{children}
			</div>
		</Card>
	);
}
