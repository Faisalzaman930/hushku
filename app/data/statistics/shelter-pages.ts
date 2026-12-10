import type { StatArticle } from "./types";
import { SRC } from "./sources";

const D = { published: "2026-12-11", updated: "2026-12-11", dataYear: "2025 data, published February 2026" };
const SAC_METHOD = "Figures are from Shelter Animals Count's 2025 Annual Data Report, as published by the ASPCA in February 2026, and from the ASPCA's statistics page, which summarises the same dataset. Shelter Animals Count models national totals from data reported voluntarily by shelters and rescues, so the totals are estimates.";
const CALC = "Ratios per 100 animals taken in and daily averages are our own calculations from the published totals. They are approximate, because an animal can arrive in one year and leave in the next.";

export const dogAdoption: StatArticle = {
  slug: "dog-adoption-statistics",
  title: "Dog adoption statistics",
  seoTitle: "Dog Adoption Statistics 2026: Shelter Dogs in the US",
  description: "About 2 million dogs were adopted from US shelters in 2025 and 2.8 million entered. Adoption, return-to-owner, transfer and euthanasia figures for dogs.",
  answer: "About 2 million dogs were adopted from US shelters and rescues in 2025, out of 2.8 million that came in. Another 542,000 were returned to their owners and about 320,000 were euthanized.",
  ...D,
  keyStats: [
    "2.8 million dogs entered US shelters and rescues in 2025.",
    "About 2 million dogs were adopted.",
    "542,000 dogs were returned to their owners.",
    "530,000 dogs were transferred to another organisation.",
    "About 320,000 dogs were euthanized, nearly 7% fewer than in 2024.",
    "Stray dogs are six times more likely than stray cats to be returned to their owners.",
    "Dogs, large dogs especially, stay in shelters longer than they did five years ago.",
  ],
  sections: [
    {
      id: "adopted",
      h: "How many dogs are adopted each year?",
      p: [
        "Approximately 2 million dogs were adopted from US shelters and rescues in 2025 [aspca]. Across dogs and cats together, adoptions reached 4.2 million, a 0.7% rise on the year before [sac].",
        "That works out at roughly 5,500 dog adoptions a day, and about 71 adoptions for every 100 dogs that entered a shelter. Both are our own arithmetic from the published totals.",
        "Adoption is the most common way a dog leaves a shelter, well ahead of every other outcome.",
      ],
    },
    {
      id: "intake",
      h: "How many dogs enter shelters?",
      p: [
        "About 2.8 million dogs entered US shelters and rescues in 2025 [aspca]. Total intake of dogs and cats fell 2% from 2024, around 121,000 fewer animals [sac].",
        "Across both species, 59% of animals arrived as strays and 30% were surrendered by their owners [aspca]. For dogs, the stray share matters most, because so many stray dogs turn out to have a home.",
      ],
    },
    {
      id: "outcomes",
      h: "What happens to shelter dogs",
      p: [
        "For every 100 dogs that came in during 2025, about 71 were adopted, 19 went back to their owners, 19 were transferred to another organisation, and 11 were euthanized. The numbers add to more than 100 because transferred dogs are counted again when they reach their final outcome, and because some dogs carried over from the year before.",
      ],
      table: {
        caption: "Outcomes for dogs in US shelters and rescues, 2025",
        head: ["Outcome", "Dogs", "Per 100 dogs taken in"],
        rows: [["Entered a shelter or rescue", "2.8 million", "100"], ["Adopted", "about 2.0 million", "about 71"], ["Returned to owner", "542,000", "about 19"], ["Transferred", "530,000", "about 19"], ["Euthanized", "about 320,000", "about 11"]],
      },
    },
    {
      id: "returned",
      h: "Lost dogs returned to their owners",
      p: [
        "Shelters returned 542,000 dogs to their owners in 2025 [aspca], about one in five of the dogs they took in.",
        "Dogs are far more likely than cats to get home. Shelter Animals Count reports that a stray dog is six times more likely than a stray cat to be returned to its owner [sac]. Even so, return-to-owner outcomes across both species fell 3% in 2025, to 638,000 [sac].",
        "For a dog owner, the lesson is practical: a collar tag and an up-to-date microchip registration are what make a stray dog traceable.",
      ],
    },
    {
      id: "euthanasia",
      h: "Dog euthanasia in shelters",
      p: [
        "About 320,000 dogs were euthanized in US shelters in 2025, a fall of nearly 7% from 2024 [aspca]. Non-live outcomes for dogs as a whole, a wider measure that also includes dogs that died or were lost in care, fell 5% [sac].",
        "More dogs than cats are now euthanized, even though more cats enter shelters: 320,000 dogs against 277,000 cats [aspca].",
      ],
    },
    {
      id: "length-of-stay",
      h: "Why dogs wait longer",
      p: [
        "Dogs, and large dogs in particular, stay in shelters longer than they did five years ago [aspca]. Longer stays keep kennels full even when fewer dogs arrive.",
        "There was some improvement in 2025: the median time to adoption fell at government shelters, shelters with municipal contracts and private shelters [aspca].",
        "If you are thinking of adopting, a large adult dog is the animal shelters find hardest to place and the one whose adoption frees the most space.",
      ],
    },
  ],
  method: [SAC_METHOD, CALC, "Figures here are for dogs only unless stated. Dog and cat totals appear on our animal shelter statistics page."],
  faqs: [
    { q: "How many dogs are adopted from shelters each year?", a: "About 2 million in 2025, according to Shelter Animals Count data published by the ASPCA." },
    { q: "How many dogs are in shelters in the US?", a: "About 2.8 million dogs entered US shelters and rescues during 2025. That is the number passing through in a year, not the number housed on a given day." },
    { q: "How many shelter dogs are euthanized each year?", a: "About 320,000 in 2025, nearly 7% fewer than in 2024." },
    { q: "What percentage of lost dogs are returned to their owners?", a: "Shelters returned 542,000 dogs to their owners in 2025, about 19 for every 100 dogs they took in." },
  ],
  sources: [SRC.aspca, SRC.sac],
  related: ["animal-shelter-statistics", "cat-adoption-statistics", "shelter-euthanasia-statistics", "dog-ownership-statistics"],
};

