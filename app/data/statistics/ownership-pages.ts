import type { StatArticle } from "./types";
import { SRC } from "./sources";

const D = { published: "2026-12-11", updated: "2026-12-11" };
const APPA_METHOD = "Ownership and spending figures come from the American Pet Products Association's 2026 reports, which draw on its 2025 National Pet Owners Survey of 9,221 respondents, fielded in October 2025. Where we could not read a figure in APPA's own release we took it from trade coverage of the same report, as shown in the source list.";
const SURVEY_CAVEAT = "These are survey estimates from an industry association, not a census. Compare figures from the same source across years; other surveys use different methods and often report lower ownership.";

export const dogOwnership: StatArticle = {
  slug: "dog-ownership-statistics",
  title: "Dog ownership statistics",
  seoTitle: "Dog Ownership Statistics 2026: How Many Americans Own a Dog",
  description: "71 million US households own a dog, 53% of the total. Dog ownership by year, what owners spend on, how they feed and groom, with sources.",
  answer: "About 71 million US households owned a dog in 2025, which is 53% of all households and 4% more than a year earlier. The dog population is estimated at 87.3 million.",
  ...D,
  dataYear: "2025 data, published 2026",
  keyStats: [
    "71 million US households (53%) own a dog, up from 51% in 2024.",
    "There are an estimated 87.3 million pet dogs in the US.",
    "Dog ownership peaked at 54% of households in 2020 and dipped to 44% in 2023.",
    "Veterinary care takes 31 cents of every dollar spent on a dog, more than food (27 cents).",
    "72% of dog owners feed mainly dry food.",
    "51% of owners groom their dog at home, and 46% own dental care products.",
    "Average spending on treats fell about 11% in 2025.",
    "Just under 6% of US dogs have health insurance.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many people own a dog?",
      p: [
        "In 2025, 53% of US households had at least one dog, about 71 million homes [appa]. That was up from 51% a year earlier and represents roughly 4 million more dog-owning households [appa]. Trade analysis of the survey attributes about 2.6 million of those to people newly acquiring a dog and about half a million to growth in the number of households [gpi].",
        "Households are not the same as dogs. The pet insurance industry's benchmark report uses a US dog population of 87.3 million [naphia]. Divided across 71 million households, that is about 1.2 dogs per dog-owning home, by our arithmetic.",
        "Dogs remain the most widely owned pet in the country, ahead of cats at 39% of households [appa].",
      ],
    },
    {
      id: "trend",
      h: "Dog ownership over time",
      p: [
        "The long-run trend is up, but the last five years have been uneven. About four in ten households owned a dog in 2010. The pandemic pushed that to 54% in 2020. It then fell to 44% in 2023, the low point, before recovering to 51% in 2024 and 53% in 2025 [gpi].",
        "A swing of ten points in three years is large for a survey of this kind, so single-year changes deserve caution. What the 2025 result does show is that the post-pandemic decline has reversed.",
      ],
      table: {
        caption: "Share of US households that own a dog",
        head: ["Year", "Households with a dog"],
        rows: [["2010", "about 40%"], ["2020", "54%"], ["2023", "44%"], ["2024", "51%"], ["2025", "53% (71 million)"]],
      },
    },
    {
      id: "spending",
      h: "What dog owners spend money on",
      p: [
        "Veterinary care is now the largest slice of a dog owner's budget. In 2025 it took 31% of dog-related spending, up from 30%. Products took 29%, food 27% and services 12% [dogpfi].",
        "Food's share fell two points in a year, from 29% to 27% [dogpfi]. Owners did not stop feeding their dogs; they changed what and where they bought. APPA describes per-household spending as flat even as ownership grew, with owners making more deliberate choices [dogreport].",
      ],
      table: {
        caption: "How dog owners' spending divides, 2025",
        head: ["Category", "2024", "2025"],
        rows: [["Veterinary care", "30%", "31%"], ["Products", "28%", "29%"], ["Food", "29%", "27%"], ["Services", "13%", "12%"]],
      },
    },
    {
      id: "feeding",
      h: "How dogs are fed",
      p: [
        "Dry food dominates. 72% of dog owners feed mainly dry food. Most of them, 60% of all owners, feed only dry, and 12% mix dry with another format [dogpfi].",
        "By quality tier, premium food is the most common choice, fed by 31% of owners, and 19% bought human-grade food [dogreport]. At the other end, value options are growing: the share of owners buying basic or generic dry food rose from 26% to 30% [dogpfi].",
        "Where people shop is shifting the same way. 32% of owners now buy dog food at supermarkets, up 7% in a year, and 22% buy at discount retailers, up 22% [dogreport].",
        "Treats tell a similar story. Average treat spending fell about 11% [dogreport], while 65% of owners bought chews, up 5% [dogreport]. Gen Z owners moved the other way on treats: the number buying 11 or more packages a year rose 56% [dogpfi].",
      ],
    },
    {
      id: "care",
      h: "Grooming, dental care and travel",
      p: [
        "More care is happening at home. 51% of owners groom their dog themselves, and 46% own dental care products [dogreport]. Grooming wipes are the fastest-growing product in the survey: household ownership more than doubled, up 108% in a year [dogreport].",
        "When owners travel, 40% rely on someone they know to come to their home and look after the dog [dogreport].",
      ],
    },
    {
      id: "protection",
      h: "Insurance and shelters",
      p: [
        "Only 5.99% of US dogs are insured, about 5.2 million animals. The average accident and illness policy for a dog cost $836 a year in 2025 [naphia].",
        "About 2.8 million dogs entered US shelters and rescues in 2025, roughly 2 million were adopted, and 542,000 were returned to their owners [aspca]. Dogs, large dogs especially, are staying in shelters longer than they did five years ago [aspca].",
      ],
    },
  ],
  method: [APPA_METHOD, "The dog population and insurance figures are from the North American Pet Health Insurance Association's 2026 report. Shelter figures are Shelter Animals Count's 2025 data as published by the ASPCA. Dogs per household is our own calculation.", SURVEY_CAVEAT],
  faqs: [
    { q: "What percentage of US households own a dog?", a: "53% in 2025, about 71 million households, according to APPA. It was 51% in 2024." },
    { q: "How many dogs are there in the United States?", a: "About 87.3 million, the estimate used in the pet insurance industry's 2026 benchmark report." },
    { q: "Is dog ownership increasing?", a: "Yes. It rose from 44% of households in 2023 to 51% in 2024 and 53% in 2025, after falling from a pandemic peak of 54% in 2020." },
    { q: "What do dog owners spend the most on?", a: "Veterinary care, at 31% of dog-related spending in 2025, followed by products (29%), food (27%) and services (12%)." },
  ],
  sources: [SRC.appa, SRC.dogreport, SRC.dogpfi, SRC.gpi, SRC.naphia, SRC.aspca],
  related: ["pet-ownership-statistics", "cat-ownership-statistics", "dog-adoption-statistics"],
};

