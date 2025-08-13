-- =====================================================
-- MEMORY LANE - SCHÉMA COMPLET DE LA BASE DE DONNÉES
-- =====================================================

-- 1. CRÉATION DES TABLES PRINCIPALES
-- =====================================================

-- Table des profils utilisateurs
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des organisations (mode SaaS multi-tenant)
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  api_key TEXT UNIQUE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des membres d'organisation
CREATE TABLE IF NOT EXISTS public.organization_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('owner', 'admin', 'member')) DEFAULT 'member',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(organization_id, user_id)
);

-- Table des émotions prédéfinies
CREATE TABLE IF NOT EXISTS public.emotions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  emoji TEXT,
  category TEXT CHECK (category IN ('positive', 'negative', 'neutral')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des types de météo
CREATE TABLE IF NOT EXISTS public.weather_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  emoji TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des clés API
CREATE TABLE IF NOT EXISTS public.api_keys (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  key_hash TEXT UNIQUE NOT NULL,
  permissions JSONB DEFAULT '{"read": true, "write": true}',
  is_active BOOLEAN DEFAULT true,
  last_used TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des logs d'API
CREATE TABLE IF NOT EXISTS public.api_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  api_key_id UUID REFERENCES public.api_keys(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL,
  method TEXT NOT NULL,
  status_code INTEGER NOT NULL,
  response_time INTEGER,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CRÉATION DE LA TABLE MEMORIES
-- =====================================================

-- Supprimer la table memories si elle existe pour la recréer complètement
DROP TABLE IF EXISTS public.memories CASCADE;

-- Créer la table memories avec toutes les colonnes
CREATE TABLE public.memories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  emotion TEXT,
  weather TEXT,
  location TEXT,
  people TEXT[],
  tags TEXT[],
  mood_score INTEGER CHECK (mood_score >= 1 AND mood_score <= 10),
  is_public BOOLEAN DEFAULT false,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CRÉATION DES INDEX
-- =====================================================

-- Index pour la table memories
CREATE INDEX idx_memories_user_id ON public.memories(user_id);
CREATE INDEX idx_memories_organization_id ON public.memories(organization_id);
CREATE INDEX idx_memories_date ON public.memories(date);
CREATE INDEX idx_memories_emotion ON public.memories(emotion);

-- Index pour les autres tables
CREATE INDEX idx_organization_members_user_id ON public.organization_members(user_id);
CREATE INDEX idx_organization_members_org_id ON public.organization_members(organization_id);
CREATE INDEX idx_api_logs_org_id ON public.api_logs(organization_id);
CREATE INDEX idx_api_logs_created_at ON public.api_logs(created_at);

-- 4. CRÉATION DES FONCTIONS ET TRIGGERS
-- =====================================================

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Fonction pour créer automatiquement un profil lors de l'inscription
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Création des triggers
CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON public.profiles 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at 
  BEFORE UPDATE ON public.organizations 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_memories_updated_at 
  BEFORE UPDATE ON public.memories 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger pour créer automatiquement un profil
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5. ACTIVATION DE ROW LEVEL SECURITY (RLS)
-- =====================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_logs ENABLE ROW LEVEL SECURITY;

-- 6. CRÉATION DES POLITIQUES DE SÉCURITÉ
-- =====================================================

-- Politiques pour profiles
CREATE POLICY "Users can view own profile" ON public.profiles 
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles 
  FOR UPDATE USING (auth.uid() = id);

-- Politiques pour memories
CREATE POLICY "Users can view own memories" ON public.memories 
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own memories" ON public.memories 
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own memories" ON public.memories 
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own memories" ON public.memories 
  FOR DELETE USING (auth.uid() = user_id);

-- Politiques pour emotions et weather_types (lecture publique)
CREATE POLICY "Anyone can view emotions" ON public.emotions 
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view weather types" ON public.weather_types 
  FOR SELECT USING (true);

-- 7. INSERTION DES DONNÉES DE BASE
-- =====================================================

-- Insertion des émotions prédéfinies
INSERT INTO public.emotions (name, emoji, category) VALUES
('Joie', '😊', 'positive'),
('Tristesse', '😢', 'negative'),
('Colère', '😠', 'negative'),
('Surprise', '😲', 'neutral'),
('Peur', '😨', 'negative'),
('Dégoût', '🤢', 'negative'),
('Confiance', '😌', 'positive'),
('Anticipation', '🤔', 'neutral'),
('Amour', '🥰', 'positive'),
('Fierté', '😎', 'positive'),
('Nostalgie', '🥺', 'neutral'),
('Gratitude', '🙏', 'positive'),
('Curiosité', '🤓', 'neutral'),
('Calme', '😌', 'positive'),
('Excitation', '🤩', 'positive')
ON CONFLICT (name) DO NOTHING;

-- Insertion des types de météo
INSERT INTO public.weather_types (name, emoji) VALUES
('Ensoleillé', '☀️'),
('Nuageux', '☁️'),
('Pluvieux', '🌧️'),
('Orageux', '⛈️'),
('Neigeux', '❄️'),
('Venteux', '💨'),
('Brumeux', '🌫️'),
('Partiellement nuageux', '⛅'),
('Pluie légère', '🌦️'),
('Soleil avec nuages', '🌤️')
ON CONFLICT (name) DO NOTHING;

-- 8. INSERTION DES DONNÉES DE DÉMONSTRATION
-- =====================================================

-- Insertion de souvenirs de démonstration
INSERT INTO public.memories (title, description, date, emotion, weather, user_id) VALUES
('Premier jour à Paris', 'Visite de la Tour Eiffel avec des amis. Moment magique !', '2024-01-15', 'Joie', 'Ensoleillé', NULL),
('Concert de jazz', 'Soirée incroyable au Blue Note. La musique était parfaite.', '2024-01-20', 'Excitation', 'Nuageux', NULL),
('Promenade en forêt', 'Découverte d''un nouveau sentier. La nature est si apaisante.', '2024-01-25', 'Calme', 'Ensoleillé', NULL),
('Dîner en famille', 'Moment chaleureux autour d''un bon repas. Les rires résonnent encore.', '2024-01-30', 'Amour', 'Nuageux', NULL),
('Réussite au travail', 'Projet terminé avec succès ! Fierté et satisfaction.', '2024-02-05', 'Fierté', 'Ensoleillé', NULL);

-- 9. CRÉATION D'UNE ORGANISATION DE DÉMONSTRATION
-- =====================================================

-- Créer une organisation de démonstration
INSERT INTO public.organizations (name, slug, description, api_key) VALUES
('Memory Lane Demo', 'memory-lane-demo', 'Organisation de démonstration pour Memory Lane', 'demo_api_key_123456')
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- FIN DU SCHÉMA - MEMORY LANE EST PRÊT !
-- ===================================================== 