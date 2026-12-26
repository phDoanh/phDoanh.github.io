import type { Article, ArticleSource } from './types';
import type { Locale } from '../i18n';

export const articlesBaseUrl = 'https://phdoanh.github.io/blog';
export const articles: ArticleSource[] = [
  {
    updated: '2026-05-09',
    title: {
      en: 'How I chose a tool to turn an Obsidian vault into a blog',
      vi: 'Tôi đã chọn công cụ biến kho Obsidian thành blog như thế nào',
      ja: 'Obsidianの保管庫をブログ化するツールを選んだ理由',
    },
    path: '/beyond-code/obsidian-to-blog',
    description: {
      en: 'Why I picked Quartz: not the most powerful, but one I can grow with.',
      vi: 'Vì sao tôi chọn Quartz: không phải mạnh nhất, nhưng là công cụ tôi có thể phát triển cùng.',
      ja: 'Quartzを選んだ理由。最も高機能ではないけれど、自分と一緒に育てられるからです。',
    },
    tags: {
      en: ['Intermediate', 'web-development', 'obsidian'],
      vi: ['Trung cấp', 'web-development', 'obsidian'],
      ja: ['中級', 'web-development', 'obsidian'],
    },
  },
  {
    updated: '2026-02-21',
    title: {
      en: 'How to contribute an article',
      vi: 'Cách đóng góp bài viết',
      ja: '記事の投稿方法',
    },
    path: '/contribution',
    description: {
      en: 'Share your expertise in full-stack, automation and AI-driven development.',
      vi: 'Chia sẻ chuyên môn của bạn về full-stack, tự động hóa và phát triển ứng dụng với AI.',
      ja: 'フルスタック、自動化、AI駆動開発の知見を共有してください。',
    },
    tags: {
      en: ['explorable'],
      vi: ['explorable'],
      ja: ['explorable'],
    },
  },
  {
    updated: '2026-02-10',
    title: {
      en: 'Curated IT resources',
      vi: 'Tài nguyên IT chọn lọc',
      ja: '厳選ITリソース',
    },
    path: '/resources-hub',
    description: {
      en: 'The personal collection that simplifies my workflow.',
      vi: 'Bộ sưu tập cá nhân giúp công việc của tôi đơn giản hơn.',
      ja: '私のワークフローをシンプルにしてくれる個人コレクション。',
    },
    tags: {
      en: ['automation', 'productivity', 'ai-agents'],
      vi: ['automation', 'productivity', 'ai-agents'],
      ja: ['automation', 'productivity', 'ai-agents'],
    },
  },
];

export function getArticles(lang: Locale): Article[] {
  return articles.map((a) => ({
    updated: a.updated,
    title: a.title[lang],
    path: a.path,
    description: a.description[lang],
    tags: a.tags[lang],
  }));
}
