export interface BlogSection {
  heading: string;
  content?: string;
  listType?: "ul" | "ol";
  items?: string[];
}

// Type for a single blog post
export interface BlogPostData {
  image: string;
  title: string;
  subtitle: string;
  sections: BlogSection[];
}

interface AllBlogContent {
  [key: string]: BlogPostData;
}

export const allBlogContent: AllBlogContent = {
  "hydra-facial": {
    image: "/services/1.webp",
    title:
      "Hydrafacial Glow Treatment: The Ultimate Skin Rejuvenation Experience",
    subtitle:
      "In the world of advanced skincare, few treatments have gained as much popularity and trust as the Hydrafacial Glow Treatment. Known for its instant results and non-invasive nature, this facial has become a go-to choice for celebrities, skincare enthusiasts, and dermatologists alike.",
    sections: [
      {
        heading: "What is a Hydrafacial Glow Treatment?",
        content:
          "Hydrafacial Glow Treatment is a multi-step facial that combines cleansing, exfoliation, extraction, hydration, and antioxidant protection—all in one comfortable session. It uses Vortex-Fusion technology to deliver nourishing serums deep into your pores while removing impurities gently and effectively.",
      },
      {
        heading: "Benefits of Hydrafacial Glow Treatment",
        listType: "ul",
        items: [
          "<strong>Deep Cleansing & Exfoliation:</strong> Removes dead skin cells and unclogs pores.",
          "<strong>Painless Extraction:</strong> Suction device removes blackheads and impurities.",
          "<strong>Intense Hydration:</strong> Serums rich in hyaluronic acid, peptides, and antioxidants hydrate skin.",
          "<strong>Even Skin Tone & Texture:</strong> Reduces dark spots and rough patches.",
          "<strong>Instant Radiance:</strong> Post-treatment glow that leaves skin bright and luminous.",
        ],
      },
      {
        heading: "How Does the Hydrafacial Treatment Work?",
        listType: "ol",
        items: [
          "<strong>Cleansing & Exfoliation:</strong> Removes impurities and dead skin cells.",
          "<strong>Acid Peel:</strong> Glycolic and salicylic acid solution loosens dirt in pores.",
          "<strong>Extraction:</strong> Gentle suction device vacuums out blackheads and oil.",
          "<strong>Hydration:</strong> Skin is infused with antioxidant and peptide-rich serums.",
        ],
      },
    ],
  },
  "sali-ds-peel-glow": {
    image: "/services/2.webp", // Image for the hero section of this specific blog
    title: "Unlock Radiant Skin with Sali DS Peel Glow Treatment",
    subtitle:
      "If you struggle with oily skin, frequent breakouts, blackheads, or a dull complexion, this treatment is ideal for you. It’s also suitable for individuals dealing with uneven skin tone, acne scars, or rough texture",
    sections: [
      {
        heading: "What is Sali DS Peel Glow Treatment?",
        content:
          "Sali DS Peel Glow is a professional-grade chemical peel treatment designed to rejuvenate the skin using the power of salicylic acid, a beta-hydroxy acid (BHA) known for its deep-penetrating exfoliating properties. This treatment is specifically formulated to target oily, acne-prone, and congested skin, offering a solution that goes beyond surface cleansing to purify pores from within. The Sali DS Peel Glow is not just a peel—it’s a glow-inducing treatment that helps reset your skin, making it visibly clearer, smoother, and more refined with each session.",
      },
      {
        heading: "Benefits of Sali DS Peel Glow Treatment",
        listType: "ul",
        items: [
          "<strong>Deep Pore Cleansing:</strong> Salicylic acid works by dissolving excess oil and penetrating into the pores to clear out blackheads, whiteheads, and other impurities.",
          "<strong>Acne Control:</strong> By targeting the root causes of breakouts—clogged pores, excess oil, and bacteria—this treatment helps reduce active acne and prevent future flare-ups.",
          "<strong>Improved Skin Texture:</strong> Sali DS Peel Glow gently exfoliates the outer layer of the skin, smoothing rough patches and minimizing the appearance of enlarged pores.",
          "<strong>Brightens the Complexion:</strong> It helps fade post-acne marks and dullness, revealing a brighter, more even-toned complexion.",
          "<strong>Reduces Inflammation:</strong> Salicylic acid has anti-inflammatory properties that calm irritated skin, making it ideal for acne-prone individuals.",
        ],
      },
      {
        heading: "How Does the Sali DS Peel Glow Work?",
        listType: "ol",
        items: [
          "<strong>Cleansing & Prep:</strong>The skin is first thoroughly cleansed to remove any dirt and oil, preparing it for the peel.",
          "<strong>Application of Sali DS Peel:</strong> The salicylic acid solution is applied evenly over the face. You may feel a mild tingling sensation—this is completely normal.",
          "<strong>Action Phase:</strong> The acid penetrates deeply to exfoliate the skin, reduce oiliness, and kill acne-causing bacteria.",
          "<strong>Neutralization & Hydration:</strong> After a few minutes, the peel is neutralized, and a calming serum or moisturizer is applied to soothe and hydrate the skin",
        ],
      },
    ],
  },
  "bb-glow-treatment": {
    image: "/services/3.webp", // Image for the hero section of this specific blog
    title: "Discover the Secret to Radiant Skin: The BB Glow Treatment",
    subtitle:
      "In the ever-evolving world of skincare, one treatment has been steadily gaining attention for its ability to deliver radiant, flawless skin without the need for heavy makeup—<strong>BB Glow Treatment</strong>. Originating in South Korea, the land of skincare innovation, BB Glow offers an instant solution to dull, uneven skin tones, leaving your face glowing with a semi-permanent foundation effect.",
    sections: [
      {
        heading: "What is BB Glow Treatment?",
        content:
          "BB Glow is a non-invasive, semi-permanent skin treatment that uses a microneedling technique to infuse a tinted serum into the skin. This serum contains peptides, hyaluronic acid, niacinamide, and botanical extracts, giving the skin an airbrushed, even-tone finish.",
      },
      {
        heading: "Benefits of BB Glow",
        listType: "ul",
        items: [
          "<strong>Instant Radiance:</strong> Leaves your skin looking luminous and fresh.",
          "<strong>Evens Out Skin Tone:</strong> Reduces appearance of redness, freckles, acne scars, and hyperpigmentation.",
          "<strong>Deep Hydration:</strong> Hydrates and plumps skin, enhancing elasticity and reducing fine lines.",
          "<strong>No Filters Needed:</strong> Enjoy a “photo-ready” look without makeup.",
          "<strong>Long-Lasting Results:</strong> 3–4 sessions can provide glow lasting up to 6 months.",
        ],
      },
      {
        heading: "How Does the Treatment Work?",
        listType: "ol",
        items: [
          "<strong>Cleansing & Exfoliation:</strong> Removes impurities and dead skin cells.",
          "<strong>Microneedling:</strong> Infuses BB Glow serum with nano/micro-needling device.",
          "<strong>Soothing Mask:</strong> Calms the skin and locks in moisture.",
          "<strong>Sun Protection:</strong> SPF is applied post-treatment to protect sensitive skin.",
        ],
      },
    ],
  },
};

/** Public treatment pages, mapped to their content above. */
export const treatments = [
  {
    slug: "hydrafacial",
    post: "hydra-facial",
    name: "Hydrafacial",
    description:
      "What a Hydrafacial is, its benefits and how the steps work. Book a Hydrafacial at BeautyPod in Jubilee Hills, Hyderabad.",
  },
  {
    slug: "sali-ds-peel",
    post: "sali-ds-peel-glow",
    name: "Sali DS Peel Glow",
    description:
      "What the Sali DS salicylic acid peel is, who it suits and how it works. Available at BeautyPod in Jubilee Hills, Hyderabad.",
  },
  {
    slug: "bb-glow",
    post: "bb-glow-treatment",
    name: "BB Glow Treatment",
    description:
      "What BB Glow is, its benefits and how the treatment works. Available at BeautyPod in Jubilee Hills, Hyderabad.",
  },
];
