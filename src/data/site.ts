import type { NavItem } from "@/types/content";

export const siteInfo = {
  name: "灵魂新艺园",
  description: "一座给日常阅读、心情笔记与主题书单慢慢生长的花园。",
};

export const mainNav: NavItem[] = [
  { label: "每日精选文章", href: "/#daily" },
  { label: "每周主题书单", href: "/#weekly-books" },
  { label: "心情阅读", href: "/#mood-reading" },
  { label: "阅读档案", href: "/#archive" },
  { label: "关于", href: "/about" },
];
