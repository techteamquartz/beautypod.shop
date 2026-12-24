"use client";
import React, { Fragment } from "react";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import { Container, Typography, useMediaQuery, useTheme } from "@mui/material";
import ButtonComponent from "@/components/buttons/Button";
import NextImage from "next/image";
import { shouldForwardProp } from "@/utils/actions";
import VideoSlideView from "./VideoSlide";
import { appBarSize } from "@/utils/constants";
import Marquee from "react-fast-marquee";
import AnimatedBg from "@/components/animated-bg/AnimatedBg";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/utils/routes";
import theme from "@/theme/theme";

const StyledSlideBox = styled(Box, {
  shouldForwardProp: (prop) =>
    shouldForwardProp<{
      titleColor?: string;
      contentColor?: string;
      mediaType?: string;
      contentAlign?: string | null;
    }>(["titleColor", "contentColor", "mediaType", "contentAlign"], prop),
})<{
  titleColor?: string;
  contentColor?: string;
  mediaType?: string;
  contentAlign?: string | null;
}>(({ theme, titleColor, contentColor, mediaType, contentAlign }) => ({
  height: 600,
  width: "100%",
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.only("xs")]: {
    minHeight: 200,
  },
  "& ._next-image": {
    ...(contentAlign && {
      filter: `brightness(50%) `,
    }),
    ...(mediaType === "video" && {
      filter: `brightness(20%) `,
    }),
    objectFit: "cover",
    [theme.breakpoints.down("sm")]: {
      objectPosition: contentAlign ? "center" : "right",
      opacity: contentAlign ? 1 : 0.5,
    },
  },
  "& ._next-image_1": {
    objectFit: "cover",
    [theme.breakpoints.down("sm")]: {
      objectFit: "cover",
      objectPosition: "center",
    },
  },
  "& .__content_wrapper": {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    zIndex: 2,
    paddingLeft: 50,
    paddingRight: 50,
    [theme.breakpoints.only("xs")]: {
      paddingLeft: 20,
      paddingRight: 20,
    },
  },
  "& .MuiTypography-h2": {
    color: titleColor ? titleColor : theme.palette.common.white,
    width: contentAlign ? "60%" : "40%",
    ...(contentAlign && {
      margin: "0 auto",
    }),
    marginBottom: 20,
    ...(mediaType === "video" && {
      width: "80%",
    }),
    textAlign: contentAlign || "left",
    [theme.breakpoints.down("sm")]: {
      textAlign: "center",
      width: "100%",
    },
    [theme.breakpoints.only("xs")]: {
      fontSize: 30,
      marginBottom: 20,
    },
  },
  "& .MuiTypography-subtitle2": {
    color: contentColor ? contentColor : theme.palette.common.white,
    width: contentAlign ? "60%" : "40%",
    textAlign: contentAlign || "left",
    ...(contentAlign && {
      margin: "0 auto",
    }),
    ...(mediaType === "video" && {
      width: "80%",
    }),
    [theme.breakpoints.down("sm")]: {
      textAlign: "center",
      width: "100%",
    },
    [theme.breakpoints.only("xs")]: {
      fontSize: 14,
    },
  },
  "& .MuiButtonBase-root": {
    borderRadius: 50,
    [theme.breakpoints.only("xs")]: {
      height: 50,
    },
  },
  "& ._bg_svg": {
    height: 600,
    width: "100%",
  },
  "& .marquee_sliding": {
    height: `calc(100dvh)`,
    width: "100vw",
    position: "relative",
    backgroundRepeat: "repeat",
    backgroundSize: "contain",
    backgroundPosition: "top",
  },
  "& .overly_layer": {
    position: "absolute",
    width: "100%",
    height: "100%",
    [theme.breakpoints.only("xs")]: {
      backgroundColor: "rgba(0,0,0,0.7)",
    },
    backgroundColor: "rgba(0,0,0,0.7)",
    zIndex: 2,
    top: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
}));
type HomeBannerSlideViewType = {
  overlayTextColor: string;
  title: string;
  message: string;
  imgUrl?: string;
  btnColor: any;
  titleColor?: string;
  contentColor?: string;
  mediaType: string;
  videoUrl?: string | null;
  showBgImage: boolean;
  contentAlign: string | null;
};
interface HomeBannerSlideViewProps {
  data: HomeBannerSlideViewType;
}

