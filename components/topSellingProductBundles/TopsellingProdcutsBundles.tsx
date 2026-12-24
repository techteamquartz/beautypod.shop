"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "@/styles/top-selling-bundles.css";
import { kitBundles } from "@/utils/kits";
import { shopfyLink } from "@/utils/constants";

const TopsellingProdcutsBundles = () => {
  // Kits appear by themselves once they are published on the shop.
  const [liveKits, setLiveKits] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/kits")
      .then((res) => (res.ok ? res.json() : { live: [] }))
      .then((json) => setLiveKits(json?.live ?? []))
      .catch(() => setLiveKits([]));
  }, []);

  const kits = kitBundles.filter((kit) => liveKits.includes(kit.id));
  if (!kits.length) return null;

  return (
    <section className="w-full py-12 md:py-16 bg-white overflow-hidden">
      <div className="container-fluid px-0">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl font-base text-[#2b614f] mb-3">
            Top Selling Product Bundles
          </h2>
          <p className="text-gray-600">
            Curated kits for acne, dryness, and pigmentation — shop more, save
            more.
          </p>
        </div>

        <div className="top-selling-bundles-slider relative px-8 md:px-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            autoplay={{
              delay: 5000,
            }}
            navigation={{
              nextEl: ".top-selling-bundles-slider .swiper-button-next",
              prevEl: ".top-selling-bundles-slider .swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 3 },
            }}
            className="top-bundles-swiper"
          >
            {kits.map((kit) => (
              <SwiperSlide key={kit.id}>
                <a
                  href={`${shopfyLink}/products/${kit.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-card block group no-underline text-inherit"
                >
                  <div className="product-image-box rounded-lg border border-gray-200 p-2 flex items-center justify-center h-[220px] md:h-[240px] bg-white transition-shadow group-hover:shadow-md">
                    <div
                      className="relative w-full h-full"
                      style={{
                        backgroundImage: `url(${kit.image})`,
                        backgroundSize: "contain",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                      }}
                    />
                  </div>
                  <div className="product-info mt-3 px-1 text-center">
                    <h3 className="h-10 flex items-center justify-center">
                      <span className="text-sm font-bold text-xl text-gray-900 line-clamp-2 overflow-hidden group-hover:text-[#2b614f]">
                        {kit.name}
                      </span>
                    </h3>
                    <p className="text-sm text-[#2b614f] font-semibold">
                      Shop Now →
                    </p>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className="swiper-button-prev"
            aria-label="Previous bundles"
          ></div>
          <div className="swiper-button-next" aria-label="Next bundles"></div>
        </div>
      </div>
    </section>
  );
};

export default TopsellingProdcutsBundles;
