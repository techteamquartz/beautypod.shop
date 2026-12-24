"use client";
import React, { Fragment, useState } from "react";
import ProductCardComponent from "@/components/cards/product-card/ProductCard";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import { APP_COLORS } from "@/theme/colors/colors";
import { leafWaterProducts, products } from "@/utils/mockData";
import { Box, Grid, Typography, styled } from "@mui/material";
import CategoryTabs from "./Tabs";


const StyledTopSellingProducts=styled(ContainerComponent)(({theme})=>({
  
  "& .MuiTypography-h3":{
    [theme.breakpoints.only('xs')]:{
      fontSize:25
    }
  }
}))

const TopSellingProducts = () => {
  const [category, setCategory] = useState<string>("oil-skin-type");
  return (
    <StyledTopSellingProducts
      id="top-selling-products"
      maxWidth="xl"
      bgColor={APP_COLORS.NEAUTRAL}
      disableGutters
      showPadding={true}
    >
      <Grid container>
        <Grid item xs={12}>
          <Box
            sx={(theme) => ({
              paddingBottom: "70px",
              [theme.breakpoints.only('xs')]:{
                paddingBottom: "30px",
              }
            })}
          >
            <Typography textAlign="center" gutterBottom variant="h3">
              Top Selling Bundles
            </Typography>
            <Typography textAlign="center" variant="body1">
              Your skin deserves a night of luxury—restore, repair, and renew as
              you rest
            </Typography>
          </Box>
        </Grid>
        <Grid
          item
          container
          alignItems="center"
          justifyContent="center"
          xs={12}
        >
          <Grid item>
            <Box mb={5}>
              <CategoryTabs
                onTabChange={(category) => {
                  setCategory(category);
                }}
              />
            </Box>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <ContainerComponent showPadding={false} disableGutters maxWidth="lg">
            <Grid container spacing={{xs:1,md:2,sm:2,lg:2,xl:2}}>
              {leafWaterProducts
                ?.filter((item) => item.slug === category)
                .map((product, index) => (
                  <Fragment key={product._id}>
                    {index <= 3 && (
                      <Grid item xs={6} sm={6} md={3}>
                        <ProductCardComponent {...product} />
                      </Grid>
                    )}
                  </Fragment>
                ))}
            </Grid>
          </ContainerComponent>
        </Grid>
      </Grid>
    </StyledTopSellingProducts>
  );
};

export default TopSellingProducts;
