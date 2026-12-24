import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { styled } from "@mui/material/styles";
import { products } from "@/utils/mockData";
import { useMediaQuery, useTheme } from "@mui/material";

interface StyledCategoryTabsProps {
  onTabChange: (category: string) => void;
}

const StyledCategoryTabs = styled(Tabs)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  borderRadius: 50,
  width: 600,
  [theme.breakpoints.only("xs")]: {
    width: "100%",
    borderRadius: 0,
    margin: "0px auto",
  },

  "& .Mui-selected": {
    backgroundColor: theme.palette.secondary.main,
    color: `${theme.palette.common.white}!important`,
  },
}));

const CategoryTabs = ({ onTabChange }: StyledCategoryTabsProps) => {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
  const isMobileDevice = useMediaQuery(theme.breakpoints.only("xs"));
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    onTabChange(products[newValue].slug);
  };

  function a11yProps(index: number) {
    return {
      id: `category-${index}`,
      "aria-controls": `category-tabpanel-${index}`,
    };
  }

  return (
    <StyledCategoryTabs
      TabIndicatorProps={{
        style: {
          display: "none",
        },
      }}
      scrollButtons={false}
      variant={isMobileDevice ? "scrollable" : "fullWidth"}
      value={value}
      onChange={handleChange}
      aria-label="basic tabs example"
    >
      {products.map((product) => (
        <Tab label={product.category} {...a11yProps(0)} />
      ))}
    </StyledCategoryTabs>
  );
};

export default CategoryTabs;
