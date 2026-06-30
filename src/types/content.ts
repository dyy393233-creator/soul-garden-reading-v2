export type ContentCategory =
  | "daily"
  | "essay"
  | "booklist"
  | "mood"
  | "archive"
  | "about";

export type ImageAsset = {
  src?: string;
  alt: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  recommendation: string;
  author: string;
  source: string;
  publishedAt: string;
  readingTime: string;
  category: ContentCategory;
  tags: string[];
  coverImage: ImageAsset;
  originalUrl?: string;
  featured: boolean;
};

export type Book = {
  title: string;
  author: string;
  cover: ImageAsset;
  description: string;
  recommendation: string;
  quote: string;
  difficulty: "轻松" | "适中" | "需要耐心";
  readingTime: string;
  tags: string[];
};

export type Booklist = {
  id: string;
  slug: string;
  issue: string;
  title: string;
  subtitle: string;
  introduction: string;
  publishedAt: string;
  coverImage: ImageAsset;
  theme: string;
  books: Book[];
  featured: boolean;
};

export type Mood = {
  id: string;
  slug: string;
  title: string;
  description: string;
  prompt: string;
  relatedArticleSlugs: string[];
  relatedBooklistSlugs: string[];
};

export type ReadingArchiveEntry = {
  id: string;
  title: string;
  type: "article" | "booklist" | "note";
  date: string;
  tags: string[];
};

export type NavItem = {
  label: string;
  href: string;
};
