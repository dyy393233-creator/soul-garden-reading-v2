import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout";
import { DetailHeader, ReadableContent } from "@/components/ui";
import { dailyArticles } from "@/data";
import { getArticleBySlug } from "@/lib/content";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return dailyArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "文章未找到 | 灵魂新艺园",
    };
  }

  return {
    title: `${article.title} | 灵魂新艺园`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteShell>
      <DetailHeader
        eyebrow="DAILY SELECTION"
        title={article.title}
        subtitle={article.subtitle}
        image={article.coverImage}
        meta={[
          article.publishedAt,
          article.readingTime,
          article.source,
          article.author,
        ]}
      />
      <ReadableContent>
        <p className="type-body text-[rgba(23,32,21,0.78)]">{article.excerpt}</p>
        <section className="border-y border-[var(--line-light)] py-8">
          <p className="type-meta text-[var(--ocean-blue)]">EDITOR NOTE</p>
          <p className="type-body mt-4 text-[rgba(23,32,21,0.78)]">
            {article.recommendation}
          </p>
        </section>
        <section className="space-y-5">
          <h2 className="type-section text-[var(--ink)]">阅读线索</h2>
          <p className="type-body text-[rgba(23,32,21,0.72)]">
            这篇文章适合作为一次短暂的停顿。你可以先读标题，再看摘要里出现的时间、身体和日常细节，把它当成一个重新整理感受的入口。
          </p>
          <p className="type-body text-[rgba(23,32,21,0.72)]">
            如果读完后仍有余味，可以写下三个词：此刻的天气、最近反复想到的人、以及今天想留给自己的一个小动作。
          </p>
        </section>
        <div className="flex flex-wrap gap-2 pt-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="type-caption border-b border-[var(--matcha)] pb-1 text-[rgba(23,32,21,0.62)]"
            >
              #{tag}
            </span>
          ))}
        </div>
        <Link
          href="/daily"
          className="type-meta inline-flex min-h-11 items-center text-[var(--klein-blue)]"
        >
          ← 返回每日精选
        </Link>
      </ReadableContent>
    </SiteShell>
  );
}
