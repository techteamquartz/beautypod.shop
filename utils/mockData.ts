import { APP_COLORS } from "@/theme/colors/colors";
import { shopfyLink } from "./constants";
import paymentLink from "razorpay/dist/types/paymentLink";

export const homeSlideData = [
  {
    mediaType: "image",
    title: "Scan your face",
    showBgImage: true,
    contentAlign: "center",
    message:
      "BeautyPod blends expert care with AI-driven skin analysis to offer natural, personalized treatments. We focus on clean beauty, balance, and real results.",
    imgUrl: "/banners/1.webp",
    btnColor: "secondary",
    titleColor: APP_COLORS.white,
    contentColor: APP_COLORS.white,
    overlayTextColor:APP_COLORS.yellow,
    videoUrl: null,
  },
  {
    mediaType: "video",
    showBgImage: false,
    contentAlign: null,
    title: "Experience Skincare Like Never Before",
    message:
      "Step into our immersive studio, where advanced AI technology meets luxurious skincare treatments. Discover personalized consultations, in-depth skin analyses, and curated treatments that address your specific skin needs. Experience the future of skincare in a setting designed to pamper and transform",
    imgUrl: "/images/studio.webp",
    btnColor: "secondary",
    titleColor: APP_COLORS.white,
    contentColor: APP_COLORS.white,
    overlayTextColor:APP_COLORS.yellow,
    videoUrl:
      shopfyLink +
      "/cdn/shop/videos/c/vp/1bbc7ac6bd8c4922a983ad1e8ca2247c/1bbc7ac6bd8c4922a983ad1e8ca2247c.HD-1080p-7.2Mbps-31903933.mp4?v=0",
  },
  {
    showBgImage: true,
    mediaType: "image",
    title: "Our AI Analysis Engine",
    message:
      "Say hello to flawless skin with our revolutionary Skin Analysis AI. Our intelligent system evaluates your skin’s unique characteristics and lifestyle factors to recommend the perfect products for you. Achieve your best skin ever with precision, care, and innovation..",
    imgUrl: "/banners/Mb3.webp",
    btnColor: "primary",
    titleColor: APP_COLORS.primary,
    contentColor: APP_COLORS.darkGray,
    videoUrl: null,
    contentAlign: null,
    overlayTextColor: "#000",
  },
];
export const homeSkinroutenVideos = [
  {
    thubnail: "/images/1.webp",
    videoUrl:
      "https://leafwater.in/cdn/shop/videos/c/vp/1bbc7ac6bd8c4922a983ad1e8ca2247c/1bbc7ac6bd8c4922a983ad1e8ca2247c.HD-1080p-7.2Mbps-31903933.mp4?v=0",
    title: "Skinrouten Video 1",
  },
  {
    thubnail: "/images/6.webp",
    videoUrl: "/videos/6.mp4",
    title: "Skinrouten Video 1",
  },
  {
    thubnail: "/images/2.webp",
    videoUrl:
      "https://leafwater.in/cdn/shop/videos/c/vp/396aac57a7aa459bb941c510a147b4f0/396aac57a7aa459bb941c510a147b4f0.HD-1080p-7.2Mbps-31452070.mp4?v=0",
    title: "Skinrouten Video 2",
  },
  {
    thubnail: "/images/3.webp",
    videoUrl: "/videos/3.mp4",
    title: "Skinrouten Video 3",
  },
  {
    thubnail: "/images/4.webp",
    videoUrl: "/videos/4.mp4",
    title: "Skinrouten Video 4",
  },
  {
    thubnail: "/images/5.webp",
    videoUrl: "/videos/5.mp4",
    title: "Skinrouten Video 5",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl: "/videos/7.mp4",
    title: "Skinrouten Video 7",
  },
];
export const homeClientTestimonials = [
  {
    before: "/testimonials/1-before.jpg",
    after: "/testimonials/1-after.webp",
  },
  {
    before: "/testimonials/2-before.webp",
    after: "/testimonials/2-after.webp",
  },
  {
    before: "/testimonials/3-before.webp",
    after: "/testimonials/3-after.jpg",
  },
  {
    before: "/testimonials/1-before.jpg",
    after: "/testimonials/1-after.webp",
  },
  {
    before: "/testimonials/2-before.webp",
    after: "/testimonials/2-after.webp",
  },
  {
    before: "/testimonials/3-before.webp",
    after: "/testimonials/3-after.jpg",
  },
];

