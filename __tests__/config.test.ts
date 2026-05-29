import { describe, expect, it } from "vitest";
import { getConfig, validateHttpsUrl } from "@/lib/config";

describe("validateHttpsUrl", () => {
  it("accepts valid https URLs", () => {
    expect(validateHttpsUrl("https://s.shopee.vn/abc123", "test")).toBe(
      "https://s.shopee.vn/abc123",
    );
  });

  it("rejects http URLs", () => {
    expect(() =>
      validateHttpsUrl("http://s.shopee.vn/abc", "test"),
    ).toThrow("must use https://");
  });

  it("rejects invalid URLs", () => {
    expect(() => validateHttpsUrl("not-a-url", "test")).toThrow(
      "not a valid URL",
    );
  });
});

describe("getConfig", () => {
  it("reads env values", () => {
    const config = getConfig({
      NEXT_PUBLIC_AFFILIATE_URL: "https://shope.ee/test-link",
      NEXT_PUBLIC_POPUP_DELAY_MS: "3000",
      NEXT_PUBLIC_DEBUG: "true",
      NEXT_PUBLIC_PRODUCT_TITLE: "Test Product",
    });

    expect(config.affiliateUrl).toBe("https://shope.ee/test-link");
    expect(config.popupDelayMs).toBe(3000);
    expect(config.debug).toBe(true);
    expect(config.productTitle).toBe("Test Product");
  });

  it("falls back for invalid delay", () => {
    const config = getConfig({
      NEXT_PUBLIC_POPUP_DELAY_MS: "invalid",
    });

    expect(config.popupDelayMs).toBe(5000);
  });

  it("uses default affiliate URL when env is missing", () => {
    const config = getConfig({});

    expect(config.affiliateUrl).toContain("https://");
  });
});
