import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BREED_CONTENT_UPDATED } from "../../data/breeds";
import { TOTALS, LIFE_BY_SIZE, BY_GROUP, TRAIT_LABELS, SHARES, LONGEST, SHORTEST, HEAVIEST, LIGHTEST } from "../../data/breeds/stats";

const URL = "https://hushku.app/breeds/statistics";
const TITLE = `Dog Breed Statistics: Lifespan, Size and Traits of ${TOTALS.breeds} Breeds`;
const small = LIFE_BY_SIZE[0], giant = LIFE_BY_SIZE[LIFE_BY_SIZE.length - 1];
const DESCRIPTION = `Small breeds live ${small.all} years on average and giant breeds ${giant.all}. Lifespan, weight and temperament figures across ${TOTALS.breeds} dog breeds and mixes, free to cite.`;
const UPDATED = new Date(BREED_CONTENT_UPDATED + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const metadata: Metadata = {
  title: { absolute: `Dog Breed Statistics: Lifespan by Size, Traits (${TOTALS.breeds} Breeds)` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: "Dog breed statistics" }], siteName: "Hushku" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://hushku.app/og.png"] },
};

const th = "border-b border-separator p-3 text-left font-semibold text-label";
const td = "border-b border-separator p-3 text-label-2 tabular-nums";
const h2 = "text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] text-label";
const body = "text-[17px] leading-[28px] text-label-2";

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-separate border-spacing-0 text-[15px] leading-[22px]">
        <thead><tr>{head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={String(r[0])}>{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="border-b border-separator p-3 text-left font-medium text-label">{c}</th> : <td key={i} className={td}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function BreedStatisticsPage() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESCRIPTION, url: URL, dateModified: BREED_CONTENT_UPDATED, author: { "@type": "Organization", name: "Hushku Editorial Team", url: "https://hushku.app/about/editorial" }, publisher: { "@type": "Organization", name: "Hushku", url: "https://hushku.app" } },
    { "@context": "https://schema.org", "@type": "Dataset", name: `Hushku dog breed database: lifespan, size and temperament of ${TOTALS.breeds} breeds`, description: `Typical lifespan, weight and 1–5 temperament ratings for ${TOTALS.purebreds} purebred dogs and ${TOTALS.mixes} mixes.`, url: URL, creator: { "@type": "Organization", name: "Hushku", url: "https://hushku.app" }, dateModified: BREED_CONTENT_UPDATED, isAccessibleForFree: true },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Breeds", item: "https://hushku.app/breeds" }, { "@type": "ListItem", position: 2, name: "Statistics", item: URL }] },
  ];
  const key = [
    `Small breeds have a typical lifespan of ${small.all} years; very large breeds, ${giant.all} years. That is a gap of ${(small.all - giant.all).toFixed(1)} years.`,
    `Across all ${TOTALS.breeds} breeds and mixes the average typical lifespan is ${TOTALS.meanLife} years.`,
    `Mixes average ${TOTALS.meanLifeMix} years and purebreds ${TOTALS.meanLifePure} years. Once size is accounted for, the difference all but disappears.`,
    `${SHARES[0].pct}% of breeds are rated 4 or 5 out of 5 with children, but only ${SHARES[2].pct}% are rated that highly for first-time owners.`,
    `${SHARES[3].pct}% of breeds are low-shedding (rated 1 or 2 out of 5).`,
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
              <li aria-current="page" className="font-medium text-label">Statistics</li>
            </ol>
          </nav>
          <p className="text-[15px] font-semibold text-brand-text">Data</p>
          <h1 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-label md:text-[52px] md:leading-[1.05]">Dog breed statistics</h1>
          <p className="text-[19px] leading-[1.45] text-label md:text-[21px]">Lifespan, size and temperament figures from {TOTALS.breeds} dog breed profiles: {TOTALS.purebreds} purebreds and {TOTALS.mixes} mixes. Free to cite with a link.</p>
          <p className="text-[13px] text-label-2">Updated <time dateTime={BREED_CONTENT_UPDATED}>{UPDATED}</time> · <a href="#method" className="underline underline-offset-[3px] hover:text-label">Method and limits</a></p>
          <ul className="flex flex-col gap-2 rounded-2xl bg-bg-2 p-5">
            {key.map((k) => <li key={k} className="flex gap-3 text-[17px] leading-[26px] text-label"><span aria-hidden className="mt-[10px] h-1.5 w-1.5 flex-none rounded-full bg-brand" />{k}</li>)}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-16 md:px-8">
        <div className="mx-auto flex max-w-[860px] flex-col gap-14">
          <div className="flex flex-col gap-4">
            <h2 className={h2}>Dog lifespan by size</h2>
            <p className={body}>Size is the strongest predictor of lifespan in dogs. Each step up in size takes time off the typical range, and the drop is steepest for giant breeds.</p>
            <Table head={["Size", "Breeds", "Average typical lifespan", "Purebreds", "Mixes"]} rows={LIFE_BY_SIZE.map((r) => [r.size, r.n, `${r.all} years`, `${r.pure} years (${r.nPure})`, `${r.mix} years (${r.nMix})`])} />
            <p className={body}>See the <Link href="/breeds/lists/longest-living-dog-breeds" className="font-medium text-label underline underline-offset-[3px]">longest-living dog breeds</Link> for the full ranking.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Do mixed breeds live longer than purebreds?</h2>
            <p className={body}>Only slightly, and mostly because of size. In this database mixes average {TOTALS.meanLifeMix} years and purebreds {TOTALS.meanLifePure} years. Compared within the same size class, the two are within a few months of each other in every row of the table above.</p>
            <p className={body}>A mix can inherit health problems from either parent, so screening both parents matters more than the label. See the <Link href="/breeds/mixes" className="font-medium text-label underline underline-offset-[3px]">mixed-breed guide</Link>.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Longest and shortest typical lifespans</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {[{ t: "Longest", l: LONGEST }, { t: "Shortest", l: SHORTEST }].map((g) => (
                <div key={g.t} className="flex flex-col gap-2">
                  <h3 className="text-[19px] font-semibold text-label">{g.t}</h3>
                  <ol className="flex flex-col divide-y divide-separator border-y border-separator">
                    {g.l.map((d) => <li key={d.slug} className="flex justify-between gap-4 py-2.5 text-[15px]"><Link href={`/breeds/dogs/${d.slug}`} className="text-label hover:underline underline-offset-[3px]">{d.name}</Link><span className="flex-none tabular-nums text-label-2">{d.lifeSpan}</span></li>)}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Lifespan, weight and temperament by breed group</h2>
            <p className={body}>Average ratings on a 1 to 5 scale. Higher means more of the trait.</p>
            <Table head={["Group", "Breeds", "Lifespan", "Avg. weight", ...TRAIT_LABELS]} rows={BY_GROUP.map((g) => [g.group, g.n, `${g.life} yrs`, `${g.weightKg} kg (${Math.round(g.weightKg * 2.2046)} lb)`, ...g.traits])} />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>How common each trait is</h2>
            <Table head={["Trait", "Share of breeds"]} rows={SHARES.map((s) => [s.label, `${s.pct}%`])} />
            <p className={body}>Browse breeds by trait: <Link href="/breeds/lists/best-dogs-for-apartments" className="font-medium text-label underline underline-offset-[3px]">apartments</Link>, <Link href="/breeds/lists/best-dogs-for-first-time-owners" className="font-medium text-label underline underline-offset-[3px]">first-time owners</Link>, <Link href="/breeds/lists/dogs-that-dont-shed" className="font-medium text-label underline underline-offset-[3px]">low shedding</Link>, <Link href="/breeds/lists/quiet-dog-breeds" className="font-medium text-label underline underline-offset-[3px]">quiet breeds</Link>.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={h2}>Heaviest and lightest breeds</h2>
            <Table head={["Breed", "Typical weight"]} rows={[...HEAVIEST, ...LIGHTEST].map((d) => [d.name, d.weight ?? ""])} />
          </div>

          <div id="method" className="flex scroll-mt-24 flex-col gap-4 rounded-3xl bg-bg-2 p-6 md:p-8">
            <h2 className={h2}>Method and limits</h2>
            <p className={body}>Figures are computed from Hushku&apos;s breed database of {TOTALS.breeds} dog breed profiles. Each profile records a typical lifespan range, typical adult weight and 1 to 5 ratings for temperament and care. Lifespan averages use the midpoint of each breed&apos;s range, and every breed counts once regardless of how popular it is.</p>
            <p className={body}>These are breed-level typical values, not a mortality study of individual dogs. Ranges for mixes are wider because puppies can take after either parent. Ratings describe the breed in general; individual dogs vary.</p>
            <p className={body}>More data: <Link href="/statistics" className="font-medium text-label underline underline-offset-[3px]">pet ownership, shelter and insurance statistics</Link>.</p>
            <p className={body}><strong className="font-semibold text-label">To cite:</strong> Hushku, &ldquo;Dog breed statistics&rdquo;, {UPDATED}, {URL}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
