'use client';

/**
 * Card Issuance Page
 * Issue new GameCards with RFID scanning
 * 
 * Features:
 * - Real-time RFID card scanning
 * - Card type selection (Standard, VIP, Gold, Youth)
 * - Customer linking
 * - Initial balance top-up
 * - Visual/audio feedback
 */

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Users, 
  DollarSign, 
  Zap,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Loader,
  ArrowLeft,
  Scan,
  User,
  Search
} from 'lucide-react';
import { getRFIDService } from '@/lib/rfid-reader-service';
import type { GameCardType, RFIDReader, CardReadEvent } from '@/lib/rfid-reader-service';

interface IssuanceStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function CardIssuancePage() {
  const [rfidService, setRfidService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  
  // Form data
  const [cardUID, setCardUID] = useState('');
  const [manualUID, setManualUID] = useState('');
  const [selectedCardType, setSelectedCardType] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [initialTopup, setInitialTopup] = useState('0');
  const [selectedReader, setSelectedReader] = useState('');
  
  // System data
  const [cardTypes, setCardTypes] = useState<GameCardType[]>([]);
  const [readers, setReaders] = useState<RFIDReader[]>([]);
  const [scanning, setScanning] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('');
  
  const steps: IssuanceStep[] = [
    { id: 1, title: 'Scan Card', description: 'Scan or enter card UID', completed: !!cardUID },
    { id: 2, title: 'Card Type', description: 'Select membership tier', completed: !!selectedCardType },
    { id: 3, title: 'Customer', description: 'Link to customer (optional)', completed: currentStep > 3 },
    { id: 4, title: 'Top-up', description: 'Add initial balance', completed: currentStep > 4 },
    { id: 5, title: 'Confirm', description: 'Review and register', completed: success }
  ];

  useEffect(() => {
    initialize();
  }, []);

  const initialize = async () => {
    setLoading(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseKey) {
        throw new Error('Supabase configuration missing');
      }
      
      const service = getRFIDService(supabaseUrl, supabaseKey);
      setRfidService(service);
      
      // Try to connect to RFID bridge
      try {
        const bridgeUrl = process.env.NEXT_PUBLIC_RFID_BRIDGE_URL || 'ws://localhost:8080';
        await service.initialize(bridgeUrl);
      } catch (bridgeError) {
        console.warn('RFID Bridge not available, manual entry only');
      }
      
      // Load card types and readers
      const [types, readerList] = await Promise.all([
        service.getCardTypes(),
        service.getReaders()
      ]);
      
      setCardTypes(types);
      setReaders(readerList.filter((r: RFIDReader) => r.status === 'online'));
      
      if (readerList.length > 0) {
        setSelectedReader(readerList[0].id);
      }
      
    } catch (err) {
      console.error('Initialization error:', err);
      setError(err instanceof Error ? err.message : 'Failed to initialize');
    } finally {
      setLoading(false);
    }
  };

  const handleScanCard = async () => {
    if (!rfidService || !selectedReader) {
      setError('Please select a reader first');
      return;
    }
    
    setScanning(true);
    setError(null);
    
    try {
      // Request card read
      rfidService.requestCardRead(selectedReader);
      
      // Set up one-time listener for card read
      const unsubscribe = rfidService.onCardRead((event: CardReadEvent) => {
        if (event.read_success && event.card_uid) {
          setCardUID(event.card_uid);
          setCurrentStep(2);
          setScanning(false);
          unsubscribe();
          
          // Success feedback
          rfidService.setReaderLED(selectedReader, 'green', 'pulse');
          rfidService.triggerBuzzer(selectedReader, 100, 2);
        } else if (event.error_message) {
          setError(event.error_message);
          setScanning(false);
          unsubscribe();
          
          // Error feedback
          rfidService.setReaderLED(selectedReader, 'red', 'blink');
          rfidService.triggerBuzzer(selectedReader, 200, 3);
        }
      });
      
      // Timeout after 30 seconds
      setTimeout(() => {
        if (scanning) {
          setScanning(false);
          setError('Scan timeout - please try again');
          unsubscribe();
        }
      }, 30000);
      
    } catch (err) {
      console.error('Scan error:', err);
      setError(err instanceof Error ? err.message : 'Failed to scan card');
      setScanning(false);
    }
  };

