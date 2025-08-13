# 💳 Guide d'Intégration des Paiements - Memory Lane

## 🎯 Vue d'ensemble

Ce guide détaille l'intégration de Stripe et PayPal pour le système de facturation de Memory Lane.

## 🏗️ Architecture des paiements

### Flux de paiement
1. **Sélection du plan** → Interface utilisateur
2. **Choix de la méthode** → Stripe ou PayPal
3. **Traitement du paiement** → API de paiement
4. **Mise à jour de l'abonnement** → Base de données
5. **Confirmation** → Interface utilisateur

## 🔧 Intégration Stripe

### 1. Installation

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 2. Configuration

```typescript
// src/config/stripe.ts
import { loadStripe } from '@stripe/stripe-js';

export const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);
```

### 3. Variables d'environnement

```env
# .env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
REACT_APP_STRIPE_SECRET_KEY=sk_test_...
```

### 4. Composant de paiement Stripe

```tsx
// src/components/StripePayment.tsx
import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

interface StripePaymentProps {
  amount: number;
  planName: string;
  onSuccess: () => void;
  onError: (error: string) => void;
}

const StripePayment: React.FC<StripePaymentProps> = ({
  amount,
  planName,
  onSuccess,
  onError
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      // Créer l'intention de paiement
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount * 100, // Stripe utilise les centimes
          currency: 'eur',
          planName
        }),
      });

      const { clientSecret } = await response.json();

      // Confirmer le paiement
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (error) {
        onError(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        onSuccess();
      }
    } catch (error) {
      onError('Erreur lors du paiement');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="border border-gray-300 rounded-lg p-3">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
            },
          }}
        />
      </div>
      
      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-lg disabled:opacity-50"
      >
        {isProcessing ? 'Traitement...' : `Payer ${amount}€`}
      </button>
    </form>
  );
};

export default StripePayment;
```

### 5. API Backend (Node.js/Express)

```javascript
// server/api/payments.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency, planName } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      metadata: {
        planName,
        userId: req.user.id
      }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    
    // Mettre à jour l'abonnement utilisateur
    await updateUserSubscription(paymentIntent.metadata.userId, paymentIntent.metadata.planName);
  }

  res.json({ received: true });
});
```

## 🔧 Intégration PayPal

### 1. Installation

```bash
npm install @paypal/react-paypal-js
```

### 2. Configuration

```typescript
// src/config/paypal.ts
import { PayPalScriptProvider } from '@paypal/react-paypal-js';

const paypalOptions = {
  'client-id': process.env.REACT_APP_PAYPAL_CLIENT_ID!,
  currency: 'EUR',
  intent: 'subscription'
};

export const PayPalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <PayPalScriptProvider options={paypalOptions}>
    {children}
  </PayPalScriptProvider>
);
```

### 3. Variables d'environnement

```env
# .env
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id
```

### 4. Composant de paiement PayPal

```tsx
// src/components/PayPalPayment.tsx
import React from 'react';
import { PayPalButtons } from '@paypal/react-paypal-js';

interface PayPalPaymentProps {
  amount: number;
  planName: string;
  onSuccess: () => void;
  onError: (error: string) => void;
}

const PayPalPayment: React.FC<PayPalPaymentProps> = ({
  amount,
  planName,
  onSuccess,
  onError
}) => {
  const createOrder = (data: any, actions: any) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            value: amount.toString(),
            currency_code: 'EUR'
          },
          description: `Abonnement ${planName} - Memory Lane`
        }
      ]
    });
  };

  const onApprove = async (data: any, actions: any) => {
    try {
      const order = await actions.order.capture();
      
      // Envoyer la confirmation au serveur
      const response = await fetch('/api/paypal-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderID: data.orderID,
          planName,
          amount
        }),
      });

      if (response.ok) {
        onSuccess();
      } else {
        onError('Erreur lors de la confirmation du paiement');
      }
    } catch (error) {
      onError('Erreur lors du paiement PayPal');
    }
  };

  return (
    <PayPalButtons
      createOrder={createOrder}
      onApprove={onApprove}
      onError={(err) => onError(err.message)}
      style={{ layout: 'vertical' }}
    />
  );
};

export default PayPalPayment;
```

### 5. API Backend pour PayPal

```javascript
// server/api/paypal.js
const paypal = require('@paypal/checkout-server-sdk');

const environment = process.env.NODE_ENV === 'production'
  ? new paypal.core.LiveEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET)
  : new paypal.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET);

const client = new paypal.core.PayPalHttpClient(environment);

app.post('/api/paypal-capture', async (req, res) => {
  try {
    const { orderID, planName, amount } = req.body;

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    const capture = await client.execute(request);

    if (capture.result.status === 'COMPLETED') {
      // Mettre à jour l'abonnement utilisateur
      await updateUserSubscription(req.user.id, planName);
      res.json({ success: true });
    } else {
      res.status(400).json({ error: 'Paiement non complété' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## 🔄 Mise à jour du composant BillingSystem

```tsx
// src/components/BillingSystem.tsx (mise à jour)
import StripePayment from './StripePayment';
import PayPalPayment from './PayPalPayment';

// Dans la modal de paiement
{paymentMethod === 'stripe' && (
  <StripePayment
    amount={selectedPlan.price}
    planName={selectedPlan.name}
    onSuccess={handlePaymentSuccess}
    onError={handlePaymentError}
  />
)}

{paymentMethod === 'paypal' && (
  <PayPalPayment
    amount={selectedPlan.price}
    planName={selectedPlan.name}
    onSuccess={handlePaymentSuccess}
    onError={handlePaymentError}
  />
)}
```

## 🛡️ Sécurité

### Stripe
- Utiliser les webhooks pour confirmer les paiements
- Vérifier les signatures des webhooks
- Ne jamais exposer la clé secrète côté client

### PayPal
- Utiliser l'API côté serveur pour les captures
- Vérifier les statuts des commandes
- Implémenter la gestion d'erreurs

## 📊 Monitoring

### Métriques à suivre
- Taux de conversion par méthode de paiement
- Taux d'échec des paiements
- Temps de traitement moyen
- Répartition des méthodes de paiement

### Alertes
- Paiements échoués en série
- Webhooks non reçus
- Erreurs d'API

## 🧪 Tests

### Cartes de test Stripe
```
Succès: 4242 4242 4242 4242
Échec: 4000 0000 0000 0002
3D Secure: 4000 0025 0000 3155
```

### Comptes de test PayPal
- Sandbox pour les tests
- Comptes business et personnels
- Différents scénarios d'échec

## 🚀 Déploiement

### Production
1. **Stripe**
   - Passer aux clés live
   - Configurer les webhooks de production
   - Tester avec de petits montants

2. **PayPal**
   - Passer à l'environnement live
   - Configurer les IPN (Instant Payment Notification)
   - Vérifier les certificats SSL

### Variables d'environnement de production
```env
# Stripe Live
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayPal Live
REACT_APP_PAYPAL_CLIENT_ID=your_live_client_id
PAYPAL_CLIENT_SECRET=your_live_client_secret
```

## 🔧 Maintenance

### Tâches régulières
- Vérifier les logs d'erreur
- Surveiller les métriques de performance
- Mettre à jour les SDKs
- Tester les webhooks

### Support
- **Stripe** : Documentation complète et support 24/7
- **PayPal** : Centre de développeurs et support technique

---

*Ce guide sera mis à jour avec les nouvelles fonctionnalités et améliorations des intégrations de paiement.* 