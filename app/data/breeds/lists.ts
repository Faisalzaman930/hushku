import { dogs } from "./index";
import type { BreedDoc, BreedScores } from "./types";
import { parentSlugs } from "./notes";
import { generateBreedContent } from "./content";

/**
 * Breed lists ("best dogs for apartments") and parent-breed mix hubs ("Labrador mixes").
 * Every list is selected from the same 1–5 ratings shown on each breed page, so a reader can
 * check any entry against its own guide. Nothing here is a hand-picked ranking.
 */

export interface BreedListEntry {
  breed: BreedDoc;
  /** Why this breed is on the list, in ratings a reader can verify on the breed page. */
  reason: string;
}

export interface BreedList {
  slug: string;
  /** H1 */
  title: string;
  seoTitle: string;
  description: string;
  /** One sentence that answers the query. */
  answer: string;
  intro: string[];
  /** How the list was selected, shown on the page. */
  method: string;
  caveat: string;
  faqs: { q: string; a: string }[];
  entries: BreedListEntry[];
}

const s = (b: BreedDoc, k: keyof BreedScores) => b.scores[k];
const has = (b: BreedDoc, ...keys: (keyof BreedScores)[]) => keys.every((k) => b.scores[k] !== null);
const isMix = (b: BreedDoc) => !!b.parentBreeds;
const byName = (a: BreedDoc, b: BreedDoc) => a.name.localeCompare(b.name);
const r = (label: string, v: number | null) => `${label} ${v}/5`;
const LIMIT = 25;

interface Spec {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  answer: (names: string[]) => string;
  intro: string[];
  method: string;
  caveat: string;
  faqs: { q: string; a: string }[];
  pick: (b: BreedDoc) => boolean;
  /** Higher sorts first. */
  rank: (b: BreedDoc) => number;
  reason: (b: BreedDoc) => string;
}

