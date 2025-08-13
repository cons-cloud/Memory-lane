import React, { useState } from 'react';
import { FaCode, FaKey, FaBook, FaDownload, FaPlay } from 'react-icons/fa';
import Footer from '../components/Footer';

const ApiDocumentation: React.FC = () => {
  const [activeTab, setActiveTab] = useState('authentication');

  const endpoints = [
    {
      method: 'GET',
      path: '/api/memories',
      description: 'Récupérer tous les souvenirs',
      auth: 'Bearer Token'
    },
    {
      method: 'POST',
      path: '/api/memories',
      description: 'Créer un nouveau souvenir',
      auth: 'Bearer Token'
    },
    {
      method: 'GET',
      path: '/api/memories/{id}',
      description: 'Récupérer un souvenir spécifique',
      auth: 'Bearer Token'
    },
    {
      method: 'PUT',
      path: '/api/memories/{id}',
      description: 'Mettre à jour un souvenir',
      auth: 'Bearer Token'
    },
    {
      method: 'DELETE',
      path: '/api/memories/{id}',
      description: 'Supprimer un souvenir',
      auth: 'Bearer Token'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Documentation API
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Intégrez Memory Lane dans vos applications
          </p>
        </div>

        {/* Navigation des onglets */}
        <div className="flex flex-wrap justify-center mb-8">
          {[
            { id: 'authentication', label: 'Authentification', icon: FaKey },
            { id: 'endpoints', label: 'Endpoints', icon: FaCode },
            { id: 'examples', label: 'Exemples', icon: FaBook },
            { id: 'sdk', label: 'SDK', icon: FaDownload }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 mx-2 mb-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-purple-500 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Contenu des onglets */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
          {activeTab === 'authentication' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Authentification
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                L'API Memory Lane utilise l'authentification Bearer Token. Vous devez inclure votre token d'API dans l'en-tête Authorization de toutes vos requêtes.
              </p>
              
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">En-tête d'authentification</h3>
                <code className="text-sm text-gray-800 dark:text-gray-200">
                  Authorization: Bearer YOUR_API_TOKEN
                </code>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Obtenir votre token
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>Connectez-vous à votre compte Memory Lane</li>
                    <li>Allez dans Paramètres → API</li>
                    <li>Générez une nouvelle clé API</li>
                    <li>Copiez le token généré</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Exemple de requête
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      curl -H "Authorization: Bearer YOUR_TOKEN" \<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;https://api.memorylane.com/v1/memories
                    </code>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'endpoints' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Endpoints API
              </h2>
              
              <div className="space-y-4">
                {endpoints.map((endpoint, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                          endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                          endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {endpoint.method}
                        </span>
                        <code className="ml-4 text-gray-900 dark:text-white font-mono">
                          {endpoint.path}
                        </code>
                      </div>
                      <span className="text-sm text-gray-500">{endpoint.auth}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{endpoint.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'examples' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Exemples de code
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    JavaScript/Node.js
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
                      <code>
{`const response = await fetch('https://api.memorylane.com/v1/memories', {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json'
  }
});

const memories = await response.json();`}
                      </code>
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Python
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
                      <code>
{`import requests

headers = {
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json'
}

response = requests.get(
    'https://api.memorylane.com/v1/memories',
    headers=headers
)

memories = response.json()`}
                      </code>
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    PHP
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
                      <code>
{`$headers = [
    'Authorization: Bearer YOUR_TOKEN',
    'Content-Type: application/json'
];

$response = file_get_contents(
    'https://api.memorylane.com/v1/memories',
    false,
    stream_context_create(['http' => ['header' => $headers]])
);

$memories = json_decode($response);`}
                      </code>
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    cURL
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
                      <code>
{`curl -X GET \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  https://api.memorylane.com/v1/memories`}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sdk' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                SDK et bibliothèques
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    SDK JavaScript
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    SDK officiel pour Node.js et navigateur
                  </p>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      npm install @memorylane/sdk
                    </code>
                  </div>
                  <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium">
                    <FaDownload className="inline mr-2" />
                    Télécharger
                  </button>
                </div>

                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    SDK Python
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    SDK officiel pour Python 3.7+
                  </p>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      pip install memorylane-sdk
                    </code>
                  </div>
                  <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium">
                    <FaDownload className="inline mr-2" />
                    Télécharger
                  </button>
                </div>

                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    SDK PHP
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    SDK officiel pour PHP 7.4+
                  </p>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      composer require memorylane/sdk
                    </code>
                  </div>
                  <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium">
                    <FaDownload className="inline mr-2" />
                    Télécharger
                  </button>
                </div>

                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Postman Collection
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Collection Postman pour tester l'API
                  </p>
                  <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium">
                    <FaPlay className="inline mr-2" />
                    Importer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ApiDocumentation; 