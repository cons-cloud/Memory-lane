import React from 'react';
import { FaCrown, FaClock, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

interface SubscriptionStatusProps {
  planName: string;
  isActive: boolean;
  isTrial: boolean;
  daysUntilExpiry: number;
  remainingUsage?: { [key: string]: number };
}

const SubscriptionStatus: React.FC<SubscriptionStatusProps> = ({
  planName,
  isActive,
  isTrial,
  daysUntilExpiry,
  remainingUsage = {}
}) => {
  const getStatusColor = () => {
    if (!isActive) return 'text-red-600 dark:text-red-400';
    if (isTrial && daysUntilExpiry <= 7) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  const getStatusIcon = () => {
    if (!isActive) return <FaExclamationTriangle className="text-red-500" />;
    if (isTrial && daysUntilExpiry <= 7) return <FaClock className="text-yellow-500" />;
    return <FaCheckCircle className="text-green-500" />;
  };

  const getStatusText = () => {
    if (!isActive) return 'Abonnement expiré';
    if (isTrial) {
      if (daysUntilExpiry <= 0) return 'Essai expiré';
      if (daysUntilExpiry <= 7) return `Essai expire dans ${daysUntilExpiry} jour${daysUntilExpiry > 1 ? 's' : ''}`;
      return `Essai actif - ${daysUntilExpiry} jour${daysUntilExpiry > 1 ? 's' : ''} restant${daysUntilExpiry > 1 ? 's' : ''}`;
    }
    return 'Abonnement actif';
  };

  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {planName}
              </h3>
              <p className={`text-sm ${getStatusColor()}`}>
                {getStatusText()}
              </p>
            </div>
          </div>
        </div>
        
        {isTrial && daysUntilExpiry > 0 && daysUntilExpiry <= 7 && (
          <div className="flex items-center space-x-2">
            <FaCrown className="text-yellow-500" />
            <span className="text-sm text-yellow-700 dark:text-yellow-300 font-medium">
              Passer à Premium
            </span>
          </div>
        )}
      </div>

      {/* Affichage des limites d'utilisation */}
      {Object.keys(remainingUsage).length > 0 && (
        <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-700">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Utilisation du mois
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(remainingUsage).map(([feature, remaining]) => (
              <div key={feature} className="text-xs">
                <span className="text-gray-600 dark:text-gray-400 capitalize">
                  {feature.replace('_', ' ')}:
                </span>
                <span className={`ml-1 font-medium ${
                  remaining === -1 ? 'text-green-600 dark:text-green-400' :
                  remaining <= 2 ? 'text-red-600 dark:text-red-400' :
                  remaining <= 5 ? 'text-yellow-600 dark:text-yellow-400' :
                  'text-gray-700 dark:text-gray-300'
                }`}>
                  {remaining === -1 ? 'Illimité' : `${remaining} restant${remaining > 1 ? 's' : ''}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionStatus; 