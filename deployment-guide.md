# 🚀 Guide de Déploiement - Memory Lane

## 📋 Prérequis

### 1. Configuration Supabase
- ✅ Projet Supabase créé
- ✅ Base de données configurée (voir `setup-database.md`)
- ✅ Variables d'environnement configurées

### 2. Variables d'Environnement
Créez un fichier `.env` à la racine du projet :

```env
# Configuration Supabase
REACT_APP_SUPABASE_URL=https://espngnsyyfutfumwvvhv.supabase.co
REACT_APP_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzcG5nbnN5eWZ1dGZ1bXd2dmh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4NTU0NzQsImV4cCI6MjA2ODQzMTQ3NH0.3klr4zyCtpgZyfUBuhU1FszMWMaHOhzmDtIvOp2vcI

# Configuration de l'application
REACT_APP_ENVIRONMENT=production
REACT_APP_APP_NAME=Memory Lane
REACT_APP_APP_VERSION=1.0.0
```

## 🏗️ Build de Production

### 1. Build de l'application
```bash
npm run build
```

### 2. Test du build
```bash
npx serve -s build
```

## 🌐 Options de Déploiement

### Option 1 : Vercel (Recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Configuration automatique
# - Framework: Create React App
# - Build Command: npm run build
# - Output Directory: build
```

### Option 2 : Netlify
```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Déployer
netlify deploy --prod --dir=build
```

### Option 3 : GitHub Pages
```bash
# Ajouter dans package.json
"homepage": "https://votre-username.github.io/memory-lane-web"

# Installer gh-pages
npm install --save-dev gh-pages

# Ajouter les scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Déployer
npm run deploy
```

### Option 4 : AWS S3 + CloudFront
```bash
# Installer AWS CLI
aws configure

# Synchroniser avec S3
aws s3 sync build/ s3://votre-bucket-name

# Configurer CloudFront pour HTTPS
```

## 🔧 Configuration Post-Déploiement

### 1. Domain Personnalisé
- Configurez votre domaine dans votre plateforme de déploiement
- Ajoutez les enregistrements DNS nécessaires
- Activez HTTPS/SSL

### 2. Variables d'Environnement de Production
- Configurez les variables dans votre plateforme de déploiement
- Utilisez des clés API de production Supabase
- Activez les logs et monitoring

### 3. Monitoring et Analytics
```bash
# Google Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID

# Sentry pour les erreurs
REACT_APP_SENTRY_DSN=your_sentry_dsn

# Mixpanel pour les analytics
REACT_APP_MIXPANEL_TOKEN=your_mixpanel_token
```

## 🔒 Sécurité

### 1. Headers de Sécurité
Ajoutez dans votre serveur web :
```http
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'
```

### 2. Variables d'Environnement Sécurisées
- Ne jamais commiter les clés API dans Git
- Utilisez des variables d'environnement de production
- Rotation régulière des clés API

## 📊 Performance

### 1. Optimisations
```bash
# Compression Gzip
# Ajouter dans votre serveur web

# Cache des assets statiques
# Cache-Control: public, max-age=31536000

# Lazy loading des composants
# React.lazy() pour les routes
```

### 2. Monitoring
- Google PageSpeed Insights
- Lighthouse pour les audits
- Web Vitals pour les métriques

## 🚨 Troubleshooting

### Erreurs Communes

#### 1. Build Failed
```bash
# Nettoyer le cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 2. Variables d'Environnement Manquantes
```bash
# Vérifier le fichier .env
cat .env

# Vérifier les variables dans la plateforme de déploiement
```

#### 3. Erreurs CORS
```bash
# Configurer Supabase CORS
# Aller dans Supabase Dashboard > Settings > API
# Ajouter votre domaine dans "Additional Allowed Origins"
```

## 📞 Support

- **Documentation** : [docs.memorylane.com](https://docs.memorylane.com)
- **Issues** : [GitHub Issues](https://github.com/memorylane/issues)
- **Email** : support@memorylane.com

---

**Memory Lane** - Déployé avec succès ! 🚀✨ 