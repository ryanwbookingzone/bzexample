'use client';

/**
 * Floating, Draggable AI Chatbot
 * Using the working adaptive-chat-container implementation
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { MessageCircle, X, Minimize2, Maximize2, GripHorizontal, Send, Mic, MicOff, ShoppingCart, Clock, Plus, Calendar, Check } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import { getFiveStarParksKnowledgeSummary } from '@/lib/fivestarparks-knowledge';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import toast from 'react-hot-toast';

// Speech Recognition types
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

type ChatSize = 'minimized' | 'normal' | 'expanded' | 'fullscreen';
type MessageType = 'text' | 'component' | 'action-buttons' | 'embedded-flow';

interface ChatMessage {
  id: string;
  type: MessageType;
  content?: string;
  component?: React.ComponentType<any>;
  componentProps?: any;
  timestamp: Date;
  sender: 'user' | 'assistant';
}

// Product Card Component for embedding in chat
const ProductCard = ({ product, onAdd }: { product: any; onAdd: (product: any) => void }) => {
  const getPrice = () => {
    const price = product.pricing?.weekday ?? product.weekday_price ?? product.base_price ?? product.price ?? 0;
    const numPrice = typeof price === 'number' ? price : parseFloat(price) || 0;
    return numPrice.toFixed(2);
  };

  return (
    <button
      onClick={() => onAdd(product)}
      className="relative p-4 rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 hover:shadow-xl hover:scale-105 transition-all group text-left w-full"
    >
      {product.image && (
        <div className="w-full h-32 mb-3 rounded-lg overflow-hidden bg-white">
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={128}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
            unoptimized
          />
        </div>
      )}
      <div>
        <div className="font-bold text-base mb-1">{product.name}</div>
        <div className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</div>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-purple-600">
            ${getPrice()}
          </div>
          <div className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            <Plus className="w-4 h-4" />
            Add
          </div>
        </div>
      </div>
    </button>
  );
};

// Product Reel Component - Shows horizontal scrollable products
const ProductReel = React.memo(({ products, onAdd, title }: { products: any[]; onAdd: (product: any) => void; title: string }) => {
  // Filter out products with invalid data
  const validProducts = products.filter(p => p && (p.price || p.pricing?.weekday || p.weekday_price || p.base_price));
  
  return (
    <div className="w-full">
      <div className="font-bold text-lg mb-3 flex items-center gap-2">
        <ShoppingCart className="w-5 h-5 text-purple-600" />
        {title}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {validProducts.map((product, idx) => (
          <ProductCard key={`${product.id || product.name}-${idx}`} product={product} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
});

ProductReel.displayName = 'ProductReel';

// Bulk Package Updater Component - For mass updating party package availability
interface BulkPackageUpdaterProps {
  packages: any[];
  onSubmit: (data: {
    selectedPackages: any[];
    dates: Date[];
    timeStart: string;
    timeEnd: string;
    maxBookings: number;
    venue: string;
    overrideExisting?: boolean;
  }) => void;
}

interface TimeSession {
  id: string;
  start: string;
  end: string;
}

const BulkPackageUpdater = ({ packages, onSubmit }: BulkPackageUpdaterProps) => {
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);
  const [dateRangeStart, setDateRangeStart] = useState<string>('');
  const [dateRangeEnd, setDateRangeEnd] = useState<string>('');
  const [timeSessions, setTimeSessions] = useState<TimeSession[]>([
    { id: '1', start: '10:00', end: '17:00' }
  ]);
  const [maxBookings, setMaxBookings] = useState(3);
  const [venue, setVenue] = useState('Party Room A');
  const [overrideExisting, setOverrideExisting] = useState(true);

  const togglePackage = (pkgId: string) => {
    setSelectedPackages(prev =>
      prev.includes(pkgId) ? prev.filter(id => id !== pkgId) : [...prev, pkgId]
    );
  };

  const addTimeSession = () => {
    setTimeSessions([...timeSessions, { 
      id: Date.now().toString(), 
      start: '10:00', 
      end: '17:00' 
    }]);
  };

  const removeTimeSession = (id: string) => {
    if (timeSessions.length > 1) {
      setTimeSessions(timeSessions.filter(s => s.id !== id));
    }
  };

  const updateTimeSession = (id: string, field: 'start' | 'end', value: string) => {
    setTimeSessions(timeSessions.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const calculateDatesInRange = () => {
    if (!dateRangeStart || !dateRangeEnd) return [];
    
    try {
      const start = new Date(dateRangeStart);
      const end = new Date(dateRangeEnd);
      
      if (start > end) return [];
      
      return eachDayOfInterval({ start, end });
    } catch {
      return [];
    }
  };

  const datesInRange = calculateDatesInRange();
  const totalSlots = selectedPackages.length * datesInRange.length * timeSessions.length;

  const handleSelectAllPackages = () => {
    if (selectedPackages.length === packages.length) {
      setSelectedPackages([]);
    } else {
      setSelectedPackages(packages.map(p => p.id));
    }
  };

  const handleSubmit = () => {
    if (!dateRangeStart || !dateRangeEnd) {
      toast.error('Please select a date range');
      return;
    }
    
    if (selectedPackages.length === 0) {
      toast.error('Please select at least one package');
      return;
    }

    const selectedPkgs = packages.filter(p => selectedPackages.includes(p.id));
    
    // Convert date strings to Date objects for the dates in range
    const dates = datesInRange;
    
    // Call onSubmit with multiple time sessions
    timeSessions.forEach(session => {
      onSubmit({
        selectedPackages: selectedPkgs,
        dates,
        timeStart: session.start,
        timeEnd: session.end,
        maxBookings,
        venue,
        overrideExisting
      });
    });
  };

  // Set default date range (today + 7 days)
  useEffect(() => {
    const today = new Date();
    const nextWeek = addDays(today, 7);
    setDateRangeStart(format(today, 'yyyy-MM-dd'));
    setDateRangeEnd(format(nextWeek, 'yyyy-MM-dd'));
  }, []);

  return (
    <div className="w-full space-y-4">
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4 rounded-xl">
        <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Bulk Package Availability
        </h3>
        <p className="text-sm opacity-90">Set availability for multiple packages at once!</p>
      </div>

      {/* Package Selection */}
      <div className="bg-white border-2 border-purple-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-sm">📦 Select Packages ({selectedPackages.length}/{packages.length})</h4>
          <button
            onClick={handleSelectAllPackages}
            className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full hover:bg-purple-200 font-medium"
          >
            {selectedPackages.length === packages.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {packages.map(pkg => (
            <label
              key={pkg.id}
              className="flex items-center gap-3 p-2 hover:bg-purple-50 rounded-lg cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedPackages.includes(pkg.id)}
                onChange={() => togglePackage(pkg.id)}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <div className="flex-1">
                <div className="font-medium text-sm">{pkg.name}</div>
                <div className="text-xs text-gray-500">${pkg.price || pkg.base_price}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Date Range Selection */}
      <div className="bg-white border-2 border-blue-200 rounded-xl p-4">
        <h4 className="font-bold text-sm mb-3">📅 Date Range ({datesInRange.length} days)</h4>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-600 block mb-1">Start Date</label>
            <input
              type="date"
              value={dateRangeStart}
              onChange={(e) => setDateRangeStart(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 block mb-1">End Date</label>
            <input
              type="date"
              value={dateRangeEnd}
              onChange={(e) => setDateRangeEnd(e.target.value)}
              min={dateRangeStart}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>
        {datesInRange.length > 0 && (
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
            📆 {format(new Date(dateRangeStart), 'MMM d')} - {format(new Date(dateRangeEnd), 'MMM d, yyyy')} ({datesInRange.length} days)
          </div>
        )}
      </div>

      {/* Time Sessions - Multiple per Day */}
      <div className="bg-white border-2 border-green-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-sm">⏰ Time Sessions ({timeSessions.length})</h4>
          <button
            onClick={addTimeSession}
            className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 font-medium flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add Session
          </button>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {timeSessions.map((session, idx) => (
            <div key={session.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
              <span className="text-xs font-bold text-gray-500 w-6">#{idx + 1}</span>
              <input
                type="time"
                value={session.start}
                onChange={(e) => updateTimeSession(session.id, 'start', e.target.value)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
              />
              <span className="text-xs text-gray-500">to</span>
              <input
                type="time"
                value={session.end}
                onChange={(e) => updateTimeSession(session.id, 'end', e.target.value)}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
              />
              {timeSessions.length > 1 && (
                <button
                  onClick={() => removeTimeSession(session.id)}
                  className="p-1 text-red-600 hover:bg-red-100 rounded"
                  title="Remove session"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 text-xs text-gray-600 bg-green-50 p-2 rounded">
          💡 Add multiple sessions for different time slots on the same days
        </div>
      </div>

      {/* Additional Settings */}
      <div className="bg-white border-2 border-orange-200 rounded-xl p-4">
        <h4 className="font-bold text-sm mb-3">⚙️ Settings</h4>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-600 block mb-1">Max Bookings Per Slot</label>
            <input
              type="number"
              value={maxBookings}
              onChange={(e) => setMaxBookings(parseInt(e.target.value) || 1)}
              min="1"
              max="10"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 block mb-1">Venue</label>
            <select
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>Party Room A</option>
              <option>Party Room B</option>
              <option>Party Room C</option>
              <option>Main Event Space</option>
            </select>
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={overrideExisting}
                onChange={(e) => setOverrideExisting(e.target.checked)}
                className="w-4 h-4 text-orange-600 rounded"
              />
              <span className="text-xs text-gray-700 font-medium">
                Override existing slots for these packages & dates
              </span>
            </label>
            {overrideExisting && (
              <div className="mt-1 text-xs text-orange-700 bg-orange-50 p-2 rounded">
                ⚠️ This will replace any existing availability for the selected packages in this date range
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary & Submit */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-xl">
        <div className="text-sm mb-2 space-y-1">
          <div>
            ✅ <strong>{selectedPackages.length}</strong> packages × <strong>{datesInRange.length}</strong> dates × <strong>{timeSessions.length}</strong> sessions = 
            <strong className="text-lg"> {totalSlots}</strong> slots
          </div>
          {overrideExisting && (
            <div className="text-xs bg-orange-500/30 px-2 py-1 rounded">
              🔄 Will override existing slots for selected packages
            </div>
          )}
        </div>
        <button
          onClick={handleSubmit}
          disabled={selectedPackages.length === 0 || datesInRange.length === 0}
          className={`
            w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2
            ${selectedPackages.length === 0 || datesInRange.length === 0
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-white/20 hover:bg-white/30 transition-colors'
            }
          `}
        >
          <Check className="w-5 h-5" />
          {overrideExisting ? 'Override & ' : ''}Open {totalSlots} Availability Slots
        </button>
      </div>
    </div>
  );
};

interface FloatingAIChatbotProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function FloatingAIChatbot({ isOpen: controlledIsOpen, onClose }: FloatingAIChatbotProps = {}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const setIsOpen = onClose ? () => onClose() : setInternalIsOpen;
  const [chatSize, setChatSize] = useState<ChatSize>('normal');
  const [position, setPosition] = useState({ x: 0, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const chatbotRef = useRef<HTMLDivElement>(null);
  const selectedLocation = useExperienceBuilderStore((state) => state.selectedLocation);

  // Voice Recognition State - ALWAYS ACTIVE
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Set initial position on mount (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPosition({ x: window.innerWidth - 500, y: 100 });
    }
  }, []);
  
  // Initialize with welcome and product showcase
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'text',
      content: "🎤 Voice is ALWAYS ACTIVE! Just speak naturally:\n\n• \"I want to go bowling\"\n• \"Show me food options\"\n• \"What activities do you have?\"\n\nOr browse below and click to add! 👇",
      timestamp: new Date(),
      sender: 'assistant'
    }
  ]);
  
  // Stable handler for adding activities
  const handleQuickAdd = useCallback((product: any) => {
    const { addToCart: addToCartFn } = useExperienceBuilderStore.getState();
    addToCartFn({
      type: 'activity',
      category: product.category || 'activity',
      title: product.name,
      date: new Date(),
      time: '12:00 PM',
      duration: product.duration || 60,
      durationUnit: product.duration_unit || 'minutes',
      quantity: 1,
      unitPrice: parseFloat(product.weekday_price || product.base_price || 25),
      totalPrice: parseFloat(product.weekday_price || product.base_price || 25),
      details: {
        description: product.description,
        image: product.image,
      },
    });
  }, []);

  // Load top activities from MariaDB for product showcase
  useEffect(() => {
    async function loadTopActivities() {
      try {
        const response = await fetch('/api/attractions');
        const data = await response.json();
        
        if (data.success && data.attractions && data.attractions.length > 0) {
          const topActivities = data.attractions.slice(0, 4);
          
          // Create a component class to avoid inline function
          const ProductShowcase = () => (
            <ProductReel 
              products={topActivities} 
              onAdd={handleQuickAdd}
              title="🎉 Popular Activities"
            />
          );
          
          // Add product showcase message
          setMessages(prev => [...prev, {
            id: '2',
            type: 'component',
            component: ProductShowcase,
            timestamp: new Date(),
            sender: 'assistant'
          }]);
        }
      } catch (error) {
        console.error('Failed to load activities for chatbot:', error);
      }
    }
    
    loadTopActivities();
  }, [handleQuickAdd]);
  const [inputValue, setInputValue] = useState('');
  const [isInFlow, setIsInFlow] = useState(false);

  // Size configurations - MUCH LARGER!
  const sizeConfig = {
    minimized: 'w-[500px] h-[80px]',
    normal: 'w-[700px] h-[750px]',
    expanded: 'w-[900px] h-[850px]',
    fullscreen: 'w-[1100px] h-[calc(100vh-100px)]'
  };

  // Handle drag start
  const handleDragStart = (e: React.MouseEvent) => {
    if (!chatbotRef.current) return;
    
    setIsDragging(true);
    const rect = chatbotRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Initialize Voice Recognition
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognitionAPI) {
      console.warn('Speech Recognition not supported');
      setVoiceEnabled(false);
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[event.resultIndex][0].transcript;
      console.log('Voice input:', transcript);
      handleSendMessage(transcript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech' || event.error === 'aborted') {
        // Restart if it stopped due to silence
        setTimeout(() => {
          if (isListening) {
            recognition.start();
          }
        }, 100);
      }
    };

    recognition.onend = () => {
      // Auto-restart if voice is still enabled
      if (voiceEnabled && isListening) {
        setTimeout(() => {
          try {
            recognition.start();
          } catch (err) {
            console.log('Recognition restart skipped');
          }
        }, 100);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Auto-start voice recognition IMMEDIATELY (always active, even when UI hidden)
  useEffect(() => {
    if (voiceEnabled && !isListening && recognitionRef.current) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        console.log('🎤 Voice recognition ALWAYS ACTIVE - speak anytime!');
      } catch (err) {
        console.log('Voice already started');
      }
    }
  }, [voiceEnabled]); // Removed isOpen dependency - voice works even when hidden!

  // Handle dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  // Toggle voice recognition
  const toggleVoice = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setVoiceEnabled(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        setVoiceEnabled(true);
      } catch (err) {
        console.log('Error starting voice:', err);
      }
    }
  };

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'text',
      content,
      timestamp: new Date(),
      sender: 'user'
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Process user intent and respond
    handleUserIntent(content);
  };

  const handleUserIntent = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    // Get store methods to ACTUALLY CONTROL THE SCREEN
    const { addToCart, setGuestInfo, setActiveModal } = useExperienceBuilderStore.getState();

    // BULK PACKAGE UPDATE INTENT - Check first for highest priority
    const bulkPackageKeywords = ['bulk', 'all packages', 'all party', 'all birthday', 'multiple packages'];
    const hasBulkIntent = bulkPackageKeywords.some(keyword => input.includes(keyword));
    const hasPackageIntent = input.includes('package') || input.includes('party') || input.includes('parties');
    const hasTimeIntent = input.includes('time') || input.includes('am') || input.includes('pm') || input.includes('hour');
    const hasDateIntent = input.includes('date') || input.includes('day') || input.includes('week');
    
    if ((hasBulkIntent && hasPackageIntent) || (input.includes('grab') && input.includes('package'))) {
      setTimeout(async () => {
        // Load party packages from API
        try {
          const response = await fetch('/api/party-packages');
          const data = await response.json();
          
          if (data.success && data.packages && data.packages.length > 0) {
            const packages = data.packages;
            
            // Handler for submitting the bulk update
            const handleBulkSubmit = async (bulkData: {
              selectedPackages: any[];
              dates: Date[];
              timeStart: string;
              timeEnd: string;
              maxBookings: number;
              venue: string;
            }) => {
              try {
                toast.loading('Creating availability slots...', { id: 'bulk-update' });
                
                const response = await fetch('/api/package-availability', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    dates: bulkData.dates.map(d => format(d, 'yyyy-MM-dd')),
                    time_ranges: [{ start: bulkData.timeStart, end: bulkData.timeEnd }],
                    packages: bulkData.selectedPackages.map(p => ({
                      id: p.id,
                      name: p.name,
                      price: p.price || p.base_price || 299
                    })),
                    max_bookings_per_slot: bulkData.maxBookings,
                    venue: bulkData.venue
                  })
                });
                
                const result = await response.json();
                
                if (!response.ok) {
                  throw new Error(result.error || 'Failed to create slots');
                }
                
                toast.success(`✅ ${result.data.total_created} slots created successfully!`, { id: 'bulk-update' });
                
                // Add success message
                const successMessage: ChatMessage = {
                  id: Date.now().toString(),
                  type: 'text',
                  content: `🎉 Success! Created ${result.data.total_created} availability slots!\n\n${bulkData.selectedPackages.length} packages × ${bulkData.dates.length} dates\n\nTime: ${bulkData.timeStart} - ${bulkData.timeEnd}\nVenue: ${bulkData.venue}\n\nYour packages are now available for booking!`,
                  timestamp: new Date(),
                  sender: 'assistant'
                };
                setMessages(prev => [...prev, successMessage]);
              } catch (error: any) {
                toast.error(error.message || 'Failed to create slots', { id: 'bulk-update' });
                
                const errorMessage: ChatMessage = {
                  id: Date.now().toString(),
                  type: 'text',
                  content: `❌ Failed to create slots: ${error.message}\n\nPlease try again or check your settings.`,
                  timestamp: new Date(),
                  sender: 'assistant'
                };
                setMessages(prev => [...prev, errorMessage]);
              }
            };
            
            // Add text explanation first
            const textMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'text',
              content: `🎯 Perfect! I found ${packages.length} party packages.\n\nUse the form below to:\n✅ Select which packages to update\n📅 Choose dates\n⏰ Set time range\n🎉 Bulk open availability!`,
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, textMessage]);
            
            // Add the bulk updater component
            const BulkUpdateComponent = () => (
              <BulkPackageUpdater
                packages={packages}
                onSubmit={handleBulkSubmit}
              />
            );
            
            const componentMessage: ChatMessage = {
              id: `${Date.now()}-bulk`,
              type: 'component',
              component: BulkUpdateComponent,
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, componentMessage]);
          } else {
            // No packages found
            const noPackagesMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'text',
              content: "❌ No party packages found. Please make sure packages are set up in your system.",
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, noPackagesMessage]);
          }
        } catch (error) {
          console.error('Failed to load party packages:', error);
          const errorMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'text',
            content: "❌ Failed to load party packages. Please try again.",
            timestamp: new Date(),
            sender: 'assistant'
          };
          setMessages(prev => [...prev, errorMessage]);
        }
      }, 500);
      return;
    }

    // Five Star Parks Brand Questions
    if (input.includes('scene75') || input.includes('scene 75')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🎡 Scene75 is America's LARGEST indoor entertainment center!\n\n📍 6 locations (OH, PA, KY)\n🏢 Over 200,000 sq ft\n🎮 Features:\n• Go Karts\n• Laser Tag\n• Mini Golf\n• Bowling\n• Escape Rooms\n• Ropes Course & Zip Line\n• VR Experiences\n• Massive Arcade\n\nWould you like to book at Scene75?",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    if (input.includes('malibu') || input.includes('malibujack')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🌴 Malibu Jack's - The Largest Indoor Theme Park!\n\n📍 5 locations (KY, IN, TX)\n🎢 Features:\n• Go Karts\n• Laser Tag\n• Mini Golf\n• Bowling\n• Twist-N-Shout Roller Coaster\n• Bounce Beach (kids area)\n• Arcade with 100+ games\n• Self-Pour Beer Wall\n\nPerfect for families! Which location interests you?",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    if (input.includes('andretti')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🏎️ Andretti Indoor Karting - HIGH-END Experience!\n\n📍 2 locations (GA, FL)\n⚡ Features:\n• Electric Go Karts (fastest indoor karts)\n• Multi-level Laser Tag\n• Sky Trail Ropes Course\n• Premium Arcade\n• Full Sports Bar & Restaurant\n\nGreat for adults and corporate events!",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    if (input.includes('celebration station')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🎉 Celebration Station - Family Fun Centers!\n\n📍 3 locations (TX, LA, FL)\n🎪 Features:\n• Go Karts\n• Laser Tag\n• Mini Golf\n• Bumper Boats (outdoor)\n• Rock Climbing\n• Arcade\n\nPerfect for birthday parties and family outings!",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    if (input.includes('stars and strikes')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🎳 Stars and Strikes - Bowling & More!\n\n📍 10 locations (GA, AL, TX)\n🎯 Features:\n• Bowling (modern lanes)\n• Laser Tag\n• Bumper Cars\n• Arcade\n• Sports Bar\n• Billiards\n\nGreat for leagues, parties, and casual fun!",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    if (input.includes('brand') || input.includes('location') || input.includes('where')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "🌟 We operate 5 amazing brands with 26 locations!\n\n1. Malibu Jack's - 5 locations (KY, IN, TX)\n2. Scene75 - 6 locations (OH, PA, KY)\n3. Stars and Strikes - 10 locations (GA, AL, TX)\n4. Celebration Station - 3 locations (TX, LA, FL)\n5. Andretti Indoor Karting - 2 locations (GA, FL)\n\nWhich brand interests you?",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
      return;
    }

    // SMART BOOKING PARSER - Extract details from natural language
    const nameMatch = input.match(/(?:for|booking for|reserve for)\s+([a-z]+\s+[a-z]+)/i);
    const timeMatch = input.match(/(?:at|@)\s*(\d+(?::\d+)?\s*(?:am|pm)?)/i);
    const peopleMatch = input.match(/(\d+)\s*(?:people|person|guests?|adults?)/i);
    const foodMatch = input.match(/(?:add|include|with)\s+([^,\.]+(?:food|bites|pizza|burger|snack)s?)/i);
    
    const hasBookingIntent = input.includes('booking') || input.includes('book') || input.includes('reserve');
    const hasBowling = input.includes('bowling') || input.includes('bowl') || input.includes('lane');
    const hasFood = input.includes('food') || input.includes('bites') || input.includes('pizza') || input.includes('burger') || input.includes('island');

    // Complex booking with multiple details - ACTUALLY ADD TO CART!
    if (hasBookingIntent && (hasBowling || hasFood) && (nameMatch || timeMatch || peopleMatch)) {
      setTimeout(() => {
        let response = "✅ Perfect! I've added everything to your cart:\n\n";
        
        const guestName = nameMatch ? nameMatch[1] : 'Guest';
        const time = timeMatch ? timeMatch[1] : '12:00 PM';
        const numPeople = peopleMatch ? parseInt(peopleMatch[1]) : 2;
        
        // ACTUALLY ADD BOWLING TO CART
        if (hasBowling) {
          addToCart({
            type: 'activity',
            category: 'bowling',
            title: 'Bowling',
            date: new Date(),
            time: time,
            duration: 60,
            durationUnit: 'minutes',
            quantity: 1,
            unitPrice: 45,
            totalPrice: 45,
            details: {
              description: `Bowling lane for ${numPeople} people`,
              partySize: numPeople,
            },
          });
          response += `🎳 Bowling Lane - ${time} (${numPeople} people) - $45\n`;
        }
        
        // ACTUALLY ADD FOOD TO CART
        if (hasFood || foodMatch) {
          const foodItem = foodMatch ? foodMatch[1] : 'Island Bites';
          addToCart({
            type: 'food',
            category: 'appetizer',
            title: foodItem,
            date: new Date(),
            time: time,
            duration: 30,
            durationUnit: 'minutes',
            quantity: 1,
            unitPrice: 15,
            totalPrice: 15,
            details: {
              description: 'Delicious food item',
            },
          });
          response += `🍕 ${foodItem} - $15\n`;
        }
        
        // SET GUEST COUNT
        if (numPeople) {
          setGuestInfo({ adults: numPeople });
        }
        
        response += `\n✅ ADDED TO YOUR TIMELINE! Check the right panel →\n\n`;
        response += "What else would you like to add?";
        
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: response + (selectedLocation !== 'all' ? `\n\n📍 ${selectedLocation}` : ''),
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 800);
    }
    // Detect booking/bowling intent - SHOW ACTUAL PRODUCTS!
    else if (input.includes('bowling') || input.includes('bowl') || input.includes('lane')) {
      setTimeout(async () => {
        try {
          // Fetch bowling and activities from API
          const response = await fetch('/api/attractions');
          const data = await response.json();
          
          if (data.success && data.attractions && data.attractions.length > 0) {
            const allActivities = data.attractions.slice(0, 6); // Show top 6 activities
            
            const handleAddProduct = (product: any) => {
              addToCart({
                type: 'activity',
                category: 'bowling',
                title: product.name,
                date: new Date(),
                time: '7:00 PM',
                duration: product.duration || 60,
                durationUnit: product.duration_unit || 'minutes',
                quantity: 1,
                unitPrice: parseFloat(product.weekday_price || product.base_price || 45),
                totalPrice: parseFloat(product.weekday_price || product.base_price || 45),
                details: {
                  description: product.description,
                  image: product.image,
                },
              });
            };
            
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'component',
              component: () => <ProductReel 
                products={allActivities} 
                onAdd={handleAddProduct}
                title="🎳 Popular Activities - Click to Add!"
              />,
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          } else {
            // Fallback message
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'text',
              content: "🎳 Great choice! Let me help you book bowling. What time works for you?",
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          }
        } catch (error) {
          console.error('Failed to load activities:', error);
          const assistantMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'text',
            content: "🎳 I can help you book bowling! What time would you like?",
            timestamp: new Date(),
            sender: 'assistant'
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
      }, 500);
    }
    // Detect booking intent - SHOW PRODUCT REEL!
    else if (input.includes('booking') || input.includes('book') || input.includes('reserve')) {
      setTimeout(async () => {
        try {
          const response = await fetch('/api/attractions');
          const data = await response.json();
          
          if (data.success && data.attractions && data.attractions.length > 0) {
            const topActivities = data.attractions.slice(0, 8); // Show top 8
            
            const handleAddProduct = (product: any) => {
              addToCart({
                type: 'activity',
                category: product.category || 'activity',
                title: product.name,
                date: new Date(),
                time: '12:00 PM',
                duration: product.duration || 60,
                durationUnit: product.duration_unit || 'minutes',
                quantity: 1,
                unitPrice: parseFloat(product.weekday_price || product.base_price || 25),
                totalPrice: parseFloat(product.weekday_price || product.base_price || 25),
                details: {
                  description: product.description,
                  image: product.image,
                },
              });
            };
            
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'component',
              component: () => <ProductReel 
                products={topActivities} 
                onAdd={handleAddProduct}
                title="🎉 Choose Your Activities - Click to Book!"
              />,
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          } else {
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'text',
              content: "I can help you make a booking! What would you like to do?",
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          }
        } catch (error) {
          console.error('Failed to load activities:', error);
          const assistantMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'text',
            content: "I can help you make a booking! What would you like to do?",
            timestamp: new Date(),
            sender: 'assistant'
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
      }, 500);
    }
    // Detect food intent - SHOW FOOD MENU!
    else if (input.includes('food') || input.includes('eat') || input.includes('hungry') || input.includes('menu') || input.includes('pizza') || input.includes('burger')) {
      setTimeout(async () => {
        try {
          const response = await fetch('/api/food-menu');
          const data = await response.json();
          
          if (data.success && data.menu && data.menu.length > 0) {
            const foodItems = data.menu
              .filter((item: any) => item.category !== 'beverage')
              .slice(0, 6); // Top 6 food items
            
            const handleAddFood = (product: any) => {
              addToCart({
                type: 'food',
                category: 'food',
                title: product.name,
                date: new Date(),
                time: '12:00 PM',
                duration: 30,
                durationUnit: 'minutes',
                quantity: 1,
                unitPrice: parseFloat(product.price || 15),
                totalPrice: parseFloat(product.price || 15),
                details: {
                  description: product.description,
                  image: product.image,
                },
              });
            };
            
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'component',
              component: () => <ProductReel 
                products={foodItems} 
                onAdd={handleAddFood}
                title="🍕 Jack's Snacks Menu - Click to Order!"
              />,
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          } else {
            const assistantMessage: ChatMessage = {
              id: Date.now().toString(),
              type: 'text',
              content: "🍕 We have a great food menu! What would you like to order?",
              timestamp: new Date(),
              sender: 'assistant'
            };
            setMessages(prev => [...prev, assistantMessage]);
          }
        } catch (error) {
          console.error('Failed to load food menu:', error);
          const assistantMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'text',
            content: "🍕 We have pizza, burgers, wings, and more! What sounds good?",
            timestamp: new Date(),
            sender: 'assistant'
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
      }, 500);
    }
    // Detect hours/schedule intent
    else if (input.includes('hours') || input.includes('open') || input.includes('schedule')) {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "📅 Our hours:\n\n• Monday-Thursday: 11am - 10pm\n• Friday: 11am - 12am\n• Saturday: 10am - 12am\n• Sunday: 11am - 9pm\n\nWe're currently OPEN! 🎉" + (selectedLocation !== 'all' ? `\n📍 ${selectedLocation}` : ''),
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
    }
    // Default text response
    else {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "I can help you with:\n\n• 📅 Making bookings\n• 🕐 Checking hours\n• 💵 Pricing information\n• 🎉 Party packages\n• ❓ Answering questions\n\nWhat would you like to know?",
          timestamp: new Date(),
          sender: 'assistant'
        };
        setMessages(prev => [...prev, assistantMessage]);
      }, 500);
    }
  };

  // Don't show floating button if controlled by parent (rendered in header)
  if (!isOpen && controlledIsOpen === undefined) {
    return null; // Controlled by header button now
  }
  
  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={chatbotRef}
      className={`fixed z-[100] bg-white rounded-2xl shadow-2xl border-2 flex flex-col overflow-hidden ${
        isDragging ? 'border-purple-500 cursor-grabbing' : 'border-gray-200'
      } ${sizeConfig[chatSize]}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Draggable Header */}
      <div
        className={`bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseDown={handleDragStart}
      >
        <div className="flex items-center gap-3 flex-1">
          <GripHorizontal className="w-5 h-5 opacity-70" />
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-base">AI Assistant</h3>
            <p className="text-xs opacity-90">
              Powered by Grok + Gemini
              {selectedLocation !== 'all' && (
                <span className="ml-2">📍 {selectedLocation}</span>
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {chatSize === 'fullscreen' && (
            <button
              onClick={() => setChatSize('normal')}
              className="p-2 hover:bg-white/20 rounded transition-colors"
              title="Restore"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          )}
          {chatSize !== 'fullscreen' && (
            <button
              onClick={() => setChatSize('fullscreen')}
              className="p-2 hover:bg-white/20 rounded transition-colors"
              title="Maximize"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}
          {chatSize === 'normal' && (
            <button
              onClick={() => setChatSize('minimized')}
              className="p-2 hover:bg-white/20 rounded transition-colors"
              title="Minimize"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/20 rounded transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Content */}
      {chatSize !== 'minimized' && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.type === 'text' ? (
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white text-gray-900 border border-gray-200 shadow-sm'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                    <span className={`text-xs mt-1 block ${message.sender === 'user' ? 'opacity-70' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ) : message.type === 'component' && message.component ? (
                  <div className="w-full bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                    <message.component {...message.componentProps} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          {!isInFlow && (
            <div className="px-4 py-2 border-t bg-white">
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => handleUserIntent('show me activities')}
                  className="px-3 py-1.5 text-xs bg-purple-50 border border-purple-200 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors font-medium"
                >
                  🎳 Activities
                </button>
                <button
                  onClick={() => handleUserIntent('show me food')}
                  className="px-3 py-1.5 text-xs bg-orange-50 border border-orange-200 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors font-medium"
                >
                  🍕 Food Menu
                </button>
                <button
                  onClick={() => handleUserIntent('bowling')}
                  className="px-3 py-1.5 text-xs bg-blue-50 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium"
                >
                  🎯 Bowling
                </button>
                <button
                  onClick={() => handleUserIntent('bulk update all party packages')}
                  className="px-3 py-1.5 text-xs bg-green-50 border border-green-200 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium"
                >
                  📦 Bulk Package Update
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t bg-white">
            {/* Voice Status Indicator */}
            {isListening && (
              <div className="mb-2 flex items-center gap-2 text-sm">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-full animate-pulse">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-red-700 font-medium">Listening...</span>
                </div>
                <span className="text-gray-500 text-xs">Speak naturally</span>
              </div>
            )}
            
            <div className="flex gap-2">
              <button 
                onClick={toggleVoice}
                className={`shrink-0 p-2 rounded-full transition-all ${
                  isListening 
                    ? 'bg-red-500 text-white hover:bg-red-600 animate-pulse' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                title={isListening ? 'Stop voice input' : 'Start voice input'}
              >
                {isListening ? (
                  <Mic className="w-4 h-4" />
                ) : (
                  <MicOff className="w-4 h-4" />
                )}
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage(inputValue);
                  }
                }}
                placeholder={isListening ? "Listening... or type here" : "Type your message or enable voice..."}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                className="shrink-0 p-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:from-purple-700 hover:to-blue-700 transition-colors"
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Resize hint */}
      {chatSize !== 'minimized' && (
        <div className="absolute bottom-20 right-4 text-xs text-gray-400 pointer-events-none opacity-50">
          Drag header to move
        </div>
      )}
    </div>
  );
}

