"use client";
import React from "react";
import { Box, Typography, Button, Container, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Icon } from "@iconify/react";

const StyledContainer = styled(Box)(({ theme }) => ({
  backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/assets/membership-bg.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: theme.palette.common.white,
  padding: theme.spacing(6, 0),
  position: "relative",
  width: "100%",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(4, 0),
  },
}));

const HeaderContainer = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(5),
}));

const PricingCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(4, 3),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3, 2),
  },
}));

const PriceText = styled(Typography)(({ theme }) => ({
  fontSize: "2rem",
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  color: theme.palette.common.black,
}));

const FeatureItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginBottom: theme.spacing(1.5),
  fontWeight:700
}));

const FeatureIcon = styled(Icon)(({ theme }) => ({
  color: theme.palette.success.main,
  fontSize: "1.5rem",
  marginRight: theme.spacing(1),
}));

const FeatureText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: "0.9rem",
  fontWeight:800
}));

const CallButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  padding: theme.spacing(1, 4),
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

const membershipData = [
  {
    title: "Premium",
    price: "₹10,000/-",
    features: [
      "3 Months membership",
      "5 Free skin consultations",
      "Premium product box",
      "Cetaphil, Skinska and Pilgrim Products",
      "10% off on cosmetic services",
      "10% off on salon services",
      "Free home delivery"
    ]
  },
  {
    title: "Super Premium",
    price: "₹20,000/-",
    features: [
      "6 Months membership",
      "8 Free skin consultations",
      "Super Premium box",
      "Cetaphil, Skinska and Pilgrim Products",
      "15% off on cosmetic services",
      "15% off on salon services",
      "Free home delivery"
    ]
  },
  {
    title: "Luxury",
    price: "₹30,000/-",
    features: [
      "12 Months membership",
      "Unlimited skin consultations",
      "Luxury product box",
      "Cetaphil, Skinska and Pilgrim Products",
      "20% off on cosmetic services",
      "20% off on salon services",
      "Free home delivery"
    ]
  }
];

const MembershipPricing = () => {
  return (
    <StyledContainer>
      <Container maxWidth="lg">
        <HeaderContainer>
          <Box 
            component="img" 
            src="/assets/leaf-water-logo.png" 
            alt="Logo" 
            sx={{ 
              width: 60, 
              height: 60, 
              marginBottom: 2 
            }}
          />
          <Typography variant="h3" component="h2" gutterBottom>
            Membership Pricing
          </Typography>
          <Typography variant="subtitle1" sx={{ maxWidth: 600, margin: "0 auto", mb: 3 }}>
            Unlock radiant skin all year long with our exclusive membership! Enjoy 
            personalized skincare regimens tailored just for you.
          </Typography>
          <CallButton variant="contained" size="large">
            Call Us
          </CallButton>
        </HeaderContainer>

        <Grid container spacing={3}>
          {membershipData.map((membership, index) => (
            <Grid item xs={12} md={4} key={index}>
              <PricingCard>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                  {membership.title}
                </Typography>
                <PriceText variant="h4">
                  {membership.price}
                </PriceText>
                <Box sx={{ flexGrow: 1 }}>
                  {membership.features.map((feature, idx) => (
                    <FeatureItem key={idx}>
                      <FeatureIcon icon="ri:checkbox-circle-fill" />
                      <FeatureText><b>{feature}</b></FeatureText>
                    </FeatureItem>
                  ))}
                </Box>
              </PricingCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </StyledContainer>
  );
};

export default MembershipPricing;
