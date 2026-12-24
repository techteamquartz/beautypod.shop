import React from "react";
import BeautyPodSubNav from "@/components/beauty-pod/BeautyPodSubNav";
import FooterSection from "@/components/beauty-pod/FooterSection";

export default function BeautyPodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="beauty-pod-section bg-white">
      <BeautyPodSubNav />
      {children}
      <FooterSection />
    </div>
  );
}
