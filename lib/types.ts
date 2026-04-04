export interface VersionEntry {
  version: string;
  date: string;
  notes: string;
}

export interface SeedReview {
  name: string;
  rating: number;
  body: string;
}

export interface Product {
  slug: string;
  title: string;
  category: "Personas" | "Skills" | "Guides" | "Services";
  level: "Beginner" | "Intermediate" | "Advanced";
  emoji: string;
  price: number;
  description: string;
  coreCapabilities?: string[];
  whatMakesThisDifferent?: string;
  includes: string[];
  versionHistory?: VersionEntry[];
  seedReviews?: SeedReview[];
  bundledSkills?: string[];
  stripeLink: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readtime: string;
  excerpt: string;
  body: string;
}
