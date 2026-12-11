import type { StatArticle } from "./types";
import { SRC } from "./sources";

const D = { published: "2026-12-11", updated: "2026-12-11" };

export const lostPets: StatArticle = {
  slug: "lost-pet-and-microchip-statistics",
  title: "Lost pet and microchip statistics",
  seoTitle: "Lost Pet & Microchip Statistics: How Many Pets Get Home",
  description: "Microchipped dogs are returned to their owners 52% of the time, against 22% without a chip. For cats it is 38.5% against 1.8%. Sources and shelter data.",
  answer: "In the largest US study of the question, stray dogs with a microchip were returned to their owners 52.2% of the time, compared with 21.9% for dogs without one. For cats the gap was far wider: 38.5% with a chip and 1.8% without.",
  ...D,
  dataYear: "Shelter study published 2009; shelter data for 2025",
  keyStats: [
    "Microchipped stray dogs: 52.2% returned to their owners. Without a chip: 21.9%.",
    "Microchipped stray cats: 38.5% returned. Without a chip: 1.8%.",
    "A chip raises a cat's odds of getting home about 20 times, and a dog's about 2.5 times.",
    "Owners were found for 72.7% of microchipped strays.",
    "Only 58.1% of chips checked were registered in a database.",
    "US shelters returned 542,000 dogs to their owners in 2025.",
    "A stray dog is six times more likely than a stray cat to be returned to its owner.",
  ],
  sections: [
    {
      id: "microchips",
      h: "Do microchips get lost pets home?",
      p: [
        "Yes, and the evidence is unusually clear. A study led by Linda Lord at Ohio State University tracked 7,704 microchipped animals entering 53 shelters in 23 states between August 2007 and March 2008, and published the results in the Journal of the American Veterinary Medical Association [pubmed] [osu].",
        "Stray dogs without a microchip went home 21.9% of the time. With a microchip, 52.2% did. Stray cats without a chip went home just 1.8% of the time; with one, 38.5% did [avma].",
        "Put as a ratio, the return rate was about two and a half times higher for chipped dogs and about twenty times higher for chipped cats [osu].",
      ],
      table: {
        caption: "Share of stray animals returned to their owners (Lord et al., 2009)",
        head: ["Animal", "Without a microchip", "With a microchip"],
        rows: [["Dogs", "21.9%", "52.2%"], ["Cats", "1.8%", "38.5%"]],
      },
    },
    {
      id: "why-fail",
      h: "Why a microchip sometimes fails",
      p: [
        "A chip is only a number. It works when that number leads to a current phone number. Shelters in the study found the owner of 72.7% of microchipped animals: 74.1% of dogs and 63.5% of cats [pubmed] [osu].",
        "The main reason owners could not be found was an incorrect or disconnected phone number in the registry [eureka]. When shelters contacted a microchip registry, only 58.1% of the chips were registered there at all [pubmed].",
        "Scanning matters too. The researchers estimated that 12% of chips would have been missed without scanning the animal more than once [eureka].",
        "Not every found owner wanted the animal back: 73.9% did [eureka].",
      ],
    },
    {
      id: "shelters",
      h: "How many lost pets do shelters return?",
      p: [
        "In 2025, US shelters returned 542,000 dogs to their owners, about one in five of the 2.8 million dogs they took in [aspca]. For cats, 362,000 were returned to an owner or to the field, a figure that includes healthy outdoor cats released where they were found [aspca].",
        "Stray dogs are six times more likely than stray cats to be returned to their owners, according to Shelter Animals Count [sac]. Return-to-owner outcomes for dogs and cats together fell 3% in 2025, to 638,000 [sac].",
        "Strays are the majority of what shelters handle: 59% of dogs and cats entering shelters in 2025 arrived as strays [aspca]. Many of them are someone's lost pet.",
      ],
    },
    {
      id: "cats",
      h: "Why cats are so much less likely to get home",
      p: [
        "The 1.8% figure for unchipped cats is the starkest number in the research. Cats seldom wear collars or tags, so a cat without a chip usually arrives at a shelter with nothing to identify it.",
        "That is also why the chip makes the biggest difference for cats: it is very often the only identification the animal has.",
      ],
    },
    {
      id: "what-to-do",
      h: "What owners should take from this",
      p: ["The findings point to a short list of actions:"],
      list: [
        "Microchip your pet, including indoor cats.",
        "Register the chip, and check the registration. A chip that is not registered cannot lead anyone to you.",
        "Update your phone number when it changes. Out-of-date details were the main reason owners were not found.",
        "Use a collar tag as well. It lets a neighbour return your pet without a scanner.",
        "If your pet goes missing, contact local shelters straight away and keep checking, and alert people nearby.",
      ],
    },
  ],
  method: [
    "The microchip figures are from Lord, Ingwersen, Gray and Wintz, \"Characterization of animals with microchips entering animal shelters\", Journal of the American Veterinary Medical Association, 2009. It remains the main US study of the question, but its data are from 2007 and 2008, and microchipping is likely more common now than it was then.",
    "The study covered animals that reached a shelter. Pets found and returned by neighbours, or never found, are not counted.",
    "2025 shelter figures are Shelter Animals Count data as published by the ASPCA.",
  ],
  faqs: [
    { q: "What percentage of lost dogs are found?", a: "Among stray dogs entering shelters in the main US study, 21.9% without a microchip and 52.2% with one were returned to their owners. In 2025, shelters returned about one in five of the dogs they took in." },
    { q: "What percentage of lost cats are returned to their owners?", a: "In the same study, 1.8% of stray cats without a microchip were returned to their owners, compared with 38.5% of those with one." },
    { q: "Do microchips really work?", a: "Yes. They raised the return rate about 2.5 times for dogs and about 20 times for cats. They fail mainly when the registration is missing or the phone number is out of date." },
    { q: "Why are microchipped pets not always returned?", a: "Most often because the contact details in the registry are wrong. In the study only 58.1% of chips checked were registered at all." },
  ],
  sources: [
    { id: "pubmed", name: "Lord et al., Characterization of animals with microchips entering animal shelters, JAVMA 2009 (PubMed abstract)", url: "https://pubmed.ncbi.nlm.nih.gov/19601734/" },
    { id: "osu", name: "Ohio State University: Microchips result in high rate of return of shelter animals to owners", url: "https://news.osu.edu/ohio-state-study-microchips-result-in-high-rate-of-return-of-shelter-animals-to-owners/" },
    { id: "avma", name: "AVMA: Pet owners, shelters, and clinics: Check the chip", url: "https://www.avma.org/javma-news/2017-08-01/pet-owners-shelters-and-clinics-check-chip" },
    { id: "eureka", name: "EurekAlert: news release on the Ohio State microchip study", url: "https://www.eurekalert.org/news-releases/758320" },
    SRC.aspca,
    SRC.sac,
  ],
  related: ["animal-shelter-statistics", "dog-adoption-statistics", "cat-adoption-statistics"],
};

