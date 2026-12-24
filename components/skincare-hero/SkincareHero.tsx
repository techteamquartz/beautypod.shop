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
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { HERO_BANNERS } from "./heroBanners";

/** Leaf content slide frame (not used for promo image banners) */
const HERO_FRAME_SX = {
  width: "100%",
  position: "relative" as const,
  overflow: "hidden",
  minHeight: { xs: 300, sm: 380, md: 480, lg: 560 },
  height: {
    xs: "min(70vh, 420px)",
    sm: "min(65vh, 480px)",
    md: "min(75vh, 620px)",
    lg: "min(85vh, 720px)",
  },
};

/**
 * Desktop promo creatives are ~1942×809 (~2.4:1).
 * Matching this ratio avoids cover-cropping edge text.
 */
const HERO_FRAME_DESKTOP_BANNER_SX = {
  width: "100%",
  position: "relative" as const,
  overflow: "hidden",
  aspectRatio: "1942 / 809",
  height: "auto",
  maxHeight: "85vh",
};

/**
 * Mobile promo creatives are 1122×1402 (~4:5).
 */
const HERO_FRAME_MOBILE_BANNER_SX = {
  width: "100%",
  position: "relative" as const,
  overflow: "hidden",
  aspectRatio: "1122 / 1402",
  height: "auto",
  maxHeight: "85vh",
};

const HERO_FRAME_SQUARE_SX = {
  position: "relative" as const,
  overflow: "hidden",
  width: { xs: "100%", md: "min(100%, 85vh)" },
  maxWidth: "100%",
  aspectRatio: "1 / 1",
  height: "auto",
  maxHeight: { xs: "85vh", md: "85vh" },
  mx: "auto",
};

const ImageSlide = ({
  src,
  mobileSrc,
  alt,
  href,
  backgroundColor = "#f5f0e8",
  square = false,
  priority = false,
}: {
  src: string;
  mobileSrc?: string;
  alt: string;
  href?: string;
  fit?: "cover" | "contain";
  backgroundColor?: string;
  square?: boolean;
  priority?: boolean;
}) => {
  const theme = useTheme();
  // Tablets also get mobile creatives — desktop wide banners crop on mid widths
  const useMobileImage = Boolean(
    useMediaQuery(theme.breakpoints.down("lg")) && mobileSrc
  );
  const imageSrc = useMobileImage ? (mobileSrc as string) : src;

  const frameSx = square
    ? HERO_FRAME_SQUARE_SX
    : useMobileImage
      ? HERO_FRAME_MOBILE_BANNER_SX
      : HERO_FRAME_DESKTOP_BANNER_SX;

  const frame = (
    <Box
      sx={{
        ...frameSx,
        backgroundColor,
        cursor: href ? "pointer" : "default",
      }}
    >
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        style={{
          // Frame aspect matches asset → cover fills without cropping text
          objectFit: "cover",
          objectPosition: "center",
        }}
        sizes="100vw"
      />
    </Box>
  );

  const content = square ? (
    <Box
      sx={{
        width: "100%",
        backgroundColor,
        display: "flex",
        justifyContent: "center",
      }}
    >
      {frame}
    </Box>
  ) : (
    frame
  );

  if (!href) return content;

  const isInternal = href.startsWith("/");

  if (isInternal) {
    return (
      <Link
        href={href}
        prefetch={true}
        style={{ display: "block", width: "100%", textDecoration: "none" }}
      >
        {content}
      </Link>
    );
  }

  return (
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ display: "block", width: "100%", textDecoration: "none" }}
    >
      {content}
    </Box>
  );
};

