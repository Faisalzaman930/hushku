import type { StatSource } from "./types";

/** Sources shared by several statistics pages. Ids are what the [id] markers in the copy refer to. */
export const SRC: Record<string, StatSource> = {
  appa: { id: "appa", name: "American Pet Products Association: US pet industry reaches $158 billion in 2025 (press release, March 26, 2026)", url: "https://americanpetproducts.org/news/u.s.-pet-industry-reaches-158-billion-in-2025-poised-for-continued-growth-in-2026" },
  pfp: { id: "pfp", name: "Pet Food Processing: US pet food and treats generate $68.3 billion in sales (coverage of APPA's 2026 State of the Industry Report)", url: "https://www.petfoodprocessing.net/articles/20315-us-pet-food-treats-generate-683-billion-in-sales" },
  dogreport: { id: "dogreport", name: "American Pet Products Association: 2026 Dog Report announcement (July 22, 2026)", url: "https://americanpetproducts.org/news/americas-dog-owners-are-becoming-smarter-spenders" },
  dogpfi: { id: "dogpfi", name: "Petfood Industry: Dog owners embrace value-driven spending (coverage of APPA's 2026 Dog Report)", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15831080/report-dog-owners-embrace-valuedriven-spending" },
  catreport: { id: "catreport", name: "Petfood Industry: Cat ownership grows to 53 million US households (coverage of APPA's 2026 Cat Report)", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15834866/report-cat-ownership-grows-to-53-million-us-households" },
  gpi: { id: "gpi", name: "GlobalPETS: 2010–2025, US pet ownership shifts after 15 years of steady growth", url: "https://globalpetindustry.com/news/2010-2025-us-pet-ownership-shifts-after-15-years-of-steady-growth/" },
  pfi2: { id: "pfi2", name: "Petfood Industry: US pet industry hits $158 billion in 2025", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15825309/us-pet-industry-hits-158-billion-in-2025" },
  naphia: { id: "naphia", name: "North American Pet Health Insurance Association: 2026 State of the Industry Report highlights (June 2026)", url: "https://naphia.org/wp-content/uploads/2026/06/NAPHIA_SOI2026_Report_HIGHLIGHTS_26-06-24.pdf" },
  gpins: { id: "gpins", name: "GlobalPETS: US pet insurance hits record levels in 2025", url: "https://globalpetindustry.com/news/us-pet-insurance-hits-record-levels-in-2025/" },
  gpcan: { id: "gpcan", name: "GlobalPETS: Canada pet insurance growth slows despite record year", url: "https://globalpetindustry.com/news/canada-pet-insurance-growth-slows-despite-record-year/" },
  aspca: { id: "aspca", name: "ASPCA: US animal shelter statistics (2025 data from Shelter Animals Count)", url: "https://www.aspca.org/helping-people-pets/shelter-intake-and-surrender/pet-statistics" },
  sac: { id: "sac", name: "ASPCA: Shelter Animals Count releases 2025 Annual Data Report (press release, February 4, 2026)", url: "https://www.aspca.org/about-us/press-releases/shelter-animals-count-releases-2025-annual-data-report-marking-10-years" },
  sacmid: { id: "sacmid", name: "Petfood Industry: US animal shelter intake drops 4% in first half of 2025", url: "https://www.petfoodindustry.com/pet-food-market/market-trends-and-reports/news/15752824/us-animal-shelter-intake-drops-4-in-first-half-of-2025" },
};
