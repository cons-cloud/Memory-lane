import React, { useState, useEffect } from 'react';
import { FaCookieBite, FaCheck, FaTimes, FaCog, FaInfoCircle, FaShieldAlt } from 'react-icons/fa';
import Footer from '../components/Footer';

const Cookies: React.FC = () => {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const savedPreferences = localStorage.getItem('cookiePreferences');
    if (savedPreferences) {
      setCookiePreferences(JSON.parse(savedPreferences));
      setShowBanner(false);
    }
  }, []);

  const handleCookieChange = (type: string, value: boolean) => {
    const newPreferences = {
      ...cookiePreferences,
      [type]: value
    };
    setCookiePreferences(newPreferences);
    localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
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
  };

  const acceptSelected = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    setShowBanner(false);
  };

  const cookieTypes = [
    {
      key: 'essential',
      title: 'Cookies essentiels',
      description: 'Nécessaires au fonctionnement du site. Ils ne peuvent pas être désactivés.',
      required: true,
      examples: ['Session de connexion', 'Sécurité', 'Préférences de base']
    },
    {
      key: 'analytics',
      title: 'Cookies analytiques',
      description: 'Nous aident à comprendre comment vous utilisez le site pour l\'améliorer.',
      required: false,
      examples: ['Statistiques de visite', 'Pages populaires', 'Temps de navigation']
    },
    {
      key: 'marketing',
      title: 'Cookies marketing',
      description: 'Utilisés pour vous proposer des contenus et publicités personnalisés.',
      required: false,
      examples: ['Publicités ciblées', 'Réseaux sociaux', 'Partage de contenu']
    },
    {
      key: 'preferences',
      title: 'Cookies de préférences',
      description: 'Mémorisent vos choix pour personnaliser votre expérience.',
      required: false,
      examples: ['Thème sombre/clair', 'Langue', 'Paramètres d\'affichage']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Politique des cookies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Gérez vos préférences de cookies et votre vie privée
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <div className="flex items-center mb-6">
            <FaCookieBite className="text-3xl text-purple-500 mr-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Qu'est-ce qu'un cookie ?
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Un cookie est un petit fichier texte stocké sur votre appareil lorsque vous visitez un site web. 
            Il permet au site de mémoriser vos actions et préférences pour améliorer votre expérience.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Nous utilisons des cookies pour rendre Memory Lane plus fonctionnel, sécurisé et personnalisé.
          </p>
        </div>

        {/* Gestionnaire de cookies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Gérer vos préférences
          </h2>
          
          <div className="space-y-6">
            {cookieTypes.map((type) => (
              <div key={type.key} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {type.title}
                      </h3>
                      {type.required && (
                        <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                          Requis
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {type.description}
                    </p>
                    <div className="text-sm text-gray-500">
                      <strong>Exemples :</strong> {type.examples.join(', ')}
                    </div>
                  </div>
                  <div className="ml-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cookiePreferences[type.key as keyof typeof cookiePreferences]}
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

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={acceptAll}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <FaCheck className="inline mr-2" />
              Accepter tous les cookies
            </button>
            <button
              onClick={acceptSelected}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <FaCog className="inline mr-2" />
              Accepter la sélection
            </button>
          </div>
        </div>

        {/* Types de cookies détaillés */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Types de cookies utilisés
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Cookies de session
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Temporaires, supprimés à la fermeture du navigateur.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Authentification</li>
                <li>• Panier d'achat</li>
                <li>• Données de session</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Cookies persistants
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Restent sur votre appareil jusqu'à expiration.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Préférences utilisateur</li>
                <li>• Analytics</li>
                <li>• Publicités</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cookies tiers */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Cookies tiers
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaInfoCircle className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Google Analytics</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Utilisé pour analyser l'utilisation du site et améliorer nos services.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaInfoCircle className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Réseaux sociaux</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Boutons de partage et intégrations sociales (Facebook, Twitter, etc.).
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaInfoCircle className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Services de paiement</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Stripe, PayPal et autres processeurs de paiement pour les transactions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Gestion des cookies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Comment gérer vos cookies
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Via votre navigateur
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Chrome : Paramètres → Confidentialité</li>
                <li>• Firefox : Options → Vie privée</li>
                <li>• Safari : Préférences → Confidentialité</li>
                <li>• Edge : Paramètres → Cookies</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Via notre interface
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Modifier vos préférences ci-dessus</li>
                <li>• Supprimer tous les cookies</li>
                <li>• Exporter vos données</li>
                <li>• Désactiver le tracking</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Impact de la désactivation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Impact de la désactivation
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaShieldAlt className="text-green-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Cookies essentiels</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Ne peuvent pas être désactivés. Le site ne fonctionnerait pas sans eux.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaInfoCircle className="text-yellow-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Cookies analytiques</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Désactiver peut limiter notre capacité à améliorer le service.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaCookieBite className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Cookies marketing</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Désactiver peut réduire la pertinence des publicités.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mise à jour */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Mise à jour de cette politique
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Cette politique peut être mise à jour pour refléter les changements dans nos pratiques 
            ou pour des raisons légales. Nous vous informerons de toute modification importante.
          </p>
          
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Dernière mise à jour :</strong> 1er janvier 2025
          </p>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Questions sur les cookies ?</h3>
          <p className="text-purple-100 mb-6">
            Notre équipe est disponible pour répondre à vos questions sur notre utilisation des cookies.
          </p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contactez-nous
          </button>
        </div>
      </div>
      <Footer />

      {/* Bannière de cookies */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 z-50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between">
            <div className="flex-1 mb-4 sm:mb-0">
              <p className="text-gray-600 dark:text-gray-400">
                Nous utilisons des cookies pour améliorer votre expérience. 
                <button className="text-purple-500 hover:text-purple-600 ml-1">
                  En savoir plus
                </button>
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={acceptAll}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Accepter tout
              </button>
              <button
                onClick={() => setShowBanner(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                <FaTimes className="inline mr-1" />
                Refuser
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cookies; 