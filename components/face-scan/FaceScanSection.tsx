"use client";
import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

interface FaceScanSectionProps {
  title?: string;
  titleColor?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  backgroundColor?: string;
  buttonColor?: string;
  buttonHoverColor?: string;
}

const FaceScanSection: React.FC<FaceScanSectionProps> = ({
  title = "SCAN YOUR <br /> FACE",
  titleColor = "#2b614f",
  description = "BeautyPod skincare studio blends expert care with AI driven skin analysis to offer natural, personalized treatments.",
  buttonText = "GET STARTED",
  buttonUrl = "https://skincare.leafwater.in/",
  imageSrc = "/images/scan_face.webp",
  imageAlt = "Face Scan Demo",
  backgroundColor = "#e9f6e9",
  buttonColor = "#2b614f",
  buttonHoverColor = "#225041",
}) => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  
  return (
    <section className="w-full flex flex-col">
      <div 
        className="flex flex-col sm:flex-col md:flex-row w-full min-h-[300px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px]"
        style={{ backgroundColor }}
      >
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-6 sm:p-8 md:p-12 lg:p-16 xl:p-20 order-2 md:order-1">
          <h2 
            className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-medium tracking-wider mb-3 sm:mb-4 md:mb-6"
            style={{ color: titleColor }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <p className="text-gray-800 text-sm sm:text-base mb-4 sm:mb-6 md:mb-8 leading-relaxed max-w-xl">
            {description}
          </p>
          <div>
            <button
              onClick={() => {
                window.open(buttonUrl, "_blank");
              }}
              className="text-white py-2 sm:py-2.5 px-4 sm:px-6 uppercase tracking-wide text-xs sm:text-sm transition-colors rounded-sm w-full sm:w-auto"
              style={{ 
                backgroundColor: buttonColor,
                ':hover': {
                  backgroundColor: buttonHoverColor
                } 
              } as React.CSSProperties}
            >
              {buttonText}
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 relative order-1 md:order-2 h-[250px] sm:h-[300px] md:h-auto">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority={!isMobile}
            loading={isMobile ? "lazy" : "eager"}
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default FaceScanSection;
