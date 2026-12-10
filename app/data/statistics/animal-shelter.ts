import type { StatArticle } from "./types";

export const animalShelter: StatArticle = {
  slug: "animal-shelter-statistics",
  title: "Animal shelter and pet adoption statistics",
  seoTitle: "Animal Shelter & Pet Adoption Statistics 2026 (US Data)",
  description: "5.8 million dogs and cats entered US shelters in 2025 and 4.2 million were adopted. Intake, adoption, return-to-owner and euthanasia figures, with sources.",
  answer: "About 5.8 million dogs and cats entered US shelters and rescues in 2025: 2.8 million dogs and 3 million cats. Around 4.2 million were adopted, about 904,000 were returned to their owner or to the field, and about 597,000 were euthanized.",
  published: "2026-12-11",
  updated: "2026-12-11",
  dataYear: "2025 data, published February 2026",
  keyStats: [
    "5.8 million dogs and cats entered US shelters and rescues in 2025, 2% fewer than in 2024.",
    "2.8 million were dogs and 3 million were cats.",
    "59% arrived as strays and 30% were surrendered by their owners.",
    "4.2 million were adopted: about 2 million dogs and 2.2 million cats.",
    "542,000 dogs were returned to their owners; 362,000 cats were returned to an owner or to the field.",
    "About 597,000 were euthanized: 320,000 dogs and 277,000 cats.",
    "The national euthanasia rate has fallen from 10% in 2019 to 8% in 2025.",
    "Dogs, large dogs especially, are staying in shelters longer than they did five years ago.",
  ],
  sections: [
    {
      id: "intake",
      h: "How many animals enter US shelters each year?",
      p: [
        "In 2025, 5.8 million dogs and cats came into US shelters and rescues from their communities [aspca]. That was 2% lower than 2024, or about 121,000 fewer animals [sac]. Cats slightly outnumbered dogs: 3 million cats against 2.8 million dogs [aspca].",
        "Spread across the year, that is close to 16,000 dogs and cats arriving every day. The daily figure is our arithmetic, and the real flow is far from even: cat intake climbs sharply in spring and summer, when kittens are born, and falls in winter.",
        "The figures come from Shelter Animals Count, the national database for shelter statistics. It became a programme of the ASPCA in 2025, and its 2025 report marks ten years of national data collection [sac]. Its mid-year analysis drew on nearly 14,000 shelters and rescues [pfi], which makes it the broadest picture available of what happens to homeless pets in the United States.",
      ],
    },
    {
      id: "sources-of-intake",
      h: "Where do shelter animals come from?",
      p: [
        "Most were found, not given up. Strays made up 59% of intake in 2025, and owner surrenders 30% [aspca]. The remainder arrive by other routes, such as seizures by animal control, returns of adopted animals, or animals born in care.",
        "The split matters because the two groups need different responses. A stray dog very often has an owner looking for it, so identification and fast reunification are what help. A surrendered pet usually reflects a problem in the home, commonly housing, cost or behaviour, and is better addressed before the animal ever reaches a shelter.",
        "That is why shelters increasingly invest in services that keep pets where they are: pet food banks, low-cost veterinary care, help with pet deposits, and rehoming tools that let an owner find a new home directly.",
      ],
    },
    {
      id: "adoption",
      h: "Pet adoption statistics",
      p: [
        "About 4.2 million shelter animals were adopted in 2025, a rise of 0.7% on 2024 [sac]. Roughly 2 million were dogs and 2.2 million were cats [aspca].",
        "Measured against intake, that is about 71 adoptions for every 100 dogs that came in and about 73 for every 100 cats. These ratios are our own calculation and are only a rough guide, because animals adopted in one year may have arrived in the previous one.",
        "Adoption is by far the most common way out of a shelter. In the first half of 2025 it accounted for 69% of all outcomes nationwide [maddies]. The ASPCA's reading of the full-year numbers is sober, though: adoptions held up, but not by enough to bring down the number of dogs and cats waiting in shelters [aspca].",
        "At about 11,500 adoptions a day on average, the system moves a very large number of animals. The difficulty is that intake runs a few thousand a day higher, and the gap has to be closed by reunification, transfer or euthanasia.",
      ],
      table: {
        caption: "What happened to dogs and cats in US shelters, 2025",
        head: ["Outcome", "Dogs", "Cats", "Total"],
        rows: [
          ["Entered a shelter or rescue", "2.8 million", "3.0 million", "5.8 million"],
          ["Adopted", "about 2.0 million", "about 2.2 million", "4.2 million"],
          ["Returned to owner (cats: owner or field)", "542,000", "362,000", "904,000"],
          ["Transferred to another organisation", "530,000", "376,000", "906,000"],
          ["Euthanized", "320,000", "277,000", "about 597,000"],
        ],
      },
    },
    {
      id: "lost-pets",
      h: "How many lost pets are returned to their owners?",
      p: [
        "In 2025 shelters returned 542,000 dogs to their owners [aspca]. Set against the 2.8 million dogs that came in, that is about one in five. For cats the comparable figure was 362,000, and it includes cats returned to the field, meaning healthy outdoor cats that are sterilised and released where they were found [aspca]. That is about one in eight of the 3 million cats taken in.",
        "The gap between dogs and cats is long-standing. The reasons usually given are that dogs are more likely to wear a tag or carry a registered microchip, and that owners start looking for a missing dog sooner, while a missing cat is often expected to come home by itself.",
        "Since 59% of shelter intake is strays [aspca], reunification is one of the largest opportunities in animal welfare. Every lost pet that gets home quickly is one that never needs a kennel, an adoption or a transfer. A current microchip registration, a collar tag with a phone number, and a fast local alert when a pet goes missing all raise the odds.",
      ],
    },
    {
      id: "euthanasia",
      h: "Shelter euthanasia statistics",
      p: [
        "Approximately 597,000 dogs and cats were euthanized in US shelters in 2025: about 320,000 dogs and 277,000 cats [aspca]. Both numbers fell from 2024, by nearly 7% for dogs and 2% for cats [aspca].",
        "The longer trend is downward too. The national euthanasia rate was 10% in 2019 and 8% in 2025 [aspca].",
        "Two things about these figures are easy to miss. First, more dogs than cats are now euthanized, even though more cats enter shelters. Second, shelters now have a live outcome for healthy outdoor cats that are not suited to adoption: return-to-field programmes, which are counted alongside returns to owners in the table above.",
      ],
    },
    {
      id: "transfers",
      h: "Transfers between shelters and rescues",
      p: [
        "About 530,000 dogs and 376,000 cats were transferred from one organisation to another in 2025 [aspca]. Transfers move animals from crowded shelters to places with more adopters or more space, often across state lines.",
        "A transfer is not a final outcome. The receiving organisation still has to find the animal a home, which is one reason national totals for intake and outcomes never match exactly. It also means the same animal can appear in more than one organisation's records, which is why the headline intake figure counts only animals coming in from the community.",
      ],
    },
    {
      id: "capacity",
      h: "Why shelters are still full",
      p: [
        "Intake is slightly down and adoptions are slightly up, yet many shelters report being at or over capacity. Shelter Animals Count describes the 2025 picture as overall stability with ongoing capacity pressure [sac]. The explanation is length of stay.",
        "Dogs, and large dogs in particular, now stay in shelters longer than they did five years ago [aspca]. An animal that stays twice as long occupies a kennel twice as long, so a shelter can be full with fewer animals coming through the door. There was some relief in 2025, when the median time to adoption fell at government shelters, shelters with municipal contracts and private shelters alike [aspca].",
        "The first half of 2025 showed the same tension: intake fell 4% to about 2.8 million animals, and adoptions fell 1% to about 1.9 million, while shelters continued to report staffing and veterinary shortages [pfi].",
        "The species have moved in different directions, which is why Shelter Animals Count stresses species-specific shifts rather than a single national story [sac]. Large dogs are the hardest animals to place. Housing restrictions on size and breed, and the cost of feeding and insuring a big dog, narrow the pool of adopters.",
      ],
    },
    {
      id: "terms",
      h: "Shelter terms used in these statistics",
      p: [
        "Shelter data comes with its own vocabulary. Knowing the terms makes it easier to compare one report, or one shelter, with another.",
      ],
      list: [
        "Community intake: animals coming in from the public or from the street, as strays, owner surrenders or seizures. It excludes animals transferred in from another shelter, so that no animal is counted twice. The 5.8 million figure is community intake.",
        "Stray: an animal found without an owner present. Many strays are lost pets with a home, which is why reunification matters so much.",
        "Owner surrender: a pet given up by the person who owns it, also called relinquishment.",
        "Live outcome: any result where the animal leaves alive. Adoption, return to owner, return to field and transfer are all live outcomes.",
        "Return to owner: a lost pet is reunited with its family, sometimes shortened to RTO.",
        "Return to field: a healthy outdoor cat is sterilised, vaccinated and released where it was found, in place of being held for an adoption that is unlikely.",
        "Transfer: an animal moves to another shelter or rescue, usually one with more space or more adopters.",
        "Length of stay: the number of days between an animal arriving and leaving. It is the main driver of how full a shelter is.",
        "Euthanasia rate and live release rate: the share of animals euthanized, and the share leaving alive. Organisations calculate these in slightly different ways, so compare rates only when the method is the same.",
      ],
    },
    {
      id: "what-helps",
      h: "What the numbers suggest would help",
      p: [
        "Read together, the figures point to where effort pays off most.",
      ],
      list: [
        "Reunite more strays. With 59% of intake arriving as strays, better identification and faster lost-pet alerts would cut intake more than any other single change.",
        "Keep pets in their homes. Owner surrenders are 30% of intake. Help with cost, housing and behaviour reaches those animals before they need a kennel.",
        "Shorten stays for large dogs. Foster homes, adoption events and fee waivers aimed at big dogs free the most kennel space.",
        "Support cat programmes. Return-to-field and community sterilisation have reduced cat euthanasia and reduce the number of kittens born each spring.",
        "Adopt or foster. Adoption already accounts for about seven in ten outcomes, and every foster home is an extra kennel.",
      ],
    },
  ],
  method: [
    "National figures are from Shelter Animals Count's 2025 Annual Data Report, as published by the ASPCA in February 2026, and from the ASPCA's pet statistics page, which summarises the same dataset. Half-year figures are from Shelter Animals Count's 2025 Mid-Year Analysis as reported by Petfood Industry and Maddie's Fund.",
    "Shelter Animals Count compiles data reported voluntarily by shelters and rescues and models national totals from it. The totals are estimates, and they are revised as more organisations report.",
    "Ratios such as adoptions per 100 animals taken in, daily averages and the shares returned to owners are our own calculations from the published totals. They are approximate, because animals can enter in one year and leave in the next.",
    "These figures cover dogs and cats only. Rabbits, small mammals, birds and other species also pass through shelters and are not included.",
  ],
  faqs: [
    { q: "How many animals are in US shelters?", a: "About 5.8 million dogs and cats entered US shelters and rescues during 2025: 2.8 million dogs and 3 million cats. That is the number passing through in a year, not the number housed on any one day." },
    { q: "How many pets are adopted from shelters each year?", a: "About 4.2 million in 2025, made up of roughly 2 million dogs and 2.2 million cats. That was 0.7% more than in 2024." },
    { q: "How many shelter animals are euthanized each year?", a: "Approximately 597,000 in 2025: about 320,000 dogs and 277,000 cats. The national euthanasia rate has fallen from 10% in 2019 to 8% in 2025." },
    { q: "What percentage of shelter animals are strays?", a: "About 59% of dogs and cats entering shelters in 2025 were strays. About 30% were surrendered by their owners." },
    { q: "How many lost dogs are returned to their owners?", a: "Shelters returned 542,000 dogs to their owners in 2025, about one in five of the dogs they took in. For cats, 362,000 were returned to an owner or to the field." },
    { q: "Are animal shelters overcrowded?", a: "Many are. Intake fell slightly in 2025, but dogs, especially large dogs, stay longer than they did five years ago, so kennels stay occupied." },
  ],
  sources: [
    { id: "aspca", name: "ASPCA: US animal shelter statistics (2025 data from Shelter Animals Count)", url: "https://www.aspca.org/helping-people-pets/shelter-intake-and-surrender/pet-statistics" },
    { id: "sac", name: "ASPCA: Shelter Animals Count releases 2025 Annual Data Report (press release, February 4, 2026)", url: "https://www.aspca.org/about-us/press-releases/shelter-animals-count-releases-2025-annual-data-report-marking-10-years" },
    { id: "pfi", name: "Petfood Industry: US animal shelter intake drops 4% in first half of 2025", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15752824/us-animal-shelter-intake-drops-4-in-first-half-of-2025" },
    { id: "maddies", name: "Maddie's Fund: Shelter Animals Count releases 2025 Mid-Year Report", url: "https://chewonthis.maddiesfund.org/2025/08/shelter-animals-count-releases-2025-mid-year-report/" },
  ],
  related: ["dog-adoption-statistics", "cat-adoption-statistics", "shelter-euthanasia-statistics", "pet-ownership-statistics"],
};
