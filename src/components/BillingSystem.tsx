import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../supabaseClient';
import { FaCheck, FaTimes, FaCreditCard, FaPaypal } from 'react-icons/fa';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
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

const BillingSystem: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userSubscription, setUserSubscription] = useState<UserSubscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const plans: SubscriptionPlan[] = useMemo(() => [
    {
      id: 'free',
      name: 'Essai Gratuit (1 mois)',
      price: 0,
      features: [
        '1 mois d\'essai gratuit',
        'Ajout de souvenirs illimités',
        'Recherche et filtrage',
        'Modification et suppression',
        'Support communautaire'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 9.99,
      features: [
        'Tout de l\'essai gratuit',
        'Analytics avancées',
        'Export/Import de données',
        'Système de notifications',
        'Partage avancé',
        'Support prioritaire'
      ],
      isPopular: true
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 19.99,
      features: [
        'Tout Premium',
        'Intégrations complètes',
        'Visualisation des données',
        'API personnalisée',
        'Support dédié',
        'Formation incluse'
      ]
    }
  ], []);

  const checkUserSubscriptionCallback = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUser(user);

      if (user) {
        // Vérifier l'abonnement utilisateur
        const { data: subscription } = await supabase
          .from('user_subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (subscription) {
          setUserSubscription(subscription);
          
          // Vérifier si l'abonnement est expiré
          const now = new Date();
          const endDate = new Date(subscription.end_date);
          const trialEndDate = subscription.trial_end_date ? new Date(subscription.trial_end_date) : null;

          if (subscription.status === 'trial' && trialEndDate && now > trialEndDate) {
            // Essai expiré, passer en mode gratuit
            await updateSubscriptionStatus(user.id, 'expired');
            setUserSubscription({ ...subscription, status: 'expired' });
          } else if (subscription.status === 'active' && now > endDate) {
            // Abonnement expiré
            await updateSubscriptionStatus(user.id, 'expired');
            setUserSubscription({ ...subscription, status: 'expired' });
          }
        } else {
          // Créer un nouvel abonnement gratuit
          await createFreeSubscription(user.id);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'abonnement:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkUserSubscriptionCallback();
  }, [checkUserSubscriptionCallback]);

  // Vérifier si on doit ouvrir automatiquement le modal de paiement
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const autoOpenPayment = urlParams.get('payment');
    const planId = urlParams.get('plan');
    
    if (autoOpenPayment === 'true' && planId) {
      const plan = plans.find(p => p.id === planId);
      if (plan) {
        setSelectedPlan(plan);
        setShowPaymentModal(true);
        // Nettoyer l'URL
        const newUrl = window.location.pathname + '?view=billing';
        window.history.replaceState({}, '', newUrl);
      }
    }
  }, [plans]);

  const createFreeSubscription = async (userId: string) => {
    const trialEndDate = new Date();
    trialEndDate.setMonth(trialEndDate.getMonth() + 1);

    const newSubscription = {
      user_id: userId,
      plan_id: '00000000-0000-0000-0000-000000000001',
      status: 'trial' as const,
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
    }
  };

  const updateSubscriptionStatus = async (userId: string, status: string) => {
    await supabase
      .from('user_subscriptions')
      .update({ status })
      .eq('user_id', userId);
  };

  const handleSubscribe = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    if (!selectedPlan || !currentUser) return;

    setIsProcessingPayment(true);

    try {
      let paymentSuccess = false;

      if (paymentMethod === 'stripe') {
        paymentSuccess = await processStripePayment(selectedPlan);
      } else if (paymentMethod === 'paypal') {
        paymentSuccess = await processPayPalPayment(selectedPlan);
      }
      
      if (paymentSuccess) {
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 1);

        const updatedSubscription = {
          plan_id: selectedPlan.id,
          status: 'active' as const,
          end_date: endDate.toISOString(),
          trial_end_date: undefined
        };

        await supabase
          .from('user_subscriptions')
          .update(updatedSubscription)
          .eq('user_id', currentUser.id);

        setUserSubscription(prev => prev ? { ...prev, ...updatedSubscription } as UserSubscription : null);
        setShowPaymentModal(false);
        setSelectedPlan(null);
      }
    } catch (error) {
      console.error('Erreur lors du paiement:', error);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const processStripePayment = async (plan: SubscriptionPlan): Promise<boolean> => {
    // Intégration Stripe (à implémenter avec Stripe.js)
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Paiement Stripe traité pour:', plan.name);
        resolve(true);
      }, 2000);
    });
  };

  const processPayPalPayment = async (plan: SubscriptionPlan): Promise<boolean> => {
    // Intégration PayPal (à implémenter avec PayPal SDK)
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Paiement PayPal traité pour:', plan.name);
        resolve(true);
      }, 2000);
    });
  };

  const isSubscriptionActive = (): boolean => {
    return userSubscription ? (userSubscription.status === 'active' || userSubscription.status === 'trial') : false;
  };

  const isTrialActive = (): boolean => {
    if (!userSubscription || userSubscription.status !== 'trial') return false;
    
    const now = new Date();
    const trialEndDate = userSubscription.trial_end_date ? new Date(userSubscription.trial_end_date) : null;
    
    return trialEndDate ? now <= trialEndDate : false;
  };

  // Fonction de test pour simuler différents états
  const simulateSubscriptionState = async (state: 'trial_active' | 'trial_expired' | 'active' | 'expired') => {
    if (!currentUser) return;

    const now = new Date();
    let subscriptionData;

    switch (state) {
      case 'trial_active':
        const trialEnd = new Date();
        trialEnd.setDate(trialEnd.getDate() + 15); // Essai actif pour 15 jours
        subscriptionData = {
          status: 'trial',
          trial_end_date: trialEnd.toISOString(),
          end_date: trialEnd.toISOString()
        };
        break;
      case 'trial_expired':
        const expiredTrial = new Date();
        expiredTrial.setDate(expiredTrial.getDate() - 5); // Essai expiré il y a 5 jours
        subscriptionData = {
          status: 'trial',
          trial_end_date: expiredTrial.toISOString(),
          end_date: expiredTrial.toISOString()
        };
        break;
      case 'active':
        const activeEnd = new Date();
        activeEnd.setMonth(activeEnd.getMonth() + 1);
        subscriptionData = {
          status: 'active',
          end_date: activeEnd.toISOString(),
          trial_end_date: null
        };
        break;
      case 'expired':
        const expiredEnd = new Date();
        expiredEnd.setDate(expiredEnd.getDate() - 5);
        subscriptionData = {
          status: 'expired',
          end_date: expiredEnd.toISOString(),
          trial_end_date: null
        };
        break;
    }

    await supabase
      .from('user_subscriptions')
      .update(subscriptionData)
      .eq('user_id', currentUser.id);

    // Recharger les données
    checkUserSubscriptionCallback();
  };


  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Statut de l'abonnement */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Votre Abonnement
            </h2>
            <div className="flex items-center space-x-2">
              {isSubscriptionActive() ? (
                <>
                  <FaCheck className="text-green-500" />
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    {isTrialActive() ? 'Essai gratuit actif' : 'Abonnement actif'}
                  </span>
                </>
              ) : (
                <>
                  <FaTimes className="text-red-500" />
                  <span className="text-red-600 dark:text-red-400 font-medium">
                    {userSubscription?.status === 'trial' ? 'Essai gratuit expiré' : 'Abonnement expiré'}
                  </span>
                </>
              )}
            </div>
          </div>
          
          {userSubscription && (
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {userSubscription.status === 'trial' ? 'Essai se termine le' : 'Expire le'}
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {new Date(userSubscription.trial_end_date || userSubscription.end_date).toLocaleDateString('fr-FR')}
              </p>
            </div>
          )}
        </div>

        {/* Boutons de test pour simuler différents états */}
        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-300 mb-2">
            🧪 Tests - Simuler différents états d'abonnement
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => simulateSubscriptionState('trial_active')}
              className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
            >
              Essai actif
            </button>
            <button
              onClick={() => simulateSubscriptionState('trial_expired')}
              className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
            >
              Essai expiré
            </button>
            <button
              onClick={() => simulateSubscriptionState('active')}
              className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Abonnement actif
            </button>
            <button
              onClick={() => simulateSubscriptionState('expired')}
              className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Abonnement expiré
            </button>
          </div>
        </div>
      </div>

      {/* Plans d'abonnement */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          Choisissez votre plan
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white dark:bg-gray-800 rounded-xl p-6 border-2 transition-all duration-300 hover:shadow-lg ${
                plan.isPopular 
                  ? 'border-purple-500 shadow-lg' 
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Populaire
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h4>
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {plan.price === 0 ? 'Gratuit' : `${plan.price}€`}
                  <span className="text-sm font-normal text-gray-600 dark:text-gray-400">
                    {plan.price === 0 ? '' : '/mois'}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <FaCheck className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan)}
                disabled={(plan.id === 'free' && isSubscriptionActive()) || false}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
                } ${
                  plan.id === 'free' && isSubscriptionActive() ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {plan.id === 'free' && isSubscriptionActive() 
                  ? 'Déjà actif' 
                  : plan.price === 0 
                    ? 'Commencer l\'essai' 
                    : 'S\'abonner'
                }
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de paiement */}
      {showPaymentModal && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Paiement - {selectedPlan.name}
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-gray-700 dark:text-gray-300">
                  Montant: <span className="font-bold">{selectedPlan.price}€</span>
                </p>
              </div>

              {/* Méthodes de paiement */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900 dark:text-white">Méthode de paiement</h4>
                
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="stripe"
                      checked={paymentMethod === 'stripe'}
                      onChange={(e) => setPaymentMethod(e.target.value as 'stripe' | 'paypal')}
                      className="text-purple-600"
                    />
                    <FaCreditCard className="text-blue-600" />
                    <span className="text-gray-700 dark:text-gray-300">Carte bancaire (Stripe)</span>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value as 'stripe' | 'paypal')}
                      className="text-purple-600"
                    />
                    <FaPaypal className="text-blue-500" />
                    <span className="text-gray-700 dark:text-gray-300">PayPal</span>
                  </label>
                </div>
              </div>

              {/* Informations de paiement */}
              {paymentMethod === 'stripe' && (
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Numéro de carte"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  disabled={isProcessingPayment}
                  className="flex-1 py-2 px-4 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handlePayment}
                  disabled={isProcessingPayment}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors disabled:opacity-50"
                >
                  {isProcessingPayment ? 'Traitement...' : 'Payer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingSystem; 