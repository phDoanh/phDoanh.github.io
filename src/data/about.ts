import type { TimelineItem, TimelineItemSource } from './types';
import type { Locale, Localized } from '../i18n';

export const about: {
  intro: { before: Localized<string>; link: { label: string; url: string }; after: Localized<string> };
  chips: string[];
} = {
  intro: {
    before: {
      en: 'I work full-time as an AI-Driven Fullstack Engineer at ',
      vi: 'Tôi làm việc toàn thời gian với vai trò AI-Driven Fullstack Engineer tại ',
      ja: 'AI-Driven Fullstack Engineerとして',
    },
    link: { label: 'Sun*JP', url: 'https://sun-asterisk.com/' },
    after: {
      en: ', and take on client projects independently. I speak Vietnamese natively, with Japanese at JLPT N3.',
      vi: ', đồng thời tự nhận dự án cho khách hàng. Tiếng Việt là tiếng mẹ đẻ của tôi, và tôi có tiếng Nhật ở trình độ JLPT N3.',
      ja: 'にフルタイムで勤務する傍ら、クライアント案件を個人で担当しています。ベトナム語を母語とし、日本語はJLPT N3レベルです。',
    },
  },
  chips: ['TypeScript', 'Node.js', 'Ruby on Rails', 'MySQL', 'PostgreSQL', 'Docker', 'n8n', 'Git', 'Linux'],
};

export const timeline: TimelineItemSource[] = [
  // Description is written by the owner. Empty = not rendered.
  {
    when: { en: 'Now', vi: 'Hiện tại', ja: '現在' },
    title: {
      en: 'AI-Driven Fullstack Engineer at Sun*JP',
      vi: 'AI-Driven Fullstack Engineer tại Sun*JP',
      ja: 'AI-Driven Fullstack Engineer（Sun*JP）',
    },
    description: { en: '', vi: '', ja: '' },
  },
];

export function getAbout(lang: Locale): { intro: { before: string; link: { label: string; url: string }; after: string }; chips: string[] } {
  return {
    intro: {
      before: about.intro.before[lang],
      link: about.intro.link,
      after: about.intro.after[lang],
    },
    chips: about.chips,
  };
}

export function getTimeline(lang: Locale): TimelineItem[] {
  return timeline.map((item) => ({
    when: item.when[lang],
    title: item.title[lang],
    description: item.description[lang],
    image: item.image,
    imageAlt: item.imageAlt?.[lang],
    proofUrl: item.proofUrl,
  }));
}
