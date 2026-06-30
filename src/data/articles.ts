import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    id: "article-summer-solstice-time",
    slug: "summer-solstice-time-speeds-up",
    title: "夏至过后，时间忽然变快了",
    subtitle: "白昼最长的那天过去后，我们好像也被推着往前走。",
    excerpt:
      "一篇写给六月末的短札：关于日光、拖延、未完成的计划，以及重新把生活握回手里的小动作。",
    recommendation:
      "适合在傍晚读。它不是催促你振作，而是提醒你：变快的时间里，也可以保留一点慢的秩序。",
    author: "灵魂新艺园编辑部",
    source: "灵魂新艺园原创",
    publishedAt: "2026-06-30",
    readingTime: "6 分钟",
    category: "daily",
    tags: ["夏至", "时间感", "生活记录", "自我整理"],
    coverImage: {
      src: "/images/articles/summer-solstice-time.svg",
      alt: "夏至过后傍晚光线中的房间",
    },
    originalUrl: "",
    featured: true,
  },
  {
    id: "article-letter-to-slow-days",
    slug: "letter-to-slow-days",
    title: "写给慢日子的一封短信",
    subtitle: "不是所有低效率，都是失败的证据。",
    excerpt:
      "当一天没有明显产出时，我们仍然可能在恢复、观察、酝酿，甚至悄悄变得更清醒。",
    recommendation:
      "适合在焦虑自己不够努力的时候读。它把注意力从结果移回身体和感受。",
    author: "灵魂新艺园编辑部",
    source: "灵魂新艺园原创",
    publishedAt: "2026-06-24",
    readingTime: "4 分钟",
    category: "essay",
    tags: ["慢生活", "焦虑", "恢复", "日常"],
    coverImage: {
      src: "/images/articles/slow-days-letter.svg",
      alt: "桌面上的便签与一杯水",
    },
    originalUrl: "",
    featured: false,
  },
  {
    id: "article-creative-desire",
    slug: "how-creative-desire-returns",
    title: "创作欲回来之前，先允许自己空一会儿",
    subtitle: "灵感有时不是被逼出来的，而是被留出来的。",
    excerpt:
      "关于创作低潮的小记录：少看一点评价，多收集一点真实经验，让感受重新有地方生长。",
    recommendation:
      "适合给想找回创作欲的人。它提供的是一条低压路径，不是热血口号。",
    author: "灵魂新艺园编辑部",
    source: "灵魂新艺园原创",
    publishedAt: "2026-06-18",
    readingTime: "5 分钟",
    category: "essay",
    tags: ["创作", "低潮", "灵感", "自我照顾"],
    coverImage: {
      src: "/images/articles/creative-desire.svg",
      alt: "散落的草图纸和铅笔",
    },
    originalUrl: "",
    featured: false,
  },
];

export const dailyArticles = articles;
