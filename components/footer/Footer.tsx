"use client";
import React from "react";
import ContainerComponent from "../shared/container/ContainerComponent";
import { APP_COLORS } from "@/theme/colors/colors";
import {
  Box,
  Divider,
  Grid,
  IconButton,
  Typography,
  styled,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { socialMedia } from "@/utils/mockData";
import Link from "next/link";

const StyledContainerComponent = styled(ContainerComponent)(({ theme }) => ({
  "& .MuiTypography-h4": {
    color: theme.palette.common.white,
    fontWeight: 600,
    marginBottom: 20,
    "& span": {
      color: theme.palette.secondary.main,
    },
  },
  "& .MuiTypography-body2": {
    color: theme.palette.common.white,
    fontWeight: 400,
    width: "30%",
    margin: "0 auto",
    [theme.breakpoints.only("xs")]: {
      width: "90%",
    },
  },
  "& .divider": {
    backgroundColor: APP_COLORS.policeBlueLite,
    height: 1,
    margin: "0 auto",
    width: 400,
    [theme.breakpoints.only("xs")]: {
      width: "100%",
    },
  },
  "& svg": {
    color: theme.palette.common.white,
  },
}));
const FooterComponent = () => {
  const handleOnClick = (link: string) => {
    if (link) {
      window.open(link, "_blank");
    }
  };

  return (
    <StyledContainerComponent
      bgColor={APP_COLORS.policeBlue}
      maxWidth="xl"
      showPadding={true}
    >
      <Grid container spacing={2}>
        <Grid
          item
          xs={12}
          container
          alignItems="center"
          justifyContent="center"
        >
          <Grid item>
            <img alt="BeautyPod logo" width={180} src="/logos/beautypod-logo.png" />
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="body2" textAlign="center">
            SF 201, Second Floor, Road Number 55, Opp. Peddamma gudi Entrance,
            Jubilee Hills, Hyderabad - 500033
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ margin: 2, color: "white" }}>
            <Grid container spacing={4} justifyContent="center" wrap="wrap">
              {[
                { label: "About Us", href: "/aboutus" },
                { label: "Return & Refund Policy", href: "/return-refund" },
                { label: "Privacy Policy", href: "/privacyPolicy" },
                { label: "Terms & Conditions", href: "/termsAndConditions" },
                { label: "Contact Us", href: "/contactUs" },
                { label: "FAQs Across All Products", href: "/Faqs" },
                {
                  label: "Shipping & Delivery Policy",
                  href: "/shippingAndDelivery",
                },
              ].map((item, idx) => (
                <Grid item key={idx}>
                  <Link href={item.href} passHref>
                    <Typography
                      component="a"
                      sx={{
                        fontSize: "0.95rem",
                        textDecoration: "none",
                        color: "white",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        "&:hover": {
                          textDecoration: "underline",
                        },
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Link>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          spacing={2}
          container
          alignItems="center"
          justifyContent="center"
        >
          {socialMedia.map((media, index) => (
            <Grid item>
              <IconButton
                onClick={() => handleOnClick(media.link as string)}
                sx={{ padding: 0 }}
              >
                <Icon icon={media.iconName} />
              </IconButton>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </StyledContainerComponent>
  );
};

export default FooterComponent;
