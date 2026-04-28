export const CATEGORIES = [
  'sacred_site',
  'nature',
  'history',
  'food_culture',
  'folklore',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ko', label: '한국어' },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

export const STORY_STATUS = [
  'draft',
  'pending_review',
  'published',
  'archived',
] as const;

export type StoryStatus = (typeof STORY_STATUS)[number];

export const CONTENT_TYPE = ['human_upload', 'ai_generated'] as const;

export type ContentType = (typeof CONTENT_TYPE)[number];

export const TRIGGER_TYPE = ['gps', 'manual'] as const;

export type TriggerType = (typeof TRIGGER_TYPE)[number];

export const ROYALTY_TYPE = ['one_time', 'per_play', 'donated'] as const;

export type RoyaltyType = (typeof ROYALTY_TYPE)[number];

export const PAYMENT_STATUS = ['created', 'paid', 'failed', 'refunded'] as const;

export type PaymentStatus = (typeof PAYMENT_STATUS)[number];

/** Free plays allowed before paywall */
export const FREE_PLAY_LIMIT = 2;

/** Minimum minutes before the same story can GPS-trigger again */
export const GPS_TRIGGER_COOLDOWN_MINUTES = 30;

/** Milliseconds between GPS position checks */
export const GPS_POLL_INTERVAL_MS = 10_000;

/** Audio signed URL TTL (seconds) — server must match this */
export const AUDIO_URL_TTL_SECONDS = 900; // 15 min

/** Story generation target word count (~90 seconds at normal speech) */
export const AI_STORY_TARGET_WORDS = 220;
