import type { StatArticle } from "./types";

export const petOwnership: StatArticle = {
  slug: "pet-ownership-statistics",
  title: "Pet ownership statistics",
  seoTitle: "Pet Ownership Statistics 2026: US Households With Pets",
  description: "95 million US households own a pet. Dog and cat ownership by household, generation and year, plus the $158 billion Americans spend on pets, with sources.",
  answer: "About 95 million US households, or 71%, owned at least one pet in 2025. Dogs live in 53% of households (71 million) and cats in 39% (53 million), and Americans spent $158 billion on their pets that year.",
  published: "2026-12-11",
  updated: "2026-12-11",
  dataYear: "2025 data, published 2026",
  keyStats: [
    "95 million US households owned at least one pet in 2025, about 71% of all households.",
    "71 million households (53%) own a dog, up from 68 million (51%) in 2024.",
    "53 million households (39%) own a cat, up from 49 million (37%) in 2024.",
    "65% of pet-owning households have more than one pet, up from 63%.",
    "Americans spent $158 billion on pets in 2025, 3.7% more than in 2024.",
    "Pet food and treats took $68.3 billion of that, or 43 cents of every dollar.",
    "Millennials are the largest group of pet owners at 30%, with Gen X close behind at 28%.",
    "Spending is forecast to reach $165 billion in 2026 and about $198 billion by 2030.",
  ],
  sections: [
    {
      id: "households",
      h: "How many US households own a pet?",
      p: [
        "The American Pet Products Association (APPA), the trade body that has surveyed pet owners since 1988, puts the figure at 95 million US households for 2025 [appa]. That is roughly 71% of all households, a share that did not move from the year before [pfp]. Put another way, more than 187 million American adults live in a home with at least one animal [pfp].",
        "You will sometimes see 94 million quoted for the same year. Both numbers come from the same survey; the difference is rounding between APPA's own release and trade coverage of it. Either way, the headline is that overall ownership is flat while the mix of animals inside those homes is changing.",
        "The change is toward more animals per home. Nearly two in three pet-owning households (65%) now keep more than one pet, up from 63% a year earlier [pfp]. So the number of pets is growing faster than the number of pet-owning households.",
      ],
    },
    {
      id: "dogs",
      h: "Dog ownership statistics",
      p: [
        "Dogs are the most widely owned pet in the United States. In 2025, 53% of households had at least one, which works out to about 71 million homes [appa]. A year earlier it was 51% and about 68 million, so roughly 4 million households added a dog in twelve months [appa].",
        "That growth follows an unusually bumpy few years. Dog ownership jumped during the pandemic, reaching 54% of households in 2020, then fell back to 44% in 2023 before recovering to 51% in 2024 and 53% in 2025 [gpi]. Going back further, 39% of households owned a dog in 2010 [pfi]. The long-run direction is clearly up, but the path has not been smooth, which is worth remembering when a single year's change makes headlines.",
        "More owners does not mean more spending per owner. APPA's 2026 Dog Report describes per-household spending as flat, with owners trading down on some purchases and doing more at home [dogreport]. One example: 46% of dog owners now own dental care products, a sign that routine care is moving from the clinic and the groomer into the house [dogreport].",
      ],
      table: {
        caption: "Share of US households that own a dog",
        head: ["Year", "Households with a dog", "Source"],
        rows: [
          ["2010", "39%", "APPA via Petfood Industry"],
          ["2020", "54%", "APPA via GlobalPETS"],
          ["2023", "44%", "APPA via GlobalPETS"],
          ["2024", "51% (about 68 million)", "APPA"],
          ["2025", "53% (about 71 million)", "APPA"],
        ],
      },
    },
    {
      id: "cats",
      h: "Cat ownership statistics",
      p: [
        "Cats are in 39% of US households, about 53 million homes, up from 37% and 49 million in 2024 [appa]. That is a 5% rise in a year, and it came on top of a 23% surge the year before, the largest APPA has recorded for cats [catreport].",
        "Younger adults are behind most of it. APPA attributes the growth mainly to Gen Z and Millennial households [appa], and its 2026 Cat Report also points to a rising share of male cat owners [catreport].",
        "Cat households are also getting fuller. Homes with two cats rose 7% in a year and are up 16% since 2018. Homes with three or more cats also rose 7% in a year, and are up 45% since 2018 [catreport]. For anyone planning services around cat owners, the multi-cat home is now the fast-growing segment.",
      ],
    },
    {
      id: "population",
      h: "How many dogs and cats are there in the US?",
      p: [
        "Household counts tell you how many homes have a pet, not how many pets there are. For the animal count, the pet insurance industry's benchmark report uses a US population of 163.6 million dogs and cats: 87.3 million dogs and 76.3 million cats [naphia].",
        "Set against the household figures above, that implies an average of about 1.2 dogs per dog-owning household and about 1.4 cats per cat-owning household. Those averages are our own arithmetic from two different sources, so treat them as a rough guide. They do fit the survey finding that multi-cat homes are common and growing.",
        "The same report puts Canada's population at 17.3 million dogs and cats, made up of 8.4 million dogs and 8.9 million cats [naphia]. Canada is one of the few large markets where cats outnumber dogs.",
      ],
    },
    {
      id: "generations",
      h: "Pet ownership by generation",
      p: [
        "Millennials remain the single largest group of pet owners at 30%, unchanged from 2024 [pfp]. The more interesting movement is around them. Gen X rose from 25% to 28% of owners, Gen Z edged up from 20% to 21%, and Baby Boomers fell from 25% to 22% [pfp].",
        "Gen X was the surprise of the 2025 survey. Ownership in that generation grew 12% in a year. Within it, dog ownership rose 12% and cat ownership 8%, and the growth reached smaller species too: birds up 25%, reptiles up 20% and freshwater fish up 17% [appa]. APPA reads this as growth broadening beyond the youngest owners [appa].",
        "The practical point for anyone building products for pet owners: under-45s drive cat growth, but the 45-to-60 bracket is adding pets of every kind and tends to have more settled housing and income.",
      ],
      table: {
        caption: "Share of US pet owners by generation",
        head: ["Generation", "2024", "2025"],
        rows: [
          ["Millennials", "30%", "30%"],
          ["Gen X", "25%", "28%"],
          ["Baby Boomers", "25%", "22%"],
          ["Gen Z", "20%", "21%"],
        ],
      },
    },
    {
      id: "spending",
      h: "How much do Americans spend on pets?",
      p: [
        "Total US pet industry spending reached $158 billion in 2025, up 3.7% from $152 billion in 2024 [pfp]. Food and treats are the largest category by a wide margin, followed by veterinary care.",
        "Services such as boarding, grooming, training, sitting and walking are the smallest category but grew fastest, at 8% [pfp]. Supplies, live animals and over-the-counter medicines grew 4.4%, while food and vet care each grew about 3% [pfp].",
        "Nearly 119 million households bought pet products during the year, more than the number that own a pet, since people also buy for animals that are not theirs. The average buyer spent $773, up 2.9% [pfp].",
      ],
      table: {
        caption: "US pet industry spending by category, 2025",
        head: ["Category", "2025 spending", "Share of total", "Growth", "2026 forecast"],
        rows: [
          ["Pet food and treats", "$68.3 billion", "43.2%", "+3%", "$69.7 billion"],
          ["Veterinary care and products", "$41.0 billion", "25.9%", "+3%", "$42.4 billion"],
          ["Supplies, live animals and OTC medicine", "$34.4 billion", "21.8%", "+4.4%", "$35.6 billion"],
          ["Other services", "$14.3 billion", "9.1%", "+8%", "$14.9 billion"],
          ["Total", "$158 billion", "100%", "+3.7%", "$165 billion"],
        ],
      },
    },
    {
      id: "budgets",
      h: "Are owners cutting back?",
      p: [
        "Some are. In 2025, 22% of pet owners said they spent less on their pets than the year before, a 10% increase in that group compared with 2024. About half said their spending had not changed [appa].",
        "The cutbacks are selective. Ownership is not falling, and APPA describes pets as remaining essential even as household budgets tighten [appa]. What the dog data shows is owners choosing where to economise: more value-priced purchases, more care done at home, fewer discretionary services [dogreport].",
        "This matters for reading the growth figures. Of the roughly 4.4% growth forecast for 2026, about two percentage points are expected to come from inflation rather than from people buying more [pfi2]. Real growth is positive but modest.",
      ],
    },
    {
      id: "reading",
      h: "How to read pet ownership figures",
      p: [
        "Ownership statistics are easy to misquote, because several different things get called the number of pets. These distinctions clear up most of the confusion.",
      ],
      list: [
        "Households versus animals. 71 million households own a dog, but there are about 87 million dogs, because many homes have more than one. Always check which of the two a figure is counting.",
        "Share of households versus share of owners. 53% of all households own a dog. Among pet-owning households the share is higher, because the base is smaller. The two percentages are often confused.",
        "Overlap. Dog households (71 million) and cat households (53 million) add up to more than the 95 million pet-owning households, because many homes have both. You cannot add species together to get a total.",
        "Survey versus census. Nobody counts pets directly. These are estimates from a consumer survey scaled up to the national population, so a change of a point or two between years can be sampling noise as much as a real shift.",
        "Survey year versus report year. The 2026 reports describe 2025. Figures labelled with either year usually refer to the same data.",
        "Spending totals versus spending per pet. The $158 billion total grows when prices rise and when there are more pets, even if each owner spends the same. Per-household figures are the better measure of how owners are behaving.",
        "Industry source. APPA represents pet product companies. Its survey is long-running and widely used, but independent surveys with different methods tend to report somewhat lower ownership.",
      ],
    },
    {
      id: "forecast",
      h: "Where is pet ownership heading?",
      p: [
        "APPA forecasts total spending of $165 billion in 2026 and $197.9 billion by 2030. The 2030 figure was revised up from the $192 billion it forecast a year earlier [pfp]. By 2030 food and treats are projected at $78.4 billion, veterinary care at $49.6 billion, supplies at $41.7 billion and services at $17.7 billion [pfp].",
        "On ownership itself, forecasters are more cautious. Earlier APPA projections expected the number of pet-owning households to rise only slowly through 2030 [pfi]. The 2025 results came in ahead of that for both dogs and cats, which is a reminder that survey-based ownership figures can move by several points in a single year.",
        "Three trends look durable across the sources: more pets per household, faster growth in cats than in dogs, and spending that grows a little faster than inflation while owners become more deliberate about where the money goes.",
      ],
    },
  ],
  method: [
    "Ownership and spending figures come from the American Pet Products Association's 2026 State of the Industry Report and its 2026 Dog and Cat Reports, which draw on APPA's 2025 National Pet Owners Survey. Where we could not read a figure in APPA's own release, we took it from trade press reporting on the same report and say so in the source list.",
    "Pet population figures come from the North American Pet Health Insurance Association's 2026 State of the Industry Report. Averages of pets per household are our own calculation from those two sources and are approximate.",
    "APPA is an industry association, and its ownership figures come from a survey of consumers rather than a census. Other surveys, such as those run by veterinary bodies, use different methods and often report lower ownership rates. Compare figures from the same source across years rather than mixing sources.",
  ],
  faqs: [
    { q: "What percentage of US households own a pet?", a: "About 71%, or 95 million households, according to APPA's 2025 National Pet Owners Survey. The share was unchanged from 2024." },
    { q: "How many US households own a dog?", a: "About 71 million, or 53% of households, in 2025. That is up from about 68 million (51%) in 2024." },
    { q: "How many US households own a cat?", a: "About 53 million, or 39% of households, in 2025, up from about 49 million (37%) in 2024." },
    { q: "Are there more dogs or cats in the US?", a: "More dogs. The insurance industry's benchmark report counts 87.3 million dogs and 76.3 million cats. Dogs are also in more households: 53% against 39%." },
    { q: "Which generation owns the most pets?", a: "Millennials, at 30% of pet owners. Gen X is second at 28% and was the fastest-growing group in 2025, followed by Baby Boomers at 22% and Gen Z at 21%." },
    { q: "How much do Americans spend on pets each year?", a: "$158 billion in 2025, according to APPA, with $68.3 billion going on food and treats and $41 billion on veterinary care. APPA forecasts $165 billion for 2026." },
  ],
  sources: [
    { id: "appa", name: "American Pet Products Association: US pet industry reaches $158 billion in 2025 (press release, March 26, 2026)", url: "https://americanpetproducts.org/news/u.s.-pet-industry-reaches-158-billion-in-2025-poised-for-continued-growth-in-2026" },
    { id: "pfp", name: "Pet Food Processing: US pet food and treats generate $68.3 billion in sales (coverage of APPA's 2026 State of the Industry Report)", url: "https://www.petfoodprocessing.net/articles/20315-us-pet-food-treats-generate-683-billion-in-sales" },
    { id: "dogreport", name: "American Pet Products Association: 2026 Dog Report announcement (July 22, 2026)", url: "https://americanpetproducts.org/news/americas-dog-owners-are-becoming-smarter-spenders" },
    { id: "catreport", name: "Petfood Industry: Cat ownership grows to 53 million US households (coverage of APPA's 2026 Cat Report)", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15834866/report-cat-ownership-grows-to-53-million-us-households" },
    { id: "gpi", name: "GlobalPETS: 2010–2025, US pet ownership shifts after 15 years of steady growth", url: "https://globalpetindustry.com/news/2010-2025-us-pet-ownership-shifts-after-15-years-of-steady-growth/" },
    { id: "pfi", name: "Petfood Industry: US pet ownership steady since 2010", url: "https://www.petfoodindustry.com/pet-ownership-statistics/article/15667449/us-pet-ownership-steady-since-2010-cat-may-rise-dog-fall" },
    { id: "pfi2", name: "Petfood Industry: US pet industry hits $158 billion in 2025", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15825309/us-pet-industry-hits-158-billion-in-2025" },
    { id: "naphia", name: "North American Pet Health Insurance Association: 2026 State of the Industry Report highlights", url: "https://naphia.org/wp-content/uploads/2026/06/NAPHIA_SOI2026_Report_HIGHLIGHTS_26-06-24.pdf" },
  ],
  related: ["dog-ownership-statistics", "cat-ownership-statistics", "pet-ownership-by-generation", "pet-industry-statistics"],
};
