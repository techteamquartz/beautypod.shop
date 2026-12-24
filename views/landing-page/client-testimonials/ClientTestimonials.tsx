"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import React from "react";
import TestimonialsSlider from "./TestimonialsSlider";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const StyledClientTestimonials = styled(ContainerComponent)(({ theme }) => ({
  "& .MuiTypography-h3": {
    [theme.breakpoints.only("xs")]: {
      fontSize: 25,
    },
  },
}));

const ClientTestimonials = () => {
  return (
    <StyledClientTestimonials
      paddingBottom="0px"
      disableGutters
      maxWidth="xl"
      showPadding={true}
    >
      <Grid
        container
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={0}
      >
        <Grid item xs={12}>
          <Box
            sx={(theme) => ({
              paddingBottom: "100px",
              [theme.breakpoints.only('xs')]:{
                paddingBottom: "40px",
              }
            })}
          >
            <Typography textAlign="center" gutterBottom variant="h3">
              Client Testimonials
            </Typography>
            <Typography textAlign="center" variant="body1">
              Discover the skincare routine that your perfect match.
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <TestimonialsSlider />
        </Grid>
      </Grid>
    </StyledClientTestimonials>
  );
};

export default ClientTestimonials;
