import type { Stat, StatSource } from './types';
import type { Locale, Localized } from '../i18n';

export const hero: { title: Localized<string>; lead: Localized<string>; stats: StatSource[] } = {
  title: {
    en: 'I automate the repetitive work in your business',
    vi: 'Tôi tự động hóa những công việc lặp đi lặp lại trong doanh nghiệp của bạn',
    ja: 'ビジネスの繰り返し作業を自動化します',
  },
  lead: {
    en: 'I\'m Phạm Gia Doanh, an AI-Driven Fullstack and Forward-Deployed Engineer. I research, design, build and maintain automation workflows, with AI where it helps.',
    vi: 'Tôi là Phạm Gia Doanh, AI-Driven Fullstack và Forward-Deployed Engineer. Tôi nghiên cứu, thiết kế, xây dựng và duy trì các quy trình tự động hóa, ứng dụng AI ở nơi phù hợp.',
    ja: 'Phạm Gia Doanhと申します。AI-Driven Fullstack / Forward-Deployed Engineerとして、AIを活かせる領域で業務自動化ワークフローの調査・設計・構築・保守を行っています。',
  },
  // Owner fills `value` later. No value = item hidden.
  stats: [
    {
      label: {
        en: 'workflows automated',
        vi: 'quy trình đã tự động hóa',
        ja: '自動化したワークフロー',
      },
    },
    {
      label: {
        en: 'articles published',
        vi: 'bài viết đã đăng',
        ja: '公開した記事',
      },
    },
    {
      label: {
        en: 'commits on my blog',
        vi: 'commit trên blog của tôi',
        ja: 'ブログのコミット数',
      },
    },
    {
      label: {
        en: 'typical reply time',
        vi: 'thời gian phản hồi',
        ja: '通常の返信時間',
      },
    },
  ],
};

export function getHero(lang: Locale): { title: string; lead: string; stats: Stat[] } {
  return {
    title: hero.title[lang],
    lead: hero.lead[lang],
    stats: hero.stats.map((s) => ({ value: s.value, label: s.label[lang] })),
  };
}
