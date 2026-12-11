import type { StatArticle } from "./types";
import { petOwnership } from "./pet-ownership";
import { animalShelter } from "./animal-shelter";
import { petInsurance } from "./pet-insurance";
import { dogOwnership, catOwnership, petIndustry, byGeneration } from "./ownership-pages";
import { dogAdoption, catAdoption, shelterEuthanasia } from "./shelter-pages";
import { dogBite, petObesity, breedPopularity, petPoisoning, costOfPet, ukOwnership } from "./health-cost-pages";
import { lostPets, dogLifespan, catLifespan, vetCosts, petHousing } from "./research-pages";
import { catInsurance, insuranceCanada, insuranceByState } from "./insurance-pages";

export type { StatArticle, StatSection, StatSource } from "./types";

/** Researched statistics pages. Every figure carries a source; add a page only with sources in hand. */
export const STAT_ARTICLES: StatArticle[] = [
  petOwnership, dogOwnership, catOwnership, byGeneration, petIndustry,
  animalShelter, dogAdoption, catAdoption, shelterEuthanasia,
  petInsurance, catInsurance, insuranceCanada, insuranceByState,
  costOfPet, vetCosts, petObesity, petPoisoning, dogBite, breedPopularity, ukOwnership,
  dogLifespan, catLifespan, lostPets, petHousing,
];
export const getStatArticle = (slug: string) => STAT_ARTICLES.find((a) => a.slug === slug);

/** Words of body copy, for the editorial length check. */
export function wordCount(a: StatArticle) {
  const parts = [a.answer, ...a.keyStats, ...a.sections.flatMap((s) => [s.h, ...s.p, ...(s.list ?? []), ...(s.table ? s.table.rows.flat().map(String) : [])]), ...a.method, ...a.faqs.flatMap((f) => [f.q, f.a])];
  return parts.join(" ").replace(/\[[a-z0-9]+\]/g, "").split(/\s+/).filter(Boolean).length;
}
