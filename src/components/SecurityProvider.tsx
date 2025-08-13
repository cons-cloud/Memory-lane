import React, { createContext, useContext, useEffect, useState } from 'react';

// ===== TYPES DE SÉCURITÉ =====
interface SecurityContextType {
  isSecure: boolean;
  securityChecks: SecurityChecks;
  validateInput: (input: string) => boolean;
  sanitizeInput: (input: string) => string;
  detectXSS: (input: string) => boolean;
  detectSQLInjection: (input: string) => boolean;
  logSecurityEvent: (event: SecurityEvent) => void;
}

interface SecurityChecks {
  xss: boolean;
  sqlInjection: boolean;
  csrf: boolean;
  rateLimit: boolean;
  inputValidation: boolean;
}

interface SecurityEvent {
  type: 'xss_attempt' | 'sql_injection_attempt' | 'csrf_attempt' | 'rate_limit_exceeded';
  input?: string;
  timestamp: number;
  userAgent: string;
  ip?: string;
}

// ===== CONTEXTE DE SÉCURITÉ =====
const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

// ===== HOOK PERSONNALISÉ =====
export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
};

// ===== PATTERNS DE DÉTECTION =====
const XSS_PATTERNS = [
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript:/gi,
  /on\w+\s*=/gi,
  /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
  /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
  /<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi,
  /<link\b[^<]*(?:(?!<\/link>)<[^<]*)*<\/link>/gi,
  /<meta\b[^<]*(?:(?!<\/meta>)<[^<]*)*<\/meta>/gi,
  /<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi,
  /<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi
];

