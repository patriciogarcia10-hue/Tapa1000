import { TabKey } from './types';
import type { McqQuestion, TfItem, FillBlankItem, FixItItem, VocabPair, Wand } from './types';

export const TABS: { key: TabKey, text: string, imageUrl: string, imageAlt: string }[] = [
  { key: TabKey.Ads, text: '1) Wizard Ads (Hogsmeade)', imageUrl: 'https://source.unsplash.com/random/800x200/?magical-village', imageAlt: 'A bustling magical village street, reminiscent of Hogsmeade' },
  { key: TabKey.Present, text: '2) Present Simple', imageUrl: 'https://source.unsplash.com/random/800x200/?old-library', imageAlt: 'A vast, ancient library with towering shelves of books' },
  { key: TabKey.Adverbs, text: '3) Frequency Charms', imageUrl: 'https://source.unsplash.com/random/800x200/?fantasy-sport', imageAlt: 'An action shot of a magical sport being played in a grand stadium' },
  { key: TabKey.Third, text: '4) 3rd Person (he/she/it)', imageUrl: 'https://source.unsplash.com/random/800x200/?potion-class', imageAlt: 'A bubbling cauldron in a dimly lit potions classroom' },
  { key: TabKey.Volcano, text: '5) Volcanoes', imageUrl: 'https://source.unsplash.com/random/800x200/?volcano-castle', imageAlt: 'A dramatic landscape with a volcano erupting near a distant castle' },
];

export const WANDS: Wand[] = [
  { id: TabKey.Ads, name: "Hermione Granger's Wand", description: "Vine wood, 10¾ inches, with a dragon heartstring core. Perfect for clever advertising spells.", imageUrl: "https://placehold.co/100x400/966F33/white?text=Vine+Wand" },
  { id: TabKey.Present, name: "Albus Dumbledore's Wand (The Elder Wand)", description: "Elder wood, 15 inches, with a Thestral tail hair core. A wand of immense power for mastering simple truths.", imageUrl: "https://placehold.co/100x400/3D2B1F/white?text=Elder+Wand" },
  { id: TabKey.Adverbs, name: "Harry Potter's Wand", description: "Holly, 11 inches, phoenix feather core. A reliable wand for frequent and consistent spellcasting.", imageUrl: "https://placehold.co/100x400/8B4513/white?text=Holly+Wand" },
  { id: TabKey.Third, name: "Lord Voldemort's Wand", description: "Yew, 13½ inches, phoenix feather core. A powerful wand for commanding singular, third-person actions.", imageUrl: "https://placehold.co/100x400/E3DDCB/black?text=Yew+Wand" },
  { id: TabKey.Volcano, name: "Gellert Grindelwald's Wand", description: "Unknown wood and core. A wand associated with powerful, explosive, and transformative magic.", imageUrl: "https://placehold.co/100x400/1A1A1A/white?text=Dark+Wand" },
];


// 1) Ads Unit Data
export const ADS_QUESTIONS = [
  { q: 'What are advertisements?', a: 'messages that try to convince people' },
  { q: 'Where can we see ads?', a: 'tv, internet, magazines, billboards' },
  { q: 'Why do companies create ads?', a: 'to sell products and persuade people' },
  { q: 'Name one technique used in ads', a: 'bright colors / big letters / slogans / celebrities / discount prices' },
];

export const ADS_HINTS = [
  'Use: convince / messages',
  'TV, internet, magazines, billboards, radio, posters',
  'sell / persuade / buy products',
  'big letters, bright colors, slogans, celebrities, discount, tricks',
];

export const ADS_TF_ITEMS: TfItem[] = [
  { t: 'Ads can appear in the Daily Prophet.', ok: true },
  { t: 'Wizard ads are only on TV.', ok: false },
  { t: 'Celebrities from Quidditch can appear in ads.', ok: true },
  { t: 'Using bright colors is common.', ok: true },
];

// 2) Present Simple Unit Data
export const PRESENT_SIMPLE_MCQ: McqQuestion[] = [
  { q: 'Harry ____ Quidditch every Saturday.', options: ['play', 'plays', 'playing'], a: 1 },
  { q: 'They ____ in Hogwarts.', options: ['live', 'lives', 'living'], a: 0 },
  { q: 'My mother ____ to music.', options: ['listen', 'listens', 'listening'], a: 1 },
  { q: 'Hermione ____ Spanish on Fridays.', options: ['study', 'studies', 'studying'], a: 1 },
];

