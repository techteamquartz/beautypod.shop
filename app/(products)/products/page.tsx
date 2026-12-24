"use client";
import React, { Fragment, useCallback, useEffect, useState } from "react";
import {
  useLazyGetFilteredProductsQuery,
  useLazyGetProductCategoriesQuery,
} from "@/redux/api/products";
import { leafWaterProducts } from "@/utils/mockData";
import { Box, Grid, Pagination, styled } from "@mui/material";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { findCategory } from "@/utils/actions";
import ProductItemCardComponent from "@/components/cards/product-card/ProductItemCard";
import NoProductsFound from "@/components/no-products-found/NoProductsFound";
import { useDispatch } from "react-redux";
import { setProductsCount } from "@/redux/reducers/productsSlice";

const StyledProductsContainer = styled(Box)(({ theme }) => ({
  minHeight: `calc(55vh - 150px)`,
  display: "flex",
  paddingBottom: 150,
  flexDirection: "column",
  "& .__loading": {
    display: "flex",
    flexGrow: 1,
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
}));

const ProductsPage = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();

  const [
    getProductCategories,
    { data: dataCategories, isLoading: isLoadingCategories },
  ] = useLazyGetProductCategoriesQuery();
  const [getFilteredProducts, { data, isLoading, isFetching, isError }] =
    useLazyGetFilteredProductsQuery();

  useEffect(() => {
    getProductCategories({});
  }, []);

  useEffect(() => {
    if (searchParams.get("page")) {
      getFilteredProducts({
        page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
        ...(searchParams.get("catId") !== "all" && {
          catId: findCategory(
            searchParams.get("catId") as string,
            dataCategories?.data as any[]
          ) as string,
        }),
        search: searchParams.get("searchTerm") as string,
        limit: 50,
        ...(searchParams.get("brandId") &&
          searchParams.get("brandId") !== "all" && {
            brandId: searchParams.get("brandId") as any,
          }),
        hasBrand: searchParams.get("brandId") !== "all" ? true : false,
      });
    } else {
      router.replace(
        `${pathname}?page=1&brandId=all&catId=All`
      );
    }
  }, [searchParams, dataCategories]);

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const handleChangePage = (
    event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    router.push(pathname + "?" + createQueryString("page", page.toString()));
  };

  useEffect(() => {
    dispatch(
      setProductsCount({
        totalCount: data?.totalCounts,
        showProductsCount: data?.data?.[0]?.products?.length,
      })
    );
  }, [data?.totalCounts]);

  return (
    <Fragment>
      <StyledProductsContainer>
        {isFetching && isLoading && !data && !isError && (
          <div className="__loading">Loading...</div>
        )}
        {!isFetching && !isLoading && data && !isError && (
          <>
            {data?.totalCounts === 0 && (
              <div className="__loading">
                <NoProductsFound />
              </div>
            )}
            {data?.totalCounts !== 0 && (
              <Box>
                <Grid container spacing={2}>
                 
                  {/* {data?.data?.[0]?.products
                    ?.filter((product: any) => {
                      const discountValue = product?.discount?.value || 0;
                      const discountedPrice =
                        product.retailPrice -
                        product.retailPrice * (discountValue / 100);
                      return discountedPrice >= 500;
                    })
                    .map((product: any) => ( */}
                                      {data?.data?.[0]?.products?.map((product: any) => (
                      <Fragment key={product?._id}>
                        {product?.isShopifyAvailable && product?.shopifyUrl && (
                          <Grid item xs={6} md={3}>
                            <ProductItemCardComponent
                              {...product}
                              showSlider={false}
                              category={data?.data?.[0]?.category}
                            />
                          </Grid>
                        )}
                      </Fragment>
                    ))}
                </Grid>
              </Box>
            )}
          </>
        )}
      </StyledProductsContainer>
      <Grid container alignItems="center" justifyContent="center">
        <Grid item>
          {data && (
            <Pagination
              page={Number(searchParams.get("page")) || 1}
              showFirstButton
              showLastButton
              onChange={handleChangePage}
              count={Math.ceil(Number(data?.totalCounts) / 50)}
              variant="outlined"
              shape="rounded"
            />
          )}
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default ProductsPage;
