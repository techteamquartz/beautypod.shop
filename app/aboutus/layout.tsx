import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "About BeautyPod",
  description:
    "BeautyPod is an online skincare store and AI skincare vending machine brand by Leaf Water, based in Jubilee Hills, Hyderabad. Learn what we do and how it works.",
  path: "/aboutus",
});

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
