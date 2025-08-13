-- =====================================================
-- CORRECTION DES POLITIQUES RLS - MEMORY LANE
-- =====================================================

-- 1. SUPPRIMER LES ANCIENNES POLITIQUES
-- =====================================================

-- Supprimer les politiques existantes pour memories
DROP POLICY IF EXISTS "Users can view own memories" ON public.memories;
DROP POLICY IF EXISTS "Users can insert own memories" ON public.memories;
DROP POLICY IF EXISTS "Users can update own memories" ON public.memories;
DROP POLICY IF EXISTS "Users can delete own memories" ON public.memories;

-- 2. CRÉER LES NOUVELLES POLITIQUES CORRIGÉES
-- =====================================================

-- Politique pour voir ses propres souvenirs
CREATE POLICY "Users can view own memories" ON public.memories 
  FOR SELECT USING (auth.uid() = user_id);

-- Politique pour insérer ses propres souvenirs
CREATE POLICY "Users can insert own memories" ON public.memories 
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Politique pour mettre à jour ses propres souvenirs
CREATE POLICY "Users can update own memories" ON public.memories 
  FOR UPDATE USING (auth.uid() = user_id);

-- Politique pour supprimer ses propres souvenirs
CREATE POLICY "Users can delete own memories" ON public.memories 
  FOR DELETE USING (auth.uid() = user_id);

-- 3. VÉRIFIER QUE RLS EST ACTIVÉ
-- =====================================================

-- S'assurer que RLS est activé sur la table memories
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;

-- 4. POLITIQUES POUR LES AUTRES TABLES
-- =====================================================

-- Politiques pour profiles
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

CREATE POLICY "Users can view own profile" ON public.profiles 
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles 
  FOR UPDATE USING (auth.uid() = id);

-- Politiques pour emotions et weather_types (lecture publique)
DROP POLICY IF EXISTS "Anyone can view emotions" ON public.emotions;
DROP POLICY IF EXISTS "Anyone can view weather types" ON public.weather_types;

CREATE POLICY "Anyone can view emotions" ON public.emotions 
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view weather types" ON public.weather_types 
  FOR SELECT USING (true);

-- 5. VÉRIFICATION
-- =====================================================

-- Vérifier que les politiques sont créées
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check 
FROM pg_policies 
WHERE tablename IN ('memories', 'profiles', 'emotions', 'weather_types')
ORDER BY tablename, policyname;

-- =====================================================
-- FIN DU SCRIPT - POLITIQUES RLS CORRIGÉES
-- ===================================================== 