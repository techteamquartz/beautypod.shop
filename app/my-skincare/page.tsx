import { pageMetadata } from "@/utils/seo";
import React from "react";

export const metadata = pageMetadata({
  title: "AI Skin Analysis",
  description:
    "Scan your skin online and get personalised skincare product recommendations from BeautyPod.",
  path: "/my-skincare",
});

const MySkinCarePage = () => {
  return (
    <div>
      <h1 className="py-6 text-center text-3xl text-[#2b614f]">AI Skin Analysis</h1>
      <iframe
        title="AI skin analysis"
        src="https://skincare.leafwater.in/"
        //src="https://shop.leafwater.in/collections/skin-care-boxes"
        style={{
            overflow:'hidden',
            width:"100%",
            height:"100vh"
        }}
        height="100%"
        width="100%"
      ></iframe>
    </div>
  );
};

export default MySkinCarePage;
