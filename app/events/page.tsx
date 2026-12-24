import { pageMetadata } from "@/utils/seo";
import CustomBusinessSection from "@/components/CustomBusinessSection";
import EventHero from "@/components/event-hero/EventHero";
import FaceScanSection from "@/components/face-scan/FaceScanSection";
import SplitSection from "@/components/split-section/SplitSection";
import BrandPartners from "@/views/landing-page/brand-partners/BrandPartners";
import { Box, Typography } from "@mui/material";

export const metadata = pageMetadata({
  title: "AI Beauty and Skincare Events in Hyderabad",
  description:
    "Events, panels and product showcases on AI, skincare and beauty technology from BeautyPod in Hyderabad.",
  path: "/events",
});

const EventPage = () => {
  return (
    <div>
      <EventHero />
      <CustomBusinessSection />
      <FaceScanSection
        title="COME FIND US"
        description="Spanning across 5,85,000 sq ft, with a capacity to hold up to 1,000 start-ups, the massive infrastructure is more than just an incubator. We are a community, a catalyst, and a driving force behind the future of entrepreneurship."
        buttonText="Location"
        buttonUrl="https://www.google.com/maps/dir//20,+Inorbit+Mall+Rd,+Vittal+Rao+Nagar,+Madhapur,+Hyderabad,+Telangana+500032/@17.4345337,78.2968167,28701m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3bcb93e37831f177:0x32d4499d34baaa78!2m2!1d78.3792185!2d17.4345506?entry=ttu&g_ep=EgoyMDI1MDgxOC4wIKXMDSoASAFQAw%3D%3D"
        imageSrc="/banners/location.webp"
      />

      <Box pt={10} pb={10} component="div" className="split-section">
        <Typography variant="h4" textAlign="center">
          Shaping the future of beauty and technology
        </Typography>
      </Box>
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/13.webp"
        title="PANEL DISCUSSION"
        description="AI meets aesthetic. The new era of skincare and beauty."
        imageOnRight={true}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/14.webp"
        title="SPEAKER SESSIONS"
        description="Reimagining beauty : Innovation and disruption in skin tech funding and scaling up in the skincare and beauty industry."
        imageOnRight={false}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/15.webp"
        title="PRODUCT HIGHLIGHTS"
        description="Represented by top brands, venture capitalists, private investors and industry experts."
        imageOnRight={true}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/16.webp"
        title="FACILITATION AND AWARDS CEREMONY"
        description="Recognizing the industry stalwarts and dignitaries"
        imageOnRight={false}
        titleColor="#2e7d32"
      />
      <SplitSection
        maxWidth="xl"
        imageUrl="/images/17.webp"
        title="NETWORKING SESSION"
        description="Your chance to network and grow in the beauty and skincare industry"
        imageOnRight={true}
        titleColor="#2e7d32"
      />
      <BrandPartners />
    </div>
  );
};

export default EventPage;
