import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Memory, Emotion, WeatherType } from '../types';
import SearchBar from './SearchBar';
import Analytics from './Analytics';
import ExportManager from './ExportManager';
import NotificationSystem from './NotificationSystem';
import SharingSystem from './SharingSystem';
import IntegrationManager from './IntegrationManager';
import IntegrationDataViewer from './IntegrationDataViewer';
import BillingSystem from './BillingSystem';
import SubscriptionGuard from './SubscriptionGuard';

const emptyMemory = {
  title: '',
  date: '',
  emotion: '',
  weather: '',
  description: '',
};

interface SearchFilters {
  text: string;
  emotion: string;
  weather: string;
  dateRange: {
    start: string;
    end: string;
  } | null;
  tags: string[];
}

const Dashboard = () => {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [filteredMemories, setFilteredMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<any>(emptyMemory);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  const [weatherTypes, setWeatherTypes] = useState<WeatherType[]>([]);
  const [currentView, setCurrentView] = useState<'memories' | 'analytics' | 'export' | 'notifications' | 'sharing' | 'integrations' | 'data' | 'billing'>('memories');
  const [currentUser, setCurrentUser] = useState<any>(null);

  const fetchMemories = async () => {
    setLoading(true);
    
    // Récupérer l'utilisateur connecté
    const { data: { user } } = await supabase.auth.getUser();
    setCurrentUser(user);
    
    if (user) {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });
      if (!error && data) {
        setMemories(data as Memory[]);
        setFilteredMemories(data as Memory[]);
      }
    }
    
    setLoading(false);
  };

  const fetchEmotionsAndWeather = async () => {
    // Charger les émotions
    const { data: emotionsData } = await supabase.from('emotions').select('*').order('name');
    if (emotionsData) setEmotions(emotionsData as Emotion[]);

    // Charger les types de météo
    const { data: weatherData } = await supabase.from('weather_types').select('*').order('name');
    if (weatherData) setWeatherTypes(weatherData as WeatherType[]);
  };

  useEffect(() => {
    fetchMemories();
    fetchEmotionsAndWeather();
  }, []);

  const handleSearch = (filters: SearchFilters) => {
    let filtered = [...memories];

    // Filtre par texte
    if (filters.text) {
      const searchTerm = filters.text.toLowerCase();
      filtered = filtered.filter(memory =>
        memory.title.toLowerCase().includes(searchTerm) ||
        (memory.description && memory.description.toLowerCase().includes(searchTerm))
      );
    }

    // Filtre par émotion
    if (filters.emotion) {
      filtered = filtered.filter(memory => memory.emotion === filters.emotion);
    }

    // Filtre par météo
    if (filters.weather) {
      filtered = filtered.filter(memory => memory.weather === filters.weather);
    }

    // Filtre par période
    if (filters.dateRange?.start || filters.dateRange?.end) {
      filtered = filtered.filter(memory => {
        const memoryDate = new Date(memory.date);
        const startDate = filters.dateRange?.start ? new Date(filters.dateRange.start) : null;
        const endDate = filters.dateRange?.end ? new Date(filters.dateRange.end) : null;

        if (startDate && endDate) {
          return memoryDate >= startDate && memoryDate <= endDate;
        } else if (startDate) {
          return memoryDate >= startDate;
        } else if (endDate) {
          return memoryDate <= endDate;
        }
        return true;
      });
    }

    // Filtre par tags (si implémenté)
    if (filters.tags.length > 0) {
      filtered = filtered.filter(memory => {
        if (!memory.tags) return false;
        return filters.tags.some(tag => memory.tags!.includes(tag));
      });
    }

    setFilteredMemories(filtered);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Récupérer l'utilisateur connecté
    const { data: { user } } = await supabase.auth.getUser();
    
    if (editingId) {
      const { error } = await supabase.from('memories').update(form).eq('id', editingId);
      if (error) setError(error.message);
    } else {
      // Ajouter le user_id lors de l'insertion
      const memoryData = {
        ...form,
        user_id: user?.id // Add user_id
      };
      const { error } = await supabase.from('memories').insert([memoryData]);
      if (error) setError(error.message);
    }
    setForm(emptyMemory);
    setEditingId(null);
    fetchMemories();
  };

  const handleEdit = (memory: Memory) => {
    setForm(memory);
    setEditingId(memory.id);
  };

  const handleDelete = async (id: string) => {
    await supabase.from('memories').delete().eq('id', id);
    fetchMemories();
  };

  const handleImport = async (importedMemories: Memory[]) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Préparer les souvenirs importés avec l'ID utilisateur
      const memoriesWithUserId = importedMemories.map(memory => ({
        ...memory,
        user_id: user.id,
        id: undefined // Supprimer l'ID pour créer de nouveaux enregistrements
      }));

      const { error } = await supabase.from('memories').insert(memoriesWithUserId);
      if (error) {
        setError('Erreur lors de l\'import: ' + error.message);
      } else {
        fetchMemories();
      }
    } catch (error) {
      setError('Erreur lors de l\'import des souvenirs');
    }
  };

  const handleMemoryEnriched = (memoryId: string, enrichedData: any) => {
    // Mettre à jour l'état local avec les données enrichies
    setMemories(prev => prev.map(memory => 
      memory.id === memoryId 
        ? { ...memory, external_sources: enrichedData }
        : memory
    ));
    setFilteredMemories(prev => prev.map(memory => 
      memory.id === memoryId 
        ? { ...memory, external_sources: enrichedData }
        : memory
    ));
  };

  const renderView = () => {
    switch (currentView) {
      case 'analytics':
        return (
          <SubscriptionGuard requiredPlan="premium">
            <Analytics 
              memories={memories}
              emotions={emotions}
              weatherTypes={weatherTypes}
            />
          </SubscriptionGuard>
        );
      case 'export':
        return (
          <SubscriptionGuard requiredPlan="premium">
            <ExportManager 
              memories={memories}
              onImport={handleImport}
            />
          </SubscriptionGuard>
        );
      case 'notifications':
        return (
          <SubscriptionGuard requiredPlan="premium">
            <NotificationSystem 
              memories={memories}
            />
          </SubscriptionGuard>
        );
      case 'sharing':
        return (
          <SubscriptionGuard requiredPlan="premium">
            <SharingSystem 
              memories={memories}
              currentUser={currentUser}
            />
          </SubscriptionGuard>
        );
      case 'integrations':
        return (
          <SubscriptionGuard requiredPlan="pro">
            <IntegrationManager 
              currentUser={currentUser}
              onMemoryEnriched={handleMemoryEnriched}
            />
          </SubscriptionGuard>
        );
      case 'data':
        return (
          <SubscriptionGuard requiredPlan="pro">
            <IntegrationDataViewer 
              currentUser={currentUser}
            />
          </SubscriptionGuard>
        );
      case 'billing':
        return <BillingSystem />;
      default:
        return (
          <div className="space-y-8">
            {/* Formulaire d'ajout/modification */}
            <SubscriptionGuard requiredPlan="free" featureName="l'ajout de souvenirs">
              <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  {editingId ? 'Modifier un souvenir' : 'Ajouter un nouveau souvenir'}
                </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    name="title" 
                    value={form.title} 
                    onChange={handleChange} 
                    placeholder="Titre du souvenir" 
                    className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-200" 
                    required 
                  />
                  <input 
                    name="date" 
                    value={form.date} 
                    onChange={handleChange} 
                    type="date"
                    className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-200" 
                    required 
                  />
                  <select 
                    name="emotion" 
                    value={form.emotion} 
                    onChange={handleChange} 
                    className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-200"
                  >
                    <option value="">Sélectionner une émotion</option>
                    {emotions.map((emotion) => (
                      <option key={emotion.id} value={emotion.name}>
                        {emotion.name}
                      </option>
                    ))}
                  </select>
                  <select 
                    name="weather" 
                    value={form.weather} 
                    onChange={handleChange} 
                    className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-200"
                  >
                    <option value="">Sélectionner une météo</option>
                    {weatherTypes.map((weather) => (
                      <option key={weather.id} value={weather.name}>
                        {weather.name}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea 
                  name="description" 
                  value={form.description} 
                  onChange={handleChange} 
                  placeholder="Description du souvenir" 
                  className="w-full px-4 py-2 rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-200" 
                  rows={3}
                />
                {error && <div className="text-red-500 text-sm">{error}</div>}
                <div className="flex gap-3">
                  <button 
                    type="submit" 
                    className="px-6 py-2 rounded bg-gradient-to-r from-purple-600 to-pink-500 hover:from-pink-500 hover:to-yellow-400 transition-all duration-300 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400 transform hover:scale-105"
                  >
                    {editingId ? 'Mettre à jour' : 'Ajouter'}
                  </button>
                  {editingId && (
                    <button 
                      type="button" 
                      onClick={() => { setForm(emptyMemory); setEditingId(null); }}
                      className="px-6 py-2 rounded bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold hover:bg-gray-400 dark:hover:bg-gray-600 transition-all duration-200"
                    >
                      Annuler
                    </button>
                  )}
                </div>
              </form>
            </div>
            </SubscriptionGuard>

            {/* Barre de recherche */}
            <SubscriptionGuard requiredPlan="free" featureName="la recherche de souvenirs">
              <SearchBar 
                onSearch={handleSearch}
                emotions={emotions}
                weatherTypes={weatherTypes}
              />
            </SubscriptionGuard>

            {/* Liste des souvenirs */}
            <SubscriptionGuard requiredPlan="free" featureName="l'affichage des souvenirs">
              <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Mes Souvenirs ({filteredMemories.length})
                </h3>
                {filteredMemories.length !== memories.length && (
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {filteredMemories.length} sur {memories.length} souvenirs
                  </span>
                )}
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Chargement de vos souvenirs...</p>
                </div>
              ) : filteredMemories.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-bounce">📝</div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {memories.length === 0 ? 'Aucun souvenir pour le moment' : 'Aucun souvenir trouvé'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {memories.length === 0 
                      ? 'Commencez par ajouter votre premier souvenir ci-dessus !' 
                      : 'Essayez de modifier vos critères de recherche.'
                    }
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredMemories.map((memory) => (
                    <div 
                      key={memory.id} 
                      className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-300 dark:border-pink-500/20 relative transition-all duration-300 hover:scale-105 hover:shadow-xl"
                    >
                      <h4 className="text-xl font-semibold mb-2 text-yellow-600 dark:text-yellow-300">
                        {memory.title}
                      </h4>
                      <p className="text-gray-800 dark:text-gray-300 mb-2">
                        {memory.date}
                      </p>
                      {memory.emotion && (
                        <p className="text-gray-700 dark:text-gray-400 text-sm mb-2">
                          Émotion : {memory.emotion}
                        </p>
                      )}
                      {memory.weather && (
                        <p className="text-gray-700 dark:text-gray-400 text-sm mb-2">
                          Météo : {memory.weather}
                        </p>
                      )}
                      <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                        {memory.description}
                      </p>
                      
                      {/* Indicateurs d'enrichissement */}
                      {memory.external_sources && memory.external_sources.length > 0 && (
                        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <h5 className="font-medium text-blue-800 dark:text-blue-300 mb-2">
                            🔗 Données enrichies
                          </h5>
                          <div className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
                            {memory.external_sources.some(source => source.source_type === 'calendar') && (
                              <div>📅 Événements calendrier</div>
                            )}
                            {memory.external_sources.some(source => source.source_type === 'health_app') && (
                              <div>❤️ Données de santé</div>
                            )}
                            {memory.external_sources.some(source => source.source_type === 'social_media') && (
                              <div>📱 Posts sociaux</div>
                            )}
                            {memory.external_sources.some(source => source.source_type === 'location_service') && (
                              <div>📍 Données de localisation</div>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex gap-2 absolute top-4 right-4">
                        <button 
                          onClick={() => handleEdit(memory)} 
                          className="px-3 py-1 rounded bg-purple-600 text-white text-xs hover:bg-pink-500 transition-all duration-200 transform hover:scale-110"
                        >
                          Éditer
                        </button>
                        <button 
                          onClick={() => handleDelete(memory.id)} 
                          className="px-3 py-1 rounded bg-red-600 text-white text-xs hover:bg-yellow-400 transition-all duration-200 transform hover:scale-110"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </SubscriptionGuard>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Navigation des vues */}
      <div className="flex flex-wrap gap-2 mb-6 pt-8">
        <button
          onClick={() => setCurrentView('memories')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'memories'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          📝 Souvenirs
        </button>
        <button
          onClick={() => setCurrentView('analytics')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'analytics'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          📊 Analytics
        </button>
        <button
          onClick={() => setCurrentView('export')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'export'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          📤 Export/Import
        </button>
        <button
          onClick={() => setCurrentView('notifications')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'notifications'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          🔔 Notifications
        </button>
        <button
          onClick={() => setCurrentView('sharing')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'sharing'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          👥 Partage
        </button>
        <button
          onClick={() => setCurrentView('integrations')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'integrations'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          🔗 Intégrations
        </button>
        <button
          onClick={() => setCurrentView('data')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'data'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          📊 Données
        </button>
        <button
          onClick={() => setCurrentView('billing')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentView === 'billing'
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          💳 Facturation
        </button>
      </div>

      {/* Contenu de la vue sélectionnée */}
      {renderView()}
    </div>
  );
};

export default Dashboard; 