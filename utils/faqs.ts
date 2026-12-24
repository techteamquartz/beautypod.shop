import { shippingRates } from "./constants";

export const faqs = [
  {
    question: "What is BeautyPod?",
    answer:
      "BeautyPod is an online skincare store and AI skincare vending machine brand by Leaf Water, based in Jubilee Hills, Hyderabad. You can buy skincare online, use AI skin analysis for product suggestions, or book skin treatments.",
  },
  {
    question: "Is BeautyPod the same as Leaf Water?",
    answer:
      "BeautyPod is a brand of Leaf Water. BeautyPod is where you shop for skincare, and leafwater.in is for businesses that want a BeautyPod machine at their location.",
  },
  {
    question: "Which skincare brands does BeautyPod sell?",
    answer:
      "BeautyPod sells brands such as Cetaphil, Foxtale, Minimalist, Plix, Aqualogica and Neutrogena. The products page shows the current range.",
  },
  {
    question: "Does BeautyPod deliver across India?",
    answer:
      "Yes. BeautyPod ships across India. Orders are processed within 2–3 business days, and most are delivered within 3–7 working days from the shipping date.",
  },
  {
    question: "How much is delivery?",
    answer: `Delivery is ₹${shippingRates.fee}, and free on orders of ₹${shippingRates.freeFrom} or more.`,
  },
  {
    question: "Do you deliver in Hyderabad and Secunderabad?",
    answer:
      "Yes. BeautyPod delivers in Hyderabad, Secunderabad and the rest of Telangana, and across India. Our studio is in Jubilee Hills, Hyderabad.",
  },
  {
    question: "Can I return a product?",
    answer:
      "You can return unused products in their original packaging within 7 days of receiving them. Opened beauty and personal care items cannot be returned for hygiene reasons.",
  },
  {
    question: "Do you accept walk-ins?",
    answer:
      "We recommend booking in advance to ensure availability. Walk-ins are welcome but not guaranteed.",
  },
  {
    question: "What skincare products do you use?",
    answer:
      "We use clean, professional-grade skincare products that are gentle and effective.",
  },
  {
    question: "How does the AI skin analysis work?",
    answer:
      "Our AI system scans your skin to detect hydration levels, texture, pigmentation, and other key concerns. This data helps us create a treatment plan tailored just for you.",
  },
];
