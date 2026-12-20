export type IndustryVibe =
  | 'Tech & SaaS'
  | 'E-Commerce & D2C'
  | 'Agency & Studio'
  | 'Finance'
  | 'Food & Cafe'
  | 'Health & Wellness';

export type LengthFilter = 'any' | 'short' | 'medium';

export type StyleFilter = 'all' | 'prefix_suffix' | 'blended' | 'two_word';

export type TldOption = '.com' | '.ai' | '.io' | '.co' | '.in' | '.uk';

export type DomainAvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'manual';

export type WordmarkStyle = 'sans' | 'serif' | 'tracked';

export interface GeneratedName {
  id: string;
  displayName: string;
  slug: string;
  style: Exclude<StyleFilter, 'all'>;
  techniqueLabel: string;
  qualityTag: 'Short' | 'Easy to spell' | 'Brandable' | 'Memorable';
  wordmarkStyle: WordmarkStyle;
}

export interface DomainCheckResult {
  domain: string;
  tld: TldOption;
  status: DomainAvailabilityStatus;
  checkedAt?: number;
}

export interface ShortlistItem {
  id: string;
  displayName: string;
  domain: string;
  tld: TldOption;
  status: DomainAvailabilityStatus;
  qualityTag: string;
  wordmarkStyle: WordmarkStyle;
  savedAt: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PseoScenario {
  slug: string;
  title: string;
  h1: string;
  heroIntro: string;
  tags: string[];
  cardDescription: string;
  defaultKeyword: string;
  industry: IndustryVibe;
  defaultTld: TldOption;
  faqs: FaqItem[];
}