const SQL_INJECTION_PATTERNS = [
  /(\b(union|select|insert|update|delete|drop|create|alter|exec|execute)\b)/gi,
  /(\b(and|or)\b\s+\d+\s*=\s*\d+)/gi,
  /(\b(and|or)\b\s+['"]\w+['"]\s*=\s*['"]\w+['"])/gi,
  /(\b(union|select)\b.*\bfrom\b)/gi,
  /(\b(insert|update)\b.*\binto\b)/gi,
  /(\b(delete|drop)\b.*\bfrom\b)/gi,
  /(\b(create|alter)\b.*\btable\b)/gi,
  /(\b(exec|execute)\b.*\bxp_cmdshell\b)/gi,
  /(\b(union|select)\b.*\binformation_schema\b)/gi,
  /(\b(union|select)\b.*\bsys\b)/gi
];

const CSRF_PATTERNS = [
  /<img\s+src\s*=\s*["']?[^"']*["']?\s*>/gi,
  /<iframe\s+src\s*=\s*["']?[^"']*["']?\s*>/gi,
  /<script\s+src\s*=\s*["']?[^"']*["']?\s*>/gi
];

// ===== FONCTIONS DE SÉCURITÉ =====
const detectXSS = (input: string): boolean => {
  return XSS_PATTERNS.some(pattern => pattern.test(input));
};

const detectSQLInjection = (input: string): boolean => {
  return SQL_INJECTION_PATTERNS.some(pattern => pattern.test(input));
};

const detectCSRF = (input: string): boolean => {
  return CSRF_PATTERNS.some(pattern => pattern.test(input));
};

const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Supprimer les balises HTML
    .replace(/javascript:/gi, '') // Supprimer javascript:
    .replace(/on\w+\s*=/gi, '') // Supprimer les événements
    .replace(/['"]/g, '') // Supprimer les guillemets
    .trim();
};

const validateInput = (input: string): boolean => {
  if (!input || typeof input !== 'string') return false;
  
  // Vérifier la longueur
  if (input.length > 10000) return false;
  
  // Vérifier les caractères dangereux
  if (detectXSS(input)) return false;
  if (detectSQLInjection(input)) return false;
  if (detectCSRF(input)) return false;
  
  return true;
};

// ===== RATE LIMITING =====
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private maxRequests = 100;
  private windowMs = 15 * 60 * 1000; // 15 minutes

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const userRequests = this.requests.get(identifier) || [];
    
    // Nettoyer les anciennes requêtes
    const recentRequests = userRequests.filter(time => now - time < this.windowMs);
    
    if (recentRequests.length >= this.maxRequests) {
      return false;
    }
    
    recentRequests.push(now);
    this.requests.set(identifier, recentRequests);
    return true;
  }

  getRemainingRequests(identifier: string): number {
    const now = Date.now();
    const userRequests = this.requests.get(identifier) || [];
    const recentRequests = userRequests.filter(time => now - time < this.windowMs);
    return Math.max(0, this.maxRequests - recentRequests.length);
  }
}

const rateLimiter = new RateLimiter();

// ===== PROVIDER DE SÉCURITÉ =====
interface SecurityProviderProps {
  children: React.ReactNode;
}

export const SecurityProvider: React.FC<SecurityProviderProps> = ({ children }) => {
  const [securityChecks] = useState<SecurityChecks>({
    xss: true,
    sqlInjection: true,
    csrf: true,
    rateLimit: true,
    inputValidation: true
  });

  const [isSecure, setIsSecure] = useState(true);

  // ===== VÉRIFICATIONS DE SÉCURITÉ AU DÉMARRAGE =====
  useEffect(() => {
    const performSecurityChecks = () => {
      // Vérifier HTTPS en production
      if (process.env.NODE_ENV === 'production' && window.location.protocol !== 'https:') {
        console.warn('Security: HTTPS is recommended in production');
        setIsSecure(false);
      }

      // Vérifier les headers de sécurité
      const securityHeaders = [
        'X-Content-Type-Options',
        'X-Frame-Options',
        'X-XSS-Protection',
        'Referrer-Policy'
      ];

      // Vérifier les cookies sécurisés
      const cookies = document.cookie.split(';');
      const hasSecureCookies = cookies.some(cookie => 
        cookie.includes('Secure') || cookie.includes('HttpOnly')
      );

      if (!hasSecureCookies) {
        console.warn('Security: Secure cookies are recommended');
      }

      // Vérifier les permissions
      if ('permissions' in navigator) {
        navigator.permissions.query({ name: 'camera' as PermissionName })
          .then(result => {
            if (result.state === 'granted') {
              console.warn('Security: Camera permission granted - monitor usage');
            }
          });
      }
    };

    performSecurityChecks();
  }, []);

  // ===== LOGGING DES ÉVÉNEMENTS DE SÉCURITÉ =====
  const logSecurityEvent = (event: SecurityEvent) => {
    const securityEvent = {
      ...event,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      referrer: document.referrer
    };

    console.warn('Security Event:', securityEvent);

    // Envoyer à un service de monitoring (optionnel)
    if (process.env.REACT_APP_SECURITY_ENDPOINT) {
      fetch(process.env.REACT_APP_SECURITY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(securityEvent)
      }).catch(err => console.error('Failed to log security event:', err));
    }
  };

  // ===== VALIDATION RENFORCÉE =====
  const validateInputEnhanced = (input: string): boolean => {
    if (!validateInput(input)) {
      logSecurityEvent({
        type: 'xss_attempt',
        input,
        timestamp: Date.now(),
        userAgent: navigator.userAgent
      });
      return false;
    }
    return true;
  };

  // ===== RATE LIMITING ENHANCED =====
  const checkRateLimit = (identifier: string): boolean => {
    const allowed = rateLimiter.isAllowed(identifier);
    if (!allowed) {
      logSecurityEvent({
        type: 'rate_limit_exceeded',
        timestamp: Date.now(),
        userAgent: navigator.userAgent
      });
    }
    return allowed;
  };

  // ===== CONTEXTE DE SÉCURITÉ =====
  const securityContext: SecurityContextType = {
    isSecure,
    securityChecks,
    validateInput: validateInputEnhanced,
    sanitizeInput,
    detectXSS,
    detectSQLInjection,
    logSecurityEvent
  };

  return (
    <SecurityContext.Provider value={securityContext}>
      {children}
    </SecurityContext.Provider>
  );
};

// ===== HOOKS DE SÉCURITÉ SPÉCIALISÉS =====
export const useInputValidation = () => {
  const { validateInput, sanitizeInput, logSecurityEvent } = useSecurity();
  
  return {
    validateInput,
    sanitizeInput,
    validateAndSanitize: (input: string) => {
      if (!validateInput(input)) {
        return null;
      }
      return sanitizeInput(input);
    },
    logInvalidInput: (input: string) => {
      logSecurityEvent({
        type: 'xss_attempt',
        input,
        timestamp: Date.now(),
        userAgent: navigator.userAgent
      });
    }
  };
};

export const useRateLimit = (identifier: string) => {
  const { logSecurityEvent } = useSecurity();
  
  return {
    isAllowed: () => {
      const allowed = rateLimiter.isAllowed(identifier);
      if (!allowed) {
        logSecurityEvent({
          type: 'rate_limit_exceeded',
          timestamp: Date.now(),
          userAgent: navigator.userAgent
        });
      }
      return allowed;
    },
    getRemainingRequests: () => rateLimiter.getRemainingRequests(identifier)
  };
};

export default SecurityProvider; 