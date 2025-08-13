import React from 'react';
import { FaShieldAlt, FaEye, FaLock, FaUserCheck, FaDownload, FaTrash } from 'react-icons/fa';
import Footer from '../components/Footer';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Politique de confidentialité
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Dernière mise à jour : 1er janvier 2025
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <div className="flex items-center mb-6">
            <FaShieldAlt className="text-3xl text-purple-500 mr-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Notre engagement
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Chez Memory Lane - Webconsulting, nous nous engageons à protéger votre vie privée et vos données personnelles. 
            Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Nous respectons le Règlement Général sur la Protection des Données (RGPD) et les lois françaises sur la protection des données.
          </p>
        </div>

        {/* Données collectées */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <div className="flex items-center mb-6">
            <FaEye className="text-3xl text-blue-500 mr-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Données que nous collectons
            </h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Informations que vous nous fournissez
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                <li>Informations de compte (nom, email, mot de passe)</li>
                <li>Souvenirs et contenus que vous créez</li>
                <li>Métadonnées (date, heure, localisation)</li>
                <li>Préférences et paramètres</li>
                <li>Communications avec notre support</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Données collectées automatiquement
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                <li>Adresse IP et informations de localisation</li>
                <li>Données de navigation et d'utilisation</li>
                <li>Informations sur l'appareil et le navigateur</li>
                <li>Cookies et technologies similaires</li>
                <li>Données de performance et d'erreurs</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Utilisation des données */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Comment nous utilisons vos données
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Services principaux
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Fournir et améliorer nos services</li>
                <li>• Personnaliser votre expérience</li>
                <li>• Gérer votre compte et authentification</li>
                <li>• Traiter vos paiements</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Communication et support
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Répondre à vos demandes</li>
                <li>• Envoyer des notifications importantes</li>
                <li>• Fournir un support technique</li>
                <li>• Communiquer les mises à jour</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Partage des données */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Partage de vos données
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Nous ne vendons jamais vos données personnelles. Nous ne partageons vos informations que dans les cas suivants :
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaUserCheck className="text-green-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Avec votre consentement</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous partageons vos données uniquement avec votre permission explicite.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaLock className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Prestataires de services</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous utilisons des services tiers de confiance pour l'hébergement, l'analyse et le support.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaShieldAlt className="text-purple-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Obligations légales</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous pouvons partager des données si requis par la loi ou pour protéger nos droits.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vos droits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Vos droits
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <FaEye className="text-blue-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit d'accès</span>
              </div>
              <div className="flex items-center">
                <FaDownload className="text-green-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit de portabilité</span>
              </div>
              <div className="flex items-center">
                <FaUserCheck className="text-purple-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit de rectification</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <FaTrash className="text-red-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit à l'effacement</span>
              </div>
              <div className="flex items-center">
                <FaLock className="text-orange-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit à la limitation</span>
              </div>
              <div className="flex items-center">
                <FaShieldAlt className="text-indigo-500 mr-3" />
                <span className="text-gray-900 dark:text-white font-medium">Droit d'opposition</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">
              Pour exercer vos droits, contactez-nous à <span className="font-medium">privacy@memorylane.com</span>
            </p>
          </div>
        </div>

        {/* Sécurité */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Sécurité des données
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaLock className="text-green-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Chiffrement</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Toutes vos données sont chiffrées en transit et au repos avec des algorithmes de cryptage de niveau militaire.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaShieldAlt className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Accès sécurisé</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  L'accès aux données est strictement contrôlé et limité aux employés autorisés.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaEye className="text-purple-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Surveillance continue</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous surveillons en permanence nos systèmes pour détecter et prévenir les menaces.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Cookies et technologies similaires
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Nous utilisons des cookies et des technologies similaires pour améliorer votre expérience, analyser l'utilisation 
            et personnaliser le contenu. Vous pouvez contrôler l'utilisation des cookies dans les paramètres de votre navigateur.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Cookies essentiels</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Nécessaires au fonctionnement du site
              </p>
            </div>
            <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Cookies analytiques</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Pour analyser l'utilisation et améliorer nos services
              </p>
            </div>
            <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Cookies de préférences</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Pour mémoriser vos choix et personnaliser l'expérience
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Questions sur la confidentialité ?</h3>
          <p className="text-purple-100 mb-6">
            Notre équipe est là pour répondre à toutes vos questions sur la protection de vos données.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contactez-nous
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Télécharger mes données
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy; 