import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Shipping and Delivery Policy",
  description:
    "BeautyPod ships skincare across India. See order processing times, delivery times, charges and tracking.",
  path: "/shippingAndDelivery",
});

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
