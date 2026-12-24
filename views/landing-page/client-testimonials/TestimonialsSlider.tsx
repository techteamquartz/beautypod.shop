import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import TestimonialSlide from "./TestimonialSlide";
import { Autoplay } from "swiper/modules";
import { homeClientTestimonials } from "@/utils/mockData";
import { useMediaQuery, useTheme } from "@mui/material";

const TestimonialsSlider = () => {
  const theme = useTheme();
  const isXsDevice = useMediaQuery(theme.breakpoints.only("xs"));

  return (
    <Swiper
      className="theSwiper"
      slidesPerView={isXsDevice ? 1 : 3}
      spaceBetween={isXsDevice ? 10 : 0}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      modules={[Autoplay]}
    >
      {homeClientTestimonials.map((item, index) => (
        <SwiperSlide key={index} className="eachSlide swiper-no-swiping">
          <TestimonialSlide {...item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialsSlider;
