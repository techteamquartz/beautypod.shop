import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about BeautyPod: what it is, who runs it, delivery across India, returns, genuine products and how AI skin analysis works.",
  path: "/Faqs",
});

export default function FaqsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
