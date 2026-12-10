import type { StatArticle } from "./types";
import { SRC } from "./sources";

const D = { published: "2026-12-11", updated: "2026-12-11", dataYear: "2025 data, published June 2026" };
const NAPHIA_METHOD = "Figures are from the North American Pet Health Insurance Association's 2026 State of the Industry Report, covering 2025, read from NAPHIA's public highlights document and from trade coverage of the full report. Premium totals are in-force gross written premium. Average premiums are averages across all insured pets of that species and product type, not a quote for any individual animal.";

export const catInsurance: StatArticle = {
  slug: "cat-insurance-statistics",
  title: "Cat insurance statistics",
  seoTitle: "Cat Insurance Statistics 2026: Cost, Coverage and Claims",
  description: "Only 2.29% of US cats are insured, but cat insurance is the fastest-growing part of the market. Average cost ($435 a year), growth and top claims.",
  answer: "About 1.75 million US cats were insured at the end of 2025, just 2.29% of the country's 76.3 million cats. The average accident and illness policy for a cat cost $435 a year.",
  ...D,
  keyStats: [
    "2.29% of US cats are insured, compared with 5.99% of dogs.",
    "About 1.75 million US cats are insured, 25.1% of all insured pets.",
    "Insured cats grew 16.3% in 2025, against 6.8% for dogs.",
    "Cat insurance premiums reached a record $880 million, up 33.1%.",
    "Average accident and illness premium: $435 a year, about $36 a month.",
    "Accident-only cover averages $112 a year.",
    "The largest cat claim paid in 2025 was $51,600, for cancer treatment.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many cats are insured?",
      p: [
        "Cats made up 25.1% of insured US pets at the end of 2025, up from 23.5% a year earlier [naphia]. With about 6.98 million insured pets in total, that is roughly 1.75 million cats by our arithmetic; trade coverage rounds it to 1.7 million [gpins].",
        "Measured against a US cat population of 76.3 million, the insured share is 2.29% [naphia]. More than 97 cats in every 100 have no cover.",
        "Dogs are insured at more than twice that rate, 5.99% [naphia].",
      ],
    },
    {
      id: "growth",
      h: "Cat insurance is growing faster than dog insurance",
      p: [
        "The number of insured cats grew 16.3% in 2025, compared with 6.8% for dogs. Cats have grown faster than dogs in each of the last four years [naphia].",
        "Premium is growing faster still. Cat insurance premiums rose 33.1% in 2025 to a record $880 million, the second-highest growth rate in five years after 39.1% in 2022 [gpins]. Cats now account for 15.5% of US pet insurance premium [naphia].",
        "This tracks the wider rise in cat ownership, which has been driven by younger adults.",
      ],
      table: {
        caption: "Growth in insured pets in the US, year over year",
        head: ["Year", "Cats", "Dogs"],
        rows: [["2022", "+32.9%", "+19.7%"], ["2023", "+26.3%", "+14.9%"], ["2024", "+23.5%", "+9.8%"], ["2025", "+16.3%", "+6.8%"]],
      },
    },
    {
      id: "cost",
      h: "How much does cat insurance cost?",
      p: [
        "The average accident and illness policy for a cat cost $435 a year in 2025, about $36 a month. That was 12.6% more than a year earlier, a sharp change after several flat years: between 2021 and 2024 the average stayed between $370 and $386 [gpins].",
        "Accident-only cover averaged $112 a year, up 1.4%. Policies with wellness benefits built in averaged $859, up 31.9% in a year, the steepest rise of any product [gpins].",
        "Cat insurance costs roughly half what dog insurance does. The equivalent accident and illness policy for a dog averaged $836 [naphia].",
      ],
      table: {
        caption: "Average annual cat insurance premiums, United States, 2025",
        head: ["Policy type", "Per year", "Per month", "Change from 2024"],
        rows: [["Accident only", "$112", "about $9", "+1.4%"], ["Accident and illness", "$435", "about $36", "+12.6%"], ["Accident and illness with wellness", "$859", "about $72", "+31.9%"]],
      },
    },
    {
      id: "claims",
      h: "What cat insurance claims are for",
      p: [
        "The most common conditions behind cat claims in 2025 were gastrointestinal problems, dental disease, urinary tract infections, anxiety and other behavioural or neurological issues, and respiratory illness [naphia].",
        "The largest single cat claim paid in North America was $51,600, for cancer treatment in a four-year-old American Shorthair in Los Angeles [gpins]. The ten largest cat claims ranged from $24,500 to $51,600 and included kidney disease, liver disease, trauma, pneumonia and a corneal ulcer [naphia].",
        "Six of the ten were domestic or mixed cats, not pedigrees [naphia].",
      ],
    },
    {
      id: "canada",
      h: "Cat insurance in Canada",
      p: [
        "Canada had nearly 170,000 insured cats at the end of 2025, 1.9% of its cat population [gpcan]. Cats make up 26.4% of insured Canadian pets [naphia].",
        "The average accident and illness premium for a cat in Canada was C$601, up 9.1%, and accident-only cover averaged C$212 [gpcan]. Canadian cat premium totalled C$104.2 million, up 18% [gpcan].",
      ],
    },
  ],
  method: [NAPHIA_METHOD, "The count of insured cats and the monthly premiums are our own calculations from NAPHIA's published totals and shares."],
  faqs: [
    { q: "What percentage of cats are insured?", a: "2.29% of US cats at the end of 2025, according to NAPHIA. In Canada it is about 1.9%." },
    { q: "How much is cat insurance per month?", a: "About $36 a month on average for accident and illness cover ($435 a year) in 2025. Accident-only cover averages about $9 a month." },
    { q: "Is cat insurance cheaper than dog insurance?", a: "Yes, by about half. The average accident and illness premium is $435 a year for a cat and $836 for a dog." },
    { q: "What do cat insurance claims usually cover?", a: "Most often gastrointestinal problems, dental disease, urinary tract infections, behavioural issues and respiratory illness." },
  ],
  sources: [SRC.naphia, SRC.gpins, SRC.gpcan],
  related: ["pet-insurance-statistics", "cat-ownership-statistics", "pet-insurance-statistics-canada"],
};

