"use client";

import React, { useState } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useRouter, usePathname } from "next/navigation";
import { APP_ROUTES } from "@/utils/routes";
import { scrollToSection } from "@/utils/actions";

interface MobileTabsProps {
  onClose: () => void;
  onCloseSearchBar: () => void;
}

const MobileTabs = ({ onClose, onCloseSearchBar }: MobileTabsProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [tabIndex, setTabIndex] = useState<number>(0);

  const handleNavigation = (routeName: string) => {
    onClose();
    onCloseSearchBar();
    router.push(routeName);
    if (typeof window === "undefined") return;
    const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.requestAnimationFrame(scrollTop);
    window.setTimeout(scrollTop, 80);
  };

  const handleProductsClick = () => {
    onClose();
    onCloseSearchBar();
    if (pathname === APP_ROUTES.root) {
      scrollToSection("products-section");
    } else {
      router.push(`${APP_ROUTES.root}#products`);
    }
  };

  return (
    <Tabs
      orientation="vertical"
      variant="scrollable"
      value={tabIndex}
      aria-label="menu-tabs"
      sx={{ borderRight: 1, borderColor: "divider" }}
    >
      <Tab
        onClick={() => handleNavigation(APP_ROUTES.root)}
        sx={{ alignItems: "flex-start" }}
        label="Home"
      />

      <Tab
        onClick={() => handleNavigation(APP_ROUTES.event)}
        sx={{ alignItems: "flex-start" }}
        label="Events"
      />

      <Tab
        onClick={() =>
          handleNavigation(
            `${APP_ROUTES.products}?page=1&brandId=all&catId=All`
          )
        }
        sx={{ alignItems: "flex-start" }}
        label="Products"
      />

      <Tab
        onClick={() => handleNavigation(APP_ROUTES.beautyPod)}
        sx={{ alignItems: "flex-start" }}
        label="Beauty POD"
      />

      <Tab
        onClick={() => handleNavigation(APP_ROUTES.services)}
        sx={{ alignItems: "flex-start" }}
        label="Services"
      />

      <Tab
        onClick={() => {
          onClose();
          onCloseSearchBar();
          window.open("https://skincare.leafwater.in/", "_blank");
        }}
        sx={{ alignItems: "flex-start" }}
        label="My Skincare"
      />

      <Tab
        onClick={() => handleNavigation(APP_ROUTES.memberShip)}
        sx={{ alignItems: "flex-start" }}
        label="Membership"
      />
      {/* <Tab
          onClick={() => {
            onClose();
            onCloseSearchBar();
            scrollToSection("blog");
          }}
          sx={{ alignItems: "flex-start" }}
          label="blog"
      /> */}
    </Tabs>
  );
};

export default MobileTabs;
