-- =====================================================
-- SCHÉMA COMPLET MEMORY LANE AVEC INTÉGRATIONS
-- =====================================================

-- Extension pour UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABLES PRINCIPALES
-- =====================================================

-- Table des utilisateurs (profils étendus)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    
    -- Préférences d'enrichissement
    enable_social_media_integration BOOLEAN DEFAULT false,
    enable_health_data_integration BOOLEAN DEFAULT false,
    enable_location_tracking BOOLEAN DEFAULT true,
    enable_mood_tracking BOOLEAN DEFAULT true,
    
    -- Paramètres de confidentialité
    share_health_data BOOLEAN DEFAULT false,
    share_location_data BOOLEAN DEFAULT true,
    share_social_data BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des organisations (multi-tenant)
CREATE TABLE IF NOT EXISTS organizations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    logo_url TEXT,
    api_key TEXT UNIQUE,
    is_active BOOLEAN DEFAULT true,
    
    -- Configuration d'intégration
    allowed_integrations TEXT[] DEFAULT '{}',
    data_retention_policy TEXT DEFAULT '30 days',
    privacy_settings JSONB DEFAULT '{}',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des clés API
CREATE TABLE IF NOT EXISTS api_keys (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    key_name TEXT NOT NULL,
    api_key TEXT UNIQUE NOT NULL,
    permissions TEXT[] DEFAULT '{}',
    rate_limit INTEGER DEFAULT 1000,
    is_active BOOLEAN DEFAULT true,
    last_used TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABLES D'INTÉGRATION
-- =====================================================

-- Table des intégrations utilisateur
CREATE TABLE IF NOT EXISTS integrations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    provider TEXT NOT NULL CHECK (provider IN ('google', 'apple', 'facebook', 'twitter', 'instagram', 'linkedin', 'fitbit', 'apple_health', 'google_fit')),
    access_token TEXT NOT NULL,
    refresh_token TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    permissions TEXT[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    last_sync TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, provider)
);

-- Table des sources externes
CREATE TABLE IF NOT EXISTS external_sources (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    source_type TEXT NOT NULL CHECK (source_type IN ('social_media', 'health_app', 'calendar', 'weather_api', 'location_service', 'mood_tracker')),
    source_name TEXT NOT NULL,
    external_id TEXT NOT NULL,
    data_synced_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data_summary JSONB DEFAULT '{}',
    
    UNIQUE(memory_id, source_type, external_id)
);

-- Table des posts de réseaux sociaux
CREATE TABLE IF NOT EXISTS social_media_posts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    platform TEXT NOT NULL CHECK (platform IN ('facebook', 'instagram', 'twitter', 'linkedin', 'tiktok')),
    post_id TEXT NOT NULL,
    content TEXT NOT NULL,
    engagement_score INTEGER,
    sentiment_score DECIMAL(3,2),
    hashtags TEXT[] DEFAULT '{}',
    posted_at TIMESTAMP WITH TIME ZONE NOT NULL,
    
    UNIQUE(memory_id, platform, post_id)
);

-- Table des données de santé
CREATE TABLE IF NOT EXISTS health_data (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    steps_count INTEGER,
    heart_rate INTEGER,
    sleep_hours DECIMAL(4,2),
    calories_burned INTEGER,
    exercise_minutes INTEGER,
    water_intake DECIMAL(4,2),
    mood_tracker_score INTEGER CHECK (mood_tracker_score >= 1 AND mood_tracker_score <= 10),
    stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(memory_id, recorded_at)
);

-- =====================================================
-- TABLES DE CONTEXTE ENRICHIES
-- =====================================================

