import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Return and Refund Policy",
  description:
    "BeautyPod return and refund policy: return window, non-returnable items, return shipping and refund times.",
  path: "/return-refund",
});

export default function ReturnRefundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
