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

  test("clicking anywhere on popup opens Shopee affiliate link", async ({
    page,
  }) => {
    await page.goto("/");

    const panel = page.getByTestId("affiliate-popup-panel");
    await expect(panel).toBeVisible({ timeout: 8000 });
    await expect(panel).toHaveAttribute(
      "data-affiliate-url",
      "https://example.com/affiliate-e2e",
    );

    const popupPromise = page.waitForEvent("popup");
    await panel.getByRole("heading", { name: "Nhận ưu đãi Shopee" }).click();
    const popup = await popupPromise;
    expect(popup.url()).toBe("https://example.com/affiliate-e2e");
  });

  test("clicking backdrop opens Shopee affiliate link", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("affiliate-popup")).toBeVisible({
      timeout: 8000,
    });

    const popupPromise = page.waitForEvent("popup");
    await page
      .getByTestId("affiliate-popup")
      .click({ position: { x: 10, y: 10 } });
    const popup = await popupPromise;
    expect(popup.url()).toBe("https://example.com/affiliate-e2e");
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
