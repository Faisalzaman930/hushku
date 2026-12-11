import type { StatArticle } from "./types";

const D = { published: "2026-12-11", updated: "2026-12-11" };

export const dogBite: StatArticle = {
  slug: "dog-bite-statistics",
  title: "Dog bite statistics",
  seoTitle: "Dog Bite Statistics 2026: Insurance Claims & Costs by State",
  description: "US insurers paid $1.86 billion on 28,450 dog-related injury claims in 2025, an average of $65,450 each. Ten-year trend and state figures, with sources.",
  answer: "US homeowners insurers paid $1.86 billion for dog bites and other dog-related injuries in 2025, across 28,450 claims. The average claim cost $65,450.",
  ...D,
  dataYear: "2025 data, published 2026",
  keyStats: [
    "28,450 dog-related injury claims were filed with US homeowners insurers in 2025.",
    "That was 25.6% more than the 22,658 claims in 2024.",
    "Insurers paid $1.86 billion, up 18.6% from $1.57 billion.",
    "The average claim cost $65,450, down 5.5% from $69,272.",
    "California had the most claims, 2,830; Florida was second with 2,347.",
    "New York had the highest average cost per claim, $92,154.",
    "The number of claims has risen 57% in a decade.",
  ],
  sections: [
    {
      id: "claims",
      h: "How many dog bite claims are there each year?",
      p: [
        "Homeowners insurers in the United States received 28,450 dog bite and dog-related injury claims in 2025, according to the Insurance Information Institute (Triple-I) and State Farm [iii]. That is about 78 claims a day, by our arithmetic.",
        "The count rose 25.6% in a single year, from 22,658 in 2024 [iii], and is up 57% over the past decade [inn]. The year before had also seen a sharp rise, of nearly 19% [bw].",
        "These figures count insurance claims, not bites. Most bites never lead to a claim, and the category also includes injuries where a dog knocks someone over. They are still the most consistent national measure available, because they are compiled the same way each year.",
      ],
    },
    {
      id: "cost",
      h: "How much do dog bite claims cost?",
      p: [
        "Insurers paid $1.862 billion in 2025, 18.6% more than in 2024 [iii] [inn]. The average cost per claim was $65,450 [iii].",
        "The average fell 5.5% from $69,272 [iii]. Total cost still rose because there were so many more claims.",
        "The longer trend is steeply upward. The average claim cost $49,025 in 2021 and $64,555 in 2022 [ij]. Total payouts were $602 million in 2016 [iii], so the annual bill has roughly tripled in nine years.",
      ],
      table: {
        caption: "Dog-related injury claims paid by US homeowners insurers",
        head: ["Year", "Number of claims", "Total paid", "Average per claim"],
        rows: [
          ["2016", "18,123", "$602 million", "about $33,200 (our calculation)"],
          ["2021", "", "$882 million", "$49,025"],
          ["2022", "", "$1.13 billion", "$64,555"],
          ["2023", "", "", "$58,545"],
          ["2024", "22,658", "$1.57 billion", "$69,272"],
          ["2025", "28,450", "$1.86 billion", "$65,450"],
        ],
      },
    },
    {
      id: "states",
      h: "Dog bite claims by state",
      p: [
        "California has the most claims of any state, 2,830 in 2025, up from 2,417 the year before. Florida is second with 2,347 [iii]. Both states had more than 2,000 claims [inn].",
        "The most expensive claims are in the Northeast. New York had the highest average cost per claim at $92,154, followed by Connecticut at $87,751 and then California [iii] [inn].",
        "State totals tend to follow population, and average costs differ with local medical prices and liability law.",
      ],
    },
    {
      id: "why",
      h: "Why the cost keeps rising",
      p: [
        "The average claim has risen far faster than general inflation: it was up 86% in the decade to 2024 [ij2]. Commentary on the data points to higher medical costs, larger settlements and more litigation.",
        "Dog numbers have grown too. About 71 million US households now own a dog, up from 68 million a year earlier, which means more dogs in more homes and public places.",
      ],
    },
    {
      id: "owners",
      h: "What this means for dog owners",
      p: ["A few practical points follow from the figures:"],
      list: [
        "Check your policy. Dog bite liability is usually covered by homeowners or renters insurance, but limits and exclusions vary, and some insurers restrict certain breeds.",
        "Compare your liability limit with the average claim of $65,450, and with the $90,000 averages seen in the most expensive states.",
        "Training, socialisation and supervising dogs around children and visitors are the standard ways to reduce the risk.",
      ],
    },
  ],
  method: [
    "Figures are from the annual analysis of homeowners insurance claims by the Insurance Information Institute (Triple-I) and State Farm. They cover dog bites and other dog-related injuries paid under homeowners liability cover.",
    "The 2016 average and the daily figure are our own calculations. Blank cells in the table are years or values we could not confirm from the sources listed.",
    "These are insurance claims, not a count of bites or of injuries treated in hospital.",
  ],
  faqs: [
    { q: "How many dog bite claims are filed each year in the US?", a: "28,450 in 2025, according to the Insurance Information Institute and State Farm, up from 22,658 in 2024." },
    { q: "What is the average dog bite claim?", a: "$65,450 in 2025, down 5.5% from $69,272 in 2024." },
    { q: "Which state has the most dog bite claims?", a: "California, with 2,830 claims in 2025, followed by Florida with 2,347." },
    { q: "Which state has the most expensive dog bite claims?", a: "New York, where the average claim cost $92,154 in 2025, followed by Connecticut at $87,751." },
  ],
  sources: [
    { id: "iii", name: "Insurance Information Institute: Spotlight on dog bite liability (2025 claims data)", url: "https://www.iii.org/node/32345" },
    { id: "inn", name: "Triple-I via InsuranceNewsNet: Dog-related injury claims on the rise in 2025", url: "https://insurancenewsnet.com/oarticle/dog-related-injury-claims-on-the-rise-in-2025" },
    { id: "bw", name: "Triple-I and State Farm: US dog-related injury claim payouts hit $1.57 billion in 2024 (press release)", url: "https://www.businesswire.com/news/home/20250416225313/en" },
    { id: "ij", name: "Insurance Journal: dog-related injury claims in 2022", url: "https://www.insurancejournal.com/magazines/mag-features/2023/05/08/718359.htm" },
    { id: "ij2", name: "Insurance Journal: Dog bite claims soar in frequency and cost (2024 data)", url: "https://www.insurancejournal.com/magazines/mag-features/2025/05/19/823741.htm" },
  ],
  related: ["dog-ownership-statistics", "pet-insurance-statistics", "dog-breed-popularity-statistics"],
};