export const catAdoption: StatArticle = {
  slug: "cat-adoption-statistics",
  title: "Cat adoption statistics",
  seoTitle: "Cat Adoption Statistics 2026: Shelter Cats in the US",
  description: "About 2.2 million cats were adopted from US shelters in 2025 and 3 million entered. Adoption, return, transfer and euthanasia figures for cats.",
  answer: "About 2.2 million cats were adopted from US shelters and rescues in 2025, out of 3 million that came in. About 362,000 were returned to an owner or to the field and about 277,000 were euthanized.",
  ...D,
  keyStats: [
    "3 million cats entered US shelters and rescues in 2025, more than the 2.8 million dogs.",
    "About 2.2 million cats were adopted.",
    "362,000 cats were returned to an owner or to the field.",
    "376,000 cats were transferred to another organisation.",
    "About 277,000 cats were euthanized, 2% fewer than in 2024.",
    "A stray cat is six times less likely than a stray dog to be returned to its owner.",
  ],
  sections: [
    {
      id: "adopted",
      h: "How many cats are adopted each year?",
      p: [
        "Approximately 2.2 million cats were adopted from US shelters and rescues in 2025 [aspca]. That is more than the roughly 2 million dogs adopted, and it makes cats the majority of the 4.2 million total [sac].",
        "By our arithmetic that is about 6,000 cat adoptions a day, and about 73 adoptions for every 100 cats that came in.",
      ],
    },
    {
      id: "intake",
      h: "How many cats enter shelters?",
      p: [
        "About 3 million cats entered US shelters and rescues in 2025 [aspca].",
        "Cat intake is strongly seasonal. It rises through spring and summer, when most kittens are born, and falls in winter. In 2025 monthly intake followed the usual pattern but stayed below the previous year's level in every month [sac].",
      ],
    },
    {
      id: "outcomes",
      h: "What happens to shelter cats",
      p: [
        "For every 100 cats that came in during 2025, about 73 were adopted, 12 were returned to an owner or to the field, 13 were transferred and 9 were euthanized. As with dogs, transfers are counted again at their final outcome, so the figures do not sum to exactly 100.",
      ],
      table: {
        caption: "Outcomes for cats in US shelters and rescues, 2025",
        head: ["Outcome", "Cats", "Per 100 cats taken in"],
        rows: [["Entered a shelter or rescue", "3.0 million", "100"], ["Adopted", "about 2.2 million", "about 73"], ["Returned to owner or field", "362,000", "about 12"], ["Transferred", "376,000", "about 13"], ["Euthanized", "about 277,000", "about 9"]],
      },
    },
    {
      id: "returned",
      h: "Why so few lost cats get home",
      p: [
        "Stray dogs are six times more likely than stray cats to be returned to their owners [sac]. It is the starkest difference between the two species in shelter data.",
        "The 362,000 figure for cats combines two things: cats reunited with an owner, and cats returned to the field, meaning healthy outdoor cats that are sterilised and released where they were found [aspca].",
        "For a cat owner, a microchip with current contact details is the single most useful protection, since most cats do not wear a collar.",
      ],
    },
    {
      id: "euthanasia",
      h: "Cat euthanasia in shelters",
      p: [
        "About 277,000 cats were euthanized in 2025, 2% fewer than in 2024 [aspca].",
        "A wider measure moved the other way. Non-live outcomes for cats, which also count cats that died or were lost in care, rose 4% in 2025, while the same measure for dogs fell 5% [sac]. The gap between the two measures is made up of cats that died or were lost in care.",
      ],
    },
    {
      id: "helping",
      h: "What helps shelter cats",
      p: ["The data points to a few things that make a difference:"],
      list: [
        "Fostering kittens. Intake peaks in spring and summer, and foster homes are where many young kittens are raised until they can be adopted.",
        "Sterilisation. Fewer litters means lower intake the following year.",
        "Adopting adult cats, which typically wait longer than kittens.",
        "Microchipping. It is the main route home for a lost cat.",
      ],
    },
  ],
  method: [SAC_METHOD, CALC, "Figures here are for cats only unless stated."],
  faqs: [
    { q: "How many cats are adopted from shelters each year?", a: "About 2.2 million in 2025, according to Shelter Animals Count data published by the ASPCA." },
    { q: "How many cats enter US shelters each year?", a: "About 3 million in 2025, slightly more than the number of dogs." },
    { q: "How many shelter cats are euthanized each year?", a: "About 277,000 in 2025, 2% fewer than in 2024." },
    { q: "Are more cats or dogs adopted?", a: "More cats: about 2.2 million cats against about 2 million dogs in 2025." },
  ],
  sources: [SRC.aspca, SRC.sac],
  related: ["animal-shelter-statistics", "dog-adoption-statistics", "shelter-euthanasia-statistics", "cat-ownership-statistics"],
};