export const PRESENT_SIMPLE_FILL: FillBlankItem[] = [
  { text: 'I ___ go to school in the evening.', ans: "don't" },
  { text: 'He ___ like dark magic.', ans: "doesn't" },
  { text: 'They ___ play Quidditch at night.', ans: "don't" },
  { text: 'Draco ___ drink pumpkin juice.', ans: "doesn't" },
];

export const PRESENT_SIMPLE_DRAG_PIECES = ["Hedwig", "delivers", "letters", "every day"];
export const PRESENT_SIMPLE_DRAG_SOLUTION = ["Hedwig", "delivers", "letters", "every day"];

// 3) Adverbs Unit Data
export const ADVERBS_ORDER = ['Always (100%)', 'Usually (~90%)', 'Often (~70%)', 'Sometimes (~50%)', 'Never (0%)'];

export const ADVERBS_MCQ: McqQuestion[] = [
  { q: 'My owl ___ late. (often)', options: ['often is', 'is often', 'is'], a: 1 },
  { q: 'I ___ visit Hogsmeade. (always)', options: ['visit always', 'always visit', 'am always visit'], a: 1 },
  { q: 'Hermione ___ up early. (always)', options: ['always gets', 'gets always', 'is always get'], a: 0 },
];

// 4) Third Person Unit Data
export const THIRD_PERSON_MCQ: McqQuestion[] = [
  { q: 'She ____ spells very well. (cast)', options: ['casts', 'cast', 'castes'], a: 0 },
  { q: 'He ____ TV. (watch)', options: ['watch', 'watchs', 'watches'], a: 2 },
  { q: 'It ____ meat. (eat)', options: ['eats', 'eat', 'eates'], a: 0 },
  { q: 'My friend ____ French. (study)', options: ['studies', 'study', 'studys'], a: 0 },
];

export const THIRD_PERSON_FIXIT: FixItItem[] = [
  { bad: 'She go to the library in the afternoon.', good: 'She goes to the library in the afternoon.' },
  { bad: 'Corky speak English.', good: 'Corky speaks English.' },
  { bad: 'My mum wash the dishes every day.', good: 'My mum washes the dishes every day.' },
];

// 5) Volcano Unit Data
export const VOLCANO_VOCAB: VocabPair[] = [
  { en: 'Mountain', es: 'Montaña' },
  { en: 'Peak', es: 'Cima' },
  { en: 'Gas', es: 'Gas' },
  { en: 'Ash', es: 'Ceniza' },
  { en: 'Burning rocks', es: 'Rocas ardientes' },
  { en: 'Lava', es: 'Lava' },
  { en: 'Hole / Chimney', es: 'Agujero / Chimenea' },
  { en: 'Magma', es: 'Magma (roca líquida bajo la superficie)' },
  { en: 'Crater', es: 'Cráter' },
  { en: 'Layers', es: 'Capas' },
  { en: 'Cone', es: 'Cono' },
  { en: 'Eruption', es: 'Erupción' },
  { en: 'Blast', es: 'Explosión' },
];

export const VOLCANO_ORDER_STEPS = [
  'Snow and ice cover the peak',
  'Snow melts and rivers of water go down',
  'Clouds of smoke go out from its peak',
  "After the eruption, there isn't a peak",
  "Now, there is a hole and there isn't ice",
];

export const VOLCANO_TF_ITEMS: TfItem[] = [
  { t: 'Ash can be good for farming.', ok: true },
  { t: 'Gases make it difficult to breathe.', ok: true },
  { t: 'Lava protects houses from heat.', ok: false },
  { t: 'Hot rocks can warm schools and pools.', ok: true },
];

export const VOLCANO_MCQ: McqQuestion[] = [
  { q: 'A volcano that erupts often is…', options: ['dormant', 'active', 'extinct'], a: 1 },
  { q: 'A very old volcano that will not erupt again is…', options: ['extinct', 'active', 'dormant'], a: 0 },
  { q: 'A volcano that may wake up after a long time is…', options: ['active', 'dormant', 'extinct'], a: 1 },
];
