import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout";
import { DetailHeader, ReadableContent, SafeImage } from "@/components/ui";
import { weeklyBooklists } from "@/data";
import { getBooklistBySlug } from "@/lib/content";

type BooklistPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return weeklyBooklists.map((booklist) => ({
    slug: booklist.slug,
  }));
}

export async function generateMetadata({
  params,
}: BooklistPageProps): Promise<Metadata> {
  const { slug } = await params;
  const booklist = getBooklistBySlug(slug);

  if (!booklist) {
    return {
      title: "书单未找到 | 灵魂新艺园",
    };
  }

  return {
    title: `${booklist.title} | 灵魂新艺园`,
    description: booklist.introduction,
  };
}

export default async function BooklistDetailPage({ params }: BooklistPageProps) {
  const { slug } = await params;
  const booklist = getBooklistBySlug(slug);

  if (!booklist) {
    notFound();
  }

  return (
    <SiteShell>
      <DetailHeader
        eyebrow="WEEKLY BOOKLIST"
        title={booklist.title}
        subtitle={booklist.subtitle}
        image={booklist.coverImage}
        meta={[booklist.issue, booklist.publishedAt, booklist.theme]}
      />
      <ReadableContent>
        <p className="type-body text-[rgba(23,32,21,0.78)]">
          {booklist.introduction}
        </p>
        <div className="space-y-9 sm:space-y-10">
          {booklist.books.map((book, index) => (
            <section
              key={`${book.title}-${book.author}`}
              className="grid gap-5 border-t border-[var(--line-light)] pt-7 sm:grid-cols-[140px_1fr] sm:pt-8"
            >
              <div className="relative aspect-[3/4] w-full max-w-[180px] overflow-hidden sm:max-w-none">
                <SafeImage
                  src={book.cover.src}
                  alt={book.cover.alt}
                  fill
                  sizes="(max-width: 640px) 180px, 140px"
                />
              </div>
              <div className="space-y-4">
                <p className="type-meta text-[var(--ocean-blue)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h2 className="type-section break-words text-[var(--ink)]">
                    {book.title}
                  </h2>
                  <p className="type-caption mt-1 text-[rgba(23,32,21,0.58)]">
                    {book.author} / {book.difficulty} / {book.readingTime}
                  </p>
                </div>
                <p className="type-body text-[rgba(23,32,21,0.72)]">
                  {book.description}
                </p>
                <blockquote className="border-l border-[var(--matcha)] pl-4 text-[rgba(23,32,21,0.68)]">
                  <p className="type-body">{book.quote}</p>
                </blockquote>
                <p className="type-body text-[rgba(23,32,21,0.72)]">
                  {book.recommendation}
                </p>
              </div>
            </section>
          ))}
        </div>
        <Link
          href="/weekly"
          className="type-meta inline-flex min-h-11 items-center text-[var(--klein-blue)]"
        >
          ← 返回每周书单
        </Link>
      </ReadableContent>
    </SiteShell>
  );
}
