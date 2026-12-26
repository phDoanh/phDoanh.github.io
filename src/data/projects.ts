import type { Project, ProjectSource } from './types';
import type { Locale } from '../i18n';
import blog from './images/blog.png';

export const projects: ProjectSource[] = [
  {
    title: {
      en: 'Static web blog',
      vi: 'Blog cá nhân',
      ja: '静的Webブログ',
    },
    description: {
      en: 'A home for evergreen IT insights on full-stack, automation and AI-driven development. Built on Quartz, with custom features such as local article backup, sharing and friendlier article management.',
      vi: 'Nơi lưu giữ lâu dài những bài viết về IT, full-stack, tự động hóa và phát triển ứng dụng với AI. Xây dựng trên Quartz, kèm các tính năng tùy chỉnh như sao lưu bài viết cục bộ, chia sẻ và quản lý bài viết thuận tiện hơn.',
      ja: 'フルスタック、自動化、AI駆動開発に関する、長く役立つITの知見をまとめたブログです。Quartzで構築し、記事のローカルバックアップ、共有、記事管理のしやすさといった独自機能を追加しています。',
    },
    tags: ['TypeScript', 'HTML + SCSS', 'Node.js'],
    image: blog,
    imageAlt: {
      en: 'An article page on the blog, light theme',
      vi: 'Trang bài viết trên blog, giao diện sáng',
      ja: 'ブログの記事ページ（ライトテーマ）',
    },
    links: [
      { label: { en: 'Visit the blog', vi: 'Truy cập blog', ja: 'ブログを見る' }, url: 'https://phdoanh.github.io/blog/' },
      { label: { en: 'Source code', vi: 'Mã nguồn', ja: 'ソースコード' }, url: 'https://github.com/phDoanh/blog' },
    ],
    article: {
      label: { en: 'How I built it', vi: 'Cách tôi xây dựng blog này', ja: '制作の裏側' },
      url: 'https://phdoanh.github.io/blog/beyond-code/obsidian-to-blog',
    },
  },
];

export function getProjects(lang: Locale): Project[] {
  return projects.map((p) => ({
    title: p.title[lang],
    description: p.description[lang],
    tags: p.tags,
    image: p.image,
    video: p.video,
    imageAlt: p.imageAlt[lang],
    links: p.links.map((l) => ({ label: l.label[lang], url: l.url })),
    article: p.article ? { label: p.article.label[lang], url: p.article.url } : undefined,
  }));
}