export const petObesity: StatArticle = {
  slug: "pet-obesity-statistics",
  title: "Pet obesity statistics",
  seoTitle: "Pet Obesity Statistics 2026: Overweight Dogs and Cats",
  description: "59% of US dogs and 61% of cats are overweight or have obesity, according to veterinary assessments. Trends, body condition breakdown and what owners think.",
  answer: "About 59% of dogs and 61% of cats in the US are overweight or have obesity, according to the most recent veterinary-assessed survey by the Association for Pet Obesity Prevention.",
  ...D,
  dataYear: "2022 prevalence survey; 2024 owner survey",
  keyStats: [
    "59% of US dogs are overweight or have obesity.",
    "61% of US cats are overweight or have obesity.",
    "22% of dogs and 33% of cats are in the obesity range.",
    "Only 40% of dogs and 38% of cats are at an ideal body condition.",
    "In 2024, 35% of dog owners and 33% of cat owners described their own pet as overweight.",
    "Only about 1 in 4 dog owners say their pet reached and kept a healthy weight.",
  ],
  sections: [
    {
      id: "prevalence",
      h: "What percentage of pets are overweight?",
      p: [
        "In the Association for Pet Obesity Prevention's most recent clinic-based survey, veterinary professionals classified 59% of dogs and 61% of cats as overweight or having obesity [apop22].",
        "The survey uses the nine-point body condition score that vets use in practice. Scores of 6 and 7 count as overweight and 8 and 9 as obesity [apop22]. APOP has described clinical obesity as 30% above ideal weight [avma].",
      ],
      table: {
        caption: "Body condition of US dogs and cats, veterinary-assessed, 2022",
        head: ["Category", "Dogs", "Cats"],
        rows: [["Thin", "under 1%", "under 2%"], ["Ideal", "40%", "38%"], ["Overweight", "37%", "28%"], ["Obesity", "22%", "33%"], ["Overweight or obesity", "59%", "61%"]],
      },
    },
    {
      id: "cats",
      h: "Cats are more likely to have obesity",
      p: [
        "The totals for dogs and cats are similar, but the mix differs. A third of cats, 33%, fall in the obesity range, compared with 22% of dogs. Dogs are more likely to be in the milder overweight category, 37% against 28% [apop22].",
      ],
    },
    {
      id: "trend",
      h: "Is pet obesity getting worse?",
      p: [
        "Slowly, yes. For dogs the share rose from 56% in 2017 and 2018 to 59% in 2022. For cats it edged up from 60% to 61% [apop22] [apop17].",
        "Earlier surveys used a five-point scale and are not directly comparable, but they tell the same story: 54% of dogs and 58% of cats in 2015 [avma].",
      ],
      table: {
        caption: "Share of pets overweight or with obesity",
        head: ["Year", "Dogs", "Cats"],
        rows: [["2015", "54%", "58%"], ["2017", "56%", "60%"], ["2018", "56%", "60%"], ["2022", "59%", "61%"]],
      },
    },
    {
      id: "owners",
      h: "What owners think",
      p: [
        "Owners consistently see less excess weight than vets do. In APOP's 2024 opinion survey, 35% of dog owners and 33% of cat owners described their pet as overweight or having obesity [apop24]. That is well below the vet-assessed figures of 59% and 61%.",
        "The gap is narrowing. A year earlier only 17% of dog owners and 28% of cat owners said the same [apop24]. Awareness of body condition scoring remains low among owners [apop24].",
        "Weight loss is hard to sustain. In a more recent APOP survey, only one in four dog owners and fewer than one in five cat owners said their pet had reached and maintained a healthy body condition [apopnew].",
      ],
    },
    {
      id: "check",
      h: "How to check your own pet",
      p: ["You do not need scales to get a first impression. Vets look for three things:"],
      list: [
        "Ribs: you should be able to feel them easily under a thin layer of fat.",
        "Waist: seen from above, there should be a visible waist behind the ribs.",
        "Tuck: seen from the side, the belly should rise from the chest to the hind legs.",
      ],
    },
  ],
  method: [
    "Prevalence figures are from the Association for Pet Obesity Prevention's clinic-based surveys, in which veterinary professionals assess pets seen in practice. The most recent published prevalence survey is 2022. Because the pets are those visiting a clinic, the sample is not a random sample of all pets.",
    "Owner-perception figures are from APOP's 2024 Pet Obesity and Nutrition Opinion Survey of 581 respondents, a separate survey with a different method.",
  ],
  faqs: [
    { q: "What percentage of dogs are overweight?", a: "59% of US dogs were overweight or had obesity in the most recent veterinary-assessed survey (2022): 37% overweight and 22% with obesity." },
    { q: "What percentage of cats are overweight?", a: "61% of US cats: 28% overweight and 33% with obesity." },
    { q: "Is pet obesity increasing?", a: "Gradually. The share of overweight dogs rose from 56% in 2017 to 59% in 2022, and for cats from 60% to 61%." },
    { q: "Do owners know their pet is overweight?", a: "Often not. In 2024 about a third of owners described their pet as overweight, compared with about six in ten pets assessed that way by vets." },
  ],
  sources: [
    { id: "apop22", name: "Association for Pet Obesity Prevention: 2022 US Pet Obesity Prevalence Survey", url: "https://www.petobesityprevention.org/2022" },
    { id: "apop17", name: "Association for Pet Obesity Prevention: 2017 prevalence survey", url: "https://petobesityprevention.org/2017" },
    { id: "apop24", name: "Association for Pet Obesity Prevention: 2024 Pet Obesity and Nutrition Opinion Survey", url: "https://www.petobesityprevention.org/2024" },
    { id: "apopnew", name: "Association for Pet Obesity Prevention: survey on reaching and maintaining a healthy body condition", url: "https://www.petobesityprevention.org/articlesandnews/dzjvowbhdnq9ec6mkkmq9s39sim0ax" },
    { id: "avma", name: "AVMA: Over half of pet dogs and cats were overweight in 2015", url: "https://www.avma.org/javma-news/2016-06-15/study-over-half-pet-dogs-and-cats-were-overweight-2015" },
  ],
  related: ["pet-ownership-statistics", "pet-insurance-statistics", "cost-of-owning-a-pet-statistics"],
};