const ContentSlide = ({ isMobile }: { isMobile: boolean }) => (
  <Box
    sx={{
      ...HERO_FRAME_SX,
      backgroundImage: "url('/banners/leaf.webp')",
      backgroundSize: "cover",
      backgroundPosition: { xs: "78% center", sm: "70% center", md: "center" },
      backgroundRepeat: "no-repeat",
      display: "flex",
      alignItems: { xs: "flex-end", md: "center" },
      justifyContent: "center",
    }}
  >
    <Container
      maxWidth="xl"
      sx={{
        py: { xs: 2.5, sm: 4, md: 8 },
        pb: { xs: 4, sm: 4, md: 8 },
        px: { xs: 2, sm: 3, md: 6 },
        pl: { xs: 2, sm: 3, md: 10 },
      }}
    >
      <Grid container spacing={2} alignItems="center">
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
              textAlign: "left",
              width: "100%",
              maxWidth: { xs: "100%", sm: 520, md: "none" },
            }}
          >
            <Typography
              variant="h1"
              component="h1"
              sx={{
                color: "#2b614f",
                fontWeight: 500,
                fontSize: {
                  xs: "1.45rem",
                  sm: "2.25rem",
                  md: "3rem",
                  lg: "3.5rem",
                },
                lineHeight: 1.2,
                mb: { xs: 1, md: 2 },
              }}
            >
              Nourish Your Skin,
              <br />
              Radiate Confidence.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                mb: { xs: 2.5, md: 4 },
                maxWidth: { xs: "100%", md: "90%" },
                fontWeight: 400,
              }}
            >
              {isMobile
                ? "Skincare Designed for you."
                : "Our carefully crafted skincare products are formulated with the finest natural ingredients to address your unique skin concerns."}
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: { xs: 1.5, sm: 2 },
                flexWrap: "wrap",
                justifyContent: "flex-start",
              }}
            >
              <Button
                variant="contained"
                component={Link}
                prefetch={true}
                href="/products?page=1&brandId=all&catId=All"
                sx={{
                  backgroundColor: "#2b614f",
                  color: "white",
                  px: { xs: 2.5, sm: 3, md: 4 },
                  py: { xs: 1, sm: 1.2, md: 1.5 },
                  "&:hover": {
                    backgroundColor: "#224e3f",
                  },
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 500,
                  minWidth: { xs: 110, sm: 130, md: 150 },
                  fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1rem" },
                }}
              >
                Shop Now
              </Button>

              <Button
                variant="outlined"
                component={Link}
                href="https://skincare.leafwater.in/"
                target="_blank"
                sx={{
                  backgroundColor: "#2b614f",
                  color: "white",
                  px: { xs: 2.5, sm: 3, md: 4 },
                  py: { xs: 1, sm: 1.2, md: 1.5 },
                  "&:hover": {
                    backgroundColor: "#224e3f",
                  },
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 500,
                  minWidth: { xs: 110, sm: 130, md: 150 },
                  fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1rem" },
                }}
              >
                Scan Now
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

const SkincareHero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        "& .swiper": {
          width: "100%",
        },
        "& .swiper-slide": {
          height: "auto",
        },
        "& .swiper-pagination-bullet": {
          backgroundColor: "#2b614f",
          opacity: 0.4,
          width: { xs: 8, md: 10 },
          height: { xs: 8, md: 10 },
        },
        "& .swiper-pagination-bullet-active": {
          backgroundColor: "#2b614f",
          opacity: 1,
        },
        "& .swiper-pagination": {
          bottom: { xs: 10, sm: 14, md: 18 },
        },
      }}
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        loop
        watchOverflow
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        style={{ width: "100%" }}
      >
        {HERO_BANNERS.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <ImageSlide
              priority={index === 0}
              src={banner.src}
              mobileSrc={banner.mobileSrc}
              alt={banner.alt}
              href={banner.href}
              square={banner.square}
              backgroundColor={banner.backgroundColor}
            />
          </SwiperSlide>
        ))}
        <SwiperSlide>
          <ContentSlide isMobile={isMobile} />
        </SwiperSlide>
      </Swiper>
    </Box>
  );
};

export default SkincareHero;
