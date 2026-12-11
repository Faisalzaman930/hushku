import type { StatArticle } from "./types";
import type { StatSource } from "./types";

const D = { published: "2026-12-11", updated: "2026-12-11" };

const ASPCA: StatSource = { id: "aspca", name: "ASPCA: US animal shelter statistics (Shelter Animals Count 2025 data)", url: "https://www.aspca.org/helping-people-pets/shelter-intake-and-surrender/pet-statistics" };
const SAC_MID: StatSource = { id: "mid", name: "Shelter Animals Count 2026 Mid-Year Data Summary: press release published by the ASPCA (October 6, 2026)", url: "https://aspca.org/about-us/press-releases/shelter-animals-count-releases-2026-mid-year-data-summary-and-new" };
const HPRO: StatSource = { id: "hpro", name: "HumanePro (Humane World for Animals): Pets by the numbers", url: "https://humanepro.org/page/pets-numbers" };
const KITTEN: StatSource = { id: "kitten", name: "Shelter Animals Count: What 2025 kitten data tells us (April 8, 2026)", url: "https://shelteranimalscount.substack.com/p/what-2025-kitten-data-tells-us-and" };
const HILLS25: StatSource = { id: "hills", name: "Hill's Pet Nutrition: 2025 State of Shelter Pet Adoption Report", url: "https://www.hillspet.com/content/dam/cp-sites-aem/hills/hills-pet/shelter-report/pdfs/shelter-report-2025.pdf" };
const HILLS26: StatSource = { id: "hills26", name: "Hill's Pet Nutrition: 2026 State of Shelter Pet Adoption Report", url: "https://theaawa.org/wp-content/uploads/2026/03/Hills-Shelter-Report-2026.pdf" };
const REHOME_STUDY: StatSource = { id: "ly", name: "Ly and Protopopova, Predictors of successful diversion of cats and dogs away from animal shelter intake, Animal Welfare (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10936303" };
const REHOME_BLOG: StatSource = { id: "aap", name: "Adopt a Pet: The surprising perks of adopting a pet directly from another family (January 8, 2026)", url: "https://www.adoptapet.com/blog/adoption/finding-good-match-with-rehome" };