export const breedPopularity: StatArticle = {
  slug: "dog-breed-popularity-statistics",
  title: "Dog breed popularity statistics",
  seoTitle: "Most Popular Dog Breeds 2026: AKC Rankings and Trends",
  description: "The French Bulldog is America's most popular breed for the fourth year. The AKC top 10, the biggest climbers and fallers, and the rarest breeds.",
  answer: "The French Bulldog is the most popular dog breed in the United States for the fourth year running, according to the American Kennel Club's registration rankings for 2025. The Labrador Retriever is second and the Golden Retriever third.",
  ...D,
  dataYear: "2025 registrations, published March 2026",
  keyStats: [
    "No. 1: French Bulldog, for the fourth consecutive year.",
    "The Labrador Retriever held the top spot for 31 years before 2022.",
    "The Dachshund rose to No. 5, overtaking the Poodle.",
    "202 breeds are ranked.",
    "Biggest climber: the Wirehaired Vizsla, up 29 places.",
    "Rarest: the Norwegian Lundehund, ranked 202nd.",
  ],
  sections: [
    {
      id: "top-10",
      h: "The 10 most popular dog breeds",
      p: [
        "The American Kennel Club ranks breeds each year by the number of dogs registered with it. The 2025 rankings, released in March 2026, put the French Bulldog first again [akc].",
        "The top four did not change. The one move in the top five was the Dachshund rising from sixth to fifth, pushing the Poodle to sixth [akc]. The German Shorthaired Pointer and the Bulldog swapped ninth and tenth.",
      ],
      table: {
        caption: "AKC most popular breeds, 2025",
        head: ["Rank", "Breed", "2024 rank"],
        rows: [[1, "French Bulldog", 1], [2, "Labrador Retriever", 2], [3, "Golden Retriever", 3], [4, "German Shepherd Dog", 4], [5, "Dachshund", 6], [6, "Poodle", 5], [7, "Beagle", 7], [8, "Rottweiler", 8], [9, "German Shorthaired Pointer", 10], [10, "Bulldog", 9]],
      },
    },
    {
      id: "frenchie",
      h: "The rise of the French Bulldog",
      p: [
        "The French Bulldog ranked 14th in 2012. By 2021 it was second, and in 2022 it overtook the Labrador Retriever, ending the Labrador's 31-year run at number one. It has held the top spot for four years, 2022 to 2025 [akc].",
        "The AKC attributes the rise to the breed's small size and adaptability to city and apartment living [akc]. Its popularity is also debated: the breed's flat face is associated with breathing problems, and the AKC's own president has cautioned that popularity does not make it the right dog for everyone [aol].",
      ],
    },
    {
      id: "movers",
      h: "Biggest climbers and fallers",
      p: [
        "Lower down the list, positions move a lot from year to year because the numbers of dogs involved are small. The Wirehaired Vizsla was the biggest climber of 2025, up 29 places from 159th to 130th. The Bergamasco Sheepdog and the American Hairless Terrier each rose 17 places [akc].",
        "Among the fallers, the Briard and the Black Russian Terrier each dropped 27 places, and the Kerry Blue Terrier fell 20, from 135th to 155th [akc].",
      ],
    },
    {
      id: "rare",
      h: "The rarest breeds",
      p: [
        "At the other end of the rankings are the Norwegian Lundehund at 202nd, the Sloughi at 201st and the Grand Basset Griffon Vendéen at 200th [akc].",
        "New breeds enter near the bottom. The Danish-Swedish Farmdog, recognised in January 2025, debuted at 170th. Three more breeds were recognised in January 2026 and will appear in next year's rankings: the Russian Tsvetnaya Bolonka, the Teddy Roosevelt Terrier and the Basset Fauve de Bretagne [akc].",
      ],
    },
    {
      id: "limits",
      h: "What the rankings do and do not show",
      p: [
        "AKC rankings count purebred dogs registered with one organisation. They do not count mixed-breed dogs, which make up a large share of American pets, or purebred dogs whose owners never register them.",
        "The AKC publishes rank order only, not the number of registrations behind each rank, so the list shows which breeds are more popular but not by how much.",
      ],
    },
  ],
  method: [
    "Rankings are the American Kennel Club's 2025 registration statistics, published in March 2026. The AKC has recognised 205 breeds, of which 202 appear in the 2025 rankings.",
    "The AKC's article describes the Greyhound as one of the year's biggest fallers while also giving ranks that would be a rise, so we have left the Greyhound out.",
  ],
  faqs: [
    { q: "What is the most popular dog breed in America?", a: "The French Bulldog, for the fourth year in a row, according to the AKC's 2025 registration rankings." },
    { q: "What are the top 5 dog breeds?", a: "French Bulldog, Labrador Retriever, Golden Retriever, German Shepherd Dog and Dachshund." },
    { q: "When did the French Bulldog overtake the Labrador?", a: "In 2022, ending the Labrador Retriever's 31 years at number one." },
    { q: "What is the rarest AKC breed?", a: "The Norwegian Lundehund ranked last, 202nd, in 2025." },
  ],
  sources: [
    { id: "akc", name: "American Kennel Club: Most popular dog breeds of 2025", url: "https://www.akc.org/expert-advice/news/most-popular-dog-breeds-2025/" },
    { id: "aol", name: "AOL: Dachshund jumps to fifth place in AKC's 2025 rankings (AKC president's statement)", url: "https://www.aol.com/articles/dachshund-surprises-jumping-5th-place-005000850.html" },
  ],
  related: ["dog-ownership-statistics", "dog-bite-statistics", "dog-adoption-statistics"],
};