  const handleManualEntry = () => {
    if (!manualUID || manualUID.length < 8) {
      setError('Please enter a valid card UID (at least 8 characters)');
      return;
    }
    
    setCardUID(manualUID);
    setCurrentStep(2);
    setError(null);
  };

  const handleRegisterCard = async () => {
    if (!rfidService || !cardUID || !selectedCardType) {
      setError('Please complete all required fields');
      return;
    }
    
    setProcessing(true);
    setError(null);
    
    try {
      const card = await rfidService.registerCard(
        cardUID,
        selectedCardType,
        selectedCustomer || undefined,
        parseFloat(initialTopup) || 0,
        selectedReader
      );
      
      setNewCardNumber(card.card_number);
      setSuccess(true);
      setCurrentStep(6);
      
      // Success feedback
      if (selectedReader) {
        rfidService.setReaderLED(selectedReader, 'green', 'pulse');
        rfidService.triggerBuzzer(selectedReader, 100, 3);
      }
      
    } catch (err) {
      console.error('Registration error:', err);
      setError(err instanceof Error ? err.message : 'Failed to register card');
      
      // Error feedback
      if (selectedReader) {
        rfidService.setReaderLED(selectedReader, 'red', 'blink');
        rfidService.triggerBuzzer(selectedReader, 200, 3);
      }
    } finally {
      setProcessing(false);
    }
  };