export const communityCats: StatArticle = {
  slug: "community-cat-statistics",
  title: "Community cat statistics",
  seoTitle: "Community Cat Statistics 2026: Stray & Feral Cats in the US",
  description: "An estimated 30 to 40 million community cats live in the US. About 3 million cats entered shelters in 2025, 60% of them as strays. TNR results and sources.",
  answer: "There is no census of stray and feral cats. Humane World for Animals says the limited evidence points to 30 to 40 million community cats in the US, within published estimates that run from 10 to 90 million. About 3 million cats entered shelters in 2025, 60% of them as strays.",
  ...D,
  dataYear: "2025 shelter data, with population estimates and studies from 2004 to 2025",
  keyStats: [
    "Estimated community cats in the US: 30 to 40 million, within a published range of 10 to 90 million.",
    "About 2,963,000 cats entered US shelters and rescues in 2025; 60% arrived as strays.",
    "Kittens made up 59% of cat intake at reporting organisations in 2025.",
    "Only 3% of cats that entered as lost pets were returned to their owners, against 19% of dogs.",
    "About 362,000 cats were returned to an owner or to the field in 2025.",
    "Unsterilised community cats produce about 80% of the kittens born each year.",
    "In a six-shelter study of 72,970 cats, cat euthanasia fell by a median of 83% and intake by 32%.",
    "81% of Americans in one poll said leaving a stray cat outdoors is preferable to having it caught and euthanized.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many stray and feral cats are there in the US?",
      p: [
        "Nobody knows exactly. \"Community cats\" is the term shelters use for unowned cats living outdoors, whether friendly strays or unsocialised feral cats. They are not licensed or registered, so every national figure is an estimate.",
        "Humane World for Animals, formerly the Humane Society of the United States, says estimates range from 10 to 90 million and that the limited evidence suggests 30 to 40 million [guide] [hpro]. The ASPCA does not give a figure and says only that estimates are in the tens of millions [pos].",
        "The spread comes from the method. Two rules of thumb used by researchers divide the human population by 6 or by 15, which gives very different answers [guide]. For comparison, the same guide puts the number of owned cats at 58 to 76 million [guide].",
      ],
    },
    {
      id: "shelters",
      h: "How many stray cats enter shelters?",
      p: [
        "About 2,963,000 cats entered US shelters and rescues in 2025, slightly more than the 2,877,000 dogs. Of those cats, 60% came in as strays and 30% were given up by their owners [hpro]. That is roughly 1.8 million stray cats, by our arithmetic.",
        "Most cats that enter a shelter are adopted: about 2.2 million in 2025 [aspca], or 74% [hpro]. About 277,000 were euthanized, 2% fewer than in 2024 [aspca].",
        "Very few are reclaimed. Only 3% of cats that came in as lost pets were returned to their owners, compared with 19% of dogs [hpro].",
      ],
      table: {
        caption: "Cats in US shelters and rescues, 2025 (Shelter Animals Count data)",
        head: ["Measure", "Cats", "Source"],
        rows: [
          ["Entered a shelter or rescue", "about 2,963,000", "HumanePro"],
          ["Arrived as strays", "60%", "HumanePro"],
          ["Given up by owners", "30%", "HumanePro"],
          ["Adopted", "about 2.2 million (74%)", "ASPCA, HumanePro"],
          ["Returned to owner or to the field", "about 362,000", "ASPCA"],
          ["Transferred to another organisation", "about 376,000", "ASPCA"],
          ["Euthanized", "about 277,000 (9%)", "ASPCA, HumanePro"],
        ],
      },
    },
    {
      id: "tnr",
      h: "How common is trap-neuter-return?",
      p: [
        "Trap-neuter-return (TNR) means trapping outdoor cats, sterilising and vaccinating them, and putting them back where they were found. Return-to-field (RTF) is the shelter version: a healthy stray cat brought to a shelter is sterilised and returned to its location instead of being held for adoption.",
        "There is no national count of cats sterilised through TNR. The nearest shelter figure combines two outcomes: about 362,000 cats were returned to their owner or to the field in 2025 [aspca]. Shelter Animals Count's summary does not split that figure.",
        "Local government support has grown. Alley Cat Allies counted 23 local governments with policies favouring TNR in 2003 and 240 in 2013, with a further 91 counties supporting or accepting it, 331 in all [aca]. We did not find a more recent count from a named source.",
        "Humane World says the share of community cats that are sterilised is unknown and varies by community [hpro]. Among owned cats the figure is about 85% [guide].",
      ],
    },
    {
      id: "does-it-work",
      h: "What do TNR and return-to-field programmes achieve?",
      p: [
        "The largest shelter study covers six municipal shelters that ran return-to-field alongside targeted TNR for three years: Albuquerque, San Antonio, Baltimore, Philadelphia, Tucson and Columbus, Georgia. It enrolled 72,970 cats. Targeted TNR accounted for 54,653 sterilisations (79%) and return-to-field for 14,439 (21%) [spehar].",
        "Across the six shelters, cat euthanasia fell by a median of 83% and cat intake by a median of 32%. Kitten intake fell by a median of 40% [spehar] [faun]. Of the cats enrolled, 83% were returned to where they were trapped and 15% were adopted or transferred to a rescue [faun].",
        "Smaller studies summarised by Humane World report falling colony sizes over time, for example a 99.4% decline over 16 years among 258 cats on the San Francisco Bay Trail, and an 85% decline at the University of Central Florida by 2002 [guide]. These are individual sites, so results elsewhere may differ.",
      ],
    },
    {
      id: "kitten-season",
      h: "Kitten season",
      p: [
        "Outdoor cats are the main source of kittens. Humane World estimates that unsterilised community cats produce about 80% of the kittens born each year, and that only about 25% of cats born outdoors survive past six months [guide].",
        "Shelters feel this as a seasonal wave. Kittens, meaning neonates, weaned kittens and juveniles, were 59% of all cat intake at reporting organisations in 2025. Nationally, kitten intake peaks in May and again in September [kitten].",
        "The youngest arrive mostly from outdoors: 71% of kittens under eight weeks old came in as strays, against 60% of all cats [kitten].",
        "The pressure continued into 2026. In the first half of the year, 674,000 kittens entered shelters and rescues, and cat intake was up 59,000, or 3.5%, on the same period of 2025 [mid].",
      ],
    },
    {
      id: "public",
      h: "What the public thinks and does",
      p: [
        "In a public opinion poll commissioned by Alley Cat Allies, 81% of people said leaving a community cat outdoors is preferable to having it caught and euthanized [hpro] [aca].",
        "Many people look after these cats. Research cited by Humane World found that 29% of people in the US provide food for community cats, ranging from 15% to 47% depending on the community [hpro]. An older estimate in the same organisation's management guide puts it at more than 14% of the general public [guide]. The two figures come from different studies and are not directly comparable.",
      ],
    },
  ],
  method: [
    "Population figures are estimates published by Humane World for Animals and the ASPCA. No national count of community cats exists, and the estimates rest on local studies scaled up by human population.",
    "Shelter figures are Shelter Animals Count data for 2025, read from the ASPCA's statistics page, HumanePro's summary of the 2025 annual analysis, and Shelter Animals Count's own kitten analysis. We could not open the full annual report, so a separate return-to-field count is not given here. The kitten share comes from organisations that report age data, which is a subset of all shelters. The stray cat total is our own calculation from the published intake and stray share.",
    "The Alley Cat Allies count of local governments dates from 2013 and comes from an advocacy organisation. TNR outcome figures are from Spehar and Wolf (2019), a study of six shelters that chose to run these programmes, and from case studies collected by Humane World.",
  ],
  faqs: [
    { q: "How many feral cats are in the United States?", a: "There is no exact count. Humane World for Animals says estimates range from 10 to 90 million community cats and that the limited evidence suggests 30 to 40 million." },
    { q: "How many stray cats enter shelters each year?", a: "About 2,963,000 cats entered US shelters and rescues in 2025, and 60% of them arrived as strays, roughly 1.8 million by our arithmetic." },
    { q: "Does trap-neuter-return work?", a: "In the largest shelter study, covering 72,970 cats at six municipal shelters over three years, cat euthanasia fell by a median of 83% and cat intake by a median of 32%." },
    { q: "When is kitten season?", a: "Nationally, kitten intake at shelters peaks in May and again in September, according to Shelter Animals Count. Kittens were 59% of cat intake at reporting organisations in 2025." },
    { q: "What percentage of lost cats in shelters are returned to their owners?", a: "About 3% in 2025, compared with 19% of dogs, according to HumanePro's summary of Shelter Animals Count data." },
  ],
  sources: [
    ASPCA,
    HPRO,
    { id: "guide", name: "Humane World for Animals: Managing Community Cats, a guide for municipal leaders (March 2025)", url: "https://humanepro.org/sites/default/files/documents/humaneworld-guide-managing-community-cats-final-singlepgs_3-14-2025.pdf" },
    { id: "pos", name: "ASPCA: Position statement on community cats", url: "https://www.aspca.org/about-us/aspca-policy-and-position-statements/position-statement-feral-cat-management" },
    { id: "spehar", name: "Spehar and Wolf, Integrated return-to-field and targeted trap-neuter-vaccinate-return programs at six municipal animal shelters, Frontiers in Veterinary Science (2019)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6437086" },
    { id: "faun", name: "Faunalytics: Three years, six shelters, 72,970 cats (summary of Spehar and Wolf, 2019)", url: "https://faunalytics.org/?p=43492" },
    { id: "aca", name: "Alley Cat Allies: Support for trap-neuter-return rose ten-fold among local governments (May 16, 2013)", url: "https://alleycat.org/report-support-for-trap-neuter-return-for-cats-rose-ten-fold-among-local-governments-over-past-decade" },
    KITTEN,
    SAC_MID,
  ],
  related: ["cat-adoption-statistics", "animal-shelter-statistics", "shelter-euthanasia-statistics", "cat-ownership-statistics"],
};

