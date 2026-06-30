import { FadeIn } from "@/components/motion/FadeIn";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  dailyArticles,
  moodReadings,
  readingArchive,
  siteInfo,
  weeklyBooklists,
} from "@/data";

export function HomePreview() {
  const article = dailyArticles[0];
  const booklist = weeklyBooklists[0];
  const mood = moodReadings[0];

  return (
    <FadeIn>
      <section className="section-paper py-10 sm:py-14">
        <div className="site-container space-y-4">
          <p className="type-meta text-[rgba(23,32,21,0.62)]">项目基础结构</p>
          <h1 className="type-hero text-[var(--ink)]">
            {siteInfo.name}
          </h1>
          <p className="type-body max-w-2xl text-[rgba(23,32,21,0.68)]">
            {siteInfo.description}
          </p>
        </div>
      </section>

      <section
        className="site-section section-candle py-10 sm:py-14"
        id="daily"
      >
        <div className="site-container">
          <article className="surface-card overflow-hidden rounded-lg">
            <SafeImage
              {...article.coverImage}
              className="aspect-[16/9] rounded-t-lg"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="space-y-3 p-5 sm:p-6">
              <SectionHeading
                eyebrow="每日精选文章"
                title={article.title}
                description={article.excerpt}
              />
              <p className="type-caption text-[rgba(23,32,21,0.58)]">
                {article.publishedAt} · {article.readingTime}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section
        className="site-section section-forest py-10 sm:py-14"
        id="weekly-books"
      >
        <div className="site-container">
          <article className="surface-card-dark overflow-hidden rounded-lg">
            <SafeImage
              {...booklist.coverImage}
              className="aspect-[16/9] rounded-t-lg"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="space-y-3 p-5 sm:p-6">
              <SectionHeading
                eyebrow="每周主题书单"
                title={booklist.title}
                description={booklist.introduction}
                tone="dark"
              />
              <ul className="type-caption space-y-2 text-[rgba(247,243,244,0.78)]">
                {booklist.books.map((book, index) => (
                  <li
                    key={`${book.title}-${book.author}`}
                    className="flex items-baseline gap-3"
                  >
                    <span className="type-number accent-mark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{book.title} · {book.author}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section
        className="site-section section-ocean py-10 sm:py-14"
        id="mood-reading"
      >
        <div className="site-container">
          <article className="surface-card-dark overflow-hidden rounded-lg">
            <SafeImage
              src="/images/illustrations/mood-reading.svg"
              alt={`${mood.title}心情阅读插画`}
              className="aspect-[16/9] rounded-t-lg"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="space-y-3 p-5 sm:p-6">
              <SectionHeading
                eyebrow="心情阅读"
                title={mood.title}
                description={mood.prompt}
                tone="dark"
              />
              <p className="type-caption font-medium text-[var(--candle)]">
                {mood.title}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section
        id="archive"
        className="site-section section-paper space-y-4 py-10 sm:py-14"
      >
        <div className="site-container space-y-4">
          <SectionHeading
            eyebrow="阅读档案"
            title="先放一个干净的内容入口"
            description="后续可以把文章、书单、心情笔记逐步接入这里。"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {readingArchive.map((entry) => (
              <article key={entry.id} className="surface-card rounded-lg p-5">
                <p className="type-meta text-[rgba(23,32,21,0.58)]">
                  {entry.date}
                </p>
                <h3 className="type-display mt-2 text-[var(--ink)]">
                  {entry.title}
                </h3>
                <p className="type-caption mt-2 text-[rgba(23,32,21,0.68)]">
                  {entry.tags.join(" / ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
