import { supabase } from '../supabaseClient';

// Types pour les intégrations
export interface IntegrationConfig {
  id: string;
  name: string;
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  scope: string[];
  authUrl: string;
  tokenUrl: string;
  apiBaseUrl: string;
}

// Configuration des intégrations
export const integrationConfigs: Record<string, IntegrationConfig> = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    clientId: process.env.REACT_APP_INSTAGRAM_CLIENT_ID || '',
    clientSecret: process.env.REACT_APP_INSTAGRAM_CLIENT_SECRET || '',
    redirectUri: `${window.location.origin}/auth/callback/instagram`,
    scope: ['user_profile', 'user_media'],
    authUrl: 'https://api.instagram.com/oauth/authorize',
    tokenUrl: 'https://api.instagram.com/oauth/access_token',
    apiBaseUrl: 'https://graph.instagram.com/v12.0'
  },
  facebook: {
    id: 'facebook',
    name: 'Facebook',
    clientId: process.env.REACT_APP_FACEBOOK_CLIENT_ID || '',
    clientSecret: process.env.REACT_APP_FACEBOOK_CLIENT_SECRET || '',
    redirectUri: `${window.location.origin}/auth/callback/facebook`,
    scope: ['user_posts', 'user_photos', 'user_location'],
    authUrl: 'https://www.facebook.com/v12.0/dialog/oauth',
    tokenUrl: 'https://graph.facebook.com/v12.0/oauth/access_token',
    apiBaseUrl: 'https://graph.facebook.com/v12.0'
  },
  twitter: {
    id: 'twitter',
    name: 'Twitter',
    clientId: process.env.REACT_APP_TWITTER_CLIENT_ID || '',
    clientSecret: process.env.REACT_APP_TWITTER_CLIENT_SECRET || '',
    redirectUri: `${window.location.origin}/auth/callback/twitter`,
    scope: ['tweet.read', 'users.read'],
    authUrl: 'https://twitter.com/i/oauth2/authorize',
    tokenUrl: 'https://api.twitter.com/2/oauth2/token',
    apiBaseUrl: 'https://api.twitter.com/2'
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID || '',
    clientSecret: process.env.REACT_APP_LINKEDIN_CLIENT_SECRET || '',
    redirectUri: `${window.location.origin}/auth/callback/linkedin`,
    scope: ['r_liteprofile', 'r_emailaddress'],
    authUrl: 'https://www.linkedin.com/oauth/v2/authorization',
    tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
    apiBaseUrl: 'https://api.linkedin.com/v2'
  }
};

// Service d'intégration
export class IntegrationService {
  // Générer l'URL d'autorisation OAuth
  static getAuthUrl(provider: string): string {
    const config = integrationConfigs[provider];
    if (!config) {
      throw new Error(`Configuration non trouvée pour ${provider}`);
    }

    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: config.redirectUri,
      scope: config.scope.join(' '),
      response_type: 'code',
      state: this.generateState()
    });

    return `${config.authUrl}?${params.toString()}`;
  }

  // Échanger le code d'autorisation contre un token d'accès
  static async exchangeCodeForToken(provider: string, code: string): Promise<any> {
    const config = integrationConfigs[provider];
    if (!config) {
      throw new Error(`Configuration non trouvée pour ${provider}`);
    }

    const response = await fetch(config.tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        code: code,
        redirect_uri: config.redirectUri,
        grant_type: 'authorization_code'
      })
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de l'échange du token: ${response.statusText}`);
    }

    return await response.json();
  }

  // Récupérer les données de l'utilisateur
  static async getUserData(provider: string, accessToken: string): Promise<any> {
    const config = integrationConfigs[provider];
    if (!config) {
      throw new Error(`Configuration non trouvée pour ${provider}`);
    }

    const endpoints = {
      instagram: '/me?fields=id,username,account_type',
      facebook: '/me?fields=id,name,email',
      twitter: '/users/me',
      linkedin: '/me'
    };

    const endpoint = endpoints[provider as keyof typeof endpoints];
    const response = await fetch(`${config.apiBaseUrl}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération des données: ${response.statusText}`);
    }

    return await response.json();
  }

  // Récupérer les posts/photos récents
  static async getRecentPosts(provider: string, accessToken: string, limit: number = 10): Promise<any[]> {
    const config = integrationConfigs[provider];
    if (!config) {
      throw new Error(`Configuration non trouvée pour ${provider}`);
    }

    const endpoints = {
      instagram: `/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=${limit}`,
      facebook: `/me/posts?fields=id,message,created_time,permalink_url&limit=${limit}`,
      twitter: `/users/me/tweets?max_results=${limit}`,
      linkedin: `/people/~?fields=id,first-name,last-name`
    };

    const endpoint = endpoints[provider as keyof typeof endpoints];
    const response = await fetch(`${config.apiBaseUrl}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération des posts: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Normaliser les données selon le provider
    return this.normalizePosts(provider, data);
  }

  // Normaliser les posts selon le provider
  private static normalizePosts(provider: string, data: any): any[] {
    switch (provider) {
      case 'instagram':
        return data.data?.map((post: any) => ({
          id: post.id,
          type: 'photo',
          content: post.caption,
          mediaUrl: post.media_url,
          thumbnailUrl: post.thumbnail_url,
          permalink: post.permalink,
          timestamp: post.timestamp,
          platform: 'instagram'
        })) || [];
      
      case 'facebook':
        return data.data?.map((post: any) => ({
          id: post.id,
          type: 'post',
          content: post.message,
          permalink: post.permalink_url,
          timestamp: post.created_time,
          platform: 'facebook'
        })) || [];
      
      case 'twitter':
        return data.data?.map((tweet: any) => ({
          id: tweet.id,
          type: 'tweet',
          content: tweet.text,
          timestamp: tweet.created_at,
          platform: 'twitter'
        })) || [];
      
      default:
        return [];
    }
  }

  // Sauvegarder l'intégration dans la base de données
  static async saveIntegration(userId: string, provider: string, accessToken: string, userData: any): Promise<void> {
    const { error } = await supabase
      .from('integrations')
      .upsert({
        user_id: userId,
        provider: provider,
        access_token: accessToken,
        provider_user_id: userData.id,
        provider_username: userData.username || userData.name,
        permissions: integrationConfigs[provider]?.scope || [],
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (error) {
      throw new Error(`Erreur lors de la sauvegarde de l'intégration: ${error.message}`);
    }
  }

  // Récupérer les intégrations d'un utilisateur
  static async getUserIntegrations(userId: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('integrations')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true);

    if (error) {
      throw new Error(`Erreur lors de la récupération des intégrations: ${error.message}`);
    }

    return data || [];
  }

  // Désactiver une intégration
  static async deactivateIntegration(integrationId: string): Promise<void> {
    const { error } = await supabase
      .from('integrations')
      .update({ 
        is_active: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', integrationId);

    if (error) {
      throw new Error(`Erreur lors de la désactivation: ${error.message}`);
    }
  }

  // Générer un état sécurisé pour OAuth
  private static generateState(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }
}

export default IntegrationService; 