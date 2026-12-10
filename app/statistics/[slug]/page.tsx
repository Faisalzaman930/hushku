import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import AppCta from "../../components/AppCta";
import { STAT_ARTICLES, getStatArticle, type StatArticle } from "../../data/statistics";
import { searchTitle, shortTitle } from "../../lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return STAT_ARTICLES.map((a) => ({ slug: a.slug }));
}

const fmt = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getStatArticle(slug);
  if (!a) return {};
  const url = `https://hushku.app/statistics/${a.slug}`;
  return {
    title: searchTitle(a.seoTitle),
    description: a.description,
    alternates: { canonical: url },
    openGraph: { title: shortTitle(a.seoTitle, 60), description: a.description, type: "article", url, images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: a.title }], siteName: "Hushku" },
    twitter: { card: "summary_large_image", title: shortTitle(a.seoTitle, 60), description: a.description, images: ["https://hushku.app/og.png"] },
  };
}

/** Turns "[appa]" markers into numbered links to the source list. */
function Cited({ text, a }: { text: string; a: StatArticle }) {
  const parts = text.split(/(\s?\[[a-z0-9]+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/\[([a-z0-9]+)\]/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const n = a.sources.findIndex((s) => s.id === m[1]) + 1;
        if (!n) return null;
        return <sup key={i}><a href={`#source-${n}`} className="ml-0.5 text-[12px] font-medium text-brand-text hover:underline" aria-label={`Source ${n}`}>[{n}]</a></sup>;
      })}
    </>
  );
}