export const dogLifespan: StatArticle = {
  slug: "dog-lifespan-statistics",
  title: "Dog lifespan statistics",
  seoTitle: "Dog Lifespan Statistics: How Long Dogs Live by Breed & Size",
  description: "The median dog lives 12.5 years. Lifespan by sex, size, face shape and breed from a study of 584,734 dogs, plus the longest and shortest-lived breeds.",
  answer: "The median life expectancy of a dog is 12.5 years, according to a 2024 study of 584,734 UK dogs. Females live slightly longer than males, small dogs longer than large ones, and flat-faced breeds about a year and a half less than others.",
  ...D,
  dataYear: "Study published February 2024",
  keyStats: [
    "Median life expectancy for all dogs: 12.5 years.",
    "Females: 12.7 years. Males: 12.4 years.",
    "Large breeds have a 20% higher risk of a shorter life than small breeds.",
    "Flat-faced breeds have a 40% higher risk of a shorter life than typical-faced breeds.",
    "Longest-lived breed: Lancashire Heeler, 15.4 years.",
    "Shortest-lived breed: Caucasian Shepherd Dog, 5.4 years.",
    "French Bulldog: 9.8 years. Labrador Retriever: 13.1 years.",
  ],
  sections: [
    {
      id: "average",
      h: "How long do dogs live?",
      p: [
        "The best current answer comes from a study led by the UK charity Dogs Trust and published in Scientific Reports in February 2024. It assembled records for 584,734 dogs, of which 284,734 had died, from 18 UK sources including breed registries, vets, insurers, welfare charities and universities [ljmu] [aru].",
        "Across all of them, the median life expectancy was 12.5 years [ljmu]. The study covered more than 150 breeds as well as crossbreeds.",
      ],
    },
    {
      id: "sex",
      h: "Do female dogs live longer?",
      p: ["Slightly. Female dogs had a median life expectancy of 12.7 years and males 12.4 years, a difference of about four months [ljmu]."],
    },
    {
      id: "size",
      h: "Lifespan by size",
      p: [
        "Size is one of the strongest predictors. Large breeds had a 20% higher risk of a shorter lifespan than small breeds [ljmu].",
        "Our own breed database shows the same pattern in typical lifespan ranges: small breeds average 13.4 years and very large breeds 10.2. See our dog breed statistics page for the full table.",
      ],
    },
    {
      id: "face",
      h: "Flat-faced breeds live shorter lives",
      p: [
        "Flat-faced, or brachycephalic, dogs had a 40% higher risk of a shorter life than dogs with a typical face shape, and live about a year and a half less [ljmu].",
        "The factors combine. Medium-sized, flat-faced male dogs were nearly three times more likely to live short lives than small, long-faced females [ljmu].",
        "This matters because the most popular breed in the United States, the French Bulldog, is flat-faced. Its median lifespan in the study was 9.8 years [ljmu].",
      ],
    },
    {
      id: "breeds",
      h: "Longest and shortest-lived dog breeds",
      p: [
        "The longest-lived breeds in the study were the Lancashire Heeler at 15.4 years, the Tibetan Spaniel at 15.2 and the Miniature Dachshund at 14.0 [ljmu].",
        "The shortest-lived were the Caucasian Shepherd Dog at 5.4 years, the Presa Canario at 7.7 and the Cane Corso at 8.1 [ljmu]. All three are large guardian breeds.",
      ],
      table: {
        caption: "Median life expectancy of selected breeds (McMillan et al., 2024)",
        head: ["Breed", "Median lifespan"],
        rows: [["Lancashire Heeler", "15.4 years"], ["Tibetan Spaniel", "15.2 years"], ["Miniature Dachshund", "14.0 years"], ["Cocker Spaniel", "13.3 years"], ["Labrador Retriever", "13.1 years"], ["Border Collie", "13.1 years"], ["All dogs", "12.5 years"], ["French Bulldog", "9.8 years"], ["Cane Corso", "8.1 years"], ["Presa Canario", "7.7 years"], ["Caucasian Shepherd Dog", "5.4 years"]],
      },
    },
    {
      id: "meaning",
      h: "What this means when choosing a dog",
      p: ["The study's authors present it as a tool for owners and breeders. Three practical readings:"],
      list: [
        "Expect roughly 12 to 13 years for an average dog, more for small long-nosed breeds, fewer for giant and flat-faced ones.",
        "Check a breed's known health problems before you commit; each of our breed guides lists them.",
        "These are medians for a breed. Weight, dental care and preventive vet care move an individual dog's odds.",
      ],
    },
  ],
  method: [
    "Figures are from McMillan, Bielby, Williams, Upjohn, Casey and Christley, \"Longevity of companion dog breeds: those at risk from early death\", Scientific Reports 14:531 (2024), as summarised by Liverpool John Moores University, one of the authors' institutions.",
    "The dogs were in the UK. Breed populations and veterinary practice differ between countries, so US figures may differ somewhat.",
    "Median life expectancy is the age by which half the dogs had died. It is not a prediction for an individual dog.",
  ],
  faqs: [
    { q: "What is the average lifespan of a dog?", a: "A median of 12.5 years, according to a 2024 study of 584,734 UK dogs." },
    { q: "Which dog breed lives the longest?", a: "In that study, the Lancashire Heeler, with a median of 15.4 years, followed by the Tibetan Spaniel (15.2) and the Miniature Dachshund (14.0)." },
    { q: "Which dog breed has the shortest lifespan?", a: "The Caucasian Shepherd Dog, with a median of 5.4 years, followed by the Presa Canario (7.7) and the Cane Corso (8.1)." },
    { q: "How long do French Bulldogs live?", a: "A median of 9.8 years in the study, well below the 12.5-year median for all dogs." },
    { q: "Do small dogs live longer than big dogs?", a: "Yes. Large breeds had a 20% higher risk of a shorter lifespan than small breeds." },
  ],
  sources: [
    { id: "ljmu", name: "Liverpool John Moores University: Which dogs live longest? (summary of McMillan et al., Scientific Reports, 2024)", url: "https://ljmu.ac.uk/about-us/news/articles/2024/2/1/dog-longevity" },
    { id: "aru", name: "Anglia Ruskin University: New research calculates a dog's life expectancy", url: "https://aru.ac.uk/news/new-research-calculates-a-dogs-life-expectancy" },
    { id: "paper", name: "McMillan et al., Longevity of companion dog breeds: those at risk from early death, Scientific Reports (2024)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484" },
  ],
  related: ["cat-lifespan-statistics", "dog-breed-popularity-statistics", "dog-ownership-statistics"],
};

