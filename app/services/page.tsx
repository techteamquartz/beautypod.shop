"use client";
import React, { Fragment, useState } from "react";
import { Box, Container, Grid, styled, Typography } from "@mui/material";
import { services } from "@/utils/mockData";
import ServiceCard from "@/components/cards/product-card/ServiceCard";
import { useRouter } from "next/navigation";
import ServiceForm from "@/components/call-now/ServiceForm";
import GlowSection from "@/components/glow-section/GlowSection";
import ServiceTabs from "@/components/service-tabs/ServiceTabs";

const StyledInfoBanner = styled(Box)(({ theme }) => ({
  position: "absolute",
  left: 0,
  bottom: -40,
  width: "100%",
  display: "flex",
  flexDirection: "column",
  justifyItems: "center",
  alignItems: "center",
  "& .box-view": {
    padding: 20,
    backgroundColor: "rgb(245, 168, 53)",
    minWidth: 350,
    borderRadius: 5,
    color: theme.palette.common.white,
  },
}));

const Services = () => {
  const [openServiceForm, setOpenServiceForm] = useState<boolean>(false);
  const [selectServiceItem, setSelectedServiceItem] = useState<any>(null);
  const router = useRouter();

  const handleCallNow = () => {
    setOpenServiceForm(!openServiceForm);
  };

  return (
    <Fragment>
      <section aria-labelledby="cause-heading" className="bg-slate-200">
        <GlowSection />
      </section>
      <section className="py-16 bg-gray-50">
        <ServiceTabs />
      </section>
    </Fragment>
  );
};

export default Services;
