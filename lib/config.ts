export type AppConfig = {
  affiliateUrl: string;
  popupDelayMs: number;
  debug: boolean;
  productTitle: string;
  productDesc: string;
  productImage: string;
  siteTitle: string;
  siteDescription: string;
};

const DEFAULT_AFFILIATE_URL = "https://s.shopee.vn/example";
const DEFAULT_POPUP_DELAY_MS = 5000;

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) return fallback;
  return parsed;
}

function parseBoolean(value: string | undefined): boolean {
  return value === "true" || value === "1";
}

export function validateHttpsUrl(url: string, fieldName: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`${fieldName} is not a valid URL: ${url}`);
  }

  if (parsed.protocol !== "https:") {
    throw new Error(`${fieldName} must use https://`);
  }

  return parsed.toString();
}

export function getConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const affiliateUrl = validateHttpsUrl(
    env.NEXT_PUBLIC_AFFILIATE_URL?.trim() || DEFAULT_AFFILIATE_URL,
    "NEXT_PUBLIC_AFFILIATE_URL",
  );

  if (
    process.env.NODE_ENV === "production" &&
    !env.NEXT_PUBLIC_AFFILIATE_URL?.trim()
  ) {
    console.warn(
      "[config] NEXT_PUBLIC_AFFILIATE_URL is not set in production. Using placeholder URL.",
    );
  }

  return {
    affiliateUrl,
    popupDelayMs: parsePositiveInt(
      env.NEXT_PUBLIC_POPUP_DELAY_MS,
      DEFAULT_POPUP_DELAY_MS,
    ),
    debug: parseBoolean(env.NEXT_PUBLIC_DEBUG),
    productTitle:
      env.NEXT_PUBLIC_PRODUCT_TITLE?.trim() || "Tai nghe gaming giảm 50%",
    productDesc:
      env.NEXT_PUBLIC_PRODUCT_DESC?.trim() ||
      "Deal hot hôm nay trên Shopee",
    productImage: env.NEXT_PUBLIC_PRODUCT_IMAGE?.trim() || "/images/product.svg",
    siteTitle: env.NEXT_PUBLIC_SITE_TITLE?.trim() || "Deal Shopee Hôm Nay",
    siteDescription:
      env.NEXT_PUBLIC_SITE_DESCRIPTION?.trim() ||
      "Săn deal Shopee giá tốt hôm nay",
  };
}

export const siteConfig = getConfig();