export const catLifespan: StatArticle = {
  slug: "cat-lifespan-statistics",
  title: "Cat lifespan statistics",
  seoTitle: "Cat Lifespan Statistics: How Long Cats Live by Breed",
  description: "The average pet cat lives 11.7 years. Life expectancy by sex and breed from a Royal Veterinary College study: Burmese 14.4 years, Sphynx 6.8.",
  answer: "The average life expectancy of a pet cat is 11.7 years, according to a 2024 Royal Veterinary College study of UK cats. Burmese and Birman cats live longest, at 14.4 years, and Sphynx cats shortest, at 6.8 years.",
  ...D,
  dataYear: "Study published May 2024",
  keyStats: [
    "Average life expectancy of a pet cat: 11.7 years.",
    "Female cats live 1.33 years longer than males.",
    "Longest-lived: Burmese and Birman, 14.4 years.",
    "Shortest-lived: Sphynx, 6.8 years.",
    "Crossbred cats: 11.9 years, about a year and a half longer than purebred cats.",
    "Based on 7,936 cats that died between January 2019 and March 2021.",
  ],
  sections: [
    {
      id: "average",
      h: "How long do cats live?",
      p: [
        "Researchers at the Royal Veterinary College (RVC), working with National Chung Hsing University in Taiwan, produced the first life tables for pet cats in the UK. The average life expectancy from birth was 11.7 years [rvc].",
        "The study used veterinary records for 7,936 cats that died between 1 January 2019 and 31 March 2021, and was published in the Journal of Feline Medicine and Surgery in 2024 [rvc].",
        "Many owners expect a longer figure. An average from birth includes cats that die young from accidents and illness, which pulls it down. A cat that has already reached middle age can expect to live well past 11.7.",
      ],
    },
    {
      id: "sex",
      h: "Female cats live longer",
      p: ["Female cats had a life expectancy 1.33 years longer than males [rvc]. Reports of the study put the figures at about 12.5 years for females and 11.2 for males [pa]."],
    },
    {
      id: "breeds",
      h: "Cat lifespan by breed",
      p: [
        "Burmese and Birman cats had the longest life expectancy, 14.4 years, followed by crossbred cats at 11.9 and Siamese at 11.7 [rvc].",
        "At the other end, Sphynx cats had the shortest, 6.8 years [rvc], with Bengals at 8.5 [sf] and Maine Coons at 9.7 [yahoo]. A Burmese can therefore expect more than twice the lifespan of a Sphynx.",
      ],
      table: {
        caption: "Life expectancy from birth by cat breed (Royal Veterinary College, 2024)",
        head: ["Breed", "Life expectancy"],
        rows: [["Burmese", "14.4 years"], ["Birman", "14.4 years"], ["Crossbreed", "11.9 years"], ["Siamese", "11.7 years"], ["All cats", "11.7 years"], ["Maine Coon", "9.7 years"], ["Bengal", "8.5 years"], ["Sphynx", "6.8 years"]],
      },
    },
    {
      id: "crossbreeds",
      h: "Crossbred cats outlive purebreds",
      p: [
        "Crossbred cats, which made up 88% of the cats in the study [pa], lived about a year and a half longer than purebred cats on average [ls]. Being purebred was one of the factors the researchers linked to a shorter life [rvc].",
        "Only two pedigree breeds, the Burmese and the Birman, outlived the ordinary crossbred cat.",
      ],
    },
    {
      id: "weight",
      h: "Weight matters",
      p: ["The other factor the study linked to shorter life was body weight outside the ideal range, whether too light or too heavy [rvc]. That is a factor owners can influence, and it matters because around six in ten US cats are overweight or have obesity."],
    },
    {
      id: "dogs",
      h: "Cats compared with dogs",
      p: ["A comparable UK study of dogs found a median life expectancy of 12.5 years. The two figures are measured differently, one an average from birth and one a median, so they should not be read as showing that dogs outlive cats."],
    },
  ],
  method: [
    "Figures are from Teng, Brodbelt, Church and O'Neill, \"Life tables of annual life expectancy and risk factors for mortality in cats in the UK\", Journal of Feline Medicine and Surgery (2024), using the RVC's VetCompass programme of veterinary practice records.",
    "Life expectancy here is the average remaining life from age 0. The cats were under veterinary care in the UK, and breed figures rest on smaller numbers than the overall figure.",
    "Some breed figures (Bengal, Maine Coon) and the male and female figures are taken from press reports of the study, as shown in the source list.",
  ],
  faqs: [
    { q: "What is the average lifespan of a cat?", a: "11.7 years from birth, according to a 2024 Royal Veterinary College study of UK pet cats." },
    { q: "Which cat breed lives the longest?", a: "Burmese and Birman cats, both with a life expectancy of 14.4 years in that study." },
    { q: "Which cat breed has the shortest lifespan?", a: "The Sphynx, at 6.8 years, followed by the Bengal at 8.5." },
    { q: "Do female cats live longer than male cats?", a: "Yes, by 1.33 years on average." },
  ],
  sources: [
    { id: "rvc", name: "Royal Veterinary College: New research predicts the future life expectancy for companion cats (May 2024)", url: "https://www.rvc.ac.uk/vetcompass/news/new-research-from-the-rvc-predicts-the-future-life-expectancy-for-companion-cats?page=235" },
    { id: "pa", name: "PA Media via Yahoo: Sphynx has lowest life expectancy of domestic cat breeds", url: "https://uk.style.yahoo.com/sphynx-lowest-life-expectancy-domestic-000027587.html" },
    { id: "ls", name: "Live Science: Massive study of 8,000 cats reveals which breeds live longest", url: "https://www.livescience.com/animals/cats/massive-study-of-8000-cats-reveals-which-breeds-live-longest" },
    { id: "sf", name: "BBC Science Focus: Which cats will live the longest, according to science", url: "https://www.sciencefocus.com/news/cat-lifespans-uk" },
    { id: "yahoo", name: "Yahoo: New study explains how long cat breeds are expected to live", url: "https://www.yahoo.com/lifestyle/study-explains-long-cat-breeds-141500746.html" },
  ],
  related: ["dog-lifespan-statistics", "cat-ownership-statistics", "pet-obesity-statistics"],
};

