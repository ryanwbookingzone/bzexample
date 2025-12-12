/**
 * API Client for Hospitality ERP
 * Connects frontend to backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: any;
  headers?: Record<string, string>;
}

class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    
    // Load token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }

  /**
   * Set authentication token
   */
  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  /**
   * Clear authentication token
   */
  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  /**
   * Get authentication token
   */
  getToken(): string | null {
    return this.token;
  }

  /**
   * Make HTTP request
   */
  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { method = 'GET', body, headers = {} } = options;

    const config: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    // Add authentication token if available
    if (this.token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${this.token}`,
      };
    }

    // Add body if present
    if (body) {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);

      // Handle 401 Unauthorized
      if (response.status === 401) {
        this.clearToken();
        // Optionally redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        throw new Error('Unauthorized');
      }

      // Parse response
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // ==========================================
  // AUTH ENDPOINTS
  // ==========================================

  async login(email: string, password: string) {
    const data = await this.request<any>('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    
    if (data.success && data.data.token) {
      this.setToken(data.data.token);
    }
    
    return data;
  }

  async register(email: string, password: string, name: string, role?: string) {
    const data = await this.request<any>('/auth/register', {
      method: 'POST',
      body: { email, password, name, role },
    });
    
    if (data.success && data.data.token) {
      this.setToken(data.data.token);
    }
    
    return data;
  }

  async getCurrentUser() {
    return this.request<any>('/auth/me');
  }

  logout() {
    this.clearToken();
  }

  // ==========================================
  // GENERIC CRUD METHODS
  // ==========================================

  async get<T>(endpoint: string, params?: Record<string, any>) {
    let url = endpoint;
    
    if (params) {
      const queryString = new URLSearchParams(params).toString();
      url += `?${queryString}`;
    }
    
    return this.request<T>(url);
  }

  async post<T>(endpoint: string, body: any) {
    return this.request<T>(endpoint, { method: 'POST', body });
  }

  async put<T>(endpoint: string, body: any) {
    return this.request<T>(endpoint, { method: 'PUT', body });
  }

  async delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // ==========================================
  // RESERVATIONS
  // ==========================================

  async getReservations(params?: Record<string, any>) {
    return this.get('/reservations', params);
  }

  async getReservation(id: string) {
    return this.get(`/reservations/${id}`);
  }

  async createReservation(data: any) {
    return this.post('/reservations', data);
  }

  async updateReservation(id: string, data: any) {
    return this.put(`/reservations/${id}`, data);
  }

  async deleteReservation(id: string) {
    return this.delete(`/reservations/${id}`);
  }

  async getReservationStats() {
    return this.get('/reservations/stats/summary');
  }

  // ==========================================
  // FRONT DESK
  // ==========================================

  async getFolios(params?: Record<string, any>) {
    return this.get('/frontdesk/folios', params);
  }

  async getFolio(id: string) {
    return this.get(`/frontdesk/folios/${id}`);
  }

  async addCharge(folioId: string, data: any) {
    return this.post(`/frontdesk/folios/${folioId}/charges`, data);
  }

  async addPayment(folioId: string, data: any) {
    return this.post(`/frontdesk/folios/${folioId}/payments`, data);
  }

  // ==========================================
  // HOUSEKEEPING
  // ==========================================

  async getTasks(params?: Record<string, any>) {
    return this.get('/housekeeping/tasks', params);
  }

  async createTask(data: any) {
    return this.post('/housekeeping/tasks', data);
  }

  async updateTask(id: string, data: any) {
    return this.put(`/housekeeping/tasks/${id}`, data);
  }

  // ==========================================
  // POS
  // ==========================================

  async getOrders(params?: Record<string, any>) {
    return this.get('/pos/orders', params);
  }

  async createOrder(data: any) {
    return this.post('/pos/orders', data);
  }

  async updateOrder(id: string, data: any) {
    return this.put(`/pos/orders/${id}`, data);
  }

  // ==========================================
  // INVENTORY
  // ==========================================

  async getInventoryItems(params?: Record<string, any>) {
    return this.get('/inventory/items', params);
  }

  async createInventoryItem(data: any) {
    return this.post('/inventory/items', data);
  }

  async updateInventoryItem(id: string, data: any) {
    return this.put(`/inventory/items/${id}`, data);
  }

  // ==========================================
  // CRM
  // ==========================================

  async getGuests(params?: Record<string, any>) {
    return this.get('/crm/guests', params);
  }

  async getGuest(id: string) {
    return this.get(`/crm/guests/${id}`);
  }

  async createGuest(data: any) {
    return this.post('/crm/guests', data);
  }

  async updateGuest(id: string, data: any) {
    return this.put(`/crm/guests/${id}`, data);
  }

  // ==========================================
  // FINANCE
  // ==========================================

  async getTransactions(params?: Record<string, any>) {
    return this.get('/finance/transactions', params);
  }

  async createTransaction(data: any) {
    return this.post('/finance/transactions', data);
  }

  // ==========================================
  // REPORTS
  // ==========================================

  async getOccupancyReport() {
    return this.get('/reports/occupancy');
  }

  async getRevenueReport() {
    return this.get('/reports/revenue');
  }

  async getFlashReport() {
    return this.get('/reports/flash');
  }

  // ==========================================
  // EVENTS
  // ==========================================

  async getEvents(params?: Record<string, any>) {
    return this.get('/events/bookings', params);
  }

  async createEvent(data: any) {
    return this.post('/events/bookings', data);
  }

  // ==========================================
  // MAINTENANCE
  // ==========================================

  async getWorkOrders(params?: Record<string, any>) {
    return this.get('/maintenance/workorders', params);
  }

  async createWorkOrder(data: any) {
    return this.post('/maintenance/workorders', data);
  }

  // ==========================================
  // PURCHASING
  // ==========================================

  async getPurchaseOrders(params?: Record<string, any>) {
    return this.get('/purchasing/pos', params);
  }

  async createPurchaseOrder(data: any) {
    return this.post('/purchasing/pos', data);
  }

  // ==========================================
  // HR
  // ==========================================

  async getEmployees(params?: Record<string, any>) {
    return this.get('/hr/employees', params);
  }

  async createEmployee(data: any) {
    return this.post('/hr/employees', data);
  }

  // ==========================================
  // SETTINGS
  // ==========================================

  async getPropertySettings() {
    return this.get('/settings/property');
  }

  async updatePropertySettings(data: any) {
    return this.put('/settings/property', data);
  }
}

// Export singleton instance
export const apiClient = new APIClient(API_BASE_URL);

// Export class for testing
export default APIClient;
