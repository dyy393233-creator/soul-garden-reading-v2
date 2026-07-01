import type { Metadata } from "next";

import { SiteShell } from "@/components/layout";
import { IndexList, PageIntro } from "@/components/ui";
import { moodReadings } from "@/data";

export const metadata: Metadata = {
  title: "心情阅读 | 灵魂新艺园",
  description: "按当下心情进入阅读，从孤独、重新开始、迷茫、创作欲、离别与安静生活中找到适合的内容。",
};

export default function MoodPage() {
  return (
    <SiteShell>
      <section className="bg-[var(--ocean-blue)]">
        <PageIntro
          eyebrow="MOOD READING"
          title="心情阅读"
          description="不是先问你想读什么，而是先问：你今天更接近哪一种天气。每一种心情都可以通向一组文章和书单。"
          meta={`${moodReadings.length} MOODS`}
          tone="dark"
        />
        <IndexList
          ariaLabel="心情阅读列表"
          tone="dark"
          items={moodReadings.map((mood, index) => ({
            href: `/mood/${mood.slug}`,
            number: String(index + 1).padStart(2, "0"),
            eyebrow: "MOOD",
            title: mood.title,
            meta: "READ",
            description: mood.description,
          }))}
        />
      </section>
    </SiteShell>
  );
}
