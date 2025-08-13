-- Script de correction pour Memory Lane
-- À exécuter si les tables existent déjà

-- 1. Créer d'abord toutes les tables manquantes
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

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

CREATE TABLE IF NOT EXISTS public.organization_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('owner', 'admin', 'member')) DEFAULT 'member',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(organization_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.emotions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  emoji TEXT,
  category TEXT CHECK (category IN ('positive', 'negative', 'neutral')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.weather_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  emoji TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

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

-- 2. Ajouter les colonnes manquantes à la table memories existante
DO $$ 
BEGIN
    -- Ajouter organization_id si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'organization_id') THEN
        ALTER TABLE public.memories ADD COLUMN organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL;
    END IF;
    
    -- Ajouter description si elle n'existe pas (renommer content en description)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'description') THEN
        ALTER TABLE public.memories ADD COLUMN description TEXT;
        -- Copier le contenu de 'content' vers 'description'
        UPDATE public.memories SET description = content WHERE content IS NOT NULL;
    END IF;
    
    -- Ajouter date si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'date') THEN
        ALTER TABLE public.memories ADD COLUMN date DATE DEFAULT CURRENT_DATE;
    END IF;
    
    -- Ajouter emotion si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'emotion') THEN
        ALTER TABLE public.memories ADD COLUMN emotion TEXT;
    END IF;
    
    -- Ajouter weather si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'weather') THEN
        ALTER TABLE public.memories ADD COLUMN weather TEXT;
    END IF;
    
    -- Ajouter location si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'location') THEN
        ALTER TABLE public.memories ADD COLUMN location TEXT;
    END IF;
    
    -- Ajouter people si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'people') THEN
        ALTER TABLE public.memories ADD COLUMN people TEXT[];
    END IF;
    
    -- Ajouter tags si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'tags') THEN
        ALTER TABLE public.memories ADD COLUMN tags TEXT[];
    END IF;
    
    -- Ajouter mood_score si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'mood_score') THEN
        ALTER TABLE public.memories ADD COLUMN mood_score INTEGER CHECK (mood_score >= 1 AND mood_score <= 10);
    END IF;
    
    -- Ajouter is_public si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'is_public') THEN
        ALTER TABLE public.memories ADD COLUMN is_public BOOLEAN DEFAULT false;
    END IF;
    
    -- Ajouter metadata si elle n'existe pas (renommer context en metadata)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'metadata') THEN
        ALTER TABLE public.memories ADD COLUMN metadata JSONB;
        -- Copier le contenu de 'context' vers 'metadata'
        UPDATE public.memories SET metadata = context WHERE context IS NOT NULL;
    END IF;
    
    -- Ajouter updated_at si elle n'existe pas
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'memories' AND column_name = 'updated_at') THEN
        ALTER TABLE public.memories ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- 3. Créer les index
CREATE INDEX IF NOT EXISTS idx_memories_user_id ON public.memories(user_id);
CREATE INDEX IF NOT EXISTS idx_memories_organization_id ON public.memories(organization_id);
CREATE INDEX IF NOT EXISTS idx_memories_date ON public.memories(date);
CREATE INDEX IF NOT EXISTS idx_memories_emotion ON public.memories(emotion);
CREATE INDEX IF NOT EXISTS idx_organization_members_user_id ON public.organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_organization_members_org_id ON public.organization_members(organization_id);
CREATE INDEX IF NOT EXISTS idx_api_logs_org_id ON public.api_logs(organization_id);
CREATE INDEX IF NOT EXISTS idx_api_logs_created_at ON public.api_logs(created_at);

-- 4. Créer les fonctions et triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Créer les triggers seulement s'ils n'existent pas
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_profiles_updated_at') THEN
        CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_organizations_updated_at') THEN
        CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_memories_updated_at') THEN
        CREATE TRIGGER update_memories_updated_at BEFORE UPDATE ON public.memories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END $$;

-- 5. Créer la fonction pour les nouveaux utilisateurs
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Créer le trigger seulement s'il n'existe pas
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created') THEN
        CREATE TRIGGER on_auth_user_created
          AFTER INSERT ON auth.users
          FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
    END IF;
END $$;

-- 6. Activer RLS sur les nouvelles tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_logs ENABLE ROW LEVEL SECURITY;

-- Créer les politiques seulement si elles n'existent pas
DO $$
BEGIN
    -- Politiques pour profiles
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can view own profile') THEN
        CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can update own profile') THEN
        CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
    END IF;
    
    -- Politiques pour emotions et weather_types
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'emotions' AND policyname = 'Anyone can view emotions') THEN
        CREATE POLICY "Anyone can view emotions" ON public.emotions FOR SELECT USING (true);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'weather_types' AND policyname = 'Anyone can view weather types') THEN
        CREATE POLICY "Anyone can view weather types" ON public.weather_types FOR SELECT USING (true);
    END IF;
END $$;

-- 7. Insérer les données de base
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

-- 8. Insérer quelques souvenirs de démonstration si la table est vide
INSERT INTO public.memories (title, description, date, emotion, weather, user_id) 
SELECT 
  'Premier jour à Paris',
  'Visite de la Tour Eiffel avec des amis. Moment magique !',
  '2024-01-15',
  'Joie',
  'Ensoleillé',
  NULL
WHERE NOT EXISTS (SELECT 1 FROM public.memories LIMIT 1);

INSERT INTO public.memories (title, description, date, emotion, weather, user_id)
SELECT 
  'Concert de jazz',
  'Soirée incroyable au Blue Note. La musique était parfaite.',
  '2024-01-20',
  'Excitation',
  'Nuageux',
  NULL
WHERE NOT EXISTS (SELECT 1 FROM public.memories WHERE title = 'Concert de jazz');

INSERT INTO public.memories (title, description, date, emotion, weather, user_id)
SELECT 
  'Promenade en forêt',
  'Découverte d''un nouveau sentier. La nature est si apaisante.',
  '2024-01-25',
  'Calme',
  'Ensoleillé',
  NULL
WHERE NOT EXISTS (SELECT 1 FROM public.memories WHERE title = 'Promenade en forêt'); 