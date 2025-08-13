export interface Memory {
  id: string;
  user_id?: string;
  organization_id?: string;
  title: string;
  description?: string;
  date: string;
  
  // Contexte émotionnel
  emotion?: string;
  mood_score?: number;
  emotional_intensity?: number; // 1-10
  emotional_stability?: number; // 1-10
  
  // Contexte environnemental
  weather?: string;
  temperature?: number;
  humidity?: number;
  air_quality?: number; // 1-10
  location?: string;
  coordinates?: { lat: number; lng: number };
  time_of_day?: 'morning' | 'afternoon' | 'evening' | 'night';
  season?: 'spring' | 'summer' | 'autumn' | 'winter';
  
  // Contexte relationnel
  people?: string[];
  relationships?: Relationship[];
  social_context?: 'alone' | 'family' | 'friends' | 'colleagues' | 'strangers' | 'mixed';
  interaction_quality?: number; // 1-10
  
  // Contexte d'activité
  activity_type?: string;
  energy_level?: number; // 1-10
  stress_level?: number; // 1-10
  productivity_score?: number; // 1-10
  
  // Contexte de santé mentale
  anxiety_level?: number; // 1-10
  depression_symptoms?: number; // 1-10
  sleep_quality?: number; // 1-10
  medication_taken?: boolean;
  therapy_session?: boolean;
  
  // Intégrations externes
  external_sources?: ExternalSource[];
  social_media_posts?: SocialMediaPost[];
  health_data?: HealthData;
  
  // Métadonnées enrichies
  tags?: string[];
  is_public?: boolean;
  metadata?: any;
  created_at?: string;
  updated_at?: string;
}

export interface Relationship {
  person_id: string;
  person_name: string;
  relationship_type: 'family' | 'friend' | 'colleague' | 'partner' | 'acquaintance' | 'other';
  closeness_level: number; // 1-10
  interaction_quality: number; // 1-10
  emotional_impact: 'positive' | 'negative' | 'neutral';
}

export interface ExternalSource {
  source_type: 'social_media' | 'health_app' | 'calendar' | 'weather_api' | 'location_service' | 'mood_tracker';
  source_name: string;
  external_id: string;
  data_synced_at: string;
  data_summary?: any;
}

export interface SocialMediaPost {
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'tiktok';
  post_id: string;
  content: string;
  engagement_score?: number;
  sentiment_score?: number;
  hashtags?: string[];
  posted_at: string;
}

export interface HealthData {
  steps_count?: number;
  heart_rate?: number;
  sleep_hours?: number;
  calories_burned?: number;
  exercise_minutes?: number;
  water_intake?: number;
  mood_tracker_score?: number;
  stress_level?: number;
  recorded_at: string;
}

export interface Emotion {
  id: string;
  name: string;
  emoji?: string;
  category: 'positive' | 'negative' | 'neutral';
  intensity_levels?: number[]; // 1-10
  related_emotions?: string[];
  created_at?: string;
}

export interface WeatherType {
  id: string;
  name: string;
  emoji?: string;
  temperature_range?: { min: number; max: number };
  humidity_range?: { min: number; max: number };
  created_at?: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  
  // Préférences d'enrichissement
  enable_social_media_integration?: boolean;
  enable_health_data_integration?: boolean;
  enable_location_tracking?: boolean;
  enable_mood_tracking?: boolean;
  
  // Paramètres de confidentialité
  share_health_data?: boolean;
  share_location_data?: boolean;
  share_social_data?: boolean;
  
  created_at?: string;
  updated_at?: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo_url?: string;
  api_key?: string;
  is_active?: boolean;
  
  // Configuration d'intégration
  allowed_integrations?: string[];
  data_retention_policy?: string;
  privacy_settings?: any;
  
  created_at?: string;
  updated_at?: string;
}

export interface APIKey {
  id: string;
  organization_id: string;
  key_name: string;
  api_key: string;
  permissions: string[];
  rate_limit?: number;
  is_active: boolean;
  last_used?: string;
  created_at: string;
}

export interface Integration {
  id: string;
  user_id: string;
  provider: 'google' | 'apple' | 'facebook' | 'twitter' | 'instagram' | 'fitbit' | 'apple_health' | 'google_fit';
  access_token: string;
  refresh_token?: string;
  expires_at?: string;
  permissions: string[];
  is_active: boolean;
  last_sync?: string;
  created_at: string;
} 