export const petFostering: StatArticle = {
  slug: "pet-fostering-statistics",
  title: "Pet fostering statistics",
  seoTitle: "Pet Fostering Statistics 2026: Foster Homes and Outcomes",
  description: "93% of US shelters run a foster programme and 11% of Americans say they are fostering. A short foster stay made dogs 14 times likelier to be adopted.",
  answer: "93% of US animal shelters ran a foster programme in 2024, and 11% of Americans surveyed in 2025 said they were actively fostering. In a study of 51 shelters, dogs that spent one or two nights in a foster home were about 14 times more likely to be adopted.",
  ...D,
  dataYear: "2024 and 2025 data, published 2025 and 2026",
  keyStats: [
    "93% of physical shelters had a foster programme in 2024, up from 88% in 2022.",
    "The median shelter had 35 active foster caregivers in 2024, up from 15 in 2018.",
    "11% of Americans said they were actively fostering in 2025, down from 14% in 2024.",
    "59% would consider fostering if the costs of care were covered.",
    "Dogs given a one or two night foster stay were 14.3 times more likely to be adopted.",
    "Dogs taken on a brief outing were 5 times more likely to be adopted.",
    "Foster-based rescues adopt out 75% of their animals, against a shelter average of 56%.",
    "47% of people considering fostering fear they would end up adopting the pet.",
  ],
  sections: [
    {
      id: "shelters",
      h: "How many shelters use foster homes?",
      p: [
        "Almost all of them. Maddie's Fund surveys sheltering organisations every two years. In its survey covering 2024, which drew 1,423 responses from 963 physical shelters and 451 foster-based organisations, 93% of shelters had a foster programme. That was up from 88% in 2022 [maddie].",
        "Programmes have also grown. The median shelter had 35 active foster caregivers in 2024, compared with 15 in 2018. Among foster-based organisations the median rose from 11 to 18 [maddie].",
        "Foster care is still a minority route for most shelters. Only 16% of shelters placed more than half of their dogs in foster care, and 24% did so for cats [maddie].",
      ],
    },
    {
      id: "people",
      h: "How many people foster pets?",
      p: [
        "In Hill's Pet Nutrition's 2025 survey of 2,000 American adults, 11% said they were actively fostering, down from 14% a year earlier. Awareness rose over the same period: 55% were familiar with fostering programmes, up from 52% [hills].",
        "Willingness is far higher than participation. 59% said they would consider fostering if the costs of care were covered, although that was down from 64% in 2024. Among Gen Z and Millennials the figure was 71%, against 50% for Gen X and Baby Boomers [hills].",
        "The survey was online and self-reported, so the 11% is best read as a sign of interest and not as a count of foster homes.",
      ],
    },
    {
      id: "barriers",
      h: "What stops people from fostering?",
      p: [
        "The most common worry is emotional, not practical. 47% of prospective fosterers said they feared they would end up adopting the pet, seven points more than in 2024 [hills].",
        "One in five thought they could not afford it [hills], although shelters typically cover the costs of foster care [faun].",
      ],
      table: {
        caption: "Barriers named by people considering fostering, US, 2025 (Hill's Pet Nutrition)",
        head: ["Barrier", "Share"],
        rows: [
          ["Fear of adopting the foster pet", "47%"],
          ["Already have pets and lack space", "28%"],
          ["Lack of time", "25%"],
          ["Cannot afford a foster pet", "21%"],
          ["Would need to keep own pets separate", "20%"],
          ["Do not know what support shelters provide", "12%"],
        ],
      },
    },
    {
      id: "outcomes",
      h: "Does fostering improve adoption outcomes?",
      p: [
        "The strongest evidence is for very short placements. A study funded by Maddie's Fund and published in the journal Animals in 2023 followed 1,955 dogs at 51 US shelters that went on brief outings or temporary foster stays, and compared them with 25,946 dogs that did not [gunter].",
        "Dogs that went on an outing of a few hours were about 5.0 times more likely to be adopted. Dogs that had a foster stay of one or two nights were about 14.3 times more likely [gunter] [chew].",
        "The dogs chosen for these programmes had already waited longer than others, about 32 to 34 days against about 10. After the outing or stay, they waited a median of 5 days for an outcome [gunter].",
        "Safety was also measured. Across 2,934 outings and sleepovers, six bites were reported [chew].",
      ],
    },
    {
      id: "foster-to-adopt",
      h: "How often do foster carers adopt?",
      p: [
        "Less often than the fear of a \"foster fail\" suggests. In the same study, the person who took the dog out adopted it in 4.2% of brief outings and 12.0% of foster stays [gunter]. Most of the gain in adoptions came from other people.",
        "For longer placements, the researchers reported that fewer than 20% of caregivers who fostered for weeks during the pandemic went on to adopt their dogs [chew].",
      ],
    },
    {
      id: "rescues",
      h: "Foster-based rescues",
      p: [
        "Many rescue groups have no building and house every animal in a foster home. A Shelter Animals Count report published in November 2025 found these foster-based rescues account for 15% of national intake. They have a 75% adoption rate, compared with a shelter average of 56% [sacfoster].",
        "Their animals wait longer, a median of 46 days, though that figure is falling. More than half of their dogs, 51%, arrive as transfers from other organisations [sacfoster].",
        "Foster capacity is shifting between sectors. Shelter Animals Count data cited by Hill's show dog foster counts at rescue groups falling 27% between January 2023 and December 2024, from 10,823 to 7,929, while counts at government shelters rose 9%, from 14,873 to 16,148 [hills].",
      ],
    },
    {
      id: "motivators",
      h: "What would get more people fostering",
      p: ["Asked what would encourage them to foster, Americans in the Hill's survey chose these most often [hills]:"],
      list: [
        "Access to a trainer or expert: 74%.",
        "A foster pet with experience around other animals: 72%.",
        "Short-term options, such as weekend fostering: 71%.",
        "Financial compensation: 70%.",
      ],
    },
  ],
  method: [
    "Shelter programme figures are from Maddie's Fund's survey of dog and cat foster care covering 2024, carried out in early 2025. It is a voluntary survey of organisations, not a census. It reports the share of shelters placing more or less than half their animals in foster care, not the share of animals fostered.",
    "Public figures are from Hill's Pet Nutrition's 2025 State of Shelter Pet Adoption Report, an online survey of 2,000 Americans run from February 24 to March 12, 2025. Hill's is a pet food company. We found no national count of animals in foster care on a given day in the sources we could open.",
    "The adoption study (Gunter and colleagues, 2023) compared dogs that shelters chose for outings and stays with dogs that were not chosen, so it shows an association and not a controlled trial. Foster-based rescue figures are from Shelter Animals Count's summary of a report built on data from the software provider Pawlytics.",
  ],
  faqs: [
    { q: "What percentage of shelters have a foster programme?", a: "93% of physical shelters in 2024, up from 88% in 2022, according to Maddie's Fund's survey of 1,423 organisations." },
    { q: "How many Americans foster pets?", a: "11% of adults in a 2025 Hill's Pet Nutrition survey said they were actively fostering, down from 14% in 2024. 59% said they would consider it if costs were covered." },
    { q: "Does fostering help a dog get adopted?", a: "Yes. In a study of 51 shelters, dogs given a one or two night foster stay were about 14.3 times more likely to be adopted, and dogs taken on a brief outing about 5 times more likely." },
    { q: "How often do foster carers adopt their foster pet?", a: "In the 51-shelter study, caregivers adopted 4.2% of dogs they took on brief outings and 12.0% of dogs they hosted for a short stay." },
  ],
  sources: [
    { id: "maddie", name: "Maddie's Fund: Dog and Cat Foster Care Report, 2024 survey results (published June 2025)", url: "https://www.maddiesfund.org/assets/research/Dog-Cat-Foster-Care-Report-2024.pdf" },
    HILLS25,
    { id: "faun", name: "Faunalytics: Troubling trends in companion animal adoption (summary of the Hill's 2025 report)", url: "https://faunalytics.org/?p=89634" },
    { id: "gunter", name: "Gunter et al., The influence of brief outing and temporary fostering programs on shelter dog welfare, Animals (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668817/" },
    { id: "chew", name: "Maddie's Fund: Can short-term foster increase a dog's chances of adoption? (March 19, 2024)", url: "https://chewonthis.maddiesfund.org/2024/03/study-can-short-term-foster-increase-a-dogs-chances-of-adoption-exponentially/" },
    { id: "sacfoster", name: "Shelter Animals Count: National trends in foster-based rescue groups (November 21, 2025)", url: "https://shelteranimalscount.substack.com/p/new-data-report-national-trends-in" },
  ],
  related: ["animal-shelter-statistics", "dog-adoption-statistics", "cat-adoption-statistics"],
};