export const shelterEuthanasia: StatArticle = {
  slug: "shelter-euthanasia-statistics",
  title: "Animal shelter euthanasia statistics",
  seoTitle: "Animal Shelter Euthanasia Statistics 2026 (US Dogs & Cats)",
  description: "About 597,000 dogs and cats were euthanized in US shelters in 2025. The national rate has fallen from 10% in 2019 to 8%. Figures by species, with sources.",
  answer: "Approximately 597,000 dogs and cats were euthanized in US shelters in 2025: about 320,000 dogs and 277,000 cats. The national euthanasia rate has fallen from 10% in 2019 to 8% in 2025.",
  ...D,
  keyStats: [
    "About 597,000 shelter dogs and cats were euthanized in 2025.",
    "Dogs: about 320,000, down nearly 7% from 2024.",
    "Cats: about 277,000, down 2% from 2024.",
    "The national euthanasia rate fell from 10% in 2019 to 8% in 2025.",
    "Total non-live outcomes, a wider measure, were 757,000, down 1%.",
    "More dogs than cats are now euthanized, although more cats enter shelters.",
  ],
  sections: [
    {
      id: "total",
      h: "How many shelter animals are euthanized each year?",
      p: [
        "Approximately 597,000 dogs and cats were euthanized in US shelters in 2025 [aspca]. That is an average of about 1,600 a day, by our arithmetic.",
        "Set against 5.8 million animals entering shelters and 4.2 million adoptions in the same year [aspca], euthanasia is the outcome for a small minority, but it is still more than half a million animals.",
      ],
    },
    {
      id: "species",
      h: "Dogs compared with cats",
      p: [
        "About 320,000 dogs and 277,000 cats were euthanized in 2025. Both figures fell from 2024, dogs by nearly 7% and cats by 2% [aspca].",
        "Dogs now make up the majority, about 54% of the total by our calculation, even though more cats than dogs enter shelters. Relative to intake, that is about 11 for every 100 dogs taken in and about 9 for every 100 cats.",
      ],
      table: {
        caption: "Shelter euthanasia by species, 2025",
        head: ["Species", "Euthanized", "Change from 2024", "Intake"],
        rows: [["Dogs", "about 320,000", "nearly -7%", "2.8 million"], ["Cats", "about 277,000", "-2%", "3.0 million"], ["Total", "about 597,000", "", "5.8 million"]],
      },
    },
    {
      id: "trend",
      h: "Is shelter euthanasia going down?",
      p: [
        "Yes. The national euthanasia rate was 10% in 2019 and 8% in 2025 [aspca].",
        "The fall has been gradual. Shelter Animals Count describes 2025 as a year of overall stability with ongoing capacity pressure [sac].",
      ],
    },
    {
      id: "non-live",
      h: "Euthanasia versus non-live outcomes",
      p: [
        "Reports use two related measures, and they should not be confused. Euthanasia counts animals put to death by the shelter. Non-live outcomes is wider: it also includes animals that died in care or were lost.",
        "Non-live outcomes for dogs and cats totalled 757,000 in 2025, down 1% from 2024. The species diverged: the measure fell 5% for dogs and rose 4% for cats [sac].",
        "So for cats, euthanasia fell while total non-live outcomes rose. The difference lies in the other non-live outcomes: animals that died or were lost in care.",
      ],
    },
    {
      id: "rates",
      h: "Why published rates differ",
      p: [
        "You will see different euthanasia rates for the same year depending on the source. The reasons are usually methodological:",
      ],
      list: [
        "The base. Some rates divide by intake, others by total outcomes.",
        "What counts. Some include owner-requested euthanasia of sick animals; many do not.",
        "Which organisations. Government shelters, private shelters and rescues have very different rates, and reports cover different mixes.",
        "Transfers. An animal moved between organisations can appear in more than one set of figures.",
      ],
    },
    {
      id: "reducing",
      h: "What reduces euthanasia",
      p: [
        "The same levers that reduce intake and shorten stays reduce euthanasia: returning more lost pets to their owners, keeping pets in their homes, fostering, and programmes that sterilise and return healthy outdoor cats.",
        "Length of stay matters most for dogs. Dogs, especially large dogs, now stay longer than they did five years ago [aspca], and a shelter that is full has fewer options.",
      ],
    },
  ],
  method: [SAC_METHOD, CALC, "The 8% and 10% national rates are as published by the ASPCA from Shelter Animals Count data. Our per-100 figures divide euthanasia by intake for each species, a different base, so they are not directly comparable with the national rate."],
  faqs: [
    { q: "How many animals are euthanized in US shelters each year?", a: "Approximately 597,000 dogs and cats in 2025: about 320,000 dogs and 277,000 cats." },
    { q: "What is the shelter euthanasia rate in the US?", a: "8% in 2025, down from 10% in 2019, according to the ASPCA's summary of Shelter Animals Count data." },
    { q: "Are more dogs or cats euthanized in shelters?", a: "More dogs: about 320,000 dogs against about 277,000 cats in 2025." },
    { q: "Is shelter euthanasia decreasing?", a: "Yes. Euthanasia fell nearly 7% for dogs and 2% for cats in 2025, and the national rate has fallen two points since 2019." },
  ],
  sources: [SRC.aspca, SRC.sac],
  related: ["animal-shelter-statistics", "dog-adoption-statistics", "cat-adoption-statistics"],
};
