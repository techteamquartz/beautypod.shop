import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and conditions for BeautyPod services, appointments and AI skin analysis.",
  path: "/termsAndConditions",
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