export const petRehoming: StatArticle = {
  slug: "pet-rehoming-statistics",
  title: "Pet rehoming and owner surrender statistics",
  seoTitle: "Pet Rehoming Statistics 2026: Owner Surrender in the US",
  description: "More than 1 million US households rehome a pet each year, and 30% of animals entering shelters in 2025 were given up by their owners. Reasons and sources.",
  answer: "More than 1 million US households rehome or surrender a pet each year, according to the ASPCA's national study. In 2025, 30% of the 5.8 million dogs and cats entering shelters were given up by their owners.",
  ...D,
  dataYear: "2025 shelter data; rehoming study published 2015",
  keyStats: [
    "An estimated 6.12 million households rehome a pet every five years, more than 1 million a year.",
    "6% of pet-owning households rehomed a pet in the previous five years.",
    "37% of rehomed pets went to a friend or relative and 36% to a shelter.",
    "30% of dogs and cats entering US shelters in 2025 were given up by their owners.",
    "Main reasons: pet-related problems 46%, family situations 27%, housing 18%.",
    "Top single reason in a 2025 survey: moving to housing that did not allow the pet, 21%.",
    "On one self-rehoming website, 87.1% of dogs and 85.7% of cats listed stayed out of shelters.",
    "95% of people considering surrender kept their pet when offered support.",
  ],
  sections: [
    {
      id: "how-many",
      h: "How many pets are rehomed each year?",
      p: [
        "The main national estimate comes from an ASPCA study led by Emily Weiss and published in the Open Journal of Animal Sciences in 2015. Researchers screened 12,245 past and present pet owners by telephone in late 2014 and found 590 who had rehomed a pet [weiss].",
        "That was 6% of pet-owning households in five years. Applied to 102 million pet-owning households, it gives about 6.12 million households rehoming a pet every five years [weiss], or more than 1 million a year [pr].",
        "The estimate counts households, not animals, and some households gave up more than one pet. We did not find a newer national study of the same kind, so this remains the reference figure despite its age.",
      ],
    },
    {
      id: "where",
      h: "Where do rehomed pets go?",
      p: [
        "Shelters receive only about a third. In the ASPCA study, slightly more pets went to a friend or family member than to a shelter [weiss].",
        "Dogs and cats differed. A friend or relative was the most common destination for dogs, at 41%. For cats the most common was a shelter, at 40% [weiss].",
      ],
      table: {
        caption: "Where rehomed pets went (Weiss et al., 2015)",
        head: ["Destination", "Share of rehomed pets"],
        rows: [["Friend or family member", "37%"], ["Shelter", "36%"], ["Veterinarian", "14%"], ["Someone not previously known", "11%"], ["Set free", "1%"]],
      },
    },
    {
      id: "surrender",
      h: "How much of shelter intake is owner surrender?",
      p: [
        "In 2025, 30% of the dogs and cats entering US shelters and rescues were surrendered by their owners, and 59% arrived as strays [aspca]. The share was the same for both species, 30% of dogs and 30% of cats [hpro].",
        "Total intake was about 5,789,000 animals [hpro], so owner surrender accounts for roughly 1.7 million dogs and cats a year, by our arithmetic.",
        "The share has edged up. It was 29% in 2024 [hills] and rose by one point in 2025 [hpro].",
      ],
    },
    {
      id: "reasons",
      h: "Why do people give up their pets?",
      p: [
        "The ASPCA study grouped the main reason into three categories: something about the pet (46%), a family situation (27%) and housing (18%) [weiss].",
        "Within pet-related reasons, 35% cited aggression, 29% destructive behaviour and 26% health problems the owner could not afford to treat. Within family reasons, 44% cited a family member's health troubles and 24% allergies. Within housing reasons, 43% said the landlord did not allow pets and 39% lacked space [weiss] [pr].",
        "Income changes the picture. Owners with household income under $50,000 were more likely to rehome because of cost or housing than because of the pet, and among renters housing was the number one reason [pr].",
        "A more recent survey points the same way. Among Americans in Hill's Pet Nutrition's 2025 survey who had given up a pet, the most common reasons were moving to housing that did not allow the pet (21%), financial difficulties (20%), training issues (16%), allergies or health issues (14%) and pets not getting along (11%) [hills].",
      ],
      table: {
        caption: "Reasons given on a self-rehoming website, 2017 to 2021 (Ly and Protopopova, 2023)",
        head: ["Reason", "Dogs", "Cats"],
        rows: [
          ["Personal issues", "35.9%", "15.2%"],
          ["Housing issues", "23.5%", "26.2%"],
          ["Behavioural issues", "17.3%", "15.4%"],
          ["Human health issues", "8.5%", "15.6%"],
          ["Abandoned or found animal", "8.1%", "20.7%"],
          ["Cost issues", "4.1%", "4.6%"],
          ["None listed", "2.4%", "2.2%"],
        ],
      },
    },
    {
      id: "housing",
      h: "Housing as a reason, across studies",
      p: [
        "Housing appears near the top of almost every study, but its measured share varies with the method. A Best Friends Animal Society review of the research lists 29.1% of dog surrenders and 26.5% of cat surrenders in a 1990s multi-shelter study, where it ranked first for dogs and second for cats [bf].",
        "Two large analyses of shelter software records found lower shares: 14.1% of surrendered pets in 2009 and 13.7% between January 2018 and September 2020, the latter based on more than a million records [bf].",
      ],
    },
    {
      id: "direct",
      h: "Direct rehoming platforms",
      p: [
        "Self-rehoming websites let an owner find a new home without the pet entering a shelter. The best published data are for Rehome, run by Adopt a Pet. Researchers at the University of British Columbia analysed 148,826 listings from January 2017 to May 2021: 100,342 dogs and 48,484 cats [ly].",
        "Most of those pets never reached a shelter. 87.1% of dogs and 85.7% of cats were either adopted into a new home or kept by their owner. 12.9% of dogs and 14.3% of cats were eventually relinquished to a shelter or rescue [ly].",
        "A sizeable share were not rehomed at all: 32.9% of listed dogs and 30.3% of listed cats stayed with their original owner [ly].",
        "Pets on the platform are mostly adults. Adopt a Pet reports that 16% of rehomed dogs are puppies and 20% of rehomed cats are kittens, and that 84% of the dogs and 94% of the cats are housetrained [aap].",
      ],
    },
    {
      id: "prevention",
      h: "What keeps pets in their homes",
      p: [
        "Lower-income owners in the ASPCA study were asked what might have helped. The most common answers were free or low-cost veterinary care (40%), free or low-cost training or behaviour help (34%) and access to pet-friendly housing (33%) [pr].",
        "In the Hill's survey, two-thirds of people who had given up a pet said support would have helped them keep it, and 95% of people considering surrender who were offered support or resources kept their pet [hills].",
      ],
    },
  ],
  method: [
    "The national rehoming estimate is from Weiss, Gramann, Spain and Slater, \"Goodbye to a Good Friend: An Exploration of the Re-Homing of Cats and Dogs in the U.S.\", Open Journal of Animal Sciences, 2015, and the ASPCA's press release about it. The survey was carried out in 2014. It measures households, and the percentages for specific reasons are shares within each category, not of all rehomed pets.",
    "Shelter intake shares are Shelter Animals Count data for 2025 as published by the ASPCA and HumanePro. The figure of about 1.7 million surrendered animals is our own calculation: 30% of 5,789,000.",
    "The Hill's figures come from an online survey of 2,000 Americans in February and March 2025. The self-rehoming study covers one website, whose users may differ from owners who go straight to a shelter. Studies of reasons use different categories, so their percentages should not be compared directly.",
  ],
  faqs: [
    { q: "How many pets are rehomed each year in the US?", a: "The ASPCA's national study estimated that 6.12 million households rehome a pet every five years, which is more than 1 million households a year." },
    { q: "What percentage of shelter animals are surrendered by their owners?", a: "30% of dogs and cats entering US shelters and rescues in 2025, according to Shelter Animals Count data published by the ASPCA. 59% arrived as strays." },
    { q: "What is the most common reason for giving up a pet?", a: "In the ASPCA study, pet-related problems such as aggression, destructive behaviour and health issues were the main reason for 46% of households, followed by family situations (27%) and housing (18%)." },
    { q: "Do rehomed pets usually go to a shelter?", a: "No. In the ASPCA study 37% went to a friend or family member and 36% to a shelter. 14% went to a veterinarian and 11% to someone the owner did not know." },
    { q: "Do self-rehoming websites keep pets out of shelters?", a: "In a study of 148,826 listings on Adopt a Pet's Rehome platform, 87.1% of dogs and 85.7% of cats were adopted into a new home or kept by their owner." },
  ],
  sources: [
    { id: "weiss", name: "Weiss et al., Goodbye to a Good Friend: An Exploration of the Re-Homing of Cats and Dogs in the U.S., Open Journal of Animal Sciences (2015)", url: "https://www.aspcapro.org/sites/default/files/Goodbye%20to%20a%20Good%20Friend.pdf" },
    { id: "pr", name: "ASPCA: More than 1 million households forced to give up their beloved pet each year (December 8, 2015)", url: "https://www.aspca.org/about-us/press-releases/more-1-million-households-forced-give-their-beloved-pet-each-year-aspca" },
    ASPCA,
    HPRO,
    HILLS25,
    REHOME_STUDY,
    REHOME_BLOG,
    { id: "bf", name: "Best Friends Animal Society: literature review on housing and pet surrender (2024)", url: "https://bestfriends.org/sites/default/files/2024-05/Literature%20Review%20-%20Housing.pdf" },
  ],
  related: ["pet-friendly-housing-statistics", "animal-shelter-statistics", "cost-of-owning-a-pet-statistics", "vet-cost-statistics"],
};

