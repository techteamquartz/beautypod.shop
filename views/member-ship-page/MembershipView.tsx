"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import React, { Fragment } from "react";
import MembershipCard from "./MembershipCard";
import { memberShip } from "@/utils/mockData";

const StyledMemberShipView = styled(ContainerComponent)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
}));
const MemberShipListView = () => {
  return (
    <StyledMemberShipView showPadding={true} maxWidth="xl">
      <ContainerComponent showPadding={false} maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 1, md: 2, lg: 2, sm: 2, xl: 2 }}
          alignItems="stretch"
        >
          {memberShip.plans.map((plan) => (
            <Grid item xs={12} md={4}>
              <MembershipCard {...plan} />
            </Grid>
          ))}
        </Grid>
      </ContainerComponent>
    </StyledMemberShipView>
  );
};

export default MemberShipListView;
