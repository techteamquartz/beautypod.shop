"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { APP_COLORS } from "@/theme/colors/colors";
import { Box, Container, Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";
import NextImage from "next/image";
import Button from "@/components/buttons/Button";
import { Icon } from "@iconify/react";

interface MemberShipTopBannerViewProps {
  onClickCallNow: () => void;
}

const StyledMemberShipTopBannerView = styled(ContainerComponent)(
  ({ theme }) => ({
    backgroundColor: APP_COLORS.policeBlue,
    height: 600,
    overflow: "hidden",
    position: "relative",
    objectFit: "cover",
    "& img": {
      width: 150,
      height: 150,
      [theme.breakpoints.only("xs")]: {
        width: 100,
        height: 100,
      },
    },
    "& .MuiTypography-h2": {
      color: theme.palette.common.white,
      fontWeight: 500,
      "& span": {
        color: theme.palette.secondary.main,
      },
      [theme.breakpoints.only("xs")]: {
        fontSize: 30,
      },
    },

    "& .MuiTypography-body1": {
      color: theme.palette.common.white,
      [theme.breakpoints.only("xs")]: {
        fontSize: 14,
      },
    },
    "& .next-image": {
      objectFit: "cover",
      filter: `brightness(40%)`,
    },
    "& .content": {
      position: "absolute",
      zIndex: 2,
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      "& .MuiButton-containedSecondary": {
        width: 150,
        background: `radial-gradient(ellipse farthest-corner at right bottom, #FEDB37 0%, #FDB931 8%, #9f7928 30%, #8A6E2F 40%, transparent 80%),
        radial-gradient(ellipse farthest-corner at left top, #FFFFFF 0%, #FFFFAC 8%, #D1B464 25%, #5d4a1f 62.5%, #5d4a1f 100%)`,
      },
    },
  })
);
const MemberShipTopBannerView = ({
  onClickCallNow,
}: MemberShipTopBannerViewProps) => {
  return (
    <StyledMemberShipTopBannerView maxWidth="xl">
      <Box component="div" className="content">
        <Grid container spacing={2}>
          <Grid
            item
            container
            xs={12}
            alignItems="center"
            justifyContent="center"
          >
            <Grid item>
              <img src="/images/logo_gold.png" />
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="h2" component="h1" textAlign="center">
              Membership
              <span> Pricing </span>
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Container maxWidth="sm">
              <Typography textAlign="center" variant="body1">
                Unlock radiant skin all year long with our exclusive membership!
                Enjoy personalized skincare regimens tailored just for you.
              </Typography>
            </Container>
          </Grid>
          <Grid
            item
            container
            xs={12}
            alignItems="center"
            justifyContent="center"
          >
            <Grid item>
              <Button
                variant="contained"
                onClick={onClickCallNow}
                sx={{
                  backgroundColor: "#2b614f",
                  color: "white",
                  px: { xs: 3, md: 4 },
                  py: { xs: 1.2, md: 1.5 },
                  "&:hover": {
                    backgroundColor: "#224e3f",
                  },
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 500,
                  minWidth: { xs: 120, md: 150 },
                  fontSize: { xs: "0.9rem", md: "1rem" },
                 
                }}
              >
                Call Us
              </Button>
              
            </Grid>
          </Grid>
        </Grid>
      </Box>

      <NextImage
        className="next-image"
        src="/banners/mem-b-1.webp"
        fill={true}
        alt="banner"
      />
    </StyledMemberShipTopBannerView>
  );
};

export default MemberShipTopBannerView;
