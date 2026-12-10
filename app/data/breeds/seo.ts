import type { BreedDoc } from "./types";

/**
 * Search-facing names and snippets for dog breed pages.
 *
 * Search Console (Sep–Dec 2026) showed mixed-breed pages ranking on page one (avg. position 7–10)
 * but earning well under 1% CTR. People search these dogs by their parent breeds ("aussie pit",
 * "pitbull australian shepherd mix", "jack russell chihuahua mix") and by facts ("jack chi lifespan"),
 * so titles and descriptions now lead with the cross and the size/lifespan numbers.
 */

/** Common alternative names, only where they are in real use. Shown on the page and in the snippet. */
export const DOG_ALIASES: Record<string, string[]> = {
  "australian-shepherd-pit-bull-mix": ["Aussie Pit", "Aussie Pitbull Mix", "Pitbull Australian Shepherd Mix"],
  "australian-shepherd-lab-mix": ["Aussiedor", "Lab Aussie Mix"],
  "jack-chi": ["Jackchi", "Jack Russell Chihuahua Mix"],
  "cav-a-jack": ["Cavajack", "Cava Jack", "Cavalier Jack Russell Mix"],
  "shollie": ["German Shepherd Collie Mix"],
  "shepsky": ["Gerberian Shepsky", "German Shepherd Husky Mix"],
  "samusky": ["Samoyed Husky Mix"],
  "golden-retriever-corgi": ["Golden Corgi", "Corgi Golden Retriever Mix"],
  "labrastaff": ["Staffy Lab Mix"],
  "chipin": ["Pinhuahua", "Chihuahua Min Pin Mix"],
  "shiranian": ["Pom Tzu", "Shih Tzu Pomeranian Mix"],
  "huskita": ["Akita Husky Mix"],
  "mastador": ["Mastiff Lab Mix"],
  "pitsky": ["Pit Bull Husky Mix"],
  "rottador": ["Labrottie", "Rottweiler Lab Mix"],
  "springador": ["Labringer", "Springer Spaniel Lab Mix"],
  "labernese": ["Bernese Lab Mix"],
  "pyredoodle": ["Pyrenees Poodle Mix", "Pyreneesdoodle"],
  "bugg": ["Boston Terrier Pug Mix"],
  "puginese": ["Pug Pekingese Mix"],
};

/** Shorter forms searchers actually type, so a title can name both parents and still fit. */
const SHORT_PARENT: Record<string, string> = {
  "American Pit Bull Terrier": "Pit Bull",
  "German Shepherd Dog": "German Shepherd",
  "Cavalier King Charles Spaniel": "Cavalier",
  "Jack Russell Terrier": "Jack Russell",
  "Labrador Retriever": "Lab",
  "Pembroke Welsh Corgi": "Corgi",
  "Cardigan Welsh Corgi": "Corgi",
  "English Springer Spaniel": "Springer Spaniel",
  "Staffordshire Bull Terrier": "Staffy",
  "Miniature Pinscher": "Min Pin",
  "Bernese Mountain Dog": "Bernese",
  "Catahoula Leopard Dog": "Catahoula",
  "Siberian Husky": "Husky",
  "Great Pyrenees": "Pyrenees",
};

export function parentNames(b: BreedDoc): string[] {
  if (!b.parentBreeds) return [];
  return b.parentBreeds.split(/\s+and\s+|\s*,\s*/).map((s) => s.trim()).filter(Boolean);
}

const shortName = (n: string) => SHORT_PARENT[n] ?? n;
const fits = (t: string, max = 60) => t.length <= max;

/** True when the page name already says what it is ("Australian Shepherd Pit Bull Mix"). */
const nameSaysMix = (name: string) => /\bmix\b/i.test(name);

/** Numbers without the units' spelled-out ranges: "8 to 18 pounds" -> "8–18 lb". */
export function compactRange(v: string | null, unit: "lb" | "years"): string | null {
  if (!v) return null;
  const m = v.match(/(\d+(?:\.\d+)?)\s*(?:to|-|–)\s*(\d+(?:\.\d+)?)/);
  if (!m) return null;
  return `${m[1]}–${m[2]} ${unit}`;
}

export function dogTitle(b: BreedDoc): string {
  const parents = parentNames(b).map(shortName);
  const cross = parents.length === 2 ? `${parents[0]} × ${parents[1]}` : null;
  const variants: string[] = [];
  if (cross && !nameSaysMix(b.name)) {
    variants.push(
      `${b.name} (${cross} Mix): Size, Lifespan & Temperament`,
      `${b.name} (${cross} Mix): Size, Lifespan & Care`,
      `${b.name} (${cross} Mix): Size & Temperament`,
      `${b.name} (${cross} Mix): Breed Guide`,
      `${b.name}: ${cross} Mix Guide`,
    );
  }
  variants.push(
    `${b.name}: Size, Lifespan, Temperament & Care`,
    `${b.name}: Size, Lifespan & Temperament`,
    `${b.name}: Size, Lifespan & Care`,
    `${b.name}: Temperament, Care & Health`,
    `${b.name} Breed Guide`,
    b.name,
  );
  return variants.find((t) => fits(t)) ?? b.name;
}

export function dogDescription(b: BreedDoc, health: string[], clamp: (t: string, n: number) => string): string {
  const parents = parentNames(b);
  const weight = compactRange(b.weight, "lb");
  const life = compactRange(b.lifeSpan, "years");
  const aka = DOG_ALIASES[b.slug]?.[0];
  const an = (w: string) => (/^[aeiou]/i.test(w) ? "an" : "a");
  const subject = `The ${b.name}${aka ? ` (${aka})` : ""}`;
  const what = parents.length === 2
    ? `${subject} is ${an(parents[0])} ${parents[0]} × ${parents[1]} ${nameSaysMix(b.name) ? "cross" : "mix"}`
    : `${subject} is ${an(b.size ?? "medium")} ${(b.size ?? "medium").toLowerCase()} breed`;
  const facts = [weight && `weighing ${weight}`, life && `living ${life}`].filter(Boolean).join(" and ");
  const risks = health.slice(0, 2);
  const lead = `${what}${facts ? `, ${facts}` : ""}.`;
  const tails = [
    ` See temperament, health risks (${risks.join(", ")}), exercise, grooming and FAQs.`,
    ` Temperament, health risks (${risks[0] ?? ""}), care and FAQs.`,
    ` Temperament, health, care and FAQs.`,
    ` Temperament, health and care.`,
    "",
  ].filter((t) => risks.length || !t.includes("health risks"));
  const full = tails.map((t) => lead + t).find((d) => d.length <= 158);
  return full ?? clamp(lead, 158);
}