export default async function StatisticsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getStatArticle(slug);
  if (!a) notFound();
  const url = `https://hushku.app/statistics/${a.slug}`;
  const related = a.related.map(getStatArticle).filter((r): r is StatArticle => !!r);
  const strip = (t: string) => t.replace(/\s?\[[a-z0-9]+\]/g, "");

  const schemas = [
    { "@context": "https://schema.org", "@type": "Article", headline: a.seoTitle, description: a.description, url, datePublished: a.published, dateModified: a.updated, author: { "@type": "Organization", name: "Hushku Editorial Team", url: "https://hushku.app/about/editorial" }, publisher: { "@type": "Organization", name: "Hushku", url: "https://hushku.app" }, citation: a.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Statistics", item: "https://hushku.app/statistics" }, { "@type": "ListItem", position: 2, name: a.title, item: url }] },
  ];

  const h2 = "text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] text-label";
  const body = "text-[17px] leading-[28px] text-label-2";

  return (
    <div className="bg-white">
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <section className="px-4 pt-10 pb-10 md:px-8 md:pt-16">
        <div className="mx-auto flex max-w-[860px] flex-col gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-label-2">
              <li><Link href="/statistics" className="hover:text-label hover:underline underline-offset-[3px]">Statistics</Link></li>
              <ChevronRight size={14} className="text-label-3" aria-hidden />
              <li aria-current="page" className="font-medium text-label">{a.title}</li>
            </ol>
          </nav>
          <p className="text-[15px] font-semibold text-brand-text">Statistics · {a.dataYear}</p>
          <h1 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-label md:text-[52px] md:leading-[1.05]">{a.title}</h1>
          <p className="text-[19px] leading-[1.45] text-label md:text-[21px]">{a.answer}</p>
          <p className="text-[13px] text-label-2">
            Updated <time dateTime={a.updated}>{fmt(a.updated)}</time> · {a.sources.length} sources · <a href="#sources" className="underline underline-offset-[3px] hover:text-label">See sources and method</a>
          </p>
          <div className="flex flex-col gap-3 rounded-2xl bg-bg-2 p-5">
            <h2 className="text-[17px] font-semibold text-label">Key statistics</h2>
            <ul className="flex flex-col gap-2">
              {a.keyStats.map((k) => <li key={k} className="flex gap-3 text-[17px] leading-[26px] text-label"><span aria-hidden className="mt-[10px] h-1.5 w-1.5 flex-none rounded-full bg-brand" />{k}</li>)}
            </ul>
          </div>
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-2">
              {a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-9 items-center rounded-full bg-surface px-3 text-[13px] font-medium text-label hover:bg-separator">{s.h}</a></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <section className="px-4 pb-16 md:px-8">
        <div className="mx-auto flex max-w-[860px] flex-col gap-14">
          {a.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="flex scroll-mt-24 flex-col gap-4">
              <h2 id={`${s.id}-h`} className={h2}>{s.h}</h2>
              {s.p.map((p) => <p key={p} className={body}><Cited text={p} a={a} /></p>)}
              {s.list ? (
                <ul className="flex flex-col gap-2">
                  {s.list.map((l) => <li key={l} className="flex gap-3 text-[17px] leading-[26px] text-label-2"><span aria-hidden className="mt-[10px] h-1.5 w-1.5 flex-none rounded-full bg-label-3" /><span><Cited text={l} a={a} /></span></li>)}
                </ul>
              ) : null}
              {s.table ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-separate border-spacing-0 text-[15px] leading-[22px]">
                    {s.table.caption ? <caption className="pb-2 text-left text-[13px] text-label-2">{s.table.caption}</caption> : null}
                    <thead><tr>{s.table.head.map((h) => <th key={h} scope="col" className="border-b border-separator p-3 text-left font-semibold text-label">{h}</th>)}</tr></thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={String(r[0])}>
                          {r.map((c, i) => i === 0
                            ? <th key={i} scope="row" className="border-b border-separator p-3 text-left font-medium text-label">{c}</th>
                            : <td key={i} className="border-b border-separator p-3 tabular-nums text-label-2">{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}

          <section id="faq" aria-labelledby="faq-h" className="flex scroll-mt-24 flex-col gap-4">
            <h2 id="faq-h" className={h2}>Questions</h2>
            <dl className="flex flex-col divide-y divide-separator border-y border-separator">
              {a.faqs.map((f) => <div key={f.q} className="py-4"><dt className="text-[17px] font-semibold text-label">{f.q}</dt><dd className="mt-2 text-[17px] leading-[26px] text-label-2">{f.a}</dd></div>)}
            </dl>
          </section>

          <section id="sources" aria-labelledby="sources-h" className="flex scroll-mt-24 flex-col gap-4 rounded-3xl bg-bg-2 p-6 md:p-8">
            <h2 id="sources-h" className={h2}>Sources and method</h2>
            {a.method.map((m) => <p key={m} className="text-[15px] leading-[24px] text-label-2">{m}</p>)}
            <ol className="flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-[22px] text-label-2">
              {a.sources.map((s, i) => <li key={s.id} id={`source-${i + 1}`} className="scroll-mt-24"><a href={s.url} rel="noopener nofollow" target="_blank" className="text-label underline underline-offset-[3px]">{s.name}</a></li>)}
            </ol>
            <p className="text-[15px] leading-[24px] text-label-2"><strong className="font-semibold text-label">To cite this page:</strong> Hushku, &ldquo;{a.title}&rdquo;, updated {fmt(a.updated)}, {url}. Please cite the original source for any individual figure.</p>
          </section>

          {related.length ? (
            <section className="flex flex-col gap-4">
              <h2 className={h2}>More statistics</h2>
              <ul className="flex flex-col divide-y divide-separator border-y border-separator">
                {related.map((r) => <li key={r.slug} className="py-4"><Link href={`/statistics/${r.slug}`} className="text-[17px] font-semibold text-label hover:underline underline-offset-[3px]">{r.title}</Link><p className="mt-1 text-[15px] leading-[22px] text-label-2">{strip(r.answer)}</p></li>)}
                <li className="py-4"><Link href="/breeds/statistics" className="text-[17px] font-semibold text-label hover:underline underline-offset-[3px]">Dog breed statistics</Link><p className="mt-1 text-[15px] leading-[22px] text-label-2">Lifespan, size and temperament figures across our breed database.</p></li>
              </ul>
            </section>
          ) : null}

          <AppCta
            eyebrow="For dog and cat owners"
            title="One place for your pet's care"
            body="Hushku keeps vet visits, vaccines, weight and reminders together and shares them with your household and sitter, with lost and found alerts and adoption listings nearby."
            source={`statistics:${a.slug}`}
            link={{ href: "/join", label: "Join the waitlist" }}
          />
        </div>
      </section>
    </div>
  );
}
