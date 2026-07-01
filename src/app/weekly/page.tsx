import type { Metadata } from "next";

import { SiteShell } from "@/components/layout";
import { IndexList, PageIntro } from "@/components/ui";
import { weeklyBooklists } from "@/data";

export const metadata: Metadata = {
  title: "每周书单 | 灵魂新艺园",
  description: "灵魂新艺园每周主题书单列表，按关系、心情和生活状态整理阅读入口。",
};

export default function WeeklyPage() {
  return (
    <SiteShell>
      <section className="bg-[var(--blackish-green)]">
        <PageIntro
          eyebrow="WEEKLY BOOKLIST"
          title="每周主题书单"
          description="每一期围绕一个具体主题，挑选可以互相照亮的书、片段和阅读理由。适合周末，也适合某个突然需要陪伴的夜晚。"
          meta={`${weeklyBooklists.length} ISSUES`}
          tone="dark"
        />
        <IndexList
          ariaLabel="每周主题书单列表"
          tone="dark"
          items={weeklyBooklists.map((booklist, index) => ({
            href: `/weekly/${booklist.slug}`,
            number: String(index + 1).padStart(2, "0"),
            eyebrow: booklist.issue,
            title: booklist.title,
            meta: `${booklist.books.length} BOOKS`,
            description: booklist.introduction,
          }))}
        />
      </section>
    </SiteShell>
  );
}
