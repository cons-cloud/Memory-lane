import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'inactive' | 'trial' | 'expired';
  start_date: string;
  end_date: string;
  trial_end_date?: string;
}

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: any;
}

interface UsageLimit {
  feature_name: string;
  limit_value: number;
  current_usage: number;
}

export const useSubscription = () => {
  const [userSubscription, setUserSubscription] = useState<UserSubscription | null>(null);
  const [currentPlan, setCurrentPlan] = useState<SubscriptionPlan | null>(null);
  const [usageLimits, setUsageLimits] = useState<UsageLimit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkUserSubscription();
  }, []);

  const checkUserSubscription = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setIsLoading(false);
        return;
      }

      // Récupérer l'abonnement utilisateur
      const { data: subscription, error: subscriptionError } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (subscriptionError && subscriptionError.code !== 'PGRST116') {
        throw subscriptionError;
      }

      if (subscription) {
        setUserSubscription(subscription);
        
        // Vérifier si l'abonnement est expiré
        const now = new Date();
        const endDate = new Date(subscription.end_date);
        const trialEndDate = subscription.trial_end_date ? new Date(subscription.trial_end_date) : null;

        if (subscription.status === 'trial' && trialEndDate && now > trialEndDate) {
          // Essai expiré, passer en mode expiré
          await updateSubscriptionStatus(user.id, 'expired');
          setUserSubscription({ ...subscription, status: 'expired' });
        } else if (subscription.status === 'active' && now > endDate) {
          // Abonnement expiré
          await updateSubscriptionStatus(user.id, 'expired');
          setUserSubscription({ ...subscription, status: 'expired' });
        }

        // Récupérer les détails du plan
        await fetchPlanDetails(subscription.plan_id);
        
        // Récupérer les limites d'utilisation
        await fetchUsageLimits(user.id, subscription.plan_id);
      } else {
        // Créer un nouvel abonnement gratuit
        await createFreeSubscription(user.id);
      }
    } catch (err) {
      console.error('Erreur lors de la vérification de l\'abonnement:', err);
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setIsLoading(false);
    }
  };

  const createFreeSubscription = async (userId: string) => {
    const trialEndDate = new Date();
    trialEndDate.setMonth(trialEndDate.getMonth() + 1);

    const newSubscription = {
      user_id: userId,
      plan_id: '00000000-0000-0000-0000-000000000001', // Plan gratuit
      status: 'trial',
      start_date: new Date().toISOString(),
      end_date: trialEndDate.toISOString(),
      trial_end_date: trialEndDate.toISOString()
    };

    const { data, error } = await supabase
      .from('user_subscriptions')
      .insert([newSubscription])
      .select()
      .single();

    if (!error && data) {
      setUserSubscription(data);
      await fetchPlanDetails(data.plan_id);
      await fetchUsageLimits(userId, data.plan_id);
    }
  };

  const updateSubscriptionStatus = async (userId: string, status: string) => {
    await supabase
      .from('user_subscriptions')
      .update({ status })
      .eq('user_id', userId);
  };

  const fetchPlanDetails = async (planId: string) => {
    const { data: plan, error } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('id', planId)
      .single();

    if (!error && plan) {
      setCurrentPlan(plan);
    }
  };

  const fetchUsageLimits = async (userId: string, planId: string) => {
    // Récupérer les limites du plan
    const { data: limits, error: limitsError } = await supabase
      .from('plan_limits')
      .select('feature_name, limit_value')
      .eq('plan_id', planId);

    if (limitsError) {
      console.error('Erreur lors de la récupération des limites:', limitsError);
      return;
    }

    // Récupérer l'utilisation actuelle
    const { data: usage, error: usageError } = await supabase
      .from('usage_tracking')
      .select('feature_name, usage_count')
      .eq('user_id', userId)
      .eq('usage_date', new Date().toISOString().split('T')[0]);

    if (usageError) {
      console.error('Erreur lors de la récupération de l\'utilisation:', usageError);
      return;
    }

    // Combiner les limites avec l'utilisation
    const usageMap = new Map(usage?.map(u => [u.feature_name, u.usage_count]) || []);
    
    const limitsWithUsage = limits?.map(limit => ({
      feature_name: limit.feature_name,
      limit_value: limit.limit_value,
      current_usage: usageMap.get(limit.feature_name) || 0
    })) || [];

    setUsageLimits(limitsWithUsage);
  };

  const incrementUsage = async (featureName: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Appeler la fonction SQL pour incrémenter l'utilisation
      const { error } = await supabase.rpc('increment_usage', {
        user_uuid: user.id,
        feature_name: featureName
      });

      if (!error) {
        // Mettre à jour les limites locales
        setUsageLimits(prev => 
          prev.map(limit => 
            limit.feature_name === featureName 
              ? { ...limit, current_usage: limit.current_usage + 1 }
              : limit
          )
        );
      }
    } catch (err) {
      console.error('Erreur lors de l\'incrémentation de l\'utilisation:', err);
    }
  };

  const checkFeatureAccess = (featureName: string): boolean => {
    if (!userSubscription) return false;
    if (!isSubscriptionActive()) return false;

    // Vérifier si la fonctionnalité est disponible dans le plan actuel
    if (currentPlan?.features && !currentPlan.features[featureName]) {
      return false;
    }

    // Vérifier les limites d'utilisation
    const limit = usageLimits.find(l => l.feature_name === featureName);
    if (limit) {
      return limit.limit_value === -1 || limit.current_usage < limit.limit_value;
    }

    return true;
  };

  const isSubscriptionActive = (): boolean => {
    if (!userSubscription) return false;
    return userSubscription.status === 'active' || userSubscription.status === 'trial';
  };

  const isTrialExpired = (): boolean => {
    if (!userSubscription) return false;
    if (userSubscription.status !== 'trial') return false;
    
    const trialEndDate = userSubscription.trial_end_date ? new Date(userSubscription.trial_end_date) : null;
    return trialEndDate ? new Date() > trialEndDate : false;
  };

  const getDaysUntilExpiry = (): number => {
    if (!userSubscription) return 0;
    
    const endDate = new Date(userSubscription.trial_end_date || userSubscription.end_date);
    const now = new Date();
    const diffTime = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  };

  const getPlanName = (): string => {
    if (!currentPlan) return 'Gratuit';
    return currentPlan.name;
  };

  const getPlanPrice = (): number => {
    if (!currentPlan) return 0;
    return currentPlan.price;
  };

  const getRemainingUsage = (featureName: string): number => {
    const limit = usageLimits.find(l => l.feature_name === featureName);
    if (!limit) return -1; // Illimité
    if (limit.limit_value === -1) return -1; // Illimité
    return Math.max(0, limit.limit_value - limit.current_usage);
  };

  return {
    userSubscription,
    currentPlan,
    usageLimits,
    isLoading,
    error,
    isSubscriptionActive,
    isTrialExpired,
    getDaysUntilExpiry,
    getPlanName,
    getPlanPrice,
    getRemainingUsage,
    checkFeatureAccess,
    incrementUsage,
    refreshSubscription: checkUserSubscription
  };
}; 