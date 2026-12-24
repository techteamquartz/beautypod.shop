"use client";
import AppBarComponent from "@/components/app-bar/AppBar";
import FooterComponent from "@/components/footer/Footer";
import NewsletterFooter from "@/components/newsletter-footer/NewsletterFooter";
import { appBarSize } from "@/utils/constants";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import React, { Fragment } from "react";

interface HomeLayoutProps {
  children: React.ReactNode;
}

const StyledMainContainer = styled(Container)(({ theme }) => ({
  minHeight: "100vh",
  paddingTop: appBarSize,
}));

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return (
    <div style={{ position: "relative" }}>
      <AppBarComponent />
      <StyledMainContainer disableGutters maxWidth="xl">
        {children}
      </StyledMainContainer>
      {/* <FooterComponent /> */}
      <NewsletterFooter/>
    </div>
  );
};

export default HomeLayout;
