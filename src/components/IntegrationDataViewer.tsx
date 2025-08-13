import React, { useState, useEffect } from 'react';
import { FaInstagram, FaFacebook, FaTwitter, FaLinkedin, FaDownload, FaSync, FaEye, FaEyeSlash } from 'react-icons/fa';
import IntegrationService from '../services/integrationService';

interface IntegrationDataViewerProps {
  currentUser: any;
  className?: string;
}

interface SocialPost {
  id: string;
  type: 'photo' | 'post' | 'tweet';
  content: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
  timestamp: string;
  platform: string;
}

const IntegrationDataViewer: React.FC<IntegrationDataViewerProps> = ({ 
  currentUser, 
  className = '' 
}) => {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('');
  const [showMedia, setShowMedia] = useState(true);

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: FaInstagram, color: 'text-pink-500' },
    { id: 'facebook', name: 'Facebook', icon: FaFacebook, color: 'text-blue-600' },
    { id: 'twitter', name: 'Twitter', icon: FaTwitter, color: 'text-blue-400' },
    { id: 'linkedin', name: 'LinkedIn', icon: FaLinkedin, color: 'text-blue-700' }
  ];

  const fetchPosts = async (platform: string) => {
    if (!currentUser) return;

    setLoading(true);
    try {
      // Récupérer l'intégration pour cette plateforme
      const integrations = await IntegrationService.getUserIntegrations(currentUser.id);
      const integration = integrations.find(i => i.provider === platform);

      if (!integration) {
        console.error(`Aucune intégration trouvée pour ${platform}`);
        return;
      }

      // Récupérer les posts récents
      const recentPosts = await IntegrationService.getRecentPosts(platform, integration.access_token, 20);
      setPosts(recentPosts);
      setSelectedPlatform(platform);
    } catch (error) {
      console.error(`Erreur lors de la récupération des posts ${platform}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPlatformIcon = (platform: string) => {
    const platformConfig = platforms.find(p => p.id === platform);
    if (platformConfig) {
      const Icon = platformConfig.icon;
      return <Icon className={`text-sm ${platformConfig.color}`} />;
    }
    return null;
  };

  const downloadPosts = () => {
    const dataStr = JSON.stringify(posts, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `posts_${selectedPlatform}_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg ${className}`}>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <FaEye className="text-2xl text-purple-500 mr-3" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Données des intégrations
          </h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowMedia(!showMedia)}
            className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {showMedia ? <FaEyeSlash className="mr-1" /> : <FaEye className="mr-1" />}
            {showMedia ? 'Masquer' : 'Afficher'} médias
          </button>
          
          {posts.length > 0 && (
            <button
              onClick={downloadPosts}
              className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              <FaDownload className="mr-1" />
              Exporter
            </button>
          )}
        </div>
      </div>

      {/* Sélection de plateforme */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
          Sélectionner une plateforme
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {platforms.map(platform => {
            const Icon = platform.icon;
            return (
              <button
                key={platform.id}
                onClick={() => fetchPosts(platform.id)}
                disabled={loading}
                className={`p-3 rounded-lg border transition-all duration-200 flex items-center justify-center space-x-2 ${
                  selectedPlatform === platform.id
                    ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700'
                    : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                } disabled:opacity-50`}
              >
                <Icon className={`text-xl ${platform.color}`} />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {platform.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenu */}
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            Chargement des données...
          </p>
        </div>
      )}

      {!loading && posts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {posts.length} posts récupérés de {selectedPlatform}
            </h4>
            <button
              onClick={() => fetchPosts(selectedPlatform)}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              <FaSync className="mr-1" />
              Actualiser
            </button>
          </div>

          <div className="grid gap-4">
            {posts.map((post, index) => (
              <div
                key={`${post.platform}-${post.id}-${index}`}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getPlatformIcon(post.platform)}
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(post.timestamp)}
                    </span>
                  </div>
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                    {post.type}
                  </span>
                </div>

                {post.content && (
                  <p className="text-gray-800 dark:text-gray-200 mb-3 line-clamp-3">
                    {post.content}
                  </p>
                )}

                {showMedia && post.mediaUrl && (
                  <div className="mb-3">
                    <img
                      src={post.mediaUrl}
                      alt="Media"
                      className="w-full h-48 object-cover rounded-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                {post.permalink && (
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    Voir l'original →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && posts.length === 0 && selectedPlatform && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaEye className="text-2xl text-gray-400" />
          </div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Aucune donnée trouvée
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Aucun post récent trouvé pour {selectedPlatform}. 
            Vérifiez que l'intégration est active et que vous avez des publications récentes.
          </p>
        </div>
      )}

      {!loading && !selectedPlatform && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaEye className="text-2xl text-purple-500" />
          </div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Sélectionnez une plateforme
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Choisissez une plateforme ci-dessus pour afficher vos données récupérées.
          </p>
        </div>
      )}
    </div>
  );
};

export default IntegrationDataViewer; 