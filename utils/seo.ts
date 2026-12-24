import type { Metadata } from "next";

/** Public address of the store. Change it here if the domain ever changes. */
export const SITE_URL = "https://www.beautypod.shop";
export const RETAIL_SITE_URL = "https://leafwater.in";
export const SITE_NAME = "BeautyPod";

export const BRAND_SUMMARY =
  "BeautyPod is an online skincare store and AI skincare vending machine brand by Leaf Water, based in Hyderabad, India.";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  image?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  image = "/logos/beautypod-logo.png",
}: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["Beauty POD", "BeautyPod by Leaf Water"],
      url: SITE_URL,
      logo: `${SITE_URL}/logos/beautypod-logo.png`,
      description: BRAND_SUMMARY,
      email: "reachleafwater@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "SF 201, Second Floor, Road Number 55, Opp. Peddamma Gudi Entrance, Jubilee Hills",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500033",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Secunderabad" },
        { "@type": "State", name: "Telangana" },
        { "@type": "Country", name: "India" },
      ],
      parentOrganization: {
        "@type": "Organization",
        "@id": `${RETAIL_SITE_URL}/#organization`,
        name: "Leaf Water",
        url: RETAIL_SITE_URL,
      },
      sameAs: [
        "https://www.instagram.com/leafwater.skincare/",
        "https://www.youtube.com/@leafwaterskincare",
        "https://www.facebook.com/people/LEAF-WATER/61564112849210/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
