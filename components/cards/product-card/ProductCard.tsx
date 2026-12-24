import React from "react";
import Box from "@mui/material/Box";
import { Button, Card, Grid, Typography, styled } from "@mui/material";
import { Icon } from "@iconify/react";
import "swiper/css";
import "swiper/css/effect-creative";
import ProductThumbnailSlider, {
  StyledSlideCard,
} from "./ProductThumbnailSlider";
import posthog from "posthog-js";
import NextImage from "next/image";
import { useRouter } from "next/navigation";

const StyledProductBox = styled(Card)(({ theme }) => ({
  width: "100%",
  height: "100%",
  minHeight: 200,
  [theme.breakpoints.only("xs")]: {
    minHeight: 200,
  },

  position: "relative",
  display: "flex",
  flexDirection: "column",
  "& .card-image-wrapper": {
    width: "100%",
    height: 200,
    [theme.breakpoints.only("xs")]: {
      height: 160,
    },

    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  "& .card-content-wrapper": {
    width: "100%",
    padding: 10,
    [theme.breakpoints.only("xs")]: {
      padding: 10,
    },
  },
  "& .MuiTypography-subtitle2": {
    fontSize: 14,
  },
  "& .MuiTypography-subtitle1": {
    fontSize: 20,
    [theme.breakpoints.only("xs")]: {
      fontSize: 18,
    },
  },
  "& .MuiTypography-body1": {
    fontSize: 14,
    color: theme.palette.text.secondary,
  },
  "& .price": {
    color: theme.palette.secondary.main,
  },
  "& .best-selling-badge": {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  "& .MuiButton-root": {
    [theme.breakpoints.only("xs")]: {
      padding: 0,
      fontSize: 12,
      height: 40,
    },
  },
}));

interface ProductCardComponentProps {
  _id: number;
  slug: string;
  price: number;
  name: string;
  products: any[];
  productLink: string;
}

const ProductCardComponent = ({
  _id,
  slug,
  price,
  name,
  products,
  productLink,
}: ProductCardComponentProps) => {
  const router = useRouter();
  const handleByNow = (productLink: string) => {
    window.open(productLink, "_blank");
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // 🚫 Prevents triggering handleCardClick
    posthog.capture("addToCartBtn_clicked", {
      buttonName: "AddToCart",
      location: "homepage",
      productLink,
      productName: name,
    });
    window.open(productLink, "_blank");
  };

  return (
    <StyledProductBox onClick={handleAddToCart} sx={{ cursor: "pointer" }}>
      <Box component="div" className="card-image-wrapper product-items-slider">
        <ProductThumbnailSlider data={products} />
      </Box>

      <Box component="div" className="best-selling-badge">
        <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20">
          Best Selling
        </span>
      </Box>
      <Box component="div" className="card-content-wrapper">
        <Grid container spacing={1}>
          <Grid container item xs={12} spacing={2}>
            <Grid item xs={12}>
              <Typography
                textAlign="center"
                fontWeight={700}
                variant="subtitle2"
              >
                {name}
              </Typography>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Typography
              className="price"
              textAlign="center"
              fontWeight={700}
              variant="subtitle1"
            >
              Rs.{price}/-
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Button
              onClick={handleAddToCart}
              startIcon={<Icon icon="lets-icons:bag-alt-light" />}
              className=""
              color="inherit"
              fullWidth={true}
              variant="contained"
              size="large"
            >
              Add To Cart
            </Button>
          </Grid>
        </Grid>
      </Box>
    </StyledProductBox>
  );
};

export default ProductCardComponent;
