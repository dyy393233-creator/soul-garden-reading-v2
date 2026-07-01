import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout";
import { IndexList, PageIntro, ReadableContent } from "@/components/ui";
import { moodReadings } from "@/data";
import {
  getMoodBySlug,
  getRelatedArticles,
  getRelatedBooklists,
} from "@/lib/content";

type MoodPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return moodReadings.map((mood) => ({
    slug: mood.slug,
  }));
}

export async function generateMetadata({ params }: MoodPageProps): Promise<Metadata> {
  const { slug } = await params;
  const mood = getMoodBySlug(slug);

  if (!mood) {
    return {
      title: "心情未找到 | 灵魂新艺园",
    };
  }

  return {
    title: `${mood.title} | 灵魂新艺园`,
    description: mood.description,
  };
}

export default async function MoodDetailPage({ params }: MoodPageProps) {
  const { slug } = await params;
  const mood = getMoodBySlug(slug);

  if (!mood) {
    notFound();
  }

  const articles = getRelatedArticles(mood.relatedArticleSlugs);
  const booklists = getRelatedBooklists(mood.relatedBooklistSlugs);

  return (
    <SiteShell>
      <PageIntro
        eyebrow="MOOD READING"
        title={mood.title}
        description={mood.description}
        meta="A READING PATH"
      />
      <ReadableContent>
        <section className="border-y border-[var(--line-light)] py-8">
          <p className="type-meta text-[var(--ocean-blue)]">TODAY PROMPT</p>
          <p className="type-body mt-4 text-[rgba(23,32,21,0.78)]">
            {mood.prompt}
          </p>
        </section>
      </ReadableContent>
      <IndexList
        ariaLabel="相关每日文章"
        items={articles.map((article, index) => ({
          href: `/daily/${article.slug}`,
          number: String(index + 1).padStart(2, "0"),
          eyebrow: "ARTICLE",
          title: article.title,
          meta: article.readingTime,
          description: article.excerpt,
        }))}
      />
      <IndexList
        ariaLabel="相关主题书单"
        items={booklists.map((booklist, index) => ({
          href: `/weekly/${booklist.slug}`,
          number: String(index + 1).padStart(2, "0"),
          eyebrow: booklist.issue,
          title: booklist.title,
          meta: `${booklist.books.length} BOOKS`,
          description: booklist.introduction,
        }))}
      />
      <div className="site-container pb-12">
        <Link
          href="/mood"
          className="type-meta inline-flex min-h-11 items-center text-[var(--klein-blue)]"
        >
          ← 返回心情阅读
        </Link>
      </div>
    </SiteShell>
  );
}
