import { dailyArticles, moodReadings, weeklyBooklists } from "@/data";

export function getArticleBySlug(slug: string) {
  return dailyArticles.find((article) => article.slug === slug);
}

export function getBooklistBySlug(slug: string) {
  return weeklyBooklists.find((booklist) => booklist.slug === slug);
}

export function getMoodBySlug(slug: string) {
  return moodReadings.find((mood) => mood.slug === slug);
}

export function getRelatedArticles(slugs: string[]) {
  return slugs.map(getArticleBySlug).filter((article) => article !== undefined);
}

export function getRelatedBooklists(slugs: string[]) {
  return slugs.map(getBooklistBySlug).filter((booklist) => booklist !== undefined);
}