export const BrandLogos = [
  {
    name: "Kaya",
    imgUrl: "/logos/kaya.png",
  },
  {
    name: "Loreal",
    imgUrl: "/logos/loreal.png",
  },
  {
    name: "Lotus",
    imgUrl: "/logos/lotus.png",
  },
  {
    name: "Vini",
    imgUrl: "/logos/vini.png",
  },
  {
    name: "unicharm",
    imgUrl: "/logos/unicharm.png",
  },
  {
    name: "SkinSider",
    imgUrl: "/logos/skin_sider.png",
  },
];

export const productFilters = {
  concern: [
    {
      name: "Acne",
      value: "acne",
    },
    {
      name: "Pigmentation",
      value: "pigmentation",
    },
    {
      name: "Dry Skin",
      value: "dryskin",
    },
    {
      name: "Sun Protection",
      value: "sunprotection",
    },
    {
      name: "Dark Circle",
      value: "darkcircle",
    },
    {
      name: "Sensitive Skin",
      value: "sensitiveskin",
    },
  ],
  productType: [
    {
      name: "Cream",
      value: "cream",
    },
    {
      name: "Serum",
      value: "serum",
    },
    {
      name: "Cleanser",
      value: "cleanser",
    },
  ],
  skinType: [
    {
      name: "Combination",
      value: "combination",
    },
    {
      name: "Dry",
      value: "dry",
    },
    {
      name: "Normal",
      value: "normal",
    },
    {
      name: "Oily",
      value: "olily",
    },
    {
      name: "Sensitive",
      value: "sensitive",
    },
  ],
};

export const products = [
  {
    category: "Oil Skin Type",
    slug: "oil-skin-type",
    id: 1,
    name: "O3 Plus Face Wash",
    img: "/products/o3plus.webp",
    price: 399,
    productLink: "https://leafwater.in/products/o3-face-wash",
  },
  {
    category: "Senstive Skin",
    slug: "senstive-skin",
    id: 2,
    name: "Mcaffeine Face Wash",
    img: "/products/mcaffine.webp",
    price: 349,
    productLink: "https://leafwater.in/products/mcaffeine-face-wash",
  },
  {
    category: "Normal Skin",
    slug: "normal-skin",
    id: 3,
    name: "Ethiglo Facewash",
    img: "/products/ethiglow.webp",
    price: 260,
    productLink: "https://leafwater.in/products/ethiglow",
  },
  {
    category: "Dry Skin",
    slug: "dry-skin",
    id: 4,
    name: "N+ Face Wash",
    img: "/products/N+.webp",
    price: 450,
    productLink: "https://leafwater.in/products/n-plus-face-wash",
  },
];

export const clientVideos = [
  {
    thubnail: "/images/3.webp",
    videoUrl: "/videos/3.mp4",
    title: "1",
  },
  {
    thubnail: "/images/4.webp",
    videoUrl: "/videos/4.mp4",
    title: "2",
  },
  {
    thubnail: "/images/5.webp",
    videoUrl: "/videos/5.mp4",
    title: "3",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl: "/videos/7.mp4",
    title: "4",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl:
      "https://videos.pexels.com/video-files/4612179/4612179-sd_506_960_25fps.mp4",
    title: "5",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl:
      "https://videos.pexels.com/video-files/5927788/5927788-sd_360_640_25fps.mp4",
    title: "6",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl:
      "https://videos.pexels.com/video-files/6446060/6446060-sd_360_640_25fps.mp4",
    title: "7",
  },
  {
    thubnail: "/images/7.webp",
    videoUrl:
      "https://videos.pexels.com/video-files/4008671/4008671-sd_506_960_25fps.mp4",
    title: "8",
  },
];

export const callToActionData = [
  "/callToActions/1.jpg",
  "/callToActions/2.jpg",
  "/callToActions/3.jpg",
  "/callToActions/4.jpg",
  "/callToActions/5.jpg",
];

export const memberShip = {
  plans: [
    {
      bgColor: null,
      contentColor: null,
      title: "Premium",
      price: 10000,
      timePeriod: "Year",
      description: "",
      offers: [
        "Three months membership",
        "Five skin consultations are free",
        "Premium product box",
        "Cetaphil, Skinska, Pilgrim",
        "10% off on salon services",
        "10% off on cosmetic services",
        "Free home delivery of products",
      ],
    },
    {
      bgColor: null,
      contentColor: null,
      title: "Super Premium",
      price: 20000,
      timePeriod: "Year",
      description: "",
      offers: [
        "Six months membership",
        "Eight skin consultations are free",
        "Super premium box",
        // "Urban Veda, Mitchell USA, Cetaphil, Loreal, and many more",
        "Cetaphil, Skinska, Pilgrim",
        "15% off on salon services",
        "15% off on cosmetic services",
        "Free home delivery of products",
      ],
    },
    {
      bgColor: null,
      contentColor: null,
      title: "Luxury",
      price: 30000,
      timePeriod: "Year",
      description: "",
      offers: [
        "One year membership",
        "Unlimited skin consultations",
        "Luxury product box",
        "Cetaphil, Skinska, Pilgrim",
        "20% off on salon services",
        "20% off on cosmetic services",
        "Free home delivery of products",
      ],
    },
  ],
};