export const vetCosts: StatArticle = {
  slug: "vet-cost-statistics",
  title: "Vet cost statistics",
  seoTitle: "Vet Cost Statistics 2026: How Fast Vet Prices Are Rising",
  description: "Vet prices rose 47% from 2019 to 2025, against 26% for consumer prices overall. 52% of owners have skipped care. Inflation, visits and affordability data.",
  answer: "Veterinary prices in the US rose 47% between 2019 and 2025, compared with 26% for consumer prices overall. More than half of pet owners, 52%, say they skipped or declined needed veterinary care in the past year.",
  ...D,
  dataYear: "2019 to 2026 data",
  keyStats: [
    "Vet prices rose 47% from 2019 to 2025; general consumer prices rose 26%.",
    "Veterinary inflation peaked at 9.44% in 2023.",
    "52% of pet owners skipped or declined needed vet care in the past year.",
    "71% of them gave cost as the reason.",
    "Vet visits have fallen every year from 2022 to 2025.",
    "38% of owners could not cover an emergency vet visit without debt.",
    "Only 23% of owners have ever been offered a payment plan.",
  ],
  sections: [
    {
      id: "inflation",
      h: "How much have vet prices gone up?",
      p: [
        "By much more than prices in general. Between 2019 and 2025 veterinary prices rose 47%, while consumer prices overall rose 26%, a gap of 21 points, according to an analysis of Bureau of Labor Statistics data [dvm].",
        "Vet prices have outpaced inflation for a long time. From 1998 to 2021 they rose about 2.3 percentage points a year faster than prices in general [dvm]. What changed after 2021 was the size of the gap.",
        "In 2022 veterinary inflation was 8.83% against 8.0% for everything else. In 2023 general inflation cooled to 4.1%, but veterinary inflation rose to 9.44% [dvm]. It was 7.40% in 2024 and 6.46% in 2025 [cpi].",
        "The pattern has continued into 2026. In February, overall consumer prices were up 2.4% on the year, while pet services including veterinary care were up 5.1% [fortune].",
      ],
      table: {
        caption: "Veterinary services inflation compared with general inflation",
        head: ["Year", "Veterinary services", "All items"],
        rows: [["2022", "8.83%", "8.0%"], ["2023", "9.44%", "4.1%"], ["2024", "7.40%", "2.95%"], ["2025", "6.46%", ""], ["2019 to 2025 (cumulative)", "47%", "26%"]],
      },
    },
    {
      id: "visits",
      h: "Owners are visiting the vet less",
      p: [
        "As prices have risen, visits have fallen. Companion animal visits declined every year from 2022 to 2025 [dvm]. In the last quarter of 2025 they were down 3%, the sixteenth quarterly decline in a row [fortune].",
        "Routine care is being cut first. In 2025, wellness visits fell 3.8%, more than the overall decline of 3.1% [dvm].",
        "So spending is up while care delivered has grown far less. Nominal spending on veterinary services rose 55.6% from 2019 to 2024, but after adjusting for prices the real growth in services was 12.6% [dvm].",
      ],
    },
    {
      id: "affordability",
      h: "How many owners cannot afford the vet?",
      p: [
        "In a national PetSmart Charities and Gallup survey, 52% of pet owners said they had skipped or declined needed veterinary care in the past year. Of those, 71% said cost was the reason [dvm].",
        "Options are often not discussed. Among owners who declined care because of cost, 73% said they were not offered a lower-cost alternative. Only 23% of all owners said they had ever been offered a payment plan [dvm].",
        "Payment plans would change behaviour: 64% said an interest-free plan over a year for lifesaving care would let them at least double what they could afford [dvm].",
        "Vets see the same thing. 94% of veterinarians said clients' finances sometimes or often prevent recommended treatment [dvm].",
      ],
    },
    {
      id: "emergencies",
      h: "Emergency vet costs",
      p: [
        "Emergencies are where the gap shows most. A typical emergency visit starts at about $300 and can reach $4,000 [rover2].",
        "38% of pet owners say they could not cover an emergency vet visit without going into debt, and only 10% have a savings account set aside for pet costs [rover]. An ASPCA survey found six in ten owners lack confidence that they could afford a pet medical emergency [aspca].",
      ],
    },
    {
      id: "options",
      h: "What owners can do",
      p: ["Nothing here is financial advice, but the data suggests some questions worth asking:"],
      list: [
        "Ask your vet for a range of treatment options and their costs. Most owners who declined care were never offered an alternative.",
        "Ask about payment plans before an emergency happens.",
        "Keep up routine care. Skipped wellness visits are where problems go unnoticed.",
        "Compare the cost of insurance, about $70 a month for an average dog policy, with what you could save in the same time.",
      ],
    },
  ],
  method: [
    "Price figures are from the US Bureau of Labor Statistics Consumer Price Index for veterinarian services, as analysed by dvm360 and as listed by an inflation calculator that republishes BLS data. Visit figures are from Vetsource as reported by dvm360 and Fortune.",
    "Survey figures are from the PetSmart Charities and Gallup survey published in April 2025, from Rover's May 2026 survey of 1,000 owners, and from the ASPCA.",
    "A blank cell means we could not confirm that figure from the sources listed.",
  ],
  faqs: [
    { q: "How much have vet costs increased?", a: "Veterinary prices rose 47% between 2019 and 2025, compared with 26% for consumer prices overall, according to an analysis of Bureau of Labor Statistics data." },
    { q: "Why are vet bills rising faster than inflation?", a: "Vet prices have risen faster than general prices for decades, by about 2.3 points a year from 1998 to 2021. The gap widened sharply in 2022 and 2023." },
    { q: "How many pet owners skip vet care because of cost?", a: "52% of pet owners skipped or declined needed care in the past year in a Gallup survey, and 71% of them cited cost." },
    { q: "How much does an emergency vet visit cost?", a: "Rover's 2026 report puts a typical emergency visit at $300 and up, reaching as much as $4,000." },
  ],
  sources: [
    { id: "dvm", name: "dvm360: Vet bills are outpacing inflation, and what that is doing to client decisions", url: "https://www.dvm360.com/view/vet-bills-are-outpacing-inflation-here-s-what-that-s-doing-to-client-decisions" },
    { id: "fortune", name: "Fortune: Veterinary care prices and pet costs (March 22, 2026)", url: "https://fortune.com/2026/03/22/veterinary-care-prices-pet-costs-visits-surgeries-dogs-cats/" },
    { id: "cpi", name: "Veterinarian services inflation, from Bureau of Labor Statistics CPI data (in2013dollars.com)", url: "https://www.in2013dollars.com/Veterinarian-services/price-inflation/2024" },
    { id: "rover", name: "Rover: 2026 True Cost of Pet Parenthood Report (press release)", url: "https://www.rover.com/blog/press-release/copp-2026/" },
    { id: "rover2", name: "Rover: The cost of dog parenthood in 2026", url: "https://www.rover.com/blog/cost-of-dog-parenthood/" },
    { id: "aspca", name: "ASPCA: Majority of America's pet owners unprepared for costly medical emergencies (March 11, 2026)", url: "https://www.aspca.org/about-us/press-releases/majority-americas-pet-owners-unprepared-costly-medical-emergencies-new-aspca" },
  ],
  related: ["cost-of-owning-a-pet-statistics", "pet-insurance-statistics", "pet-industry-statistics"],
};

