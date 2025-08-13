import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import { Emotion, WeatherType } from '../types';

interface SearchFilters {
  text: string;
  emotion: string;
  weather: string;
  dateRange: {
    start: string;
    end: string;
  } | null;
  tags: string[];
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  emotions: Emotion[];
  weatherTypes: WeatherType[];
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  emotions, 
  weatherTypes, 
  className = '' 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    text: '',
    emotion: '',
    weather: '',
    dateRange: null,
    tags: []
  });

  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    // Déclencher la recherche avec un délai pour éviter trop de requêtes
    const timeoutId = setTimeout(() => {
      onSearch(filters);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [filters, onSearch]);

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const addTag = () => {
    if (tagInput.trim() && !filters.tags.includes(tagInput.trim())) {
      handleFilterChange('tags', [...filters.tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    handleFilterChange('tags', filters.tags.filter(tag => tag !== tagToRemove));
  };

  const clearAllFilters = () => {
    setFilters({
      text: '',
      emotion: '',
      weather: '',
      dateRange: null,
      tags: []
    });
  };

  const hasActiveFilters = filters.text || filters.emotion || filters.weather || 
    filters.dateRange || filters.tags.length > 0;

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-4 shadow-lg ${className}`}>
      {/* Barre de recherche principale */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher dans vos souvenirs..."
            value={filters.text}
            onChange={(e) => handleFilterChange('text', e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            isExpanded 
              ? 'bg-pink-500 text-white' 
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-pink-500 hover:text-white'
          }`}
        >
          <FaFilter className="inline mr-2" />
          Filtres
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
            title="Effacer tous les filtres"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Filtres avancés */}
      {isExpanded && (
        <div className="space-y-4 pt-4 border-t border-gray-300 dark:border-gray-700">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Filtre par émotion */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Émotion
              </label>
              <select
                value={filters.emotion}
                onChange={(e) => handleFilterChange('emotion', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">Toutes les émotions</option>
                {emotions.map((emotion) => (
                  <option key={emotion.id} value={emotion.name}>
                    {emotion.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtre par météo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Météo
              </label>
              <select
                value={filters.weather}
                onChange={(e) => handleFilterChange('weather', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">Tous les types de météo</option>
                {weatherTypes.map((weather) => (
                  <option key={weather.id} value={weather.name}>
                    {weather.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filtre par période */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Période
            </label>
            <div className="grid md:grid-cols-2 gap-3">
              <input
                type="date"
                placeholder="Date de début"
                value={filters.dateRange?.start || ''}
                onChange={(e) => handleFilterChange('dateRange', {
                  ...filters.dateRange,
                  start: e.target.value
                })}
                className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <input
                type="date"
                placeholder="Date de fin"
                value={filters.dateRange?.end || ''}
                onChange={(e) => handleFilterChange('dateRange', {
                  ...filters.dateRange,
                  end: e.target.value
                })}
                className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>

          {/* Filtre par tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tags
            </label>
            <div className="space-y-2">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Ajouter un tag..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  className="flex-1 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-400 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                <button
                  onClick={addTag}
                  className="px-4 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition-colors"
                >
                  Ajouter
                </button>
              </div>
              
              {/* Tags sélectionnés */}
              {filters.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {filters.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 text-sm"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-2 text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-200"
                      >
                        <FaTimes size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar; 