export const leafWaterProducts = [
  {
    slug: "oil-skin-type",
    _id: 1,
    name: "Oily Skin Revival Bundle 1",
    price: 2143,
    productLink: `${shopfyLink}/products/oily-skincare-package-1`,
    products: [
      {
        _id: 1,
        title: "Oily Skin Revival Bundle 1",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/Group_30.jpg?v=1732279776`,
      },
      {
        _id: 2,
        title: "CICA CALMING DOT&KEY",
        image: "/products/oil-skin/bundle-1/2.webp",
      },
      {
        _id: 3,
        title: `CICA CALMING TONER`,
        image: "/products/oil-skin/bundle-1/3.jpg",
      },
      {
        _id: 4,
        title: `OIL FREE MOISTURIZER`,
        image: "/products/oil-skin/bundle-1/4.jpg",
      },
      {
        _id: 5,
        title: `CICA CALMING
        NIGHT CREAM`,
        image: "/products/oil-skin/bundle-1/5.webp",
      },
      {
        _id: 6,
        title: `CICA CALMING
        SUNSCREEN`,
        image: "/products/oil-skin/bundle-1/6.jpg",
      },
    ],
  },
  {
    slug: "oil-skin-type",
    _id: 2,
    name: "Oily Skin Revival Bundle 2",
    price: 1588,
    productLink: `${shopfyLink}/products/oily-skincare-package-1-copy`,
    products: [
      {
        _id: 1,
        title: "Oily Skin Revival Bundle 2",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/IMG_6682.jpg?v=1732358789`,
      },
      {
        _id: 2,
        title: `URBAN VEDA
        PURIFYING`,
        image: "/products/oil-skin/bundle-2/2.webp",
      },
      {
        _id: 3,
        title: `PURIFYING
        TONER`,
        image: "/products/oil-skin/bundle-2/3.jpg",
      },
      {
        _id: 4,
        title: `PURIFYING`,
        image: "/products/oil-skin/bundle-2/4.jpeg",
      },
      {
        _id: 5,
        title: `PURIFYING`,
        image: "/products/oil-skin/bundle-2/5.webp",
      },
    ],
  },
  {
    slug: "oil-skin-type",
    _id: 4,
    name: "Oily Skin Revival Bundle 4",
    price: 2487,
    productLink: `${shopfyLink}/products/oily-skincare-package-3-copy`,
    products: [
      {
        _id: 1,
        title: "Oily Skin Revival Bundle 4",
        image: `/images/oily-skin.webp`,
      },
      {
        _id: 2,
        title: `CLAYVEDA 5X
        DETAN POWDERED`,
        image: "/products/oil-skin/bundle-4/2.webp",
      },
      {
        _id: 3,
        title: `CLAYVEDA
        ROSEWATER
        TONER 100ML`,
        image: "/products/oil-skin/bundle-4/3.jpg",
      },
      {
        _id: 4,
        title: `CLAYVEDA
        CAMPHOR GEL
        200ML`,
        image: "/products/oil-skin/bundle-4/4.jpg",
      },
      {
        _id: 5,
        title: `DOT&KEY 10%
        NIACINAMIDE + CICA
        ULTIMATE SPOTLESS
        GLOW FACE SERUM
        30ML`,
        image: "/products/oil-skin/bundle-4/5.jpg",
      },
      {
        _id: 6,
        title: `LOTUS UV SPF 50
        SCREEN MATTE GEL
        ULTRA SOOTHING
        100GM `,
        image: "/products/oil-skin/bundle-4/6.jpg",
      },
    ],
  },
  {
    slug: "oil-skin-type",
    _id: 3,
    name: "Oily Skin Revival Bundle 3",
    productLink: `${shopfyLink}/products/oily-skincare-package-2-copy`,
    price: 2786,
    products: [
      {
        _id: 1,
        title: "Oily Skin Revival Bundle 3",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/IMG_6692.jpg?v=1732358790`,
      },
      {
        _id: 2,
        title: `CETAPHIL OILY
        CLEANSER`,
        image: "/products/oil-skin/bundle-3/2.png",
      },
      {
        _id: 3,
        title: `PILGRIM TEA
        TREE TONER`,
        image: "/products/oil-skin/bundle-3/3.webp",
      },
      {
        _id: 5,
        title: `DOT&KEY CICA
        CALMING SKIN
        RENEWING NIGHT GEL`,
        image: "/products/oil-skin/bundle-3/5.jpg",
      },
      {
        _id: 6,
        title: `PILGRIM 1%
        HYALURONIC ACID
        SUNSCREEN GEL
        SPF 50PA+ 50GM`,
        image: "/products/oil-skin/bundle-3/6.jpg",
      },
    ],
  },

  {
    slug: "senstive-skin",
    _id: 7,
    name: "Senstive Skin Revival Bundle 3",
    price: 1953,
    productLink: `${shopfyLink}/products/sensitive-skin-package-3`,
    products: [
      {
        _id: 1,
        title: "Senstive Skin Revival Bundle 3",
        image:
          "https://cdn.shopify.com/s/files/1/0577/5320/6859/files/SensitiveSkin3.jpg?v=1733145970",
      },
      {
        _id: 2,
        title: `CETAPHIL GENTLE SKIN CLEANSER 125ML`,
        image: "/products/senstive-skin/bundle-3/2.jpg",
      },
      {
        _id: 3,
        title: `CETAPHIL OPTIMAL HYDRATION SERUM`,
        image: "/products/senstive-skin/bundle-3/3.jpg",
      },
      {
        _id: 4,
        title: `CETAPHIL OPTIMAL HYDRATION DAILY CREAM 50GM`,
        image: "/products/senstive-skin/bundle-3/4.jpg",
      },
      {
        _id: 5,
        title: `CETAPHIL OPTIMAL HYDRATION REPLENISHING NIGHT CREAM 50GM`,
        image: "/products/senstive-skin/bundle-3/5.jpg",
      },
      {
        _id: 6,
        title: `CETAPHIL SUN SPF 30+ LIGHT GEL 50ML`,
        image: "/products/senstive-skin/bundle-3/6.jpg",
      },
    ],
  },
  {
    slug: "senstive-skin",
    _id: 8,
    name: "Senstive Skin Revival Bundle 4",
    productLink: `${shopfyLink}/products/sensitive-skin-package-4`,

    price: 3302,
    products: [
      {
        _id: 1,
        title: "Senstive Skin Revival Bundle 4",
        image:
          "https://cdn.shopify.com/s/files/1/0577/5320/6859/files/SensitiveSkin4.jpg?v=1733145974",
      },
      {
        _id: 2,
        title: `CERAVE RENEWING FOAMING FAIAL CLEANSER`,
        image: "/products/senstive-skin/bundle-4/2.jpg",
      },
      {
        _id: 3,
        title: `CERAVE MOISTURISING CREAM`,
        image: "/products/senstive-skin/bundle-4/3.jpg",
      },
      {
        _id: 4,
        title: `CETAPHIL SUN SPF 50 LIGHT GEL 100ML`,
        image: "/products/senstive-skin/bundle-4/4.jpg",
      },
    ],
  },
  {
    slug: "senstive-skin",
    _id: 5,
    name: "Senstive Skin Revival Bundle 1",
    productLink: `${shopfyLink}/products/sensitive-skin-package-1`,
    price: 3359,
    products: [
      {
        _id: 1,
        title: "Senstive Revival Bundle 1",
        image:
          "https://cdn.shopify.com/s/files/1/0577/5320/6859/files/SensitiveSkin1.jpg?v=1733145950",
      },
      {
        _id: 2,
        title: `CETAPHIL SOOTHING FOAM WASH 200ML`,
        image: "/products/senstive-skin/bundle-1/2.jpg",
      },
      {
        _id: 3,
        title: `CETAPHIL BRIGHT HEALTHY RADIANCE BRIGHTNESS REFRESHING TONER 150ML`,
        image: "/products/senstive-skin/bundle-1/3.webp",
      },
      {
        _id: 4,
        title: `CETAPHIL DAM ULTRA HYDRATING LOTION 100GM`,
        image: "/products/senstive-skin/bundle-1/4.webp",
      },
      {
        _id: 5,
        title: `CERAVE PM CREAM`,
        image: "/products/senstive-skin/bundle-1/5.jpg",
      },
      {
        _id: 6,
        title: `CETAPHIL SUN SPF 50+ LIGHT GEL 50M`,
        image: "/products/senstive-skin/bundle-1/6.jpg",
      },
    ],
  },
  {
    slug: "senstive-skin",
    _id: 6,
    name: "Senstive Skin Revival Bundle 2",
    price: 4491,
    productLink: `${shopfyLink}/products/sensitive-skin-package-2`,
    products: [
      {
        _id: 1,
        title: "Senstive Revival Bundle 2",
        image:
          "https://cdn.shopify.com/s/files/1/0577/5320/6859/files/SensitiveSkin2.jpg?v=1733145965",
      },
      {
        _id: 2,
        title: `DA DAILY SOOTHING F`,
        image: "/products/senstive-skin/bundle-2/2.jpg",
      },
      {
        _id: 3,
        title: `Urban Veda - Soothing Hydrating A Toner`,
        image: "/products/senstive-skin/bundle-2/3.jpg",
      },
      {
        _id: 4,
        title: `URBAN VEDA DAILY SOOTHING DAY CREAM 50ML`,
        image: "/products/senstive-skin/bundle-2/4.jpg",
      },
      {
        _id: 5,
        title: `Urban Veda - Soothing Clarifying Night Cream`,
        image: "/products/senstive-skin/bundle-2/5.jpg",
      },
      {
        _id: 6,
        title: `LOREAL DEEP MOIST FRESH UV SERUM PROTECTOR 50ML`,
        image: "/products/senstive-skin/bundle-2/6.jpg",
      },
    ],
  },

  {
    slug: "normal-skin",
    _id: 12,
    name: "Normal Skin Revival Bundle 4",
    productLink: `${shopfyLink}/products/normal-skin-package-4`,
    price: 3302,
    products: [
      {
        _id: 1,
        title: "Normal Skin Revival Bundle 4",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/NormalSkin4.jpg?v=1733145877`,
      },
      {
        _id: 2,
        title: `LOTUS SPLASH MINI 30ML`,
        image: "/products/normal-skin/bundle-4/2.jpeg",
      },
      {
        _id: 3,
        title: `GOTUKOLA DEW TONER 30ML`,
        image: "/products/normal-skin/bundle-4/3.jpeg",
      },
      {
        _id: 4,
        title: `ASHWAGANDA BOUNCE`,
        image: "/products/normal-skin/bundle-4/4.jpeg",
      },
      {
        _id: 5,
        title: `TURMERIC SHIELD`,
        image: "/products/normal-skin/bundle-4/5.webp",
      },
    ],
  },
  {
    slug: "normal-skin",
    _id: 9,
    name: "Normal Skin Revival Bundle 1",
    productLink: `${shopfyLink}/products/normal-skin-package-1`,
    price: 3264,
    products: [
      {
        _id: 1,
        title: "Normal Skin Revival Bundle 1",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/NormalSkin1.jpg?v=1733145793`,
      },
      {
        _id: 2,
        title: `PILGRIM REDVINE FACEWASH 100ML`,
        image: "/products/normal-skin/bundle-1/2.jpg",
      },
      {
        _id: 3,
        title: `PILGRIM REDVINE FACE MIST& TONER`,
        image: "/products/normal-skin/bundle-1/3.jpg",
      },
      {
        _id: 4,
        title: `REDVINE DAY CREAM`,
        image: "/products/normal-skin/bundle-1/4.jpg",
      },
      {
        _id: 5,
        title: `REDVINE NIGHT GEL`,
        image: "/products/normal-skin/bundle-1/5.jpg",
      },
      {
        _id: 6,
        title: `1% HYALURONIC ACID SUNSCREEN`,
        image: "/products/normal-skin/bundle-1/6.jpg",
      },
    ],
  },
  {
    slug: "normal-skin",
    _id: 10,
    name: "Normal Skin Revival Bundle 2",
    productLink: `${shopfyLink}/products/normal-skin-package-2`,
    price: 2504,
    products: [
      {
        _id: 1,
        title: "Normal Skin Revival Bundle 2",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/NormalSkin2.jpg?v=1733145838`,
      },
      {
        _id: 2,
        title: `LOREAL GLYCOLIC BRIGHT FACE WASH 100ML`,
        image: "/products/normal-skin/bundle-2/2.jpg",
      },
      {
        _id: 3,
        title: `LOREAL REVITALIFT MICRO ESSENCE WATER 130ML`,
        image: "/products/normal-skin/bundle-2/3.jpg",
      },
      {
        _id: 4,
        title: `GLYCOLIC BRIGHT DAY CREAM`,
        image: "/products/normal-skin/bundle-2/4.jpg",
      },
      {
        _id: 5,
        title: `GLYCOLIC BRIGHT NIGHT CREAM`,
        image: "/products/normal-skin/bundle-2/5.jpg",
      },
      {
        _id: 6,
        title: `SERUM PROTECTOR SPF`,
        image: "/products/normal-skin/bundle-2/6.jpg",
      },
    ],
  },
  {
    slug: "normal-skin",
    _id: 11,
    name: "Normal Skin Revival Bundle 3",
    productLink: `${shopfyLink}/products/normal-skin-package-3`,
    price: 2490,
    products: [
      {
        _id: 1,
        title: "Normal Skin Revival Bundle 3",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/NormalSkin3.jpg?v=1733145862`,
      },
      {
        _id: 2,
        title: `Mitchell USA - Age-less Papaya B Cleanser`,
        image: "/products/normal-skin/bundle-3/2.jpg",
      },
      {
        _id: 3,
        title: `Mitchell USA - Lightening Up Facial Lotion`,
        image: "/products/normal-skin/bundle-3/3.jpg",
      },
      {
        _id: 4,
        title: `MITCHELL USA DAY CREAM`,
        image: "/products/normal-skin/bundle-3/4.jpg",
      },
      {
        _id: 5,
        title: `MITCHELL USA NIGHT CREAM`,
        image: "/products/normal-skin/bundle-3/5.jpeg",
      },
      {
        _id: 6,
        title: `MITCHELL USA AGELESS SPF`,
        image: "/products/normal-skin/bundle-1/6.jpg",
      },
    ],
  },

  {
    slug: "dry-skin",
    _id: 13,
    name: "Dry Skin Revival Bundle 1",
    price: 3219,
    productLink: `${shopfyLink}/products/dry-skin-package-1`,
    products: [
      {
        _id: 1,
        title: "Dry Skin Revival Bundle 1",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/DrySkin1.jpg?v=1733146029`,
      },
      {
        _id: 2,
        title: `PILGRIM JEJU VOLCANIC LAVA ASH FOAMING FACEWASH 120ML`,
        image: "/products/dry-skin/bundle-1/2.jpg",
      },
      {
        _id: 3,
        title: `"PILGRIM SECRETS OF JEJU WHITE LOTUS NATURAL FACE MIST & TONER 100ML`,
        image: "/products/dry-skin/bundle-1/3.jpg",
      },
      {
        _id: 4,
        title: `PILGRIM WHITE LOTUS DAY CREAM`,
        image: "/products/dry-skin/bundle-1/4.jpg",
      },
      {
        _id: 5,
        title: `PILGRIM JEJU NIGHT CREAM`,
        image: "/products/dry-skin/bundle-1/5.jpg",
      },
      {
        _id: 6,
        title: `1% HYALURONIC ACID SUNSCREEN`,
        image: "/products/dry-skin/bundle-1/6.jpg",
      },
    ],
  },
  {
    slug: "dry-skin",
    _id: 16,
    name: "Dry Skin Revival Bundle 4",
    price: 2543,
    productLink: `${shopfyLink}/products/dry-skin-package-4`,
    products: [
      {
        _id: 1,
        title: "Dry Skin Revival Bundle 4",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/DrySkin4.jpg?v=1733146043`,
      },
      {
        _id: 2,
        title: `DOT&KEY BARRIER REPAIR HYDRATING GENTLE FACEWASH 100ML`,
        image: "/products/dry-skin/bundle-4/2.jpg",
      },
      {
        _id: 3,
        title: `RICE WATER TONER`,
        image: "/products/dry-skin/bundle-4/3.png",
      },
      {
        _id: 4,
        title: `72 HR HYDRATING GEL MOISTURIZER`,
        image: "/products/dry-skin/bundle-4/4.png",
      },
      {
        _id: 5,
        title: `DOT&KEY NIACINAMIDE SERUM`,
        image: "/products/dry-skin/bundle-4/5.png",
      },
      {
        _id: 6,
        title: `DERMA CO TINTED SUNSCREEN`,
        image: "/products/dry-skin/bundle-4/6.jpg",
      },
    ],
  },
  {
    slug: "dry-skin",
    _id: 14,
    name: "Dry Skin Revival Bundle 2",
    productLink: `${shopfyLink}/products/dry-skin-package-2`,
    price: 3957,
    products: [
      {
        _id: 1,
        title: "Dry Skin Revival Bundle 2",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/DrySkin2.jpg?v=1733146034`,
      },
      {
        _id: 2,
        title: `THE DERMA CO 3% AHA-BHA FOAMING FACEWASH FOR ALL SKIN TYPES 100ML`,
        image: "/products/dry-skin/bundle-2/2.jpg",
      },
      {
        _id: 3,
        title: `"DERMA CO VIT E DAILY MOISTURIZER`,
        image: "/products/dry-skin/bundle-2/3.jpg",
      },
      {
        _id: 4,
        title: `N+ DAY CREAM`,
        image: "/products/dry-skin/bundle-2/4.jpg",
      },
      {
        _id: 5,
        title: `N+ NIGHT CREAM`,
        image: "/products/dry-skin/bundle-2/5.jpg",
      },
      {
        _id: 6,
        title: `DERMA CO 1% HYALURONIC AQUA GEL SUNSCREEN`,
        image: "/products/dry-skin/bundle-2/6.webp",
      },
    ],
  },
  {
    slug: "dry-skin",
    _id: 15,
    name: "Dry Skin Revival Bundle 3",
    productLink: `${shopfyLink}/products/dry-skin-package-3`,
    price: 2948,
    products: [
      {
        _id: 1,
        title: "Dry Skin Revival Bundle 3",
        image: `https://cdn.shopify.com/s/files/1/0577/5320/6859/files/DrySkin3.jpg?v=1733146039`,
      },
      {
        _id: 2,
        title: `CLEAR BALANCE SAARGOL FACEWASH`,
        image: "/products/dry-skin/bundle-3/2.jpeg",
      },
      {
        _id: 3,
        title: `SAARGOL TONER`,
        image: "/products/dry-skin/bundle-3/3.jpeg",
      },
      {
        _id: 4,
        title: `SAARGOL NIGHTCREAM`,
        image: "/products/dry-skin/bundle-3/4.jpg",
      },
      {
        _id: 5,
        title: `YVES ROCHER GLOBAL RADIANCE EMULSION`,
        image: "/products/dry-skin/bundle-3/5.jpg",
      },
    ],
  },
];

