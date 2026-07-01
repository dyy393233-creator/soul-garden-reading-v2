import { ArticleRow } from "./ArticleRow";

const dailySelectionItems = [
  {
    index: "01",
    category: "文学与生活",
    title: "为什么成年人越来越难拥有漫长的夏天",
    readingTime: "7 MIN",
    previewImage: "/images/articles/summer-solstice-time.svg",
    previewAlt: "夏日窗边、太阳和书页组成的文章画报预览",
    href: "/daily/summer-solstice-time-speeds-up",
  },
  {
    index: "02",
    category: "女性与社会",
    title: "她们如何重新讲述自己的身体",
    readingTime: "12 MIN",
    previewImage: "/images/posters/quiet-white-poster.svg",
    previewAlt: "极简留白文字画报预览",
    href: "/daily",
  },
  {
    index: "03",
    category: "电影与视觉",
    title: "电影里的沉默为什么比对白更有力量",
    readingTime: "9 MIN",
    previewImage: "/images/posters/exhibition-grid-poster.svg",
    previewAlt: "蓝色展览暗线排版海报预览",
    href: "/daily",
  },
  {
    index: "04",
    category: "成长与自我",
    title: "当我们决定重新开始，真正改变的是什么",
    readingTime: "8 MIN",
    previewImage: "/images/illustrations/wind-window-pages.svg",
    previewAlt: "风、窗户和书页组成的线条插画预览",
    href: "/daily/letter-to-slow-days",
  },
  {
    index: "05",
    category: "设计与创意",
    title: "好的设计，如何让生活慢下来",
    readingTime: "6 MIN",
    previewImage: "/images/photography/still-life.svg",
    previewAlt: "书本、花瓶和静物组成的摄影占位预览",
    href: "/daily/how-creative-desire-returns",
  },
];

export function DailySelection() {
  return (
    <section className="site-section section-candle py-10 sm:py-16" id="daily">
      <div className="site-container">
        <div className="mb-6 grid gap-3 border-t border-[var(--line-light)] pt-5 sm:mb-8 md:grid-cols-[4.5rem_1fr] md:gap-x-6">
          <p className="type-meta text-[var(--ocean-blue)]">Daily</p>
          <div>
            <p className="type-meta text-[rgba(23,32,21,0.58)]">
              Daily Selection
            </p>
            <h2 className="type-display max-w-4xl text-[var(--ink)]">
              每日精选
            </h2>
          </div>
        </div>

        <div aria-label="每日精选文章目录">
          {dailySelectionItems.map((item) => (
            <ArticleRow key={item.index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