export const petHousing: StatArticle = {
  slug: "pet-friendly-housing-statistics",
  title: "Pet-friendly housing statistics",
  seoTitle: "Pet-Friendly Housing Statistics: Renters, Pets & Surrenders",
  description: "72% of renters say pet-friendly housing is hard to find, and 14% have surrendered a pet because of housing. Findings from the Pet-Inclusive Housing Report.",
  answer: "72% of renters say pet-friendly housing is hard to find, 24% have moved because of a pet, and 14% have had to give up a pet because of their housing, according to the 2021 Pet-Inclusive Housing Report.",
  ...D,
  dataYear: "Report published 2021",
  keyStats: [
    "72% of renters say pet-friendly housing is hard to find.",
    "24% say a pet has required them to move.",
    "14% have surrendered a pet because of their housing.",
    "Residents in pet-friendly housing stay 21% longer.",
    "Easing restrictions could help up to 8.2 million animals find homes over time.",
    "98% of Americans consider their pets to be family.",
  ],
  sections: [
    {
      id: "hard-to-find",
      h: "How hard is it to rent with a pet?",
      p: [
        "The most detailed US study is the Pet-Inclusive Housing Report, published in 2021 by Michelson Found Animals Foundation and the Human Animal Bond Research Institute (HABRI), based on surveys of renters and of rental owners and operators [hp].",
        "Among residents, 72% said pet-friendly housing is hard to find, and the problem is sharpest in lower-income communities [hp].",
        "The issue is less that rentals ban pets outright than that they restrict them. The research found that most rental housing allows pets, but significant restrictions, such as limits on size and breed, present hurdles for many owners [aaha].",
      ],
    },
    {
      id: "surrender",
      h: "Housing as a cause of pet surrender",
      p: [
        "24% of renters said their pet had required them to move, and 14% said they had been forced to surrender a pet because of housing [hp].",
        "This connects directly to shelter numbers. A review of the research by Best Friends Animal Society describes housing issues as the most common reason owners give for surrendering dogs and the second most common for cats [bf]. About 30% of animals entering US shelters in 2025 were surrendered by their owners.",
      ],
    },
    {
      id: "landlords",
      h: "What landlords gain from allowing pets",
      p: [
        "The report makes a commercial case as well as a welfare one. Residents in pet-friendly housing stay 21% longer on average than those in housing that does not allow pets, and operators reported that pet-friendly vacancies can be filled more quickly [habri].",
        "There is unmet demand too. One-third of pet owners living in restricted pet-friendly housing said they would get another pet if the restrictions were lifted [aaha].",
      ],
    },
    {
      id: "scale",
      h: "How many pets could be housed",
      p: [
        "The report estimates that easing restrictions could create more than 8 million additional pet-friendly rental homes and help up to 8.2 million animals find homes over time [habri] [hp].",
        "That is larger than the 5.8 million dogs and cats that entered US shelters in 2025.",
      ],
    },
    {
      id: "renters",
      h: "If you rent with a pet",
      p: ["The findings suggest a few practical steps:"],
      list: [
        "Search early. With seven in ten renters finding pet-friendly housing scarce, allow more time than for an ordinary move.",
        "Ask about specifics: weight limits, breed lists, the number of pets, deposits and monthly pet rent.",
        "Prepare a pet resume with vaccination records, training and references. It gives a landlord something concrete to say yes to.",
        "If you have to move and cannot take your pet, look at direct rehoming before surrendering to a shelter.",
      ],
    },
  ],
  method: [
    "Figures are from the 2021 Pet-Inclusive Housing Report by Michelson Found Animals Foundation and HABRI, based on research first carried out in 2019. We read them from the organisations' announcements and from summaries of the report. The housing market has changed since, so treat the percentages as the most detailed available, not as current measurements.",
    "The surveys covered renters in non-rural areas and rental owners and operators.",
  ],
  faqs: [
    { q: "How many renters struggle to find pet-friendly housing?", a: "72% of renters said pet-friendly housing is hard to find in the 2021 Pet-Inclusive Housing Report." },
    { q: "How many people give up pets because of housing?", a: "14% of renters in that report said they had been forced to surrender a pet because of housing, and 24% said a pet had required them to move." },
    { q: "Do pet-friendly rentals benefit landlords?", a: "The report found residents in pet-friendly housing stay 21% longer on average, and operators said vacancies fill faster." },
  ],
  sources: [
    { id: "habri", name: "HABRI: New report highlights the benefits of pet-friendly rental housing (July 19, 2021)", url: "https://habri.org/pressroom/20210719" },
    { id: "hp", name: "Healthy Paws: summary of the 2021 Pet-Inclusive Housing Report's key findings", url: "https://www.healthypawspetinsurance.com/blog?p=31402" },
    { id: "aaha", name: "AAHA: Easing restrictions on pets in rental housing could help millions of pets find homes", url: "https://www.aaha.org/publications/newstat/articles/2020-01/easing-restrictions-on-pets-in-rental-housing-could-help-millions-of-pets-find-homes2/" },
    { id: "bf", name: "Best Friends Animal Society: literature review on housing and pet surrender (2024)", url: "https://network.bestfriends.org/sites/default/files/2024-05/Literature%20Review%20-%20Housing.pdf" },
  ],
  related: ["animal-shelter-statistics", "lost-pet-and-microchip-statistics", "cost-of-owning-a-pet-statistics"],
};
