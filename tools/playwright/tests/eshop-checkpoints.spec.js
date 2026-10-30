import { test, expect } from "@playwright/test";

const baseURL = process.env.ESHOP_URL ?? "http://localhost:5173";

test("PASS: successful login checks UI state, URL, title, and greeting", async ({
  page,
}) => {
  await page.goto(`${baseURL}/login`);
  const signIn = page.getByRole("button", { name: "Sign In" });
  await expect(signIn).toBeEnabled();
  await expect(page.locator("input").nth(0)).toBeVisible();
  await expect(page.locator(".bg-red-100")).toBeHidden();
  await page.locator("input").nth(0).fill("test@eshop.com");
  await page.locator("input").nth(1).fill("Test1234!");
  await signIn.click();

  await expect(page).toHaveURL(`${baseURL}/`);
  await expect(page).toHaveTitle("frontend-web");
  await expect(page.getByText("Chào, Test User")).toBeVisible();
});

test("PASS: incorrect password shows the expected error", async ({ page }) => {
  await page.goto(`${baseURL}/login`);
  await page.locator("input").nth(0).fill("admin@eshop.com");
  await page.locator("input").nth(1).fill("WrongPass456!");
  await page.getByRole("button", { name: "Sign In" }).click();
  const error = page.locator(".bg-red-100");
  await expect(error).toBeVisible();
  await expect(error).toHaveText("Expected message not present.");
  await expect(page).toHaveURL(`${baseURL}/login`);
});
