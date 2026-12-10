export interface StatSource {
  id: string;
  name: string;
  url: string;
}

export interface StatSection {
  id: string;
  h: string;
  /** Paragraphs. Use [id] to cite a source, e.g. "…95 million households [appa]." */
  p: string[];
  table?: { caption?: string; head: string[]; rows: (string | number)[][] };
  list?: string[];
}

export interface StatArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** One or two sentences that answer the query outright. */
  answer: string;
  published: string;
  updated: string;
  /** Period the main figures cover, e.g. "2025 data, published 2026". */
  dataYear: string;
  keyStats: string[];
  sections: StatSection[];
  method: string[];
  faqs: { q: string; a: string }[];
  sources: StatSource[];
  related: string[];
}
