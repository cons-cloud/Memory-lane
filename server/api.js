const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3001;

// Configuration Supabase - valeurs directes
const supabaseUrl = 'https://espngnsyyfutfumwvvhv.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzcG5nbnN5eWZ1dGZ1bXd2dmh2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1Mjg1NTQ3NCwiZXhwIjoyMDY4NDMxNDc0fQ.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Middleware de sécurité
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'https://memorylane.com'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limite chaque IP à 100 requêtes par fenêtre
  message: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard.'
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10mb' }));

// Middleware d'authentification API
const authenticateApiKey = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.headers['authorization']?.replace('Bearer ', '');
  
  if (!apiKey) {
    return res.status(401).json({ error: 'Clé API requise' });
  }

  try {
    // Vérifier la clé API dans la base de données
    const { data: apiKeyData, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('key', apiKey)
      .eq('is_active', true)
      .single();

    if (error || !apiKeyData) {
      return res.status(401).json({ error: 'Clé API invalide' });
    }

    // Vérifier les permissions
    req.apiKey = apiKeyData;
    req.organizationId = apiKeyData.organization_id;
    
    next();
  } catch (error) {
    console.error('Erreur d\'authentification API:', error);
    res.status(500).json({ error: 'Erreur d\'authentification' });
  }
};

// Middleware de validation des données
const validateMemoryData = (req, res, next) => {
  const { title, date, user_id } = req.body;
  
  if (!title || !date || !user_id) {
    return res.status(400).json({ 
      error: 'Données manquantes', 
      required: ['title', 'date', 'user_id'] 
    });
  }

  // Validation de la date
  if (isNaN(Date.parse(date))) {
    return res.status(400).json({ error: 'Format de date invalide' });
  }

  next();
};

// ===== ENDPOINTS API =====

