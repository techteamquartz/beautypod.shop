"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { APP_COLORS } from "@/theme/colors/colors";
import { Container, Typography, styled } from "@mui/material";
import React from "react";

const StyledTermsAndContions = styled(ContainerComponent)(({ theme }) => ({
  "& .MuiTypography-h5": {
    fontWeight: 700,
    [theme.breakpoints.only("xs")]: {
      fontSize: 18,
      marginTop: 30,
    },
    "& ul": {
      "& li": {
        fontSize: 16,
      },
    },
  },
  "& .MuiTypography-body1": {
    fontSize: 16,
    [theme.breakpoints.only("xs")]: {
      fontSize: 14,
      marginTop: 10,
    },
  },
}));

const TermsAndContions = () => {
  return (
    <StyledTermsAndContions showPadding={true} maxWidth="lg">
      <Typography fontWeight={700} variant="h5" textAlign="center">
        Terms & Conditions
      </Typography>
      <Container maxWidth="md">
        <Typography
          textAlign="left"
          sx={(theme) => ({
            marginTop: 3,
            color: APP_COLORS.TEXT_SECONDARY,
          })}
          variant="body1"
        >
          <b>1.</b> The skincare box will be available quarterly, with a maximum
          of four distributions per year.
          <br />
          <b>2.</b> Only essential products will be included in each box.
          <br />
          <b>3.</b> If a family member purchases a membership, they will
          receive a 10% discount on the total cost.
        </Typography>
      </Container>
    </StyledTermsAndContions>
  );
};

export default TermsAndContions;
