import type { StatArticle } from "./types";

const D = { published: "2026-12-11", updated: "2026-12-11" };

export const canadaPetOwnership: StatArticle = {
  slug: "canada-pet-ownership-statistics",
  title: "Canada pet ownership statistics",
  seoTitle: "Canada Pet Ownership Statistics 2026: Dogs, Cats, Insurance",
  description: "Canada has about 7.2 million dogs and 8.2 million cats, and pets live in more than half of households. Trends, spending, insurance and shelter data.",
  answer: "Canada has about 7.2 million pet dogs and 8.2 million pet cats, according to the Canadian Animal Health Institute's 2024 pet population survey, and pets are part of more than half of Canadian households. Only 3.72% of Canadian dogs and cats are insured.",
  ...D,
  dataYear: "2024 population survey; 2025 insurance data, published 2026",
  keyStats: [
    "About 7.2 million dogs and 8.2 million cats live in Canadian homes (2024 survey).",
    "Pets are part of more than half of Canadian households.",
    "The 2022 survey counted 7.9 million dogs and 8.5 million cats, with 60% of households owning at least one.",
    "21% of Canadian households had at least one cat in 2023, according to Statistics Canada.",
    "Canadians spent almost $2.2 billion on pet food, supplies and accessories in the first quarter of 2026.",
    "More than 643,000 Canadian pets were insured in 2025, or 3.72% of dogs and cats.",
    "Canadian pet insurance premiums reached a record C$660.5 million in 2025.",
    "Shelters reported a 10% euthanasia rate for dogs and 11% for cats in 2021, the latest national report.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many pets are there in Canada?",
      p: [
        "The main count is the Canadian Pet Population Survey, run every two years for the Canadian Animal Health Institute (CAHI), the trade body for animal medicine makers. Its 2024 edition, published in March 2025, put the dog population at about 7.2 million and the cat population at about 8.2 million [cahi24].",
        "Pets are part of more than half of Canadian households, the same release says [cahi24]. A 2026 consumer study by Caddle and the retailer Pet Valu reached a similar figure by a different route: 52% of Canadians own a cat or a dog [retail].",
        "Statistics Canada measures cats separately through its Households and the Environment Survey. In 2023, 21% of households had at least one cat: 12% had one, 7% had two and 2% had three or more [statcan25].",
      ],
    },
    {
      id: "trend",
      h: "How has pet ownership changed since 2020?",
      p: [
        "The pandemic years brought growth. Between the 2020 and 2022 surveys the dog population rose from 7.7 million to 7.9 million and the cat population from 8.1 million to 8.5 million. In 2022, 60% of households said they owned at least one dog or cat [cahi22].",
        "The 2024 figures are lower for both species. Read that drop with care. CAHI's 2024 release names Léger as the research firm [cahi24], while the 2022 release names Kynetec [cahi22], and CAHI has not published a year-by-year comparison. Part of the change may come from the survey rather than from the pets.",
      ],
      table: {
        caption: "Canadian dog and cat populations, CAHI pet population survey",
        head: ["Survey year", "Dogs", "Cats", "Research firm"],
        rows: [
          ["2020", "7.7 million", "8.1 million", "Kynetec"],
          ["2022", "7.9 million", "8.5 million", "Kynetec"],
          ["2024", "about 7.2 million", "about 8.2 million", "Léger"],
        ],
      },
    },
    {
      id: "vet-care",
      h: "How often do Canadian pets see a vet?",
      p: [
        "In the 2024 survey, dogs typically visited a vet twice a year and cats once. Nearly half of dogs and about a third of cats had a health issue in the previous year [cahi24].",
        "Cats have long been seen less often. In 2022, 86% of dogs had been to a vet in the previous 12 months, compared with 61% of cats, up from 58% in 2020 [cahi22].",
        "Access is a recurring concern. In 2022 nearly one in five owners said they had wanted or needed preventive care in the past year and could not get it [cahi22]. Statistics Canada counted 605 vacancies for veterinarians in the first quarter of 2026, down from 750 a year earlier but far above the 185 recorded in 2016 [statcan26].",
      ],
    },
    {
      id: "spending",
      h: "How much do Canadians spend on pets?",
      p: [
        "Canadian retailers sold almost $2.2 billion of pet food, supplies and accessories in the first quarter of 2026, up from almost $2.1 billion in the same quarter of 2025 [statcan26] and about $2.0 billion in the first quarter of 2024 [statcan25]. These figures do not include vet bills, grooming or insurance.",
        "Prices have eased. Pet food and supplies were 0.7% cheaper in July 2026 than a year earlier and 4.1% cheaper than three years earlier, a period in which grocery prices rose 8.9% [statcan26].",
        "At household level, the 2026 Caddle and Pet Valu study found that 36% of owners spend $100 or more a month on food, treats and litter, and 80% expect to hold or raise their spending over the next year [retail].",
      ],
    },
    {
      id: "insurance",
      h: "How many Canadian pets are insured?",
      p: [
        "More than 643,000 Canadian pets were insured in 2025, about 473,600 dogs and nearly 170,000 cats [ibm]. That is 3.72% of the country's dogs and cats, according to the North American Pet Health Insurance Association (NAPHIA), compared with 4.27% in the United States [naphia].",
        "Dogs are far more likely to be covered: 5.64% of dogs against 1.91% of cats [naphia].",
        "Premiums in force reached a record C$660.5 million, up 13.1%. The number of insured pets grew 3.9%, the smallest rise in five years, after growth of 7.2% in 2024 and 13.6% in 2023 [naphia]. The average accident and illness policy cost C$1,176 a year for a dog and C$601 for a cat [naphia].",
      ],
      table: {
        caption: "Pet insurance in Canada, 2025 (NAPHIA)",
        head: ["Measure", "Dogs", "Cats", "All"],
        rows: [
          ["Share of pets insured", "5.64%", "1.91%", "3.72%"],
          ["Share of insured pets", "73.6%", "26.4%", "100%"],
          ["Premiums in force", "C$556.3 million", "C$104.2 million", "C$660.5 million"],
          ["Average accident and illness premium", "C$1,176", "C$601", ""],
          ["Average accident-only premium", "C$251", "C$212", ""],
        ],
      },
    },
    {
      id: "shelters",
      h: "Canadian animal shelter statistics",
      p: [
        "Humane Canada's most recent national shelter report covers 2021. It is based on 92 responding locations out of 175 humane society and SPCA shelters, a 53% response rate [humane].",
        "Those shelters took in 60,677 cats and 20,974 dogs in 2021. Both figures were slightly higher than in 2020 but well below 2019, when the responding shelters took in 78,462 cats and 27,945 dogs [humane].",
        "Of the animals admitted, 62% of cats and 44% of dogs were adopted. Shelters returned 85% of stray dogs to their owners, the highest rate the report has recorded, but only 16% of stray cats. Euthanasia rates were 11% for cats, the lowest Humane Canada has reported, and 10% for dogs [humane].",
      ],
    },
  ],
  method: [
    "Population figures are from the Canadian Animal Health Institute's pet population survey press releases for 2020, 2022 and 2024. The full results are sold to subscribers and are not public, so we could not confirm the sample size, the household shares by species or the method of the 2024 edition. The research firm named in CAHI's releases changed between 2022 and 2024, so the fall in both populations may not be like for like.",
    "Sources conflict on population. NAPHIA's 2026 report works from about 8.4 million dogs and 8.9 million cats when it calculates the share of pets insured, higher than CAHI's 7.2 million and 8.2 million. We use CAHI for population and NAPHIA's own base for insurance shares, and have not mixed the two. Dollar figures are Canadian dollars.",
    "Spending figures are Statistics Canada retail sales, which cover goods only. Shelter figures are from Humane Canada's 2021 report, the latest we found. They cover only the shelters that answered its survey, and the number answering changes each year, so raw counts are not a national total.",
  ],
  faqs: [
    { q: "How many dogs are there in Canada?", a: "About 7.2 million, according to the Canadian Animal Health Institute's 2024 pet population survey. The 2022 survey counted 7.9 million." },
    { q: "How many cats are there in Canada?", a: "About 8.2 million in the 2024 survey, down from 8.5 million in 2022. Statistics Canada found that 21% of households had at least one cat in 2023." },
    { q: "What percentage of Canadian households have a pet?", a: "More than half, according to the 2024 survey. In 2022, 60% of households reported owning at least one dog or cat." },
    { q: "What percentage of Canadian pets are insured?", a: "3.72% of dogs and cats in 2025, or more than 643,000 pets, according to NAPHIA. The rate is 5.64% for dogs and 1.91% for cats." },
    { q: "How many animals enter Canadian shelters?", a: "The 92 shelters that reported to Humane Canada for 2021 took in 60,677 cats and 20,974 dogs. This is not a national total, because only 53% of shelters responded." },
  ],
  sources: [
    { id: "cahi24", name: "Canadian Animal Health Institute: Canadian pet population survey highlights the importance of access to veterinary care (2024 survey, March 11, 2025)", url: "https://cahi-icsa.ca/canadian-pet-population-survey-highlights-the-importance-of-access-to-veterinary-care" },
    { id: "cahi22", name: "Canadian Animal Health Institute: 2022 latest Canadian pet population figures released (September 22, 2022)", url: "https://cahi-icsa.ca/press-releases/2022-latest-canadian-pet-population-figures-released" },
    { id: "statcan25", name: "Statistics Canada: Cats in the stats (August 5, 2025)", url: "https://www.statcan.gc.ca/o1/en/plus/8382-cats-stats" },
    { id: "statcan26", name: "Statistics Canada: The best dog day of summer (August 26, 2026)", url: "https://www.statcan.gc.ca/o1/en/plus/9298-best-dog-day-summer" },
    { id: "retail", name: "Retail Insider: Canadian pet spending holds firm amid economic pressures (2026 Canadian Pet Shopping Report, Caddle with Pet Valu)", url: "https://retail-insider.com/retail-insider/2026/07/canadian-pet-spending-holds-firm-amid-economic-pressures/" },
    { id: "naphia", name: "NAPHIA: State of the Industry Report 2026, highlights (2025 data)", url: "https://naphia.org/wp-content/uploads/2026/06/NAPHIA_SOI2026_Report_HIGHLIGHTS_26-06-24.pdf" },
    { id: "ibm", name: "Insurance Business Canada: Canada's pet insurance gap widens as US premiums jump almost 20%", url: "https://www.insurancebusinessmag.com/ca/news/breaking-news/canadas-pet-insurance-gap-widens-as-us-premiums-jump-almost-20-596666.aspx" },
    { id: "humane", name: "Humane Canada: 2021 Canadian Animal Shelter Statistics report", url: "https://aka-humane-canada-staging.s3.ca-central-1.amazonaws.com/attachments/clxui1vdo6s9611mqg2igdp4y-hc-animal-shelter-statistics-2021.pdf" },
  ],
  related: ["pet-insurance-statistics-canada", "pet-ownership-statistics", "uk-pet-ownership-statistics", "animal-shelter-statistics"],
};

