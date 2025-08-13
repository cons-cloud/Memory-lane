import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { supabase } from './supabaseClient';
import { Memory } from './types';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import ThemeToggle from './components/ThemeToggle';
import BrandName from './components/BrandName';
import ResponsiveLayout from './components/ResponsiveLayout';
import SecurityProvider from './components/SecurityProvider';
import PerformanceOptimizer from './components/PerformanceOptimizer';
import { getBrandDescription } from './config/brand';

// Import des pages
import Support from './pages/Support';
import Contact from './pages/Contact';
import ApiDocumentation from './pages/ApiDocumentation';
import Status from './pages/Status';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import CookieConsent from './components/CookieConsent';
import AuthCallback from './pages/AuthCallback';

function App() {
  const demoRef = useRef<HTMLDivElement>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'auth'>('home');
  const [currentView, setCurrentView] = useState('memories');
  // const [cookiePreferences, setCookiePreferences] = useState({
  //   essential: true,
  //   analytics: false,
  //   marketing: false,
  //   preferences: false
  // });

  const handleDiscover = () => {
    setCurrentPage('auth');
  };

  const handleViewDemo = () => {
    if (demoRef.current) {
      demoRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  const handleMemories = () => {
    setCurrentPage('home');
    setCurrentView('memories');
  };

  const handleAnalytics = () => {
    setCurrentPage('home');
    setCurrentView('analytics');
  };

  const handleIntegrations = () => {
    setCurrentPage('home');
    setCurrentView('integrations');
  };

  const handleNotifications = () => {
    setCurrentPage('home');
    setCurrentView('notifications');
  };

  const handleSharing = () => {
    setCurrentPage('home');
    setCurrentView('sharing');
  };

  const handleSecurity = () => {
    setCurrentPage('home');
    setCurrentView('security');
  };

  const handlePerformance = () => {
    setCurrentPage('home');
    setCurrentView('performance');
  };

  const handleBilling = () => {
    setCurrentPage('home');
    setCurrentView('billing');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setCurrentView('memories');
  };

  // const handleCookiePreferencesChange = (preferences: any) => {
  //   setCookiePreferences(preferences);
  //   // Appliquer les préférences de cookies
  //   if (preferences.analytics) {
  //     // Activer Google Analytics
  //   }
  //   if (preferences.marketing) {
  //     // Activer les cookies marketing
  //   }
  // };

  const updateUserState = async () => {
    const { data } = await supabase.auth.getSession();
    setUser(data.session?.user ?? null);
  };

  useEffect(() => {
    updateUserState();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setCurrentPage('home');
      }
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Charger les souvenirs publics pour la démo
  useEffect(() => {
    const fetchMemories = async () => {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('date', { ascending: false })
        .limit(6);
      
      if (!error && data && data.length > 0) {
        setMemories(data as Memory[]);
      } else {
        // Données de démo par défaut si aucune donnée n'est disponible
        const demoMemories: Memory[] = [
          {
            id: 'demo-1',
            title: 'Premier jour à Paris',
            description: 'Une journée incroyable à découvrir la ville lumière. Les croissants étaient délicieux !',
            date: '2024-01-15',
            emotion: 'Joie',
            weather: 'Ensoleillé',
            user_id: 'demo-user'
          },
          {
            id: 'demo-2',
            title: 'Concert de jazz',
            description: 'Soirée magique au club de jazz. La musique était envoûtante et l\'ambiance parfaite.',
            date: '2024-01-10',
            emotion: 'Émerveillement',
            weather: 'Pluvieux',
            user_id: 'demo-user'
          },
          {
            id: 'demo-3',
            title: 'Randonnée en montagne',
            description: 'Vue imprenable depuis le sommet. L\'effort en valait vraiment la peine !',
            date: '2024-01-05',
            emotion: 'Fierté',
            weather: 'Venteux',
            user_id: 'demo-user'
          }
        ];
        setMemories(demoMemories);
      }
      setLoading(false);
    };
    fetchMemories();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleAuthSuccess = async () => {
    await updateUserState();
    setCurrentPage('home');
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view);
  };

  // Page de connexion/inscription
  if (currentPage === 'auth') {
    return (
      <SecurityProvider>
        <PerformanceOptimizer>
          <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white font-sans">
            {/* Header avec navigation */}
            <header className="nav-responsive">
              <div className="nav-content">
                {/* Titre */}
                <div className="flex items-center space-x-3">
                  <h1 className="text-responsive-xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
                    <BrandName />
                  </h1>
                </div>

                {/* Navigation et actions */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleBackToHome}
                    className="btn-responsive bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white"
                  >
                    Retour
                  </button>
                  <ThemeToggle />
                </div>
              </div>
            </header>

            {/* Contenu de la page de connexion */}
            <main className="main-responsive">
              <div className="container-responsive content-centered">
                <div className="min-h-[80vh] flex items-center justify-center">
                  <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                      {/* Features preview */}
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Souvenirs</p>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-pink-600 dark:text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Émotions</p>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Sécurisé</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="card-responsive relative overflow-hidden">
                      {/* Background decoration */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-full -translate-y-16 translate-x-16 opacity-20"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-yellow-100 to-orange-100 dark:from-yellow-900 dark:to-orange-900 rounded-full translate-y-12 -translate-x-12 opacity-20"></div>
                      
                      <div className="relative z-10">
                      <Auth onAuth={handleAuthSuccess} />
                      </div>
                    </div>
                    
                    {/* Trust indicators */}
                    <div className="mt-8 text-center">
                      <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                          <span>Chiffré</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                          <span>Privé</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                          <span>Gratuit</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
            
            {/* Gestion des cookies - temporairement désactivé */}
            {/* <CookieConsent onPreferencesChange={handleCookiePreferencesChange} /> */}
          </div>
        </PerformanceOptimizer>
      </SecurityProvider>
    );
  }

  // Page d'accueil principale
  return (
    <Router>
    <SecurityProvider>
      <PerformanceOptimizer>
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white font-sans">
          {/* Header avec navigation */}
          <header className="nav-responsive">
            <div className="nav-content">
              {/* Titre */}
              <div className="flex items-center space-x-3">
                <h1 className="text-responsive-xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
                  <BrandName />
                </h1>
              </div>

              {/* Navigation et actions */}
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <ThemeToggle />
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleDiscover}
                      className="btn-responsive bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    >
                      Découvrir
                    </button>
                    <ThemeToggle />
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Contenu principal */}
          <main className="main-responsive">
              <Routes>
                {/* Routes pour les pages de support et légales */}
                <Route path="/support" element={<Support />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/api-docs" element={<ApiDocumentation />} />
                <Route path="/status" element={<Status />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                
                {/* Routes pour les callbacks OAuth */}
                <Route path="/auth/callback/:provider" element={<AuthCallback />} />
                
                {/* Route par défaut pour la page d'accueil */}
                <Route path="/" element={
                  user ? (
                    // Dashboard pour utilisateur connecté
            <div className="container-responsive">
                <ResponsiveLayout
                  currentView={currentView}
                  onViewChange={handleViewChange}
                  onLogout={handleLogout}
                >
                  <Dashboard />
                </ResponsiveLayout>
                    </div>
              ) : (
                // Page d'accueil pour visiteurs
                    <div className="animate-fade-in">
                  {/* Hero Section */}
                      <section className="min-h-screen flex items-center justify-center py-8 w-full">
                        <div className="text-center w-full max-w-4xl mx-auto px-4">
                      <h1 className="text-responsive-4xl md:text-responsive-5xl font-bold mb-6">
                            <div>Enrichissez vos</div>
                            <div className="bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">souvenirs numériques</div>
                      </h1>
                      <p className="text-responsive-lg md:text-responsive-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
                        {getBrandDescription()}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                          onClick={handleDiscover}
                          className="btn-responsive bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-responsive-lg"
                        >
                          Commencer maintenant
                        </button>
                        <button
                          onClick={handleViewDemo}
                          className="btn-responsive bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 text-responsive-lg"
                        >
                          Voir la démo
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* Features Section */}
                      <section className="py-16 px-4">
                        <div className="max-w-6xl mx-auto">
                          <div className="flex flex-row gap-6 justify-center">
                            <div className="card-responsive text-center flex-1">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                          <span className="text-2xl text-white">🧠</span>
                        </div>
                        <h3 className="text-responsive-xl font-bold mb-4">Contexte Émotionnel</h3>
                        <p className="text-responsive-base text-gray-600 dark:text-gray-400">
                          Enrichissez vos souvenirs avec des émotions, de la météo et des activités
                        </p>
                      </div>

                            <div className="card-responsive text-center flex-1">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                          <span className="text-2xl text-white">🔗</span>
                        </div>
                        <h3 className="text-responsive-xl font-bold mb-4">Intégrations API</h3>
                        <p className="text-responsive-base text-gray-600 dark:text-gray-400">
                          Connectez-vous avec Instagram, Facebook et d'autres applications
                        </p>
                      </div>

                            <div className="card-responsive text-center flex-1">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                          <span className="text-2xl text-white">📊</span>
                        </div>
                        <h3 className="text-responsive-xl font-bold mb-4">Analytics Intelligents</h3>
                        <p className="text-responsive-base text-gray-600 dark:text-gray-400">
                          Analysez vos tendances émotionnelles et vos patterns de vie
                        </p>
                            </div>
                      </div>
                    </div>
                  </section>

                  {/* Demo Section */}
                  <section ref={demoRef} className="section-centered py-16">
                    <div className="text-center mb-12">
                      <h2 className="text-responsive-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Découvrez Memory Lane</h2>
                      <p className="text-responsive-lg text-gray-600 dark:text-gray-400">
                        Voici quelques souvenirs publics pour vous donner une idée de ce que vous pouvez créer
                      </p>
                    </div>

                    {loading ? (
                      <div className="loading-responsive">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                      </div>
                    ) : (
                      <div className="grid-responsive">
                        {memories.map((memory) => (
                          <div key={memory.id} className="memory-card-responsive">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-responsive-lg font-bold">{memory.title}</h3>
                              <span className="text-responsive-sm text-gray-500">
                                {new Date(memory.date).toLocaleDateString('fr-FR')}
                              </span>
                            </div>
                            {memory.description && (
                              <p className="text-responsive-base text-gray-600 dark:text-gray-400 mb-4">
                                {memory.description}
                              </p>
                            )}
                            <div className="flex flex-wrap gap-2">
                              {memory.emotion && (
                                <span className="px-2 py-1 text-responsive-xs bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">
                                  {memory.emotion}
                                </span>
                              )}
                              {memory.weather && (
                                <span className="px-2 py-1 text-responsive-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                                  {memory.weather}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* CTA Section */}
                  <section className="section-centered">
                    <div className="card-responsive text-center">
                      <h2 className="text-responsive-3xl font-bold mb-6">
                        Prêt à enrichir vos souvenirs ?
                      </h2>
                      <p className="text-responsive-lg text-gray-600 dark:text-gray-400 mb-8">
                        Rejoignez des milliers d'utilisateurs qui enrichissent déjà leurs souvenirs numériques
                      </p>
                      <button
                        onClick={handleDiscover}
                        className="btn-responsive bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-responsive-lg"
                      >
                        Commencer gratuitement
                      </button>
                    </div>
                  </section>

                      {/* Footer */}
                      <footer className="bg-gray-800 dark:bg-gray-900 text-white py-12">
                        <div className="max-w-6xl mx-auto px-4">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {/* Logo et description */}
                            <div className="col-span-1 md:col-span-2">
                              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-4">
                                Memory Lane
                              </h3>
                              <p className="text-gray-300 mb-4">
                                Enrichissez vos souvenirs numériques avec des émotions, du contexte et des intégrations intelligentes.
                              </p>
                              <div className="flex space-x-4">
                                <button className="text-gray-400 hover:text-white transition-colors">
                                  <span className="sr-only">Twitter</span>
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                  </svg>
                                </button>
                                <button className="text-gray-400 hover:text-white transition-colors">
                                  <span className="sr-only">Facebook</span>
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                  </svg>
                                </button>
                                <button className="text-gray-400 hover:text-white transition-colors">
                                  <span className="sr-only">Instagram</span>
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                                  </svg>
                                </button>
                                <button className="text-gray-400 hover:text-white transition-colors">
                                  <span className="sr-only">LinkedIn</span>
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                  </svg>
                                </button>
                              </div>
                            </div>

                            {/* Liens rapides */}
                            <div>
                              <h4 className="text-lg font-semibold mb-4">Fonctionnalités</h4>
                              <ul className="space-y-2">
                                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Contexte Émotionnel</Link></li>
                                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Intégrations API</Link></li>
                                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Analytics Intelligents</Link></li>
                                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Partage Sécurisé</Link></li>
                              </ul>
                            </div>

                            {/* Support */}
                            <div>
                              <h4 className="text-lg font-semibold mb-4">Support</h4>
                              <ul className="space-y-2">
                                <li><Link to="/support" className="text-gray-300 hover:text-white transition-colors">Centre d'aide</Link></li>
                                <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
                                <li><Link to="/api-docs" className="text-gray-300 hover:text-white transition-colors">API Documentation</Link></li>
                                <li><Link to="/status" className="text-gray-300 hover:text-white transition-colors">Statut</Link></li>
                              </ul>
                            </div>
                          </div>

                          {/* Ligne de séparation */}
                          <div className="border-t border-gray-700 mt-8 pt-8">
                            <div className="flex flex-col md:flex-row justify-between items-center">
                              <p className="text-gray-400 text-sm">
                                © 2025 Memory Lane - Webconsulting. Tous droits réservés.
                              </p>
                              <div className="flex space-x-6 mt-4 md:mt-0">
                                <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Confidentialité</Link>
                                <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Conditions</Link>
                                <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition-colors">Cookies</Link>
                              </div>
                            </div>
                          </div>
                </div>
                      </footer>
            </div>
                  )
                } />
              </Routes>
          </main>
            
            {/* Gestion des cookies - temporairement désactivé */}
            {/* <CookieConsent onPreferencesChange={handleCookiePreferencesChange} /> */}
        </div>
      </PerformanceOptimizer>
    </SecurityProvider>
    </Router>
  );
}

export default App;