import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Beauty POD Manufacturing",
  description:
    "How Beauty POD skincare vending machines are made, with white-label and custom options.",
  path: "/beauty-pod/manufacturing",
});

export default function ManufacturingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
