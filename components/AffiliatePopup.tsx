type AffiliatePopupProps = {
  affiliateUrl: string;
  onClose: () => void;
  onAffiliateClick?: () => void;
};

function openAffiliateLink(
  affiliateUrl: string,
  onAffiliateClick?: () => void,
): void {
  onAffiliateClick?.();
  window.open(affiliateUrl, "_blank", "noopener,noreferrer");
}

export default function AffiliatePopup({
  affiliateUrl,
  onClose,
  onAffiliateClick,
}: AffiliatePopupProps) {
  const handleOpen = () => openAffiliateLink(affiliateUrl, onAffiliateClick);

  return (
    <div
      data-testid="affiliate-popup"
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      onClick={handleOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
    >
      <div
        data-testid="affiliate-popup-panel"
        data-affiliate-url={affiliateUrl}
        className="relative w-full max-w-sm cursor-pointer rounded-2xl bg-white p-6 text-center shadow-xl sm:p-8"
        onClick={(event) => {
          event.stopPropagation();
          handleOpen();
        }}
        onKeyDown={(event) => event.stopPropagation()}
        role="presentation"
      >
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-2xl leading-none text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label="Đóng popup"
        >
          ×
        </button>

        <h2
          id="popup-title"
          className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl"
        >
          Nhận ưu đãi Shopee
        </h2>

        <p className="mb-6 text-base text-gray-600">
          Chạm bất kỳ đâu trên popup để xem giá giảm hôm nay
        </p>

        <span
          data-testid="affiliate-cta"
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-base font-semibold text-white"
        >
          Mở Shopee
        </span>
      </div>
    </div>
  );
}