export const insuranceCanada: StatArticle = {
  slug: "pet-insurance-statistics-canada",
  title: "Pet insurance statistics for Canada",
  seoTitle: "Pet Insurance Statistics Canada 2026: Cost and Coverage",
  description: "More than 643,000 Canadian pets are insured, 3.7% of dogs and cats. Average premiums (C$1,176 for dogs, C$601 for cats), provinces and growth.",
  answer: "More than 643,000 pets were insured in Canada at the end of 2025, about 3.7% of the country's dogs and cats. The average accident and illness policy cost C$1,176 a year for a dog and C$601 for a cat.",
  ...D,
  keyStats: [
    "More than 643,000 Canadian pets are insured: about 473,600 dogs and nearly 170,000 cats.",
    "3.72% of Canadian dogs and cats are insured (dogs 5.64%, cats 1.91%).",
    "Canadian pet insurance premiums reached C$660.5 million, up 13.1%.",
    "Average accident and illness premium: C$1,176 for dogs, C$601 for cats.",
    "Insured pets grew 3.9% in 2025, the slowest in five years.",
    "Ontario has 36.2% of insured pets and British Columbia 23.1%.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many pets are insured in Canada?",
      p: [
        "More than 643,000 at the end of 2025, made up of over 473,600 dogs and nearly 170,000 cats [gpcan]. Dogs are 73.6% of insured pets and cats 26.4% [naphia].",
        "Against a population of 17.3 million dogs and cats (8.4 million dogs and 8.9 million cats), that is a coverage rate of 3.72%: 5.64% of dogs and 1.91% of cats [naphia]. Canada has more cats than dogs, so its low cat coverage pulls the overall rate down.",
        "The United States is slightly ahead at 4.27% [naphia].",
      ],
    },
    {
      id: "cost",
      h: "How much does pet insurance cost in Canada?",
      p: [
        "The average accident and illness policy cost C$1,176 a year for a dog in 2025, up 9.9%, and C$601 for a cat, up 9.1% [gpcan]. That is about C$98 a month for a dog and C$50 for a cat.",
        "Policies with wellness benefits built in cost considerably more: C$2,623 for dogs, up 12.6% and the highest in at least five years, and C$1,499 for cats, up 21.9% [gpcan].",
        "Accident-only cover is the cheapest option at C$251 for dogs, down 6.9%, and C$212 for cats, up 4.4% [gpcan].",
      ],
      table: {
        caption: "Average annual pet insurance premiums, Canada, 2025 (Canadian dollars)",
        head: ["Policy type", "Dogs", "Change", "Cats", "Change"],
        rows: [["Accident only", "C$251", "-6.9%", "C$212", "+4.4%"], ["Accident and illness", "C$1,176", "+9.9%", "C$601", "+9.1%"], ["Accident and illness with wellness", "C$2,623", "+12.6%", "C$1,499", "+21.9%"]],
      },
    },
    {
      id: "market",
      h: "Market size and growth",
      p: [
        "Canadian pet insurance premium reached a record C$660.5 million in 2025. Dog policies accounted for C$556.3 million and cat policies for C$104.2 million [gpcan].",
        "Growth is slowing. Premium rose 13.1%, the smallest increase since the start of the pandemic and well below the five-year average of 20.5%. The number of insured pets rose 3.9%, the slowest in five years [gpcan].",
        "Over five years the number of insured Canadian pets has grown 48.8%, compared with about 76% in the United States [naphia].",
      ],
      table: {
        caption: "Growth in Canadian pet insurance, year over year",
        head: ["Year", "Premium", "Insured pets", "Insured dogs", "Insured cats"],
        rows: [["2022", "+19.3%", "+17.6%", "+16.7%", "+20.8%"], ["2023", "+29.3%", "+13.6%", "+11.5%", "+20.6%"], ["2024", "+20.7%", "+7.2%", "+6.0%", "+10.7%"], ["2025", "+13.1%", "+3.9%", "+2.4%", "+8.2%"]],
      },
    },
    {
      id: "provinces",
      h: "Pet insurance by province",
      p: [
        "Three provinces hold about 78% of insured pets. Ontario has 36.2%, British Columbia 23.1% and Alberta 18.7%. Quebec follows with 13.2% [gpcan].",
        "In Ontario and British Columbia the share of premium is higher than the share of insured pets, which implies above-average premiums there. In Alberta and Quebec it is lower.",
      ],
      table: {
        caption: "Share of insured pets and premium by province, 2025",
        head: ["Province", "Share of insured pets", "Share of premium"],
        rows: [["Ontario", "36.2%", "37.6%"], ["British Columbia", "23.1%", "25.5%"], ["Alberta", "18.7%", "17.9%"], ["Quebec", "13.2%", "11.6%"]],
      },
    },
    {
      id: "vs-us",
      h: "Canada compared with the United States",
      p: [
        "The two markets are reported together by NAPHIA, and they differ in a few ways.",
      ],
      list: [
        "Coverage: 3.72% of Canadian pets are insured, against 4.27% in the US.",
        "Growth: insured pets grew 3.9% in Canada and 9% in the US in 2025.",
        "Price: the average accident and illness premium for a dog is C$1,176 in Canada and US$836 in the US. The currencies differ, so the two are not directly comparable.",
        "Mix: cats are a slightly larger share of insured pets in Canada (26.4%) than in the US (25.1%).",
      ],
    },
  ],
  method: [NAPHIA_METHOD, "All Canadian premiums are in Canadian dollars. Monthly premiums and the combined share of the top three provinces are our own calculations."],
  faqs: [
    { q: "How many pets are insured in Canada?", a: "More than 643,000 at the end of 2025, including about 473,600 dogs and nearly 170,000 cats." },
    { q: "What percentage of pets in Canada have insurance?", a: "About 3.7%: 5.64% of dogs and 1.91% of cats." },
    { q: "How much is pet insurance in Canada?", a: "On average C$1,176 a year for a dog and C$601 for a cat for accident and illness cover in 2025." },
    { q: "Which province has the most insured pets?", a: "Ontario, with 36.2% of insured pets, followed by British Columbia (23.1%) and Alberta (18.7%)." },
  ],
  sources: [SRC.naphia, SRC.gpcan],
  related: ["pet-insurance-statistics", "cat-insurance-statistics", "pet-insurance-statistics-by-state"],
};

