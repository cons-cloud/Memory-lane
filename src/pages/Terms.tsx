import React from 'react';
import { FaFileContract, FaGavel, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import Footer from '../components/Footer';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Conditions d'utilisation
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Dernière mise à jour : 1er janvier 2025
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <div className="flex items-center mb-6">
            <FaFileContract className="text-3xl text-purple-500 mr-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Acceptation des conditions
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            En utilisant Memory Lane, vous acceptez d'être lié par ces conditions d'utilisation. 
            Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
          </p>
        </div>

        {/* Définitions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Définitions
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">"Service"</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Désigne l'application Memory Lane et tous ses services associés.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">"Utilisateur"</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Toute personne qui utilise ou accède au Service.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">"Contenu"</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Toutes les données, textes, images et informations que vous créez ou partagez via le Service.
              </p>
            </div>
          </div>
        </div>

        {/* Utilisation du service */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Utilisation du service
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Utilisation autorisée
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                <li>Utiliser le Service conformément à ces conditions</li>
                <li>Maintenir la sécurité de votre compte</li>
                <li>Respecter les droits d'autrui</li>
                <li>Respecter les lois applicables</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Utilisation interdite
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                <li>Utiliser le Service à des fins illégales</li>
                <li>Partager du contenu offensant ou inapproprié</li>
                <li>Tenter de pirater ou compromettre la sécurité</li>
                <li>Utiliser le Service pour spam ou harcèlement</li>
                <li>Violer les droits de propriété intellectuelle</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compte utilisateur */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Compte utilisateur
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaCheckCircle className="text-green-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Responsabilité</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Vous êtes responsable de maintenir la confidentialité de vos identifiants de connexion.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaExclamationTriangle className="text-yellow-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Sécurité</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Signalez immédiatement toute utilisation non autorisée de votre compte.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaGavel className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Suspension</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous pouvons suspendre ou fermer votre compte en cas de violation de ces conditions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contenu utilisateur */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Contenu utilisateur
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Propriété
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vous conservez la propriété de votre contenu. En utilisant le Service, vous nous accordez 
                une licence limitée pour héberger et afficher votre contenu.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Responsabilité
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vous êtes entièrement responsable du contenu que vous créez, partagez ou publiez via le Service.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Modération
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Nous nous réservons le droit de supprimer tout contenu qui viole ces conditions ou qui est 
                inapproprié, sans préavis.
              </p>
            </div>
          </div>
        </div>

        {/* Propriété intellectuelle */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Propriété intellectuelle
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Notre propriété</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Memory Lane et tous ses éléments (code, design, marques) sont la propriété de Memory Lane - Webconsulting.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Licence d'utilisation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Nous vous accordons une licence limitée, non exclusive et révocable pour utiliser le Service.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Restrictions</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vous ne pouvez pas copier, modifier, distribuer ou créer des œuvres dérivées sans autorisation.
              </p>
            </div>
          </div>
        </div>

        {/* Limitation de responsabilité */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Limitation de responsabilité
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaExclamationTriangle className="text-yellow-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Service "en l'état"</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Le Service est fourni "en l'état" sans garanties de quelque nature que ce soit.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaGavel className="text-blue-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Limitation</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Notre responsabilité est limitée aux dommages directs prouvés, dans la limite du montant 
                  payé pour le Service au cours des 12 derniers mois.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <FaCheckCircle className="text-green-500 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Exclusions</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Nous ne sommes pas responsables des dommages indirects, accessoires ou consécutifs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Résiliation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Résiliation
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Par l'utilisateur</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vous pouvez résilier votre compte à tout moment via les paramètres de votre compte.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Par Memory Lane</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Nous pouvons résilier votre compte en cas de violation de ces conditions, avec ou sans préavis.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Effets de la résiliation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                À la résiliation, votre accès au Service sera immédiatement suspendu et vos données 
                pourront être supprimées selon notre politique de rétention.
              </p>
            </div>
          </div>
        </div>

        {/* Modifications */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Modifications des conditions
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications 
            entrent en vigueur dès leur publication sur le Service.
          </p>
          
          <p className="text-gray-600 dark:text-gray-400">
            Votre utilisation continue du Service après publication des modifications constitue 
            votre acceptation des nouvelles conditions.
          </p>
        </div>

        {/* Droit applicable */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Droit applicable et juridiction
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Droit applicable</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ces conditions sont régies par le droit français.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Juridiction</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tout litige sera soumis à la compétence exclusive des tribunaux français.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Séparabilité</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Si une clause de ces conditions est jugée invalide, les autres clauses restent en vigueur.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Questions sur nos conditions ?</h3>
          <p className="text-purple-100 mb-6">
            Notre équipe juridique est disponible pour répondre à vos questions.
          </p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contactez-nous
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Terms; 