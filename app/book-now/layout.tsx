import React, { Suspense } from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Book an Appointment",
  description:
    "Book a BeautyPod skincare appointment.",
  path: "/book-now",
  index: false,
});

export default function BookNowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