export const australiaPetOwnership: StatArticle = {
  slug: "australia-pet-ownership-statistics",
  title: "Australia pet ownership statistics",
  seoTitle: "Australia Pet Ownership Statistics 2026: Dogs, Cats, Costs",
  description: "73% of Australian households have a pet: 7.4 million dogs and 5.8 million cats among 31.6 million pets. Spending, sources, housing barriers and RSPCA data.",
  answer: "73% of Australian households have at least one pet, according to Animal Medicines Australia's 2025 survey. That is an estimated 31.6 million pets in 7.7 million homes, including about 7.4 million dogs and 5.8 million cats.",
  ...D,
  dataYear: "2025 survey; RSPCA data for 2024-25",
  keyStats: [
    "73% of Australian households have a pet, up from 69% in 2022 and 61% in 2019.",
    "Australia has an estimated 31.6 million pets in 7.7 million households.",
    "49% of households have a dog: about 7.4 million dogs.",
    "34% of households have a cat: about 5.8 million cats.",
    "Australians spend A$21.3 billion a year on their pets.",
    "A dog-owning household spends A$2,520 a year on its dogs; a cat-owning household A$1,656.",
    "21% of renters say their landlord does not allow pets.",
    "The RSPCA received 15,852 dogs and 25,639 cats in 2024-25, fewer than in any of the previous four years.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many Australian households have a pet?",
      p: [
        "Nearly three quarters. Animal Medicines Australia (AMA), the industry body for animal health companies, found in its 2025 \"Pets in Australia\" survey that 73% of households have one or more pets. That is an estimated 31.6 million animals in 7.7 million households [amarel].",
        "Ownership has climbed steadily. The share was 61% in 2019 and 69% in 2022, and the pet population has grown 10% in three years, from about 28.7 million [globalpets].",
        "Dogs lead. 49% of households have a dog, against 40% in 2019 and 48% in 2022. Cats are in 34% of households, up from 27% in 2019 and 33% in 2022 [amarel].",
      ],
      table: {
        caption: "Pets in Australia by species, 2025 (Animal Medicines Australia)",
        head: ["Species", "Share of households", "Estimated animals", "Average per owning household"],
        rows: [
          ["Dogs", "49.3%", "7.4 million", "1.4"],
          ["Cats", "33.6%", "5.8 million", "1.6"],
          ["Fish", "11.5%", "12.1 million", "10.0"],
          ["Birds", "9.5%", "4.4 million", "4.4"],
          ["Small mammals", "3.0%", "", ""],
          ["Reptiles", "2.7%", "", ""],
        ],
      },
    },
    {
      id: "spending",
      h: "How much do Australians spend on their pets?",
      p: [
        "About A$21.3 billion a year, of which dogs account for A$13.21 billion and cats A$5.91 billion [ama]. Food is the largest item at A$9.8 billion, followed by veterinary services at A$1.9 billion, products and accessories at A$1.4 billion and insurance at A$1.0 billion [amarel].",
        "The average dog-owning household spends A$2,520 a year on its dogs and the average cat-owning household A$1,656 [amarel]. AMA reports spending per household, not per animal. Dividing by the average number of animals gives roughly A$1,800 per dog and A$1,035 per cat, by our arithmetic.",
        "Cost is biting. 12% of owners needed financial help to pay for veterinary care, and 18% of cat owners and 14% of dog owners went without a check-up, vaccination or medication for their pet [amarel].",
      ],
      table: {
        caption: "Average annual household spending on dogs and cats, year to March 2025 (A$)",
        head: ["Item", "Dog households", "Cat households"],
        rows: [
          ["Total", "$2,520", "$1,656"],
          ["Food", "$1,090", "$884"],
          ["Veterinary services", "$168", "$154"],
          ["Pet insurance", "$145", "$70"],
          ["Grooming", "$139", "$58"],
          ["Flea, worm and tick treatments", "$122", "$102"],
          ["Products and accessories", "$117", "$87"],
        ],
      },
    },
    {
      id: "sources",
      h: "Where do Australians get their pets?",
      p: [
        "Cats mostly come from rescue or informal routes. 41% came from a shelter or were found as strays, 28% came from friends, family or neighbours, 13% from breeders and 11% from pet shops [ama].",
        "Dogs are split more evenly: 42% came from breeders, and 45% were adopted from somewhere other than a breeder or pet shop. Among mixed-breed dogs, 29% came from shelters or were strays [ama].",
        "Price follows the route. A dog bought in the past two years cost an average of A$1,419 and a cat A$419, leaving out animals that were free. A quarter of recently acquired dogs and 47% of cats cost nothing [ama].",
      ],
    },
    {
      id: "barriers",
      h: "What stops people getting a pet?",
      p: [
        "Money first. Among people who would like a pet, 26% name ongoing cost as the main barrier, up from 21% in 2022. Lifestyle follows at 21%, then the responsibility of care and the upfront cost at 19% each [amarel].",
        "Housing is the other obstacle. 21% of renters say their landlord does not allow pets, rising to 38% of renters who have no pet. Space is a problem for 32% of renters, against 20% of homeowners, and for 43% of people in apartments [ama].",
        "Some owners cannot keep the pets they have. 23% say they have at some point given up a pet to family, friends or a shelter because they could no longer care for it [amarel].",
      ],
    },
    {
      id: "rspca",
      h: "RSPCA intake and outcomes",
      p: [
        "The RSPCA, Australia's largest animal welfare charity, received 77,464 animals in 2024-25, down 5.15% from 81,669 the year before. That included 15,852 dogs and 25,639 cats [rspca].",
        "Intake has fallen every year since 2020-21, when the RSPCA received 22,311 dogs and 42,572 cats [rspca]. By our calculation, dog intake is down 29% and cat intake 40% over four years.",
        "Of the dogs received, 43.14% were rehomed, 24.79% were reclaimed by or returned to their owners and 17.46% were euthanased. Of the cats, 64.14% were rehomed, 5.30% were reclaimed or returned and 19.85% were euthanased [outcomes].",
        "Behaviour was the reason for 59.68% of dog euthanasia. For cats the leading reason was medical, at 46.75% [outcomes].",
      ],
      table: {
        caption: "Animals received by the RSPCA nationally",
        head: ["Year", "Dogs", "Cats", "All animals"],
        rows: [
          ["2020-21", "22,311", "42,572", "103,057"],
          ["2021-22", "19,221", "35,571", "94,828"],
          ["2022-23", "18,778", "33,747", "87,465"],
          ["2023-24", "17,468", "26,704", "81,669"],
          ["2024-25", "15,852", "25,639", "77,464"],
        ],
      },
    },
    {
      id: "compare",
      h: "How Australia compares",
      p: [
        "Australia's 73% is among the highest household pet ownership rates reported by any national survey we have seen. Compare it with care, though. AMA counts fish, birds and reptiles as well as dogs and cats, and it surveys adults online. Other countries count different species and ask the question in different ways.",
      ],
    },
  ],
  method: [
    "Ownership, spending, acquisition and housing figures are from Animal Medicines Australia's \"Pets in Australia: a national survey of pets and people\" (2025), an online survey of 2,450 adults carried out between 25 February and 10 March 2025, with a stated margin of error of plus or minus 2% [ama]. Population figures are estimates scaled up from the survey. Animal Medicines Australia is an industry association.",
    "Spending is reported per owning household. The per-animal figures are our own division by the report's average number of dogs (1.4) and cats (1.6) per owning household, which are rounded, so treat them as approximate. One trade report gives the dog population as 7.3 million; we use the 7.4 million in AMA's own release.",
    "Shelter figures are from RSPCA Australia's national statistics for the 2024-25 financial year. They cover the RSPCA only, not council pounds or other rescue groups, so they are not a national total. Outcome percentages are the RSPCA's own. The four-year changes are our calculation.",
  ],
  faqs: [
    { q: "What percentage of Australian households have a pet?", a: "73% in 2025, according to Animal Medicines Australia, up from 69% in 2022 and 61% in 2019." },
    { q: "How many dogs are there in Australia?", a: "An estimated 7.4 million in 2025. 49% of Australian households have at least one dog." },
    { q: "How many cats are there in Australia?", a: "An estimated 5.8 million in 2025. 34% of Australian households have at least one cat." },
    { q: "How much does a dog cost per year in Australia?", a: "The average dog-owning household spends A$2,520 a year on its dogs, including A$1,090 on food. A cat-owning household spends A$1,656." },
    { q: "How many animals does the RSPCA take in?", a: "77,464 animals in 2024-25, including 15,852 dogs and 25,639 cats. Intake has fallen every year since 2020-21." },
  ],
  sources: [
    { id: "amarel", name: "Animal Medicines Australia: Pets in Australia report shows nearly three quarters of Australian homes now have a pet (media release, September 18, 2025)", url: "https://animalmedicinesaustralia.org.au/wp-content/uploads/2025/09/250918-Animal-Medicines-Australias-Pets-in-Australia-report-show-nearly-three-quarters-of-Australian-homes-now-have-a-pet.pdf" },
    { id: "ama", name: "Animal Medicines Australia: Pets in Australia, a national survey of pets and people (2025 report)", url: "https://animalmedicinesaustralia.org.au/wp-content/uploads/2025/09/SNR-2403006-Pet-Ownership-Study-2025-Designed_F3.pdf" },
    { id: "globalpets", name: "GlobalPETS: Pet population in Australia grows 10% in 3 years (September 19, 2025)", url: "https://globalpetindustry.com/news/exclusive-pet-population-in-australia-grows-10-in-3-years/" },
    { id: "rspca", name: "RSPCA Australia: Annual statistics 2024-2025", url: "https://rspca.sfo2.cdn.digitaloceanspaces.com/public/Uploads/annual-statistics/RSPCA-Australia-Annual-Statistics-2024-2025.pdf" },
    { id: "outcomes", name: "RSPCA Australia: Report on animal outcomes 2024-2025", url: "https://rspca.sfo2.cdn.digitaloceanspaces.com/public/Uploads/annual-statistics/RSPCA-Report-on-Animal-Outcomes-2024-2025.pdf" },
  ],
  related: ["pet-ownership-statistics", "uk-pet-ownership-statistics", "pet-friendly-housing-statistics", "cost-of-owning-a-pet-statistics"],
};

