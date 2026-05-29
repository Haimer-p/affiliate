import { maskUrl } from "@/lib/debug";

type DebugBannerProps = {
  delayMs: number;
  affiliateUrl: string;
};

export default function DebugBanner({
  delayMs,
  affiliateUrl,
}: DebugBannerProps) {
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div
      data-testid="debug-banner"
      className="fixed bottom-0 left-0 right-0 z-[60] bg-amber-400 px-3 py-2 text-center text-xs font-mono text-amber-950"
    >
      DEBUG | delay={delayMs}ms | affiliate={maskUrl(affiliateUrl)}
    </div>
  );
}
