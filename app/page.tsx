import BrandPartners from "@/views/landing-page/brand-partners/BrandPartners";
import ClientVideosView from "@/views/landing-page/client-videos/ClientVideos";
import FaceScanSection from "@/components/face-scan/FaceScanSection";
import TestimonialsSlider from "@/components/testimonials/TestimonialsSlider";
import TopSellingProductsSlider from "@/components/top-selling-products/TopSellingProductsSlider";
import TopsellingProdcutsBundles from "@/components/topSellingProductBundles/TopsellingProdcutsBundles";
import React, { Fragment } from "react";
import AboutBeautyPod from "@/components/about-beautypod/AboutBeautyPod";
import { pageMetadata } from "@/utils/seo";
import SkincareTreatments from "@/components/skincare/SkincareTreatments";
import SkincareHero from "@/components/skincare-hero/SkincareHero";

export const metadata = {
  ...pageMetadata({
    title: "BeautyPod | Buy Skincare Online in Hyderabad & India",
    description:
      "Shop genuine skincare from Cetaphil, Minimalist, Foxtale, Plix, Neutrogena and more at BeautyPod. Delivery in Hyderabad, Secunderabad and across India.",
    path: "/",
  }),
  title: { absolute: "BeautyPod | Buy Skincare Online in Hyderabad & India" },
};

const HomePage = () => {
  return (
    <Fragment>
      <SkincareHero/>
      <TopsellingProdcutsBundles />
      <TopSellingProductsSlider />
      <ClientVideosView />
      {/* <FaceScanSection 
        title="SCAN YOUR <br /> FACE" 
        description="BeautyPod skincare studio blends expert care with AI driven skin analysis to offer natural, personalized treatments."
        buttonText="GET STARTED"
        buttonUrl="https://skincare.leafwater.in/"
        imageSrc="/images/scan_face.webp"
      /> */}
      <TestimonialsSlider />
      <SkincareTreatments />
      <BrandPartners />
      <AboutBeautyPod />
    </Fragment>
  );
};

export default HomePage;
