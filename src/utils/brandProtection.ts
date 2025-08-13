// Protection absolue du nom de marque - NE JAMAIS MODIFIER
export const PROTECTED_BRAND_NAME = 'Memory Lane' as const;

// Fonction pour vérifier que le nom de marque n'a pas été modifié
export const validateBrandName = (name: string): boolean => {
  return name === PROTECTED_BRAND_NAME;
};

// Fonction pour forcer l'utilisation du nom de marque correct
export const getProtectedBrandName = (): string => {
  // Vérification de sécurité
  if (PROTECTED_BRAND_NAME !== 'Memory Lane') {
    console.error('⚠️ ATTENTION: Le nom de marque a été modifié !');
    return 'Memory Lane'; // Fallback de sécurité
  }
  return PROTECTED_BRAND_NAME;
};

// Hook pour s'assurer que le nom de marque est correct
export const useBrandName = () => {
  return {
    name: getProtectedBrandName(),
    validate: () => validateBrandName(getProtectedBrandName())
  };
};

// Constantes pour éviter les erreurs de frappe
export const BRAND_CONSTANTS = {
  NAME: 'Memory Lane',
  DOMAIN: 'memorylane.com',
  EMAIL: 'support@memorylane.com',
  API_URL: 'https://api.memorylane.com'
} as const; 