# 🧠 Memory Lane - Plateforme de Souvenirs Numériques Contextualisés

## 📖 Description

Memory Lane est une plateforme SaaS moderne qui permet aux applications (réseaux sociaux, journaux intimes digitaux, services de santé mentale, etc.) d'enrichir les souvenirs numériques des utilisateurs avec un contexte émotionnel, environnemental et relationnel.

## ✨ Fonctionnalités

### 🔐 Authentification
- Inscription/Connexion avec Supabase Auth
- Gestion des profils utilisateurs
- Sécurité Row Level Security (RLS)

### 📝 Gestion des Souvenirs
- Création, modification, suppression de souvenirs
- Contexte émotionnel (15 émotions prédéfinies)
- Contexte météorologique (10 types de météo)
- Système de tags et personnes
- Score d'humeur (1-10)

### 🎨 Interface Utilisateur
- Design moderne avec dark/light mode
- Interface responsive
- Animations fluides
- Thème personnalisé (purple/pink/yellow)

### 🏢 Architecture SaaS
- Support multi-tenant (organisations)
- Système de clés API
- Logs d'utilisation
- Politiques de sécurité avancées

## 🚀 Installation

### Prérequis
- Node.js 16+
- npm ou yarn
- Compte Supabase

### 1. Cloner le projet
```bash
git clone <repository-url>
cd memory-lane-web
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration Supabase
- Créez un projet sur [Supabase](https://supabase.com)
- Copiez l'URL et la clé API
- Créez un fichier `.env` :
```env
REACT_APP_SUPABASE_URL=votre_url_supabase
REACT_APP_SUPABASE_KEY=votre_cle_api
```

### 4. Configuration de la Base de Données
- Suivez les instructions dans `setup-database.md`
- Exécutez le script SQL dans Supabase SQL Editor

### 5. Démarrer l'application
```bash
npm start
```

## 🗄️ Structure de la Base de Données

### Tables Principales
- **memories** : Souvenirs des utilisateurs
- **profiles** : Profils utilisateurs
- **organizations** : Organisations (multi-tenant)
- **emotions** : Émotions prédéfinies
- **weather_types** : Types de météo
- **api_keys** : Clés API pour intégrations
- **api_logs** : Logs d'utilisation API

### Sécurité
- Row Level Security (RLS) activé
- Politiques de sécurité par table
- Authentification Supabase Auth
- Chiffrement des données sensibles

## 🛠️ Technologies Utilisées

### Frontend
- **React 19** : Framework UI
- **TypeScript** : Typage statique
- **Tailwind CSS** : Framework CSS
- **React Icons** : Icônes
- **React Router** : Navigation

### Backend
- **Supabase** : Backend-as-a-Service
- **PostgreSQL** : Base de données
- **Row Level Security** : Sécurité
- **Real-time** : Mises à jour en temps réel

## 📱 Fonctionnalités Avancées

### 🎯 Contextualisation
- **Émotions** : 15 émotions prédéfinies avec emojis
- **Météo** : 10 types de météo avec icônes
- **Localisation** : Géolocalisation des souvenirs
- **Personnes** : Tags des personnes présentes
- **Humeur** : Score de 1 à 10

### 🔌 API REST
- Endpoints pour intégrations tierces
- Authentification par clé API
- Rate limiting et quotas
- Documentation Swagger

### 📊 Analytics
- Suivi d'utilisation
- Métriques de performance
- Logs détaillés
- Rapports d'activité

## 🚀 Déploiement

### Production
```bash
npm run build
```

### Variables d'Environnement
```env
REACT_APP_SUPABASE_URL=https://votre-projet.supabase.co
REACT_APP_SUPABASE_KEY=votre_cle_api_anon
REACT_APP_ENVIRONMENT=production
```

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

- **Email** : support@memorylane.com
- **Documentation** : [docs.memorylane.com](https://docs.memorylane.com)
- **Issues** : [GitHub Issues](https://github.com/memorylane/issues)

## 🎯 Roadmap

### Phase 1 (Actuelle)
- ✅ Interface utilisateur de base
- ✅ Authentification
- ✅ CRUD des souvenirs
- ✅ Base de données

### Phase 2 (Prochaine)
- 🔄 Système d'organisations
- 🔄 API Keys
- 🔄 Système de facturation
- 🔄 Notifications

### Phase 3 (Future)
- 📅 Application mobile
- 📅 IA pour suggestions
- 📅 Intégrations tierces
- 📅 Analytics avancés

---

**Memory Lane** - Rendez vos souvenirs plus riches et plus significatifs ! 🧠✨
