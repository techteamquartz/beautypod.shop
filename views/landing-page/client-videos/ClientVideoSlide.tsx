import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Dialog from "@mui/material/Dialog";
import ModalVideo from "react-modal-video";

interface ClientVideoSlideProps {
  videoUrl: string
}

const StyledClientVideoSlide = styled(Box)(({ theme }) => ({
  width: "100%",
  height: 400,
  backgroundColor: theme.palette.grey[100],
  overflow: "hidden",
  borderRadius: 10,
  position: "relative",
  "& video": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  "& .content": {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    "& .MuiIconButton-root": {
      height: 75,
      width: 75,
    },
    "& svg": {
      fontSize: 75,
      color: theme.palette.common.white,
      "& :hover": {
        color: theme.palette.secondary.main,
      },
    },
  },
}));

const ClientVideoSlide = ({
  videoUrl,
}: ClientVideoSlideProps) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <StyledClientVideoSlide>
      <iframe
        width="100%"
        height="100%"
        src={videoUrl}
        title="BeautyPod"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </StyledClientVideoSlide>
  );
};

export default ClientVideoSlide;
