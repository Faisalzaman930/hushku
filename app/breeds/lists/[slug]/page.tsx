import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreedCollection from "../../../components/BreedCollection";
import { BREED_LISTS, MIX_HUBS, getBreedList } from "../../../data/breeds/lists";
import { BREED_CONTENT_UPDATED } from "../../../data/breeds";
import { searchTitle, shortTitle, metaDesc } from "../../../lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return BREED_LISTS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const list = getBreedList(slug);
  if (!list) return {};
  const url = `https://hushku.app/breeds/lists/${list.slug}`;
  const description = metaDesc(list.description);
  return {
    title: searchTitle(list.seoTitle),
    description,
    alternates: { canonical: url },
    openGraph: { title: shortTitle(list.seoTitle, 60), description, type: "article", url, images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: list.title }], siteName: "Hushku" },
    twitter: { card: "summary_large_image", title: shortTitle(list.seoTitle, 60), description, images: ["https://hushku.app/og.png"] },
  };
}

export default async function BreedListPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const list = getBreedList(slug);
  if (!list) notFound();
  return (
    <BreedCollection
      url={`https://hushku.app/breeds/lists/${list.slug}`}
      eyebrow="Breed list"
      title={list.title}
      answer={list.answer}
      intro={list.intro}
      items={list.entries.map((e) => ({ breed: e.breed, note: e.reason }))}
      numbered
      method={list.method}
      caveat={list.caveat}
      faqs={list.faqs}
      related={[
        ...BREED_LISTS.filter((l) => l.slug !== list.slug).map((l) => ({ href: `/breeds/lists/${l.slug}`, label: l.title })),
        ...MIX_HUBS.slice(0, 6).map((h) => ({ href: `/breeds/mixes/${h.slug}`, label: h.title })),
      ]}
      updated={BREED_CONTENT_UPDATED}
    />
  );
}
