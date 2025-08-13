import React, { useState } from 'react';
import { FaCheck, FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import Footer from '../components/Footer';

const Status: React.FC = () => {
  const [services] = useState([
    {
      name: 'API principale',
      status: 'operational',
      uptime: '99.9%',
      responseTime: '45ms',
      lastIncident: null
    },
    {
      name: 'Base de données',
      status: 'operational',
      uptime: '99.95%',
      responseTime: '12ms',
      lastIncident: null
    },
    {
      name: 'Authentification',
      status: 'operational',
      uptime: '99.8%',
      responseTime: '23ms',
      lastIncident: null
    },
    {
      name: 'Intégrations API',
      status: 'operational',
      uptime: '99.7%',
      responseTime: '67ms',
      lastIncident: null
    },
    {
      name: 'CDN',
      status: 'operational',
      uptime: '99.99%',
      responseTime: '8ms',
      lastIncident: null
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <FaCheck className="text-green-500" />;
      case 'degraded':
        return <FaExclamationTriangle className="text-yellow-500" />;
      case 'outage':
        return <FaTimes className="text-red-500" />;
      default:
        return <FaCheck className="text-green-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-400';
      case 'degraded':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-400';
      case 'outage':
        return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-400';
      default:
        return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Statut des services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Surveillez la santé de nos services en temps réel
          </p>
        </div>

        {/* Statut global */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Statut global
            </h2>
            <div className="flex items-center">
              <FaCheck className="text-2xl text-green-500 mr-2" />
              <span className="text-green-600 dark:text-green-400 font-semibold">
                Tous les systèmes opérationnels
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">99.9%</div>
              <div className="text-gray-600 dark:text-gray-400">Uptime global</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">45ms</div>
              <div className="text-gray-600 dark:text-gray-400">Temps de réponse moyen</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">0</div>
              <div className="text-gray-600 dark:text-gray-400">Incidents actifs</div>
            </div>
          </div>
        </div>

        {/* Services individuels */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Services
          </h2>
          
          <div className="space-y-4">
            {services.map((service, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    {getStatusIcon(service.status)}
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white ml-3">
                      {service.name}
                    </h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(service.status)}`}>
                    {service.status === 'operational' ? 'Opérationnel' : 
                     service.status === 'degraded' ? 'Dégradé' : 'Panne'}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Uptime:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">{service.uptime}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Temps de réponse:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">{service.responseTime}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Dernier incident:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {service.lastIncident || 'Aucun'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historique des incidents */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Historique des incidents
          </h2>
          
          <div className="text-center py-8">
            <FaCheck className="text-4xl text-green-500 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Aucun incident récent. Tous nos services fonctionnent normalement.
            </p>
          </div>
        </div>

        {/* Métriques de performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Métriques de performance
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Requêtes par minute</span>
                <span className="font-semibold text-gray-900 dark:text-white">1,247</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Utilisateurs actifs</span>
                <span className="font-semibold text-gray-900 dark:text-white">892</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Souvenirs créés aujourd'hui</span>
                <span className="font-semibold text-gray-900 dark:text-white">156</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Taux d'erreur</span>
                <span className="font-semibold text-green-600 dark:text-green-400">0.01%</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Zones géographiques
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Europe</span>
                <span className="font-semibold text-green-600 dark:text-green-400">Opérationnel</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Amérique du Nord</span>
                <span className="font-semibold text-green-600 dark:text-green-400">Opérationnel</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Asie-Pacifique</span>
                <span className="font-semibold text-green-600 dark:text-green-400">Opérationnel</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Amérique du Sud</span>
                <span className="font-semibold text-green-600 dark:text-green-400">Opérationnel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Abonnement aux notifications */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white text-center mt-8">
          <h3 className="text-2xl font-bold mb-4">Restez informé</h3>
          <p className="text-purple-100 mb-6">
            Recevez des notifications en cas d'incident ou de maintenance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              S'abonner
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Status; 