-- Table des relations
CREATE TABLE IF NOT EXISTS relationships (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    person_id TEXT NOT NULL,
    person_name TEXT NOT NULL,
    relationship_type TEXT NOT NULL CHECK (relationship_type IN ('family', 'friend', 'colleague', 'partner', 'acquaintance', 'other')),
    closeness_level INTEGER CHECK (closeness_level >= 1 AND closeness_level <= 10),
    interaction_quality INTEGER CHECK (interaction_quality >= 1 AND interaction_quality <= 10),
    emotional_impact TEXT CHECK (emotional_impact IN ('positive', 'negative', 'neutral')),
    
    UNIQUE(memory_id, person_id)
);

-- Table des activités
CREATE TABLE IF NOT EXISTS activities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL,
    energy_level INTEGER CHECK (energy_level >= 1 AND energy_level <= 10),
    stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
    productivity_score INTEGER CHECK (productivity_score >= 1 AND productivity_score <= 10),
    
    UNIQUE(memory_id)
);

-- Table des données de santé mentale
CREATE TABLE IF NOT EXISTS mental_health_data (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    anxiety_level INTEGER CHECK (anxiety_level >= 1 AND anxiety_level <= 10),
    depression_symptoms INTEGER CHECK (depression_symptoms >= 1 AND depression_symptoms <= 10),
    sleep_quality INTEGER CHECK (sleep_quality >= 1 AND sleep_quality <= 10),
    medication_taken BOOLEAN DEFAULT false,
    therapy_session BOOLEAN DEFAULT false,
    
    UNIQUE(memory_id)
);

-- =====================================================
-- TABLES DE CONTEXTE ENVIRONNEMENTAL
-- =====================================================

-- Table des données météorologiques étendues
CREATE TABLE IF NOT EXISTS weather_data (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    temperature DECIMAL(4,1),
    humidity INTEGER CHECK (humidity >= 0 AND humidity <= 100),
    air_quality INTEGER CHECK (air_quality >= 1 AND air_quality <= 10),
    coordinates POINT,
    time_of_day TEXT CHECK (time_of_day IN ('morning', 'afternoon', 'evening', 'night')),
    season TEXT CHECK (season IN ('spring', 'summer', 'autumn', 'winter')),
    
    UNIQUE(memory_id)
);

-- =====================================================
-- TABLES DE NOTIFICATIONS ET PARTAGE
-- =====================================================

-- Table des notifications
CREATE TABLE IF NOT EXISTS notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('reminder', 'anniversary', 'daily', 'weekly')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT false,
    is_enabled BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des souvenirs partagés
CREATE TABLE IF NOT EXISTS shared_memories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    memory_id UUID REFERENCES memories(id) ON DELETE CASCADE,
    shared_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    shared_with TEXT[], -- Array d'emails
    permissions TEXT CHECK (permissions IN ('view', 'edit', 'admin')),
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABLES DE CONFIGURATION
-- =====================================================

-- Table des émotions étendues
CREATE TABLE IF NOT EXISTS emotions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    emoji TEXT,
    category TEXT NOT NULL CHECK (category IN ('positive', 'negative', 'neutral')),
    intensity_levels INTEGER[] DEFAULT '{}',
    related_emotions TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des types de météo étendus
