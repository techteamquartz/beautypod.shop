"use client";

import React from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";

/** Guarantee / verified seal from public/icons/guarantee.png */
const VerifiedCheckIcon = ({ size = 12 }: { size?: number }) => (
  <Image
    src="/icons/guarantee.png"
    alt=""
    width={size}
    height={size}
    style={{ flexShrink: 0, objectFit: "contain" }}
    aria-hidden
  />
);

/**
 * Compact trust seal for product cards (Flipkart Assured–style).
 * `compact` = narrow grid cards; default = slightly roomier (slider cards).
 */
const GenuineProductBadge = ({ compact = true }: { compact?: boolean }) => {
  return (
    <Box
      component="div"
      title="100% genuine — verified by BeautyPod"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.35,
        mt: 0.35,
        mb: 0,
        pl: 0.3,
        pr: 0.65,
        
        borderRadius: 3,
        background: "rgba(43, 97, 79, 0.08)",
        border: "1px solid rgba(43, 97, 79, 0.22)",
        width: "fit-content",
        maxWidth: "100%",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <VerifiedCheckIcon size={compact ? 22 : 26} />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          lineHeight: 1.1,
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        <Typography
          component="span"
          sx={{
            fontSize: compact ? 10 : 12,
            fontWeight: 700,
            letterSpacing: 0.1,
            color: "#2B614F",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            lineHeight: 1.15,
          }}
        >
          100% Genuine
        </Typography>
        <Typography
          component="span"
          sx={{
            fontSize: compact ? 10 : 12,
            fontWeight: 300,
            letterSpacing: 0,
            color: "#5A7A6E",
            whiteSpace: "nowrap",
            lineHeight: 1.15,
          }}
        >
          Verified by BeautyPod
        </Typography>
      </Box>
    </Box>
  );
};

export default GenuineProductBadge;
