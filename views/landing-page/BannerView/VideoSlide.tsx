"use client";
import { Box, Dialog, IconButton, styled } from "@mui/material";
import React, { useState } from "react";
import NextImage from "next/image";
import { Icon } from "@iconify/react";
import ModalVideo from "react-modal-video";
import { callToActionData } from "@/utils/mockData";
import Marquee from "react-fast-marquee";
import MarqueeCard from "../call-to-action/MarqueeCard";

interface VideoSlideViewProps {
  videoUrl: string;
  title: string;
  thubnail: string;
}

const StyledMainBox = styled(Box)(({ theme }) => ({
  width: "100%",
  height: 400,
  borderRadius: 0,
  border:`10px solid rgba(255, 255, 255, 0.6)`,
  backgroundColor: theme.palette.grey[100],
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.only("xs")]: {
    width: "100%",
    height: 220,
  },
  "& .next-image": {
    objectFit: "cover",
    filter: `sepia(38%) brightness(90%)`,
  },
  "& .video-slide-content": {
    position: "absolute",
    zIndex: 2,
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    "& .MuiIconButton-root": {
      height: 70,
      width: 70,
    },
    "& svg": {
      fontSize: 70,
      color: theme.palette.common.white,
      "& :hover": {
        color: theme.palette.secondary.main,
      },
    },
  },
  "& .MuiDialog-paper": {
    //backgroundColor: "red !important",
  },
}));

const VideoSlideView = ({ title, videoUrl, thubnail }: VideoSlideViewProps) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <StyledMainBox>
      <NextImage
        fill={true}
        className="next-image"
        alt={title}
        blurDataURL={thubnail}
        src={thubnail}
      />
      <Box component="div" className="video-slide-content">
        <IconButton onClick={() => setOpen(true)}>
          <Icon icon="ic:sharp-play-circle-filled" />
        </IconButton>
      </Box>
      <Dialog
        hideBackdrop={true}
        fullScreen={true}
        open={open}
        PaperProps={{
          style: {
            backgroundColor: "transparent",
          },
        }}
      >
        <ModalVideo
          channel="custom"
          isOpen={open}
          url={videoUrl}
          onClose={() => setOpen(false)}
        />
      </Dialog>
    </StyledMainBox>
  );
};

export default VideoSlideView;
