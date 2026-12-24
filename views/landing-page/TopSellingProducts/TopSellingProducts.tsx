"use client";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import {
  useLazyGetProductCategoriesQuery,
  useLazyGetTopSellingProductsQuery,
} from "@/redux/api/products";
import { APP_COLORS } from "@/theme/colors/colors";
import { Box, Button, Grid, styled, Typography } from "@mui/material";
import React, { useEffect } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import ProductItemCardComponent from "@/components/cards/product-card/ProductItemCard";
import { useRouter } from "next/navigation";
import Link from "next/link";

const StyledTop20Products = styled(ContainerComponent)(({ theme }) => ({
  "& .MuiTypography-h3": {
    [theme.breakpoints.only("xs")]: {
      fontSize: 25,
    },
  },
}));

const Top20Products = () => {
  const router = useRouter();
  const [getTopSellingProducts, { data }] = useLazyGetTopSellingProductsQuery();
  const [getFilteredProducts, { data: dataCategory }] =
    useLazyGetProductCategoriesQuery();
  useEffect(() => {
    getTopSellingProducts({});
  }, []);

  return (
    <StyledTop20Products
      id="top-selling-products"
      maxWidth="xl"
      bgColor={APP_COLORS.white}
      disableGutters
      showPadding={true}
    >
      <Grid container>
        <Grid item xs={12}>
          <Typography textAlign="center" gutterBottom variant="h3">
            Top Selling Products
          </Typography>
          <Typography textAlign="center" variant="body1">
            Your skin deserves a night of luxury—restore, repair, and renew as
            you rest
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Box>
            <div className="max-w-7xl mx-auto p-4">
              {/* Summer Special Offer */}
              <div className="bg-green-100 border-l-4 border-green-500 p-4 mb-4">
                <div className="flex justify-center items-center text-center">
                  <span className="text-green-800 font-medium">
                    <span className="ml-2 mr-2 bg-green-200 px-3 py-1 rounded text-green-800 font-bold">
                     Special offer
                    </span>{" "}
                    Flat 15% Off On All Skincare Products
                  </span>
                </div>
              </div>
            </div>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Box
            mt={5}
            sx={(theme) => ({})}
            component="div"
            className="home-banner-swiper"
          >
            <Swiper
              // slidesPerView={5}
              spaceBetween={10}
              loop={true}
              breakpoints={{
                320: {
                  slidesPerView: 1.5,
                },
                375: {
                  slidesPerView: 1.5,
                },
                425: {
                  slidesPerView: 1.5,
                },
                768: {
                  slidesPerView: 4,
                },
                1024: {
                  slidesPerView: 5,
                },
              }}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={true}
              modules={[Autoplay, Navigation]}
            >
              {data?.data?.map((product) => (
                <>
                  {product?.isShopifyAvailable && (
                    <SwiperSlide key={product._id}>
                      {/* <Link href={`/products}`} passHref> */}
                      <Box component="div" pt={2} pb={2}>
                        <ProductItemCardComponent
                          {...product}
                          showSlider={false}
                        />
                      </Box>
                      {/* </Link> */}
                    </SwiperSlide>
                  )}
                </>
              ))}
            </Swiper>
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          container
          alignItems="center"
          justifyContent="center"
        >
          <Grid item>
            <Box pt={5}>
              <Button
                onClick={() => {
                  router.push("/products");
                }}
                className=""
                color="inherit"
                fullWidth={true}
                variant="contained"
                size="large"
              >
                See More
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </StyledTop20Products>
  );
};

export default Top20Products;
