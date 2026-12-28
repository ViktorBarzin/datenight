import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { Button, buttonVariants, cn, Spinner } from "@viktorbarzin/ui";
import { SignInPage, WaitingPage } from "@viktorbarzin/ui/patterns";
import { useState } from "react";

import { app } from "#/app.config";
import { getAccessStatus, recheckAccess } from "#/server/access.functions";

/**
 * Waiting for approval. On Cloud there is nothing to wait for (the edge
 * decides who gets in), so the page sends people home.
 */
export const Route = createFileRoute("/pending")({
	loader: async () => {
		const status = await getAccessStatus({ data: { returnTo: "/pending" } });
		if (status.cloud) throw redirect({ to: "/" });
		return status;
	},
	component: PendingPage,
});

function PendingPage() {
	const status = Route.useLoaderData();
	const router = useRouter();
	const [checking, setChecking] = useState(false);
	const [stillWaiting, setStillWaiting] = useState(false);

	async function checkAgain() {
		setChecking(true);
		const next = await recheckAccess();
		setChecking(false);
		setStillWaiting(!next.member);
		await router.invalidate();
	}

	if (!status.signedIn)
		return (
			<SignInPage
				appName={app.displayName}
				title={`Welcome to ${app.displayName}`}
				description={`Sign in to use ${app.displayName}.`}
				signInHref={status.signInUrl}
			/>
		);

	if (status.member)
		return (
			<WaitingPage
				appName={app.displayName}
				title="You have access"
				text={
					<span data-testid="access-granted">
						You have access, {status.username}.
					</span>
				}
				action={
					<a
						href="/"
						className={cn(buttonVariants(), "w-full max-md:min-h-11")}
					>
						Open {app.displayName}
					</a>
				}
			/>
		);

	return (
		<WaitingPage
			appName={app.displayName}
			text={
				<span data-testid="access-pending">
					You are signed in as <strong>{status.username}</strong>. Your request
					to use {app.displayName} is waiting for an admin to approve it.
					{status.requestedAt
						? ` Requested ${new Date(status.requestedAt).toLocaleString()}.`
						: null}
				</span>
			}
			signOutHref={status.signOutUrl ?? undefined}
			action={
				<>
					{stillWaiting ? (
						<output className="text-sm text-muted-foreground">
							Not approved yet.
						</output>
					) : null}
					<Button
						onClick={checkAgain}
						disabled={checking}
						className="w-full max-md:min-h-11"
					>
						{checking ? <Spinner /> : null}
						Check again
					</Button>
				</>
			}
		/>
	);
}
