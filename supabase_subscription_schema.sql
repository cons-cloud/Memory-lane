-- ===== SCHÉMA D'ABONNEMENTS MEMORY LANE =====

-- Table des plans d'abonnement
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'EUR',
  billing_cycle VARCHAR(20) DEFAULT 'monthly',
  features JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des abonnements utilisateurs
CREATE TABLE user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES subscription_plans(id),
  status VARCHAR(20) NOT NULL DEFAULT 'trial' CHECK (status IN ('trial', 'active', 'inactive', 'expired', 'cancelled')),
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  trial_end_date TIMESTAMP WITH TIME ZONE,
  billing_cycle VARCHAR(20) DEFAULT 'monthly',
  amount_paid DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'EUR',
  payment_method VARCHAR(50),
  stripe_subscription_id VARCHAR(255),
  stripe_customer_id VARCHAR(255),
  auto_renew BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des paiements
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES user_subscriptions(id),
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'EUR',
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_method VARCHAR(50),
  stripe_payment_intent_id VARCHAR(255),
  stripe_charge_id VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des limites d'utilisation par plan
CREATE TABLE plan_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID REFERENCES subscription_plans(id),
  feature_name VARCHAR(100) NOT NULL,
  limit_value INTEGER NOT NULL,
  limit_type VARCHAR(20) DEFAULT 'count' CHECK (limit_type IN ('count', 'size', 'time')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table de suivi de l'utilisation
CREATE TABLE usage_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  feature_name VARCHAR(100) NOT NULL,
  usage_count INTEGER DEFAULT 0,
  usage_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, feature_name, usage_date)
);

-- ===== INSERTION DES PLANS PAR DÉFAUT =====

-- Plan Gratuit (1 mois d'essai)
INSERT INTO subscription_plans (id, name, description, price, features) VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Gratuit',
  'Plan gratuit avec 1 mois d\'essai',
  0.00,
  '{
    "memories_limit": 5,
    "analytics": false,
    "export_import": false,
    "integrations": false,
    "sharing": false,
    "notifications": false,
    "support": "community"
  }'
);

-- Plan Premium
INSERT INTO subscription_plans (id, name, description, price, features) VALUES (
  '00000000-0000-0000-0000-000000000002',
  'Premium',
  'Plan premium avec toutes les fonctionnalités',
  9.99,
  '{
    "memories_limit": -1,
    "analytics": true,
    "export_import": true,
    "integrations": true,
    "sharing": true,
    "notifications": true,
    "support": "priority"
  }'
);

-- Plan Pro
INSERT INTO subscription_plans (id, name, description, price, features) VALUES (
  '00000000-0000-0000-0000-000000000003',
  'Pro',
  'Plan professionnel avec fonctionnalités avancées',
  19.99,
  '{
    "memories_limit": -1,
    "analytics": true,
    "export_import": true,
    "integrations": true,
    "sharing": true,
    "notifications": true,
    "support": "dedicated",
    "api_access": true,
    "custom_integrations": true
  }'
);

-- ===== INSERTION DES LIMITES PAR PLAN =====

-- Limites pour le plan gratuit
INSERT INTO plan_limits (plan_id, feature_name, limit_value, limit_type) VALUES
('00000000-0000-0000-0000-000000000001', 'memories_per_month', 5, 'count'),
('00000000-0000-0000-0000-000000000001', 'export_size', 1024, 'size'),
('00000000-0000-0000-0000-000000000001', 'analytics_access', 0, 'count'),
('00000000-0000-0000-0000-000000000001', 'integrations_count', 0, 'count');

-- Limites pour le plan premium
INSERT INTO plan_limits (plan_id, feature_name, limit_value, limit_type) VALUES
('00000000-0000-0000-0000-000000000002', 'memories_per_month', -1, 'count'),
('00000000-0000-0000-0000-000000000002', 'export_size', 10485760, 'size'),
('00000000-0000-0000-0000-000000000002', 'analytics_access', 1, 'count'),
('00000000-0000-0000-0000-000000000002', 'integrations_count', 5, 'count');

-- Limites pour le plan pro
INSERT INTO plan_limits (plan_id, feature_name, limit_value, limit_type) VALUES
('00000000-0000-0000-0000-000000000003', 'memories_per_month', -1, 'count'),
('00000000-0000-0000-0000-000000000003', 'export_size', 104857600, 'size'),
('00000000-0000-0000-0000-000000000003', 'analytics_access', 1, 'count'),
('00000000-0000-0000-0000-000000000003', 'integrations_count', -1, 'count');

-- ===== POLITIQUES RLS (ROW LEVEL SECURITY) =====

