"use client";
import React from "react";
import { Icon } from "@iconify/react";
import { IconButton } from "@mui/material";

const WhatsApp = () => {
  const handleWhatsApp = (message: string) => {
    window.open(
      `https://api.whatsapp.com/send?phone=918977016605&text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <div
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 9999,
      }}
    >
      <IconButton
        onClick={() => {
          handleWhatsApp("");
        }}
        aria-label="Chat on WhatsApp"
      >
        <Icon style={{ fontSize: 40 }} icon="logos:whatsapp-icon" />
      </IconButton>
    </div>
  );
};

export default WhatsApp;
