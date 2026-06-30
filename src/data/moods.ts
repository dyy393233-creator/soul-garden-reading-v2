import type { Mood } from "@/types/content";

export const moods: Mood[] = [
  {
    id: "mood-lonely-lately",
    slug: "lonely-lately",
    title: "最近有点孤独",
    description: "不是没有人联系，而是很难把真正的感受说完整。",
    prompt: "今天可以先读一点关于连接、旧友和自我陪伴的内容。",
    relatedArticleSlugs: ["summer-solstice-time-speeds-up"],
    relatedBooklistSlugs: ["what-friendship-makes-us-afraid-to-lose"],
  },
  {
    id: "mood-restart",
    slug: "restart",
    title: "想重新开始",
    description: "想换一种节奏，但又不想把过去全部否定。",
    prompt: "从一个很小的动作开始：整理桌面、读两页书、写下明天最重要的一件事。",
    relatedArticleSlugs: ["letter-to-slow-days"],
    relatedBooklistSlugs: ["quiet-life-and-small-order"],
  },
  {
    id: "mood-future-unclear",
    slug: "future-unclear",
    title: "对未来感到迷茫",
    description: "方向还没有出现，很多选择看起来都像雾。",
    prompt: "先不用急着决定一生。读一点能帮你看清当下位置的内容。",
    relatedArticleSlugs: ["summer-solstice-time-speeds-up"],
    relatedBooklistSlugs: ["quiet-life-and-small-order"],
  },
  {
    id: "mood-create-again",
    slug: "create-again",
    title: "想找回创作欲",
    description: "脑子里有很多想法，但手一直没有真正开始。",
    prompt: "别急着做作品，先恢复观察、记录和被触动的能力。",
    relatedArticleSlugs: ["how-creative-desire-returns"],
    relatedBooklistSlugs: ["quiet-life-and-small-order"],
  },
  {
    id: "mood-farewell",
    slug: "farewell",
    title: "正在经历离别",
    description: "有些关系正在改变位置，有些日常已经不能重来。",
    prompt: "允许自己慢一点告别。不是所有难过都需要马上被解决。",
    relatedArticleSlugs: ["letter-to-slow-days"],
    relatedBooklistSlugs: ["what-friendship-makes-us-afraid-to-lose"],
  },
  {
    id: "mood-quiet-life",
    slug: "quiet-life",
    title: "想安静地生活",
    description: "想减少噪音、减少解释，把生活重新过得像自己的。",
    prompt: "读一点关于秩序、空间和慢节奏的内容，给自己留一块安静的地方。",
    relatedArticleSlugs: ["letter-to-slow-days"],
    relatedBooklistSlugs: ["quiet-life-and-small-order"],
  },
];

export const moodReadings = moods;
