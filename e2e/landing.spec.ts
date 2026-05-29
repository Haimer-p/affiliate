import { expect, test } from "@playwright/test";

test.describe("Landing page", () => {
  test("shows product card without popup initially", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("product-card")).toBeVisible();
    await expect(page.getByTestId("affiliate-popup")).toHaveCount(0);
  });

  test("shows popup after delay", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("affiliate-popup")).toBeVisible({
      timeout: 8000,
    });
  });

  test("affiliate CTA has correct href and rel", async ({ page }) => {
    await page.goto("/");

    const cta = page.getByTestId("affiliate-cta");
    await expect(cta).toBeVisible({ timeout: 8000 });

    await expect(cta).toHaveAttribute(
      "href",
      "https://s.shopee.vn/e2e-test-link",
    );
    await expect(cta).toHaveAttribute("rel", "noopener noreferrer");
    await expect(cta).toHaveAttribute("target", "_blank");
  });

  test("popup can be dismissed", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("affiliate-popup")).toBeVisible({
      timeout: 8000,
    });

    await page.getByRole("button", { name: "Đóng popup" }).click();
    await expect(page.getByTestId("affiliate-popup")).toHaveCount(0);
  });

  test("mobile viewport has tappable CTA without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const cta = page.getByTestId("affiliate-cta");
    await expect(cta).toBeVisible({ timeout: 8000 });

    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });
});
