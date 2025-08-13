import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { FaLock, FaCrown, FaArrowUp } from 'react-icons/fa';

interface SubscriptionGuardProps {
  children: React.ReactNode;
  requiredPlan?: 'free' | 'premium' | 'pro';
  featureName?: string;
  showUpgradePrompt?: boolean;
}

interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'inactive' | 'trial' | 'expired';
  start_date: string;
  end_date: string;
  trial_end_date?: string;
}

const SubscriptionGuard: React.FC<SubscriptionGuardProps> = ({
  children,
  requiredPlan = 'free',
  featureName = 'cette fonctionnalité',
  showUpgradePrompt = true
}) => {
  const [userSubscription, setUserSubscription] = useState<UserSubscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const planHierarchy = {
    'free': 0,
    'premium': 1,
    'pro': 2
  };

  useEffect(() => {
    checkUserSubscription();
  }, []);

  const checkUserSubscription = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: subscription } = await supabase
          .from('user_subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (subscription) {
          setUserSubscription(subscription);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'abonnement:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isSubscriptionActive = () => {
    return userSubscription && (userSubscription.status === 'active' || userSubscription.status === 'trial');
  };

  const isTrialActive = () => {
    if (!userSubscription) return false;
    if (userSubscription.status !== 'trial') return false;
    
    // Vérifier si l'essai n'a pas expiré
    const now = new Date();
    const trialEndDate = userSubscription.trial_end_date ? new Date(userSubscription.trial_end_date) : null;
    
    return trialEndDate && now <= trialEndDate;
  };

  const hasRequiredPlan = () => {
    if (!userSubscription) return false;
    
    // Si c'est un essai gratuit actif, permettre l'accès
    if (isTrialActive()) return true;
    
    // Sinon, vérifier l'abonnement actif
    if (!isSubscriptionActive()) return false;

    const userPlanLevel = planHierarchy[userSubscription.plan_id as keyof typeof planHierarchy] || 0;
    const requiredPlanLevel = planHierarchy[requiredPlan];
    
    return userPlanLevel >= requiredPlanLevel;
  };

  const getPlanName = (planId: string) => {
    const planNames = {
      'free': 'Gratuit',
      'premium': 'Premium',
      'pro': 'Pro'
    };
    return planNames[planId as keyof typeof planNames] || planId;
  };

  const getUpgradeMessage = () => {
    const planNames = {
      'premium': 'Premium',
      'pro': 'Pro'
    };
    
    return `Cette fonctionnalité nécessite un abonnement ${planNames[requiredPlan as keyof typeof planNames]} ou supérieur.`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Si l'utilisateur a l'abonnement requis, afficher le contenu
  if (hasRequiredPlan()) {
    return <>{children}</>;
  }

  // Si l'abonnement n'est pas actif, afficher un message d'expiration
  if (!isSubscriptionActive()) {
    const isExpiredTrial = userSubscription && userSubscription.status === 'trial' && !isTrialActive();
    
    return (
      <div className="bg-gray-800 dark:bg-gray-900 border border-gray-600 dark:border-gray-700 rounded-lg p-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <FaLock className="text-yellow-400 text-2xl" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">
          {isExpiredTrial ? 'Essai gratuit expiré' : 'Abonnement expiré'}
        </h3>
        <p className="text-gray-300 mb-4">
          {isExpiredTrial 
            ? 'Votre essai gratuit d\'un mois a expiré. Abonnez-vous pour continuer à ajouter et gérer vos souvenirs.'
            : 'Votre abonnement a expiré. Renouvelez votre abonnement pour continuer à ajouter et gérer vos souvenirs.'
          }
        </p>
        <button
          onClick={() => window.location.href = '/dashboard?view=billing&payment=true&plan=premium'}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
        >
          {isExpiredTrial ? 'S\'abonner maintenant' : 'Renouveler l\'abonnement'}
        </button>
      </div>
    );
  }

  // Si l'utilisateur n'a pas le plan requis, afficher le prompt d'upgrade
  if (showUpgradePrompt) {
    return (
      <div className="bg-gray-800 dark:bg-gray-900 border border-gray-600 dark:border-gray-700 rounded-lg p-6">
        <div className="flex items-center justify-center mb-4">
          <FaCrown className="text-purple-400 text-2xl" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2 text-center">
          Fonctionnalité Premium
        </h3>
        <p className="text-gray-300 mb-4 text-center">
          {getUpgradeMessage()}
        </p>
        <div className="text-center">
          <button
            onClick={() => window.location.href = `/dashboard?view=billing&payment=true&plan=${requiredPlan}`}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors flex items-center justify-center mx-auto"
          >
            <FaArrowUp className="mr-2" />
            Passer à {getPlanName(requiredPlan)}
          </button>
        </div>
      </div>
    );
  }

  // Si showUpgradePrompt est false, ne rien afficher
  return null;
};

export default SubscriptionGuard; 