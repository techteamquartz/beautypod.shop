"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Import custom testimonial styles
import "@/styles/testimonials.css";

interface TestimonialProps {
  name: string;
  content: string;
}

const testimonialData: TestimonialProps[] = [
  {
    name: "P Renuka",
    content:
      "Visited the store for my skin problems and the leaf water recommended best products to my skin. Must visit.",
  },
  {
    name: "Shabaz Khan",
    content:
      "Best skincare products brand, observing good results on my skin. Thank you leaf water. Must recommend",
  },
  {
    name: "Pranav",
    content:
      "I had a very good experience for hydra facial. Aisha was an expert and very polite. I recommend Leafwater.",
  },
  {
    name: "Sarah J.",
    content:
      "Their products transformed my skin routine completely. Highly recommended for sensitive skin.",
  },
  {
    name: "Michael T.",
    content:
      "The personalized skincare routine they suggested worked wonders for my acne-prone skin.",
  },
];

const TestimonialsSlider = () => {
  return (
    <section className="w-full py-12 md:py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-base text-[#2b614f] mb-3">
            Skincare That Speaks for Itself
          </h2>
          <p className="text-gray-600">From First Use to Forever Favourite.</p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={false}
            autoplay={{
              delay: 100000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={false}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="testimonial-swiper pb-12"
          >
            {testimonialData.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="relative px-3">
                  <div className="relative bg-white rounded-lg p-6 pt-8 pb-4 shadow-sm">
                    <div className="w-full -mt-30 flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#e9f6e9] rounded-full flex items-center justify-center shadow-sm">
                        <Image
                          src="/icons/user-icon.svg"
                          alt="User Icon"
                          width={24}
                          height={24}
                        />
                      </div>
                    </div>
                    <div className="mt-5 text-center flex-grow flex flex-col justify-between">
                      <p className="text-gray-700 mb-6 text-sm md:text-base">
                        {testimonial.content}
                      </p>
                      <p className="font-medium text-gray-900 mt-auto">
                        -{testimonial.name}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
