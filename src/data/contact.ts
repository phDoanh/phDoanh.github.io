import type { Social, SocialSource } from './types';
import type { Locale } from '../i18n';

export const socials: SocialSource[] = [
  { name: { en: 'Email', vi: 'Email', ja: 'メール' }, url: 'mailto:phdoanh285@gmail.com', left: '14.17%', top: '41.67%', icon: 'email' },
  { name: { en: 'LinkedIn', vi: 'LinkedIn', ja: 'LinkedIn' }, url: 'https://www.linkedin.com/in/phdoanh', left: '28.75%', top: '23.33%', icon: 'linkedin' },
  { name: { en: 'Facebook', vi: 'Facebook', ja: 'Facebook' }, url: 'https://www.facebook.com/techiesGarden/', left: '50%', top: '15%', icon: 'facebook' },
  { name: { en: 'YouTube', vi: 'YouTube', ja: 'YouTube' }, url: 'https://www.youtube.com/@callmephd', left: '71.25%', top: '23.33%', icon: 'youtube' },
  { name: { en: 'GitHub', vi: 'GitHub', ja: 'GitHub' }, url: 'https://github.com/phDoanh', left: '85.83%', top: '41.67%', icon: 'github' },
];

export function getSocials(lang: Locale): Social[] {
  return socials.map((s) => ({
    name: s.name[lang],
    url: s.url,
    left: s.left,
    top: s.top,
    icon: s.icon,
  }));
}
