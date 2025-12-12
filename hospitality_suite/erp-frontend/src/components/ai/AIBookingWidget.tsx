'use client';

/**
 * AI Booking Widget
 * Natural language booking input with suggestions
 */

import { useState } from 'react';
import { useAIBooking } from '@/hooks/useAIBooking';
import { Sparkles, Calendar, Clock, Users, DollarSign, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface AIBookingWidgetProps {
  onBookingCreated?: (bookingId: string) => void;
  className?: string;
}

export function AIBookingWidget({ onBookingCreated, className = '' }: AIBookingWidgetProps) {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { parseBookingIntent, createBookingFromIntent, loading, result, error } = useAIBooking();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    
    const aiResult = await parseBookingIntent(input);
    if (aiResult.success && aiResult.suggestions && aiResult.suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSelectSuggestion = async (index: number) => {
    if (!result?.intent_id) return;
    
    try {
      const booking = await createBookingFromIntent(result.intent_id, index);
      if (booking.success) {
        setShowSuggestions(false);
        setInput('');
        if (onBookingCreated) {
          onBookingCreated(booking.booking_id);
        }
        alert(`✅ Booking created! ID: ${booking.booking_id}`);
      }
    } catch (err) {
      alert(`❌ Failed to create booking: ${err}`);
    }
  };

  const examples = [
    "Book me 3 bowling lanes Friday night",
    "I need a table for 4 tomorrow evening",
    "Reserve 2 lanes next Saturday afternoon for $100",
    "Movie tickets for 2 tonight around 7pm"
  ];

  return (
    <div className={`bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 shadow-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">AI Booking Assistant</h3>
          <p className="text-sm text-gray-600">Tell me what you want to book in plain English</p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 'Book me 3 bowling lanes Friday night for under $200'"
            className="w-full p-4 pr-12 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={3}
            disabled={loading}
          />
          {loading && (
            <div className="absolute right-4 top-4">
              <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-full py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>AI is thinking...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Find Available Times</span>
            </>
          )}
        </button>
      </form>

      {/* Example Queries */}
      {!showSuggestions && !loading && (
        <div className="mt-4">
          <p className="text-xs text-gray-500 mb-2">Try these examples:</p>
          <div className="space-y-1">
            {examples.map((example, i) => (
              <button
                key={i}
                onClick={() => setInput(example)}
                className="text-xs text-purple-600 hover:text-purple-800 hover:underline block"
              >
                "{example}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-900">AI Error</p>
            <p className="text-xs text-red-700 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Parsed Intent Display */}
      {result?.parsed && !error && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm font-medium text-green-900">
              AI understood your request! ({Math.round(result.parsed.confidence * 100)}% confident)
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2 text-gray-700">
              <Sparkles className="w-4 h-4" />
              <span>{result.parsed.activity_type}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar className="w-4 h-4" />
              <span>{result.parsed.date}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-4 h-4" />
              <span>{result.parsed.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Users className="w-4 h-4" />
              <span>{result.parsed.guests} guests</span>
            </div>
            {result.parsed.budget && (
              <div className="flex items-center gap-2 text-gray-700">
                <DollarSign className="w-4 h-4" />
                <span>Budget: ${result.parsed.budget}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {showSuggestions && result?.suggestions && result.suggestions.length > 0 && (
        <div className="mt-6 space-y-3">
          <h4 className="font-bold text-gray-900">Available Options:</h4>
          {result.suggestions.map((suggestion, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded-lg border-2 border-purple-100 hover:border-purple-300 transition-colors cursor-pointer"
              onClick={() => handleSelectSuggestion(i)}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-bold text-gray-900 capitalize">
                    {suggestion.activity_type}
                  </p>
                  <p className="text-sm text-gray-600">
                    {suggestion.date} at {suggestion.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600">
                    ${suggestion.price}
                  </p>
                  {suggestion.is_peak && (
                    <span className="text-xs text-orange-600 font-medium">Peak Hours</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{suggestion.guests} guests</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Available</span>
                </div>
                <div className="ml-auto">
                  <span className="text-purple-600 font-medium">
                    {Math.round(suggestion.recommendation_score * 100)}% match
                  </span>
                </div>
              </div>
              <button
                className="w-full mt-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectSuggestion(i);
                }}
              >
                Book This Option
              </button>
            </div>
          ))}
          
          <button
            onClick={() => {
              setShowSuggestions(false);
              setInput('');
            }}
            className="w-full py-2 text-gray-600 hover:text-gray-900 text-sm font-medium"
          >
            Try a different search
          </button>
        </div>
      )}

      {/* No Suggestions */}
      {showSuggestions && result?.suggestions && result.suggestions.length === 0 && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-900">
            No available times found matching your request. Try adjusting your dates or budget.
          </p>
        </div>
      )}

      {/* AI Provider Badge */}
      {result?.ai_provider && (
        <div className="mt-4 text-center">
          <span className="text-xs text-gray-400">
            Powered by {result.ai_provider === 'grok' ? 'Grok AI' : 'Gemini AI'}
          </span>
        </div>
      )}
    </div>
  );
}


