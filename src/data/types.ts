import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n';
import type { IconName } from './icons';

export interface Link { label: string; url: string }
export interface Stat { value?: string; label: string }
export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: ImageMetadata;
  video?: string;
  imageAlt: string;
  links: Link[];
  article?: Link;
}
export interface Phase { name: string; description: string; input: string; output: string }
export interface Article { updated: string; title: string; path: string; description: string; tags: string[] }
export interface TimelineItem {
  when: string;
  title: string;
  description: string;
  image?: ImageMetadata;
  imageAlt?: string;
  proofUrl?: string;
}
export interface Social { name: string; url: string; left: string; top: string; icon: IconName }

export interface LocalizedLink { label: Localized<string>; url: string }
export interface StatSource { value?: string; label: Localized<string> }
export interface ProjectSource {
  title: Localized<string>;
  description: Localized<string>;
  tags: string[];
  image: ImageMetadata;
  video?: string;
  imageAlt: Localized<string>;
  links: LocalizedLink[];
  article?: LocalizedLink;
}
export interface PhaseSource {
  name: Localized<string>;
  description: Localized<string>;
  input: Localized<string>;
  output: Localized<string>;
}
export interface ArticleSource {
  updated: string;
  title: Localized<string>;
  path: string;
  description: Localized<string>;
  tags: Localized<string[]>;
}
export interface TimelineItemSource {
  when: Localized<string>;
  title: Localized<string>;
  description: Localized<string>;
  image?: ImageMetadata;
  imageAlt?: Localized<string>;
  proofUrl?: string;
}
export interface SocialSource { name: Localized<string>; url: string; left: string; top: string; icon: IconName }
