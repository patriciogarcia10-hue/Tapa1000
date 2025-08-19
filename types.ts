export enum TabKey {
  Ads = 'ads',
  Present = 'present',
  Adverbs = 'adverbs',
  Third = 'third',
  Volcano = 'volcano',
}

export interface McqQuestion {
  q: string;
  options: string[];
  a: number;
}

export interface TfItem {
  t: string;
  ok: boolean;
}

export interface FillBlankItem {
  text: string;
  ans: string;
}

export interface FixItItem {
  bad: string;
  good: string;
}

export interface VocabPair {
  en: string;
  es: string;
}

export interface Wand {
  id: TabKey;
  name: string;
  description: string;
  imageUrl: string;
}

export type Progress = Partial<Record<TabKey, boolean>>;
