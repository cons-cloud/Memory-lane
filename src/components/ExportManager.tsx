import React, { useState } from 'react';
import { FaUpload, FaFilePdf, FaFileAlt, FaCloudDownloadAlt } from 'react-icons/fa';
import { Memory } from '../types';

interface ExportManagerProps {
  memories: Memory[];
  onImport: (memories: Memory[]) => void;
  className?: string;
}

const ExportManager: React.FC<ExportManagerProps> = ({ 
  memories, 
  onImport, 
  className = '' 
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const exportToJSON = () => {
    setIsExporting(true);
    
    try {
      const dataStr = JSON.stringify(memories, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `memories-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    
    try {
      // Simulation d'export PDF (dans un vrai projet, utiliser jsPDF ou similaire)
      const pdfContent = `
        <html>
          <head>
            <title>Mes Souvenirs - Memory Lane</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .memory { margin-bottom: 20px; padding: 10px; border: 1px solid #ccc; }
              .title { font-size: 18px; font-weight: bold; color: #333; }
              .date { color: #666; font-size: 14px; }
              .description { margin-top: 10px; }
              .metadata { font-size: 12px; color: #888; margin-top: 5px; }
            </style>
          </head>
          <body>
            <h1>Mes Souvenirs - Memory Lane</h1>
            <p>Exporté le ${new Date().toLocaleDateString('fr-FR')}</p>
            ${memories.map(memory => `
              <div class="memory">
                <div class="title">${memory.title}</div>
                <div class="date">${new Date(memory.date).toLocaleDateString('fr-FR')}</div>
                ${memory.description ? `<div class="description">${memory.description}</div>` : ''}
                <div class="metadata">
                  ${memory.emotion ? `Émotion: ${memory.emotion} ` : ''}
                  ${memory.weather ? `Météo: ${memory.weather} ` : ''}
                  ${memory.mood_score ? `Humeur: ${memory.mood_score}/10` : ''}
                </div>
              </div>
            `).join('')}
          </body>
        </html>
      `;

      const blob = new Blob([pdfContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `memories-${new Date().toISOString().split('T')[0]}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur lors de l\'export PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    setImportError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedMemories = JSON.parse(content);
        
        if (Array.isArray(importedMemories)) {
          onImport(importedMemories);
        } else {
          setImportError('Format de fichier invalide. Le fichier doit contenir un tableau de souvenirs.');
        }
      } catch (error) {
        setImportError('Erreur lors de la lecture du fichier. Vérifiez que c\'est un fichier JSON valide.');
      } finally {
        setIsImporting(false);
      }
    };

    reader.readAsText(file);
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg ${className}`}>
              <div className="flex items-center mb-6">
          <FaCloudDownloadAlt className="text-2xl text-pink-500 mr-3" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Export et Import
          </h3>
        </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Export */}
        <div className="space-y-4">
          <h4 className="text-lg font-medium text-gray-900 dark:text-white">
            Exporter vos souvenirs
          </h4>
          
          <div className="space-y-3">
            <button
              onClick={exportToJSON}
              disabled={isExporting || memories.length === 0}
              className="w-full flex items-center justify-center px-4 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              <FaFileAlt className="mr-2" />
              {isExporting ? 'Export en cours...' : 'Exporter en JSON'}
            </button>

            <button
              onClick={exportToPDF}
              disabled={isExporting || memories.length === 0}
              className="w-full flex items-center justify-center px-4 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              <FaFilePdf className="mr-2" />
              {isExporting ? 'Export en cours...' : 'Exporter en PDF'}
            </button>
          </div>

          {memories.length === 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Aucun souvenir à exporter pour le moment.
            </p>
          )}
        </div>

        {/* Import */}
        <div className="space-y-4">
          <h4 className="text-lg font-medium text-gray-900 dark:text-white">
            Importer des souvenirs
          </h4>
          
          <div className="space-y-3">
            <label className="w-full flex items-center justify-center px-4 py-3 rounded-lg bg-green-500 text-white hover:bg-green-600 cursor-pointer transition-colors">
              <FaUpload className="mr-2" />
              {isImporting ? 'Import en cours...' : 'Importer depuis un fichier'}
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
                disabled={isImporting}
              />
            </label>
          </div>

          {importError && (
            <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-sm">
              {importError}
            </div>
          )}

          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p className="mb-2">Format supporté :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Fichiers JSON (.json)</li>
              <li>Structure : tableau d'objets souvenirs</li>
              <li>Champs requis : title, date</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Statistiques d'export */}
      {memories.length > 0 && (
        <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <h5 className="font-medium text-gray-900 dark:text-white mb-2">
            Statistiques d'export
          </h5>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Souvenirs à exporter :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {memories.length}
              </span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Période :</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {memories.length > 0 ? 
                  `${new Date(memories[memories.length - 1].date).toLocaleDateString('fr-FR')} - ${new Date(memories[0].date).toLocaleDateString('fr-FR')}` : 
                  'N/A'
                }
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportManager; 