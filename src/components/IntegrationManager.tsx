import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Integration } from '../types';
import { FaCog, FaSync, FaCheck, FaTimes, FaLink, FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaApple, FaGoogle } from 'react-icons/fa';
import IntegrationService from '../services/integrationService';

interface IntegrationManagerProps {
  currentUser: any;
  onMemoryEnriched?: (memoryId: string, enrichedData: any) => void;
  className?: string;
}

const IntegrationManager: React.FC<IntegrationManagerProps> = ({ 
  currentUser, 
  onMemoryEnriched,
  className = '' 
}) => {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({
    shareHealthData: false,
    shareLocationData: true,
    shareSocialData: false,
    enableAutoSync: true,
    enableNotifications: true
  });

  const availableProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: FaGoogle,
      color: 'text-red-500',
      description: 'Calendar, Drive, Photos, Fit',
      permissions: ['calendar', 'location', 'health', 'photos']
    },
    {
      id: 'apple',
      name: 'Apple Health',
      icon: FaApple,
      color: 'text-gray-800 dark:text-white',
      description: 'Health data, Activity, Sleep',
      permissions: ['health', 'activity', 'sleep', 'heart_rate']
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: FaFacebook,
      color: 'text-blue-600',
      description: 'Posts, Events, Friends',
      permissions: ['posts', 'events', 'friends', 'location']
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: FaInstagram,
      color: 'text-pink-500',
      description: 'Posts, Stories, Location',
      permissions: ['posts', 'stories', 'location', 'hashtags']
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: FaTwitter,
      color: 'text-blue-400',
      description: 'Tweets, Location, Sentiment',
      permissions: ['tweets', 'location', 'sentiment', 'hashtags']
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: FaLinkedin,
      color: 'text-blue-700',
      description: 'Professional activity',
      permissions: ['posts', 'network', 'activity']
    }
  ];

  const fetchIntegrations = async () => {
    if (!currentUser) return;
    
    try {
      const integrations = await IntegrationService.getUserIntegrations(currentUser.id);
      setIntegrations(integrations as Integration[]);
    } catch (error) {
      console.error('Erreur lors de la récupération des intégrations:', error);
    }
  };

  useEffect(() => {
    fetchIntegrations();
  }, [currentUser]);

  const connectIntegration = async (provider: string) => {
    setLoading(true);
    
    try {
      // Rediriger vers l'URL d'autorisation OAuth
      const authUrl = IntegrationService.getAuthUrl(provider);
      window.location.href = authUrl;
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      setLoading(false);
    }
  };

  const disconnectIntegration = async (integrationId: string) => {
    try {
      await IntegrationService.deactivateIntegration(integrationId);
      setIntegrations(integrations.map(i => 
        i.id === integrationId ? { ...i, is_active: false } : i
      ));
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const getIntegrationStatus = (provider: string) => {
    const integration = integrations.find(i => i.provider === provider);
    return integration?.is_active || false;
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg ${className}`}>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <FaCog className="text-2xl text-pink-500 mr-3" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Gestionnaire d'intégrations
          </h3>
        </div>
        
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="px-3 py-1 text-sm bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
        >
          {showSettings ? 'Fermer' : 'Paramètres'}
        </button>
      </div>

      {/* Paramètres de confidentialité */}
      {showSettings && (
        <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <FaLink className="mr-2 text-blue-500" />
            Paramètres de confidentialité
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={privacySettings.shareHealthData}
                onChange={(e) => setPrivacySettings({...privacySettings, shareHealthData: e.target.checked})}
                className="mr-2"
              />
              <span className="text-gray-700 dark:text-gray-300">Partager les données de santé</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={privacySettings.shareLocationData}
                onChange={(e) => setPrivacySettings({...privacySettings, shareLocationData: e.target.checked})}
                className="mr-2"
              />
              <span className="text-gray-700 dark:text-gray-300">Partager les données de localisation</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={privacySettings.shareSocialData}
                onChange={(e) => setPrivacySettings({...privacySettings, shareSocialData: e.target.checked})}
                className="mr-2"
              />
              <span className="text-gray-700 dark:text-gray-300">Partager les données sociales</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={privacySettings.enableAutoSync}
                onChange={(e) => setPrivacySettings({...privacySettings, enableAutoSync: e.target.checked})}
                className="mr-2"
              />
              <span className="text-gray-700 dark:text-gray-300">Synchronisation automatique</span>
            </label>
          </div>
        </div>
      )}

      {/* Intégrations disponibles */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
          Intégrations disponibles
        </h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          {availableProviders.map(provider => {
            const isConnected = getIntegrationStatus(provider.id);
            const Icon = provider.icon;
            
            return (
              <div
                key={provider.id}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  isConnected
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon className={`text-xl ${provider.color}`} />
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-white">
                        {provider.name}
                      </h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {provider.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {isConnected ? (
                      <>
                        <span className="text-green-600 dark:text-green-400 text-sm">
                          <FaCheck className="inline mr-1" />
                          Connecté
                        </span>
                        <button
                          onClick={() => disconnectIntegration(integrations.find(i => i.provider === provider.id)?.id || '')}
                          className="p-1 text-red-400 hover:text-red-600 dark:hover:text-red-300"
                          title="Déconnecter"
                        >
                          <FaTimes size={14} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => connectIntegration(provider.id)}
                        disabled={loading}
                        className="px-3 py-1 text-sm bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors disabled:opacity-50"
                      >
                        {loading ? 'Connexion...' : 'Connecter'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions d'enrichissement */}
      {integrations.filter(i => i.is_active).length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-3">
            🔄 Enrichissement automatique
          </h4>
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-4">
            Les souvenirs sont automatiquement enrichis avec les données de vos intégrations connectées.
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => {
                // Enrichir tous les souvenirs
                console.log('Enrichissement en cours...');
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
            >
              <FaSync className="inline mr-2" />
              Enrichir maintenant
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-sm"
            >
              <FaCog className="inline mr-2" />
              Configurer
            </button>
          </div>
        </div>
      )}

      {/* Statistiques d'intégration */}
      {integrations.length > 0 && (
        <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
            Statistiques d'intégration
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Intégrations actives :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {integrations.filter(i => i.is_active).length}
              </span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Dernière sync :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {integrations.length > 0 ? 'Il y a 2h' : 'Jamais'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntegrationManager; 