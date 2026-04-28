/**
 * AUTO-GENERATED — do not edit manually.
 * Regenerate after schema changes:
 *   supabase gen types typescript --local > packages/shared/src/database.types.ts
 *
 * This placeholder mirrors the real schema in the format Supabase's CLI emits.
 * Replace entirely after running the command above.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      hotels: {
        Row: {
          id: string;
          name: string;
          slug: string;
          location: string | null;
          settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | undefined;
          name: string;
          slug: string;
          location?: string | null | undefined;
          settings?: Json | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          name?: string | undefined;
          slug?: string | undefined;
          location?: string | null | undefined;
          settings?: Json | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Relationships: [];
      };
      narrators: {
        Row: {
          id: string;
          hotel_id: string;
          name: string;
          village: string | null;
          language: string;
          dialect: string | null;
          bio: string | null;
          photo_url: string | null;
          royalty_type: string;
          consent_date: string | null;
          consent_type: string | null;
          consent_signed_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | undefined;
          hotel_id: string;
          name: string;
          village?: string | null | undefined;
          language: string;
          dialect?: string | null | undefined;
          bio?: string | null | undefined;
          photo_url?: string | null | undefined;
          royalty_type?: string | undefined;
          consent_date?: string | null | undefined;
          consent_type?: string | null | undefined;
          consent_signed_by?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          hotel_id?: string | undefined;
          name?: string | undefined;
          village?: string | null | undefined;
          language?: string | undefined;
          dialect?: string | null | undefined;
          bio?: string | null | undefined;
          photo_url?: string | null | undefined;
          royalty_type?: string | undefined;
          consent_date?: string | null | undefined;
          consent_type?: string | null | undefined;
          consent_signed_by?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'narrators_hotel_id_fkey';
            columns: ['hotel_id'];
            isOneToOne: false;
            referencedRelation: 'hotels';
            referencedColumns: ['id'];
          },
        ];
      };
      stories: {
        Row: {
          id: string;
          hotel_id: string;
          narrator_id: string | null;
          title: string;
          description: string | null;
          category: string;
          status: string;
          content_type: string;
          coordinates: unknown;
          trigger_radius_m: number;
          audio_url: string | null;
          duration_seconds: number | null;
          transcript: string | null;
          cultural_note: string | null;
          source_citations: Json | null;
          language: string;
          is_daily_highlight: boolean;
          play_count: number;
          completion_count: number;
          reviewed_by: string | null;
          reviewed_at: string | null;
          rejection_reason: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | undefined;
          hotel_id: string;
          narrator_id?: string | null | undefined;
          title: string;
          description?: string | null | undefined;
          category: string;
          status?: string | undefined;
          content_type: string;
          coordinates: unknown;
          trigger_radius_m?: number | undefined;
          audio_url?: string | null | undefined;
          duration_seconds?: number | null | undefined;
          transcript?: string | null | undefined;
          cultural_note?: string | null | undefined;
          source_citations?: Json | null | undefined;
          language?: string | undefined;
          is_daily_highlight?: boolean | undefined;
          play_count?: number | undefined;
          completion_count?: number | undefined;
          reviewed_by?: string | null | undefined;
          reviewed_at?: string | null | undefined;
          rejection_reason?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          hotel_id?: string | undefined;
          narrator_id?: string | null | undefined;
          title?: string | undefined;
          description?: string | null | undefined;
          category?: string | undefined;
          status?: string | undefined;
          content_type?: string | undefined;
          coordinates?: unknown | undefined;
          trigger_radius_m?: number | undefined;
          audio_url?: string | null | undefined;
          duration_seconds?: number | null | undefined;
          transcript?: string | null | undefined;
          cultural_note?: string | null | undefined;
          source_citations?: Json | null | undefined;
          language?: string | undefined;
          is_daily_highlight?: boolean | undefined;
          play_count?: number | undefined;
          completion_count?: number | undefined;
          reviewed_by?: string | null | undefined;
          reviewed_at?: string | null | undefined;
          rejection_reason?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'stories_hotel_id_fkey';
            columns: ['hotel_id'];
            isOneToOne: false;
            referencedRelation: 'hotels';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'stories_narrator_id_fkey';
            columns: ['narrator_id'];
            isOneToOne: false;
            referencedRelation: 'narrators';
            referencedColumns: ['id'];
          },
        ];
      };
      guest_sessions: {
        Row: {
          id: string;
          hotel_id: string;
          language: string;
          is_paid: boolean;
          free_plays_used: number;
          check_in_date: string | null;
          check_out_date: string | null;
          device_info: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | undefined;
          hotel_id: string;
          language?: string | undefined;
          is_paid?: boolean | undefined;
          free_plays_used?: number | undefined;
          check_in_date?: string | null | undefined;
          check_out_date?: string | null | undefined;
          device_info?: Json | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          hotel_id?: string | undefined;
          language?: string | undefined;
          is_paid?: boolean | undefined;
          free_plays_used?: number | undefined;
          check_in_date?: string | null | undefined;
          check_out_date?: string | null | undefined;
          device_info?: Json | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'guest_sessions_hotel_id_fkey';
            columns: ['hotel_id'];
            isOneToOne: false;
            referencedRelation: 'hotels';
            referencedColumns: ['id'];
          },
        ];
      };
      story_plays: {
        Row: {
          id: string;
          story_id: string;
          session_id: string;
          trigger_type: string;
          started_at: string;
          completed_at: string | null;
          duration_played: number | null;
          skipped: boolean;
        };
        Insert: {
          id?: string | undefined;
          story_id: string;
          session_id: string;
          trigger_type: string;
          started_at?: string | undefined;
          completed_at?: string | null | undefined;
          duration_played?: number | null | undefined;
          skipped?: boolean | undefined;
        };
        Update: {
          id?: string | undefined;
          story_id?: string | undefined;
          session_id?: string | undefined;
          trigger_type?: string | undefined;
          started_at?: string | undefined;
          completed_at?: string | null | undefined;
          duration_played?: number | null | undefined;
          skipped?: boolean | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'story_plays_session_id_fkey';
            columns: ['session_id'];
            isOneToOne: false;
            referencedRelation: 'guest_sessions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'story_plays_story_id_fkey';
            columns: ['story_id'];
            isOneToOne: false;
            referencedRelation: 'stories';
            referencedColumns: ['id'];
          },
        ];
      };
      payments: {
        Row: {
          id: string;
          session_id: string;
          hotel_id: string;
          amount_paise: number;
          currency: string;
          status: string;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          razorpay_signature: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | undefined;
          session_id: string;
          hotel_id: string;
          amount_paise: number;
          currency?: string | undefined;
          status?: string | undefined;
          razorpay_order_id?: string | null | undefined;
          razorpay_payment_id?: string | null | undefined;
          razorpay_signature?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          session_id?: string | undefined;
          hotel_id?: string | undefined;
          amount_paise?: number | undefined;
          currency?: string | undefined;
          status?: string | undefined;
          razorpay_order_id?: string | null | undefined;
          razorpay_payment_id?: string | null | undefined;
          razorpay_signature?: string | null | undefined;
          created_at?: string | undefined;
          updated_at?: string | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'payments_hotel_id_fkey';
            columns: ['hotel_id'];
            isOneToOne: false;
            referencedRelation: 'hotels';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'payments_session_id_fkey';
            columns: ['session_id'];
            isOneToOne: false;
            referencedRelation: 'guest_sessions';
            referencedColumns: ['id'];
          },
        ];
      };
      story_ratings: {
        Row: {
          id: string;
          story_id: string;
          session_id: string;
          rating: number;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string | undefined;
          story_id: string;
          session_id: string;
          rating: number;
          comment?: string | null | undefined;
          created_at?: string | undefined;
        };
        Update: {
          id?: string | undefined;
          story_id?: string | undefined;
          session_id?: string | undefined;
          rating?: number | undefined;
          comment?: string | null | undefined;
          created_at?: string | undefined;
        };
        Relationships: [
          {
            foreignKeyName: 'story_ratings_session_id_fkey';
            columns: ['session_id'];
            isOneToOne: false;
            referencedRelation: 'guest_sessions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'story_ratings_story_id_fkey';
            columns: ['story_id'];
            isOneToOne: false;
            referencedRelation: 'stories';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      stories_within_radius: {
        Args: {
          p_hotel_id: string;
          p_lat: number;
          p_lng: number;
          p_radius_m: number;
        };
        Returns: {
          id: string;
          title: string;
          category: string;
          coordinates: unknown;
          trigger_radius_m: number;
          distance_m: number;
        }[];
      };
      increment_play_count: {
        Args: { p_story_id: string };
        Returns: undefined;
      };
      increment_completion_count: {
        Args: { p_story_id: string };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
