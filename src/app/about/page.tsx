import { SiteShell } from "@/components/layout";
import { SectionHeading } from "@/components/ui";
import { siteInfo } from "@/data";

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="site-container max-w-3xl py-10 sm:py-14">
        <section className="surface-card rounded-lg p-6 sm:p-8">
          <SectionHeading
            eyebrow="关于"
            title={siteInfo.name}
            description={siteInfo.description}
          />
          <p className="type-body mt-6 text-[rgba(23,32,21,0.68)]">
            这里先作为“灵魂新艺园”的关于页面入口，后续可以继续补充栏目介绍、创作来源和更新计划。
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
