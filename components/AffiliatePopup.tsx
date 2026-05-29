type AffiliatePopupProps = {
  affiliateUrl: string;
  onClose: () => void;
  onAffiliateClick?: () => void;
};

export default function AffiliatePopup({
  affiliateUrl,
  onClose,
  onAffiliateClick,
}: AffiliatePopupProps) {
  return (
    <div
      data-testid="affiliate-popup"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none text-gray-400 hover:bg-gray-100 hover:text-gray-600"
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
          Click bên dưới để xem giá giảm hôm nay
        </p>

        <a
          data-testid="affiliate-cta"
          href={affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onAffiliateClick}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Mở Shopee
        </a>
      </div>
    </div>
  );
}
