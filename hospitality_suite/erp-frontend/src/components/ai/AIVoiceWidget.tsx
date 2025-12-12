'use client';

/**
 * AI Voice Assistant Widget
 * Floating AI assistant with dynamic interactive components
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Mic, Send, X, Volume2, Minimize2, Maximize2, Calendar, Clock, Users, DollarSign, MapPin, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  component?: React.ReactNode; // Dynamic component support
  quickActions?: QuickActionButton[];
}

interface QuickActionButton {
  label: string;
  action: () => void;
  variant?: 'primary' | 'secondary';
}

export function AIVoiceWidget() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '👋 Hi! I\'m your AI assistant. I can help you with bookings, questions, or navigate the system. How can I help you today?',
      timestamp: new Date(),
      quickActions: [
        { label: '🎳 Book Activity', action: () => handleQuickAction('booking') },
        { label: '🎮 GameCard', action: () => handleQuickAction('gamecard') },
        { label: '⏰ Check Hours', action: () => handleQuickAction('hours') },
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickAction = (action: string) => {
    if (action === 'booking') {
      setInputText('I want to make a booking');
      handleSendMessage('I want to make a booking');
    } else if (action === 'gamecard') {
      setInputText('Tell me about GameCard');
      handleSendMessage('Tell me about GameCard');
    } else if (action === 'hours') {
      setInputText('What are your hours?');
      handleSendMessage('What are your hours?');
    }
  };

  const handleSendMessage = async (overrideText?: string) => {
    const textToSend = overrideText || inputText;
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsProcessing(true);

    // Simulate AI response with dynamic components
    setTimeout(() => {
      const aiResponse = getAIResponse(textToSend);
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 1000);
  };

  const getAIResponse = (input: string): Message => {
    const lower = input.toLowerCase();
    const messageId = (Date.now() + 1).toString();
    
    // Booking request - Show interactive booking component
    if (lower.includes('book') || lower.includes('reservation')) {
      return {
        id: messageId,
        role: 'assistant',
        content: '🎯 I can help you make a booking! Choose an activity below:',
        timestamp: new Date(),
        component: (
          <div className="mt-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => router.push('/bookings/new')}
                className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                🎳 Bowling<br/><span className="text-xs opacity-90">$20/hour</span>
              </button>
              <button 
                onClick={() => router.push('/bookings/new')}
                className="p-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                🔫 Laser Tag<br/><span className="text-xs opacity-90">$15/game</span>
              </button>
              <button 
                onClick={() => router.push('/gamecard')}
                className="p-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                🎮 Arcade<br/><span className="text-xs opacity-90">$10+ cards</span>
              </button>
              <button 
                onClick={() => router.push('/events')}
                className="p-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                🎉 Parties<br/><span className="text-xs opacity-90">From $299</span>
              </button>
            </div>
            <button 
              onClick={() => router.push('/guest-experience')}
              className="w-full p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Multi-Day Experience
            </button>
          </div>
        ),
        quickActions: [
          { label: '📅 View Calendar', action: () => router.push('/bookings/calendar'), variant: 'secondary' },
          { label: '💳 Check Pricing', action: () => handleSendMessage('What are the prices?'), variant: 'secondary' },
        ]
      };
    }
    
    // GameCard info - Show interactive gamecard component
    if (lower.includes('gamecard') || lower.includes('game card')) {
      return {
        id: messageId,
        role: 'assistant',
        content: '🎮 GameCard Services:',
        timestamp: new Date(),
        component: (
          <div className="mt-3 space-y-3">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-lg">
              <h4 className="font-bold mb-2">💳 GameCard Options</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-white/20 p-2 rounded">
                  <div className="font-bold">$20</div>
                  <div className="opacity-90">Starter</div>
                </div>
                <div className="bg-white/30 p-2 rounded">
                  <div className="font-bold">$50</div>
                  <div className="opacity-90">+$10 Bonus</div>
                </div>
                <div className="bg-white/40 p-2 rounded">
                  <div className="font-bold">$100</div>
                  <div className="opacity-90">+$25 Bonus</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => router.push('/gamecard')}
                className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-all text-sm font-medium"
              >
                ✅ Issue Card
              </button>
              <button 
                onClick={() => router.push('/gamecard')}
                className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all text-sm font-medium"
              >
                💰 Check Balance
              </button>
            </div>
          </div>
        )
      };
    }
    
    // Pricing info - Show pricing cards
    if (lower.includes('price') || lower.includes('cost')) {
      return {
        id: messageId,
        role: 'assistant',
        content: '💰 Current Pricing:',
        timestamp: new Date(),
        component: (
          <div className="mt-3 space-y-2">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-purple-900">🎳 Bowling</span>
                <span className="text-purple-700 font-bold">$20/hr</span>
              </div>
              <p className="text-xs text-purple-600">Per lane, up to 6 people</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-green-900">🔫 Laser Tag</span>
                <span className="text-green-700 font-bold">$15/game</span>
              </div>
              <p className="text-xs text-green-600">15-minute session</p>
            </div>
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-pink-900">🎉 Birthday Party</span>
                <span className="text-pink-700 font-bold">From $299</span>
              </div>
              <p className="text-xs text-pink-600">Includes room, host & activities</p>
            </div>
          </div>
        ),
        quickActions: [
          { label: '📖 Book Now', action: () => router.push('/bookings/new'), variant: 'primary' },
        ]
      };
    }
    
    // Hours info - Show hours component
    if (lower.includes('hours') || lower.includes('open')) {
      return {
        id: messageId,
        role: 'assistant',
        content: '🕐 Our Hours:',
        timestamp: new Date(),
        component: (
          <div className="mt-3 bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">Mon - Thu:</span>
                <span className="text-blue-700 font-semibold">11am - 10pm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Fri - Sat:</span>
                <span className="text-green-700 font-semibold">11am - Midnight</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sunday:</span>
                <span className="text-purple-700 font-semibold">11am - 9pm</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-blue-200">
              <button 
                onClick={() => router.push('/bookings/new')}
                className="w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium"
              >
                Book a Time Slot
              </button>
            </div>
          </div>
        )
      };
    }

    // Default response
    return {
      id: messageId,
      role: 'assistant',
      content: `I understand you're asking about: "${input}". Let me help you with that. Could you provide more details about what you need?`,
      timestamp: new Date(),
      quickActions: [
        { label: '🎳 Make Booking', action: () => handleSendMessage('I want to make a booking'), variant: 'primary' },
        { label: '💰 Check Prices', action: () => handleSendMessage('What are the prices?'), variant: 'secondary' },
        { label: '⏰ View Hours', action: () => handleSendMessage('What are your hours?'), variant: 'secondary' },
        { label: '🎮 GameCard', action: () => router.push('/gamecard'), variant: 'secondary' },
      ]
    };
  };

  const handleVoiceInput = () => {
    if (!isListening) {
      setIsListening(true);
      // TODO: Implement Web Speech API
      setTimeout(() => {
        setIsListening(false);
        setInputText('I want to book bowling for Friday at 7pm');
      }, 2000);
    }
  };

  const QuickAction = ({ icon: Icon, label, onClick }: any) => (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-sm"
    >
      <Icon size={16} />
      {label}
    </button>
  );

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-50 animate-pulse"
      >
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <div 
      className={`fixed bottom-6 right-6 bg-white rounded-2xl shadow-2xl z-50 transition-all ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle size={24} />
          <div>
            <h3 className="font-bold">AI Assistant</h3>
            {!isMinimized && <p className="text-xs opacity-90">Powered by Grok + Gemini</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] ${
                    message.role === 'user'
                      ? 'bg-purple-600 text-white rounded-br-none'
                      : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                  } p-3 rounded-lg`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  
                  {/* Dynamic Component */}
                  {message.component && (
                    <div className="mt-2">
                      {message.component}
                    </div>
                  )}
                  
                  {/* Quick Action Buttons */}
                  {message.quickActions && message.quickActions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.quickActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={action.action}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            action.variant === 'primary'
                              ? 'bg-purple-600 text-white hover:bg-purple-700'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-purple-200' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-3 border-t border-gray-200 flex flex-wrap gap-2">
            <QuickAction 
              icon={Calendar} 
              label="Book Now" 
              onClick={() => handleSendMessage('I want to make a booking')} 
            />
            <QuickAction 
              icon={DollarSign} 
              label="Pricing" 
              onClick={() => handleSendMessage('What are the prices?')} 
            />
            <QuickAction 
              icon={Clock} 
              label="Hours" 
              onClick={() => handleSendMessage('What are your hours?')} 
            />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <button
                onClick={handleVoiceInput}
                className={`p-3 rounded-lg transition-colors ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Mic size={20} />
              </button>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message or click mic..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isProcessing}
                className="p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

