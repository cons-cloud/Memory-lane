# 🚀 Guide d'Intégration API - Memory Lane

## 📖 Vue d'ensemble

Memory Lane fournit une API REST complète permettant aux applications tierces (réseaux sociaux, journaux intimes, services de santé mentale, etc.) d'enrichir automatiquement les souvenirs numériques des utilisateurs avec un contexte émotionnel, environnemental et relationnel.

## 🔑 Authentification

### OAuth 2.0 avec Supabase

```javascript
// Exemple d'authentification pour une application tierce
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://espngnsyyfutfumwvvhv.supabase.co',
  'VOTRE_CLE_API'
);

// Authentification utilisateur
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google', // ou 'apple', 'facebook', etc.
  options: {
    redirectTo: 'https://votre-app.com/callback'
  }
});
```

### Clés API pour les organisations

```javascript
// Configuration pour une organisation
const API_KEY = 'votre_cle_api_organisation';
const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json'
};
```

## 📡 Endpoints Principaux

### 1. Création de Souvenirs Enrichis

```javascript
// POST /api/v1/memories
const createEnrichedMemory = async (memoryData) => {
  const response = await fetch('https://api.memorylane.com/v1/memories', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: "Mon souvenir enrichi",
      description: "Description du souvenir",
      date: "2024-01-15",
      
      // Contexte émotionnel
      emotion: "joie",
      mood_score: 8,
      emotional_intensity: 7,
      emotional_stability: 6,
      
      // Contexte environnemental
      weather: "ensoleillé",
      temperature: 22,
      humidity: 65,
      air_quality: 8,
      location: "Paris, France",
      coordinates: { lat: 48.8566, lng: 2.3522 },
      time_of_day: "afternoon",
      season: "summer",
      
      // Contexte relationnel
      people: ["Marie", "Pierre"],
      relationships: [
        {
          person_name: "Marie",
          relationship_type: "friend",
          closeness_level: 8,
          interaction_quality: 9,
          emotional_impact: "positive"
        }
      ],
      social_context: "friends",
      interaction_quality: 8,
      
      // Contexte d'activité
      activity_type: "social_gathering",
      energy_level: 7,
      stress_level: 2,
      productivity_score: 6,
      
      // Contexte de santé mentale
      anxiety_level: 2,
      depression_symptoms: 1,
      sleep_quality: 8,
      medication_taken: false,
      therapy_session: false,
      
      // Intégrations externes
      external_sources: [
        {
          source_type: "social_media",
          source_name: "Instagram",
          external_id: "post_123",
          data_synced_at: "2024-01-15T14:30:00Z"
        }
      ],
      
      // Métadonnées
      tags: ["bonheur", "amis", "été"],
      is_public: false
    })
  });
  
  return response.json();
};
```

### 2. Enrichissement Automatique

