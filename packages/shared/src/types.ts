import type {
  Category,
  ContentType,
  LanguageCode,
  PaymentStatus,
  RoyaltyType,
  StoryStatus,
  TriggerType,
} from './constants';

export interface Hotel {
  id: string;
  name: string;
  slug: string;
  location: string | null;
  settings: HotelSettings;
  created_at: string;
  updated_at: string;
}

export interface HotelSettings {
  taxi_number?: string;
  reception_number?: string;
  emergency_number?: string;
  check_in_time?: string;
  check_out_time?: string;
}

export interface Narrator {
  id: string;
  hotel_id: string;
  name: string;
  village: string | null;
  language: string;
  dialect: string | null;
  bio: string | null;
  photo_url: string | null;
  royalty_type: RoyaltyType;
  consent_date: string | null;
  consent_type: string | null;
  consent_signed_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Story {
  id: string;
  hotel_id: string;
  narrator_id: string | null;
  title: string;
  description: string | null;
  category: Category;
  status: StoryStatus;
  content_type: ContentType;
  /** GeoJSON point — {type: 'Point', coordinates: [lng, lat]} */
  coordinates: GeoPoint;
  trigger_radius_m: number;
  audio_url: string | null;
  duration_seconds: number | null;
  transcript: string | null;
  cultural_note: string | null;
  source_citations: SourceCitation[] | null;
  language: LanguageCode;
  is_daily_highlight: boolean;
  play_count: number;
  completion_count: number;
  reviewed_by: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
  narrator?: Narrator;
}

export interface GeoPoint {
  type: 'Point';
  coordinates: [lng: number, lat: number];
}

export interface SourceCitation {
  paragraph: number;
  source: string;
  url?: string;
}

export interface GuestSession {
  id: string;
  hotel_id: string;
  language: LanguageCode;
  is_paid: boolean;
  free_plays_used: number;
  check_in_date: string | null;
  check_out_date: string | null;
  device_info: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface StoryPlay {
  id: string;
  story_id: string;
  session_id: string;
  trigger_type: TriggerType;
  started_at: string;
  completed_at: string | null;
  duration_played: number | null;
  skipped: boolean;
}

export interface Payment {
  id: string;
  session_id: string;
  hotel_id: string;
  amount_paise: number;
  currency: string;
  status: PaymentStatus;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  razorpay_signature: string | null;
  created_at: string;
  updated_at: string;
}

export interface StoryRating {
  id: string;
  story_id: string;
  session_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

/** Shape returned by /api/stories/nearby */
export interface NearbyStory extends Story {
  distance_m: number;
}

/** Shape used by guest app GPS trigger logic */
export interface StoryPin {
  id: string;
  title: string;
  coordinates: GeoPoint;
  trigger_radius_m: number;
  category: Category;
  content_type: ContentType;
  is_daily_highlight: boolean;
  duration_seconds: number | null;
}