  const resetForm = () => {
    setCardUID('');
    setManualUID('');
    setSelectedCardType('');
    setSelectedCustomer('');
    setInitialTopup('0');
    setCurrentStep(1);
    setSuccess(false);
    setError(null);
    setNewCardNumber('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin mx-auto mb-4 text-purple-600" size={48} />
          <p className="text-lg font-medium text-gray-700">Loading card issuance system...</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center">
            <div className="bg-gradient-to-br from-green-100 to-teal-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Card Registered Successfully!</h2>
            <p className="text-gray-600 mb-8">The new GameCard is ready to use</p>
            
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white mb-8">
              <p className="text-sm text-purple-200 mb-2">CARD NUMBER</p>
              <p className="text-4xl font-bold mb-4">{newCardNumber}</p>
              <p className="text-sm text-purple-200 mb-1">UID: {cardUID}</p>
              {parseFloat(initialTopup) > 0 && (
                <p className="text-xl font-bold mt-4">
                  Initial Balance: ${parseFloat(initialTopup).toFixed(2)}
                </p>
              )}
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={resetForm}
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Issue Another Card
              </button>
              <button 
                onClick={() => window.location.href = '/gamecard'}
                className="flex-1 px-6 py-3 bg-white border-2 border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <button 
          onClick={() => window.location.href = '/gamecard'}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Issue New GameCard</h1>
        <p className="text-gray-600">Register a new RFID card and activate it for use</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className={`flex items-center gap-3 ${step.completed ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  step.completed ? 'bg-green-500 text-white' :
                  currentStep === step.id ? 'bg-purple-600 text-white' :
                  'bg-gray-200 text-gray-500'
                }`}>
                  {step.completed ? <CheckCircle size={20} /> : step.id}
                </div>
                <div>
                  <p className="font-semibold text-sm">{step.title}</p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <ChevronRight size={24} className="text-gray-300" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-8 flex items-center gap-3">
          <AlertCircle className="text-red-600" size={24} />
          <p className="text-red-700 font-medium">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Scan Card */}
          {currentStep === 1 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 1: Scan RFID Card</h2>
              
              {readers.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Reader</label>
                  <select 
                    value={selectedReader}
                    onChange={(e) => setSelectedReader(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {readers.map((reader) => (
                      <option key={reader.id} value={reader.id}>
                        {reader.reader_name} - {reader.location}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              <button
                onClick={handleScanCard}
                disabled={scanning || !selectedReader}
                className={`w-full py-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-200 ${
                  scanning 
                    ? 'bg-yellow-500 text-white animate-pulse'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {scanning ? (
                  <>
                    <Loader className="animate-spin" size={24} />
                    Scanning... Tap card on reader
                  </>
                ) : (
                  <>
                    <Scan size={24} />
                    Tap to Scan Card
                  </>
                )}
              </button>
              
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">or enter manually</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card UID</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={manualUID}
                    onChange={(e) => setManualUID(e.target.value.toUpperCase())}
                    placeholder="04A3B2C1D2E3F4"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono"
                  />
                  <button
                    onClick={handleManualEntry}
                    disabled={!manualUID}
                    className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    Continue
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">Enter the 8-14 character UID from the card</p>
              </div>
            </div>
          )}

          {/* Step 2: Select Card Type */}
          {currentStep === 2 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 2: Select Card Type</h2>
              <p className="text-gray-600 mb-6">Card UID: <span className="font-mono font-bold">{cardUID}</span></p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {cardTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setSelectedCardType(type.id);
                      setCurrentStep(3);
                    }}
                    className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedCardType === type.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{type.type_name}</h3>
                      {type.price > 0 && (
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
                          ${type.price}/year
                        </span>
                      )}
                    </div>
                    {type.description && (
                      <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                    )}
                    {type.bonus_percentage > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Zap size={16} className="text-yellow-500" />
                        <span className="text-green-600 font-semibold">
                          {type.bonus_percentage}% bonus on top-ups
                        </span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Link Customer */}
          {currentStep === 3 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 3: Link to Customer (Optional)</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Customer</label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Search by name, email, or phone..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                    Search
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setCurrentStep(4)}
                  className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  Continue Without Customer
                </button>
                <button className="px-6 py-3 bg-white border-2 border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium flex items-center gap-2">
                  <User size={20} />
                  Create New Customer
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Initial Top-up */}
          {currentStep === 4 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 4: Initial Balance (Optional)</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Initial Top-up Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    value={initialTopup}
                    onChange={(e) => setInitialTopup(e.target.value)}
                    min="0"
                    step="5"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg font-semibold"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-3 mb-8">
                {[0, 10, 25, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setInitialTopup(amount.toString())}
                    className={`py-3 rounded-lg font-semibold transition-colors ${
                      initialTopup === amount.toString()
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentStep(5)}
                className="w-full px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-bold text-lg"
              >
                Continue to Review
              </button>
            </div>
          )}

          {/* Step 5: Confirm */}
          {currentStep === 5 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 5: Review & Confirm</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Card UID</span>
                  <span className="font-mono font-bold">{cardUID}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Card Type</span>
                  <span className="font-bold">
                    {cardTypes.find(t => t.id === selectedCardType)?.type_name}
                  </span>
                </div>
                {selectedCustomer && (
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-gray-600">Customer</span>
                    <span className="font-bold">{selectedCustomer}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Initial Balance</span>
                  <span className="font-bold text-green-600 text-lg">
                    ${parseFloat(initialTopup).toFixed(2)}
                  </span>
                </div>
              </div>
              
              <button
                onClick={handleRegisterCard}
                disabled={processing}
                className={`w-full px-6 py-4 rounded-lg font-bold text-lg transition-all duration-200 ${
                  processing
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-600 to-teal-600 text-white hover:from-green-700 hover:to-teal-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {processing ? (
                  <span className="flex items-center justify-center gap-3">
                    <Loader className="animate-spin" size={20} />
                    Registering Card...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-3">
                    <CheckCircle size={20} />
                    Register GameCard
                  </span>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white sticky top-6">
            <h3 className="text-xl font-bold mb-4">Quick Tips</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>Scan card within 5 seconds of tapping the button</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>Standard cards are free, VIP/Gold have annual fees</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>Initial balance is optional but recommended ($25+)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>Linking to customer enables family cards and history</span>
              </li>
            </ul>
            
            <div className="mt-6 pt-6 border-t border-purple-400">
              <p className="text-xs text-purple-200 mb-2">NEED HELP?</p>
              <button className="w-full px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
