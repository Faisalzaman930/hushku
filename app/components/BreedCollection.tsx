import Link from "next/link";
import { ChevronRight } from "lucide-react";
import BreedImage from "./BreedImage";
import AppCta from "./AppCta";
import type { BreedDoc } from "../data/breeds/types";

export interface CollectionItem {
  breed: BreedDoc;
  /** Line under the name: why it is here, or what it is crossed with. */
  note: string;
}

/**
 * A ranked or grouped set of dog breeds: breed lists ("best dogs for apartments") and
 * parent-breed mix hubs ("Labrador mixes"). Answer first, then the breeds, then how they were chosen.
 */
export default function BreedCollection({
  url, eyebrow, title, answer, intro, items, numbered, method, caveat, faqs, related, updated,
}: {
  url: string;
  eyebrow: string;
  title: string;
  answer: string;
  intro: string[];
  items: CollectionItem[];
  numbered: boolean;
  method?: string;
  caveat?: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  updated: string;
}) {
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description: answer,
      url,
      dateModified: updated,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.breed.name, url: `https://hushku.app/breeds/dogs/${it.breed.slug}` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Breeds", item: "https://hushku.app/breeds" },
        { "@type": "ListItem", position: 2, name: "Dogs", item: "https://hushku.app/breeds/dogs" },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ];
  if (faqs.length) schemas.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });

  const h2 = "text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] text-label";
  const body = "text-[17px] leading-[28px] text-label-2";

  return (
    <div className="bg-white">
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <section className="px-4 pt-10 pb-10 md:px-8 md:pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-label-2">
              <li><Link href="/breeds" className="hover:text-label hover:underline underline-offset-[3px]">Breeds</Link></li>
              <ChevronRight size={14} className="text-label-3" aria-hidden />
              <li><Link href="/breeds/dogs" className="hover:text-label hover:underline underline-offset-[3px]">Dogs</Link></li>
              <ChevronRight size={14} className="text-label-3" aria-hidden />
              <li aria-current="page" className="font-medium text-label">{title}</li>
            </ol>
          </nav>
          <p className="text-[15px] font-semibold text-brand-text">{eyebrow}</p>
          <h1 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-label md:text-[52px] md:leading-[1.05]">{title}</h1>
          <p className="text-[19px] leading-[1.45] text-label md:text-[21px]">{answer}</p>
          {intro.map((p) => <p key={p} className={body}>{p}</p>)}
        </div>
      </section>

      <section className="px-4 pb-16 md:px-8">
        <ol className="mx-auto flex max-w-[860px] flex-col divide-y divide-separator border-y border-separator">
          {items.map((it, i) => (
            <li key={it.breed.slug} className="flex gap-4 py-5">
              <Link href={`/breeds/dogs/${it.breed.slug}`} className="relative h-24 w-28 flex-none overflow-hidden rounded-2xl bg-surface sm:h-28 sm:w-36" aria-hidden tabIndex={-1}>
                <BreedImage src={it.breed.image} alt={`${it.breed.name} dog`} sizes="144px" />
              </Link>
              <div className="flex min-w-0 flex-col gap-1">
                <h2 className="text-[19px] leading-[1.3] font-semibold text-label">
                  {numbered ? <span className="mr-2 tabular-nums text-label-3">{i + 1}.</span> : null}
                  <Link href={`/breeds/dogs/${it.breed.slug}`} className="hover:underline underline-offset-[3px]">{it.breed.name}</Link>
                </h2>
                <p className="text-[15px] leading-[22px] text-label-2">{it.note}</p>
                <p className="text-[13px] leading-[18px] text-label-2">
                  {[it.breed.size, it.breed.weight, it.breed.lifeSpan && `lives ${it.breed.lifeSpan}`].filter(Boolean).join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-bg-2 px-4 py-16 md:px-8">
        <div className="mx-auto flex max-w-[860px] flex-col gap-10">
          {method ? (
            <div className="flex flex-col gap-3">
              <h2 className={h2}>How this list was chosen</h2>
              <p className={body}>{method} The ratings are the same ones shown on each breed guide.</p>
              {caveat ? <p className={body}>{caveat}</p> : null}
            </div>
          ) : null}
          {faqs.length ? (
            <div className="flex flex-col gap-4">
              <h2 className={h2}>Questions</h2>
              <dl className="flex flex-col divide-y divide-separator border-y border-separator">
                {faqs.map((f) => (
                  <div key={f.q} className="py-4">
                    <dt className="text-[17px] font-semibold text-label">{f.q}</dt>
                    <dd className="mt-2 text-[17px] leading-[26px] text-label-2">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {related.length ? (
            <div className="flex flex-col gap-4">
              <h2 className={h2}>More breed lists</h2>
              <p className={body}><Link href="/breeds/mixes" className="font-medium text-label underline underline-offset-[3px]">Mixed-breed guide</Link> · <Link href="/breeds/statistics" className="font-medium text-label underline underline-offset-[3px]">Dog breed statistics</Link></p>
              <ul className="flex flex-wrap gap-2">
                {related.map((r) => (
                  <li key={r.href}><Link href={r.href} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-medium text-label ring-1 ring-separator hover:bg-surface">{r.label}</Link></li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-[860px]">
          <AppCta
            eyebrow="For dog owners"
            title="Found your breed? Keep its care in one place"
            body="Hushku keeps vet visits, weight, vaccines and reminders for your dog together, and shares them with your household and sitter."
            source={`breed-collection:${url.split("/").pop()}`}
            link={{ href: "/health", label: "See health and care" }}
          />
        </div>
      </section>
    </div>
  );
}
