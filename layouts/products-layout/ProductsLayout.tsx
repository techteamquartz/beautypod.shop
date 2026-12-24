"use client";
import React, {
  useCallback,
  useEffect,
  useState,
  Fragment,
} from "react";
import Grid from "@mui/material/Grid";
import {
  Box,
  Button,
  Link,
  Typography,
  styled,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useForm } from "react-hook-form";
import ContainerComponent from "@/components/shared/container/ContainerComponent";
import RadioGroupSelectionComponent from "@/components/form-fields/RadioGropSelection";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import FormControl from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";
import SearchIcon from "@mui/icons-material/Search";
import { useSelector } from "react-redux";
import useDebounce from "@/utils/useDebounce";
import {
  useGetAllBrandsQuery,
  useLazyGetProductCategoriesQuery,
} from "@/redux/api/products";
import SkincareHero from "@/components/skincare-hero/SkincareHero";
import TopsellingProdcutsBundles from "@/components/topSellingProductBundles/TopsellingProdcutsBundles";
import { appBarSize } from "@/utils/constants";

interface ProductsLayoutProps {
  children: React.ReactNode;
}

const StyledFilters = styled(Box)(({ theme }) => ({
  width: "100%",
  backgroundColor: theme.palette.common.white,
  height: "max-content",
  borderRadius: 5,
  padding: 30,
  boxShadow: `0 0 4px #02020224`,
  position: "sticky",
  top: 100,
  "& .MuiTypography-h5": {
    fontWeight: 700,
  },
  "& .filter-header": {
    "& .MuiTypography-subtitle1": {
      fontWeight: 600,
    },
  },
  "& .filter-content": {
    marginTop: 30,
    "& .MuiTypography-subtitle1": {
      fontWeight: 700,
    },
  },
  "& .MuiAccordionSummary-root": {
    padding: 0,
    fontWeight: 600,
    fontSize: 18,
  },
  "& .MuiAccordionDetails-root": {
    padding: 0,
  },
  "& span": {
    color: theme.palette.primary.main,
  },
}));

