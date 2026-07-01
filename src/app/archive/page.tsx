import type { Metadata } from "next";

import { SiteShell } from "@/components/layout";
import { IndexList, PageIntro } from "@/components/ui";
import { dailyArticles, readingArchive, weeklyBooklists } from "@/data";

export const metadata: Metadata = {
  title: "阅读档案 | 灵魂新艺园",
  description: "灵魂新艺园阅读档案，整理文章、书单与阶段性记录。",
};

export default function ArchivePage() {
  const archiveItems = [
    ...dailyArticles.map((article) => ({
      href: `/daily/${article.slug}`,
      eyebrow: "ARTICLE",
      title: article.title,
      meta: article.publishedAt,
      description: article.excerpt,
    })),
    ...weeklyBooklists.map((booklist) => ({
      href: `/weekly/${booklist.slug}`,
      eyebrow: "BOOKLIST",
      title: booklist.title,
      meta: booklist.publishedAt,
      description: booklist.introduction,
    })),
    ...readingArchive.map((entry) => ({
      href: "/archive",
      eyebrow: entry.type.toUpperCase(),
      title: entry.title,
      meta: entry.date,
      description: entry.tags.join(" / "),
    })),
  ];

  return (
    <SiteShell>
      <PageIntro
        eyebrow="ARCHIVE"
        title="阅读档案"
        description="所有被保留下来的文章、书单和项目记录都会慢慢进入这里。它不是仓库，更像一本持续增厚的目录。"
        meta={`${archiveItems.length} RECORDS`}
      />
      <IndexList
        ariaLabel="阅读档案列表"
        items={archiveItems.map((item, index) => ({
          ...item,
          number: String(index + 1).padStart(2, "0"),
        }))}
      />
    </SiteShell>
  );
}
