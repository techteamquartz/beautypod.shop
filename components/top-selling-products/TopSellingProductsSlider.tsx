"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "@/styles/top-selling-products.css";
import GenuineProductBadge from "@/components/cards/product-card/GenuineProductBadge";

type TopProduct = {
  _id: string;
  name: string;
  retailPrice: number;
  discount?: { value?: number };
  images?: { url?: string }[];
  shopifyUrl: string;
};

const TopSellingProductsSlider = () => {
  const [products, setProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch("/api/top-selling-sheet");
        if (!res.ok) throw new Error("Failed to load top selling");
        const json = await res.json();
        if (!cancelled) {
          setProducts(Array.isArray(json?.products) ? json.products : []);
        }
      } catch {
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const calculateDiscount = (
    originalPrice: number,
    discount: number
  ): number => {
    if (isNaN(originalPrice) || isNaN(discount)) {
      return originalPrice;
    }
    const discountAmount = (discount / 100) * originalPrice;
    return Number((originalPrice - discountAmount).toFixed(0));
  };

  return (
    <section className="w-full py-12 md:py-16 bg-white overflow-hidden">
      <div className="container-fluid px-0">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl font-base text-[#2b614f] mb-3">
            Top Selling Products
          </h2>
          <p className="text-gray-600">
            Your skin deserves a night of luxury—restore, repair, and renew as
            you rest.
          </p>
        </div>

        <div className="top-selling-slider relative px-8 md:px-12">
          {loading && (
            <p className="text-center text-gray-500 py-8">Loading products…</p>
          )}

          {!loading && products.length === 0 && (
            <p className="text-center text-gray-500 py-8">
              No products available right now.
            </p>
          )}

          {!loading && products.length > 0 && (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={16}
              slidesPerView={1.2}
              autoplay={{
                delay: 5000,
              }}
              navigation={{
                nextEl: ".top-selling-slider .swiper-button-next",
                prevEl: ".top-selling-slider .swiper-button-prev",
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
              className="top-products-swiper"
            >
              {products.map((product) => {
                const salePrice = calculateDiscount(
                  product.retailPrice,
                  product.discount?.value || 0
                );
                const hasDiscount = salePrice !== product.retailPrice;
                const imageUrl = product?.images?.[0]?.url;

                return (
                  <SwiperSlide key={product._id}>
                    <a
                      href={product?.shopifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="product-card block group no-underline text-inherit"
                    >
                      <div className="product-image-box rounded-lg border border-gray-200 p-2 flex items-center justify-center h-[220px] md:h-[240px] bg-white transition-shadow group-hover:shadow-md overflow-hidden">
                        {imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={imageUrl}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain"
                            loading="lazy"
                          />
                        ) : null}
                      </div>
                      <div className="product-info mt-3 px-1">
                        <h3 className="text-sm h-10 font-medium text-gray-900 mb-1 line-clamp-2 overflow-hidden group-hover:text-[#2b614f]">
                          {product.name}
                        </h3>
                        <GenuineProductBadge />
                        <div className="flex items-center mt-1">
                          {hasDiscount && (
                            <span className="text-gray-500 line-through text-sm mr-2">
                              ₹{product.retailPrice}
                            </span>
                          )}
                          <span className="text-red-600 font-medium">
                            {hasDiscount ? "Now " : ""}₹
                            {hasDiscount ? salePrice : product.retailPrice}
                          </span>
                        </div>
                      </div>
                    </a>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}

          <div className="swiper-button-prev" aria-label="Previous products"></div>
          <div className="swiper-button-next" aria-label="Next products"></div>
        </div>
      </div>
    </section>
  );
};

export default TopSellingProductsSlider;
