# 🎯 Guide du Système de Facturation - Memory Lane

## 📋 Vue d'ensemble

Le système de facturation de Memory Lane implémente un modèle freemium avec :
- **1 mois gratuit** pour tous les nouveaux utilisateurs
- **Paiement obligatoire** après l'expiration de l'essai
- **Fonctionnalités limitées** pour les utilisateurs non payants
- **3 plans d'abonnement** : Gratuit, Premium, Pro

## 🏗️ Architecture

### Composants principaux

1. **`BillingSystem.tsx`** - Interface de gestion des abonnements
2. **`SubscriptionGuard.tsx`** - Protection des fonctionnalités premium
3. **`SubscriptionStatus.tsx`** - Affichage du statut d'abonnement
4. **`useSubscription.ts`** - Hook pour la gestion des abonnements

### Base de données

- **`subscription_plans`** - Plans d'abonnement disponibles
- **`user_subscriptions`** - Abonnements des utilisateurs
- **`payments`** - Historique des paiements
- **`plan_limits`** - Limites par plan
- **`usage_tracking`** - Suivi de l'utilisation

## 💰 Plans d'abonnement

### 🆓 Plan Gratuit (1 mois d'essai)
- **Prix** : 0€
- **Durée** : 1 mois
- **Limites** :
  - 5 souvenirs par mois
  - Pas d'analytics
  - Pas d'export/import
  - Pas d'intégrations
  - Pas de partage
  - Support communautaire

### ⭐ Plan Premium
- **Prix** : 9.99€/mois
- **Fonctionnalités** :
  - Souvenirs illimités
  - Analytics avancées
  - Export/Import illimité
  - Intégrations complètes
  - Partage avancé
  - Notifications
  - Support prioritaire

### 👑 Plan Pro
- **Prix** : 19.99€/mois
- **Fonctionnalités** :
  - Tout Premium
  - API personnalisée
  - Support dédié
  - Analytics personnalisées
  - Intégrations sur mesure
  - Formation incluse

## 🔒 Système de restrictions

### Protection des fonctionnalités

```tsx
// Exemple d'utilisation du SubscriptionGuard
<SubscriptionGuard requiredPlan="premium">
  <Analytics memories={memories} />
</SubscriptionGuard>
```

### Vérification des limites

```tsx
// Vérifier l'accès à une fonctionnalité
const { checkFeatureAccess, incrementUsage } = useSubscription();

if (checkFeatureAccess('memories_per_month')) {
  // Ajouter un souvenir
  incrementUsage('memories_per_month');
} else {
  // Afficher message d'upgrade
}
```

## 📊 Suivi de l'utilisation

### Fonctionnalités suivies
- `memories_per_month` - Nombre de souvenirs créés
- `export_size` - Taille des exports
- `analytics_access` - Accès aux analytics
- `integrations_count` - Nombre d'intégrations

### Affichage des limites
- **Vert** : Illimité ou beaucoup d'usage restant
- **Jaune** : Peu d'usage restant (≤ 5)
- **Rouge** : Presque plus d'usage (≤ 2)

## 🔄 Cycle de vie des abonnements

### 1. Inscription
- Création automatique d'un abonnement gratuit
- Statut : `trial`
- Durée : 1 mois

### 2. Pendant l'essai
- Accès à toutes les fonctionnalités
- Affichage du compte à rebours
- Notifications d'expiration

### 3. Expiration de l'essai
- Statut passe à `expired`
- Restrictions des fonctionnalités
- Affichage des prompts d'upgrade

### 4. Paiement
- Mise à jour du statut à `active`
- Accès complet restauré
- Renouvellement automatique

## 🛠️ Intégration technique

### Installation de la base de données

```sql
-- Exécuter le script de création des tables
\i supabase_subscription_schema.sql
```

### Configuration des variables d'environnement

```env
# Stripe (pour la production)
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
REACT_APP_STRIPE_SECRET_KEY=sk_test_...

# Supabase
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Utilisation dans les composants

```tsx
import { useSubscription } from '../hooks/useSubscription';
import SubscriptionGuard from '../components/SubscriptionGuard';

const MyComponent = () => {
  const { 
    isSubscriptionActive, 
    getPlanName, 
    getDaysUntilExpiry 
  } = useSubscription();

  return (
    <div>
      <SubscriptionGuard requiredPlan="premium">
        <PremiumFeature />
      </SubscriptionGuard>
    </div>
  );
};
```

## 🎨 Interface utilisateur

### Statut d'abonnement
- Affiché en haut du dashboard
- Indicateurs visuels (couleurs, icônes)
- Compte à rebours pour l'essai

### Prompts d'upgrade
- Modales élégantes
- Comparaison des plans
- Boutons d'action clairs

### Restrictions visuelles
- Fonctionnalités grisées
- Messages explicatifs
- Boutons d'upgrade contextuels

## 🔧 Maintenance

### Tâches automatiques
- Vérification quotidienne des expirations
- Mise à jour des statuts
- Nettoyage des données anciennes

### Monitoring
- Suivi des conversions
- Analyse de l'utilisation
- Alertes de paiement échoué

## 🚀 Déploiement

### Étapes de mise en production

1. **Base de données**
   ```bash
   # Exécuter le script SQL
   psql -h your_db_host -U your_user -d your_db -f supabase_subscription_schema.sql
   ```

2. **Variables d'environnement**
   ```bash
   # Configurer Stripe
   REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_...
   REACT_APP_STRIPE_SECRET_KEY=sk_live_...
   ```

3. **Test des paiements**
   ```bash
   # Utiliser les cartes de test Stripe
   # 4242 4242 4242 4242 (succès)
   # 4000 0000 0000 0002 (échec)
   ```

### Tests recommandés

- [ ] Création d'abonnement gratuit
- [ ] Expiration d'essai
- [ ] Paiement réussi
- [ ] Paiement échoué
- [ ] Restrictions de fonctionnalités
- [ ] Renouvellement automatique

## 📈 Métriques importantes

### KPIs à suivre
- **Taux de conversion** : Essai → Payant
- **Churn rate** : Abonnements annulés
- **ARPU** : Revenu moyen par utilisateur
- **LTV** : Valeur vie client

### Tableaux de bord
- Utilisation par fonctionnalité
- Répartition des plans
- Revenus mensuels
- Taux de rétention

## 🔐 Sécurité

### Protection des données
- Chiffrement des informations de paiement
- Politiques RLS (Row Level Security)
- Audit des accès

### Conformité
- RGPD pour les données utilisateur
- PCI DSS pour les paiements
- Sauvegarde régulière

## 🆘 Support

### Problèmes courants
1. **Paiement échoué** : Vérifier les cartes de test
2. **Expiration prématurée** : Vérifier les fuseaux horaires
3. **Restrictions incorrectes** : Vérifier les politiques RLS

### Contacts
- **Développement** : Équipe technique
- **Support client** : support@memorylane.com
- **Paiements** : billing@memorylane.com

---

*Ce guide sera mis à jour régulièrement avec les nouvelles fonctionnalités et améliorations du système de facturation.* 