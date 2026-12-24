import { pageMetadata } from "@/utils/seo";
import React from "react";
import ContactUsHeader from "@/components/beauty-pod/ContactUsHeader";
import ContactInfo from "@/components/beauty-pod/ContactInfo";
import NewsletterSubscriptionBar from "@/components/beauty-pod/NewsletterSubscriptionBar";

export const metadata = pageMetadata({
  title: "Beauty POD Demo and Franchise Enquiries",
  description:
    "Get in touch about the AI skincare Beauty POD. Request a demo or franchise information.",
  path: "/beauty-pod/contact-us",
});

export default function ContactUs() {
  return (
    <main className="min-h-screen">
      <ContactUsHeader />
      <ContactInfo />
      <NewsletterSubscriptionBar />
    </main>
  );
}