export const youtubeShorts = [
  "https://youtube.com/embed/pWIT5-uu5GA?si=HvgCPkTn13KZO8yO",
  "https://youtube.com/embed/9hf_MHkRRWM?si=7ZYfVadCD2MXIYqK",
  "https://youtube.com/embed/UPnp9rtx3PA?si=Xf4OL6rRm-dq3LO8",
  "https://youtube.com/embed/MPYXGXSyAmE?si=ie_Gdc2ilQhbe6OY",
  "https://youtube.com/embed/0UXz2eO2Ynw?si=N6Kjlc8EFZuT51SO",
  "https://youtube.com/embed/WcQmCgZdQwE?si=OlkvK3q0AaHWTXct",
  "https://youtube.com/embed/4bCIVyZ9m8w?si=3DUKBLwuWvCVyani",
  "https://youtube.com/embed/MrZ1INh9Akc?si=ZJok4NWYMTwU38GT",
  "https://youtube.com/embed/Fyz5ZXJIvo0?si=6Mar5WN7-lkKmdIA",
  "https://youtube.com/embed/30Mi917srWM?si=c9hbLbdrmyCB5JRm",
];

export const socialMedia = [
  {
    id: 1,
    iconName: "ri:instagram-line",
    link: "https://www.instagram.com/leafwater.skincare?igsh=MTViMm9qY25tZHRhZQ%3D%3D",
  },
  {
    id: 2,
    iconName: "flowbite:youtube-solid",
    link: "https://www.youtube.com/@leafwaterskincare",
  },
  {
    id: 2,
    iconName: "ri:facebook-circle-line",
    link: null,
  },
];
export const services = {
  wedding: [
    {
      image: "/services/couple_glow.webp",
      title: `Couple Glow`,
      description: `Indulge in a luxurious couple's glow treatment, designed to rejuvenate and refresh your skin together. Enjoy a
relaxing experience that leaves both of you with a radiant, youthful glow.`,
      price: "18999",
      paymentLink:
        "https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFNVzZRNzlBWkMzWUVCTk00OEpCUQ",
    },
    {
      image: "/services/cel_glow.png",
      title: `Celebrity Glow`,
      description: `Achieve a radiant, red-carpet-ready glow with the celebrity glow treatment, designed to rejuvenate and
refresh your skin. Perfect for a luminous complexion, this treatment leaves you feeling flawless and cameraready. `,
      price: "20999",
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFOQzBTTkc3OVpCWVpCSjNKWEJHTg
`,
    },
    {
      image: "/services/bb_glow.png",
      title: `BB Glow`,
      description: `Non-invasive treatment that provides a natural, radiant complexion .It helps to even out skin tone, reduce
fine lines, and give a flawless, dewy glow.`,
      price: "12999",
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFQMUsxVzhUWVlaWEJER0FHRTVLTQ
`,
    },
    {
      image: "/services/cal_glow.png",
      title: `Clarifying Glow`,
      description: `The Clarifying Glow Treatment is a rejuvenating facial designed to clear and balance the skin while promoting
a luminous complexion. Ideal for tackling blemishes and uneven tone, it leaves your skin smooth, refreshed,
and glowing.`,
      price: "7999",
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFRN0pIMjlHVjQ1WEdHRkhHWVgwTg`,
    },
  ],
  occasions: [
    {
      image: "/services/led_glow.webp",
      title: `Led Facial Glow`,
      description: `LED treatment uses targeted light therapy to address various skin concerns, such as acne, wrinkles, and
inflammation. By stimulating collagen production and promoting healing, it leaves your skin looking
refreshed, rejuvenated, and glowing.`,
      services: ["Glow Treatment With Product Box", "Skin Analysis"],
      price: "6999",
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFRWFJOMlZUR1pHOVFTMzVIVDQ1UA`,
    },
    {
      image: "/services/under_eye_glow.png",
      title: `Under Eye Glow`,
      description: `Under-eye lightening reduce dark circles and puffiness, brightening the delicate skin around the eyes. With
nourishing ingredients, it helps rejuvenate the area, leaving your eyes looking refreshed, youthful, and more
awake.`,
      services: ["Glow Treatment With Product Box", "Guidance For The Routine"],
      price: "3999",
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFSTVozV0tRTlFCNDYzV0tWSkFGUg`,
    },
    {
      image: "/services/light_glow.png",
      title: `Inno Lightening Glow`,
      description: `Inno Lightening Peel is a targeted treatment designed to brighten and even out skin tone by reducing
pigmentation and dark spots. This advanced peel helps rejuvenate the skin, revealing a more radiant, youthful
complexion with consistent use. `,
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFTNko0TTcxWkQ0NDRaN0JQOVZWVA`,
      services: [
        "Glow Treatment With Product Box",
        "Complete Skincare Analysis Report",
      ],
      price: "3999",
    },
    {
      image: "/services/3.webp",
      title: `Fruit Peel Glow`,
      description: `Fruit peel treatments use natural fruit acids to exfoliate and refresh the skin, removing dead cells and
promoting cell renewal. This treatment helps brighten the complexion, smooth texture, and restore a
youthful, radiant glow.`,
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFTNko0TTcxWkQ0NDRaN0JQOVZWVA`,
      services: [
        "Glow Treatment With Product Box",
        "Complete Skincare Analysis Report",
      ],
      price: "5999",
    },
    {
      image: "/services/sali_ds_glow.png",
      title: `Sali DS Peel Glow`,
      description: `Salicylic acid peel is a powerful exfoliating treatment that penetrates deep into the pores to remove
impurities and dead skin cells. Ideal for oily and acne-prone skin, it helps reduce breakouts, improve skin
texture, and promote a clearer, smoother complexion`,
      paymentLink: `https://shop.leafwater.in/checkouts/cn/Z2NwLWFzaWEtc291dGhlYXN0MTowMUpCQzFTNko0TTcxWkQ0NDRaN0JQOVZWVA`,
      services: [
        "Glow Treatment With Product Box",
        "Complete Skincare Analysis Report",
      ],
      price: "4999",
    },
  ],
};