const top = (names: string[], n = 5) => {
  const t = names.slice(0, n);
  return t.length <= 1 ? t.join("") : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`;
};

const SPECS: Spec[] = [
  {
    slug: "best-dogs-for-apartments",
    title: "Best dogs for apartments",
    seoTitle: "25 Best Dogs for Apartments (Rated for Small-Space Living)",
    description: "Dog breeds that suit apartment life, chosen by ratings for apartment living, barking and exercise needs. Each links to a full breed guide.",
    answer: (n) => `The best apartment dogs are calm indoors, quiet and content with moderate exercise. By our ratings, ${top(n)} are among the best fits.`,
    intro: [
      "Size matters less than people expect. A quiet, low-energy large dog can be easier to live with in a flat than a small terrier that barks at every sound in the hallway.",
      "What matters is how a dog copes indoors: how much it barks, how much exercise it needs before it settles, and whether it tolerates neighbours and shared spaces.",
    ],
    method: "Breeds rated 4 or 5 out of 5 for apartment living, excluding those with the highest exercise needs or barking ratings. Sorted by apartment rating, then by quietness.",
    caveat: "Any dog in an apartment still needs daily walks and time outside. Check your lease for size and breed restrictions before you choose.",
    faqs: [
      { q: "Can a large dog live in an apartment?", a: "Yes, if it is calm indoors and gets its daily exercise. Energy level and barking matter more than size. Check your building's weight limits first." },
      { q: "What is the quietest dog for an apartment?", a: "Look for a low barking rating on the breed guide. Breeds bred as watchdogs or to hunt in packs tend to be the most vocal." },
    ],
    pick: (b) => has(b, "apartmentFriendly", "exerciseNeeds", "barkiness") && s(b, "apartmentFriendly")! >= 4 && s(b, "exerciseNeeds")! <= 4 && s(b, "barkiness")! <= 3,
    rank: (b) => s(b, "apartmentFriendly")! * 10 - s(b, "barkiness")! * 2 - s(b, "exerciseNeeds")!,
    reason: (b) => `${r("Apartment living", s(b, "apartmentFriendly"))}, ${r("barking", s(b, "barkiness"))}, ${r("exercise needs", s(b, "exerciseNeeds"))}.`,
  },
  {
    slug: "best-dogs-for-first-time-owners",
    title: "Best dogs for first-time owners",
    seoTitle: "25 Best Dogs for First-Time Owners (Easy Breeds, Rated)",
    description: "Beginner-friendly dog breeds, chosen by ratings for first-time owners and ease of training. Each links to a full breed guide.",
    answer: (n) => `Good first dogs are forgiving, easy to train and moderate in energy. By our ratings, ${top(n)} are among the easiest breeds to start with.`,
    intro: [
      "A good first dog forgives mistakes. It learns quickly, isn't pushy, and doesn't need hours of work a day to stay settled.",
      "Giant guardian breeds and high-drive working dogs are left out, however friendly they rate, because their size and intensity punish beginner errors.",
    ],
    method: "Breeds rated 4 or 5 out of 5 for first-time owners after our cap for giant guardians and high-drive dogs, with at least 3 out of 5 for ease of training.",
    caveat: "An easy breed still needs training classes, daily exercise and vet care. Individual dogs vary, especially rescues with unknown history.",
    faqs: [
      { q: "What is the easiest dog to own?", a: "There is no single answer, but the easiest breeds combine a high rating for first-time owners with easy training and moderate exercise needs. Start with the top of this list and read the full guides." },
      { q: "Which dogs should first-time owners avoid?", a: "Breeds with very high energy, strong guarding instincts or an independent streak in training are harder. Their guides say so under 'Think twice if'." },
    ],
    pick: (b) => has(b, "goodForNovice", "easyToTrain") && (generateBreedContent(b).noviceScore ?? 0) >= 4 && s(b, "easyToTrain")! >= 3,
    rank: (b) => (generateBreedContent(b).noviceScore ?? 0) * 10 + s(b, "easyToTrain")! * 2 + (s(b, "kidFriendly") ?? 3),
    reason: (b) => `${r("First-time owners", generateBreedContent(b).noviceScore)}, ${r("easy to train", s(b, "easyToTrain"))}, ${r("energy", s(b, "energy"))}.`,
  },
  {
    slug: "dogs-that-dont-shed",
    title: "Dogs that don't shed (much)",
    seoTitle: "25 Dogs That Don't Shed Much: Low-Shedding Breeds, Rated",
    description: "Low-shedding dog breeds, chosen by shedding rating. Includes grooming notes, because low shedding rarely means low maintenance.",
    answer: (n) => `No dog sheds nothing, but some shed very little. By our ratings, ${top(n)} are among the lowest-shedding breeds.`,
    intro: [
      "Low-shedding coats keep growing instead of falling out, so most of these dogs need clipping every six to eight weeks. You trade vacuuming for grooming bills.",
      "Low shedding is not the same as hypoallergenic. Allergies are triggered by proteins in dander and saliva, which every dog produces.",
    ],
    method: "Breeds rated 1 or 2 out of 5 for shedding. Sorted by shedding rating, then by ease of grooming.",
    caveat: "If you have allergies, spend time with the breed before committing. In poodle crosses, coat type varies even within one litter.",
    faqs: [
      { q: "Is any dog truly non-shedding?", a: "No. Every dog loses some hair. Low-shedding breeds lose much less, and loose hair tends to stay in the coat until brushed out." },
      { q: "Are low-shedding dogs hypoallergenic?", a: "Not reliably. They may spread less dander around the home, but no breed is allergen-free." },
    ],
    pick: (b) => has(b, "shedding") && s(b, "shedding")! <= 2,
    rank: (b) => -s(b, "shedding")! * 10 + (s(b, "easyToGroom") ?? 3) - (isMix(b) ? 1 : 0),
    reason: (b) => `${r("Shedding", s(b, "shedding"))}${s(b, "easyToGroom") !== null ? `, ${r("easy to groom", s(b, "easyToGroom"))}` : ""}.`,
  },
  {
    slug: "small-dogs-that-dont-shed",
    title: "Small dogs that don't shed",
    seoTitle: "Small Dogs That Don't Shed: Low-Shedding Small Breeds",
    description: "Small dog breeds with low shedding ratings, with weight, lifespan and grooming notes. Each links to a full breed guide.",
    answer: (n) => `Small, low-shedding breeds include ${top(n)}. Most need regular clipping instead.`,
    intro: [
      "Small low-shedding dogs are popular for flats and for owners who want less hair on furniture. Most are companion breeds or small terriers.",
      "Their coats usually need a professional groom every six to eight weeks and brushing in between to prevent matting.",
    ],
    method: "Breeds classed as Small with a shedding rating of 1 or 2 out of 5. Sorted by shedding rating, then by weight.",
    caveat: "Low shedding does not mean hypoallergenic. Meet the breed first if anyone at home has allergies.",
    faqs: [
      { q: "What small dog sheds the least?", a: "Breeds with a shedding rating of 1 out of 5 shed the least. Poodle-type and wire coats lose very little hair but need clipping or hand-stripping." },
    ],
    pick: (b) => b.size === "Small" && has(b, "shedding") && s(b, "shedding")! <= 2,
    rank: (b) => -s(b, "shedding")! * 100 - (b.weightKg ?? 10),
    reason: (b) => `${r("Shedding", s(b, "shedding"))}${b.weight ? `, ${b.weight}` : ""}.`,
  },
  {
    slug: "best-family-dogs",
    title: "Best family dogs",
    seoTitle: "25 Best Family Dogs: Breeds Rated Best With Kids",
    description: "Family-friendly dog breeds, chosen by ratings for children, affection and friendliness with other dogs. Each links to a full breed guide.",
    answer: (n) => `The best family dogs are patient with children, affectionate and sociable. By our ratings, ${top(n)} score highest.`,
    intro: [
      "A family dog has to tolerate noise, visitors and clumsy handling, and still be gentle. Patience with children is the first thing to look for.",
      "Size cuts both ways. Very small dogs are easily hurt by young children, and large, excitable dogs can knock toddlers over.",
    ],
    method: "Breeds rated 5 out of 5 with children and at least 4 out of 5 for affection with family. Sorted by friendliness with other dogs and strangers.",
    caveat: "No breed is automatically safe with children. Supervise young children with any dog and teach them how to handle it.",
    faqs: [
      { q: "What is the best dog for a family with young children?", a: "A medium or large breed rated 5 out of 5 with children, with moderate energy, is the usual recommendation. Very small breeds are fragile around toddlers." },
    ],
    pick: (b) => has(b, "kidFriendly", "affectionate") && s(b, "kidFriendly") === 5 && s(b, "affectionate")! >= 4,
    rank: (b) => (s(b, "dogFriendly") ?? 3) * 3 + (s(b, "strangerFriendly") ?? 3) * 2 + s(b, "affectionate")! + (s(b, "easyToTrain") ?? 3) - (isMix(b) ? 2 : 0),
    reason: (b) => `${r("Good with kids", s(b, "kidFriendly"))}, ${r("affection", s(b, "affectionate"))}${s(b, "dogFriendly") !== null ? `, ${r("other dogs", s(b, "dogFriendly"))}` : ""}.`,
  },
  {
    slug: "calm-dog-breeds",
    title: "Calm dog breeds",
    seoTitle: "Calm Dog Breeds: 25 Low-Energy Dogs, Rated",
    description: "Low-energy, easy-going dog breeds, chosen by ratings for energy, intensity and exercise needs. Each links to a full breed guide.",
    answer: (n) => `The calmest breeds have low energy and modest exercise needs. By our ratings, ${top(n)} are among the most laid-back.`,
    intro: [
      "Calm breeds are content with short walks and long naps. Many are giant breeds, short-nosed breeds or older companion types.",
      "Calm is not the same as low-maintenance: several of these breeds have significant health or grooming needs.",
    ],
    method: "Breeds rated 1 or 2 out of 5 for energy. Sorted by energy, then by exercise needs and intensity.",
    caveat: "Puppies of every breed are lively. Calm adult temperament usually arrives between two and three years old.",
    faqs: [
      { q: "What is the calmest large dog breed?", a: "Several giant breeds rate low for energy as adults. See the large entries on this list and check each guide's exercise section." },
    ],
    pick: (b) => has(b, "energy") && s(b, "energy")! <= 2,
    rank: (b) => -s(b, "energy")! * 10 - (s(b, "exerciseNeeds") ?? 3) * 2 - (s(b, "intensity") ?? 3),
    reason: (b) => `${r("Energy", s(b, "energy"))}${s(b, "exerciseNeeds") !== null ? `, ${r("exercise needs", s(b, "exerciseNeeds"))}` : ""}${b.size ? `, ${b.size.toLowerCase()}` : ""}.`,
  },
  {
    slug: "dogs-that-can-be-left-alone",
    title: "Dogs that can be left alone",
    seoTitle: "Dogs That Can Be Left Alone: Independent Breeds, Rated",
    description: "Dog breeds that cope best with time alone, chosen by rating. For owners who work away from home. Each links to a full breed guide.",
    answer: (n) => `Some breeds cope with a working day alone better than others. By our ratings, ${top(n)} tolerate being alone best.`,
    intro: [
      "Independent breeds were often developed to work at a distance from people. They are less prone to separation distress than breeds bred purely for company.",
      "Coping alone still has limits. Most welfare guidance suggests adult dogs shouldn't routinely be left for more than about four to six hours without a break.",
    ],
    method: "Breeds rated 4 or 5 out of 5 for coping with being alone. Sorted by that rating, then by lower energy.",
    caveat: "Puppies can't be left for long whatever the breed. A dog walker or daycare covers long days.",
    faqs: [
      { q: "How long can a dog be left alone?", a: "It depends on age, training and the individual dog. Around four to six hours is a common upper guide for adults, less for puppies and seniors." },
    ],
    pick: (b) => has(b, "toleratesAlone") && s(b, "toleratesAlone")! >= 4,
    rank: (b) => s(b, "toleratesAlone")! * 10 - (s(b, "energy") ?? 3) - (isMix(b) ? 1 : 0),
    reason: (b) => `${r("Copes alone", s(b, "toleratesAlone"))}${s(b, "energy") !== null ? `, ${r("energy", s(b, "energy"))}` : ""}.`,
  },
  {
    slug: "longest-living-dog-breeds",
    title: "Longest-living dog breeds",
    seoTitle: "25 Longest-Living Dog Breeds (With Typical Lifespans)",
    description: "The dog breeds with the longest typical lifespans, ranked, with weight and common health issues. Each links to a full breed guide.",
    answer: (n) => `Small breeds live longest. ${top(n)} top our list by typical lifespan.`,
    intro: [
      "Lifespan in dogs tracks size closely: small breeds routinely outlive giant breeds by five years or more.",
      "The ranges here are typical lifespans for the breed. Diet, weight, dental care and inherited conditions all move an individual dog within that range.",
    ],
    method: "Purebred and mixed breeds ranked by the midpoint of their typical lifespan range.",
    caveat: "Ranges are typical figures, not guarantees. Mixed-breed ranges are wider because puppies can take after either parent.",
    faqs: [
      { q: "Why do small dogs live longer than big dogs?", a: "Large breeds grow faster and appear to age faster. Researchers link their shorter lives to accelerated growth and higher rates of some age-related diseases." },
    ],
    pick: (b) => (b.lifeSpanYears ?? 0) >= 14 && !!b.lifeSpan,
    rank: (b) => (b.lifeSpanYears ?? 0) * 10 - (isMix(b) ? 1 : 0),
    reason: (b) => `Typical lifespan ${b.lifeSpan}${b.weight ? `; weighs ${b.weight}` : ""}.`,
  },
  {
    slug: "easiest-dogs-to-train",
    title: "Easiest dogs to train",
    seoTitle: "25 Easiest Dogs to Train: Smart, Biddable Breeds, Rated",
    description: "The most trainable dog breeds, chosen by ratings for ease of training and intelligence. Each links to a full breed guide.",
    answer: (n) => `The easiest breeds to train are clever and eager to work with people. By our ratings, ${top(n)} lead the list.`,
    intro: [
      "Trainability is a mix of intelligence and willingness. Many hounds and terriers are clever but independent, which is why they don't appear here.",
      "Highly trainable breeds usually need mental work every day. Without it, they invent their own jobs.",
    ],
    method: "Breeds rated 5 out of 5 for ease of training and at least 4 out of 5 for intelligence.",
    caveat: "Easy to train is not the same as easy to own. Many of these breeds have high exercise needs.",
    faqs: [
      { q: "What is the smartest dog breed?", a: "Herding and retrieving breeds dominate obedience rankings because they were bred to take direction from people. See the breeds rated 5 out of 5 for intelligence on this list." },
    ],
    pick: (b) => has(b, "easyToTrain", "intelligence") && s(b, "easyToTrain") === 5 && s(b, "intelligence")! >= 4,
    rank: (b) => s(b, "intelligence")! * 5 - (isMix(b) ? 3 : 0) + (s(b, "goodForNovice") ?? 3),
    reason: (b) => `${r("Easy to train", s(b, "easyToTrain"))}, ${r("intelligence", s(b, "intelligence"))}${s(b, "exerciseNeeds") !== null ? `, ${r("exercise needs", s(b, "exerciseNeeds"))}` : ""}.`,
  },
  {
    slug: "quiet-dog-breeds",
    title: "Quiet dog breeds",
    seoTitle: "Quiet Dog Breeds: 25 Dogs That Rarely Bark, Rated",
    description: "Dog breeds that bark the least, chosen by barking rating. Useful for flats and shared walls. Each links to a full breed guide.",
    answer: (n) => `Some breeds rarely bark. By our ratings, ${top(n)} are among the quietest.`,
    intro: [
      "Barking is partly bred in. Watchdogs, terriers and pack hounds were selected to use their voices; sighthounds and many giant breeds were not.",
      "Quiet breeds can still bark from boredom or anxiety, so exercise and company matter as much as breed.",
    ],
    method: "Breeds rated 1 or 2 out of 5 for barking. Sorted by barking rating, then by apartment suitability.",
    caveat: "Some quiet breeds howl, yodel or whine instead. The breed guide notes this where it applies.",
    faqs: [
      { q: "Which dogs don't bark?", a: "No breed is silent, but those rated 1 out of 5 for barking seldom bark without reason." },
    ],
    pick: (b) => has(b, "barkiness") && s(b, "barkiness")! <= 2,
    rank: (b) => -s(b, "barkiness")! * 10 + (s(b, "apartmentFriendly") ?? 3) - (isMix(b) ? 1 : 0),
    reason: (b) => `${r("Barking", s(b, "barkiness"))}${s(b, "apartmentFriendly") !== null ? `, ${r("apartment living", s(b, "apartmentFriendly"))}` : ""}.`,
  },
  {
    slug: "best-dogs-for-runners",
    title: "Best dogs for runners and active owners",
    seoTitle: "Best Dogs for Runners: 25 High-Energy Breeds, Rated",
    description: "High-energy dog breeds for running, hiking and active homes, chosen by ratings for energy and exercise needs.",
    answer: (n) => `Active owners need a dog with stamina. By our ratings, ${top(n)} have the highest energy and exercise needs.`,
    intro: [
      "These breeds were built to work all day: herding, pulling, pointing or retrieving. They thrive on running, hiking and dog sports.",
      "In a quiet home the same drive becomes a problem. Under-exercised, they bark, dig and chew.",
    ],
    method: "Breeds rated 5 out of 5 for both energy and exercise needs. Sorted by trainability.",
    caveat: "Don't run with a puppy until its growth plates close, usually 12 to 18 months depending on size. Ask your vet.",
    faqs: [
      { q: "What dog is best for long-distance running?", a: "Medium-sized sporting and herding breeds with high energy and good heat tolerance handle distance best. Check the heat-tolerance rating on each guide." },
    ],
    pick: (b) => s(b, "energy") === 5 && s(b, "exerciseNeeds") === 5,
    rank: (b) => (s(b, "easyToTrain") ?? 3) * 3 + (s(b, "toleratesHot") ?? 3) - (isMix(b) ? 3 : 0),
    reason: (b) => `${r("Energy", s(b, "energy"))}, ${r("exercise needs", s(b, "exerciseNeeds"))}${s(b, "toleratesHot") !== null ? `, ${r("copes with heat", s(b, "toleratesHot"))}` : ""}.`,
  },
  {
    slug: "best-dogs-for-hot-weather",
    title: "Best dogs for hot weather",
    seoTitle: "Best Dogs for Hot Weather: Heat-Tolerant Breeds, Rated",
    description: "Dog breeds that cope best with heat, chosen by heat-tolerance rating. Each links to a full breed guide.",
    answer: (n) => `Lean, short-coated breeds with long muzzles handle heat best. By our ratings, ${top(n)} cope well with hot weather.`,
    intro: [
      "Dogs cool themselves mainly by panting, so muzzle length matters. Short-nosed breeds overheat quickly and are absent from this list.",
      "Thin single coats and lean builds help too. Many heat-tolerant breeds come from Africa, the Mediterranean and the Middle East.",
    ],
    method: "Breeds rated 4 or 5 out of 5 for coping with heat. Sorted by that rating.",
    caveat: "Every dog can get heatstroke. Walk in the cool of the day, carry water, and test pavement with your hand.",
    faqs: [
      { q: "Which dogs do badly in heat?", a: "Short-nosed breeds, giant breeds and dogs with heavy double coats. Their guides show a low rating for coping with heat." },
    ],
    pick: (b) => has(b, "toleratesHot") && s(b, "toleratesHot")! >= 4,
    rank: (b) => s(b, "toleratesHot")! * 10 - (isMix(b) ? 2 : 0) + (s(b, "health") ?? 3),
    reason: (b) => `${r("Copes with heat", s(b, "toleratesHot"))}${s(b, "toleratesCold") !== null ? `, ${r("copes with cold", s(b, "toleratesCold"))}` : ""}.`,
  },
];

function build(spec: Spec): BreedList {
  const entries = dogs
    .filter(spec.pick)
    .sort((a, b) => spec.rank(b) - spec.rank(a) || byName(a, b))
    .slice(0, LIMIT)
    .map((breed) => ({ breed, reason: spec.reason(breed) }));
  return {
    slug: spec.slug,
    title: spec.title,
    seoTitle: spec.seoTitle.replace(/\b25\b/, String(entries.length)),
    description: spec.description,
    answer: spec.answer(entries.map((e) => e.breed.name)),
    intro: spec.intro,
    method: spec.method,
    caveat: spec.caveat,
    faqs: spec.faqs,
    entries,
  };
}

export const BREED_LISTS: BreedList[] = SPECS.map(build).filter((l) => l.entries.length >= 6);
export const getBreedList = (slug: string) => BREED_LISTS.find((l) => l.slug === slug);

// ── Parent-breed mix hubs ─────────────────────────────────────────────────────

/** How people search for the parent ("pitbull mixes", "lab mixes"). */
const HUB_NAMES: Record<string, { short: string; aka?: string }> = {
  "labrador-retriever": { short: "Labrador", aka: "Lab mixes" },
  poodle: { short: "Poodle", aka: "Doodles and Poodle crosses" },
  chihuahua: { short: "Chihuahua" },
  "siberian-husky": { short: "Husky", aka: "Siberian Husky mixes" },
  "german-shepherd-dog": { short: "German Shepherd" },
  "australian-shepherd": { short: "Australian Shepherd", aka: "Aussie mixes" },
  "pembroke-welsh-corgi": { short: "Corgi" },
  "golden-retriever": { short: "Golden Retriever" },
  beagle: { short: "Beagle" },
  "cavalier-king-charles-spaniel": { short: "Cavalier King Charles Spaniel", aka: "Cavalier mixes" },
  dachshund: { short: "Dachshund" },
  "boston-terrier": { short: "Boston Terrier" },
  boxer: { short: "Boxer" },
  "american-pit-bull-terrier": { short: "Pit Bull", aka: "Pitbull mixes" },
  pomeranian: { short: "Pomeranian" },
  pug: { short: "Pug" },
  bulldog: { short: "Bulldog" },
  "shih-tzu": { short: "Shih Tzu" },
  akita: { short: "Akita" },
  "chow-chow": { short: "Chow Chow" },
  "cocker-spaniel": { short: "Cocker Spaniel" },
  rottweiler: { short: "Rottweiler" },
  "jack-russell-terrier": { short: "Jack Russell" },
  "yorkshire-terrier": { short: "Yorkie", aka: "Yorkshire Terrier mixes" },
};

export interface MixHub {
  slug: string;
  parent: BreedDoc;
  short: string;
  aka?: string;
  title: string;
  seoTitle: string;
  description: string;
  answer: string;
  mixes: { breed: BreedDoc; other: string }[];
}

const knownDogs = new Set(dogs.map((d) => d.slug));

export const MIX_HUBS: MixHub[] = Object.entries(HUB_NAMES)
  .map(([parentSlug, n]): MixHub | null => {
    const parent = dogs.find((d) => d.slug === parentSlug);
    if (!parent) return null;
    const mixes = dogs
      .map((d) => ({ breed: d, parents: parentSlugs(d.parentBreeds, knownDogs) }))
      .filter((d) => d.parents.some((p) => p.slug === parentSlug))
      .map((d) => ({ breed: d.breed, other: d.parents.filter((p) => p.slug !== parentSlug).map((p) => p.name).join(" and ") || parent.name }))
      .sort((a, b) => byName(a.breed, b.breed));
    if (mixes.length < 4) return null;
    const names = mixes.map((m) => m.breed.name);
    const slug = `${n.short.toLowerCase().replace(/\s+/g, "-")}-mixes`;
    return {
      slug,
      parent,
      short: n.short,
      aka: n.aka,
      title: `${n.short} mixes`,
      seoTitle: [`${mixes.length} ${n.short} Mixes: Size, Lifespan & Temperament`, `${mixes.length} ${n.short} Mixes: Size & Lifespan`, `${n.short} Mixes: A Guide to All ${mixes.length}`].find((t) => t.length <= 60) ?? `${n.short} Mixes`,
      description: `${mixes.length} popular ${n.short} mixes compared, including the ${top(names, 3)}. Size, lifespan and what each cross is like to live with.`,
      answer: `Popular ${n.short} mixes include the ${top(names, 5)}. Each takes after the ${parent.name} in some ways and its other parent in others, so size, coat and temperament vary.`,
      mixes,
    };
  })
  .filter((h): h is MixHub => !!h);

export const getMixHub = (slug: string) => MIX_HUBS.find((h) => h.slug === slug);
export const mixHubForParent = (parentSlug: string) => MIX_HUBS.find((h) => h.parent.slug === parentSlug);