export const catOwnership: StatArticle = {
  slug: "cat-ownership-statistics",
  title: "Cat ownership statistics",
  seoTitle: "Cat Ownership Statistics 2026: How Many Americans Own a Cat",
  description: "53 million US households own a cat, 39% of the total. Cat ownership by year, multi-cat homes, Gen Z and male owners, and spending, with sources.",
  answer: "About 53 million US households owned a cat in 2025, which is 39% of all households and 5% more than in 2024. The cat population is estimated at 76.3 million.",
  ...D,
  dataYear: "2025 data, published 2026",
  keyStats: [
    "53 million US households (39%) own a cat, up from 37% in 2024.",
    "There are an estimated 76.3 million pet cats in the US.",
    "Cat ownership grew 23% in 2024, a record, and a further 5% in 2025.",
    "Households with three or more cats are up 45% since 2018.",
    "43% of US cat owners are men.",
    "Gen Z makes up 22% of cat owners.",
    "The average cat owner spent $337.53 on cat food in 2025, up 9%.",
    "Only 2.29% of US cats have health insurance.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many people own a cat?",
      p: [
        "In 2025, 39% of US households had at least one cat, about 53 million homes [appa]. A year earlier it was 37% and about 49 million [pfp].",
        "The cat population is estimated at 76.3 million [naphia]. Across 53 million households that is about 1.4 cats per cat-owning home, by our arithmetic, noticeably higher than the figure for dogs.",
      ],
    },
    {
      id: "trend",
      h: "Cat ownership over time",
      p: [
        "Cats did not get the pandemic boost that dogs did. Ownership stood at 33% of households in 2010 and 38% in 2016, slipped to 35% in 2020 and reached a low of 30% in 2023 [gpi].",
        "Then it turned sharply. Ownership jumped to 37% in 2024, a 23% rise that APPA calls record-setting, and to 39% in 2025 [catreport]. In two years cats went from their lowest share in the series to their highest.",
      ],
      table: {
        caption: "Share of US households that own a cat",
        head: ["Year", "Households with a cat"],
        rows: [["2010", "33%"], ["2016", "38%"], ["2020", "35%"], ["2023", "30%"], ["2024", "37%"], ["2025", "39% (53 million)"]],
      },
    },
    {
      id: "multi-cat",
      h: "Multi-cat households",
      p: [
        "People who have one cat increasingly have another. Households with two cats rose 7% in 2025 and are up 16% since 2018. Households with three or more rose 7% in the year and are up 45% since 2018 [catreport].",
        "The growth is strongest in groups not traditionally associated with cats. Ownership of three or more cats among men has risen 117% since 2018, and among Gen Z owners it is up 14% [catreport].",
      ],
    },
    {
      id: "who",
      h: "Who owns cats?",
      p: [
        "Cat ownership is getting younger and more male. Men now make up 43% of US cat owners [catreport]. Gen Z accounts for 22% of cat owners, a share that grew 10% in a year, and cat ownership among Gen Z men rose 27% [catreport].",
        "By generation, cat ownership grew 15% among Gen Z and 10% among Millennials in 2025 [gpi]. APPA names those two generations as the main drivers of cat growth [appa].",
      ],
    },
    {
      id: "spending",
      h: "What cat owners spend money on",
      p: [
        "Cat owners' budgets look different from dog owners'. Products, which include litter, are the largest slice at 39%. Food takes 29%, veterinary care 28% and services just 3%. The split was unchanged from 2024 [gpi].",
        "The average cat owner spent $337.53 on cat food in 2025, 9% more than the year before [catreport]. Add-ons are growing fast from a small base: purchases of mixers and toppers by male cat owners are up 214% since 2018 [catreport]. Nearly half of Gen Z cat owners buy cat food at the supermarket [catreport].",
      ],
      table: {
        caption: "How cat owners' spending divides, 2025",
        head: ["Category", "Share"],
        rows: [["Products", "39%"], ["Food", "29%"], ["Veterinary care", "28%"], ["Services", "3%"]],
      },
    },
    {
      id: "protection",
      h: "Insurance and shelters",
      p: [
        "Cats are far less likely than dogs to be insured: 2.29% of US cats against 5.99% of dogs. The gap is narrowing, with insured cats growing 16.3% in 2025 compared with 6.8% for dogs [naphia].",
        "About 3 million cats entered US shelters and rescues in 2025, more than the 2.8 million dogs. Roughly 2.2 million were adopted [aspca].",
      ],
    },
  ],
  method: [APPA_METHOD, "The cat population and insurance figures are from the North American Pet Health Insurance Association's 2026 report. Shelter figures are Shelter Animals Count's 2025 data as published by the ASPCA. Cats per household is our own calculation.", SURVEY_CAVEAT],
  faqs: [
    { q: "What percentage of US households own a cat?", a: "39% in 2025, about 53 million households, according to APPA. It was 37% in 2024." },
    { q: "How many cats are there in the United States?", a: "About 76.3 million pet cats, the estimate used in the pet insurance industry's 2026 benchmark report." },
    { q: "Is cat ownership increasing?", a: "Yes. It rose from 30% of households in 2023 to 37% in 2024 and 39% in 2025." },
    { q: "Do more men or women own cats?", a: "More women, but the gap is narrower than many assume: 43% of US cat owners are men." },
  ],
  sources: [SRC.appa, SRC.pfp, SRC.catreport, SRC.gpi, SRC.naphia, SRC.aspca],
  related: ["pet-ownership-statistics", "dog-ownership-statistics", "cat-adoption-statistics", "cat-insurance-statistics"],
};

