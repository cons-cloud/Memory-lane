# 🔗 Guide de Configuration des Intégrations API

Ce guide vous explique comment configurer les intégrations avec Instagram, Facebook, Twitter et LinkedIn.

## 📋 Prérequis

1. **Comptes développeur** sur les plateformes suivantes :
   - [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
   - [Facebook for Developers](https://developers.facebook.com/)
   - [Twitter Developer Portal](https://developer.twitter.com/)
   - [LinkedIn Developer Portal](https://www.linkedin.com/developers/)

## 🔧 Configuration des Variables d'Environnement

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key

# Instagram API Configuration
REACT_APP_INSTAGRAM_CLIENT_ID=your_instagram_client_id
REACT_APP_INSTAGRAM_CLIENT_SECRET=your_instagram_client_secret

# Facebook API Configuration
REACT_APP_FACEBOOK_CLIENT_ID=your_facebook_client_id
REACT_APP_FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

# Twitter API Configuration
REACT_APP_TWITTER_CLIENT_ID=your_twitter_client_id
REACT_APP_TWITTER_CLIENT_SECRET=your_twitter_client_secret

# LinkedIn API Configuration
REACT_APP_LINKEDIN_CLIENT_ID=your_linkedin_client_id
REACT_APP_LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Google API Configuration
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_GOOGLE_CLIENT_SECRET=your_google_client_secret

# Apple API Configuration
REACT_APP_APPLE_CLIENT_ID=your_apple_client_id
REACT_APP_APPLE_CLIENT_SECRET=your_apple_client_secret
```

## 📱 Configuration Instagram

### 1. Créer une application Instagram Basic Display

1. Allez sur [Facebook for Developers](https://developers.facebook.com/)
2. Créez une nouvelle application
3. Ajoutez le produit "Instagram Basic Display"
4. Configurez les paramètres OAuth :
   - **Valid OAuth Redirect URIs** : `http://localhost:3000/auth/callback/instagram`
   - **Deauthorize Callback URL** : `http://localhost:3000/auth/deauthorize/instagram`
   - **Data Deletion Request URL** : `http://localhost:3000/auth/deletion/instagram`

### 2. Permissions requises

```json
{
  "user_profile": "Accès au profil utilisateur",
  "user_media": "Accès aux photos et vidéos"
}
```

## 📘 Configuration Facebook

### 1. Créer une application Facebook

1. Allez sur [Facebook for Developers](https://developers.facebook.com/)
2. Créez une nouvelle application
3. Ajoutez le produit "Facebook Login"
4. Configurez les paramètres OAuth :
   - **Valid OAuth Redirect URIs** : `http://localhost:3000/auth/callback/facebook`

### 2. Permissions requises

```json
{
  "user_posts": "Accès aux publications",
  "user_photos": "Accès aux photos",
  "user_location": "Accès à la localisation"
}
```

## 🐦 Configuration Twitter

### 1. Créer une application Twitter

1. Allez sur [Twitter Developer Portal](https://developer.twitter.com/)
2. Créez un nouveau projet et une application
3. Configurez les paramètres OAuth 2.0 :
   - **Callback URI** : `http://localhost:3000/auth/callback/twitter`
   - **Website URL** : `http://localhost:3000`

### 2. Permissions requises

```json
{
  "tweet.read": "Lecture des tweets",
  "users.read": "Lecture des informations utilisateur"
}
```

## 💼 Configuration LinkedIn

### 1. Créer une application LinkedIn

1. Allez sur [LinkedIn Developer Portal](https://www.linkedin.com/developers/)
2. Créez une nouvelle application
3. Configurez les paramètres OAuth 2.0 :
   - **Authorized redirect URLs** : `http://localhost:3000/auth/callback/linkedin`

### 2. Permissions requises

```json
{
  "r_liteprofile": "Profil basique",
  "r_emailaddress": "Adresse email"
}
```

## 🔐 Configuration Google

### 1. Créer un projet Google Cloud

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet
3. Activez l'API Google+ et Google Calendar
4. Créez des identifiants OAuth 2.0 :
   - **Authorized redirect URIs** : `http://localhost:3000/auth/callback/google`

### 2. Permissions requises

```json
{
  "calendar": "Accès au calendrier",
  "location": "Accès à la localisation",
  "health": "Données de santé (Google Fit)",
  "photos": "Accès aux photos"
}
```

## 🍎 Configuration Apple

### 1. Créer un identifiant Apple

1. Allez sur [Apple Developer Portal](https://developer.apple.com/)
2. Créez un nouvel identifiant d'application
3. Configurez les services :
   - **Sign In with Apple** : Activé
   - **HealthKit** : Activé (si nécessaire)

### 2. Permissions requises

```json
{
  "health": "Données de santé",
  "activity": "Données d'activité",
  "sleep": "Données de sommeil",
  "heart_rate": "Fréquence cardiaque"
}
```

## 🚀 Déploiement

### Variables d'environnement de production

Pour le déploiement en production, mettez à jour les URLs de callback :

```env
# Production URLs
REACT_APP_INSTAGRAM_REDIRECT_URI=https://yourdomain.com/auth/callback/instagram
REACT_APP_FACEBOOK_REDIRECT_URI=https://yourdomain.com/auth/callback/facebook
REACT_APP_TWITTER_REDIRECT_URI=https://yourdomain.com/auth/callback/twitter
REACT_APP_LINKEDIN_REDIRECT_URI=https://yourdomain.com/auth/callback/linkedin
REACT_APP_GOOGLE_REDIRECT_URI=https://yourdomain.com/auth/callback/google
REACT_APP_APPLE_REDIRECT_URI=https://yourdomain.com/auth/callback/apple
```

## 🔒 Sécurité

### Bonnes pratiques

1. **Ne jamais exposer les clés secrètes** côté client
2. **Utiliser HTTPS** en production
3. **Valider les tokens** côté serveur
4. **Implémenter la révocation** des accès
5. **Limiter les permissions** au minimum nécessaire

### Gestion des erreurs

```typescript
// Exemple de gestion d'erreur
try {
  const posts = await IntegrationService.getRecentPosts('instagram', accessToken);
} catch (error) {
  if (error.message.includes('token expired')) {
    // Renouveler le token
    await refreshToken(provider);
  } else {
    // Gérer l'erreur
    console.error('Erreur API:', error);
  }
}
```

## 📊 Test des Intégrations

### Vérification des connexions

1. **Test de connexion** : Vérifiez que l'OAuth fonctionne
2. **Test de récupération** : Vérifiez que les données sont récupérées
3. **Test de normalisation** : Vérifiez que les données sont correctement formatées
4. **Test de sauvegarde** : Vérifiez que les données sont sauvegardées

### Logs de débogage

```typescript
// Activer les logs de débogage
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Token reçu:', tokenData);
  console.log('Données utilisateur:', userData);
  console.log('Posts récupérés:', posts);
}
```

## 🆘 Support

En cas de problème :

1. **Vérifiez les logs** dans la console du navigateur
2. **Vérifiez les permissions** dans les portails développeur
3. **Testez les URLs de callback** avec un outil comme Postman
4. **Consultez la documentation** officielle de chaque API

---

*Ce guide sera mis à jour avec les nouvelles fonctionnalités et améliorations des intégrations.* 