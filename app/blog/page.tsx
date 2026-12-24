"use client";
import { Box, Typography, useMediaQuery, useTheme, Stack } from "@mui/material";
import { useSearchParams } from "next/navigation";
import {
  allBlogContent,
  type BlogPostData,
  type BlogSection,
} from "@/utils/treatments";

const BlogPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const searchParams = useSearchParams();
  const postSlug = searchParams.get("post");

  const selectedBlog: BlogPostData | undefined = postSlug
    ? allBlogContent[postSlug]
    : undefined;

  if (!selectedBlog) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h4">Blog Post Not Found</Typography>
        <Typography variant="body1">
          Please select a valid blog post from the main blog section.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {/* Hero Banner - Always present */}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#fdfdfd",
          px: 4,
          py: 2,
        }}
      >
        {/* Left - Image (dynamic based on selected blog) */}
        <Box sx={{ width: isMobile ? "100%" : "50%", textAlign: "center" }}>
          <Box
            component="img"
            src={selectedBlog.image}
            alt={selectedBlog.title}
            sx={{
              width: { xs: "100%", md: "90%" },
              height: { xs: "auto", md: "450px" },
              maxHeight: { xs: "300px", md: "450px" }, // limits height on small screens
              objectFit: "cover",
              borderRadius: "12px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          />
        </Box>

        {/* Right - Content (dynamic based on selected blog) */}
        <Box
          sx={{
            width: isMobile ? "100%" : "50%",
            textAlign: isMobile ? "center" : "left",
            mt: isMobile ? 4 : 0,
            pl: isMobile ? 0 : 2,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#eb4d4b",
              fontStyle: "italic",
              mb: 1,
            }}
          >
            BeautyPod
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              color: "#1d1d1d",
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            {selectedBlog.title.toUpperCase()}
          </Typography>
          <Typography sx={{ mb: 3, color: "#555", fontSize: "1.05rem" }}>
            {selectedBlog.subtitle}
          </Typography>
        </Box>
      </Box>

      {/* Dynamic Content Section - Renders content based on selected blog */}
      <Box sx={{ px: 4, py: 6, backgroundColor: "#f9f9f9" }}>
        {selectedBlog.sections.map((section: BlogSection, index: number) => (
          <Stack spacing={3} sx={{ textAlign: "center", mb: 4 }} key={index}>
            <Typography variant="h6" fontWeight="bold">
              {section.heading}
            </Typography>
            {section.content && (
              <Typography sx={{ color: "#555", fontSize: "1.05rem" }}>
                {section.content}
              </Typography>
            )}
            {section.listType && section.items && (
              <Box
                component={section.listType}
                sx={{
                  pl: 4,
                  textAlign: "left",
                  color: "#555",
                  fontSize: "1.05rem",
                }}
              >
                {section.items.map((item: string, itemIdx: number) => (
                  <li
                    key={itemIdx}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                ))}
              </Box>
            )}
          </Stack>
        ))}
      </Box>
    </>
  );
};

export default BlogPage;
