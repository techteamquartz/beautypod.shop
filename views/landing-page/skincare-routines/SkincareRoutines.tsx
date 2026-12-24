"use client";
import React from "react";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import SwiperSlider from "@/components/sliders/SwiperSlider";
import { Box, Grid, Typography, styled } from "@mui/material";
import { FreeMode } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import VideoSlideView from "./VideoSlide";
import { APP_COLORS } from "@/theme/colors/colors";
import ButtonComponent from "@/components/buttons/Button";
import { homeSkinroutenVideos } from "@/utils/mockData";

const StyledSectionInfo = styled(Box)(({ theme }) => ({
  width: "100%",
  height: 500,
  backgroundColor: APP_COLORS.policeBlue,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  padding: 50,
  "& .MuiTypography-h3": {
    color: theme.palette.common.white,
    fontWeight: 500,
    width: "95%",
    "& span": {
      color: theme.palette.secondary.main,
      fontWeight: 800,
    },
  },
  "& .MuiTypography-body1": {
    color: theme.palette.common.white,
  },
}));

const SkincareRoutines = () => {
  return (
    <ContainerComponent maxWidth="xl" disableGutters showPadding={false}>
      <Grid container spacing={0}>
        <Grid item md={6}>
          <SwiperSlider
            slidesPerView={1}
            spaceBetween={0}
            loop={true}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
          >
            {homeSkinroutenVideos.map((video) => (
              <SwiperSlide key={video.title}>
                <VideoSlideView {...video} />
              </SwiperSlide>
            ))}
          </SwiperSlider>
        </Grid>
        <Grid item md={6}>
          <StyledSectionInfo>
            <Typography textAlign="left" gutterBottom variant="h3">
              <span>Skincare</span> Routine Videos From Our <span>Studio</span>
            </Typography>
            <Typography variant="body1">
              Unlock the secrets to healthy, radiant skin with our skincare
              routine videos! Our studio is dedicated to providing you with the
              latest skincare trends, product reviews, and expert advice. From
              skincare basics to advanced techniques, we &apos; ll cover it all.
              Join us on this journey to glowing skin, and get ready to say
              goodbye to bad skin days for good!
            </Typography>
            <Box mt={3}>
              <ButtonComponent
                iconName="line-md:arrow-right"
                variant="contained"
                color="secondary"
                size="large"
              >
                Explore Now
              </ButtonComponent>
            </Box>
          </StyledSectionInfo>
        </Grid>
      </Grid>
    </ContainerComponent>
  );
};

export default SkincareRoutines;
