import { Box, Card, Divider, Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";
import { Icon } from "@iconify/react";
import { shouldForwardProp } from "@/utils/actions";

const StyledMembershipCard = styled(Card, {
  shouldForwardProp: (prop) =>
    shouldForwardProp<{ bgColor?: any; contentColor?: string }>(
      ["bgColor", "contentColor"],
      prop
    ),
})<{ bgColor?: string; contentColor?: string }>(
  ({ theme, bgColor, contentColor }) => ({
    width: "100%",
    height:"100%",
    backgroundColor: theme.palette.common.white,
    ...(bgColor && {
      backgroundColor: bgColor,
    }),
    padding: 30,
    "& .MuiTypography-h4": {
      fontWeight: 700,
      fontSize: 35,
      ...(contentColor && {
        color: contentColor,
      }),
      "& span": {
        color: theme.palette.grey[600],
        ...(contentColor && {
          color: contentColor,
        }),
      },
    },
    "& .MuiTypography-h5": {
      fontWeight: 400,
      fontSize: 20,
      color: theme.palette.secondary.main,
      ...(contentColor && {
        color: contentColor,
      }),
    },
    "& .MuiTypography-body2": {
      fontWeight: 400,
      fontSize: 13,
      color: theme.palette.grey[600],
      height: 40,
      ...(contentColor && {
        color: contentColor,
      }),
    },
    "& .MuiTypography-body1": {
      fontWeight: 600,
      fontSize: 16,
      color: theme.palette.grey[800],
      ...(contentColor && {
        color: contentColor,
      }),
    },
    "& svg": {
      color: theme.palette.secondary.main,
      ...(contentColor && {
        color: contentColor,
      }),
    },
  })
);

interface MembershipCardProps {
  price: number;
  title: string;
  description: string;
  timePeriod: string;
  offers: any[];
  bgColor?: string | null;
  contentColor?: string | null;
}

const MembershipCard = ({
  price,
  title,
  description,
  timePeriod,
  offers,
  bgColor,
  contentColor,
}: MembershipCardProps) => {
  return (
    <StyledMembershipCard
      bgColor={bgColor as string}
      contentColor={contentColor as string}
    >
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography textAlign="left" variant="h4">
            {title}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography gutterBottom textAlign="left" variant="h5">
            Rs.{price}
            <span style={{ fontSize: 16 }}>/ {timePeriod}</span>
          </Typography>
          <Typography textAlign="left" variant="body2">
            {description}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Divider />
        </Grid>
        <Grid item xs={12}>
          <Box>
            <Grid container spacing={1}>
              {offers.map((offer, index) => (
                <Grid
                  key={index}
                  item
                  xs={12}
                  container
                  alignItems="center"
                  spacing={1}
                >
                  <Grid item>
                    <Icon icon="ri:checkbox-circle-fill" />
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">{offer}</Typography>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </StyledMembershipCard>
  );
};

export default MembershipCard;