export const petIndustry: StatArticle = {
  slug: "pet-industry-statistics",
  title: "Pet industry statistics",
  seoTitle: "Pet Industry Statistics 2026: Market Size and Spending",
  description: "The US pet industry reached $158 billion in 2025. Spending by category, forecasts to 2030, and how owners are changing what they buy, with sources.",
  answer: "Americans spent $158 billion on their pets in 2025, 3.7% more than in 2024. The industry is forecast to reach $165 billion in 2026 and about $198 billion by 2030.",
  ...D,
  dataYear: "2025 data, published 2026",
  keyStats: [
    "US pet industry spending was $158 billion in 2025, up from $152 billion.",
    "Pet food and treats: $68.3 billion, 43.2% of the total.",
    "Veterinary care and products: $41 billion, 25.9%.",
    "Services grew fastest, up 8% to $14.3 billion.",
    "Nearly 119 million households bought pet products, spending $773 on average.",
    "Forecast: $165 billion in 2026 and $197.9 billion in 2030.",
    "About two points of 2026's forecast 4.4% growth is inflation.",
    "Pet insurance premiums in the US reached about $5.7 billion.",
  ],
  sections: [
    {
      id: "size",
      h: "How big is the pet industry?",
      p: [
        "Total US pet industry spending reached $158 billion in 2025, according to the American Pet Products Association. That was 3.7% more than the $152 billion spent in 2024 [pfp].",
        "The spending rests on a large and stable base: 95 million households own a pet [appa], and nearly 119 million households bought pet products during the year, with an average annual value of $773 per buyer, up 2.9% [pfp].",
      ],
    },
    {
      id: "categories",
      h: "Pet spending by category",
      p: [
        "Food is the core of the industry. Pet food and treats accounted for $68.3 billion, about 43 cents of every dollar. Veterinary care and products followed at $41 billion [pfp].",
        "The smallest category grew fastest. Other services, a category that includes grooming and pet insurance alongside other non-veterinary services, rose 8% to $14.3 billion. Supplies, live animals and over-the-counter medicines rose 4.4%, and food and veterinary care each rose about 3% [pfp].",
      ],
      table: {
        caption: "US pet industry spending by category",
        head: ["Category", "2025", "Share", "Growth", "2026 forecast", "2030 forecast"],
        rows: [
          ["Pet food and treats", "$68.3bn", "43.2%", "+3%", "$69.7bn", "$78.4bn"],
          ["Veterinary care and products", "$41.0bn", "25.9%", "+3%", "$42.4bn", "$49.6bn"],
          ["Supplies, live animals, OTC medicine", "$34.4bn", "21.8%", "+4.4%", "$35.6bn", "$41.7bn"],
          ["Other services", "$14.3bn", "9.1%", "+8%", "$14.9bn", "$17.7bn"],
          ["Total", "$158bn", "100%", "+3.7%", "$165bn", "$197.9bn"],
        ],
      },
    },
    {
      id: "forecast",
      h: "Pet industry growth forecast",
      p: [
        "APPA projects $165 billion for 2026, growth of about 4.4%. Roughly two percentage points of that are expected to come from inflation [pfi2], so real growth is closer to 2.4%.",
        "For 2030 the forecast is $197.9 billion, revised up from the $192 billion projected a year earlier [pfp]. On those numbers the industry would add about $40 billion in five years, with food contributing about $10 billion of the increase and veterinary care about $8.6 billion. The increments are our arithmetic from APPA's category forecasts.",
      ],
    },
    {
      id: "behaviour",
      h: "How owners are changing what they buy",
      p: [
        "The headline growth hides a more careful consumer. About half of owners said their pet spending did not change in 2025, and 22% said they spent less [appa]. The share who said they spent more fell to 27% [gpi].",
        "Yet ownership itself is holding. 82% of owners said the economy had not affected their pet ownership, a four-year high [gpi]. People are keeping their pets and adjusting how they pay for them.",
        "The adjustments are visible in the dog data. Average treat spending fell about 11%. More owners buy dog food at supermarkets (32%, up 7%) and discount retailers (22%, up 22%). Half groom at home [dogreport].",
      ],
    },
    {
      id: "species",
      h: "Dogs versus cats",
      p: [
        "Dog and cat owners divide their budgets differently. For dog owners, veterinary care is the largest share at 31%, then products at 29%, food at 27% and services at 12% [dogpfi]. For cat owners, products lead at 39%, then food at 29%, veterinary care at 28% and services at 3% [gpi].",
        "Services are four times as large a share of a dog budget as of a cat budget.",
        "Beyond dogs and cats, about 9 million households keep freshwater fish, 6 million keep reptiles and 2 million keep horses [gpi].",
      ],
    },
    {
      id: "insurance",
      h: "Pet insurance within the industry",
      p: [
        "Pet health insurance is small next to food and veterinary care but is the fastest-growing part of the wider pet economy. US premiums reached about $5.7 billion in 2025, up 19.7%, with about 6.98 million pets insured [naphia]. Only 4.27% of US dogs and cats are covered [naphia].",
      ],
    },
  ],
  method: [APPA_METHOD, "Category totals are APPA's estimates of US retail spending. Insurance figures are from the North American Pet Health Insurance Association and are not part of APPA's total in the same form. Increments to 2030 and the inflation-adjusted growth rate are our own calculations.", "Trade coverage differs on one detail: some outlets report that the share of owners spending less rose to 32% in 2025. We use the figure in APPA's own release, 22%."],
  faqs: [
    { q: "How much is the US pet industry worth?", a: "$158 billion in 2025, according to APPA, up 3.7% from $152 billion in 2024." },
    { q: "What is the largest part of the pet industry?", a: "Pet food and treats, at $68.3 billion or 43.2% of spending, followed by veterinary care and products at $41 billion." },
    { q: "How fast is the pet industry growing?", a: "It grew 3.7% in 2025 and is forecast to grow about 4.4% in 2026, of which roughly two percentage points are inflation." },
    { q: "How big will the pet industry be in 2030?", a: "APPA forecasts $197.9 billion in US spending by 2030." },
  ],
  sources: [SRC.appa, SRC.pfp, SRC.pfi2, SRC.gpi, SRC.dogreport, SRC.dogpfi, SRC.naphia],
  related: ["pet-ownership-statistics", "pet-insurance-statistics", "dog-ownership-statistics"],
};

