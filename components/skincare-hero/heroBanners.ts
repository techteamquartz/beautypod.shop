export type HeroBanner = {
  id: string;
  src: string;
  mobileSrc?: string;
  alt: string;
  href?: string;
  fit?: "cover" | "contain";
  square?: boolean;
  backgroundColor?: string;
};

/** Encode spaces / parentheses so Next Image loads reliably */
const bannerPath = (fileName: string) =>
  `/newbanners/${encodeURIComponent(fileName)}`;

/**
 * Promo banners only. The leaf "Nourish Your Skin" content slide
 * is always rendered last in SkincareHero — add new banners here.
 *
 * Desktop assets ≈ 1942×809 | Mobile assets ≈ 1122×1402
 */
export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "modifiedbanner6",
    src: bannerPath("banner 6 ( desktop ).png"),
    mobileSrc: bannerPath("banner 6 ( mobile ).png"),
    alt: "Product bundle offer",
    href: "/products?page=1&brandId=all&catId=All",
  },
  {
    id: "modifiedbanner7",
    src: bannerPath("Banner 7 ( desktop ).png"),
    mobileSrc: bannerPath("banner 7 ( mobile ).png"),
    alt: "Product bundle offer",
    href: "/products?page=1&brandId=all&catId=All",
  },
  {
    id: "mainbanner1",
    src: bannerPath("banner 1 ( desktop ) .png"),
    mobileSrc: bannerPath("banner 1 ( mobile ).png"),
    alt: "25% off on all products",
    href: "/products?page=1&brandId=all&catId=All",
  },
  {
    id: "modifiedbanner2",
    src: bannerPath("banner 2 ( desktop ) .png"),
    mobileSrc: bannerPath("banner 2 ( mobile ).png"),
    alt: "25% off on all products",
    href: "/products?page=1&brandId=brands%2F30861134&catId=All",
  },
  {
    id: "modifiedbanner3",
    src: bannerPath("banner 3 ( desktop ).png"),
    mobileSrc: bannerPath("banner 3 ( mobile ).png"),
    alt: "Product bundle offer",
    href: "/products?page=1&brandId=brands%2F50510834&catId=All",
  },
  {
    id: "modifiedbanner4",
    src: bannerPath("banner 4 ( desktop ).png"),
    mobileSrc: bannerPath("banner 4 ( mobile ).png"),
    alt: "Product bundle offer",
    href: "/products?page=1&brandId=brands%2F61596879&catId=All",
  },
  {
    id: "modifiedbanner5",
    src: bannerPath("banner 5 ( desktop ).png"),
    mobileSrc: bannerPath("banner 5 ( mobile ).png"),
    alt: "Product bundle offer",
    href: "/products?page=1&brandId=brands%2F62583085&catId=All",
  },

];
