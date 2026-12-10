import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BREED_CONTENT_UPDATED } from "../../data/breeds";
import { MIX_HUBS } from "../../data/breeds/lists";
import { TOTALS, LIFE_BY_SIZE, ALL_MIXES } from "../../data/breeds/stats";

const URL = "https://hushku.app/breeds/mixes";
const TITLE = `Mixed Breed Dogs: A Guide to ${TOTALS.mixes} Crosses`;
const DESCRIPTION = `What to expect from a mixed-breed dog: size, lifespan, temperament and health, with guides to ${TOTALS.mixes} crosses grouped by parent breed.`;

export const metadata: Metadata = {
  title: { absolute: `Mixed Breed Dogs: ${TOTALS.mixes} Crosses by Parent, Size & Lifespan` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: "Mixed breed dogs" }], siteName: "Hushku" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://hushku.app/og.png"] },
};

const h2 = "text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] text-label";
const body = "text-[17px] leading-[28px] text-label-2";
const link = "font-medium text-label underline underline-offset-[3px]";

const FAQS = [
  { q: "What is a mixed-breed dog?", a: "A dog whose parents are of different breeds. A 'designer' cross is a deliberate first-generation mix of two purebreds, such as a Labrador and a Poodle. Many mixed-breed dogs come from unplanned litters and have more than two breeds behind them." },
  { q: "Are mixed-breed dogs healthier than purebreds?", a: "Sometimes, but not automatically. Crossing two breeds lowers the odds of conditions caused by one breed's recessive genes, yet a puppy can still inherit problems common to both parents, such as hip dysplasia. Health screening of both parents matters more than the label." },
  { q: "How big will a mixed-breed puppy get?", a: "Usually somewhere between its parents, though it can match either one. The parents' adult weights are the best guide. Litters from two very different-sized breeds vary the most." },
  { q: `Do mixed breeds live longer?`, a: `Slightly, on paper. In our database mixes have an average typical lifespan of ${TOTALS.meanLifeMix} years against ${TOTALS.meanLifePure} for purebreds, and most of that gap is explained by size rather than by being a mix.` },
  { q: "Can you predict a mixed-breed dog's temperament?", a: "Only loosely. A cross can take after either parent or blend both, so read both parent breeds' guides and expect the more demanding traits of each to show up." },
];

export default function MixedBreedGuide() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: TITLE, description: DESCRIPTION, url: URL, dateModified: BREED_CONTENT_UPDATED, mainEntity: { "@type": "ItemList", numberOfItems: MIX_HUBS.length, itemListElement: MIX_HUBS.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.title, url: `https://hushku.app/breeds/mixes/${h.slug}` })) } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Breeds", item: "https://hushku.app/breeds" }, { "@type": "ListItem", position: 2, name: "Mixed breeds", item: URL }] },
  ];
  return (
    <div className="bg-white">
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <section className="px-4 pt-10 pb-10 md:px-8 md:pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-label-2">
              <li><Link href="/breeds" className="hover:text-label hover:underline underline-offset-[3px]">Breeds</Link></li>
              <ChevronRight size={14} className="text-label-3" aria-hidden />
              <li aria-current="page" className="font-medium text-label">Mixed breeds</li>
            </ol>
          </nav>
          <p className="text-[15px] font-semibold text-brand-text">Guide</p>
          <h1 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-label md:text-[52px] md:leading-[1.05]">Mixed breed dogs</h1>
          <p className="text-[19px] leading-[1.45] text-label md:text-[21px]">A mixed-breed dog takes after both parents, in proportions nobody can promise. This guide explains what you can and can&apos;t predict, and links to {TOTALS.mixes} crosses grouped by parent breed.</p>
        </div>
      </section>

      <section className="px-4 pb-16 md:px-8">
        <div className="mx-auto flex max-w-[860px] flex-col gap-14">
          <div className="flex flex-col gap-4">
            <h2 className={h2}>Find a mix by parent breed</h2>
            <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {MIX_HUBS.map((h) => (
                <li key={h.slug} className="flex justify-between gap-4 border-b border-separator py-3 text-[17px]">
                  <Link href={`/breeds/mixes/${h.slug}`} className="font-medium text-label hover:underline underline-offset-[3px]">{h.title}</Link>
                  <span className="flex-none tabular-nums text-label-2">{h.mixes.length}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>What you can predict, and what you can&apos;t</h2>
            <p className={body}><strong className="font-semibold text-label">Size</strong> is the most predictable trait. Most crosses land between their parents&apos; adult weights. The wider the gap between the parents, the wider the range in the litter.</p>
            <p className={body}><strong className="font-semibold text-label">Coat</strong> is less predictable than breeders&apos; adverts suggest. In Poodle crosses, coats run from flat and shedding to tightly curled within one litter, so low shedding is never guaranteed.</p>
            <p className={body}><strong className="font-semibold text-label">Temperament</strong> is the least predictable. Plan for the more demanding parent: a cross of a herding breed and a companion breed may well need a herding breed&apos;s exercise.</p>
            <p className={body}><strong className="font-semibold text-label">Health</strong> follows both parents. Ask for the same screening you would for each purebred, such as hip scores for large breeds and heart checks for Cavalier crosses. Each mix guide lists what to ask for.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Lifespan of mixes compared with purebreds</h2>
            <p className={body}>Across our database, mixes have an average typical lifespan of {TOTALS.meanLifeMix} years and purebreds {TOTALS.meanLifePure}. Within the same size class the two are nearly identical, so size tells you more than whether a dog is a mix.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-separate border-spacing-0 text-[15px] leading-[22px]">
                <thead><tr>{["Size", "Mixes", "Purebreds"].map((h) => <th key={h} scope="col" className="border-b border-separator p-3 text-left font-semibold text-label">{h}</th>)}</tr></thead>
                <tbody>{LIFE_BY_SIZE.map((r) => <tr key={r.size}><th scope="row" className="border-b border-separator p-3 text-left font-medium text-label">{r.size}</th><td className="border-b border-separator p-3 tabular-nums text-label-2">{r.mix} years</td><td className="border-b border-separator p-3 tabular-nums text-label-2">{r.pure} years</td></tr>)}</tbody>
              </table>
            </div>
            <p className={body}>More figures are on the <Link href="/breeds/statistics" className={link}>dog breed statistics</Link> page.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>All {ALL_MIXES.length} mixes, A to Z</h2>
            <ul className="columns-2 gap-x-8 text-[15px] leading-[30px] sm:columns-3">
              {ALL_MIXES.map((m) => <li key={m.slug}><Link href={`/breeds/dogs/${m.slug}`} className="text-label hover:underline underline-offset-[3px]">{m.name}</Link></li>)}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Questions</h2>
            <dl className="flex flex-col divide-y divide-separator border-y border-separator">
              {FAQS.map((f) => <div key={f.q} className="py-4"><dt className="text-[17px] font-semibold text-label">{f.q}</dt><dd className="mt-2 text-[17px] leading-[26px] text-label-2">{f.a}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
