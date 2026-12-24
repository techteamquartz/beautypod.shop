import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Skincare Membership",
  description:
    "See BeautyPod membership plans, pricing and benefits for regular skincare treatments and expert guidance in Hyderabad.",
  path: "/member-ship",
});

export default function MembershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