// 1. Créer un souvenir enrichi
app.post('/api/v1/memories', authenticateApiKey, validateMemoryData, async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      user_id,
      emotion,
      weather,
      mood_score,
      tags,
      people,
      location,
      activity,
      mental_health,
      external_data
    } = req.body;

    // Créer le souvenir de base
    const { data: memory, error: memoryError } = await supabase
      .from('memories')
      .insert({
        user_id,
        organization_id: req.organizationId,
        title,
        description,
        date,
        emotion,
        weather,
        mood_score,
        tags: tags ? JSON.stringify(tags) : null,
        people: people ? JSON.stringify(people) : null,
        location,
        activity,
        mental_health: mental_health ? JSON.stringify(mental_health) : null,
        external_data: external_data ? JSON.stringify(external_data) : null
      })
      .select()
      .single();

    if (memoryError) {
      console.error('Erreur création mémoire:', memoryError);
      return res.status(500).json({ error: 'Erreur lors de la création du souvenir' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: '/api/v1/memories',
        method: 'POST',
        user_id,
        organization_id: req.organizationId
      });

    res.status(201).json({
      success: true,
      memory,
      message: 'Souvenir créé avec succès'
    });

  } catch (error) {
    console.error('Erreur API création mémoire:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 2. Enrichir un souvenir existant
app.post('/api/v1/memories/:id/enrich', authenticateApiKey, async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      emotion, 
      weather, 
      mood_score, 
      tags, 
      people, 
      location, 
      activity, 
      mental_health,
      external_data 
    } = req.body;

    // Vérifier que le souvenir existe et appartient à l'organisation
    const { data: existingMemory, error: fetchError } = await supabase
      .from('memories')
      .select('*')
      .eq('id', id)
      .eq('organization_id', req.organizationId)
      .single();

    if (fetchError || !existingMemory) {
      return res.status(404).json({ error: 'Souvenir non trouvé' });
    }

    // Mettre à jour avec les données enrichies
    const updateData = {};
    if (emotion) updateData.emotion = emotion;
    if (weather) updateData.weather = weather;
    if (mood_score) updateData.mood_score = mood_score;
    if (tags) updateData.tags = JSON.stringify(tags);
    if (people) updateData.people = JSON.stringify(people);
    if (location) updateData.location = location;
    if (activity) updateData.activity = activity;
    if (mental_health) updateData.mental_health = JSON.stringify(mental_health);
    if (external_data) updateData.external_data = JSON.stringify(external_data);

    const { data: updatedMemory, error: updateError } = await supabase
      .from('memories')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('Erreur enrichissement:', updateError);
      return res.status(500).json({ error: 'Erreur lors de l\'enrichissement' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: `/api/v1/memories/${id}/enrich`,
        method: 'POST',
        user_id: existingMemory.user_id,
        organization_id: req.organizationId
      });

    res.json({
      success: true,
      memory: updatedMemory,
      message: 'Souvenir enrichi avec succès'
    });

  } catch (error) {
    console.error('Erreur API enrichissement:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 3. Récupérer les souvenirs d'un utilisateur
app.get('/api/v1/memories', authenticateApiKey, async (req, res) => {
  try {
    const { 
      user_id, 
      date_from, 
      date_to, 
      emotion, 
      weather, 
      limit = 50, 
      offset = 0 
    } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: 'user_id requis' });
    }

    let query = supabase
      .from('memories')
      .select('*')
      .eq('user_id', user_id)
      .eq('organization_id', req.organizationId)
      .order('date', { ascending: false })
      .range(offset, offset + limit - 1);

    // Filtres optionnels
    if (date_from) query = query.gte('date', date_from);
    if (date_to) query = query.lte('date', date_to);
    if (emotion) query = query.eq('emotion', emotion);
    if (weather) query = query.eq('weather', weather);

    const { data: memories, error } = await query;

    if (error) {
      console.error('Erreur récupération souvenirs:', error);
      return res.status(500).json({ error: 'Erreur lors de la récupération' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: '/api/v1/memories',
        method: 'GET',
        user_id,
        organization_id: req.organizationId
      });

    res.json({
      success: true,
      memories,
      count: memories.length,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    });

  } catch (error) {
    console.error('Erreur API récupération souvenirs:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 4. Récupérer un souvenir spécifique
app.get('/api/v1/memories/:id', authenticateApiKey, async (req, res) => {
  try {
    const { id } = req.params;

    const { data: memory, error } = await supabase
      .from('memories')
      .select('*')
      .eq('id', id)
      .eq('organization_id', req.organizationId)
      .single();

    if (error || !memory) {
      return res.status(404).json({ error: 'Souvenir non trouvé' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: `/api/v1/memories/${id}`,
        method: 'GET',
        user_id: memory.user_id,
        organization_id: req.organizationId
      });

    res.json({
      success: true,
      memory
    });

  } catch (error) {
    console.error('Erreur API récupération souvenir:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 5. Analytics pour un utilisateur
app.get('/api/v1/analytics/:user_id', authenticateApiKey, async (req, res) => {
  try {
    const { user_id } = req.params;
    const { date_from, date_to } = req.query;

    let query = supabase
      .from('memories')
      .select('*')
      .eq('user_id', user_id)
      .eq('organization_id', req.organizationId);

    if (date_from) query = query.gte('date', date_from);
    if (date_to) query = query.lte('date', date_to);

    const { data: memories, error } = await query;

    if (error) {
      console.error('Erreur analytics:', error);
      return res.status(500).json({ error: 'Erreur lors du calcul des analytics' });
    }

    // Calculer les analytics
    const analytics = {
      total_memories: memories.length,
      emotions: {},
      weather: {},
      average_mood: 0,
      mood_trend: [],
      activity_distribution: {},
      mental_health_summary: {}
    };

    let totalMood = 0;
    let moodCount = 0;

    memories.forEach(memory => {
      // Compter les émotions
      if (memory.emotion) {
        analytics.emotions[memory.emotion] = (analytics.emotions[memory.emotion] || 0) + 1;
      }

      // Compter la météo
      if (memory.weather) {
        analytics.weather[memory.weather] = (analytics.weather[memory.weather] || 0) + 1;
      }

      // Calculer l'humeur moyenne
      if (memory.mood_score) {
        totalMood += memory.mood_score;
        moodCount++;
      }

      // Compter les activités
      if (memory.activity) {
        analytics.activity_distribution[memory.activity] = (analytics.activity_distribution[memory.activity] || 0) + 1;
      }
    });

    if (moodCount > 0) {
      analytics.average_mood = totalMood / moodCount;
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: `/api/v1/analytics/${user_id}`,
        method: 'GET',
        user_id,
        organization_id: req.organizationId
      });

    res.json({
      success: true,
      analytics,
      period: {
        date_from,
        date_to
      }
    });

  } catch (error) {
    console.error('Erreur API analytics:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 6. Créer une notification
app.post('/api/v1/notifications', authenticateApiKey, async (req, res) => {
  try {
    const {
      user_id,
      type,
      title,
      message,
      scheduled_for,
      data
    } = req.body;

    if (!user_id || !type || !title || !message) {
      return res.status(400).json({ 
        error: 'Données manquantes', 
        required: ['user_id', 'type', 'title', 'message'] 
      });
    }

    const { data: notification, error } = await supabase
      .from('notifications')
      .insert({
        user_id,
        organization_id: req.organizationId,
        type,
        title,
        message,
        scheduled_for,
        data: data ? JSON.stringify(data) : null,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Erreur création notification:', error);
      return res.status(500).json({ error: 'Erreur lors de la création de la notification' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: '/api/v1/notifications',
        method: 'POST',
        user_id,
        organization_id: req.organizationId
      });

    res.status(201).json({
      success: true,
      notification,
      message: 'Notification créée avec succès'
    });

  } catch (error) {
    console.error('Erreur API notification:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 7. Partager un souvenir
app.post('/api/v1/memories/:id/share', authenticateApiKey, async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      shared_with_user_id, 
      permission_level = 'read',
      expires_at 
    } = req.body;

    if (!shared_with_user_id) {
      return res.status(400).json({ error: 'shared_with_user_id requis' });
    }

    // Vérifier que le souvenir existe
    const { data: memory, error: memoryError } = await supabase
      .from('memories')
      .select('*')
      .eq('id', id)
      .eq('organization_id', req.organizationId)
      .single();

    if (memoryError || !memory) {
      return res.status(404).json({ error: 'Souvenir non trouvé' });
    }

    // Créer le partage
    const { data: share, error } = await supabase
      .from('shared_memories')
      .insert({
        memory_id: id,
        shared_by_user_id: memory.user_id,
        shared_with_user_id,
        permission_level,
        expires_at,
        organization_id: req.organizationId
      })
      .select()
      .single();

    if (error) {
      console.error('Erreur partage:', error);
      return res.status(500).json({ error: 'Erreur lors du partage' });
    }

    // Log de l'utilisation API
    await supabase
      .from('api_usage_logs')
      .insert({
        api_key_id: req.apiKey.id,
        endpoint: `/api/v1/memories/${id}/share`,
        method: 'POST',
        user_id: memory.user_id,
        organization_id: req.organizationId
      });

    res.json({
      success: true,
      share,
      message: 'Souvenir partagé avec succès'
    });

  } catch (error) {
    console.error('Erreur API partage:', error);
    res.status(500).json({ error: 'Erreur serveur interne' });
  }
});

// 8. Endpoint de santé
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 9. Endpoint de documentation
app.get('/api/docs', (req, res) => {
  res.json({
    name: 'Memory Lane API',
    version: '1.0.0',
    description: 'API pour l\'enrichissement contextuel des souvenirs numériques',
    endpoints: {
      'POST /api/v1/memories': 'Créer un souvenir enrichi',
      'POST /api/v1/memories/:id/enrich': 'Enrichir un souvenir existant',
      'GET /api/v1/memories': 'Récupérer les souvenirs d\'un utilisateur',
      'GET /api/v1/memories/:id': 'Récupérer un souvenir spécifique',
      'GET /api/v1/analytics/:user_id': 'Analytics pour un utilisateur',
      'POST /api/v1/notifications': 'Créer une notification',
      'POST /api/v1/memories/:id/share': 'Partager un souvenir'
    },
    authentication: 'Requiert une clé API dans le header X-API-Key'
  });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur serveur:', err);
  res.status(500).json({ error: 'Erreur serveur interne' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Memory Lane API démarrée sur le port ${PORT}`);
  console.log(`📚 Documentation: http://localhost:${PORT}/api/docs`);
  console.log(`❤️  Santé: http://localhost:${PORT}/api/health`);
});

module.exports = app; 