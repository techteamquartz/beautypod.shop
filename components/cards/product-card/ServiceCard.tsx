import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import React from "react";
import { Icon } from "@iconify/react";
import { PopupWidget } from "react-calendly";
import { Dialog } from "@mui/material";


const StyledServiceCard = styled(Card)(({ theme }) => ({
  width: "100%",
  height: 500,
  padding: 15,
  borderRadius: 10,

  "& .image-wrapper": {
    height: 200,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: 10,
  },
  "& .MuiTypography-body1": {
    fontSize: 13,
    color: theme.palette.grey[700],
  },
  "& svg": {
    color: theme.palette.secondary.main,
  },
}));

interface ServiceCardProps {
  image: string;
  title: string;
  description: string | null;
  services?: string[];
  price: string;
  onClickBuyNow: () => void;
}

const ServiceCard = ({
  image,
  title,
  description,
  price,
  services,
  onClickBuyNow,
}: ServiceCardProps) => {
  return (
    <StyledServiceCard
      // sx={{
      //   ...(services && {
      //     height: 430,
      //   }),
      // }}
    >
      <Box
        component="div"
        sx={{ backgroundImage: `url(${image})` }}
        className="image-wrapper"
      ></Box>
      <Box mt={1.5} mb={1.5}>
        <Typography fontWeight="600" variant="h6" component="h2">
          {title}
        </Typography>
      </Box>
      <Box height={services ? 175 : 175}>
        {description && (
          <Typography variant="body1"  component="p">
            {description}
          </Typography>
        )}
        {/* {services && (
          <Grid container spacing={1}>
            {services.map((offer, index) => (
              <Grid
                key={index}
                item
                xs={12}
                container
                alignItems="self-start"
                spacing={0}
              >
                <Grid item>
                  <Box mr={0.6} mt={0.3}>
                    <Icon icon="ri:checkbox-circle-fill" />
                  </Box>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">{offer}</Typography>
                </Grid>
              </Grid>
            ))}
          </Grid>
        )} */}
      </Box>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Typography
          color="secondary"
          fontWeight="700"
          variant="h6"
          component="h2"
        >
          Rs.{price}/-
        </Typography>
        <Button onClick={onClickBuyNow} color="secondary" variant="contained">
          Book Now
        </Button>
      </Box>
    </StyledServiceCard>
  );
};

export default ServiceCard;
