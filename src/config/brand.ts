// Configuration de la marque - NE JAMAIS TRADUIRE
export const BRAND_CONFIG = {
  // Nom de la marque - TOUJOURS en anglais, JAMAIS traduit
  name: 'Memory Lane',
  
  // Slogan - peut être traduit
  slogan: {
    fr: 'Plateforme de souvenirs numériques contextualisés',
    en: 'Contextualized digital memories platform'
  },
  
  // Description - peut être traduite
  description: {
    fr: 'Gérez vos souvenirs personnels et enrichissez-les avec des émotions, de la météo et des détails contextuels.',
    en: 'Manage your personal memories and enrich them with emotions, weather and contextual details.'
  },
  
  // Couleurs de la marque
  colors: {
    primary: 'from-purple-400 via-pink-500 to-yellow-400',
    secondary: 'from-purple-600 to-pink-500',
    hover: 'from-pink-500 to-yellow-400'
  },
  
  // URLs et domaines
  urls: {
    website: 'https://memorylane.com',
    api: 'https://api.memorylane.com',
    docs: 'https://docs.memorylane.com'
  },
  
  // Informations de contact
  contact: {
    email: 'support@memorylane.com',
    support: 'support@memorylane.com'
  }
};

// Fonction pour obtenir le nom de la marque (TOUJOURS en anglais)
export const getBrandName = (): string => {
  // Protection absolue - retourne toujours "Memory Lane"
  return 'Memory Lane';
};

// Fonction pour obtenir le slogan selon la langue
export const getBrandSlogan = (locale: string = 'fr') => {
  return BRAND_CONFIG.slogan[locale as keyof typeof BRAND_CONFIG.slogan] || BRAND_CONFIG.slogan.fr;
};

// Fonction pour obtenir la description selon la langue
export const getBrandDescription = (locale: string = 'fr') => {
  return BRAND_CONFIG.description[locale as keyof typeof BRAND_CONFIG.description] || BRAND_CONFIG.description.fr;
};

// Constante pour forcer l'utilisation du nom de marque
export const BRAND_NAME = 'Memory Lane' as const; 