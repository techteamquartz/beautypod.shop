"use client";
import React, { useEffect, useState } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { styled } from "@mui/material/styles";
import { useRouter, usePathname } from "next/navigation";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  FormControl,
  Grid,
  TextField,
  Autocomplete,
  CircularProgress,
  IconButton,
} from "@mui/material";
import useDebounce from "@/utils/useDebounce";
import { useLazyGetFilteredProductsQuery } from "@/redux/api/products";
import { APP_ROUTES } from "@/utils/routes";

// ------------------ Interface for props ------------------
interface NavTabsComponentProps {
  onCloseSearchBar: () => void;
}

// ------------------ Styled Components ------------------
const StyledTabsList = styled(Tabs)(({ theme }) => ({
  "& .MuiTabs-indicator": {
    display: "none",
  },
  "& .Mui-selected": {
    color: `rgb(252 200 122) !important`,
  },
}));

const StyledTab = styled(Tab)<{ ref?: React.Ref<HTMLDivElement> }>(
  ({ theme }) => ({
    color: theme.palette.common.white,
    "&.Mui-selected": {
      color: `rgb(252 200 122) !important`,
    },
  })
);

const getTabValueFromPath = (pathname: string): string | false => {
  if (pathname === APP_ROUTES.root) return "1";
  if (pathname.startsWith(APP_ROUTES.event)) return "7";
  if (pathname.startsWith(APP_ROUTES.products)) return "2";
  if (pathname.startsWith(APP_ROUTES.beautyPod)) return "3";
  if (pathname.startsWith(APP_ROUTES.services)) return "4";
  if (pathname.startsWith(APP_ROUTES.memberShip)) return "6";
  return false;
};

const NavTabsComponent = ({ onCloseSearchBar }: NavTabsComponentProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce({ value: searchTerm, delay: 500 });

  const router = useRouter();
  const pathname = usePathname();
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const tabIndex = getTabValueFromPath(pathname);

  const [options, setOptions] = useState<string[]>([]);
  const [triggerSearch, { data, isFetching }] =
    useLazyGetFilteredProductsQuery();
  const handleNavigation = (routeName: string) => {
    onCloseSearchBar(); // 👈 Close search bar
    router.push(routeName);
    if (typeof window === "undefined") return;
    const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.requestAnimationFrame(scrollTop);
    window.setTimeout(scrollTop, 80);
  };

  // Update search query in URL
  useEffect(() => {
    const current = new URLSearchParams(window.location.search).get(
      "searchTerm"
    );
    if (debouncedSearchTerm && debouncedSearchTerm !== current) {
      const params = new URLSearchParams();
      params.set("searchTerm", debouncedSearchTerm);
      router.push(`/products?${params.toString()}`);
    }
  }, [debouncedSearchTerm]);

  // Fetch product suggestions
  useEffect(() => {
    if (debouncedSearchTerm) {
      triggerSearch({ search: debouncedSearchTerm, limit: 10 }).then((res) => {
        const products = res?.data?.data;
        if (Array.isArray(products) && products.length > 0) {
          const names = products.map((p: any) => p.name);
          setOptions(names);
        } else {
          setOptions([]);
        }
      });
    } else {
      setOptions([]);
    }
  }, [debouncedSearchTerm]);

  return (
    <>
      <StyledTabsList value={tabIndex}>
        <StyledTab
          value="1"
          label="Home"
          onClick={() => handleNavigation(APP_ROUTES.root)}
          ref={anchorRef}
        />
        <StyledTab
          value="7"
          label="Events"
          onClick={() => handleNavigation(APP_ROUTES.event)}
        />
        <StyledTab
          value="2"
          label="Products"
          onClick={() =>
            handleNavigation(
              `${APP_ROUTES.products}?page=1&brandId=all&catId=All`
            )
          }
        />
        <StyledTab
          value="3"
          label="Beauty POD"
          onClick={() => handleNavigation(APP_ROUTES.beautyPod)}
        />
        <StyledTab
          value="4"
          label="Services"
          onClick={() => handleNavigation(APP_ROUTES.services)}
        />
        <StyledTab
          value="5"
          label="My Skincare"
          onClick={() => {
            onCloseSearchBar(); // Close before external nav
            window.open("https://skincare.leafwater.in/", "_blank");
          }}
        />
        <StyledTab
          value="6"
          label="Membership"
          onClick={() => handleNavigation(APP_ROUTES.memberShip)}
        />
        {/* <StyledTab
          value="6"
          label="Blogs"
          onClick={() => handleNavigation(APP_ROUTES.blog)}
        /> */}
      </StyledTabsList>
    </>
  );
};

export default NavTabsComponent;
