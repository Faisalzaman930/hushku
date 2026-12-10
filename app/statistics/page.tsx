import type { Metadata } from "next";
import Link from "next/link";
import { STAT_ARTICLES } from "../data/statistics";

const URL = "https://hushku.app/statistics";
const DESCRIPTION = "Sourced statistics on pet ownership, animal shelters and adoption, pet insurance and dog breeds. Every figure links to where it came from.";

export const metadata: Metadata = {
  title: "Pet Statistics: Ownership, Shelters, Insurance & Breeds",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "Pet statistics", description: DESCRIPTION, type: "website", url: URL, images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: "Pet statistics" }], siteName: "Hushku" },
};

export default function StatisticsHub() {
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Pet statistics", description: DESCRIPTION, url: URL, mainEntity: { "@type": "ItemList", itemListElement: STAT_ARTICLES.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: `${URL}/${a.slug}` })) } };
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="px-4 pt-10 pb-16 md:px-8 md:pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-6">
          <p className="text-[15px] font-semibold text-brand-text">Data</p>
          <h1 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-label md:text-[52px] md:leading-[1.05]">Pet statistics</h1>
          <p className="text-[19px] leading-[1.45] text-label-2 md:text-[21px]">Figures on pets and pet owners, each one traced to its source. Free to cite with a link.</p>
          <ul className="flex flex-col divide-y divide-separator border-y border-separator">
            {[...STAT_ARTICLES.map((a) => ({ href: `/statistics/${a.slug}`, title: a.title, text: a.answer, meta: a.dataYear })), { href: "/breeds/statistics", title: "Dog breed statistics", text: "Lifespan by size, mixes compared with purebreds, and temperament averages across our breed database.", meta: "Hushku breed database" }].map((a) => (
              <li key={a.href} className="flex flex-col gap-1 py-5">
                <Link href={a.href} className="text-[21px] font-semibold text-label hover:underline underline-offset-[3px]">{a.title}</Link>
                <p className="text-[17px] leading-[26px] text-label-2">{a.text}</p>
                <p className="text-[13px] text-label-2">{a.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
