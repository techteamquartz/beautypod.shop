import React from 'react';
import Link from 'next/link';

interface GlowSectionProps {
  title?: string;
  description?: string;
  reachOutText?: string;
  scanNowText?: string;
  reachOutLink?: string;
  scanNowLink?: string;
  backgroundImage?: string;
}

const GlowSection: React.FC<GlowSectionProps> = ({
  title = "Designed For Your Glow",
  description = "Explore our expertly crafted treatments to bring out your healthiest skin.",
  reachOutText = "Follow On",
  scanNowText = "Scan Now",
  reachOutLink = "/contactUs",
  scanNowLink = "https://skincare.leafwater.in/",
  backgroundImage = "/banners/service.webp"
}) => {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition: 'center right'
        }}
      >
        {/* Overlay to enhance text visibility */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col justify-center h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl text-center lg:text-5xl font-base text-white mb-4">
            {title}
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-white/90 mb-8 text-center">
            {description}
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={reachOutLink} passHref>
              <button className="bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-8 rounded transition-all duration-300">
                {reachOutText}
              </button>
            </Link>
            
            <Link href={scanNowLink} passHref target="_blank">
              <button className="bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-8 rounded transition-all duration-300">
                {scanNowText}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlowSection;
