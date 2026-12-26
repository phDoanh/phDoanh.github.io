import type { Locale, Localized } from '../i18n';

export const site = {
  title: {
    en: 'phDoanh / Business workflow automation',
    vi: 'phDoanh / Tự động hóa quy trình nghiệp vụ',
    ja: 'phDoanh / 業務ワークフローの自動化',
  } satisfies Localized<string>,
  description: {
    en: 'I research, design, build and maintain automation workflows for individuals and businesses, with AI where it helps.',
    vi: 'Tôi nghiên cứu, thiết kế, xây dựng và duy trì các quy trình tự động hóa cho cá nhân và doanh nghiệp, trong khi ứng dụng AI ở những chỗ thực sự hữu ích.',
    ja: '個人・法人向けに、AIを活かせる領域で業務自動化ワークフローの調査・設計・構築・保守を行っています。',
  } satisfies Localized<string>,
  anchors: ['projects', 'services', 'articles', 'about', 'contact'],
} as const;

export function getSite(lang: Locale): { title: string; description: string } {
  return { title: site.title[lang], description: site.description[lang] };
}
