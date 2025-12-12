/**
 * Global Application State
 * Used across all modules
 */

import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  avatar?: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  timezone: string;
  currency: string;
}

export interface AppState {
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Property
  property: Property | null;
  setProperty: (property: Property | null) => void;
  
  // Loading
  loading: boolean;
  setLoading: (loading: boolean) => void;
  
  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  
  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  
  // Notifications
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timestamp: Date;
  }>;
  addNotification: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  
  // Logout
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  property: null,
  loading: false,
  sidebarOpen: true,
  theme: 'light',
  notifications: [],
  
  // User actions
  setUser: (user) => set({ user }),
  
  // Property actions
  setProperty: (property) => set({ property }),
  
  // Loading actions
  setLoading: (loading) => set({ loading }),
  
  // Sidebar actions
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  // Theme actions
  setTheme: (theme) => set({ theme }),
  
  // Notification actions
  addNotification: (type, message) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        {
          id: Math.random().toString(36).substring(7),
          type,
          message,
          timestamp: new Date(),
        },
      ],
    })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
  clearNotifications: () => set({ notifications: [] }),
  
  // Logout
  logout: () =>
    set({
      user: null,
      property: null,
      notifications: [],
    }),
}));

