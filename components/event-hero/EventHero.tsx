"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const EventHero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  return (
    <Box
      sx={{
        backgroundImage: "url('/banners/event-banner.webp')",
        backgroundSize: "cover",
        backgroundPosition: { xs: "75%", sm: "center" },
        backgroundRepeat: "no-repeat",
        height: { xs: "95vh", md: "85vh" },
        display: "flex",
        alignItems: { xs: "flex-end", md: "center" },
        justifyContent: "center",
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          py: { xs: 4, md: 10 },
          pb: { xs: 2, md: 10 },
          pl: { xs: 2, md: 10 },
        }}
      >
        <Grid container spacing={2} alignItems="center">
          {/* Content Section - Full width on mobile, half on desktop */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              zIndex: 2,
              position: { xs: "relative", md: "static" },
            }}
          >
            <Box
              sx={{
                pr: { xs: 0, md: 4 },
                pl: { xs: 0, md: 2 },
                textAlign: { xs: "center", md: "left" },
                backgroundColor: { md: "transparent" },
                padding: { xs: 2, md: 0 },
                borderRadius: { xs: 0, md: 0 },
                width: { xs: "100%", md: "auto" },
                position: { xs: "relative", md: "static" },
              }}
            >
              <Typography textAlign="left" style={{color:"#DDA979",fontWeight:700}} variant="body1">MONDAY 25TH AUGUST 2025</Typography>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  color: "#2b614f", // Dark green color
                  fontWeight: 500,
                  fontSize: { xs: "1.6rem", sm: "2.5rem", md: "3.5rem" },
                  lineHeight: 1.2,
                  mb: { xs: 1, md: 2 },
                  textAlign: { xs: "left", md: "left" },
                }}
              >
                India’s 1st Annual
                <br />
                Skincare and Beauty
                <br />
                Tech Conference
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#333",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  mb: { xs: 3, md: 4 },
                  maxWidth: { xs: "100%", md: "90%" },
                  mx: { xs: "auto", md: 0 },
                  fontWeight: 400,
                  textAlign: { xs: "left", md: "left" },
                }}
              >
                Witness the launch of{" "}
                <b>
                  India’s 1st AI Powered Beauty POD for Skin and Beauty.
                </b>
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: { xs: "row", sm: "row" },
                  justifyContent: { xs: "flex-start", md: "flex-start" },
                }}
              >
                <Button
                  variant="contained"
                  component={Link}
                  href="https://forms.gle/UKdWN3AjJhaRVNfNA"
                  target="_blank"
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
                  Register Now
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default EventHero;
