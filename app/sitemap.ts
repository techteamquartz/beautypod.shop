import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/seo";
import { treatments } from "@/utils/treatments";

const paths = [
  "",
  "/products",
  "/skincare-hyderabad",
  "/services",
  ...treatments.map(({ slug }) => `/treatments/${slug}`),
  "/my-skincare",
  "/member-ship",
  "/beauty-pod",
  "/beauty-pod/software",
  "/beauty-pod/technology",
  "/beauty-pod/manufacturing",
  "/beauty-pod/contact-us",
  "/aboutus",
  "/Faqs",
  "/contactUs",
  "/events",
  "/shippingAndDelivery",
  "/return-refund",
  "/privacyPolicy",
  "/termsAndConditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
