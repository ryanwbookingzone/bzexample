import { WifiOff, RefreshCw } from 'lucide-react';

export const metadata = {
  title: 'Offline - BookingZone',
};

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <WifiOff className="h-24 w-24 text-gray-400 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          You're Offline
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          It looks like you've lost your internet connection. Some features may not be available.
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          <RefreshCw className="h-5 w-5" />
          Try Again
        </button>
        
        <div className="mt-8 text-sm text-gray-500">
          <p>While offline, you can:</p>
          <ul className="mt-2 space-y-1">
            <li>• View cached bookings</li>
            <li>• Browse previously visited pages</li>
            <li>• Access saved data</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

