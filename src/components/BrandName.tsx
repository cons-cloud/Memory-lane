import React from 'react';
import { getProtectedBrandName } from '../utils/brandProtection';

// Composant pour afficher le nom de marque - NE JAMAIS TRADUIRE
const BrandName: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className = '', children }) => {
  // Protection absolue - utilise la fonction sécurisée
  const brandName = getProtectedBrandName();
  
  return (
    <span 
      className={className} 
      data-brand-name="true"
      data-protected="true"
      title="Memory Lane - Nom de marque protégé"
    >
      {brandName}
      {children}
    </span>
  );
};

export default BrandName; 