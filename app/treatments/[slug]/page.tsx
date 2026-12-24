import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, SITE_URL } from "@/utils/seo";
import { allBlogContent, treatments } from "@/utils/treatments";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}

const findTreatment = (slug: string) =>
  treatments.find((treatment) => treatment.slug === slug);

export function generateMetadata({ params }: Props) {
  const treatment = findTreatment(params.slug);
  if (!treatment) return {};
  return pageMetadata({
    title: `${treatment.name} in Hyderabad`,
    description: treatment.description,
    path: `/treatments/${treatment.slug}`,
    image: allBlogContent[treatment.post].image,
  });
}

export default function TreatmentPage({ params }: Props) {
  const treatment = findTreatment(params.slug);
  if (!treatment) notFound();
  const content = allBlogContent[treatment.post];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: treatment.name,
          description: treatment.description,
          url: `${SITE_URL}/treatments/${treatment.slug}`,
          areaServed: { "@type": "City", name: "Hyderabad" },
          provider: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-600">
        <Link href="/" className="underline">Home</Link>
        {" / "}
        <Link href="/services" className="underline">Services</Link>
        {" / "}
        {treatment.name}
      </nav>
      <h1 className="mb-4 text-3xl font-bold text-[#2b614f] md:text-4xl">
        {content.title}
      </h1>
      <p
        className="mb-8 text-gray-700"
        dangerouslySetInnerHTML={{ __html: content.subtitle }}
      />
      <div className="relative mb-10 h-[260px] w-full overflow-hidden rounded-xl md:h-[420px]">
        <Image
          src={content.image}
          alt={treatment.name}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 860px"
          className="object-cover"
        />
      </div>
      {content.sections.map((section) => {
        const List = section.listType ?? "ul";
        return (
          <section key={section.heading} className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2b614f]">
              {section.heading}
            </h2>
            {section.content && <p className="text-gray-700">{section.content}</p>}
            {section.items && (
              <List
                className={`space-y-2 pl-6 text-gray-700 ${
                  List === "ol" ? "list-decimal" : "list-disc"
                }`}
              >
                {section.items.map((item) => (
                  <li key={item} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </List>
            )}
          </section>
        );
      })}
      <Link
        href="/services"
        className="inline-block rounded bg-[#2b614f] px-6 py-3 text-white"
      >
        See treatments and prices
      </Link>
    </article>
  );
}