export const byGeneration: StatArticle = {
  slug: "pet-ownership-by-generation",
  title: "Pet ownership by generation",
  seoTitle: "Pet Ownership by Generation 2026: Gen Z, Millennials, Gen X",
  description: "Millennials are 30% of US pet owners, Gen X 28%, Boomers 22% and Gen Z 21%. How each generation's pet ownership and spending is changing, with sources.",
  answer: "Millennials are the largest group of US pet owners at 30%, followed by Gen X at 28%, Baby Boomers at 22% and Gen Z at 21%. Gen X grew fastest in 2025, and Gen Z is driving the growth in cats.",
  ...D,
  dataYear: "2025 data, published 2026",
  keyStats: [
    "Millennials: 30% of pet owners, unchanged from 2024.",
    "Gen X: 28%, up from 25%, with ownership growing 12% in a year.",
    "Baby Boomers: 22%, down from 25%.",
    "Gen Z: 21%, up from 20%.",
    "Cat ownership grew 15% among Gen Z and 10% among Millennials.",
    "Gen Z makes up 22% of cat owners; Gen Z male cat ownership rose 27%.",
    "Gen Z dog owners buying 11 or more treat packages a year rose 56%.",
  ],
  sections: [
    {
      id: "shares",
      h: "Which generation owns the most pets?",
      p: [
        "Millennials, at 30% of all US pet owners, a share that held steady in 2025 [pfp]. Gen X is close behind at 28%. Baby Boomers account for 22% and Gen Z for 21% [pfp].",
        "The movement in a single year was notable. Gen X gained three points and Boomers lost three, so Gen X overtook Boomers as the second-largest group [pfp].",
      ],
      table: {
        caption: "Share of US pet owners by generation",
        head: ["Generation", "2024", "2025", "Change"],
        rows: [["Millennials", "30%", "30%", "none"], ["Gen X", "25%", "28%", "+3 points"], ["Baby Boomers", "25%", "22%", "-3 points"], ["Gen Z", "20%", "21%", "+1 point"]],
      },
    },
    {
      id: "gen-x",
      h: "Gen X: the unexpected growth story",
      p: [
        "Pet ownership among Gen X grew 12% in 2025. Dog ownership in the generation rose 12% and cat ownership 8% [appa].",
        "The growth reached well beyond dogs and cats. Among Gen X, bird ownership rose 25%, reptile ownership 20% and freshwater fish ownership 17% [appa]. APPA reads this as evidence that growth is broadening beyond the youngest owners [appa].",
        "Gen X is roughly the 45-to-60 age group, which makes it easy to overlook in a market that mostly talks about Millennials and Gen Z.",
      ],
    },
    {
      id: "gen-z",
      h: "Gen Z: driving the growth in cats",
      p: [
        "Gen Z is the smallest group of owners but the one changing fastest. Cat ownership among Gen Z grew 15% in 2025 [gpi]. Gen Z now makes up 22% of all cat owners, a share that rose 10% in a year [catreport].",
        "Young men are a large part of it: cat ownership among Gen Z men rose 27% [catreport]. Gen Z owners are also increasingly likely to keep several cats, with ownership of three or more up 14% [catreport].",
        "On dogs, Gen Z behaves differently from the average owner. While average treat spending fell, the number of Gen Z owners buying 11 or more treat packages a year rose 56%, and their purchases of chews rose 16% [dogpfi]. Nearly half of Gen Z cat owners buy cat food at supermarkets [catreport].",
      ],
    },
    {
      id: "millennials",
      h: "Millennials: still the core",
      p: [
        "Millennials remain the centre of the market. Their share of owners is flat at 30% [pfp], but they are still adding pets: cat ownership among Millennials grew 10% in 2025, and dog ownership among Gen Z and Millennials together grew 7% [gpi].",
        "Because Millennials are the largest group and are in their peak household-forming years, most products and services for pet owners are designed around them.",
      ],
    },
    {
      id: "boomers",
      h: "Baby Boomers: a shrinking share",
      p: [
        "Boomers fell from 25% of owners to 22% in a year [pfp]. A falling share is not the same as Boomers giving up pets in large numbers; much of the change reflects younger generations adding pets faster. But it does mean the average pet owner is getting younger.",
      ],
    },
    {
      id: "meaning",
      h: "What this means",
      p: ["Three practical readings of the data:"],
      list: [
        "Cats are the growth category among under-45s. Anything built for young owners should treat cats as equal to dogs.",
        "Gen X is adding pets of every kind and is easy to overlook.",
        "Younger owners spend differently, not necessarily less: more treats and chews, more supermarket shopping.",
      ],
    },
  ],
  method: [APPA_METHOD, "Generational shares are shares of pet owners, not the share of each generation that owns a pet. Growth rates are year-over-year changes reported by APPA or by trade coverage of its reports.", SURVEY_CAVEAT],
  faqs: [
    { q: "What generation owns the most pets?", a: "Millennials, at 30% of US pet owners in 2025. Gen X is second at 28%." },
    { q: "What percentage of pet owners are Gen Z?", a: "21% in 2025, up from 20%. Gen Z makes up 22% of cat owners." },
    { q: "Which generation's pet ownership is growing fastest?", a: "Gen X grew fastest overall in 2025, up 12%. For cats specifically, Gen Z grew fastest, up 15%." },
  ],
  sources: [SRC.appa, SRC.pfp, SRC.gpi, SRC.catreport, SRC.dogpfi],
  related: ["pet-ownership-statistics", "cat-ownership-statistics", "dog-ownership-statistics"],
};