```javascript
// POST /api/v1/memories/{id}/enrich
const enrichMemoryWithContext = async (memoryId) => {
  const response = await fetch(`https://api.memorylane.com/v1/memories/${memoryId}/enrich`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      // Données de réseaux sociaux
      social_media_posts: [
        {
          platform: "instagram",
          post_id: "post_123",
          content: "Super journée avec les amis ! 🌟",
          engagement_score: 85,
          sentiment_score: 0.8,
          hashtags: ["#bonheur", "#amis", "#été"],
          posted_at: "2024-01-15T14:30:00Z"
        }
      ],
      
      // Données de santé
      health_data: {
        steps_count: 8500,
        heart_rate: 72,
        sleep_hours: 7.5,
        calories_burned: 450,
        exercise_minutes: 30,
        water_intake: 2.5,
        mood_tracker_score: 8,
        stress_level: 3,
        recorded_at: "2024-01-15T14:30:00Z"
      },
      
      // Données de localisation
      location_data: {
        coordinates: { lat: 48.8566, lng: 2.3522 },
        address: "Paris, France",
        place_name: "Tour Eiffel",
        activity_type: "walking"
      },
      
      // Données de calendrier
      calendar_events: [
        {
          title: "Réunion avec amis",
          start_time: "2024-01-15T10:00:00Z",
          end_time: "2024-01-15T12:00:00Z",
          location: "Café de la Paix"
        }
      ]
    })
  });
  
  return response.json();
};
```

### 3. Récupération de Souvenirs Enrichis

```javascript
// GET /api/v1/memories
const getEnrichedMemories = async (filters = {}) => {
  const queryParams = new URLSearchParams({
    user_id: 'user_123',
    date_from: '2024-01-01',
    date_to: '2024-01-31',
    emotion: 'joie',
    weather: 'ensoleillé',
    include_enrichments: 'true'
  });
  
  const response = await fetch(`https://api.memorylane.com/v1/memories?${queryParams}`, {
    headers: {
      'Authorization': `Bearer ${API_KEY}`
    }
  });
  
  return response.json();
};
```

## 🔗 Intégrations Spécifiques par Plateforme

### 1. Réseaux Sociaux

#### Instagram
```javascript
// Webhook pour Instagram
app.post('/webhook/instagram', async (req, res) => {
  const { post_id, user_id, content, hashtags, location, engagement } = req.body;
  
  // Enrichir le souvenir avec les données Instagram
  await enrichMemoryWithContext({
    memory_id: getMemoryIdForDate(user_id, new Date()),
    social_media_posts: [{
      platform: "instagram",
      post_id,
      content,
      hashtags,
      engagement_score: engagement,
      location_data: location
    }]
  });
  
  res.status(200).json({ success: true });
});
```

#### Facebook
```javascript
// Intégration Facebook
const facebookIntegration = {
  // Récupérer les posts Facebook
  async getFacebookPosts(userId, date) {
    const posts = await facebookAPI.getPosts(userId, date);
    
    return posts.map(post => ({
      platform: "facebook",
      post_id: post.id,
      content: post.message,
      engagement_score: post.engagement,
      sentiment_score: analyzeSentiment(post.message),
      hashtags: extractHashtags(post.message)
    }));
  }
};
```

#### Twitter
```javascript
// Intégration Twitter
const twitterIntegration = {
  async getTweets(userId, date) {
    const tweets = await twitterAPI.getTweets(userId, date);
    
    return tweets.map(tweet => ({
      platform: "twitter",
      post_id: tweet.id,
      content: tweet.text,
      engagement_score: tweet.retweet_count + tweet.favorite_count,
      sentiment_score: analyzeSentiment(tweet.text),
      hashtags: tweet.entities.hashtags.map(h => h.text)
    }));
  }
};
```

### 2. Applications de Santé

#### Apple Health
```javascript
// Intégration Apple Health
const appleHealthIntegration = {
  async getHealthData(userId, date) {
    const healthData = await appleHealthAPI.getData(userId, date);
    
    return {
      steps_count: healthData.steps,
      heart_rate: healthData.heartRate,
      sleep_hours: healthData.sleepHours,
      calories_burned: healthData.calories,
      exercise_minutes: healthData.exerciseMinutes,
      water_intake: healthData.waterIntake,
      mood_tracker_score: healthData.moodScore,
      stress_level: healthData.stressLevel
    };
  }
};
```

#### Google Fit
```javascript
// Intégration Google Fit
const googleFitIntegration = {
  async getFitnessData(userId, date) {
    const fitnessData = await googleFitAPI.getData(userId, date);
    
    return {
      steps_count: fitnessData.steps,
      heart_rate: fitnessData.heartRate,
      calories_burned: fitnessData.calories,
      exercise_minutes: fitnessData.exerciseMinutes,
      sleep_hours: fitnessData.sleepHours
    };
  }
};
```

### 3. Applications de Calendrier

#### Google Calendar
```javascript
// Intégration Google Calendar
const googleCalendarIntegration = {
  async getCalendarEvents(userId, date) {
    const events = await googleCalendarAPI.getEvents(userId, date);
    
    return events.map(event => ({
      title: event.summary,
      start_time: event.start.dateTime,
      end_time: event.end.dateTime,
      location: event.location,
      description: event.description
    }));
  }
};
```

## 📊 Analytics et Insights

### Récupération d'Analytics
```javascript
// GET /api/v1/analytics
const getAnalytics = async (userId, dateRange) => {
  const response = await fetch(`https://api.memorylane.com/v1/analytics`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      user_id: userId,
      date_from: dateRange.start,
      date_to: dateRange.end,
      metrics: ['emotions', 'activities', 'social_context', 'health_trends']
    })
  });
  
  return response.json();
};
```

## 🔔 Notifications et Rappels

### Configuration des Notifications
```javascript
// POST /api/v1/notifications/settings
const configureNotifications = async (settings) => {
  const response = await fetch('https://api.memorylane.com/v1/notifications/settings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      user_id: 'user_123',
      daily_reminders: true,
      weekly_digest: true,
      anniversary_reminders: true,
      email_notifications: false,
      push_notifications: true,
      reminder_time: '09:00'
    })
  });
  
  return response.json();
};
```

## 👥 Partage et Collaboration

### Partage de Souvenirs
```javascript
// POST /api/v1/memories/{id}/share
const shareMemory = async (memoryId, shareData) => {
  const response = await fetch(`https://api.memorylane.com/v1/memories/${memoryId}/share`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      shared_with: ['marie@example.com', 'pierre@example.com'],
      permissions: 'view', // 'view', 'edit', 'admin'
      is_public: false,
      message: 'Regardez ce souvenir !'
    })
  });
  
  return response.json();
};
```

## 🛡️ Sécurité et Confidentialité

### Gestion des Permissions
```javascript
// Configuration des permissions utilisateur
const userPermissions = {
  share_health_data: false,
  share_location_data: true,
  share_social_data: false,
  enable_auto_sync: true,
  enable_notifications: true
};