export const worldwidePetOwnership: StatArticle = {
  slug: "pet-ownership-statistics-worldwide",
  title: "Pet ownership statistics worldwide",
  seoTitle: "Pet Ownership Statistics Worldwide 2026: By Country",
  description: "Europe has 91 million dogs and 111 million cats, the US about 90 million dogs and 74 million cats. Pet populations in 12 countries and regions, with sources.",
  answer: "There is no single world count of pets, but national surveys give a clear outline. Europe has about 91 million dogs and 111 million cats, the United States about 90 million dogs and 74 million cats, and Brazil about 62.5 million dogs and 33.3 million cats. Methods differ between countries, so the figures are not strictly comparable.",
  ...D,
  dataYear: "Latest national figures, 2024 to 2026",
  keyStats: [
    "Europe: 91 million dogs and 111 million cats, with pets in 49% of households.",
    "United States: 89.7 million dogs and 73.8 million cats in the AVMA's 2024 count.",
    "Brazil: 62.5 million dogs and 33.3 million cats.",
    "China: 126 million pet dogs and cats in urban areas in 2025.",
    "Japan: 6.82 million dogs and 8.85 million cats in 2025.",
    "Australia: 73% of households have a pet, the highest rate among the surveys on this page.",
    "Two UK surveys differ by more than 5 million dogs: 15.5 million in one, 10.2 million in the other.",
    "Industry estimates put the world total at over a billion pets.",
  ],
  sections: [
    {
      id: "world",
      h: "How many pets are there in the world?",
      p: [
        "Nobody counts them directly. HealthforAnimals, the global animal health association, says there are likely over a billion pets worldwide, and that households in the United States, Brazil, the European Union and China alone have more than half a billion dogs and cats between them [hfa].",
        "The same report cites market research by GfK estimating that more than half of the world's population has a pet at home, with dogs in around one in three homes [hfa]. Those figures were published in 2022 and rest on older surveys, so treat them as a broad outline.",
        "Better numbers exist country by country, from trade associations, charities and veterinary bodies. The rest of this page uses those.",
      ],
    },
    {
      id: "by-country",
      h: "Dog and cat populations by country",
      p: [
        "The table gives the most recent figure we could verify for each country or region, with the organisation that produced it. European country figures are from FEDIAF, the European pet food federation, and relate to 2024 [fediaf].",
        "Dogs outnumber cats in the United States, Brazil, the UK (in two of three sources), Spain, Poland and Australia. Cats outnumber dogs in Europe as a whole, and clearly so in France, Germany, Italy, Japan and Canada.",
      ],
      table: {
        caption: "Estimated pet dog and cat populations, latest available figures",
        head: ["Country or region", "Dogs", "Cats", "Source and year"],
        rows: [
          ["Europe (41 countries)", "91.2 million", "110.9 million", "FEDIAF, 2024"],
          ["United States", "89.7 million", "73.8 million", "AVMA, 2024"],
          ["Brazil", "62.5 million", "33.3 million", "Abempet, reported 2026"],
          ["China (urban only)", "126 million dogs and cats combined", "", "China Pet Industry White Paper, 2025"],
          ["United Kingdom", "13.4 million", "12.3 million", "FEDIAF, 2024"],
          ["Germany", "10.5 million", "15.9 million", "FEDIAF, 2024"],
          ["France", "9.7 million", "16.7 million", "FEDIAF, 2024"],
          ["Italy", "9.0 million", "11.9 million", "FEDIAF, 2024"],
          ["Poland", "8.3 million", "7.5 million", "FEDIAF, 2024"],
          ["Spain", "7.0 million", "4.9 million", "FEDIAF, 2024"],
          ["Australia", "7.4 million", "5.8 million", "Animal Medicines Australia, 2025"],
          ["Canada", "7.2 million", "8.2 million", "Canadian Animal Health Institute, 2024"],
          ["Japan", "6.82 million", "8.85 million", "Japan Pet Food Association, 2025"],
        ],
      },
    },
    {
      id: "households",
      h: "What share of households own a pet?",
      p: [
        "Australia reports the highest rate here: 73% of households have a pet of some kind, with a dog in 49% and a cat in 34% [ama].",
        "In the United States, the American Pet Products Association (APPA) counts 95 million pet-owning households in 2025. Of all US households, 53% have a dog and 39% a cat, by its survey [appa].",
        "The UK pet food industry's 2026 survey found a pet in 62% of UK households and a dog in 41% [ukpf]. Across Europe, FEDIAF estimates that 49% of households, about 140 million, own at least one pet [fediaf]. In Canada, pets are part of more than half of households [cahi].",
      ],
      table: {
        caption: "Household pet ownership, selected surveys",
        head: ["Country or region", "Any pet", "Dog", "Cat", "Source and year"],
        rows: [
          ["Australia", "73%", "49%", "34%", "Animal Medicines Australia, 2025"],
          ["United Kingdom", "62%", "41%", "", "UK Pet Food, 2026"],
          ["United States", "", "53%", "39%", "APPA, 2025"],
          ["United States", "", "45.5%", "32.1%", "AVMA, 2024"],
          ["Europe", "49%", "", "", "FEDIAF, 2024"],
          ["Canada", "more than half", "", "", "Canadian Animal Health Institute, 2024"],
        ],
      },
    },
    {
      id: "methods",
      h: "Why the numbers do not line up",
      p: [
        "Different surveys of the same country can disagree by millions of animals. The United Kingdom is the clearest case. UK Pet Food's online survey of 8,951 adults in January 2026 estimated 15.5 million dogs and 13.1 million cats [ukpf]. The veterinary charity PDSA, in its 2026 report, estimated 10.2 million dogs and 11.3 million cats [pdsa]. FEDIAF's European tables give the UK 13.4 million dogs and 12.3 million cats for 2024 [fediaf].",
        "The United States shows the same gap in household shares. APPA puts dog ownership at 53% of households [appa]. The American Veterinary Medical Association (AVMA) put it at 45.5%, with cats at 32.1%, in its 2024 figures [avma].",
        "Several things cause this:",
      ],
      list: [
        "The unit differs. PDSA reports the share of adults who own a pet; most other surveys report the share of households.",
        "The collection method differs. UK Pet Food moved from face-to-face to online interviews in 2021, and online panels tend to give different ownership rates.",
        "The coverage differs. China's headline figure is for urban areas only. FEDIAF's Europe covers 41 countries and no longer includes Russia.",
        "Some figures are modelled. FEDIAF takes household ownership rates from six countries and applies them to all of Europe, and it estimates populations for countries that submit no data.",
        "The species differ. Australia's 73% includes fish, birds and reptiles; some surveys ask only about dogs and cats.",
        "The year differs. The figures on this page range from 2024 to 2026.",
      ],
    },
    {
      id: "regions",
      h: "Regional notes",
      p: [
        "Europe: FEDIAF counts 306 million pets in all, including 44 million ornamental birds and 23 million small mammals as well as dogs and cats [petworld]. The UK has the most dogs of any country in its tables and France the most cats [fediaf].",
        "Asia: China's urban dog and cat population reached 126 million in 2025, in a pet market worth 312.6 billion yuan [china]. Japan is moving the other way on dogs: its dog population was 7.99 million in 2015 and 6.82 million in 2025, while cats, at 8.85 million, now clearly outnumber them [japan].",
        "Americas: the AVMA counted 89.7 million dogs in the United States in 2024, the highest it has recorded, and 73.8 million cats, below a peak of 81.7 million in 2006 [avma]. Brazil has 166.8 million pets of all kinds, including 44.3 million birds, according to the trade association Abempet [brazil].",
        "Oceania: Australia's pet population grew 10% in three years to 31.6 million in 2025 [globalpets].",
      ],
    },
    {
      id: "use",
      h: "How to use these figures",
      p: [
        "Use a single source when you compare one country over time, and name the source when you compare countries. A difference of a few percentage points between two countries is usually smaller than the difference between two surveys of the same country.",
      ],
    },
  ],
  method: [
    "Each figure is the most recent we could verify from a named national or regional source: FEDIAF's Facts and Figures 2026 for Europe (2024 data), the AVMA and APPA for the United States, UK Pet Food and PDSA for the UK, the Japan Pet Food Association's national survey as reported by trade press, Animal Medicines Australia, the Canadian Animal Health Institute, China's 2026 Pet Industry White Paper as reported by a Chinese government news site, and the Brazilian association Abempet as reported by Brazilian trade press. Table figures are rounded from the sources.",
    "These surveys are not harmonised. They differ in year, in who was asked, in how, in which species count and in whether the result is a survey estimate or a model. We have shown conflicting figures side by side rather than choosing between them. Where a country appears in the population table we used one source per row; the UK row uses FEDIAF so that it matches the other European rows.",
    "The global estimates from HealthforAnimals date from 2022 and are not a count. We did not calculate a world total. The gap of more than 5 million between the two UK dog estimates is our subtraction. The report for Brazil does not state the reference year of its figures.",
  ],
  faqs: [
    { q: "Which country has the most pet dogs?", a: "Among the countries with figures on this page, the United States, with 89.7 million dogs in the AVMA's 2024 count, followed by Brazil with 62.5 million. China publishes only a combined urban figure of 126 million dogs and cats." },
    { q: "How many dogs and cats are there in Europe?", a: "About 91 million dogs and 111 million cats across 41 European countries in 2024, according to FEDIAF. 49% of European households own at least one pet." },
    { q: "How many pets are there in the world?", a: "There is no exact count. HealthforAnimals says there are likely over a billion pets worldwide, with more than half a billion dogs and cats in the United States, Brazil, the European Union and China alone." },
    { q: "Which country has the highest rate of pet ownership?", a: "Of the national surveys on this page, Australia's is highest: 73% of households had a pet in 2025. Surveys differ in method, so rankings between countries are approximate." },
    { q: "Why do pet population figures differ so much between sources?", a: "Because methods differ. In the UK, one 2026 survey estimated 15.5 million dogs and another 10.2 million. Surveys vary in whether they count adults or households, how they collect answers and which species they include." },
  ],
  sources: [
    { id: "fediaf", name: "FEDIAF EuropeanPetFood: Facts and Figures 2026 (2024 data)", url: "https://www.zzf.de/fileadmin/ZZF/Dokumente/Heimtiermarkt/FEDIAF_Facts_Figures_2026.pdf" },
    { id: "petworld", name: "PET worldwide: Updated FEDIAF Facts and Figures, 306 million pets (June 16, 2026)", url: "https://www.petworldwide.net/content-1/news/2026/06/16/free/european-pet-food-industry-worth-eur29-4-billion.html" },
    { id: "hfa", name: "HealthforAnimals: Global State of Pet Care, global trends in the pet population (2022)", url: "https://healthforanimals.org/?p=6243" },
    { id: "avma", name: "AVMA: Pet population continues to increase while pet spending declines (2024 sourcebook data)", url: "https://www.avma.org/news/pet-population-continues-increase-while-pet-spending-declines" },
    { id: "appa", name: "American Pet Products Association: US pet industry reaches $158 billion in 2025 (March 26, 2026)", url: "https://americanpetproducts.org/news/u.s.-pet-industry-reaches-158-billion-in-2025-poised-for-continued-growth-in-2026" },
    { id: "ukpf", name: "UK Pet Food: Britain's dog ownership boom as 15.5 million dogs now live in UK homes (March 31, 2026)", url: "https://www.ukpetfood.org/resource/britain-s-dog-ownership-boom-as-15-5-million-dogs-now-live-in-uk-homes.html" },
    { id: "pdsa", name: "PDSA: UK pet populations of dogs, cats and rabbits (PAW Report 2026)", url: "https://www.pdsa.org.uk/what-we-do/pdsa-animal-wellbeing-report/uk-pet-populations-of-dogs-cats-and-rabbits" },
    { id: "japan", name: "Petfood Industry: Japan's dog population improves, cats' plateaus (Japan Pet Food Association 2025 survey)", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15817644/japans-dog-population-improves-cats-plateaus" },
    { id: "china", name: "Hunan provincial government news: 2026 China Pet Industry White Paper figures (April 3, 2026)", url: "https://enghunan.gov.cn/hneng/News/Text_News/202604/t20260403_33947553.html" },
    { id: "brazil", name: "CompreRural: Brazilian pet market and pet population, citing Abempet (September 23, 2026)", url: "https://comprerural.com/mercado-pet-brasileiro-mira-r-81-bilhoes-em-2026-e-pais-ja-e-o-3o-do-mundo-em-numero-de-animais/" },
    { id: "ama", name: "Animal Medicines Australia: Pets in Australia, a national survey of pets and people (2025 report)", url: "https://animalmedicinesaustralia.org.au/wp-content/uploads/2025/09/SNR-2403006-Pet-Ownership-Study-2025-Designed_F3.pdf" },
    { id: "globalpets", name: "GlobalPETS: Pet population in Australia grows 10% in 3 years (September 19, 2025)", url: "https://globalpetindustry.com/news/exclusive-pet-population-in-australia-grows-10-in-3-years/" },
    { id: "cahi", name: "Canadian Animal Health Institute: Canadian pet population survey highlights the importance of access to veterinary care (2024 survey)", url: "https://cahi-icsa.ca/canadian-pet-population-survey-highlights-the-importance-of-access-to-veterinary-care" },
  ],
  related: ["pet-ownership-statistics", "uk-pet-ownership-statistics", "dog-ownership-statistics", "cat-ownership-statistics"],
};
