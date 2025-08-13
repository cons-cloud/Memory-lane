import React, { useEffect, useState, useCallback } from 'react';
import { FaChartBar, FaSmile, FaCloud, FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { Memory, Emotion, WeatherType } from '../types';

interface AnalyticsData {
  totalMemories: number;
  emotionsDistribution: { [key: string]: number };
  weatherDistribution: { [key: string]: number };
  monthlyTrends: { [key: string]: number };
  averageMoodScore: number;
  mostFrequentEmotion: string;
  mostFrequentWeather: string;
  recentActivity: number;
}

interface AnalyticsProps {
  memories: Memory[];
  emotions: Emotion[];
  weatherTypes: WeatherType[];
  className?: string;
}

const Analytics: React.FC<AnalyticsProps> = ({ 
  memories, 
  emotions, 
  weatherTypes, 
  className = '' 
}) => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalMemories: 0,
    emotionsDistribution: {},
    weatherDistribution: {},
    monthlyTrends: {},
    averageMoodScore: 0,
    mostFrequentEmotion: '',
    mostFrequentWeather: '',
    recentActivity: 0
  });

  const calculateAnalytics = useCallback(() => {
    // Distribution des émotions
    const emotionsCount: { [key: string]: number } = {};
    const weatherCount: { [key: string]: number } = {};
    const monthlyCount: { [key: string]: number } = {};
    let totalMoodScore = 0;
    let moodCount = 0;

    memories.forEach(memory => {
      // Compter les émotions
      if (memory.emotion) {
        emotionsCount[memory.emotion] = (emotionsCount[memory.emotion] || 0) + 1;
      }

      // Compter les types de météo
      if (memory.weather) {
        weatherCount[memory.weather] = (weatherCount[memory.weather] || 0) + 1;
      }

      // Compter par mois
      const date = new Date(memory.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyCount[monthKey] = (monthlyCount[monthKey] || 0) + 1;

      // Score d'humeur moyen
      if (memory.mood_score) {
        totalMoodScore += memory.mood_score;
        moodCount++;
      }
    });

    // Trouver les plus fréquents
    const mostFrequentEmotion = Object.keys(emotionsCount).reduce((a, b) => 
      emotionsCount[a] > emotionsCount[b] ? a : b, '');
    const mostFrequentWeather = Object.keys(weatherCount).reduce((a, b) => 
      weatherCount[a] > weatherCount[b] ? a : b, '');

    // Activité récente (7 derniers jours)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentActivity = memories.filter(memory => 
      new Date(memory.date) >= sevenDaysAgo
    ).length;

    setAnalyticsData({
      totalMemories: memories.length,
      emotionsDistribution: emotionsCount,
      weatherDistribution: weatherCount,
      monthlyTrends: monthlyCount,
      averageMoodScore: moodCount > 0 ? totalMoodScore / moodCount : 0,
      mostFrequentEmotion,
      mostFrequentWeather,
      recentActivity
    });
  }, [memories]);

  useEffect(() => {
    calculateAnalytics();
  }, [memories, emotions, weatherTypes, calculateAnalytics]);

  const getEmotionEmoji = (emotionName: string) => {
    const emotion = emotions.find(e => e.name === emotionName);
    return emotion?.emoji || '😊';
  };

  const getWeatherEmoji = (weatherName: string) => {
    const weather = weatherTypes.find(w => w.name === weatherName);
    return weather?.emoji || '🌤️';
  };

  const formatMonth = (monthKey: string) => {
    const [year, month] = monthKey.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg ${className}`}>
      <div className="flex items-center mb-6">
        <FaChartBar className="text-2xl text-pink-500 mr-3" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Analytics de vos souvenirs
        </h3>
      </div>

      {/* Statistiques principales */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="flex items-center">
            <FaCalendarAlt className="text-pink-500 text-xl mr-3" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total souvenirs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analyticsData.totalMemories}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="flex items-center">
            <FaSmile className="text-yellow-500 text-xl mr-3" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Humeur moyenne</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analyticsData.averageMoodScore.toFixed(1)}/10
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                      <div className="flex items-center">
              <FaChartLine className="text-green-500 text-xl mr-3" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Activité récente</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {analyticsData.recentActivity}
                </p>
              </div>
            </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="flex items-center">
            <FaCloud className="text-blue-500 text-xl mr-3" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Météo préférée</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {analyticsData.mostFrequentWeather ? 
                  `${getWeatherEmoji(analyticsData.mostFrequentWeather)} ${analyticsData.mostFrequentWeather}` : 
                  'N/A'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution des émotions */}
      {Object.keys(analyticsData.emotionsDistribution).length > 0 && (
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Distribution des émotions
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(analyticsData.emotionsDistribution)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 6)
              .map(([emotion, count]) => (
                <div key={emotion} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">
                        {getEmotionEmoji(emotion)}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {emotion}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {count} souvenir{count > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-pink-500">
                        {((count / analyticsData.totalMemories) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Tendances mensuelles */}
      {Object.keys(analyticsData.monthlyTrends).length > 0 && (
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Tendances mensuelles
          </h4>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
            <div className="space-y-3">
              {Object.entries(analyticsData.monthlyTrends)
                .sort(([a], [b]) => b.localeCompare(a))
                .slice(0, 6)
                .map(([month, count]) => (
                  <div key={month} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300">
                      {formatMonth(month)}
                    </span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full"
                          style={{ 
                            width: `${(count / Math.max(...Object.values(analyticsData.monthlyTrends))) * 100}%` 
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white w-8 text-right">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Distribution météo */}
      {Object.keys(analyticsData.weatherDistribution).length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Types de météo
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(analyticsData.weatherDistribution)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 6)
              .map(([weather, count]) => (
                <div key={weather} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">
                        {getWeatherEmoji(weather)}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {weather}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {count} souvenir{count > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-500">
                        {((count / analyticsData.totalMemories) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {analyticsData.totalMemories === 0 && (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">📊</div>
          <p className="text-gray-600 dark:text-gray-400">
            Aucune donnée disponible. Ajoutez vos premiers souvenirs pour voir vos analytics !
          </p>
        </div>
      )}
    </div>
  );
};

export default Analytics; 