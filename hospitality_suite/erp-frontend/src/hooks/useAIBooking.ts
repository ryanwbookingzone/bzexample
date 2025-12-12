/**
 * AI Booking Hook
 * Connects to Frappe AI booking API
 */

import { useState } from 'react';

export interface AIBookingResult {
  success: boolean;
  intent_id?: string;
  parsed?: {
    activity_type: string;
    date: string;
    time: string;
    guests: number;
    duration_hours?: number;
    budget?: number;
    preferences?: string[];
    confidence: number;
  };
  suggestions?: Array<{
    activity_type: string;
    date: string;
    time: string;
    guests: number;
    price: number;
    is_peak: boolean;
    available: boolean;
    recommendation_score: number;
  }>;
  ai_provider?: string;
  error?: string;
}

export function useAIBooking() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIBookingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parseBookingIntent = async (userInput: string): Promise<AIBookingResult> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/method/hospitality_suite.api.ai_booking.parse_booking_intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          user_input: userInput 
        })
      });
      
      const data = await response.json();
      
      if (data.message?.success) {
        setResult(data.message);
        return data.message;
      } else {
        const errorMsg = data.message?.error || 'AI booking failed';
        setError(errorMsg);
        return { success: false, error: errorMsg };
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Network error';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const createBookingFromIntent = async (intentId: string, suggestionIndex: number = 0) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/method/hospitality_suite.api.ai_booking.create_booking_from_intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          intent_id: intentId,
          suggestion_index: suggestionIndex
        })
      });
      
      const data = await response.json();
      
      if (data.message?.success) {
        return data.message;
      } else {
        throw new Error(data.message?.error || 'Booking creation failed');
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    try {
      const response = await fetch('/api/method/hospitality_suite.api.ai_booking.test_ai_connection');
      const data = await response.json();
      return data.message;
    } catch (err) {
      console.error('AI connection test failed:', err);
      return null;
    }
  };

  return {
    parseBookingIntent,
    createBookingFromIntent,
    testConnection,
    loading,
    result,
    error
  };
}