export const petPoisoning: StatArticle = {
  slug: "pet-poisoning-statistics",
  title: "Pet poisoning statistics",
  seoTitle: "Pet Poisoning Statistics 2026: Top 10 Toxins for Dogs & Cats",
  description: "ASPCA Poison Control handled more than 376,000 toxic exposures in 2025. Human medicines and food are the top causes. The full top 10, with sources.",
  answer: "ASPCA Poison Control dealt with more than 376,000 exposures to toxic substances in 2025 and helped over 334,000 animals. Human over-the-counter medicines were the most common cause, at 16.9% of exposures, just ahead of food and drink at 16.4%.",
  ...D,
  dataYear: "2025 data, published March 2026",
  keyStats: [
    "More than 376,000 toxic exposures were handled by ASPCA Poison Control in 2025.",
    "Over 334,000 animals were helped, 3.7% more than the year before.",
    "No. 1 cause: human over-the-counter medicines and supplements, 16.9%.",
    "No. 2: food and drink, 16.4%. Chocolate alone accounts for a further 13.6%.",
    "In 50% to 75% of cases the animal could be managed safely at home.",
    "Exposures to kratom rose 400%.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many pets are poisoned each year?",
      p: [
        "There is no national count of pet poisonings. The best indicator is the caseload of ASPCA Poison Control, the largest animal poison helpline in the United States. In 2025 its staff assisted with more than 376,000 exposures to toxic substances, plants and poisons, helping over 334,000 animals. The number of animals helped rose 3.7% [aspca].",
        "That is more than 900 animals a day, by our arithmetic. The true number of exposures is higher, since many owners call their own vet or do not call anyone.",
        "Most cases are not emergencies. In 50% to 75% of them, the helpline's experts judged that the animal could be managed safely at home [aspca].",
      ],
    },
    {
      id: "top-10",
      h: "The top 10 pet toxins",
      p: [
        "Human medicines and human food account for most of the list. Over-the-counter products have been number one for eight years in a row [aspca].",
      ],
      table: {
        caption: "ASPCA Poison Control's top 10 toxins, 2025",
        head: ["Rank", "Category", "Share of exposures", "Examples"],
        rows: [
          [1, "Over-the-counter medicines and supplements", "16.9%", "Pain relievers, vitamins, supplements, skin care products"],
          [2, "Food and drink", "16.4%", "Grapes, raisins, xylitol gum, onions, garlic"],
          [3, "Human prescription medicines", "not stated", "Heart medicines, antidepressants, ADHD medicines"],
          [4, "Chocolate", "13.6%", "Dogs are most often affected"],
          [5, "Veterinary products", "9.1%", "Flavoured chewable tablets and soft chews"],
          [6, "Plants and fungi", "7.5%", "Indoor and outdoor plants"],
          [7, "Rodenticides", "6.5%", "Rodent bait"],
          [8, "Household products", "6.4%", "Cleaners, paints"],
          [9, "Insecticides", "3.8%", ""],
          [10, "Recreational drugs", "1.9%", "Marijuana, psychedelic mushrooms, kratom"],
        ],
      },
    },
    {
      id: "medicines",
      h: "Medicines are the biggest risk",
      p: [
        "Three of the top five categories are medicines: human over-the-counter products, human prescriptions and veterinary products. Together the two with published shares account for 26% of exposures, by our sum, before prescriptions are added.",
        "Veterinary products rose in 2025. The problem is palatability: flavoured chews such as calming and joint supplements are designed to taste good, so a pet that finds the container may eat all of it [list].",
        "The ASPCA also notes a newer source in the top category: skin care masks and creams promoted on social media [list].",
      ],
    },
    {
      id: "food",
      h: "Food and chocolate",
      p: [
        "Food and drink (16.4%) and chocolate (13.6%) are counted separately. Added together they make up 30% of exposures, more than any other single source. The food category is led by grapes and raisins, xylitol-sweetened gum, onions and garlic [list].",
        "Chocolate mostly affects dogs [list]. The helpline's five-millionth case, in July 2025, was a small dog thought to have eaten raisins [then].",
      ],
    },
    {
      id: "drugs",
      h: "Recreational drugs",
      p: [
        "Recreational drugs first entered the top 10 in 2022 and have stayed in tenth place for four years, at 1.9% of exposures in 2025 [aspca] [pro]. The category includes marijuana products and psychedelic mushrooms.",
        "The sharpest change was kratom, a plant-based stimulant: exposures rose 400% in 2025 [pro].",
      ],
    },
    {
      id: "what-to-do",
      h: "What to do if your pet eats something toxic",
      p: ["Call your vet or a poison helpline straight away, before symptoms appear. ASPCA Poison Control is available at (888) 426-4435 at any hour; a consultation fee may apply. Have the product packaging to hand, and do not make your pet vomit unless a professional tells you to."],
    },
  ],
  method: [
    "Figures are ASPCA Poison Control's caseload for 2025, published in March 2026. They describe calls to one helpline, not all poisonings nationally, and an exposure is not the same as a poisoning: many exposures cause no illness.",
    "The ASPCA did not publish a share for human prescription medicines in the material we read. Daily averages and combined shares are our own calculations.",
  ],
  faqs: [
    { q: "What is the most common pet poison?", a: "Human over-the-counter medicines and supplements, at 16.9% of exposures handled by ASPCA Poison Control in 2025. They have been number one for eight years." },
    { q: "How many pets are poisoned each year?", a: "There is no national total. ASPCA Poison Control alone handled more than 376,000 exposures and helped over 334,000 animals in 2025." },
    { q: "What foods most often poison pets?", a: "Chocolate, grapes and raisins, xylitol-sweetened gum, onions and garlic lead the ASPCA's list." },
    { q: "Are most pet poisonings emergencies?", a: "No. In 50% to 75% of cases handled by ASPCA Poison Control, the animal could be managed safely at home. Always call for advice, because the dangerous cases need fast treatment." },
  ],
  sources: [
    { id: "aspca", name: "ASPCA: press release with Poison Control's 2025 caseload and top toxins (March 11, 2026)", url: "https://www.aspca.org/about-us/press-releases/majority-americas-pet-owners-unprepared-costly-medical-emergencies-new-aspca" },
    { id: "list", name: "ASPCA: The top 10 toxins of 2025", url: "https://www.aspca.org/news/top-10-toxins-2025" },
    { id: "pro", name: "ASPCApro: Top 10 pet toxins of 2025", url: "https://www.aspcapro.org/node/105077" },
    { id: "then", name: "ASPCA: Then and now, how the ASPCA protects pets from toxic dangers", url: "https://www.aspca.org/news/then-and-now-how-aspca-protects-pets-toxic-dangers" },
  ],
  related: ["pet-insurance-statistics", "pet-obesity-statistics", "cost-of-owning-a-pet-statistics"],
};

