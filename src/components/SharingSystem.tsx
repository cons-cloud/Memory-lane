import React, { useState } from 'react';
import { FaShareAlt, FaLink, FaCopy, FaCheck, FaTimes } from 'react-icons/fa';
import { Memory } from '../types';

interface SharedMemory {
  id: string;
  memoryId: string;
  sharedBy: string;
  sharedWith: string[];
  permissions: 'view' | 'edit' | 'admin';
  isPublic: boolean;
  createdAt: string;
}

interface SharingSystemProps {
  memories: Memory[];
  currentUser: any;
  className?: string;
}

const SharingSystem: React.FC<SharingSystemProps> = ({ 
  memories, 
  currentUser, 
  className = '' 
}) => {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareType, setShareType] = useState<'private' | 'public'>('private');
  const [emailInput, setEmailInput] = useState('');
  const [permission, setPermission] = useState<'view' | 'edit' | 'admin'>('view');
  const [sharedMemories, setSharedMemories] = useState<SharedMemory[]>([]);
  const [invitedEmails, setInvitedEmails] = useState<string[]>([]);

  const handleShare = (memory: Memory) => {
    setSelectedMemory(memory);
    setShowShareModal(true);
  };

  const addEmail = () => {
    if (emailInput.trim() && !invitedEmails.includes(emailInput.trim())) {
      setInvitedEmails([...invitedEmails, emailInput.trim()]);
      setEmailInput('');
    }
  };

  const removeEmail = (email: string) => {
    setInvitedEmails(invitedEmails.filter(e => e !== email));
  };

  const copyShareLink = () => {
    if (selectedMemory) {
      const shareLink = `${window.location.origin}/memory/${selectedMemory.id}`;
      navigator.clipboard.writeText(shareLink);
      // Afficher une notification de succès
      alert('Lien copié dans le presse-papiers !');
    }
  };

  const shareMemory = () => {
    if (!selectedMemory) return;

    const newSharedMemory: SharedMemory = {
      id: `shared-${Date.now()}`,
      memoryId: selectedMemory.id,
      sharedBy: currentUser?.email || 'unknown',
      sharedWith: invitedEmails,
      permissions: permission,
      isPublic: shareType === 'public',
      createdAt: new Date().toISOString()
    };

    setSharedMemories([...sharedMemories, newSharedMemory]);
    setShowShareModal(false);
    setSelectedMemory(null);
    setInvitedEmails([]);
    setEmailInput('');
  };

  const getSharedMemory = (memoryId: string) => {
    return sharedMemories.find(sm => sm.memoryId === memoryId);
  };

  const isShared = (memoryId: string) => {
    return sharedMemories.some(sm => sm.memoryId === memoryId);
  };

  const getShareIcon = (memory: Memory) => {
    const shared = getSharedMemory(memory.id);
    if (!shared) return <FaShareAlt className="text-gray-400" />;
    if (shared.isPublic) return <FaCheck className="text-green-500" />;
    return <FaLink className="text-blue-500" />;
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg ${className}`}>
      {/* En-tête */}
      <div className="flex items-center mb-6">
        <FaShareAlt className="text-2xl text-pink-500 mr-3" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Partage de souvenirs
        </h3>
      </div>

      {/* Liste des souvenirs avec options de partage */}
      <div className="space-y-4">
        {memories.length === 0 ? (
          <div className="text-center py-8">
            <FaShareAlt className="text-4xl text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Aucun souvenir à partager pour le moment
            </p>
          </div>
        ) : (
          memories.map(memory => {
            const shared = getSharedMemory(memory.id);
            return (
              <div
                key={memory.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getShareIcon(memory)}
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {memory.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(memory.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {shared && (
                      <span className={`px-2 py-1 text-xs rounded ${
                        shared.isPublic 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                      }`}>
                        {shared.isPublic ? 'Public' : 'Partagé'}
                      </span>
                    )}
                    <button
                      onClick={() => handleShare(memory)}
                      className="px-3 py-1 text-sm bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
                    >
                      Partager
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Statistiques de partage */}
      {sharedMemories.length > 0 && (
        <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
            Statistiques de partage
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Souvenirs partagés :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {sharedMemories.length}
              </span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Souvenirs publics :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {sharedMemories.filter(sm => sm.isPublic).length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Modal de partage */}
      {showShareModal && selectedMemory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Partager "{selectedMemory.title}"
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FaTimes />
              </button>
            </div>

            {/* Type de partage */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type de partage
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="private"
                    checked={shareType === 'private'}
                    onChange={(e) => setShareType(e.target.value as 'private' | 'public')}
                    className="mr-2"
                  />
                  <FaLink className="mr-2 text-blue-500" />
                  <span className="text-gray-700 dark:text-gray-300">Partage privé</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="public"
                    checked={shareType === 'public'}
                    onChange={(e) => setShareType(e.target.value as 'private' | 'public')}
                    className="mr-2"
                  />
                  <FaCheck className="mr-2 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">Rendre public</span>
                </label>
              </div>
            </div>

            {/* Partage privé */}
            {shareType === 'private' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Inviter par email
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="email@exemple.com"
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                      onKeyPress={(e) => e.key === 'Enter' && addEmail()}
                    />
                    <button
                      onClick={addEmail}
                      className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>

                {/* Emails invités */}
                {invitedEmails.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Permissions
                    </label>
                    <select
                      value={permission}
                      onChange={(e) => setPermission(e.target.value as 'view' | 'edit' | 'admin')}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="view">Lecture seule</option>
                      <option value="edit">Modification</option>
                      <option value="admin">Administration</option>
                    </select>
                  </div>
                )}

                {/* Liste des emails invités */}
                {invitedEmails.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Personnes invitées
                    </label>
                    <div className="space-y-2">
                      {invitedEmails.map(email => (
                        <div key={email} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded">
                          <span className="text-sm text-gray-700 dark:text-gray-300">{email}</span>
                          <button
                            onClick={() => removeEmail(email)}
                            className="text-red-400 hover:text-red-600"
                          >
                            <FaTimes size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Partage public */}
            {shareType === 'public' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Lien de partage
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={`${window.location.origin}/memory/${selectedMemory.id}`}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <button
                    onClick={copyShareLink}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    <FaCopy />
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={shareMemory}
                className="flex-1 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
              >
                {shareType === 'public' ? 'Rendre public' : 'Partager'}
              </button>
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SharingSystem; 