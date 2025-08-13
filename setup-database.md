# 🗄️ Configuration de la Base de Données Memory Lane

## 📋 Instructions pour configurer Supabase

### 1. Accéder à votre projet Supabase
- Allez sur : https://supabase.com/dashboard
- Connectez-vous à votre compte
- Sélectionnez votre projet : `https://espngnsyyfutfumwvvhv.supabase.co`

### 2. Exécuter le schéma SQL
- Dans le dashboard Supabase, cliquez sur **"SQL Editor"** dans le menu de gauche
- Cliquez sur **"New Query"**
- Copiez tout le contenu du fichier `supabase_complete_schema.sql`
- Collez-le dans l'éditeur SQL
- Cliquez sur **"Run"** pour exécuter le script

### 3. Vérifier la configuration
Après l'exécution, vous devriez voir :
- ✅ **Tables créées** : profiles, organizations, memories, emotions, weather_types, etc.
- ✅ **RLS activé** : Row Level Security configuré
- ✅ **Politiques de sécurité** : Créées pour chaque table
- ✅ **Données initiales** : Émotions et types de météo insérés
- ✅ **Données de démo** : Souvenirs de démonstration créés

### 4. Test de la configuration
- Allez dans **"Table Editor"**
- Vérifiez que les tables suivantes existent :
  - `memories`
  - `emotions`
  - `weather_types`
  - `profiles`
  - `organizations`

## 🚀 Prochaines étapes
Une fois la base de données configurée :
1. Testez l'application React
2. Créez un compte utilisateur
3. Ajoutez des souvenirs
4. Vérifiez que tout fonctionne correctement

## 📞 Support
Si vous rencontrez des erreurs, vérifiez :
- Les permissions de votre compte Supabase
- La connexion à votre projet
- Les logs d'erreur dans l'éditeur SQL 