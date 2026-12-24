import { pageMetadata } from "@/utils/seo";
import HeroBannerTwo from "@/components/beauty-pod/HeroBannerTwo";
import CustomBusinessSection from "@/components/beauty-pod/CustomBusinessSection";
import ServicesOverview from "@/components/beauty-pod/ServicesOverview";
import HowItWorks from "@/components/beauty-pod/HowItWorks";
import KeyFeatures from "@/components/beauty-pod/KeyFeatures";
import InvestmentCTA from "@/components/beauty-pod/InvestmentCTA";
import ContactFormSection from "@/components/beauty-pod/ContactFormSection";
import NewsletterSubscriptionBar from "@/components/beauty-pod/NewsletterSubscriptionBar";

export const metadata = pageMetadata({
  title: "AI Skincare Vending Machine",
  description:
    "The Beauty POD is an AI skincare vending machine that analyses skin, recommends products and sells them on the spot.",
  path: "/beauty-pod",
});

const BeautyPodHomePage = () => {
  return (
    <>
      <HeroBannerTwo />
      <CustomBusinessSection />
      <ServicesOverview />
      <HowItWorks />
      <KeyFeatures />
      <InvestmentCTA />
      <ContactFormSection />
      <NewsletterSubscriptionBar />
    </>
  );
};

export default BeautyPodHomePage;