export const costOfPet: StatArticle = {
  slug: "cost-of-owning-a-pet-statistics",
  title: "Cost of owning a pet: statistics",
  seoTitle: "Cost of Owning a Dog or Cat 2026: Annual and Lifetime Costs",
  description: "A medium-sized dog costs a median $39,350 over its lifetime and a cat $32,527. Upfront, annual and emergency costs, and how owners are coping.",
  answer: "The median lifetime cost of a medium-sized dog is $39,350 and of a cat $32,527, according to Rover's 2026 report. An adult dog costs between $1,930 and $5,305 a year.",
  ...D,
  dataYear: "2026 report, published June 2026",
  keyStats: [
    "Median lifetime cost: $39,350 for a medium-sized dog, $32,527 for a cat.",
    "Lifetime cost ranges from $19,840 for a small dog to $58,875 for a large one.",
    "First-year upfront costs for a dog: $1,195 to $4,650.",
    "An adult dog costs $1,930 to $5,305 a year; a medium dog $145 to $505 a month.",
    "83% of owners say pet costs rose in the past year.",
    "38% could not cover an emergency vet visit without going into debt.",
  ],
  sections: [
    {
      id: "lifetime",
      h: "Lifetime cost of a dog or cat",
      p: [
        "Rover, the pet care marketplace, estimates the median lifetime cost of a medium-sized dog at $39,350 and of a cat at $32,527 [rover].",
        "Size changes the picture a great deal for dogs. Lifetime care runs from about $19,840 for a small breed to $58,875 for a large one, with medium dogs between $35,415 and $43,285 [dog]. A small adult dog can cost up to 63% less per year than a large or giant one [dog].",
      ],
    },
    {
      id: "upfront",
      h: "Upfront costs of getting a dog",
      p: [
        "Before ongoing costs begin, the first-year setup for a dog comes to between $1,195 and $4,650 [dog].",
        "How you acquire the dog matters most. Adoption fees run from $50 to $500, while a dog from a breeder costs $675 to $4,440 [dog].",
      ],
      table: {
        caption: "Typical upfront costs for a dog, 2026",
        head: ["Item", "Cost range"],
        rows: [["Adoption fee", "$50 to $500"], ["Breeder price", "$675 to $4,440"], ["Spay or neuter", "$300 to $800"], ["Vaccinations", "$180 to $300"], ["Initial vet exam", "$80 to $180"], ["Microchip and ID", "$30 to $80"], ["Essential supplies", "$260 to $1,125"], ["Licence", "$35 to $80"]],
      },
    },
    {
      id: "annual",
      h: "Annual cost of a dog by age",
      p: [
        "Yearly costs are highest for puppies at the top of the range, fall by about 21% when a dog becomes an adult, and rise again in old age [dog].",
        "Food is the largest regular expense for most dogs. Insurance is the cost that grows most with age: from $175 to $880 a year for a puppy to $630 to $4,595 for a senior [dog].",
      ],
      table: {
        caption: "Annual cost of a dog by life stage, 2026",
        head: ["Cost", "Puppy", "Adult", "Senior"],
        rows: [
          ["Total", "$1,460 to $6,745", "$1,930 to $5,305", "$2,475 to $5,200"],
          ["Food", "$575 to $4,775", "$785 to $2,635", "$1,060 to $2,545"],
          ["Pet insurance", "$175 to $880", "$520 to $1,230", "$630 to $4,595"],
          ["Preventatives", "$295 to $355", "$295 to $360", "$295 to $360"],
          ["Vet visits", "$145 to $305", "$80 to $135", "$125 to $355"],
          ["Dental hygiene", "$55 to $370", "$55 to $490", "$435 to $490"],
          ["Treats and chews", "$110 to $530", "$55 to $360", "$55 to $360"],
        ],
      },
    },
    {
      id: "unexpected",
      h: "Costs people forget",
      p: [
        "Rover puts additional and unexpected expenses at $1,055 to $4,425. An emergency vet visit typically starts at about $300 and can reach $4,000. End-of-life care costs $570 to $1,005 [dog].",
        "Behaviour has a price too: extra training or boarding for a reactive or anxious dog adds about $975, and a security deposit lost to pet damage runs $300 to $750 [dog].",
      ],
    },
    {
      id: "cats",
      h: "Cost of owning a cat",
      p: [
        "Cats cost less than dogs over a lifetime, a median of $32,527 [rover]. A senior cat costs between $2,255 and $4,740 a year, with special food and medication the main drivers [fox].",
      ],
    },
    {
      id: "coping",
      h: "How owners are coping with rising costs",
      p: [
        "83% of pet owners say costs have risen in the past twelve months, and 34% call the change significant [rover]. Rover expects pet-related costs to rise by up to 15% in 2026, against a general cost-of-living adjustment of 2.8% [rover].",
        "Owners are protecting their pets' budgets and cutting their own. 56% say pet food, supplies and vet care would be the last thing they cut. To make room, 48% have cut back on dining out, 39% on shopping, 27% have delayed a large purchase and 25% have delayed financial goals such as saving [rover].",
        "Emergencies are the weak point. 38% say they could not pay for an emergency vet visit without taking on debt, and only 10% have started a savings account for pet expenses [rover]. A separate ASPCA survey found six in ten owners lack confidence that they could afford a medical emergency [aspca].",
      ],
    },
  ],
  method: [
    "Cost figures are from Rover's 2026 Cost of Pet Parenthood Report and its cost-of-dog-parenthood breakdown. Attitude figures are from Rover's survey of 1,000 US pet owners in May 2026. Rover is a pet care marketplace, so this is a commercial source.",
    "Ranges are wide because they span sizes, breeds and locations. They are estimates of typical spending, not quotes.",
    "Rover publishes separate reports for other countries with different figures; this page uses the US report.",
  ],
  faqs: [
    { q: "How much does a dog cost per year?", a: "Between $1,930 and $5,305 a year for an adult dog, according to Rover's 2026 report. A medium-sized dog costs $145 to $505 a month." },
    { q: "How much does a dog cost over its lifetime?", a: "A median of $39,350 for a medium-sized dog, ranging from about $19,840 for a small breed to $58,875 for a large one." },
    { q: "How much does a cat cost over its lifetime?", a: "A median of $32,527, according to Rover's 2026 report." },
    { q: "How much does it cost to get a dog?", a: "First-year upfront costs run from $1,195 to $4,650. Adoption fees are $50 to $500; a dog from a breeder costs $675 to $4,440." },
  ],
  sources: [
    { id: "rover", name: "Rover: 2026 True Cost of Pet Parenthood Report (press release, June 2, 2026)", url: "https://www.rover.com/blog/press-release/copp-2026/" },
    { id: "dog", name: "Rover: The cost of dog parenthood in 2026", url: "https://www.rover.com/blog/cost-of-dog-parenthood/" },
    { id: "fox", name: "FOX 9: How much it costs to own a dog or cat in 2026 (coverage of Rover's report)", url: "https://www.fox9.com/news/heres-how-much-costs-own-dog-cat-2026" },
    { id: "aspca", name: "ASPCA: Majority of America's pet owners unprepared for costly medical emergencies (March 11, 2026)", url: "https://www.aspca.org/about-us/press-releases/majority-americas-pet-owners-unprepared-costly-medical-emergencies-new-aspca" },
  ],
  related: ["pet-industry-statistics", "pet-insurance-statistics", "dog-ownership-statistics"],
};