export const insuranceByState: StatArticle = {
  slug: "pet-insurance-statistics-by-state",
  title: "Pet insurance statistics by state",
  seoTitle: "Pet Insurance by State 2026: Where Pets Are Insured",
  description: "California has 18.1% of all insured US pets. The top five states by share of insured pets and premium, and what that implies about cost in each.",
  answer: "California has the most insured pets of any US state, with 18.1% of the national total, followed by New York (7.4%), Florida (6.2%), Texas (6.1%) and New Jersey (4.7%).",
  ...D,
  keyStats: [
    "California: 18.1% of insured US pets and 19.9% of premium.",
    "New York: 7.4% of insured pets and 8.1% of premium.",
    "Florida: 6.2% of insured pets and 6.5% of premium.",
    "Texas: 6.1% of insured pets and 5.6% of premium.",
    "New Jersey: 4.7% of insured pets and 5.1% of premium.",
    "The top five states hold about 42.5% of all insured US pets.",
  ],
  sections: [
    {
      id: "top-states",
      h: "Which states have the most insured pets?",
      p: [
        "Pet insurance in the United States is concentrated in a few large states. California alone accounts for 18.1% of insured pets [naphia]. With about 6.98 million pets insured nationally, that is roughly 1.26 million insured pets in California, by our arithmetic.",
        "The top five states together hold about 42.5% of insured pets, which is our sum of NAPHIA's published shares.",
      ],
      table: {
        caption: "Top US states for pet insurance, 2025",
        head: ["State", "Share of insured pets", "Share of premium", "Insured pets (our estimate)"],
        rows: [["California", "18.1%", "19.9%", "about 1.26 million"], ["New York", "7.4%", "8.1%", "about 517,000"], ["Florida", "6.2%", "6.5%", "about 433,000"], ["Texas", "6.1%", "5.6%", "about 426,000"], ["New Jersey", "4.7%", "5.1%", "about 328,000"]],
      },
    },
    {
      id: "cost",
      h: "What the shares imply about cost",
      p: [
        "NAPHIA's public highlights do not give average premiums by state. They do give each state's share of insured pets and its share of premium, and comparing the two shows where policies cost more than average.",
        "Where a state's share of premium is higher than its share of pets, the average policy there costs more than the national average. That is the case in California, New York, Florida and New Jersey. Texas is the opposite: 6.1% of pets but 5.6% of premium.",
        "Nationally, about $5.7 billion of premium across about 6.98 million pets works out at roughly $815 per insured pet per year, across all species and policy types. Scaling that by each state's ratio gives the rough estimates below. They are our own calculation, not published figures, and they blend dogs and cats and every kind of policy.",
      ],
      table: {
        caption: "Implied average premium per insured pet, 2025 (our estimate)",
        head: ["State", "Premium share ÷ pet share", "Implied average premium"],
        rows: [["California", "1.10", "about $895"], ["New York", "1.09", "about $890"], ["New Jersey", "1.09", "about $885"], ["Florida", "1.05", "about $855"], ["Texas", "0.92", "about $750"], ["United States", "1.00", "about $815"]],
      },
    },
    {
      id: "why",
      h: "Why some states cost more",
      p: [
        "Insurers price policies by location because veterinary costs vary. States with higher wages and rents for veterinary practices tend to have higher bills, and premiums follow.",
        "The mix of pets matters too. A state with more insured dogs relative to cats, or more policies with wellness cover, will show a higher average, since dog policies and wellness policies cost more.",
      ],
    },
    {
      id: "national",
      h: "The national picture",
      p: [
        "Across the country, 4.27% of dogs and cats are insured. The average accident and illness policy cost $836 a year for a dog and $435 for a cat in 2025, and US premium grew 19.7% [naphia].",
      ],
    },
  ],
  method: [NAPHIA_METHOD, "NAPHIA publishes state shares only for the leading states in its public highlights, so this page covers five states. State counts of insured pets and implied average premiums are our own estimates from those shares and the national totals; treat them as approximate."],
  faqs: [
    { q: "Which state has the most insured pets?", a: "California, with 18.1% of all insured US pets." },
    { q: "Is pet insurance more expensive in some states?", a: "Yes. In California, New York, New Jersey and Florida the share of premium is higher than the share of insured pets, which implies above-average prices. In Texas it is lower." },
    { q: "How many pets are insured in California?", a: "Roughly 1.26 million, estimated from California's 18.1% share of about 6.98 million insured US pets." },
  ],
  sources: [SRC.naphia, SRC.gpins],
  related: ["pet-insurance-statistics", "cat-insurance-statistics", "pet-insurance-statistics-canada"],
};
