import React from "react";
import Box from "@mui/material/Box";
import { styled } from "@mui/material";
import ReactBeforeSliderComponent from "react-before-after-slider-component";
import "react-before-after-slider-component/dist/build.css";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

const StyledTestimonialSlide = styled(Box)(({ theme }) => ({
  // width: "300px",
  //height: 400,
}));

interface TestimonialSlideProps {
  before: string;
  after: string;
}

const TestimonialSlide = ({ before, after }: TestimonialSlideProps) => {
  return (
    <StyledTestimonialSlide>
      <ReactCompareSlider
        keyboardIncrement="5%"
        transition="0.25s cubic-bezier(.17,.67,.83,.67)"
        position={50}
        style={{
          height: "450px",
          width: "100%",
        }}
        itemOne={
          <ReactCompareSliderImage
            src={before}
            srcSet={before}
            alt="Image one"
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={after  }
            srcSet={after}
            alt="Image two"
          />
        }
      />
    </StyledTestimonialSlide>
  );
};

export default TestimonialSlide;