const HomeBannerSlideView = ({ data }: HomeBannerSlideViewProps) => {
  const theme = useTheme();
  const isDownSmDevice = useMediaQuery(theme.breakpoints.down("sm"));
  const router = useRouter();
  return (
    <StyledSlideBox
      titleColor={data?.titleColor}
      contentColor={data?.contentColor}
      mediaType={data.mediaType}
      contentAlign={data.contentAlign}
    >
     
      {data?.showBgImage && (
        <NextImage
          className="_next-image"
          src={data?.imgUrl as string}
          fill={true}
          alt={data.title}
        />
      )}
      {data?.mediaType === "video" && (
        <Fragment>
          <Marquee gradient={false} gradientColor="black" style={{}}>
            <Box
              component="div"
              className="marquee_sliding"
              sx={{ backgroundImage: `url(/banners/skincare_bg.webp)` }}             
            ></Box>           
          </Marquee>           
          <Box component="div" className="overly_layer">
            <Box component="div" className="__content_wrapper">
              <Grid
                container
                alignItems="center"
                direction={isDownSmDevice ? "column-reverse" : "row"}
                spacing={1}
              >
                <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
                  <Typography gutterBottom variant="h2" component="h1">
                    {data?.title}
                  </Typography>
                  <Typography gutterBottom variant="subtitle2" component="p">
                    {data?.message}
                  </Typography>
                  <Box mt={3} textAlign={isDownSmDevice ? "center" : "left"}>
                    <ButtonComponent
                      iconName="line-md:arrow-right"
                      variant="contained"
                      color={data.btnColor}
                      size="large"
                      onClick={() => {
                        window.open("https://skincare.leafwater.in/", "_blank");
                      }}
                    >
                     Scan Now
                    </ButtonComponent>
                  </Box>
                </Grid>
                <Grid
                  sx={(theme) => ({
                    [theme.breakpoints.down("sm")]: {
                      width: "100%",
                    },
                  })}
                  item
                  xs={12}
                  sm={12}
                  md={6}
                  lg={6}
                  xl={6}
                >
                  <VideoSlideView
                    videoUrl={data.videoUrl as string}
                    thubnail={data?.imgUrl as string}
                    title=""
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Fragment>
      )}
      {data?.mediaType === "image" && (
        <Box component="div" className="__content_wrapper">
          <Container
            sx={(theme) => ({
              [theme.breakpoints.up("sm")]: {
                paddingLeft: "20px",
                paddingRight: "20px",
              },
            })}
            disableGutters={true}
            maxWidth="xl"
          >
            <Grid
              container
              direction="column"
              alignItems={
                isDownSmDevice || data?.contentAlign ? "center" : "flex-start"
              }
              justifyContent={
                isDownSmDevice || data?.contentAlign ? "center" : "flex-start"
              }
              spacing={3}
            >
              <Grid item>
                <Typography variant="h2" component="h1" textAlign="center">
                  {data?.title}
                </Typography>
                <Typography
                  variant="subtitle2"
                  component="p"
                  textAlign="center"
                >
                  {data?.message}
                </Typography>
              </Grid>
              <Grid item>
                <ButtonComponent
                  iconName="line-md:arrow-right"
                  variant="contained"
                  color={data.btnColor}
                  size="large"
                  onClick={() => {
                    window.open("https://skincare.leafwater.in/", "_blank");
                  }}
                >
                  Scan Now
                </ButtonComponent>
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}
    </StyledSlideBox>
  );
};

export const HomeBannerImageSlideView = ({
  imageUrl,
}: {
  imageUrl: string;
}) => {
  return (
    <StyledSlideBox
      sx={(theme) => ({
        [theme.breakpoints.only("xs")]: {
          height: 550,
        },
      })}
    >
      <NextImage
        style={{
          objectFit: "cover",
          objectPosition: "center",
        }}
        src={imageUrl}
        fill={true}
        alt={"add-banner"}
      />
      <Box
        component="div"
        sx={{ width: "100%", height: "100%",display:"flex", flexDirection:"column", alignItems:"center",justifyContent:"flex-end" }}
      >
        <Box mb={4}>
        <ButtonComponent
          iconName="line-md:arrow-right"
          variant="contained"
          color="primary"
          size="large"
          onClick={() => {
            window.open("https://shop.leafwater.in", "_blank");
          }}
        >
          Buy Now
        </ButtonComponent>
        </Box>
     
      </Box>
    </StyledSlideBox>
  );
};

export default HomeBannerSlideView;