export const ukOwnership: StatArticle = {
  slug: "uk-pet-ownership-statistics",
  title: "UK pet ownership statistics",
  seoTitle: "UK Pet Ownership Statistics 2026: Dogs, Cats and Rabbits",
  description: "27% of UK adults own a dog and 24% own a cat in 2026. UK dog, cat and rabbit populations by year from PDSA's PAW Report, with sources.",
  answer: "In PDSA's 2025 survey, 30% of UK adults owned a dog and 24% owned a cat, giving estimated populations of 11.1 million dogs and 10.5 million cats. PDSA's 2026 report puts dogs at 27% of adults and 10.2 million animals, with cats now ahead at 11.3 million.",
  ...D,
  dataYear: "2025 and 2026 figures",
  keyStats: [
    "30% of UK adults owned a dog in 2025: an estimated 11.1 million dogs.",
    "24% owned a cat: an estimated 10.5 million cats.",
    "2% owned a rabbit: an estimated 700,000 rabbits.",
    "51% of UK adults owned a pet of any kind in 2024.",
    "The dog population reached a record high in 2025; the 2026 report says it has since fallen.",
    "91% of owners say owning a pet improves their life.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many pets are there in the UK?",
      p: [
        "The longest-running measure is the PDSA Animal Wellbeing (PAW) Report, produced each year by the veterinary charity PDSA with the polling company YouGov. Its 2025 edition estimated 11.1 million pet dogs, 10.5 million pet cats and 700,000 pet rabbits [pops].",
        "Behind those figures, 30% of UK adults said they owned a dog, 24% a cat and 2% a rabbit [pops]. Across all species, 51% of UK adults owned a pet in 2024, down slightly from 53% in 2023 [paw24].",
      ],
    },
    {
      id: "trend",
      h: "UK pet populations over time",
      p: [
        "Dogs have grown steadily. The estimated population was 8.3 million in 2011 [paw22], 9.9 million in 2019 [paw19] and a record 11.1 million in 2025, with the share of adults owning a dog at its highest ever [mini25].",
        "Cats have been broadly steady, with about 24% of adults owning one since 2014 [mini25]. Rabbits have declined, from about 1 million in 2022 to 700,000 in 2025 [paw22] [pops].",
      ],
      table: {
        caption: "Estimated UK pet populations (PDSA PAW Report)",
        head: ["Year", "Dogs", "Cats", "Rabbits"],
        rows: [["2019", "9.9 million", "10.9 million", "900,000"], ["2021", "9.6 million", "10.7 million", "900,000"], ["2022", "10.2 million", "11.1 million", "1.0 million"], ["2024", "10.6 million", "10.8 million", "800,000"], ["2025", "11.1 million", "10.5 million", "700,000"], ["2026", "10.2 million", "11.3 million", "700,000"]],
      },
    },
    {
      id: "2026",
      h: "What changed in 2026",
      p: [
        "PDSA's 2026 report describes a reversal: the estimated dog population has fallen, and cats have regained their position as the UK's most popular pet [paw26]. It estimates 10.2 million dogs, owned by 27% of adults, and 11.3 million cats, owned by 24%. Rabbits are unchanged at about 700,000 [pops]. The rest of this page uses the fuller 2025 edition.",
        "The change comes as costs rise. In April 2026 PDSA warned of a growing pet health inequality problem as the cost of living and the rising cost of pet ownership combine [petflation].",
      ],
    },
    {
      id: "compare",
      h: "The UK compared with the United States",
      p: [
        "The two countries measure ownership differently, so compare with care. PDSA reports the share of adults who own a pet; the main US survey reports the share of households.",
        "With that caveat, dogs are more dominant in the US, where 53% of households have one against 39% with a cat. In the UK the two species are close to level, at 30% and 24% of adults.",
      ],
    },
    {
      id: "method-note",
      h: "How the UK figures are produced",
      p: [
        "PDSA estimates populations in two steps. A YouGov survey of 10,000 adults establishes what share of adults own each species. A separate survey of owners establishes how many animals each owner has. The two are combined with official population data [method].",
        "The PAW Report has run since 2011 and has surveyed more than 105,000 owners, vets, vet nurses and children in that time [paw26].",
      ],
    },
  ],
  method: [
    "Figures are from PDSA's PAW Reports, mainly the 2025 Mini Report and the 2024, 2022, 2021 and 2019 editions. Other UK sources, such as the pet food industry's annual survey, use different methods and give different totals.",
    "PDSA's figures are shares of adults, not households, and cover dogs, cats and rabbits only.",
  ],
  faqs: [
    { q: "What percentage of UK adults own a dog?", a: "30% in PDSA's 2025 survey, an estimated 11.1 million dogs." },
    { q: "How many cats are there in the UK?", a: "An estimated 10.5 million in 2025, with 24% of UK adults owning a cat." },
    { q: "Are there more dogs or cats in the UK?", a: "In 2025 PDSA estimated more dogs (11.1 million) than cats (10.5 million). Its 2026 report estimates 10.2 million dogs and 11.3 million cats, so cats are again the most popular pet." },
    { q: "What percentage of UK adults own a pet?", a: "51% in 2024, according to PDSA, down from 53% in 2023." },
  ],
  sources: [
    { id: "pops", name: "PDSA: UK pet populations of dogs, cats and rabbits", url: "https://www.pdsa.org.uk/what-we-do/pdsa-animal-wellbeing-report/uk-pet-populations-of-dogs-cats-and-rabbits" },
    { id: "mini25", name: "PDSA: PAW Mini Report 2025", url: "https://www.pdsa.org.uk/media/15783/pdsa-paw-mini-report-2025.pdf" },
    { id: "paw24", name: "PDSA: PAW Report 2024, pet populations", url: "https://www.pdsa.org.uk/what-we-do/pdsa-animal-wellbeing-report/paw-report-2024/pet-populations" },
    { id: "paw22", name: "PDSA: PAW Report 2022, pet populations across the UK", url: "https://pdsa.org.uk/what-we-do/pdsa-animal-wellbeing-report/paw-report-2022/pet-populations-across-the-uk" },
    { id: "paw19", name: "PDSA: PAW Report 2019", url: "https://www.pdsa.org.uk/media/7420/2019-paw-report_downloadable.pdf" },
    { id: "paw26", name: "PDSA: PAW Report 2026 overview", url: "https://pdsa.org.uk/pawreport" },
    { id: "petflation", name: "PDSA: UK pet health crisis looming as 'petflation' pressure mounts (April 22, 2026)", url: "https://www.pdsa.org.uk/press-office/latest-news/charity-warns-uk-pet-health-crisis-looming-as-petflation-pressure-mounts" },
    { id: "method", name: "PDSA: PAW Report methodology", url: "https://www.pdsa.org.uk/what-we-do/pdsa-animal-wellbeing-report/methodology" },
  ],
  related: ["pet-ownership-statistics", "dog-ownership-statistics", "cat-ownership-statistics"],
};
