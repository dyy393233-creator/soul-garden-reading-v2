import Link from "next/link";

import { DailySelection } from "@/components/home/DailySelection";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { MoodReading } from "@/components/home/MoodReading";
import { FadeIn } from "@/components/motion/FadeIn";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { readingArchive, weeklyBooklists } from "@/data";

export function HomePreview() {
  const booklist = weeklyBooklists[0];

  return (
    <FadeIn>
      <Hero />
      <DailySelection />

      <section
        className="site-section section-forest py-10 sm:py-14"
        id="weekly-books"
      >
        <div className="site-container">
          <article className="group grid gap-6 border-y border-[var(--line-dark)] py-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <Link
              href={`/weekly/${booklist.slug}`}
              className="relative block min-h-[260px] overflow-hidden sm:min-h-[360px] lg:min-h-[520px]"
            >
              <SafeImage
                {...booklist.coverImage}
                className="hover-cover-lift"
                fill
                sizes="(max-width: 1024px) calc(100vw - 40px), 46vw"
              />
            </Link>
            <div className="space-y-5 lg:pb-2">
              <SectionHeading
                eyebrow="每周主题书单"
                title={booklist.title}
                description={booklist.introduction}
                tone="dark"
              />
              <ul className="type-caption space-y-3 text-[rgba(247,243,244,0.78)]">
                {booklist.books.map((book, index) => (
                  <li
                    key={`${book.title}-${book.author}`}
                    className="grid grid-cols-[3rem_1fr] gap-3 border-t border-[var(--line-dark)] pt-3"
                  >
                    <span className="type-number accent-mark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      {book.title} / {book.author}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/weekly/${booklist.slug}`}
                className="type-meta inline-flex min-h-11 items-center text-[var(--lemon)]"
              >
                阅读本期书单 →
              </Link>
            </div>
          </article>
        </div>
      </section>

      <MoodReading />

      <section
        id="archive"
        className="site-section section-paper space-y-4 py-10 sm:py-14"
      >
        <div className="site-container space-y-6">
          <SectionHeading
            eyebrow="阅读档案"
            title="先放一个干净的内容入口"
            description="后续可以把文章、书单、心情笔记逐步接入这里。"
          />
          <div className="border-t border-[var(--line-light)]">
            {readingArchive.map((entry) => (
              <Link
                key={entry.id}
                href="/archive"
                className="group grid gap-2 border-b border-[var(--line-light)] py-5 sm:grid-cols-[9rem_1fr]"
              >
                <p className="type-meta text-[rgba(23,32,21,0.58)]">
                  {entry.date}
                </p>
                <div>
                  <h3 className="type-section hover-title-shift text-[var(--ink)]">
                    {entry.title}
                  </h3>
                  <p className="type-caption mt-2 text-[rgba(23,32,21,0.68)]">
                    {entry.tags.join(" / ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Manifesto />
    </FadeIn>
  );
}
