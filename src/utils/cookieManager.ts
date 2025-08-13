// Gestionnaire de cookies optimisé pour Memory Lane
export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export interface Cookie {
  name: string;
  value: string;
  expires?: Date;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None';
}

class CookieManager {
  private static instance: CookieManager;
  private preferences: CookiePreferences;
  private readonly STORAGE_KEY = 'memory_lane_cookie_preferences';
  private readonly COOKIE_PREFIX = 'ml_';

  private constructor() {
    this.preferences = this.loadPreferences();
  }

  public static getInstance(): CookieManager {
    if (!CookieManager.instance) {
      CookieManager.instance = new CookieManager();
    }
    return CookieManager.instance;
  }

  // ===== GESTION DES PRÉFÉRENCES =====
  private loadPreferences(): CookiePreferences {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Erreur lors du chargement des préférences cookies:', error);
    }

    // Préférences par défaut
    return {
      essential: true,
      analytics: false,
      marketing: false,
      preferences: false
    };
  }

  public savePreferences(preferences: CookiePreferences): void {
    try {
      this.preferences = preferences;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(preferences));
      this.applyPreferences();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des préférences:', error);
    }
  }

  public getPreferences(): CookiePreferences {
    return { ...this.preferences };
  }

  // ===== GESTION DES COOKIES =====
  public setCookie(name: string, value: string, options: Partial<Cookie> = {}): void {
    const cookieType = this.getCookieType(name);
    
    // Vérifier si le type de cookie est autorisé
    if (!this.isCookieAllowed(cookieType)) {
      return;
    }

    const cookie: Cookie = {
      name: this.COOKIE_PREFIX + name,
      value: encodeURIComponent(value),
      expires: options.expires,
      path: options.path || '/',
      domain: options.domain,
      secure: options.secure || window.location.protocol === 'https:',
      sameSite: options.sameSite || 'Lax'
    };

    let cookieString = `${cookie.name}=${cookie.value}`;
    
    if (cookie.expires) {
      cookieString += `; expires=${cookie.expires.toUTCString()}`;
    }
    
    if (cookie.path) {
      cookieString += `; path=${cookie.path}`;
    }
    
    if (cookie.domain) {
      cookieString += `; domain=${cookie.domain}`;
    }
    
    if (cookie.secure) {
      cookieString += '; secure';
    }
    
    if (cookie.sameSite) {
      cookieString += `; samesite=${cookie.sameSite}`;
    }

    document.cookie = cookieString;
  }

  public getCookie(name: string): string | null {
    const cookieName = this.COOKIE_PREFIX + name;
    const cookies = document.cookie.split(';');
    
    for (const cookie of cookies) {
      const [cookieNamePart, cookieValue] = cookie.trim().split('=');
      if (cookieNamePart === cookieName) {
        return decodeURIComponent(cookieValue);
      }
    }
    
    return null;
  }

  public deleteCookie(name: string, path: string = '/'): void {
    const cookieName = this.COOKIE_PREFIX + name;
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}`;
  }

  // ===== TYPES DE COOKIES =====
  private getCookieType(name: string): keyof CookiePreferences {
    const analyticsCookies = ['analytics', 'ga_', 'gtm_', 'fb_'];
    const marketingCookies = ['marketing', 'ads_', 'social_', 'tracking_'];
    const preferenceCookies = ['theme', 'language', 'settings', 'preferences'];
    const essentialCookies = ['session', 'auth', 'security', 'csrf'];

    const lowerName = name.toLowerCase();
    
    if (analyticsCookies.some(cookie => lowerName.includes(cookie))) {
      return 'analytics';
    }
    
    if (marketingCookies.some(cookie => lowerName.includes(cookie))) {
      return 'marketing';
    }
    
    if (preferenceCookies.some(cookie => lowerName.includes(cookie))) {
      return 'preferences';
    }
    
    if (essentialCookies.some(cookie => lowerName.includes(cookie))) {
      return 'essential';
    }
    
    return 'essential'; // Par défaut
  }

  private isCookieAllowed(type: keyof CookiePreferences): boolean {
    return this.preferences[type];
  }

  // ===== APPLICATION DES PRÉFÉRENCES =====
  private applyPreferences(): void {
    // Supprimer les cookies non autorisés
    this.cleanupUnauthorizedCookies();
    
    // Appliquer les préférences
    if (this.preferences.preferences) {
      this.loadUserPreferences();
    }
    
    if (this.preferences.analytics) {
      this.initializeAnalytics();
    }
    
    if (this.preferences.marketing) {
      this.initializeMarketing();
    }
  }

  private cleanupUnauthorizedCookies(): void {
    const allCookies = document.cookie.split(';');
    
    for (const cookie of allCookies) {
      const [name] = cookie.trim().split('=');
      const cookieName = name.replace(this.COOKIE_PREFIX, '');
      const cookieType = this.getCookieType(cookieName);
      
      if (!this.isCookieAllowed(cookieType)) {
        this.deleteCookie(cookieName);
      }
    }
  }

  // ===== FONCTIONNALITÉS SPÉCIALISÉES =====
  private loadUserPreferences(): void {
    const theme = this.getCookie('theme') || 'light';
    const language = this.getCookie('language') || 'fr';
    
    // Appliquer le thème
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Appliquer la langue
    document.documentElement.lang = language;
  }

  private initializeAnalytics(): void {
    // Initialiser Google Analytics si autorisé
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted'
      });
    }
  }

  private initializeMarketing(): void {
    // Initialiser les cookies marketing si autorisé
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    }
  }

  // ===== UTILITAIRES =====
  public getAllCookies(): Record<string, string> {
    const cookies: Record<string, string> = {};
    const allCookies = document.cookie.split(';');
    
    for (const cookie of allCookies) {
      const [name, value] = cookie.trim().split('=');
      if (name.startsWith(this.COOKIE_PREFIX)) {
        const cookieName = name.replace(this.COOKIE_PREFIX, '');
        cookies[cookieName] = decodeURIComponent(value);
      }
    }
    
    return cookies;
  }

  public clearAllCookies(): void {
    const cookies = this.getAllCookies();
    for (const name of Object.keys(cookies)) {
      this.deleteCookie(name);
    }
  }

  public getCookieInfo(): {
    total: number;
    byType: Record<keyof CookiePreferences, number>;
    size: number;
  } {
    const cookies = this.getAllCookies();
    const byType: Record<keyof CookiePreferences, number> = {
      essential: 0,
      analytics: 0,
      marketing: 0,
      preferences: 0
    };
    
    let totalSize = 0;
    
    for (const [name, value] of Object.entries(cookies)) {
      const type = this.getCookieType(name);
      byType[type]++;
      totalSize += name.length + value.length;
    }
    
    return {
      total: Object.keys(cookies).length,
      byType,
      size: totalSize
    };
  }

  // ===== EXPORT/IMPORT =====
  public exportPreferences(): string {
    return JSON.stringify({
      preferences: this.preferences,
      cookies: this.getAllCookies(),
      timestamp: new Date().toISOString()
    });
  }

  public importPreferences(data: string): boolean {
    try {
      const imported = JSON.parse(data);
      if (imported.preferences) {
        this.savePreferences(imported.preferences);
        return true;
      }
    } catch (error) {
      console.error('Erreur lors de l\'import des préférences:', error);
    }
    return false;
  }
}

// Déclaration globale pour TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export default CookieManager; 