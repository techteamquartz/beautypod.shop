"use client";
import React from "react";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { Box, Grid, styled } from "@mui/material";
import InstagramVideosSection from "@/components/instagram/InstagramVideosSection";

// --- Previous YouTube Shorts slider (hidden, kept for reference) ---
// import LightInstaWidget from "@/components/light-insta-widget/LightInstaWidget";
// import SwiperSlider from "@/components/sliders/SwiperSlider";
// import { Autoplay, Scrollbar } from "swiper/modules";
// import { clientVideos, youtubeShorts } from "@/utils/mockData";
// import { SwiperSlide } from "swiper/react";
// import ClientVideoSlide from "./ClientVideoSlide";

const StyledClientVideosView = styled(ContainerComponent)(({ theme }) => ({
  "& .MuiTypography-h3": {
    [theme.breakpoints.only("xs")]: {
      fontSize: 25,
    },
  },
  "& .youtube-shorts": {
    [theme.breakpoints.only("xs")]: {
      paddingRight: 10,
    },
  },
}));

const ClientVideosView = () => {
  return (
    <StyledClientVideosView showPadding={true} maxWidth="xl" disableGutters>
      <Grid
        container
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={2}
        sx={{ px: { xs: 1, sm: 2, md: 3 } }}
      >
        <Grid item xs={12}>
          <Box
            sx={(theme) => ({
              paddingBottom: "40px",
              [theme.breakpoints.only("xs")]: {
                paddingBottom: "24px",
              },
            })}
          >
            <h2 className="text-3xl text-center md:text-4xl font-base text-[#2b614f] mb-3">
              As Seen On Social Media
            </h2>
            <p className="text-gray-600 text-center">
              Loved online. Trusted by thousands
            </p>
          </Box>
        </Grid>

        {/* Instagram Reels slider — portrait cards (height 400, same as old shorts) */}
        <Grid item xs={12}>
          <Box component="div" className="youtube-shorts">
            <InstagramVideosSection limit={12} />
          </Box>
        </Grid>

        {/*
          ============================================================
          PREVIOUS CODE — YouTube Shorts slider (hidden, do not remove)
          Matches the old "As Seen On Social Media" layout / 2nd image.
          ============================================================

        <Grid item xs={12}>
          <Box
            sx={(theme) => ({
              paddingBottom: "100px",
              [theme.breakpoints.only("xs")]: {
                paddingBottom: "40px",
              },
            })}
          >
            <h2 className="text-3xl text-center md:text-4xl font-base text-[#2b614f] mb-3">
              As Seen On Social Media
            </h2>
            <p className="text-gray-600 text-center">
              Loved online. Trusted by thousands
            </p>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Box component="div" className="youtube-shorts">
            <SwiperSlider
              slidesPerView={5}
              loop={true}
              spaceBetween={10}
              navigation={true}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 10 },
                480: { slidesPerView: 2, spaceBetween: 10 },
                640: { slidesPerView: 4, spaceBetween: 10 },
                900: { slidesPerView: 4, spaceBetween: 10 },
                1200: { slidesPerView: 5, spaceBetween: 10 },
                1536: { slidesPerView: 6, spaceBetween: 10 },
              }}
            >
              {youtubeShorts.map((video) => (
                <SwiperSlide key={video}>
                  <ClientVideoSlide videoUrl={video} />
                </SwiperSlide>
              ))}
            </SwiperSlider>
          </Box>
        </Grid>
        */}
      </Grid>
    </StyledClientVideosView>
  );
};

export default ClientVideosView;
