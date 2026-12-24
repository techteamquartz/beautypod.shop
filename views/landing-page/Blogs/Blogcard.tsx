"use client";
import { Box, Typography, styled } from "@mui/material";

export interface BlogCardProps {
  image: string;
  title: string;
}

const StyledBlogCard = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 370,
  height: 370,
  borderRadius: 12,
  overflow: "hidden",
  backgroundColor: theme.palette.grey[100],
  boxShadow: theme.shadows[3],
  position: "relative",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.3s ease",
  cursor: "pointer",

  "&:hover": {
    transform: "scale(1.02)",
  },

  "& img": {
    width: "100%",
    height: "65%",
    objectFit: "cover",
    display: "block",
  },

  "& .content": {
    flexGrow: 1,
    padding: theme.spacing(2),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },

  "& .title": {
    fontWeight: 600,
    fontSize: "1rem",
    color: theme.palette.text.primary,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
}));

const BlogCard = ({ image, title }: BlogCardProps) => {
  return (
    <StyledBlogCard>
      <img src={image} alt={title} />
      <Box className="content">
        <Typography className="title">{title}</Typography>
      </Box>
    </StyledBlogCard>
  );
};

export default BlogCard;
