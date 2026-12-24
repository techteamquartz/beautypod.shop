"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import theme from "@/theme/theme";
import { Box, Container, Grid, styled } from "@mui/material";
import React, { useEffect } from "react";
import NextImage from "next/image";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Button from "@/components/buttons/Button";
import { Icon } from "@iconify/react";

interface WhyMembershipProps {
  onClickJoinNow:()=>void;
}

const StyledWhyMembership = styled(ContainerComponent)(({}) => ({
  position: "relative",
  overflow: "hidden",
  minHeight: 600,
  height: "auto",
  "& ul": {
    marginTop: 40,
    "& li": {
      color: theme.palette.common.white,
    },
  },
  "& .next-image": {
    objectFit: "cover",
    filter: `brightness(50%)`,
    zIndex: -1,
  },
  "& .content": {
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    "& .MuiButton-containedSecondary":{
       height:70,
       width:200
    },
    "& .MuiTypography-h2": {
      color: theme.palette.common.white,
      [theme.breakpoints.only("xs")]: {
        fontSize:30
      },
    },
    "& .MuiTypography-h6": {
      fontSize:18,
      [theme.breakpoints.only("xs")]: {
        fontSize:16
      },
    },
    "& span": {
      color: theme.palette.secondary.main,
    },
  },
}));

const WhyMembership = ({onClickJoinNow}:WhyMembershipProps) => {
  return (
    <StyledWhyMembership maxWidth="xl">
      <Box component="div" className="content">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography fontWeight={700} variant="h2" textAlign="center">
              Why Sign Up for a <br />
              <span>BeautyPod</span> Membership?
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Box mt={5}>
              <Container maxWidth="sm">
                <Accordion>
                  <AccordionSummary
                    expandIcon={<ArrowDownwardIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <Typography variant="h6" fontWeight={700} color="secondary">
                      Holistic Skin Health
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      Skincare is essential for overall health and long-term
                      wellness.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary
                    expandIcon={<ArrowDropDownIcon />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography variant="h6" fontWeight={700} color="secondary">
                      Youthful Appearance & Prevention
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      Maintain a youthful look and prevent future skin issues.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary
                    expandIcon={<ArrowDropDownIcon />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography variant="h6" fontWeight={700} color="secondary">
                      {" "}
                      Long-term Commitment
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      Achieve success with a consistent skincare routine and
                      long-term care.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary
                    expandIcon={<ArrowDropDownIcon />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography variant="h6" fontWeight={700} color="secondary">
                      Expert Guidance
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      Regular access to a skincare expert to develop healthy,
                      glowing skin habits.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary
                    expandIcon={<ArrowDropDownIcon />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography variant="h6" fontWeight={700} color="secondary">
                      Scientifically Proven Regimen
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      Follow a curated routine with top-tier products and
                      methods, no guesswork needed. Exclusive Savings: Enjoy
                      competitive pricing on premium, super-premium, and luxury
                      skincare brands.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Container>
            </Box>
          </Grid>
          <Grid
            item
            xs={12}
            container
            alignItems="center"
            justifyContent="center"
          >
            <Box mt={3}>
              <Button onClick={onClickJoinNow} size="large" color="secondary" variant="contained">
                Join Now
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <NextImage
        className="next-image"
        src="/banners/mem-b-2.webp"
        alt="banner-2"
        fill={true}
      />
    </StyledWhyMembership>
  );
};

export default WhyMembership;