-- Activer RLS sur toutes les tables
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE plan_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_tracking ENABLE ROW LEVEL SECURITY;

-- Politiques pour subscription_plans (lecture publique)
CREATE POLICY "subscription_plans_read_policy" ON subscription_plans
  FOR SELECT USING (is_active = true);

-- Politiques pour user_subscriptions
CREATE POLICY "user_subscriptions_read_policy" ON user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "user_subscriptions_insert_policy" ON user_subscriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_subscriptions_update_policy" ON user_subscriptions
  FOR UPDATE USING (auth.uid() = user_id);

-- Politiques pour payments
CREATE POLICY "payments_read_policy" ON payments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "payments_insert_policy" ON payments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Politiques pour plan_limits (lecture publique)
CREATE POLICY "plan_limits_read_policy" ON plan_limits
  FOR SELECT USING (true);

-- Politiques pour usage_tracking
CREATE POLICY "usage_tracking_read_policy" ON usage_tracking
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "usage_tracking_insert_policy" ON usage_tracking
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "usage_tracking_update_policy" ON usage_tracking
  FOR UPDATE USING (auth.uid() = user_id);

-- ===== FONCTIONS UTILITAIRES =====

-- Fonction pour créer un abonnement gratuit automatiquement
CREATE OR REPLACE FUNCTION create_free_subscription(user_uuid UUID)
RETURNS UUID AS $$
DECLARE
  subscription_id UUID;
  trial_end_date TIMESTAMP WITH TIME ZONE;
BEGIN
  -- Calculer la date de fin d'essai (1 mois)
  trial_end_date := NOW() + INTERVAL '1 month';
  
  -- Insérer l'abonnement gratuit
  INSERT INTO user_subscriptions (
    user_id, 
    plan_id, 
    status, 
    start_date, 
    end_date, 
    trial_end_date
  ) VALUES (
    user_uuid,
    '00000000-0000-0000-0000-000000000001',
    'trial',
    NOW(),
    trial_end_date,
    trial_end_date
  ) RETURNING id INTO subscription_id;
  
  RETURN subscription_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour vérifier les limites d'utilisation
CREATE OR REPLACE FUNCTION check_usage_limit(
  user_uuid UUID,
  feature_name VARCHAR(100)
)
RETURNS BOOLEAN AS $$
DECLARE
  user_plan_id UUID;
  plan_limit INTEGER;
  current_usage INTEGER;
BEGIN
  -- Récupérer le plan de l'utilisateur
  SELECT plan_id INTO user_plan_id
  FROM user_subscriptions
  WHERE user_id = user_uuid
    AND status IN ('active', 'trial')
  ORDER BY created_at DESC
  LIMIT 1;
  
  IF user_plan_id IS NULL THEN
    RETURN FALSE;
  END IF;
  
  -- Récupérer la limite du plan
  SELECT limit_value INTO plan_limit
  FROM plan_limits
  WHERE plan_id = user_plan_id
    AND feature_name = check_usage_limit.feature_name;
  
  -- Si pas de limite (-1 = illimité)
  IF plan_limit = -1 THEN
    RETURN TRUE;
  END IF;
  
  -- Récupérer l'utilisation actuelle
  SELECT COALESCE(usage_count, 0) INTO current_usage
  FROM usage_tracking
  WHERE user_id = user_uuid
    AND feature_name = check_usage_limit.feature_name
    AND usage_date = CURRENT_DATE;
  
  -- Vérifier si la limite est dépassée
  RETURN current_usage < plan_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour incrémenter l'utilisation
CREATE OR REPLACE FUNCTION increment_usage(
  user_uuid UUID,
  feature_name VARCHAR(100)
)
RETURNS VOID AS $$
BEGIN
  INSERT INTO usage_tracking (user_id, feature_name, usage_count)
  VALUES (user_uuid, feature_name, 1)
  ON CONFLICT (user_id, feature_name, usage_date)
  DO UPDATE SET
    usage_count = usage_tracking.usage_count + 1,
    updated_at = NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===== TRIGGERS =====

-- Trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_subscription_plans_updated_at
  BEFORE UPDATE ON subscription_plans
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_subscriptions_updated_at
  BEFORE UPDATE ON user_subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_usage_tracking_updated_at
  BEFORE UPDATE ON usage_tracking
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ===== INDEXES POUR LES PERFORMANCES =====

CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX idx_user_subscriptions_end_date ON user_subscriptions(end_date);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_usage_tracking_user_feature_date ON usage_tracking(user_id, feature_name, usage_date);
CREATE INDEX idx_plan_limits_plan_id ON plan_limits(plan_id); 