// Vérification des permissions avant enrichissement
const checkPermissions = async (userId, dataType) => {
  const user = await getUser(userId);
  return user.permissions[`share_${dataType}_data`];
};
```

## 📱 Exemples d'Intégration Complète

### Application de Journal Intime
```javascript
class DiaryApp {
  async createEnrichedDiaryEntry(entry) {
    // Enrichir automatiquement avec le contexte
    const enrichedEntry = await this.enrichWithContext(entry);
    
    // Créer le souvenir dans Memory Lane
    const memory = await createEnrichedMemory({
      title: entry.title,
      description: entry.content,
      date: entry.date,
      emotion: this.detectEmotion(entry.content),
      mood_score: this.analyzeMood(entry.content),
      // ... autres données enrichies
    });
    
    return memory;
  }
  
  async enrichWithContext(entry) {
    // Récupérer les données des intégrations
    const healthData = await appleHealthIntegration.getHealthData(entry.userId, entry.date);
    const socialPosts = await this.getSocialPosts(entry.userId, entry.date);
    const calendarEvents = await googleCalendarIntegration.getCalendarEvents(entry.userId, entry.date);
    
    return {
      ...entry,
      health_data: healthData,
      social_media_posts: socialPosts,
      calendar_events: calendarEvents
    };
  }
}
```

### Application de Réseau Social
```javascript
class SocialMediaApp {
  async onPostCreated(post) {
    // Enrichir automatiquement le souvenir du jour
    const memoryId = await this.getOrCreateMemoryForDate(post.userId, post.createdAt);
    
    await enrichMemoryWithContext(memoryId, {
      social_media_posts: [{
        platform: post.platform,
        post_id: post.id,
        content: post.content,
        engagement_score: post.engagement,
        sentiment_score: this.analyzeSentiment(post.content),
        hashtags: this.extractHashtags(post.content)
      }]
    });
  }
}
```

### Application de Santé Mentale
```javascript
class MentalHealthApp {
  async recordMoodEntry(entry) {
    // Créer un souvenir enrichi avec les données de santé mentale
    const memory = await createEnrichedMemory({
      title: `Entrée d'humeur - ${entry.date}`,
      description: entry.notes,
      date: entry.date,
      emotion: entry.emotion,
      mood_score: entry.moodScore,
      anxiety_level: entry.anxietyLevel,
      depression_symptoms: entry.depressionSymptoms,
      sleep_quality: entry.sleepQuality,
      medication_taken: entry.medicationTaken,
      therapy_session: entry.therapySession
    });
    
    return memory;
  }
}
```

## 📈 Monitoring et Logs

### Suivi des Intégrations
```javascript
// GET /api/v1/integrations/status
const getIntegrationStatus = async () => {
  const response = await fetch('https://api.memorylane.com/v1/integrations/status', {
    headers: {
      'Authorization': `Bearer ${API_KEY}`
    }
  });
  
  return response.json();
};
```

## 🚀 Déploiement et Production

### Configuration de Production
```javascript
// Configuration pour la production
const productionConfig = {
  api_url: 'https://api.memorylane.com',
  webhook_url: 'https://votre-app.com/webhooks/memorylane',
  rate_limit: 1000, // requêtes par heure
  timeout: 30000, // 30 secondes
  retry_attempts: 3
};
```

### Gestion des Erreurs
```javascript
const handleAPIError = (error) => {
  if (error.status === 429) {
    // Rate limit atteint
    return retryWithBackoff();
  } else if (error.status === 401) {
    // Token expiré
    return refreshToken();
  } else {
    // Erreur générale
    console.error('Erreur API:', error);
    return fallbackBehavior();
  }
};
```

## 📚 Ressources Supplémentaires

- [Documentation complète de l'API](https://docs.memorylane.com)
- [SDK JavaScript](https://github.com/memorylane/js-sdk)
- [Exemples d'intégration](https://github.com/memorylane/examples)
- [Support technique](https://support.memorylane.com)

---

**Memory Lane API** - Enrichissez vos souvenirs avec du contexte intelligent ! 🧠✨ 