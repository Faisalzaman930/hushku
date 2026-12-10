import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreedCollection from "../../../components/BreedCollection";
import { BREED_LISTS, MIX_HUBS, getMixHub } from "../../../data/breeds/lists";
import { BREED_CONTENT_UPDATED } from "../../../data/breeds";
import { searchTitle, shortTitle, metaDesc } from "../../../lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return MIX_HUBS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hub = getMixHub(slug);
  if (!hub) return {};
  const url = `https://hushku.app/breeds/mixes/${hub.slug}`;
  const description = metaDesc(hub.description);
  return {
    title: searchTitle(hub.seoTitle),
    description,
    alternates: { canonical: url },
    openGraph: { title: shortTitle(hub.seoTitle, 60), description, type: "article", url, images: [{ url: hub.parent.image ? `https://hushku.app${hub.parent.image}` : "https://hushku.app/og.png", width: 1200, height: 630, alt: hub.title }], siteName: "Hushku" },
    twitter: { card: "summary_large_image", title: shortTitle(hub.seoTitle, 60), description },
  };
}

export default async function MixHubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = getMixHub(slug);
  if (!hub) notFound();
  const p = hub.parent;
  return (
    <BreedCollection
      url={`https://hushku.app/breeds/mixes/${hub.slug}`}
      eyebrow={hub.aka ?? "Mixed breeds"}
      title={hub.title}
      answer={hub.answer}
      intro={[
        `Every ${hub.short} mix inherits from both sides, and no two puppies split the difference the same way. The ${p.name} side typically brings ${[p.size && `a ${p.size.toLowerCase()} frame`, p.weight && `a weight around ${p.weight}`, p.lifeSpan && `a lifespan of ${p.lifeSpan}`].filter(Boolean).join(", ")}.`,
        `Each guide below covers size, lifespan, temperament and the health problems to ask about from both parent breeds. For the purebred, see the ${p.name} guide.`,
      ]}
      items={[
        ...hub.mixes.map((m) => ({ breed: m.breed, note: `${p.name} × ${m.other}.` })),
      ]}
      numbered={false}
      faqs={[
        { q: `What is the most popular ${hub.short} mix?`, a: `Popularity shifts by region, but the ${hub.mixes.slice(0, 3).map((m) => m.breed.name).join(", ")} are among the best known. All ${hub.mixes.length} on this page have full guides.` },
        { q: `Are ${hub.short} mixes healthier than purebreds?`, a: `Not automatically. A mix can inherit conditions from either parent, so ask for health screening on both sides. Each guide lists the conditions to ask about.` },
        { q: `How big do ${hub.short} mixes get?`, a: `It depends on the other parent. On this page adult weights run from ${hub.mixes.map((m) => m.breed).sort((a, b) => (a.weightKg ?? 0) - (b.weightKg ?? 0))[0].weight} to ${hub.mixes.map((m) => m.breed).sort((a, b) => (b.weightKg ?? 0) - (a.weightKg ?? 0))[0].weight}.` },
      ]}
      related={[
        { href: `/breeds/dogs/${p.slug}`, label: `${p.name} guide` },
        ...MIX_HUBS.filter((h) => h.slug !== hub.slug).map((h) => ({ href: `/breeds/mixes/${h.slug}`, label: h.title })),
        ...BREED_LISTS.slice(0, 4).map((l) => ({ href: `/breeds/lists/${l.slug}`, label: l.title })),
      ]}
      updated={BREED_CONTENT_UPDATED}
    />
  );
}
