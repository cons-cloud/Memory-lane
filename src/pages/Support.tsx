import React from 'react';
import { FaQuestionCircle, FaSearch, FaBook, FaVideo, FaComments, FaEnvelope } from 'react-icons/fa';
import Footer from '../components/Footer';

const Support: React.FC = () => {
  const faqs = [
    {
      question: "Comment créer mon premier souvenir ?",
      answer: "Cliquez sur 'Ajouter un souvenir' dans votre dashboard. Remplissez le titre, la description, et ajoutez des émotions et du contexte météo si vous le souhaitez."
    },
    {
      question: "Comment intégrer mes réseaux sociaux ?",
      answer: "Allez dans 'Intégrations' dans le menu. Connectez-vous à vos comptes Instagram, Facebook ou autres réseaux pour importer automatiquement vos photos."
    },
    {
      question: "Mes données sont-elles sécurisées ?",
      answer: "Absolument. Nous utilisons un chiffrement de bout en bout et respectons le RGPD. Vos souvenirs sont privés par défaut."
    },
    {
      question: "Comment partager un souvenir ?",
      answer: "Ouvrez un souvenir et cliquez sur 'Partager'. Vous pouvez choisir qui peut voir le souvenir et pour combien de temps."
    },
    {
      question: "Comment analyser mes tendances émotionnelles ?",
      answer: "Rendez-vous dans la section 'Analytics' pour voir vos statistiques émotionnelles, vos patterns de vie et vos souvenirs les plus populaires."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Centre d'aide
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Trouvez rapidement l'aide dont vous avez besoin
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans l'aide..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Sections principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Guide de démarrage */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <FaBook className="text-2xl text-purple-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Guide de démarrage</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Apprenez les bases de Memory Lane en quelques minutes
            </p>
            <button className="text-purple-500 hover:text-purple-600 font-medium">
              Commencer le guide →
            </button>
          </div>

          {/* Tutoriels vidéo */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <FaVideo className="text-2xl text-green-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Tutoriels vidéo</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Regardez nos tutoriels pour maîtriser toutes les fonctionnalités
            </p>
            <button className="text-green-500 hover:text-green-600 font-medium">
              Voir les vidéos →
            </button>
          </div>

          {/* Contact support */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <FaComments className="text-2xl text-blue-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Contact support</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Notre équipe est là pour vous aider 24h/24
            </p>
            <button className="text-blue-500 hover:text-blue-600 font-medium">
              Contacter le support →
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
          <div className="flex items-center mb-6">
            <FaQuestionCircle className="text-2xl text-orange-500 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Questions fréquentes</h2>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact direct */}
        <div className="mt-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Besoin d'aide supplémentaire ?</h3>
          <p className="text-purple-100 mb-6">
            Notre équipe d'experts est disponible pour vous accompagner
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              <FaEnvelope className="inline mr-2" />
              Envoyer un email
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Chat en direct
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Support; 