export const wherePeopleGetPets: StatArticle = {
  slug: "where-people-get-pets-statistics",
  title: "Where people get their pets: statistics",
  seoTitle: "Where Do People Get Their Pets? Statistics for Dogs and Cats",
  description: "25% of US dogs come from friends or relatives and 18% from breeders; 23% of cats are found as strays. Shelter, rescue, breeder and pet store shares by survey.",
  answer: "Friends and relatives are the most common source of pets in the US: about 25% of dogs and 25% of cats, according to the AVMA's 2025 survey. Breeders supply about 18% of dogs but under 5% of cats, and 23% of cats are found roaming. Shelters and rescues account for roughly a quarter to a third of each species, depending on the survey.",
  ...D,
  dataYear: "2024 and 2025 surveys; 2025 shelter data",
  keyStats: [
    "Dogs from friends or relatives: 25.3%. From a breeder: 18.4% (AVMA, 2025).",
    "Cats from friends or relatives: 24.7%. Found roaming: 23.3%. From a breeder: 4.6% (AVMA, 2025).",
    "Shelter and rescue combined: 33% of dogs and 37% of cats in APPA's 2024 report.",
    "Pet stores supply about 13% of dogs and 11% of cats, by our sum of AVMA's two pet store categories.",
    "4.2 million dogs and cats were adopted from US shelters and rescues in 2025.",
    "63% of Americans say they would be likely to adopt from a shelter in future.",
    "80% of people who have adopted from a shelter would do so again.",
  ],
  sections: [
    {
      id: "overview",
      h: "Where do Americans get their dogs and cats?",
      p: [
        "There are three regular national surveys, and they do not agree exactly, because each words the question and the answer options differently. The pattern they show is consistent.",
        "For dogs, the three main sources are friends and family, shelters and rescues, and breeders, each supplying roughly a fifth to a third. For cats, breeders barely feature. Cats come from friends and family, from shelters and rescues, or straight off the street.",
        "The most detailed breakdown is in the American Veterinary Medical Association's 2025 Pet Ownership and Demographics Sourcebook, as published by HumanePro [hpro].",
      ],
      table: {
        caption: "Where owners got their pets (AVMA 2025 Pet Ownership and Demographics Sourcebook, via HumanePro)",
        head: ["Source", "Dogs", "Cats"],
        rows: [
          ["Friends or relatives", "25.3%", "24.7%"],
          ["Breeder", "18.4%", "4.6%"],
          ["Rescue group", "9.7%", "7.6%"],
          ["Shelter or humane society", "9.4%", "9.6%"],
          ["Independent pet store", "9.1%", "7.5%"],
          ["Rescue event at a pet store", "7.4%", "6.7%"],
          ["Found roaming", "4.9%", "23.3%"],
          ["Received as a gift", "4.4%", "3.3%"],
          ["Chain pet store", "3.8%", "3.5%"],
          ["Bred at home", "2.9%", "3.7%"],
        ],
      },
    },
    {
      id: "dogs",
      h: "Where people get dogs",
      p: [
        "In the AVMA survey, 25.3% of dogs came from friends or relatives and 18.4% from a breeder. Shelters, rescue groups and rescue events at pet stores together account for 26.5%, by our sum of the three categories [hpro].",
        "The American Pet Products Association's 2024 Dog and Cat Report gives a similar order with higher shelter numbers: 23% of dogs from a breeder, 20% from friends or relatives, 19% from a shelter and 14% from a rescue [hpro]. Shelter and rescue together come to 33%, our sum.",
        "Hill's Pet Nutrition's 2025 survey of 2,000 Americans found 33% of dog owners got their dog from family or a friend, 24% from a shelter or rescue and 24% from a breeder. A further 10% adopted through a shelter at a pet store, 10% found a stray and 8% bought from a pet store [hills]. Its late 2025 survey again found nearly one in four dog owners had used a shelter or rescue [hills26].",
      ],
    },
    {
      id: "cats",
      h: "Where people get cats",
      p: [
        "Cats are far more likely than dogs to be taken in as strays. In the AVMA survey 23.3% of cats were found roaming, against 4.9% of dogs. Only 4.6% of cats came from a breeder [hpro].",
        "APPA's 2024 report has shelters and strays level: 24% of cats from a shelter, 24% found roaming, 23% from friends or relatives and 13% from a rescue [hpro].",
        "Hill's 2025 survey gives 23% from family or a friend, 22% found as a stray, 16% from a shelter or rescue and 3% from a breeder [hills].",
      ],
    },
    {
      id: "compare",
      h: "Why the surveys differ",
      p: [
        "Shelter and rescue adoption ranges from 16% to 37% for cats and from 24% to 33% for dogs across these surveys. The gap is mostly about definitions.",
      ],
      table: {
        caption: "Share of pets from shelters and rescues, by survey",
        head: ["Survey", "Dogs", "Cats", "What is counted"],
        rows: [
          ["AVMA 2025", "26.5%", "23.9%", "Shelter, rescue group and rescue event at a pet store (our sum)"],
          ["APPA 2024", "33%", "37%", "Shelter plus rescue (our sum)"],
          ["Hill's 2025", "24%", "16%", "Shelter or rescue; adoptions at pet stores listed separately at 10% and 7%"],
        ],
      },
    },
    {
      id: "pet-stores",
      h: "Pet stores",
      p: [
        "Pet stores are a smaller channel. The AVMA survey separates independent stores (9.1% of dogs, 7.5% of cats) from chains (3.8% and 3.5%) [hpro]. Added together, that is about 13% of dogs and 11% of cats, by our arithmetic.",
        "Rescue events held inside pet stores are counted separately, at 7.4% of dogs and 6.7% of cats [hpro]. These are shelter and rescue adoptions that happen to take place in a store.",
        "Hill's 2025 survey found 8% of dog owners and 3% of cat owners had bought from a pet store [hills].",
      ],
    },
    {
      id: "shelter-volume",
      h: "How many pets come from shelters each year",
      p: [
        "US shelters and rescues adopted out 4.2 million dogs and cats in 2025: about 2 million dogs and about 2.2 million cats [aspca].",
        "The two species are moving in different directions. In the first half of 2026 there were 1 million cat adoptions, 13.2% more than in the same period of 2016. Dog adoptions, at 1.1 million, were still 72,000 below their 2016 level [mid].",
      ],
    },
    {
      id: "intent",
      h: "Where people say they will get their next pet",
      p: [
        "Stated intent runs well ahead of behaviour. 63% of Americans say they would be likely to adopt from a shelter in future [hills26].",
        "Experience matters. Among people who have adopted from a shelter before, 80% would do so again [hills26], compared with 56% of those who never have [faun].",
      ],
    },
  ],
  method: [
    "Acquisition figures are from three surveys: the AVMA's 2025 Pet Ownership and Demographics Sourcebook and APPA's Dog and Cat 2024 Report, both as published on HumanePro's \"Pets by the numbers\" page, and Hill's Pet Nutrition's State of Shelter Pet Adoption surveys. We did not have access to the AVMA or APPA reports themselves, and we could not confirm acquisition figures from APPA's 2025 or 2026 reports.",
    "The surveys conflict on shelter and rescue shares because they define categories differently, and we show each separately instead of picking one. The APPA figures on HumanePro list only the leading sources. The Hill's shares for dogs add to more than 100%, which suggests respondents could name more than one source. Hill's is a pet food company and APPA is a trade association.",
    "Combined shelter, rescue and pet store shares are our own sums of the published categories. Adoption counts are Shelter Animals Count data as published by the ASPCA.",
  ],
  faqs: [
    { q: "Where do most people get their dogs?", a: "Friends and relatives are the largest single source in the AVMA's 2025 survey at 25.3%, followed by breeders at 18.4%. Shelters, rescue groups and rescue events together account for about 26.5%." },
    { q: "Where do most people get their cats?", a: "From friends or relatives (24.7%) or by taking in a cat found roaming (23.3%), according to the AVMA's 2025 survey. Only 4.6% of cats come from a breeder." },
    { q: "What percentage of pets are adopted from shelters?", a: "It depends on the survey. Shelter and rescue combined account for 33% of dogs and 37% of cats in APPA's 2024 report, and about 26.5% of dogs and 23.9% of cats in the AVMA's 2025 survey." },
    { q: "What percentage of dogs come from breeders?", a: "Between 18% and 24%: 18.4% in the AVMA's 2025 survey, 23% in APPA's 2024 report and 24% in Hill's 2025 survey." },
    { q: "How many pets are adopted from shelters each year?", a: "4.2 million dogs and cats in 2025: about 2 million dogs and 2.2 million cats, according to Shelter Animals Count data published by the ASPCA." },
  ],
  sources: [
    HPRO,
    HILLS25,
    HILLS26,
    { id: "faun", name: "Faunalytics: Troubling trends in companion animal adoption (summary of the Hill's 2025 report)", url: "https://faunalytics.org/?p=89634" },
    ASPCA,
    SAC_MID,
  ],
  related: ["pet-ownership-statistics", "dog-adoption-statistics", "cat-adoption-statistics", "dog-ownership-statistics"],
};

