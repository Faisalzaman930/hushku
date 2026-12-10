import { dogs } from "./index";
import type { BreedDoc, BreedScores } from "./types";

/**
 * Figures computed from the breed database at build time, for the statistics page and the
 * mixed-breed guide. Lifespan uses the midpoint of each breed's typical range.
 */
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const round1 = (n: number) => Math.round(n * 10) / 10;
const withLife = dogs.filter((d) => d.lifeSpanYears);
const isMix = (d: BreedDoc) => !!d.parentBreeds;
const groupOf = (d: BreedDoc) => (d.group ?? "Other").replace(/^Hybrid Dogs$/, "Mixed Breed Dogs").replace(/ Dogs$/, "");

export const SIZES = ["Small", "Medium", "Large", "Very Large"] as const;

export const TOTALS = {
  breeds: dogs.length,
  purebreds: dogs.filter((d) => !isMix(d)).length,
  mixes: dogs.filter(isMix).length,
  meanLife: round1(mean(withLife.map((d) => d.lifeSpanYears!))),
  meanLifePure: round1(mean(withLife.filter((d) => !isMix(d)).map((d) => d.lifeSpanYears!))),
  meanLifeMix: round1(mean(withLife.filter(isMix).map((d) => d.lifeSpanYears!))),
};

export const LIFE_BY_SIZE = SIZES.map((size) => {
  const all = withLife.filter((d) => d.size === size);
  const pure = all.filter((d) => !isMix(d));
  const mix = all.filter(isMix);
  return { size, n: all.length, all: round1(mean(all.map((d) => d.lifeSpanYears!))), pure: round1(mean(pure.map((d) => d.lifeSpanYears!))), nPure: pure.length, mix: round1(mean(mix.map((d) => d.lifeSpanYears!))), nMix: mix.length };
});

const TRAITS: { key: keyof BreedScores; label: string }[] = [
  { key: "energy", label: "Energy" },
  { key: "easyToTrain", label: "Easy to train" },
  { key: "kidFriendly", label: "Good with kids" },
  { key: "shedding", label: "Shedding" },
  { key: "barkiness", label: "Barking" },
  { key: "apartmentFriendly", label: "Apartment living" },
];
export const TRAIT_LABELS = TRAITS.map((t) => t.label);

const groups = [...new Set(dogs.map(groupOf))].filter((g) => dogs.filter((d) => groupOf(d) === g).length >= 10).sort();
export const BY_GROUP = groups.map((group) => {
  const ds = dogs.filter((d) => groupOf(d) === group);
  return {
    group,
    n: ds.length,
    life: round1(mean(ds.filter((d) => d.lifeSpanYears).map((d) => d.lifeSpanYears!))),
    weightKg: Math.round(mean(ds.filter((d) => d.weightKg).map((d) => d.weightKg!))),
    traits: TRAITS.map((t) => round1(mean(ds.map((d) => d.scores[t.key]).filter((v): v is number => v !== null)))),
  };
});

const share = (pick: (d: BreedDoc) => boolean, base = dogs) => Math.round((base.filter(pick).length / base.length) * 100);
const rated = (k: keyof BreedScores) => dogs.filter((d) => d.scores[k] !== null);
export const SHARES = [
  { label: "Rated 4 or 5 out of 5 with children", pct: share((d) => d.scores.kidFriendly! >= 4, rated("kidFriendly")) },
  { label: "Rated 4 or 5 for apartment living", pct: share((d) => d.scores.apartmentFriendly! >= 4, rated("apartmentFriendly")) },
  { label: "Rated 4 or 5 for first-time owners", pct: share((d) => d.scores.goodForNovice! >= 4, rated("goodForNovice")) },
  { label: "Rated 1 or 2 for shedding (low shedding)", pct: share((d) => d.scores.shedding! <= 2, rated("shedding")) },
  { label: "Rated 4 or 5 for energy", pct: share((d) => d.scores.energy! >= 4, rated("energy")) },
  { label: "Rated 4 or 5 for barking", pct: share((d) => d.scores.barkiness! >= 4, rated("barkiness")) },
  { label: "Rated 4 or 5 for coping with being alone", pct: share((d) => d.scores.toleratesAlone! >= 4, rated("toleratesAlone")) },
];

const byLife = withLife.filter((d) => /\d+ to \d+ years/.test(d.lifeSpan ?? "")).sort((a, b) => b.lifeSpanYears! - a.lifeSpanYears! || a.name.localeCompare(b.name));
export const LONGEST = byLife.slice(0, 10);
export const SHORTEST = byLife.slice(-10).reverse();
const byWeight = dogs.filter((d) => d.weightKg).sort((a, b) => b.weightKg! - a.weightKg!);
export const HEAVIEST = byWeight.slice(0, 5);
export const LIGHTEST = byWeight.slice(-5).reverse();
export const ALL_MIXES = dogs.filter(isMix).sort((a, b) => a.name.localeCompare(b.name));
