"use client";
import React, { Fragment } from "react";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { APP_COLORS } from "@/theme/colors/colors";
import { Box, Button, Grid, Typography, colors, styled } from "@mui/material";
import ButtonComponent from "@/components/buttons/Button";
import Marquee from "react-fast-marquee";
import MarqueeCard from "./MarqueeCard";
import { callToActionData } from "@/utils/mockData";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/utils/routes";
import NextImage from "next/image";

const StyledCallToAction = styled(ContainerComponent)(({ theme }) => ({
  height: 400,
  backgroundColor: theme.palette.common.black,
  position: "relative",
  "& .section-content": {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 1,
    justifyContent: "center",
    "& .info-card": {
      width: "100%",
      height: 400,
      // marginBottom: 70,
      //  backgroundColor: APP_COLORS.darkBlack,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  "& .MuiTypography-h3": {
    color: theme.palette.common.white,
    [theme.breakpoints.only("xs")]: {
      fontSize: 30,
    },
  },
  "& .MuiTypography-body1": {
    color: theme.palette.common.white,
  },
  "& .next-image": {
    objectFit: "cover",
    filter: `brightness(50%)`,
    objectPosition: "center",
  },
}));

const CallToActionView = () => {
  const router = useRouter();
  return (
    <Fragment>
      <ContainerComponent>
        <Box
          sx={(theme) => ({
            [theme.breakpoints.only("xs")]: {
              paddingBottom: "30px",
            },
          })}
        >
          <Typography textAlign="center" gutterBottom variant="h3">
            Embark On Your Journey
          </Typography>
          <Typography textAlign="center" variant="body1">
            Loved online. Trusted by thousands
          </Typography>
        </Box>
      </ContainerComponent>
      <StyledCallToAction
        showPadding={false}
        maxWidth="xl"
        bgColor={APP_COLORS.white}
        disableGutters
      >
        <NextImage
          className="next-image"
          fill={true}
          src="/callToActions/bg.webp"
          alt="call-to-action"
        />
        <Box component="div" className="section-content">
          <Box component="div" className="info-card card">
            <Grid
              container
              direction="column"
              alignItems="center"
              justifyContent="center"
              spacing={2}
            >
              <Grid item>
                <Typography textAlign="center" gutterBottom variant="h3">
                  Take the First Step
                </Typography>
              </Grid>
              <Grid item>
                <ButtonComponent
                  onClick={() => {
                    window.open("https://skincare.leafwater.in/", "_blank");
                  }}
                  iconName="line-md:arrow-right"
                  variant="contained"
                  color="secondary"
                  size="large"
                >
                  Scan Now
                </ButtonComponent>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </StyledCallToAction>
    </Fragment>
  );
};

export default CallToActionView;