CREATE TABLE IF NOT EXISTS weather_types (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    emoji TEXT,
    temperature_range JSONB, -- {min: number, max: number}
    humidity_range JSONB, -- {min: number, max: number}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- INSERTION DES DONNÉES DE BASE
-- =====================================================

-- Insérer les émotions de base
INSERT INTO emotions (name, emoji, category, intensity_levels, related_emotions) VALUES
('Joie', '😊', 'positive', '{7,8,9,10}', '{"Bonheur", "Excitation", "Contentement"}'),
('Tristesse', '😢', 'negative', '{4,5,6,7}', '{"Mélancolie", "Déception", "Solitude"}'),
('Colère', '😠', 'negative', '{6,7,8,9}', '{"Frustration", "Irritation", "Rage"}'),
('Peur', '😨', 'negative', '{5,6,7,8}', '{"Anxiété", "Panique", "Inquiétude"}'),
('Surprise', '😲', 'neutral', '{6,7,8,9}', '{"Étonnement", "Stupeur", "Choc"}'),
('Dégoût', '🤢', 'negative', '{5,6,7,8}', '{"Répulsion", "Mépris", "Aversion"}'),
('Confiance', '😌', 'positive', '{7,8,9,10}', '{"Sérénité", "Paix", "Satisfaction"}'),
('Anticipation', '🤔', 'neutral', '{6,7,8,9}', '{"Curiosité", "Intérêt", "Attente"}'),
('Amour', '❤️', 'positive', '{8,9,10}', '{"Affection", "Tendresse", "Passion"}'),
('Honte', '😳', 'negative', '{5,6,7,8}', '{"Embarras", "Culpabilité", "Humiliation"}'),
('Fierté', '😎', 'positive', '{7,8,9,10}', '{"Satisfaction", "Accomplissement", "Confiance"}'),
('Gratitude', '🙏', 'positive', '{7,8,9,10}', '{"Reconnaissance", "Appréciation", "Bienveillance"}'),
('Inspiration', '💡', 'positive', '{7,8,9,10}', '{"Créativité", "Motivation", "Énergie"}'),
('Calme', '😌', 'positive', '{6,7,8,9}', '{"Sérénité", "Paix", "Tranquillité"}'),
('Excitation', '🎉', 'positive', '{7,8,9,10}', '{"Enthousiasme", "Énergie", "Joie"}');

-- Insérer les types de météo de base
INSERT INTO weather_types (name, emoji, temperature_range, humidity_range) VALUES
('Ensoleillé', '☀️', '{"min": 20, "max": 35}', '{"min": 30, "max": 60}'),
('Nuageux', '☁️', '{"min": 15, "max": 25}', '{"min": 50, "max": 80}'),
('Pluvieux', '🌧️', '{"min": 10, "max": 20}', '{"min": 70, "max": 95}'),
('Orageux', '⛈️', '{"min": 15, "max": 25}', '{"min": 60, "max": 90}'),
('Neigeux', '❄️', '{"min": -10, "max": 5}', '{"min": 40, "max": 70}'),
('Venteux', '💨', '{"min": 10, "max": 25}', '{"min": 30, "max": 60}'),
('Brumeux', '🌫️', '{"min": 5, "max": 15}', '{"min": 80, "max": 95}'),
('Partiellement nuageux', '⛅', '{"min": 15, "max": 28}', '{"min": 40, "max": 70}'),
('Ciel dégagé', '🌤️', '{"min": 18, "max": 30}', '{"min": 30, "max": 60}'),
('Brouillard', '🌁', '{"min": 0, "max": 10}', '{"min": 85, "max": 100}');

-- =====================================================
-- POLITIQUES RLS (ROW LEVEL SECURITY)
-- =====================================================

-- Activer RLS sur toutes les tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE external_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_media_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE mental_health_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE weather_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE shared_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE emotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE weather_types ENABLE ROW LEVEL SECURITY;

-- Politiques pour les profils
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Politiques pour les intégrations
CREATE POLICY "Users can manage own integrations" ON integrations
    FOR ALL USING (auth.uid() = user_id);

-- Politiques pour les sources externes
CREATE POLICY "Users can manage external sources for own memories" ON external_sources
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = external_sources.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les posts sociaux
CREATE POLICY "Users can manage social posts for own memories" ON social_media_posts
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = social_media_posts.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les données de santé
CREATE POLICY "Users can manage health data for own memories" ON health_data
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = health_data.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les relations
CREATE POLICY "Users can manage relationships for own memories" ON relationships
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = relationships.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les activités
CREATE POLICY "Users can manage activities for own memories" ON activities
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = activities.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les données de santé mentale
CREATE POLICY "Users can manage mental health data for own memories" ON mental_health_data
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = mental_health_data.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les données météo
CREATE POLICY "Users can manage weather data for own memories" ON weather_data
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM memories 
            WHERE memories.id = weather_data.memory_id 
            AND memories.user_id = auth.uid()
        )
    );

