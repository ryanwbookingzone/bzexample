"use client";

import { Toaster, toast as hotToast } from 'react-hot-toast';

/**
 * Toast Notification System
 * Replaces all alert() calls with beautiful toast notifications
 */

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        duration: 4000,
        style: {
          background: '#363636',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
          fontSize: '14px',
          maxWidth: '500px',
        },
        success: {
          duration: 3000,
          iconTheme: {
            primary: '#10b981',
            secondary: '#fff',
          },
        },
        error: {
          duration: 5000,
          iconTheme: {
            primary: '#ef4444',
            secondary: '#fff',
          },
        },
        loading: {
          duration: Infinity,
        },
      }}
    />
  );
}

// Convenience wrapper functions
export const toast = {
  success: (message: string) => {
    hotToast.success(message);
  },
  
  error: (message: string, error?: Error | unknown) => {
    const errorMessage = error instanceof Error ? error.message : String(error || '');
    hotToast.error(errorMessage ? `${message}: ${errorMessage}` : message);
  },
  
  loading: (message: string) => {
    return hotToast.loading(message);
  },
  
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return hotToast.promise(promise, messages);
  },
  
  custom: (message: string) => {
    hotToast(message);
  },
  
  dismiss: (toastId?: string) => {
    hotToast.dismiss(toastId);
  },
};

export default toast;