const ProductsLayout = ({ children }: ProductsLayoutProps) => {
  const pathname = usePathname();
  const theme = useTheme();
  const { data, isLoading } = useGetAllBrandsQuery({});
  const [brands, setBrands] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const isXsDevice = useMediaQuery(theme.breakpoints.only("xs"));
  const isSmDevice = useMediaQuery(theme.breakpoints.down("sm"));
  const productCount = useSelector((state: any) => state.productsSlice);
  const [
    getProductCategories,
    { data: dataCategories, isLoading: isLoadingCategories },
  ] = useLazyGetProductCategoriesQuery();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce({
    delay: 500,
    value: searchTerm,
  });
  const searchParams = useSearchParams();
  const { control, reset } = useForm({
    mode: "all",
  });

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const handleChangeCategory = (value: string) => {
    router.push(pathname + "?" + createQueryString("catId", value));
  };
  const handleChangeBrands = (value: string) => {
    router.push(pathname + "?" + createQueryString("brandId", value));
  };
  const checkDevice = () => {
    if (isXsDevice) {
      return 10;
    } else if (isSmDevice) {
      return 35;
    } else {
      return 50;
    }
  };
  useEffect(() => {
    if (data?.data) {
      setBrands([{ name: "All", _id: "all" }, ...data?.data]);
    }
  }, [data]);
  useEffect(() => {
    const initialSearch = searchParams.get("searchTerm") || "";
    setSearchTerm(initialSearch);
  }, []);
  useEffect(() => {
    const currentSearch = searchParams.get("searchTerm");
    if (debouncedSearchTerm && currentSearch !== debouncedSearchTerm) {
      router.push(
        pathname +
          "?" +
          createQueryString("searchTerm", debouncedSearchTerm) +
          "&" +
          createQueryString("page", "1")
      );
      return;
    }

    if (!debouncedSearchTerm && currentSearch) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("searchTerm");
      params.set("page", "1");
      router.push(pathname + "?" + params.toString());
    }
  }, [debouncedSearchTerm, searchParams, pathname]);

  useEffect(() => {
    if (searchParams) {
      reset({
        ...(searchParams?.get("brandId") && {
          brandId: searchParams?.get("brandId"),
        }),
        ...(searchParams?.get("catId") && {
          catId: searchParams?.get("catId"),
        }),
      });
    }
  }, [searchParams, brands]);

  useEffect(() => {
    getProductCategories({});
  }, []);

  // Always start at top so hero banners are visible when opening Products
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.getElementById("products-page-top")?.scrollIntoView({
        block: "start",
        behavior: "auto",
      });
    };
    scrollTop();
    const t = window.setTimeout(scrollTop, 50);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <Fragment>
      <Box id="products-page-top" component="div">
        <SkincareHero />
      </Box>
      <TopsellingProdcutsBundles />
      <Box
        id="products-listing"
        component="div"
        sx={{ scrollMarginTop: `${appBarSize}px` }}
      >
      <ContainerComponent paddingTop={checkDevice()}>
      <Grid
        container
        spacing={2}
        justifyContent="space-between"
        sx={{ overflowAnchor: "none" }}
      >
        <Grid item xs={12} sm={6} md={6}>
          <Box
            sx={(theme) => ({
              overflowAnchor: "none",
              [theme.breakpoints.only("xs")]: {
                pl: 1,
                pt: 2,
              },
            })}
          >
            <Typography sx={{ fontWeight: 600 }} variant="h5">
              <Box
                display="inline-block"
                marginRight={1}
                sx={(theme) => ({ color: theme.palette.primary.main })}
              >
                {searchParams?.get("catId")}
              </Box>
              Products
            </Typography>
            {productCount?.totalCount !== 0 && (
              <Typography variant="body2">
                Showing <b>{productCount?.showProductsCount}</b> results in{" "}
                <b>{productCount?.totalCount}</b> items
              </Typography>
            )}
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <FormControl
            sx={(theme) => ({
              width: "100%",
              [theme.breakpoints.only("xs")]: {
                width: "100%",
              },
            })}
          >
            <OutlinedInput
              fullWidth={true}
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              startAdornment={
                <Box mr={1}>
                  <SearchIcon />
                </Box>
              }
              size="small"
              placeholder="Search for products..."
            />
          </FormControl>
        </Grid>
      </Grid>
      <Box mt={4}>
        <Grid container spacing={4}>
          <Grid item md={3}>
            <StyledFilters>
              <Box component="div" className="filter-header">
                <Grid container alignItems="center">
                  <Grid item xs>
                    <Typography variant="subtitle1" component="h6">
                      Filters
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Button
                      href="/products?page=1"
                      variant="outlined"
                      size="medium"
                    >
                      Clear
                    </Button>
                  </Grid>
                </Grid>
              </Box>
              <Box component="div" className="filter-content">
                <Accordion
                  defaultExpanded={isSmDevice ? false : true}
                  elevation={0}
                  disableGutters={true}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    Brands
                  </AccordionSummary>
                  <AccordionDetails>
                    <RadioGroupSelectionComponent
                      control={control}
                      name="brandId"
                      id="filter-concern"
                      targetValue="_id"
                      gridItemProps={{
                        xs: 12,
                      }}
                      options={brands || []}
                      defaultValues={searchParams.get("brandId") as string}
                      varient="CHECK_BOX_BUTTON"
                      labelName="name"
                      onChange={(data) => {
                        handleChangeBrands(data.target.value as string);
                      }}
                    />
                  </AccordionDetails>
                </Accordion>
                <Accordion
                  defaultExpanded={isSmDevice ? false : true}
                  elevation={0}
                  disableGutters={true}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    Categories
                  </AccordionSummary>
                  <AccordionDetails>
                    <RadioGroupSelectionComponent
                      control={control}
                      name="catId"
                      id="catId"
                      targetValue="title"
                      gridItemProps={{
                        xs: 12,
                      }}
                      options={dataCategories?.data || []}
                      defaultValues={searchParams.get("catId") as string}
                      varient="CHECK_BOX_BUTTON"
                      labelName="title"
                      onChange={(data) => {
                        handleChangeCategory(data.target.value as string);
                      }}
                    />
                  </AccordionDetails>
                </Accordion>
              </Box>
            </StyledFilters>
          </Grid>
          <Grid item md={9}>
            {children}
          </Grid>
        </Grid>
      </Box>
    </ContainerComponent>
      </Box>
    </Fragment>
  );
};

export default ProductsLayout;
