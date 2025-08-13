import React, { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      // Vérifier la préférence système ou localStorage
      const savedTheme = localStorage.getItem('theme');
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (savedTheme) {
        return savedTheme === 'dark';
      } else {
        // Par défaut, utiliser la préférence système
        return systemPrefersDark;
      }
    }
    return true; // Fallback
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  // Écouter les changements de préférence système
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      // Ne changer que si l'utilisateur n'a pas défini de préférence manuelle
      if (!localStorage.getItem('theme')) {
        setDark(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-lg transition-all duration-300 transform hover:scale-105"
      aria-label={dark ? 'Passer au mode clair' : 'Passer au mode sombre'}
      title={dark ? 'Passer au mode clair' : 'Passer au mode sombre'}
    >
      {dark ? <FaSun size={20} className="text-yellow-500" /> : <FaMoon size={20} className="text-blue-600" />}
    </button>
  );
};

export default ThemeToggle; 