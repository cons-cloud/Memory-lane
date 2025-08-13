import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaHome, FaChartBar, FaShareAlt, FaBell, FaCog, FaSignOutAlt } from 'react-icons/fa';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  currentView,
  onViewChange,
  onLogout
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // ===== DÉTECTION DE LA TAILLE D'ÉCRAN =====
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      
      // Fermer la sidebar sur mobile quand on change de vue
      if (width < 1024) {
        setSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // ===== NAVIGATION ITEMS =====
  const navigationItems = [
    { id: 'memories', label: 'Souvenirs', icon: FaHome, color: 'text-blue-600' },
    { id: 'analytics', label: 'Analytics', icon: FaChartBar, color: 'text-green-600' },
    { id: 'sharing', label: 'Partage', icon: FaShareAlt, color: 'text-purple-600' },
    { id: 'notifications', label: 'Notifications', icon: FaBell, color: 'text-orange-600' },
    { id: 'integrations', label: 'Intégrations', icon: FaCog, color: 'text-gray-600' }
  ];

  // ===== SIDEBAR COMPONENT =====
  const Sidebar = () => (
    <div className={`
      sidebar-responsive
      ${sidebarOpen ? 'open' : ''}
      bg-gray-900
      border-r border-gray-700
      shadow-lg
    `}>
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            Memory Lane
          </h1>
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-200"
              aria-label="Fermer le menu"
            >
              <FaTimes size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onViewChange(item.id);
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-gray-800'
                    }
                    ${item.color}
                  `}
                  aria-label={`Aller à ${item.label}`}
                >
                  <Icon size={20} className="mr-3" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
        
        {/* Bouton de déconnexion */}
        <div className="mt-8 pt-4 border-t border-gray-700">
          <button
            onClick={() => {
              onLogout();
              if (isMobile) setSidebarOpen(false);
            }}
            className="w-full flex items-center px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-all duration-200"
            aria-label="Se déconnecter"
          >
            <FaSignOutAlt size={20} className="mr-3" />
            <span className="font-medium">Déconnecter</span>
          </button>
        </div>
      </nav>
    </div>
  );

  // ===== MOBILE OVERLAY =====
  const MobileOverlay = () => (
    sidebarOpen && isMobile ? (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-30"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
    ) : null
  );

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Mobile Overlay */}
      <MobileOverlay />

      {/* Header */}
      <header className="nav-responsive dark">
        <div className="nav-content">
          {/* Logo et titre */}
          <div className="flex items-center space-x-3">
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 text-gray-400 hover:text-gray-200"
                aria-label="Ouvrir le menu"
              >
                <FaBars size={20} />
              </button>
            )}
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
              Memory Lane
            </h1>
          </div>

          {/* Actions de droite */}
          <div className="flex items-center space-x-2">
            {/* Indicateur de vue actuelle */}
            <div className="hidden sm:block">
              <span className="px-3 py-1 text-sm font-medium text-gray-400 bg-gray-800 rounded-full">
                {navigationItems.find(item => item.id === currentView)?.label}
              </span>
            </div>

            {/* Bouton d'installation PWA */}
            <button
              id="install-app"
              className="px-3 py-1 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors opacity-0 pointer-events-none"
              aria-label="Installer l'application"
              style={{ display: 'none' }}
            >
              Installer
            </button>
          </div>
        </div>
      </header>

      {/* Layout principal */}
      <div className="flex">
        {/* Sidebar - Desktop */}
        {!isMobile && <Sidebar />}

        {/* Sidebar - Mobile */}
        {isMobile && (
          <div className="fixed inset-y-0 left-0 z-40">
            <Sidebar />
          </div>
        )}

        {/* Contenu principal */}
        <main 
          id="main-content"
          className="main-responsive flex-1"
          role="main"
          aria-label="Contenu principal"
        >
          {/* Conteneur responsive */}
          <div className="container-responsive">
            {/* Indicateur de chargement */}
            <div className="loading-responsive" style={{ display: 'none' }}>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>

            {/* Contenu */}
            <div className="animate-fade-in">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Indicateur de performance */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="hidden sm:block">
          <div className="px-3 py-1 text-xs text-gray-400 bg-gray-800 rounded-full shadow-lg">
            <span className="font-medium">Memory Lane</span>
            <span className="ml-2">•</span>
            <span>v1.0.0</span>
          </div>
        </div>
      </div>

      {/* Skip link target */}
      <div id="main-content" tabIndex={-1}></div>
    </div>
  );
};

export default ResponsiveLayout; 