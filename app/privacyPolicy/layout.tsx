import React from "react";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How BeautyPod collects, uses and protects your personal data and skin analysis information.",
  path: "/privacyPolicy",
});

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
