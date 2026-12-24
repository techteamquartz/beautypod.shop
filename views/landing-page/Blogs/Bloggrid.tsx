"use client";
import { Box, Grid, Typography, useMediaQuery, useTheme } from "@mui/material";
import Slider from "react-slick";
import Link from "next/link";
import BlogCard from "./Blogcard";

const blogPosts = [
  {
    title: "Hydra Facial",
    image: "/services/1.webp",
    slug: "hydra-facial",
  },
  {
    title: "Sali DS Peel Glow",
    image: "/services/2.webp",
    slug: "sali-ds-peel-glow",
  },
  {
    title: "The BB Glow Treatment",
    image: "/services/3.webp",
    slug: "bb-glow-treatment",
  },
];

const BlogGrid = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <Grid container px={{ xs: 2, md: 4 }} spacing={1} justifyContent="center">
      <Grid item xs={12}>
        <Box
          sx={{
            paddingBottom: { xs: "40px", md: "20px" },
            textAlign: "center",
          }}
        >
          <Typography
            gutterBottom
            variant="h3"
            sx={{
              fontSize: {
                xs: "1.7rem",
                sm: "2rem",
                md: "2.5rem",
              },
              fontWeight: 700,
            }}
          >
            From Our Blog to Your Beauty Bag
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: {
                xs: "0.9rem",
                sm: "1rem",
                md: "1.2rem",
              },
              color: "text.secondary",
            }}
          >
            Curated Skincare Solutions
          </Typography>
        </Box>
      </Grid>

      {isMobile ? (
        <Grid item xs={12}>
          <Box sx={{ maxWidth: 400, mx: "auto" }}>
            <Slider {...sliderSettings}>
              {blogPosts.map((post, idx) => (
                <Box key={idx} sx={{ px: 1 }}>
                  <Link href={`/blog?post=${post.slug}`} passHref>
                    <BlogCard image={post.image} title={post.title} />
                  </Link>
                </Box>
              ))}
            </Slider>
          </Box>
        </Grid>
      ) : (
        blogPosts.map((post, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Link href={`/blog?post=${post.slug}`} passHref>
              <BlogCard image={post.image} title={post.title} />
            </Link>
          </Grid>
        ))
      )}
    </Grid>
  );
};

export default BlogGrid;
