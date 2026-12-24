"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Import custom skincare treatments styles
import "@/styles/skincare-treatments.css";

// Treatment data interface
interface TreatmentProps {
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

// Treatment data array
const treatmentsData: TreatmentProps[] = [
  {
    title: "Hydrafacial",
    subtitle: "Skin Treatment",
    image: "/images/treatments/1.webp", // Update path as needed
    link: "/treatments/hydrafacial",
  },
  {
    title: "Sali DS Peel Glow",
    subtitle: "Skin Treatment",
    image: "/images/treatments/2.webp", // Update path as needed
    link: "/treatments/sali-ds-peel",
  },
  {
    title: "BB Glow Treatment",
    subtitle: "Skin Treatment",
    image: "/images/treatments/3.webp", // Update path as needed
    link: "/treatments/bb-glow",
  },
];

const SkincareTreatments = () => {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-base text-[#2b614f] mb-3">
          Advanced Skincare, Thoughtfully Delivered
          </h2>
          <p className="text-gray-600">
            {" "}
            From deep-cleansing facials to advanced skin
            therapies — discover what your skin truly needs.
          </p>
        </div>

      
        {/* Treatment Cards Slider */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={10}
            slidesPerView={1}
            centeredSlides={false}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="skincare-treatments-swiper pb-12"
          >
            {treatmentsData.map((treatment, index) => (
              <SwiperSlide key={index}>
                <div className="treatment-card">
                  <div className="relative h-[350px] sm:h-[450px] md:h-[500px] overflow-hidden">
                    <Image
                      src={treatment.image}
                      alt={treatment.title}
                      fill
                      className="treatment-image object-cover"
                    />
                  </div>
                  
                  {/* Content overlay */}
                  <div className="treatment-overlay">
                    <h3 className="treatment-title">{treatment.title}</h3>
                    <div className="treatment-subtitle">
                      <span>{treatment.subtitle}</span>
                      <Link href={treatment.link} className="arrow-link">
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                  
                  {/* Location marker for the third card */}
                  {index === 2 && (
                    <div className="location-marker">
                      <Image
                        src="/icons/location-marker.svg"
                        alt="Location"
                        width={24}
                        height={24}
                      />
                    </div>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default SkincareTreatments;
