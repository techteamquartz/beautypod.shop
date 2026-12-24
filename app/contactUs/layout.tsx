import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Contact BeautyPod in Hyderabad",
  description:
    "Contact BeautyPod for skincare orders, treatments and AI skin analysis. Find our address in Jubilee Hills, Hyderabad, plus phone and email.",
  path: "/contactUs",
});

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
