import { Box, styled } from "@mui/material";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NextImage from "next/image";

interface ProductThumbnailSliderProps {
  data: any[];
}

const settings = {
  dots: true,
  speed: 2000,
  slidesToShow: 1,
  slidesToScroll: 1,
  infinite: true,
  autoplay: false,
  autoplaySpeed: 5000,
  waitForAnimate: false,
  fade: true,
};

export const StyledSlideCard = styled(Box)(({ theme }) => ({
  width: "100%",
  height: 260,
  [theme.breakpoints.only('xs')]:{
    height: 160,
  },
  position: "relative",
  "& .next-image": {
    objectFit: "contain",
    objectPosition: "center",
    transform: `scale(0.8)`,
  },
}));

const ProductThumbnailSlider = ({ data }: ProductThumbnailSliderProps) => {
  return (
    <>
      <Slider {...settings}>
        {data.map((item) => (
          <div key={item._id}>
            <StyledSlideCard component="div">
              <NextImage
                quality={100}
                blurDataURL={item.image}
                className="next-image"
                src={item.image}
                fill={true}
                alt={item.title}
              />
            </StyledSlideCard>
          </div>
        ))}
      </Slider>
    </>
  );
};

export default ProductThumbnailSlider;
