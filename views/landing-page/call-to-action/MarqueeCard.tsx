import { Box, styled } from "@mui/material";
import React from "react";
import NextImage from "next/image";

interface StyledMarqueeCardProps {
  imgUrl: string;
}

const StyledMarqueeCard = styled(Box)(({ theme }) => ({
  width: 300,
  height: 400,
  position: "relative",
  "& .next-image": {
    objectFit: "cover",
    opacity: 0.3,
    
  },
}));
const MarqueeCard = ({ imgUrl }: StyledMarqueeCardProps) => {
  return (
    <StyledMarqueeCard>
      <NextImage
        quality={100}
        className="next-image"
        fill={true}
        src={imgUrl as string}
        alt="img-1"
      />
    </StyledMarqueeCard>
  );
};

export default MarqueeCard;