export const puppiesAndKittens: StatArticle = {
  slug: "puppy-and-kitten-statistics",
  title: "Puppy and kitten statistics",
  seoTitle: "Puppy and Kitten Statistics 2026: Shelters, Costs & Sources",
  description: "Kittens were 59% of cats entering US shelters in 2025, and puppies were 29% of dogs in 2024. Kitten season, first-year costs and puppy mill estimates.",
  answer: "Kittens made up 59% of cats entering US shelters in 2025, and puppies under five months made up 29% of dogs in 2024, about 841,000 animals. A puppy's annual running costs are $1,460 to $6,745, according to Rover's 2026 figures.",
  ...D,
  dataYear: "2024 to 2026 data",
  keyStats: [
    "Kittens were 59% of cat intake at reporting shelters and rescues in 2025.",
    "841,000 puppies under five months entered US shelters and rescues in 2024, 29% of all dogs.",
    "674,000 kittens entered shelters and rescues in the first half of 2026.",
    "Kitten intake peaks in May and again in September.",
    "Neonatal kittens have a 35% non-live outcome rate, the highest of any age group.",
    "Annual running costs for a puppy: $1,460 to $6,745. For a kitten: $840 to $3,665.",
    "A dog from a breeder costs $675 to $4,440; a dog adoption fee is $50 to $500.",
    "Humane World for Animals estimates there are 10,000 puppy mills in the US.",
  ],
  sections: [
    {
      id: "kittens",
      h: "How many kittens enter shelters?",
      p: [
        "Kittens are the majority of cats that shelters take in. In 2025, neonates, weaned kittens and juveniles together made up 59% of all cat intake at organisations reporting to Shelter Animals Count [kitten]. The year before, kittens aged five months and under were 57% of feline intake [nkc].",
        "Total cat intake in 2025 was about 3 million [aspca]. If the 59% share held nationally, that would be roughly 1.7 to 1.8 million kittens, by our arithmetic.",
        "The numbers are still rising. In the first half of 2026, 674,000 kittens entered shelters and rescues, and 311,000 juvenile cats entered care, the highest mid-year total on record [mid].",
        "Government shelters see the youngest animals. In the first half of 2025, 18% of the cats they took in were neonates under four weeks old and 20% were weaned kittens of four to eight weeks. At rescues, neonates were 7% of intake [org].",
      ],
    },
    {
      id: "kitten-season",
      h: "When is kitten season?",
      p: [
        "Kitten intake follows the breeding season of outdoor cats. Nationally it peaks sharply in May and again in September, though the timing varies by region [kitten].",
        "Most young kittens come from outdoors. 71% of kittens under eight weeks old entered as strays and 16% were surrendered by owners. Of the remaining 12%, nearly half were born in a shelter's care [kitten].",
        "In 2025, intake of neonates fell 2%, while intake of weaned kittens rose 4% and juveniles 5% [kitten].",
      ],
    },
    {
      id: "kitten-outcomes",
      h: "What happens to young kittens",
      p: [
        "Very young kittens are the most fragile animals in the shelter system. Among kittens under eight weeks at intake that had an outcome in 2025, 56% were adopted, 16% were transferred and 26% had a non-live outcome. For neonates the non-live rate was 35% [kitten].",
        "Kittens also account for a large part of all cat deaths in shelters. In 2024 data, kittens made up almost 60% of feline non-live outcomes [nkc].",
        "Much of that loss is not euthanasia. Shelter Animals Count data cited by Hill's Pet Nutrition show that more than 43% of kittens aged up to eight weeks that died did so unassisted, compared with 11% of adult cats [hills]. This is why shelters ask for foster homes every spring.",
      ],
      table: {
        caption: "Outcomes for kittens under eight weeks old at intake, 2025 (Shelter Animals Count)",
        head: ["Outcome", "Share"],
        rows: [["Adopted", "56%"], ["Transferred to another organisation", "16%"], ["Non-live outcome", "26%"], ["Non-live outcome, neonates only", "35%"]],
      },
    },
    {
      id: "puppies",
      h: "How many puppies enter shelters?",
      p: [
        "About 841,000 puppies under five months old entered US shelters and rescues in 2024, according to Shelter Animals Count. That was 29% of all dogs taken in, and 29,000 more puppies than in 2023 [puppy].",
        "We could not confirm the equivalent figure for 2025 from the sources we were able to open, so the 2024 figure is the latest shown here.",
        "Puppies are usually adopted quickly, but not always. Best Friends Animal Society reports that 3.8% of puppies admitted in 2025 to the roughly 400 shelters in its data alliance were still there after 60 days. It estimates that this represents about 21,500 puppies a year nationally [bf].",
      ],
    },
    {
      id: "costs",
      h: "What do a puppy and a kitten cost?",
      p: [
        "Rover's 2026 cost figures put a puppy's annual running costs at $1,460 to $6,745, before the price of the dog itself. Costs fall by about 21% when the puppy becomes an adult, to $1,930 to $5,305 a year at the adult stage [rdog].",
        "The purchase price depends on the source. A dog adoption fee runs from $50 to $500, and a puppy or a particular breed can cost up to $500 more to adopt than a senior or mixed-breed dog. A dog from a breeder costs $675 to $4,440 [rdog].",
        "Kittens are cheaper. Rover puts upfront costs for a cat at $705 to $2,960 and annual costs for a kitten at $840 to $3,665. A cat adoption fee is $50 to $155, up 11% on the year before [rcat].",
      ],
      table: {
        caption: "Typical costs for a puppy and a kitten, 2026 (Rover)",
        head: ["Item", "Puppy", "Kitten"],
        rows: [
          ["Annual running costs", "$1,460 to $6,745", "$840 to $3,665"],
          ["Adoption fee", "$50 to $500", "$50 to $155"],
          ["Spay or neuter", "$300 to $800", "$165 to $195"],
          ["Pet insurance, per year", "$175 to $880", "$120 to $835"],
          ["Food (and treats, for kittens), per year", "$575 to $4,775", "$320 to $1,870"],
        ],
      },
    },
    {
      id: "puppy-mills",
      h: "Puppy mill estimates",
      p: [
        "There is no official count of puppy mills, meaning high-volume commercial breeders with poor welfare standards. The most cited figures are estimates by Humane World for Animals, an advocacy organisation formerly called the Humane Society of the United States.",
        "In its January 2026 fact sheet, Humane World estimates that there are 10,000 puppy mills in the US, licensed and unlicensed, holding about 500,000 dogs kept for breeding. It estimates that 1,997,342 puppies from puppy mills are sold each year [hw].",
        "The firmer numbers concern licensed breeders. Humane World counts 1,912 USDA-licensed facilities breeding dogs for the pet trade, with an estimated 108,966 breeding dogs producing an estimated 665,781 puppies a year. The national estimate assumes two unlicensed facilities for every licensed one [hw].",
      ],
    },
    {
      id: "rehomed",
      h: "Puppies and kittens given up by owners",
      p: [
        "Young animals are a minority of pets that owners rehome directly. On Adopt a Pet's Rehome platform, 16% of rehomed dogs are puppies and 20% of rehomed cats are kittens. Adults are the largest group, at 40% of dogs and 43% of cats [aap].",
      ],
    },
  ],
  method: [
    "Shelter figures are Shelter Animals Count data. The 2025 kitten figures are from its April 2026 analysis and cover organisations that report animals' ages, a subset of all shelters. The 2024 puppy figure is from press coverage of Shelter Animals Count's data, and we could not open the full 2025 annual report to update it. The national kitten estimate is our own calculation and assumes the reported share applies to all shelters.",
    "Shelter Animals Count's kitten analysis also states that intake of kittens under five months rose 6% in 2025, which does not fit the changes it gives for each age group, so we have left that figure out. The mid-year press release gives separate figures for kittens and juvenile cats without saying how the two overlap.",
    "Cost figures are from Rover's 2026 cost pages for dogs and cats. Rover is a pet care marketplace and its ranges are estimates. Its cat page gives slightly different food ranges in its text and its table, and we used the table. Puppy mill figures are Humane World for Animals' own estimates and rest on assumptions it states, including 9.4 puppies per breeding female per year.",
  ],
  faqs: [
    { q: "What percentage of shelter cats are kittens?", a: "Kittens made up 59% of cat intake at shelters and rescues reporting to Shelter Animals Count in 2025, up from 57% in 2024." },
    { q: "How many puppies enter shelters each year?", a: "About 841,000 puppies under five months old entered US shelters and rescues in 2024, which was 29% of all dogs taken in." },
    { q: "When is kitten season?", a: "Kitten intake at US shelters peaks in May and again in September, according to Shelter Animals Count, with some regional variation." },
    { q: "How much does a puppy cost in the first year?", a: "Rover's 2026 figures put a puppy's annual running costs at $1,460 to $6,745, on top of an adoption fee of $50 to $500 or a breeder price of $675 to $4,440." },
    { q: "How many puppy mills are there in the US?", a: "Humane World for Animals estimates 10,000, licensed and unlicensed. It counts 1,912 USDA-licensed facilities breeding dogs for the pet trade." },
  ],
  sources: [
    KITTEN,
    { id: "nkc", name: "National Kitten Coalition: Statistics (Shelter Animals Count 2024 data)", url: "https://kittencoalition.org/news-events/statistics/" },
    ASPCA,
    SAC_MID,
    { id: "org", name: "Shelter Animals Count: How organization type shapes shelter trends in 2025 (October 27, 2025)", url: "https://shelteranimalscount.substack.com/p/how-organization-type-shapes-shelter" },
    HILLS25,
    { id: "puppy", name: "PetsRadar via AOL: More than 840,000 puppies under five months old entered US shelters last year (Shelter Animals Count 2024 data)", url: "https://www.aol.com/more-840-000-puppies-under-115000751.html" },
    { id: "bf", name: "Best Friends Animal Society: We don't need to worry about puppy adoptions, right? (April 8, 2026)", url: "https://bestfriends.org/node/695108" },
    { id: "rdog", name: "Rover: The cost of dog parenthood in 2026", url: "https://www.rover.com/blog/cost-of-dog-parenthood/" },
    { id: "rcat", name: "Rover: The cost of cat parenthood in 2026", url: "https://www.rover.com/blog/cost-of-cat-parenthood/" },
    { id: "hw", name: "Humane World for Animals: Puppy mill facts and figures (January 2026)", url: "https://www.humaneworld.org/sites/default/files/docs/Puppy_Mill_Facts_and_Figures_Jan_2026.pdf" },
    REHOME_BLOG,
  ],
  related: ["animal-shelter-statistics", "cat-adoption-statistics", "dog-adoption-statistics", "cost-of-owning-a-pet-statistics"],
};
