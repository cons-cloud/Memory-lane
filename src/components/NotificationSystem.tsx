import React, { useState, useEffect, useCallback } from 'react';
import { FaBell, FaBellSlash, FaClock, FaCalendarAlt, FaEnvelope, FaTimes } from 'react-icons/fa';
import { Memory } from '../types';

interface Notification {
  id: string;
  type: 'reminder' | 'anniversary' | 'daily' | 'weekly' | 'memory';
  title: string;
  message: string;
  date: string;
  memoryId?: string;
  isRead: boolean;
  isEnabled: boolean;
}

interface NotificationSettings {
  dailyReminders: boolean;
  weeklyDigest: boolean;
  anniversaryReminders: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  reminderTime: string;
}

interface NotificationSystemProps {
  memories: Memory[];
  className?: string;
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ 
  memories, 
  className = '' 
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>({
    dailyReminders: true,
    weeklyDigest: true,
    anniversaryReminders: true,
    emailNotifications: false,
    pushNotifications: true,
    reminderTime: '09:00'
  });
  const [showSettings, setShowSettings] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Générer des notifications basées sur les souvenirs
  const generateNotifications = useCallback(() => {
    if (memories.length === 0) return;

    const newNotifications: Notification[] = [];
    
    // Notifications pour les nouveaux souvenirs
    memories.forEach(memory => {
      const memoryDate = new Date(memory.date);
      const now = new Date();
      const daysDiff = Math.floor((now.getTime() - memoryDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff <= 7) {
        newNotifications.push({
          id: `memory-${memory.id}`,
          type: 'memory',
          title: 'Nouveau souvenir ajouté',
          message: `"${memory.title}" a été ajouté à vos souvenirs`,
          date: memory.date,
          isRead: false,
          isEnabled: true,
          memoryId: memory.id
        });
      }
    });

    // Notifications pour les rappels
    const today = new Date();
    const upcomingMemories = memories.filter(memory => {
      const memoryDate = new Date(memory.date);
      const daysDiff = Math.floor((memoryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysDiff >= 0 && daysDiff <= 7;
    });

    upcomingMemories.forEach(memory => {
      newNotifications.push({
        id: `reminder-${memory.id}`,
        type: 'reminder',
        title: 'Rappel de souvenir',
        message: `"${memory.title}" sera bientôt à célébrer`,
        date: new Date().toISOString(),
        isRead: false,
        isEnabled: true,
        memoryId: memory.id
      });
    });

    setNotifications(newNotifications);
  }, [memories]);

  useEffect(() => {
    generateNotifications();
  }, [memories, generateNotifications]);

  // Compter les notifications non lues
  useEffect(() => {
    setUnreadCount(notifications.filter(n => !n.isRead).length);
  }, [notifications]);

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, isRead: true }))
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const toggleNotification = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, isEnabled: !n.isEnabled } : n)
    );
  };

  const updateSettings = (key: keyof NotificationSettings, value: boolean | string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'daily':
        return <FaClock className="text-blue-500" />;
      case 'anniversary':
        return <FaCalendarAlt className="text-green-500" />;
      case 'weekly':
        return <FaEnvelope className="text-purple-500" />;
      case 'memory':
        return <FaBell className="text-pink-500" />;
      case 'reminder':
        return <FaClock className="text-orange-500" />;
      default:
        return <FaBell className="text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'À l\'instant';
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    if (diffInHours < 48) return 'Hier';
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg ${className}`}>
      {/* En-tête avec compteur */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <FaBell className="text-2xl text-pink-500 mr-3" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Notifications
          </h3>
          {unreadCount > 0 && (
            <span className="ml-3 px-2 py-1 bg-pink-500 text-white text-xs rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        
        <div className="flex space-x-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Tout marquer comme lu
            </button>
          )}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="px-3 py-1 text-sm bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
          >
            {showSettings ? 'Fermer' : 'Paramètres'}
          </button>
        </div>
      </div>

      {/* Paramètres */}
      {showSettings && (
        <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
            Paramètres des notifications
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.dailyReminders}
                  onChange={(e) => updateSettings('dailyReminders', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Rappels quotidiens</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.weeklyDigest}
                  onChange={(e) => updateSettings('weeklyDigest', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Résumé hebdomadaire</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.anniversaryReminders}
                  onChange={(e) => updateSettings('anniversaryReminders', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Rappels d'anniversaire</span>
              </label>
            </div>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.pushNotifications}
                  onChange={(e) => updateSettings('pushNotifications', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Notifications push</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => updateSettings('emailNotifications', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-gray-700 dark:text-gray-300">Notifications email</span>
              </label>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                  Heure de rappel
                </label>
                <input
                  type="time"
                  value={settings.reminderTime}
                  onChange={(e) => updateSettings('reminderTime', e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Liste des notifications */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-8">
            <FaBellSlash className="text-4xl text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Aucune notification pour le moment
            </p>
          </div>
        ) : (
          notifications
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map(notification => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  notification.isRead
                    ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                    : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className={`font-medium ${
                          notification.isRead 
                            ? 'text-gray-700 dark:text-gray-300' 
                            : 'text-gray-900 dark:text-white'
                        }`}>
                          {notification.title}
                        </h4>
                        {!notification.isRead && (
                          <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                        {formatDate(notification.date)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleNotification(notification.id)}
                      className={`p-1 rounded ${
                        notification.isEnabled
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}
                      title={notification.isEnabled ? 'Désactiver' : 'Activer'}
                    >
                      <FaBell size={14} />
                    </button>
                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                        title="Marquer comme lu"
                      >
                        <FaTimes size={12} />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="p-1 text-red-400 hover:text-red-600 dark:hover:text-red-300 rounded"
                      title="Supprimer"
                    >
                      <FaTimes size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
        )}
      </div>

      {/* Statistiques */}
      {notifications.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-300 dark:border-gray-700">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>{notifications.length} notification{notifications.length > 1 ? 's' : ''}</span>
            <span>{unreadCount} non lue{unreadCount > 1 ? 's' : ''}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationSystem; 