export const categories = [
  {
    _key: "670",
    _id: "all",
    _rev: "_iLCC3Ne---",
    title: "All",
    sortOrder: 1,
  },
  {
    _key: "670",
    _id: "product_category/670",
    _rev: "_iLCC3Ne---",
    title: "Face Wash",
    sortOrder: 1,
  },
  {
    _key: "671",
    _id: "product_category/671",
    _rev: "_iLCC3Ne--_",
    title: "Face toner",
    sortOrder: 2,
  },
  {
    _key: "672",
    _id: "product_category/672",
    _rev: "_iLCC3Ne--A",
    title: "Face Scrub",
    sortOrder: 3,
  },
  {
    _key: "673",
    _id: "product_category/673",
    _rev: "_iLCC3Ne--B",
    title: "Face Serum",
    sortOrder: 4,
  },
  {
    _key: "674",
    _id: "product_category/674",
    _rev: "_iLCC3Ne--C",
    title: "Under eye creams",
    sortOrder: 5,
  },
  {
    _key: "675",
    _id: "product_category/675",
    _rev: "_iLCC3Ne--D",
    title: "Day creams",
    sortOrder: 6,
  },
  {
    _key: "676",
    _id: "product_category/676",
    _rev: "_iLCC3Ne--E",
    title: "Night cream",
    sortOrder: 7,
  },
  {
    _key: "678",
    _id: "product_category/678",
    _rev: "_iLCC3Ne--F",
    title: "Sunscreen",
    sortOrder: 9,
  },
  // {
  //   _key: "679",
  //   _id: "product_category/679",
  //   _rev: "_iLCC3Ne--G",
  //   title: "Foot care cream",
  //   sortOrder: 10,
  // },
];
