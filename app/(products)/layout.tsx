import ProductIndex from "@/components/product-index/ProductIndex";
import ProductsLayout from "@/layouts/products-layout/ProductsLayout";
import { pageMetadata } from "@/utils/seo";
import React, { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Skincare Products Online",
  description:
    "Buy genuine skincare online at BeautyPod: sunscreens, serums, moisturisers, face washes and kits from Cetaphil, Minimalist, Foxtale, Plix and more.",
  path: "/products",
});

interface ProductsLayoutProps {
  children: React.ReactNode;
}

const ProductsViewLayout = ({ children }: ProductsLayoutProps) => {
  return (
    <>
      <Suspense fallback={<div className="min-h-screen" />}>
        <ProductsLayout>{children}</ProductsLayout>
      </Suspense>
      <ProductIndex />
    </>
  );
};

export default ProductsViewLayout;
