import { Container, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";
import Marquee from "react-fast-marquee";
import { BrandLogos } from "@/utils/mockData";
import BrandCardView from "./BrandCard";

const StyledBCContainer = styled(Container)(({ theme }) => ({
  paddingTop: 40,
  paddingBottom: 40,
  "& .MuiTypography-h2": {
    fontWeight: 400,
  },
  "& img": {
    filter: `grayscale(100%)`,
    "&:hover": {
      filter: `grayscale(0%)`,
      cursor: "pointer",
    },
  },
}));

const MarqeeSliderView = () => {
  return (
    <StyledBCContainer maxWidth="xl">
      <Grid container alignItems="center" spacing={3}>
        <Grid item xs={12}>
          <Marquee gradient={true}>
            {BrandLogos.map((logo) => (
              <BrandCardView data={logo} key={logo.name} />
            ))}
          </Marquee>
        </Grid>
      </Grid>
    </StyledBCContainer>
  );
};

export default MarqeeSliderView;
