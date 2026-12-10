import type { Metadata } from "next";
import { ANIMAL_LABELS, breedsByAnimal } from "../../data/breeds";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ animal: string }>;
}): Promise<Metadata> {
  const { animal } = await params;
  const label = ANIMAL_LABELS[animal] ?? animal.charAt(0).toUpperCase() + animal.slice(1);
  const one = label.replace(/s$/, "");
  const count = (breedsByAnimal[animal] ?? []).length;
  const canonicalUrl = `https://hushku.app/breeds/${animal}`;

  return {
    title: { absolute: `${one} Breeds A–Z: ${count} Breeds${animal === "dogs" ? " & Mixes" : ""}, Sizes and Ratings` },
    description: `Browse ${count} ${one.toLowerCase()} breeds${animal === "dogs" ? " and mixes" : ""} A to Z, each with size, lifespan, temperament ratings, care needs and health problems. Filter by group and size.`,
    keywords: `${animal} breeds, ${animal} breed directory, ${animal} breed list, all ${animal} breeds, ${animal} breed guide`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${one} Breeds A–Z: ${count} Breed Guides`,
      description: `Browse ${count} ${one.toLowerCase()} breeds with size, lifespan, temperament ratings and care guides.`,
      type: "website",
      url: canonicalUrl,
      images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: `Hushku ${label} Breed Directory` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${one} Breeds A–Z`,
      description: `Browse ${count} ${one.toLowerCase()} breeds with ratings, care guides and health info.`,
      images: ["https://hushku.app/og.png"],
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
