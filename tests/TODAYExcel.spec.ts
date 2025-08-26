import { test, expect } from "@playwright/test";
import { credentials } from "../fixtures/credentials";
import { getTodayFormatted } from "../commands/dateHelper";

test.describe("Excel Online - TODAY() Function", () => {
  test("should return the correct system date", async ({ page }) => {
    await page.goto("https://docs.google.com/spreadsheets/d/1W7-Sf0eHz3YJOgWupBu0zXgRfZTVH0zhsBG2im8wMFE/edit?usp=sharing");
    
    // Login
    await page.getByRole("textbox", { name: "Email" }).fill(credentials.username);
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill(credentials.password);
    await page.getByRole("button", { name: "Sign in" }).click();

    // Navigate to Excel Online
    await page.getByRole("link", { name: "Excel" }).click();
    await page.getByRole("button", { name: "New blank workbook" }).click();*/

    // Insert TODAY() formula
    await page.locator("A1").click();
    await page.keyboard.type("=TODAY()");
    await page.keyboard.press("Enter");

    // Wait for formula evaluation
    await page.waitForTimeout(2000);

    // Get cell value
    const cellValue = await page.locator("A1").innerText();

    // Compare with system date
    expect(cellValue).toBe(getTodayFormatted());
  });
});