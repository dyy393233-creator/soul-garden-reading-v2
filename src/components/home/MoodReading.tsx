import Image from "next/image";

import { MoodItem } from "./MoodItem";

const moodItems = [
  { index: "01", title: "最近有点孤独", href: "/mood/lonely-lately" },
  { index: "02", title: "想重新开始", href: "/mood/restart" },
  { index: "03", title: "对未来感到迷茫", href: "/mood/future-unclear" },
  { index: "04", title: "想找回创作欲", href: "/mood/create-again" },
  { index: "05", title: "正在经历离别", href: "/mood/farewell" },
  { index: "06", title: "想安静地生活", href: "/mood/quiet-life" },
];

export function MoodReading() {
  return (
    <section
      className="site-section bg-[var(--ocean-blue)] py-10 text-[var(--candle)] sm:py-16 lg:py-20"
      id="mood-reading"
    >
      <div className="site-container grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="grid gap-6 lg:min-h-[620px] lg:grid-rows-[auto_1fr_auto] lg:gap-8">
          <div>
            <p className="type-meta mb-4 text-[rgba(247,243,244,0.68)] sm:mb-5">
              Mood Reading
            </p>
            <h2 className="type-display max-w-[7ch] text-[var(--candle)]">
              你今天
              <br />
              更接近
              <br />
              哪一种天气？
            </h2>
          </div>

          <div className="relative h-40 w-full max-w-xs self-center opacity-70 sm:h-60 sm:max-w-sm lg:h-72">
            <Image
              src="/images/illustrations/abstract-plant.svg"
              alt="由太阳、树和风线构成的极简线条插画"
              fill
              sizes="(max-width: 1024px) 90vw, 32vw"
              className="object-contain mix-blend-screen"
            />
          </div>

          <p className="type-caption max-w-sm text-[rgba(247,243,244,0.7)]">
            选择一个当下的天气，把阅读当作短暂停靠。
          </p>
        </div>

        <nav aria-label="心情阅读目录" className="self-center">
          {moodItems.map((item) => (
            <MoodItem key={item.index} {...item} />
          ))}
        </nav>
      </div>
    </section>
  );
}
