import React, { useState, useEffect } from 'react';
import { FaCookieBite, FaCheck, FaTimes, FaCog } from 'react-icons/fa';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

interface CookieConsentProps {
  onPreferencesChange?: (preferences: CookiePreferences) => void;
}

const CookieConsent: React.FC<CookieConsentProps> = ({ onPreferencesChange }) => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  useEffect(() => {
    // Vérifier si les préférences de cookies sont déjà définies
    const savedPreferences = localStorage.getItem('cookiePreferences');
    if (!savedPreferences) {
      setShowBanner(true);
    } else {
      const preferences = JSON.parse(savedPreferences);
      setCookiePreferences(preferences);
    }
  }, []);

  const handleCookieChange = (type: keyof CookiePreferences, value: boolean) => {
    const newPreferences = {
      ...cookiePreferences,
      [type]: value
    };
    setCookiePreferences(newPreferences);
    
    if (onPreferencesChange) {
      onPreferencesChange(newPreferences);
    }
  };

  const acceptAll = () => {
    const allAccepted = {
      essential: true,
      analytics: true,
      marketing: true,
      preferences: true
    };
    setCookiePreferences(allAccepted);
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted));
    setShowBanner(false);
    setShowSettings(false);
    
    if (onPreferencesChange) {
      onPreferencesChange(allAccepted);
    }
  };

  const acceptSelected = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    setShowBanner(false);
    setShowSettings(false);
    
    if (onPreferencesChange) {
      onPreferencesChange(cookiePreferences);
    }
  };

  const rejectAll = () => {
    const allRejected = {
      essential: true, // Les cookies essentiels ne peuvent pas être refusés
      analytics: false,
      marketing: false,
      preferences: false
    };
    setCookiePreferences(allRejected);
    localStorage.setItem('cookiePreferences', JSON.stringify(allRejected));
    setShowBanner(false);
    setShowSettings(false);
    
    if (onPreferencesChange) {
      onPreferencesChange(allRejected);
    }
  };

  const cookieTypes = [
    {
      key: 'essential' as keyof CookiePreferences,
      title: 'Cookies essentiels',
      description: 'Nécessaires au fonctionnement du site. Ils ne peuvent pas être désactivés.',
      required: true,
      examples: ['Session de connexion', 'Sécurité', 'Préférences de base']
    },
    {
      key: 'analytics' as keyof CookiePreferences,
      title: 'Cookies analytiques',
      description: 'Nous aident à comprendre comment vous utilisez le site pour l\'améliorer.',
      required: false,
      examples: ['Statistiques de visite', 'Pages populaires', 'Temps de navigation']
    },
    {
      key: 'marketing' as keyof CookiePreferences,
      title: 'Cookies marketing',
      description: 'Utilisés pour vous proposer des contenus et publicités personnalisés.',
      required: false,
      examples: ['Publicités ciblées', 'Réseaux sociaux', 'Partage de contenu']
    },
    {
      key: 'preferences' as keyof CookiePreferences,
      title: 'Cookies de préférences',
      description: 'Mémorisent vos choix pour personnaliser votre expérience.',
      required: false,
      examples: ['Thème sombre/clair', 'Langue', 'Paramètres d\'affichage']
    }
  ];

  if (!showBanner && !showSettings) {
    return null;
  }

  return (
    <>
      {/* Bannière de consentement */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 z-50 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <FaCookieBite className="text-purple-500 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Gestion des cookies
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Nous utilisons des cookies pour améliorer votre expérience sur Memory Lane. 
                  Vous pouvez personnaliser vos préférences ou accepter tous les cookies.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => setShowSettings(true)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <FaCog className="inline mr-1" />
                  Personnaliser
                </button>
                <button
                  onClick={acceptAll}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <FaCheck className="inline mr-1" />
                  Accepter tout
                </button>
                <button
                  onClick={rejectAll}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <FaTimes className="inline mr-1" />
                  Refuser
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal des paramètres */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <FaCookieBite className="text-2xl text-purple-500 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Paramètres des cookies
                  </h2>
                </div>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              <div className="space-y-6 mb-6">
                {cookieTypes.map((type) => (
                  <div key={type.key} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {type.title}
                          </h3>
                          {type.required && (
                            <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full">
                              Requis
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {type.description}
                        </p>
                        <div className="text-xs text-gray-500">
                          <strong>Exemples :</strong> {type.examples.join(', ')}
                        </div>
                      </div>
                      <div className="ml-4">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cookiePreferences[type.key]}
                            onChange={(e) => handleCookieChange(type.key, e.target.checked)}
                            disabled={type.required}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={acceptAll}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <FaCheck className="mr-2" />
                  Accepter tous les cookies
                </button>
                <button
                  onClick={acceptSelected}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <FaCog className="mr-2" />
                  Accepter la sélection
                </button>
                <button
                  onClick={rejectAll}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <FaTimes className="mr-2" />
                  Refuser tout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent; 