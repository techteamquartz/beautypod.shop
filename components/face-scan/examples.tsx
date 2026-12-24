import React from 'react';
import FaceScanSection from './FaceScanSection';

/**
 * Examples of how the reusable FaceScanSection can be used with different props
 */
export const ExampleUsage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Example 1: Product promotion */}
      <FaceScanSection 
        title="NEW <br /> PRODUCT" 
        titleColor="#502b61"
        description="Discover our latest skincare formula with natural ingredients that revitalize your skin and restore its natural glow."
        buttonText="SHOP NOW"
        buttonUrl="/products"
        imageSrc="/images/1.webp"
        imageAlt="Product Showcase"
        backgroundColor="#f6e9f6"
        buttonColor="#502b61"
        buttonHoverColor="#41224f"
      />
      
      {/* Example 2: Special offer */}
      <FaceScanSection 
        title="SUMMER <br /> SPECIAL" 
        titleColor="#614f2b"
        description="Get 20% off on all treatments this summer. Book your appointment today and experience our premium services."
        buttonText="BOOK NOW"
        buttonUrl="/appointment"
        imageSrc="/images/10.webp"
        imageAlt="Summer Special"
        backgroundColor="#f6f2e9"
        buttonColor="#614f2b"
        buttonHoverColor="#504020"
      />
      
      {/* Example 3: Event promotion */}
      <FaceScanSection 
        title="JOIN OUR <br /> WORKSHOP" 
        titleColor="#2b4161"
        description="Learn skincare techniques from our experts in an interactive workshop. Limited spots available!"
        buttonText="REGISTER"
        buttonUrl="/events"
        imageSrc="/banners/1.webp"
        imageAlt="Workshop Event"
        backgroundColor="#e9eef6"
        buttonColor="#2b4161"
        buttonHoverColor="#223450"
      />
    </div>
  );
};

export default ExampleUsage;
