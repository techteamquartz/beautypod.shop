import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Facials and Skin Treatments in Hyderabad",
  description:
    "Book facials and skin treatments in Jubilee Hills, Hyderabad, including BB Glow, LED facial, clarifying and under-eye treatments. See prices.",
  path: "/services",
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