-- Politiques pour les notifications
CREATE POLICY "Users can manage own notifications" ON notifications
    FOR ALL USING (auth.uid() = user_id);

-- Politiques pour les souvenirs partagés
CREATE POLICY "Users can view shared memories" ON shared_memories
    FOR SELECT USING (
        auth.uid() = shared_by OR 
        auth.email() = ANY(shared_with) OR 
        is_public = true
    );

CREATE POLICY "Users can manage own shared memories" ON shared_memories
    FOR ALL USING (auth.uid() = shared_by);

-- Politiques pour les émotions et types de météo (lecture publique)
CREATE POLICY "Anyone can view emotions" ON emotions
    FOR SELECT USING (true);

CREATE POLICY "Anyone can view weather types" ON weather_types
    FOR SELECT USING (true);

-- =====================================================
-- FONCTIONS ET TRIGGERS
-- =====================================================

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Fonction pour créer automatiquement un profil utilisateur
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email, full_name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour créer automatiquement un profil
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- INDEX POUR LES PERFORMANCES
-- =====================================================

-- Index sur les clés étrangères
CREATE INDEX idx_memories_user_id ON memories(user_id);
CREATE INDEX idx_memories_date ON memories(date);
CREATE INDEX idx_memories_emotion ON memories(emotion);
CREATE INDEX idx_memories_weather ON memories(weather);

CREATE INDEX idx_integrations_user_id ON integrations(user_id);
CREATE INDEX idx_integrations_provider ON integrations(provider);

CREATE INDEX idx_external_sources_memory_id ON external_sources(memory_id);
CREATE INDEX idx_external_sources_type ON external_sources(source_type);

CREATE INDEX idx_social_posts_memory_id ON social_media_posts(memory_id);
CREATE INDEX idx_social_posts_platform ON social_media_posts(platform);

CREATE INDEX idx_health_data_memory_id ON health_data(memory_id);
CREATE INDEX idx_health_data_recorded_at ON health_data(recorded_at);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

CREATE INDEX idx_shared_memories_memory_id ON shared_memories(memory_id);
CREATE INDEX idx_shared_memories_shared_by ON shared_memories(shared_by);
CREATE INDEX idx_shared_memories_is_public ON shared_memories(is_public);

-- Index pour les recherches textuelles
CREATE INDEX idx_memories_title_gin ON memories USING gin(to_tsvector('french', title));
CREATE INDEX idx_memories_description_gin ON memories USING gin(to_tsvector('french', description));

-- =====================================================
-- COMMENTAIRES ET DOCUMENTATION
-- =====================================================

COMMENT ON TABLE profiles IS 'Profils utilisateurs étendus avec préférences d''intégration';
COMMENT ON TABLE organizations IS 'Organisations pour l''architecture multi-tenant';
COMMENT ON TABLE api_keys IS 'Clés API pour les intégrations tierces';
COMMENT ON TABLE integrations IS 'Intégrations utilisateur avec services externes';
COMMENT ON TABLE external_sources IS 'Sources de données externes pour enrichir les souvenirs';
COMMENT ON TABLE social_media_posts IS 'Posts de réseaux sociaux liés aux souvenirs';
COMMENT ON TABLE health_data IS 'Données de santé liées aux souvenirs';
COMMENT ON TABLE relationships IS 'Relations et interactions sociales';
COMMENT ON TABLE activities IS 'Activités et contexte d''action';
COMMENT ON TABLE mental_health_data IS 'Données de santé mentale';
COMMENT ON TABLE weather_data IS 'Données météorologiques étendues';
COMMENT ON TABLE notifications IS 'Système de notifications et rappels';
COMMENT ON TABLE shared_memories IS 'Système de partage de souvenirs';

-- =====================================================
-- FIN DU SCHÉMA
-- ===================================================== 