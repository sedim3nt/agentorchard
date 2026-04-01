export interface Product {
  slug: string;
  title: string;
  category: "Personas" | "Skills" | "Guides" | "Services";
  level: "Beginner" | "Intermediate" | "Advanced";
  emoji: string;
  price: number;
  description: string;
  includes: string[];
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
