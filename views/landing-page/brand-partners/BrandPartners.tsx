"use client";
import React from "react";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { Box, styled } from "@mui/material";
import MarqeeSliderView from "./MarqeeSlider";

const StyledBrandPartners = styled(Box)(({ theme }) => ({
  "& .MuiTypography-body1": {
    color: theme.palette.text.secondary,
    width: "75%",
    margin: "0 auto",
    [theme.breakpoints.only("xs")]: {
      fontSize: 14,
      width: "90%",
    },
  },
  "& .MuiTypography-h3": {
    [theme.breakpoints.only("xs")]: {
      fontSize: 25,
    },
  },
}));
const BrandPartnersView = () => {
  return (
    <ContainerComponent showPadding={true} maxWidth="xl">
      <StyledBrandPartners>
        <Grid container spacing={1}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-base text-[#2b614f] mb-3">
              Our Brand Partners
            </h2>
            <p className="text-gray-600 w-[75%] mx-auto">
              We proudly collaborate with industry-leading brands that share our
              commitment to quality, innovation, and customer satisfaction.
              Together, we bring you a curated selection of premium products,
              ensuring you experience the very best in skincare. Explore our
              trusted brand partners and discover what sets them apart.
            </p>
          </div>

          <Grid item xs={12}>
            <MarqeeSliderView />
          </Grid>
        </Grid>
      </StyledBrandPartners>
    </ContainerComponent>
  );
};

export default BrandPartnersView;
