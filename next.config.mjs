/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental:{
    missingSuspenseWithCSRBailout: false,
  },
  // Addresses from the site that used to live on beautypod.shop.
  // Temporary for now; set permanent to true once the new sites are confirmed.
  async redirects() {
    return [
      {
        source: "/locations/:slug",
        destination: "https://leafwater.in/locations/:slug",
        permanent: false,
      },
      { source: "/privacy", destination: "/privacyPolicy", permanent: false },
      { source: "/terms", destination: "/termsAndConditions", permanent: false },
      { source: "/cookies", destination: "/privacyPolicy", permanent: false },
    ];
  },
  images: {
    // Images are already compressed, so serve them directly. This avoids
    // Vercel's paid image resizing, which fails with a 402 once the quota is used.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
