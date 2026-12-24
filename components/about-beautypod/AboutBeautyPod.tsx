import Link from "next/link";
import { RETAIL_SITE_URL } from "@/utils/seo";

const linkClass = "text-[#2b614f] underline";

const AboutBeautyPod = () => (
  <section className="w-full bg-white py-12 md:py-16" aria-labelledby="about-beautypod">
    <div className="mx-auto max-w-3xl px-4 text-center">
      <h2 id="about-beautypod" className="text-3xl md:text-4xl font-base text-[#2b614f] mb-4">
        What is BeautyPod?
      </h2>
      <p className="text-gray-700 mb-4">
        BeautyPod is an online skincare store and AI skincare vending machine
        brand by Leaf Water, based in Jubilee Hills, Hyderabad. We sell genuine
        products from brands such as Cetaphil, Minimalist, Foxtale, Plix,
        Aqualogica and Neutrogena, and deliver in{" "}
        <Link href="/skincare-hyderabad" className={linkClass}>
          Hyderabad and Secunderabad
        </Link>
        , across Telangana and the rest of India.
      </p>
      <p className="text-gray-700">
        <Link href="/products" className={linkClass}>Shop skincare</Link>
        {", "}
        <Link href="/services" className={linkClass}>see treatments and prices</Link>
        {", read the "}
        <Link href="/Faqs" className={linkClass}>FAQs</Link>
        {", or "}
        <a href={RETAIL_SITE_URL} className={linkClass}>put a BeautyPod in your location</a>.
      </p>
    </div>
  </section>
);

export default AboutBeautyPod;
