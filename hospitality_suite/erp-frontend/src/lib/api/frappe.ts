/**
 * Frappe API Client
 * Helper functions for interacting with Frappe/ERPNext backend
 */

const FRAPPE_URL = process.env.NEXT_PUBLIC_FRAPPE_URL || 'http://localhost:8000';
const API_KEY = process.env.NEXT_PUBLIC_FRAPPE_API_KEY;
const API_SECRET = process.env.NEXT_PUBLIC_FRAPPE_API_SECRET;

interface FrappeResponse<T> {
  data: T;
  message?: string;
}

class FrappeClient {
  private baseUrl: string;
  private headers: HeadersInit;

  constructor() {
    this.baseUrl = FRAPPE_URL;
    this.headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (API_KEY && API_SECRET) {
      this.headers['Authorization'] = `token ${API_KEY}:${API_SECRET}`;
    }
  }

  /**
   * Get a list of documents
   */
  async getList<T>(
    doctype: string,
    filters?: Record<string, any>,
    fields?: string[],
    orderBy?: string,
    limit?: number
  ): Promise<T[]> {
    const params = new URLSearchParams();
    params.append('doctype', doctype);
    
    if (filters) {
      params.append('filters', JSON.stringify(filters));
    }
    if (fields) {
      params.append('fields', JSON.stringify(fields));
    }
    if (orderBy) {
      params.append('order_by', orderBy);
    }
    if (limit) {
      params.append('limit_page_length', limit.toString());
    }

    const response = await fetch(`${this.baseUrl}/api/resource/${doctype}?${params}`, {
      method: 'GET',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result: FrappeResponse<T[]> = await response.json();
    return result.data;
  }

  /**
   * Get a single document
   */
  async getDoc<T>(doctype: string, name: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}/api/resource/${doctype}/${name}`, {
      method: 'GET',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result: FrappeResponse<T> = await response.json();
    return result.data;
  }

  /**
   * Create a new document
   */
  async createDoc<T>(doctype: string, data: Partial<T>): Promise<T> {
    const response = await fetch(`${this.baseUrl}/api/resource/${doctype}`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result: FrappeResponse<T> = await response.json();
    return result.data;
  }

  /**
   * Update an existing document
   */
  async updateDoc<T>(doctype: string, name: string, data: Partial<T>): Promise<T> {
    const response = await fetch(`${this.baseUrl}/api/resource/${doctype}/${name}`, {
      method: 'PUT',
      headers: this.headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result: FrappeResponse<T> = await response.json();
    return result.data;
  }

  /**
   * Delete a document
   */
  async deleteDoc(doctype: string, name: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/resource/${doctype}/${name}`, {
      method: 'DELETE',
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }
  }

  /**
   * Call a whitelisted method
   */
  async call<T>(method: string, args?: Record<string, any>): Promise<T> {
    const response = await fetch(`${this.baseUrl}/api/method/${method}`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(args || {}),
    });

    if (!response.ok) {
      throw new Error(`Frappe API error: ${response.statusText}`);
    }

    const result: FrappeResponse<T> = await response.json();
    return result.data;
  }
}

// Singleton instance
export const frappeClient = new FrappeClient();

// Convenience functions for common operations

/**
 * Get Items (Menu Items, Products, etc.)
 */
export async function getItems(filters?: Record<string, any>) {
  return frappeClient.getList('Item', filters, ['name', 'item_name', 'item_group', 'standard_rate', 'image']);
}

/**
 * Get Customers
 */
export async function getCustomers(filters?: Record<string, any>) {
  return frappeClient.getList('Customer', filters, ['name', 'customer_name', 'email_id', 'mobile_no']);
}

/**
 * Create Sales Order
 */
export async function createSalesOrder(orderData: any) {
  return frappeClient.createDoc('Sales Order', orderData);
}

/**
 * Get Chart of Accounts
 */
export async function getChartOfAccounts(company: string) {
  return frappeClient.getList('Account', { company }, ['name', 'account_name', 'account_type', 'parent_account']);
}

/**
 * Create Journal Entry
 */
export async function createJournalEntry(entryData: any) {
  return frappeClient.createDoc('Journal Entry', entryData);
}

/**
 * Get Bookings (using custom Restaurant Booking DocType from hospitality app)
 */
export async function getRestaurantBookings(filters?: Record<string, any>) {
  return frappeClient.getList('Restaurant Booking', filters);
}

/**
 * Create Restaurant Order
 */
export async function createRestaurantOrder(orderData: any) {
  return frappeClient.createDoc('Restaurant Order', orderData);
}

export default frappeClient;

