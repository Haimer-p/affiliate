"use client";

import Image from "next/image";

type ProductCardProps = {
  title: string;
  description: string;
  imageSrc: string;
};

export default function ProductCard({
  title,
  description,
  imageSrc,
}: ProductCardProps) {
  return (
    <div
      data-testid="product-card"
      className="w-full max-w-xl rounded-2xl bg-white p-6 text-center shadow-lg sm:p-8"
    >
      <div className="relative mx-auto mb-5 aspect-square w-full max-w-sm overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 400px"
          priority
        />
      </div>

      <h1 className="mb-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
        {title}
      </h1>

      <p className="mb-6 text-base leading-relaxed text-gray-600 sm:text-lg">
        {description}
      </p>

      <button
        type="button"
        className="min-h-[44px] w-full rounded-xl bg-orange-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600 sm:w-auto"
        onClick={() => {
          document
            .getElementById("product-details")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Xem chi tiết
      </button>

      <p
        id="product-details"
        className="mt-6 text-sm leading-relaxed text-gray-500"
      >
        Ưu đãi có thể thay đổi theo thời gian. Popup sẽ hiện sau vài giây để bạn
        nhận link deal Shopee.
      </p>
    </div>
  );
}
