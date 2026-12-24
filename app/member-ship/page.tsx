"use client";
import CallNow from "@/components/call-now/CallNow";
import SplitSection from "@/components/split-section/SplitSection";
import MemberShipListView from "@/views/member-ship-page/MembershipView";
import TermsAndContions from "@/views/member-ship-page/TermsAndConditions";
import MemberShipTopBannerView from "@/views/member-ship-page/TopBanner";
import WhyMembership from "@/views/member-ship-page/WhyMembership";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import React, { useState } from "react";

const StyledMainBox = styled(Box)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingBottom: 100,
  "& .split-section": {
    backgroundColor: theme.palette.grey[100],
    width: "100%",
    "& .MuiTypography-h4": {
      fontWeight: 300,
      [theme.breakpoints.only("xs")]: {
        fontSize: "1.75rem",
      },
    },
  },
}));

const MembershipPage = () => {
  const [callNow, setCallNow] = useState<boolean>(false);
  return (
    <StyledMainBox>
      <MemberShipTopBannerView onClickCallNow={() => setCallNow(true)} />
      <MemberShipListView />
      <Box pt={10} pb={10} component="div" className="split-section">
        <Typography variant="h4" textAlign="center">
          Why Sign up for a BeautyPod Membership?
        </Typography>
      </Box>
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/9.webp"
        title="HOLLISTIC SKIN HEALTH"
        description="Improve your skin from the inside out with regimens that promote long-term wellness."
        imageOnRight={true}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/8.webp"
        title="YOUTHFUL APPEARENCE AND PREVENTION"
        description="Target early signs of aging with care designed to maintain a youthful complexion."
        imageOnRight={false}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/11.webp"
        title="LONG TERM PROGRAMS"
        description="Structured plans and ongoing assessments for lasting results year after year."
        imageOnRight={true}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/10.webp"
        title="EXPERT GUIDANCE"
        description="Regular access to a skincare expert to develop healthy, glowing skin habits."
        imageOnRight={false}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/12.webp"
        title="SCIENTIFICALLY PROVEN REGIMEN"
        description="Follow a curated routine with top-tier products and methods, no guesswork needed. Exclusive Savings: Enjoy competitive pricing on premium, super-premium, and luxury skincare brands."
        imageOnRight={true}
        titleColor="#2e7d32"
      />

      <TermsAndContions />
      <CallNow open={callNow} onClose={() => setCallNow(!callNow)} />
    </StyledMainBox>
  );
};

export default MembershipPage;
