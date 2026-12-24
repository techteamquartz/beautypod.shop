"use client";
import React from "react";
import { Box, Typography, Container, Grid, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";

interface SplitSectionProps {
  imageUrl: string;
  title: string;
  subtitle?: string;
  description: string;
  imageOnRight?: boolean;
  imageAlt?: string;
  backgroundColor?: string;
  textColor?: string;
  titleColor?: string;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  actionButton?: React.ReactNode;
  imageHeight?: number | string;
}

const StyledContainer = styled(Box, {
  shouldForwardProp: (prop) => 
    prop !== "backgroundColor" && prop !== "textColor",
})<{ backgroundColor?: string; textColor?: string }>(
  ({ theme, backgroundColor, textColor }) => ({
    width: "100%",
    backgroundColor: backgroundColor ||theme.palette.grey[100],
    color: textColor || theme.palette.text.primary,
  })
);

const ContentContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  height: "100%",
  padding: theme.spacing(20),
  [theme.breakpoints.down("md") ]: {
    padding: theme.spacing(5),
  },

}));

const ImageContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== "imageHeight",
})<{ imageHeight?: number | string }>(({ theme, imageHeight }) => ({
  height: imageHeight || 500,
  width: "100%",
  overflow: "hidden",
  [theme.breakpoints.down("md")]: {
    height: imageHeight || 350,
  },
}));

const StyledImage = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center",
});

const SplitTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "titleColor",
})<{ titleColor?: string }>(({ theme, titleColor }) => ({
  fontWeight: 500,
  letterSpacing: "0.5px",
  textTransform: "uppercase",
  marginBottom: theme.spacing(2),
  color: titleColor || "#2e7d32", // Default to a green color if not specified
  [theme.breakpoints.down("md")]: {
    fontSize: "1.75rem",
  },
}));

const SplitDescription = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("md")]: {
    fontSize: "0.95rem",
  },
}));

const SplitSection: React.FC<SplitSectionProps> = ({
  imageUrl,
  title,
  subtitle,
  description,
  imageOnRight = true,
  imageAlt = "Feature Image",
  backgroundColor,
  textColor,
  titleColor,
  maxWidth = "lg",
  actionButton,
  imageHeight,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const contentSection = (
    <ContentContainer>
      <SplitTitle variant="h4" titleColor={titleColor}>
        {title}
      </SplitTitle>
      {subtitle && (
        <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500 }}>
          {subtitle}
        </Typography>
      )}
      <SplitDescription variant="body1">
        {description}
      </SplitDescription>
      {actionButton && (
        <Box mt={2}>
          {actionButton}
        </Box>
      )}
    </ContentContainer>
  );

  const imageSection = (
    <ImageContainer imageHeight={imageHeight}>
      <StyledImage src={imageUrl} alt={imageAlt} />
    </ImageContainer>
  );

  return (
    <StyledContainer backgroundColor={backgroundColor} textColor={textColor}>
      <Container maxWidth={maxWidth} disableGutters>
        <Grid container direction={isMobile ? "column" : "row"}>
          {isMobile ? (
            // Mobile: Image on top, content below
            <>
              <Grid item xs={12}>
                {imageSection}
              </Grid>
              <Grid item xs={12}>
                {contentSection}
              </Grid>
            </>
          ) : (
            // Desktop: Content and image side by side based on imageOnRight prop
            <>
              <Grid item xs={12} md={6} order={imageOnRight ? 1 : 2}>
                {contentSection}
              </Grid>
              <Grid item xs={12} md={6} order={imageOnRight ? 2 : 1}>
                {imageSection}
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </StyledContainer>
  );
};

export default SplitSection;
