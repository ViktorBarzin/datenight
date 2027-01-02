import { expect, test } from "@playwright/test";

import { app } from "../src/app.config";
import {
	addUser,
	call,
	collectErrors,
	saveIdeaVia,
	signedInPage,
} from "./fixtures";

test("a signed-out visitor sees the home page with a sign-in link", async ({
	page,
}) => {
	const errors = collectErrors(page);
	await addUser("newcomer@example.com", [app.usersGroup]);
	await call("/login-as", { username: "newcomer@example.com" });
	const home = await page.goto("/");
	expect(home?.status()).toBe(200);
	await expect(
		page.getByRole("heading", { name: app.displayName }),
	).toBeVisible();
	const signIn = page.getByRole("link", { name: "Sign in" });
	await expect(signIn).toHaveAttribute("href", "/api/auth/start?return=%2F");
	await signIn.click();
	await expect(page.getByTestId("username")).toHaveText("newcomer@example.com");
	expect(errors).toEqual([]);
});

test("a member signs in through the provider, sees this week and saves an idea", async ({
	browser,
}) => {
	await addUser("member@example.com", [app.usersGroup]);
	const page = await signedInPage(browser, "member@example.com");
	const errors = collectErrors(page);
	await expect(page.getByTestId("username")).toHaveText("member@example.com");
	await expect(page.getByTestId("home")).toBeVisible();
	await page.getByRole("link", { name: "Ideas" }).click();
	await expect(page.getByTestId("ideas")).toBeVisible();
	await saveIdeaVia(page, "hello");
	await expect(page.getByTestId("ideas")).toContainText("hello");
	await page.getByRole("link", { name: "History" }).click();
	await expect(
		page.getByRole("heading", { name: /Were these dates/ }),
	).toBeVisible();
	expect(errors).toEqual([]);
});

test("a non-member waits on /pending until an admin approves", async ({
	browser,
}) => {
	await addUser("asker@example.com", []);
	const asker = await signedInPage(browser, "asker@example.com");
	await expect(asker).toHaveURL(/\/pending$/);
	await expect(asker.getByTestId("access-pending")).toContainText(
		"asker@example.com",
	);

	await addUser("boss@example.com", [app.adminsGroup]);
	const boss = await signedInPage(
		browser,
		"boss@example.com",
		"/admin/requests",
	);
	const request = boss
		.getByTestId("access-request")
		.filter({ hasText: "asker@example.com" });
	await expect(request).toBeVisible();
	await request.getByRole("button", { name: "Approve" }).click();
	await expect(
		boss.getByTestId("access-request").filter({ hasText: "asker@example.com" }),
	).toHaveCount(0);

	await asker.getByRole("button", { name: "Check again" }).click();
	await expect(asker.getByTestId("access-granted")).toBeVisible();
	await asker.getByRole("link", { name: `Open ${app.displayName}` }).click();
	await expect(asker.getByTestId("username")).toHaveText("asker@example.com");
});

test("the approval page refuses a member who is not an admin", async ({
	browser,
}) => {
	await addUser("plain@example.com", [app.usersGroup]);
	const page = await signedInPage(
		browser,
		"plain@example.com",
		"/admin/requests",
	);
	await expect(page.getByRole("alert")).toContainText("admins only");
});

test("an admin on a phone reaches the admin page through the More tab", async ({
	browser,
}) => {
	await addUser("phone-boss@example.com", [app.adminsGroup]);
	const page = await signedInPage(browser, "phone-boss@example.com");
	await page.setViewportSize({ width: 390, height: 844 });
	const tabs = page.getByRole("navigation", { name: "Main" });
	await tabs.getByRole("button", { name: "More" }).click();
	await page.getByRole("dialog").getByRole("link", { name: "Admin" }).click();
	await expect(page).toHaveURL(/\/admin$/);
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await expect(tabs.getByRole("button", { name: "More" })).toHaveAttribute(
		"aria-current",
		"page",
	);
});
