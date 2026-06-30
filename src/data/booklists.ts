import type { Booklist } from "@/types/content";

export const booklists: Booklist[] = [
  {
    id: "booklist-friendship-loss",
    slug: "what-friendship-makes-us-afraid-to-lose",
    issue: "Issue 001",
    title: "关于友情，我们真正害怕失去的是什么",
    subtitle: "不是一个人离开，而是一段共同生活的证词慢慢消失。",
    introduction:
      "这一期书单从友情、亲密关系和成长分岔出发，适合读给正在想念某个人、或正在学习告别某段关系的自己。",
    publishedAt: "2026-06-30",
    coverImage: {
      src: "/images/books/friendship-loss.svg",
      alt: "两把并排的椅子与傍晚光线",
    },
    theme: "友情与失去",
    featured: true,
    books: [
      {
        title: "那些回不去的共同夏天",
        author: "灵魂新艺园选读",
        cover: {
          src: "/images/books/shared-summer.svg",
          alt: "共同夏天主题书籍封面占位",
        },
        description:
          "一本关于成长分岔的散文集，记录朋友如何在不同城市里继续成为彼此生命的背景音。",
        recommendation:
          "推荐给正在怀念旧友的人。它不把离散写成失败，而写成关系变形后的另一种存在。",
        quote: "有些人不再每天出现，却仍然改变着我们看世界的方式。",
        difficulty: "轻松",
        readingTime: "3-5 小时",
        tags: ["友情", "成长", "散文"],
      },
      {
        title: "亲密关系的边界练习",
        author: "灵魂新艺园选读",
        cover: {
          src: "/images/books/boundary-practice.svg",
          alt: "边界练习主题书籍封面占位",
        },
        description:
          "从心理学和日常经验切入，讨论关系里的期待、误解、依赖与自我保留。",
        recommendation:
          "适合想把友情经营得更长久的人。读完会更明白，真诚不等于没有边界。",
        quote: "好的关系不是无限靠近，而是知道在哪里停下。",
        difficulty: "适中",
        readingTime: "5-7 小时",
        tags: ["关系", "边界", "心理"],
      },
      {
        title: "告别不是删除",
        author: "灵魂新艺园选读",
        cover: {
          src: "/images/books/goodbye-not-delete.svg",
          alt: "告别主题书籍封面占位",
        },
        description:
          "一本轻量的阅读札记，围绕离别之后如何保存记忆、重新生活、继续相信新的连接。",
        recommendation:
          "推荐给正在经历离别的人。它克制、清醒，也给人一点重新站稳的力量。",
        quote: "我们告别的不是爱过这件事，而是必须一直停在原地的自己。",
        difficulty: "轻松",
        readingTime: "2-4 小时",
        tags: ["离别", "记忆", "疗愈"],
      },
    ],
  },
  {
    id: "booklist-quiet-life",
    slug: "quiet-life-and-small-order",
    issue: "Issue 002",
    title: "想安静地生活，也需要一点秩序",
    subtitle: "把房间、时间和心情慢慢收回来。",
    introduction:
      "给想从嘈杂里退后一步的人：这些书不制造宏大的改变，只提供一些更稳定的生活线索。",
    publishedAt: "2026-06-23",
    coverImage: {
      src: "/images/books/quiet-life.svg",
      alt: "安静生活主题书单封面",
    },
    theme: "安静生活",
    featured: false,
    books: [
      {
        title: "房间里的小秩序",
        author: "灵魂新艺园选读",
        cover: {
          src: "/images/books/room-order.svg",
          alt: "房间秩序主题书籍封面占位",
        },
        description: "关于整理、留白和日常仪式的短篇集合。",
        recommendation: "适合从空间开始重启生活的人。",
        quote: "整洁不是表演，而是给自己留出呼吸的位置。",
        difficulty: "轻松",
        readingTime: "2-3 小时",
        tags: ["生活", "整理", "秩序"],
      },
    ],
  },
];

export const weeklyBooklists = booklists;
