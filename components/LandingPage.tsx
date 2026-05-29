"use client";

import { useEffect, useState } from "react";
import AffiliatePopup from "@/components/AffiliatePopup";
import DebugBanner from "@/components/DebugBanner";
import ProductCard from "@/components/ProductCard";
import type { AppConfig } from "@/lib/config";
import { logPopupShown, logTimerStart } from "@/lib/debug";
import { usePopupTimer } from "@/lib/usePopupTimer";

type LandingPageProps = {
  config: AppConfig;
};

export default function LandingPage({ config }: LandingPageProps) {
  const showPopup = usePopupTimer(config.popupDelayMs);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    logTimerStart(config);
  }, [config]);

  useEffect(() => {
    if (showPopup && !dismissed) {
      logPopupShown(config);
    }
  }, [showPopup, dismissed, config]);

  const popupVisible = showPopup && !dismissed;

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 sm:p-5">
        <ProductCard
          title={config.productTitle}
          description={config.productDesc}
          imageSrc={config.productImage}
        />
      </div>

      {popupVisible && (
        <AffiliatePopup
          affiliateUrl={config.affiliateUrl}
          onClose={() => setDismissed(true)}
          onAffiliateClick={() => {
            if (config.debug) {
              console.debug("[affiliate-landing] Affiliate CTA clicked");
            }
          }}
        />
      )}

      {config.debug && (
        <DebugBanner
          delayMs={config.popupDelayMs}
          affiliateUrl={config.affiliateUrl}
        />
      )}
    </>
  );
}
