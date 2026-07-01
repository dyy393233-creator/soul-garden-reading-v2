import type { Metadata } from "next";

import { SiteShell } from "@/components/layout";
import { SectionHeading } from "@/components/ui";
import { siteInfo } from "@/data";

export const metadata: Metadata = {
  title: "关于 | 灵魂新艺园",
  description: "了解灵魂新艺园的阅读选择、栏目方向与更新计划。",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="site-container py-12 sm:py-16">
        <section className="grid gap-10 border-y border-[var(--line-light)] py-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="type-meta text-[var(--ocean-blue)]">ABOUT</p>
            <p className="type-caption mt-4 max-w-xs text-[rgba(23,32,21,0.58)]">
              ISSUE 001 / READING JOURNAL / SLOW ATTENTION
            </p>
          </div>
          <div>
            <SectionHeading
              eyebrow="关于"
              title={siteInfo.name}
              description={siteInfo.description}
            />
            <p className="type-body mt-7 max-w-[720px] text-[rgba(23,32,21,0.72)]">
              灵魂新艺园是一份面向日常阅读的独立文化网站。它会慢慢整理每日精选文章、每周主题书单、心情阅读路径和阅读档案，尽量把注意力留给真正值得停下来的内容。
            </p>
            <p className="type-body mt-5 max-w-[720px] text-[rgba(23,32,21,0.72)]">
              这里暂时不做复杂后台，也不追求信息流式更新。第一阶段先以静态内容建立清晰的栏目、视觉系统和阅读节奏。
            </p>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
