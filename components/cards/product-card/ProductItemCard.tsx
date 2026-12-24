import React from "react";
import Box from "@mui/material/Box";
import {
  Button,
  Card,
  Grid,
  IconButton,
  Typography,
  styled,
} from "@mui/material";
import { Icon } from "@iconify/react";
import "swiper/css";
import "swiper/css/effect-creative";
import ProductThumbnailSlider, {
  StyledSlideCard,
} from "./ProductThumbnailSlider";
import posthog from "posthog-js";
import NextImage from "next/image";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import GenuineProductBadge from "./GenuineProductBadge";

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
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  "& .MuiButton-root": {
    [theme.breakpoints.only("xs")]: {
      padding: 0,
      fontSize: 12,
      height: 40,
    },
  },
  "& .discount": {
    position: "absolute",
    top: 0,
    right: 0,
  },
}));

interface ProductItemCardComponentProps {
  _id: number;
  slug: string;
  price: number;
  name: string;
  products: any[];
  productLink: string;
  showSlider?: boolean;
  images: any[];
  category?: any;
  retailPrice: number;
  shopifyUrl: string;
  discount: any;
}

const ProductItemCardComponent = ({
  _id,
  slug,
  price,
  name,
  products,
  productLink,
  showSlider = true,
  images,
  category,
  retailPrice,
  shopifyUrl,
  discount,
}: ProductItemCardComponentProps) => {
 

  const calculateDiscount = (originalPrice: number, discount: number) => {
    const original = originalPrice;
    const discountPercent = discount;

    if (isNaN(original) || isNaN(discountPercent)) {
      return originalPrice;
    }
    const discountAmount = (discountPercent / 100) * original;
    const finalPrice = original - discountAmount;
    return finalPrice.toFixed(0);

  };
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // 🚫 Prevents triggering handleCardClick
    posthog.capture("addToCartBtn_clicked", {
      buttonName: "AddToCart",
      location: "homepage",
      shopifyUrl,
      productName: name,
    });
    window.open(shopifyUrl, "_blank");
  };

  return (
    <div style={{position:"relative"}}>
      <StyledProductBox onClick={handleAddToCart}  sx={{ cursor: "pointer" }}>
        {showSlider && (
          <Box
            component="div"
            className="card-image-wrapper product-items-slider"
          >
            <ProductThumbnailSlider data={products} />
          </Box>
        )}
        {!showSlider && (
          <Box component="div" className="card-image-wrapper">
            <StyledSlideCard>
              <NextImage
                quality={75}
                blurDataURL={images?.[0]?.url}
                className="next-image"
                src={images?.[0]?.url}
                fill={true}
                alt={name}
              />
            </StyledSlideCard>
          </Box>
        )}
        <Box p={2}>
          {category && (
            <Box pb={2} component="div" className="best-selling-badge">
              <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20">
                {category?.title}
              </span>
            </Box>
          )}
          <Box pb={1.5}>
            <Typography
              textAlign="left"
              fontWeight={500}
              className="line-clamp-2 h-10 text-black font-bold"
            >
              {name}
            </Typography>
            <GenuineProductBadge compact />
          </Box>
          <Box>
            <Grid container alignItems="center">
              <Grid item xs>
                <p className="text-xl font-semibold  text-green-700">
                  {calculateDiscount(retailPrice, discount?.value) ===
                    retailPrice && <>Rs.{retailPrice}/-</>}
                </p>
                {calculateDiscount(retailPrice, discount?.value) !==
                  retailPrice && (
                  <>
                    <Typography
                      sx={{ textDecoration: "line-through" }}
                      variant="body1"
                    >
                      Rs.{retailPrice}/-
                    </Typography>
                    <p className="text-lg font-semibold  text-green-700">
                      Rs.{calculateDiscount(retailPrice, discount?.value)}/-
                    </p>
                  </>
                )}
              </Grid>
              {shopifyUrl && (
                <Grid item>
                  <IconButton
                    onClick={() => {
                      window.open(shopifyUrl, "_blank");
                    }}
                    sx={(theme) => ({
                      backgroundColor: theme.palette.secondary.main,
                      color: theme.palette.common.white,
                      borderRadius: 1,
                      "&:hover": {
                        backgroundColor: theme.palette.secondary.main,
                      },
                    })}
                  >
                    <LocalMallIcon />
                  </IconButton>
                </Grid>
              )}
            </Grid>
          </Box>
        </Box>
      </StyledProductBox>
      {discount?.value && <Box component="div" className="ribbon">
        {discount?.value}% Flat Discount
      </Box>}
      
    </div>
  );
};

export default ProductItemCardComponent;
