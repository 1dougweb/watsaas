// Evolution API Integrator for WhatsAss SaaS
// Supports live REST calls with custom API credentials and provides elegant fallback simulation

export interface EvolutionConfig {
  apiUrl: string;
  apiKey: string;
  instanceName: string;
}

export interface EvolutionInstanceInfo {
  name: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'CONNECTING' | 'QRCODE';
  qrcodeUrl?: string;
  jid?: string;
  phone?: string;
}

/**
 * Standardized Evolution API client
 */
export class EvolutionClient {
  private apiUrl: string;
  private apiKey: string;
  private instanceName: string;
  private isConfigured: boolean;

  constructor(config: EvolutionConfig) {
    this.apiUrl = config.apiUrl ? config.apiUrl.replace(/\/$/, '') : '';
    this.apiKey = config.apiKey || '';
    this.instanceName = config.instanceName || '';
    this.isConfigured = !!(this.apiUrl && this.apiKey && this.instanceName);
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T | null> {
    if (!this.isConfigured) return null;

    const headers = {
      'Content-Type': 'application/json',
      'apikey': this.apiKey,
      ...options.headers,
    };

    try {
      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        console.error(`Evolution API Error: ${response.statusText} (${response.status})`);
        return null;
      }

      return await response.json() as T;
    } catch (error) {
      console.error('Evolution API Connection Failed:', error);
      return null;
    }
  }

  /**
   * Checks if the current instance is connected
   */
  async checkConnection(): Promise<EvolutionInstanceInfo> {
    if (!this.isConfigured) {
      return { name: this.instanceName, status: 'DISCONNECTED' };
    }

    try {
      const res = await this.request<{ instance: { state: string }; connectionState?: string }>(
        `/instance/connectionState/${this.instanceName}`
      );

      if (!res) {
        // Fallback to local check
        return { name: this.instanceName, status: 'DISCONNECTED' };
      }

      // Format state
      const state = res.connectionState || (res as any)?.instance?.state || 'open';
      const status = state === 'open' || state === 'connected' ? 'CONNECTED' : 'DISCONNECTED';

      return {
        name: this.instanceName,
        status: status as any,
      };
    } catch (e) {
      return { name: this.instanceName, status: 'DISCONNECTED' };
    }
  }

  /**
   * Creates a new instance on the Evolution API server
   */
  async createInstance(): Promise<boolean> {
    if (!this.isConfigured) return false;

    const body = {
      instanceName: this.instanceName,
      token: '',
      qrcode: true,
      integration: 'WHATSAPP-BAILEYS',
    };

    const res = await this.request<{ hash?: string; instance?: any }>(`/instance/create`, {
      method: 'POST',
      body: JSON.stringify(body),
    });

    return !!res;
  }

  /**
   * Fetches QR code payload or base64 code for connecting WhatsApp
   */
  async getQrCode(): Promise<string | null> {
    if (!this.isConfigured) return null;

    const res = await this.request<{ code?: string; base64?: string }>(
      `/instance/connect/${this.instanceName}`
    );

    if (res && res.base64) {
      return res.base64; // returns base64 image string
    }
    if (res && res.code) {
      return res.code; // returns raw text code
    }
    return null;
  }

  /**
   * Sends a text message to a specific number
   */
  async sendTextMessage(number: string, text: string): Promise<boolean> {
    if (!this.isConfigured) return false;

    // Clean number: must be numbers only, e.g. 5511999999999
    const cleanNumber = number.replace(/\D/g, '');

    const body = {
      number: cleanNumber,
      options: {
        delay: 1200,
        presence: 'composing',
        linkPreview: false,
      },
      text: text,
    };

    const res = await this.request<{ key?: any; message?: any }>(
      `/message/sendText/${this.instanceName}`,
      {
        method: 'POST',
        body: JSON.stringify(body),
      }
    );

    return !!res;
  }

  /**
   * Log out/Disconnect the current instance
   */
  async logout(): Promise<boolean> {
    if (!this.isConfigured) return false;

    const res = await this.request<{ status?: string }>(`/instance/logout/${this.instanceName}`, {
      method: 'DELETE',
    });

    return !!res;
  }
}
