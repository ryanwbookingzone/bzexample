/**
 * Frappe API Client
 * Handles all communication with the Frappe backend
 */

interface FrappeConfig {
  url: string;
  apiKey?: string;
  apiSecret?: string;
}

class FrappeClient {
  private config: FrappeConfig;

  constructor(config: FrappeConfig) {
    this.config = config;
  }

  /**
   * Make a request to Frappe API
   */
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.config.url}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Add API key authentication if available
    if (this.config.apiKey && this.config.apiSecret) {
      headers['Authorization'] = `token ${this.config.apiKey}:${this.config.apiSecret}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`Frappe API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Frappe API request failed:', error);
      throw error;
    }
  }

  /**
   * Get a list of documents from a DocType
   */
  async getList(doctype: string, options: {
    fields?: string[];
    filters?: Record<string, any>;
    limit?: number;
    orderBy?: string;
  } = {}) {
    const params = new URLSearchParams();
    
    if (options.fields) {
      params.append('fields', JSON.stringify(options.fields));
    }
    
    if (options.filters) {
      params.append('filters', JSON.stringify(options.filters));
    }
    
    if (options.limit) {
      params.append('limit_page_length', options.limit.toString());
    }
    
    if (options.orderBy) {
      params.append('order_by', options.orderBy);
    }

    const endpoint = `/api/resource/${doctype}?${params.toString()}`;
    const response = await this.request(endpoint);
    return response.data;
  }

  /**
   * Get a single document by name
   */
  async getDoc(doctype: string, name: string) {
    const endpoint = `/api/resource/${doctype}/${name}`;
    const response = await this.request(endpoint);
    return response.data;
  }

  /**
   * Create a new document
   */
  async createDoc(doctype: string, data: Record<string, any>) {
    const endpoint = `/api/resource/${doctype}`;
    const response = await this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data;
  }

  /**
   * Update an existing document
   */
  async updateDoc(doctype: string, name: string, data: Record<string, any>) {
    const endpoint = `/api/resource/${doctype}/${name}`;
    const response = await this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response.data;
  }

  /**
   * Delete a document
   */
  async deleteDoc(doctype: string, name: string) {
    const endpoint = `/api/resource/${doctype}/${name}`;
    await this.request(endpoint, {
      method: 'DELETE',
    });
  }

  /**
   * Call a whitelisted Frappe method
   */
  async call(method: string, args: Record<string, any> = {}) {
    const endpoint = `/api/method/${method}`;
    const response = await this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(args),
    });
    return response.message;
  }
}

// Create singleton instance
export const frappeClient = new FrappeClient({
  url: process.env.FRAPPE_API_URL || 'http://localhost:8000',
  apiKey: process.env.FRAPPE_API_KEY,
  apiSecret: process.env.FRAPPE_API_SECRET,
});

export default frappeClient;

/**
 * Check if Frappe backend is available
 */
export async function isFrappeAvailable(): Promise<boolean> {
  try {
    const response = await fetch(`${process.env.FRAPPE_API_URL || 'http://localhost:8000'}/api/method/ping`);
    return response.ok;
  } catch (error) {
    return false;
  }
}
