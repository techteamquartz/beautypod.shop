import React, { Suspense } from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Skincare Treatment Guides",
  description:
    "Guides to BeautyPod skin treatments.",
  path: "/blog",
  index: false,
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
