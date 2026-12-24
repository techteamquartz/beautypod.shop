"use client";
import React, { Fragment, useState, useEffect } from "react";
import Toolbar from "@mui/material/Toolbar";
import MuiAppBar from "@mui/material/AppBar";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Drawer,
  Grid,
  IconButton,
  OutlinedInput,
  styled,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoNextImage from "next/image";
import logo from "../../public/logos/logo.svg";
import NavTabsComponent from "./NavTabs";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/utils/routes";
import MobileTabs from "./MobileTabs";
import SearchIcon from "@mui/icons-material/Search";
import useDebounce from "@/utils/useDebounce";
import { useLazyGetFilteredProductsQuery } from "@/redux/api/products";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { scrollToSection } from "@/utils/actions";

const StyledMuiAppBar = styled(MuiAppBar)(({ theme }) => ({
  "& .menu-icon-box": {
    display: "none",
    color: theme.palette.common.white,
    [theme.breakpoints.down("md")]: {
      display: "block",
    },
  },
  "& .logo-wrapper": {
    width: 200,
    height: 60,
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    overflow: "hidden",
    [theme.breakpoints.up("md")]: {
      width: 240,
      height: 64,
    },
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      objectPosition: "left center",
      display: "block",
    },
  },
  "& .nav-bar": {
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
  "& .next-image": {
    "&:hover": {
      cursor: "pointer",
    },
  },
  "& .drawer-menu": {
    width: 200,
    backgroundColor: "red",
    height: "100%",
  },
}));

const AppBarComponent = () => {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [openSearch, setOpenSearch] = useState<boolean>(false);
  const [getFilteredProducts, { data, isLoading, isFetching, isError }] =
    useLazyGetFilteredProductsQuery();
  const debouncedSearchTerm = useDebounce({
    delay: 500,
    value: searchTerm,
  });

  const handleDrawer = () => {
    setOpenSearch(false);
    setOpen(!open);
  };

  useEffect(() => {
    if (debouncedSearchTerm) {
      getFilteredProducts({
        page: 1,
        limit: 10,
        hasBrand: false,
        ...(debouncedSearchTerm && {
          search: debouncedSearchTerm,
        }),
      });
    }
  }, [debouncedSearchTerm]);
  const closeSearchBar = () => {
    setOpenSearch(false);
  };

  return (
    <Fragment>
      <StyledMuiAppBar
        position="fixed"
        color="primary"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Container disableGutters maxWidth="xl">
          <Toolbar>
            <Box component="div" className="menu-icon-box">
              <IconButton
                color="inherit"
                aria-label="open-side-menu"
                onClick={handleDrawer}
                edge="start"
              >
                <MenuIcon />
              </IconButton>
            </Box>
            <Box
              flexGrow={{ xs: 1, md: 0 }}
              display="flex"
              alignItems="center"
              alignContent="center"
            >
              <Box component="div" className="logo-wrapper">
                <img
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    router.replace(APP_ROUTES.root);
                    closeSearchBar();
                  }}
                  src="/logos/beautypod-logo.png"
                  alt="BeautyPOD — Powered by Leafwater"
                  width={240}
                  height={64}
                />
              </Box>
            </Box>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexGrow={1}
              component="div"
              className="nav-bar"
              pr={2}
            >
              <NavTabsComponent onCloseSearchBar={() => setOpenSearch(false)} />
            </Box>
            <Box>
              <IconButton
                onClick={() => {
                  setOpenSearch(!openSearch);
                }}
                size="medium"
              >
                <Icon
                  style={{ color: "white" }}
                  icon="majesticons:search-line"
                />
              </IconButton>
            </Box>
          </Toolbar>
          {openSearch && (
            <Card sx={{ borderRadius: 0 }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                  <OutlinedInput
                    fullWidth
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    startAdornment={
                      <Box mr={1}>
                        <SearchIcon />
                      </Box>
                    }
                    size="small"
                    placeholder="Search for products..."
                    autoFocus
                  />
                  <IconButton
                    aria-label="Close search"
                    onClick={() => {
                      setOpenSearch(false);
                      setSearchTerm("");
                    }}
                    size="medium"
                    sx={{ flexShrink: 0 }}
                  >
                    <Icon icon="mdi:close" width={24} height={24} />
                  </IconButton>
                </Box>
              </CardContent>
              {data?.data?.[0]?.products?.length > 0 && (
                <CardContent>
                  <Grid container spacing={1}>
                    {data?.data?.[0]?.products?.map((product: any) => (
                      <Grid xs={12} key={product._id} item>
                        {product?.isShopifyAvailable && (
                          <Link
                            className="font-normal text-sm text-gray-400 hover:text-green-800 hover:font-bold"
                            target="_blank"
                            href={product?.shopifyUrl}
                          >
                            {product.name}
                          </Link>
                        )}
                      </Grid>
                    ))}
                    {}
                    <Grid item xs={12}>
                      <Button
                        sx={{ marginTop: 1 }}
                        endIcon={<Icon icon="mynaui:arrow-right" />}
                        variant="outlined"
                        onClick={() => {
                          setOpenSearch(false);
                          router.push(`${APP_ROUTES.products}`);
                        }}
                      >
                        View All Products
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              )}
              {data?.data?.[0]?.products?.length <= 0 && (
                <CardContent>
                  <Typography>No Products Found</Typography>

                  <Grid item xs={12}>
                    <Button
                      sx={{ marginTop: 1 }}
                      endIcon={<Icon icon="mynaui:arrow-right" />}
                      variant="outlined"
                      onClick={() => {
                        setOpenSearch(false);
                        router.push(`${APP_ROUTES.products}`);
                      }}
                    >
                      View All Products
                    </Button>
                  </Grid>
                </CardContent>
              )}
            </Card>
          )}
        </Container>
      </StyledMuiAppBar>
      {open && (
        <Drawer open={open} onClose={() => setOpen(!open)}>
          <Box
            width={200}
            sx={{ paddingTop: "70px" }}
            component="div"
            className="drawer-menu"
          >
            <MobileTabs
              onClose={() => setOpen(false)}
              onCloseSearchBar={() => setOpenSearch(false)}
            />{" "}
          </Box>
        </Drawer>
      )}
    </Fragment>
  );
};

export default AppBarComponent;
