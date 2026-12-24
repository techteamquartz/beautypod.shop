import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Thank You",
  description:
    "Thank you for contacting BeautyPod.",
  path: "/beauty-pod/thank-you",
  index: false,
});

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
