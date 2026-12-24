import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { shippingRates, shopfyLink } from "@/utils/constants";
import { pageMetadata, SITE_URL } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Skincare in Hyderabad and Secunderabad",
  description:
    "Buy Cetaphil, Minimalist, CeraVe, The Derma Co and more online in Hyderabad and Secunderabad, or visit our Jubilee Hills studio for skin treatments.",
  path: "/skincare-hyderabad",
});

const brands = [
  { name: "Cetaphil", handle: "cetaphil-products" },
  { name: "Minimalist", handle: "minimalist" },
  { name: "The Derma Co", handle: "the-derma-co" },
  { name: "CeraVe", handle: "cera-ve" },
  { name: "Foxtale", handle: "foxtale" },
  { name: "Plix", handle: "plix" },
  { name: "Aqualogica", handle: "aqualogica" },
  { name: "Neutrogena", handle: "neutrogena" },
  { name: "Sunscreens", handle: "sunscreens" },
];

const faqs = [
  {
    q: "Do you deliver skincare in Secunderabad?",
    a: "Yes. We deliver across Hyderabad and Secunderabad, the rest of Telangana, and all of India, including Andhra Pradesh, Karnataka, Tamil Nadu and Kerala.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are processed within 2–3 business days. Most are delivered within 3–7 working days from the shipping date.",
  },
  {
    q: "How much is delivery?",
    a: `Delivery is ₹${shippingRates.fee}, and free on orders of ₹${shippingRates.freeFrom} or more.`,
  },
  {
    q: "Can I visit you in Hyderabad?",
    a: "Yes. Our studio is at SF 201, Second Floor, Road Number 55, opposite Peddamma Gudi Entrance, Jubilee Hills, Hyderabad 500033. We recommend booking treatments in advance.",
  },
];

const linkClass = "text-[#2b614f] underline";
const headingClass = "mb-3 mt-10 text-2xl font-semibold text-[#2b614f]";

export default function SkincareHyderabadPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 text-gray-700 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: `${SITE_URL}/skincare-hyderabad`,
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <h1 className="mb-4 text-3xl font-bold text-[#2b614f] md:text-4xl">
        Skincare in Hyderabad and Secunderabad
      </h1>
      <p className="mb-6">
        BeautyPod is a Hyderabad skincare store by Leaf Water. Order genuine
        skincare online for delivery in Hyderabad, Secunderabad and across
        Telangana, or visit our Jubilee Hills studio for AI skin analysis and
        treatments.
      </p>
      <Link
        href="/products"
        className="inline-block rounded bg-[#2b614f] px-6 py-3 text-white"
      >
        Shop skincare
      </Link>

      <h2 className={headingClass}>Shop by brand</h2>
      <ul className="flex flex-wrap gap-3">
        {brands.map(({ name, handle }) => (
          <li key={handle}>
            <a
              href={`${shopfyLink}/collections/${handle}`}
              className="inline-block rounded-full border border-[#2b614f] px-4 py-2 text-[#2b614f] hover:bg-[#2b614f] hover:text-white"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>

      <h2 className={headingClass}>Skin treatments in Jubilee Hills</h2>
      <p>
        Our studio offers{" "}
        <Link href="/treatments/hydrafacial" className={linkClass}>Hydrafacial</Link>
        {", "}
        <Link href="/treatments/bb-glow" className={linkClass}>BB Glow</Link>
        {" and "}
        <Link href="/treatments/sali-ds-peel" className={linkClass}>Sali DS Peel</Link>
        {" treatments, along with LED and under-eye facials. "}
        <Link href="/services" className={linkClass}>See prices and book</Link>.
      </p>

      <h2 className={headingClass}>Not sure what suits your skin?</h2>
      <p>
        <Link href="/my-skincare" className={linkClass}>Try our AI skin analysis</Link>
        {" for product suggestions, or "}
        <Link href="/contactUs" className={linkClass}>contact our team</Link>.
      </p>

      <h2 className={headingClass}>Delivery and visits</h2>
      {faqs.map(({ q, a }) => (
        <section key={q} className="mb-5">
          <h3 className="mb-1 font-semibold text-gray-900">{q}</h3>
          <p>{a}</p>
        </section>
      ))}
    </article>
  );
}
