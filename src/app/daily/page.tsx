import type { Metadata } from "next";

import { SiteShell } from "@/components/layout";
import { IndexList, PageIntro } from "@/components/ui";
import { dailyArticles } from "@/data";

export const metadata: Metadata = {
  title: "每日精选 | 灵魂新艺园",
  description: "灵魂新艺园每日精选文章列表，收集适合慢慢阅读的生活、电影、创作与自我整理文本。",
};

export default function DailyPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="DAILY SELECTION"
        title="每日精选"
        description="每天只留出一个入口，给那些值得慢一点读完的文章。这里不追逐热闹，只保存能让注意力重新安静下来的文本。"
        meta={`${dailyArticles.length} ARTICLES`}
      />
      <IndexList
        ariaLabel="每日精选文章列表"
        items={dailyArticles.map((article, index) => ({
          href: `/daily/${article.slug}`,
          number: String(index + 1).padStart(2, "0"),
          eyebrow: article.category.toUpperCase(),
          title: article.title,
          meta: article.readingTime,
          description: article.excerpt,
        }))}
      />
    </SiteShell>
  );
}
