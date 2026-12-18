export type GiftCategory = 'trending' | 'fun' | 'love' | 'holiday';

export type GiftMechanic =
  | 'box'
  | 'letter'
  | 'balloons'
  | 'cake'
  | 'heart'
  | 'photo'
  | 'scratch'
  | 'egg'
  | 'bubble'
  | 'captcha'
  | 'orchestra'
  | 'coupon'
  | 'jumpscare'
  | 'tree';

export interface GiftTemplate {
  id: string;
  title: string;
  category: GiftCategory;
  mechanic: GiftMechanic;
  badge?: 'Video' | 'NEW' | 'YANGI' | 'Popular';
  cardBg: string;
  cardText: string;
  accentColor: string;
  emoji: string;
  tagline: string;
  description: string;
  defaultMessage: string;
  isChallenge?: boolean;
}

export interface GiftReply {
  id: string;
  message: string;
  senderName: string;
  createdAt: string;
}

export interface GiftInstance {
  id: string;
  templateId: string;
  title: string;
  senderName: string;
  recipientName: string;
  message: string;
  mediaImage?: string;
  mediaTitle?: string;
  mediaSubtitle?: string;
  themeColor: string;
  createdAt: string;
  direction: 'received' | 'sent';
  replies: GiftReply[];
  opened: boolean;
}

export type AppTab = 'create' | 'discover' | 'my-giffts' | 'menu';
export type LanguageCode = 'en' | 'uz' | 'ru';
export type ThemeMode = 'dark' | 'light';
export type FeedbackType = 'question' | 'problem' | 'improvement';
export type LegalDocType = 'cookies' | 'terms' | 'privacy' | 'disclaimer' | 'dmca';
