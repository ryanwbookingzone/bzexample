'use client';

import * as React from 'react';
import { Html5QrcodeScanner, Html5QrcodeScannerConfig, Html5QrcodeScanType } from 'html5-qrcode';
import { Camera, X, Check, AlertCircle } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { Button } from './button';
import { Input } from './input';

export interface QRScannerProps {
  onScan: (result: string) => void;
  onError?: (error: string) => void;
  onClose?: () => void;
  allowManualEntry?: boolean;
  placeholder?: string;
  className?: string;
}

export function QRScanner({
  onScan,
  onError,
  onClose,
  allowManualEntry = true,
  placeholder = 'Enter code manually',
  className,
}: QRScannerProps) {
  const [isScanning, setIsScanning] = React.useState(false);
  const [manualCode, setManualCode] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);
  const scannerRef = React.useRef<Html5QrcodeScanner | null>(null);
  const scannerId = React.useId();

  const startScanning = () => {
    setIsScanning(true);
    setError(null);
    setSuccess(false);

    // Configure scanner
    const config: Html5QrcodeScannerConfig = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
      showTorchButtonIfSupported: true,
      showZoomSliderIfSupported: true,
    };

    // Initialize scanner
    const scanner = new Html5QrcodeScanner(scannerId, config, /* verbose= */ false);
    
    scanner.render(
      // Success callback
      (decodedText) => {
        setSuccess(true);
        onScan(decodedText);
        
        // Cleanup and close
        setTimeout(() => {
          scanner.clear();
          setIsScanning(false);
        }, 500);
      },
      // Error callback
      (errorMessage) => {
        // Suppress common errors (camera not found, permission denied shown in UI)
        if (errorMessage.includes('NotFoundException') || 
            errorMessage.includes('NotAllowedError')) {
          return;
        }
        
        if (onError) {
          onError(errorMessage);
        }
      }
    );

    scannerRef.current = scanner;
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
      scannerRef.current = null;
    }
    setIsScanning(false);
    setError(null);
  };

  const handleManualSubmit = () => {
    if (manualCode.trim()) {
      setSuccess(true);
      onScan(manualCode.trim());
      setManualCode('');
      
      setTimeout(() => {
        setSuccess(false);
      }, 2000);
    }
  };

  const handleClose = () => {
    stopScanning();
    onClose?.();
  };

  React.useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, []);

  return (
    <div className={cn('bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            {isScanning ? 'Scanning...' : 'Scan QR Code'}
          </h3>
        </div>
        {onClose && (
          <button
            onClick={handleClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close scanner"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        )}
      </div>

      {/* Scanner area */}
      <div className="p-4">
        {!isScanning ? (
          <div className="text-center py-8">
            <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-6">
              Click the button below to start scanning
            </p>
            <Button
              onClick={startScanning}
              variant="primary"
              size="lg"
              leftIcon={<Camera />}
            >
              Start Camera
            </Button>
          </div>
        ) : (
          <div>
            {/* Scanner container */}
            <div id={scannerId} className="rounded-lg overflow-hidden" />

            {success && (
              <div className="mt-4 p-4 bg-success-50 border border-success-200 rounded-lg flex items-center gap-2 text-success-800 animate-fade-in">
                <Check className="h-5 w-5" />
                <span className="font-medium">Successfully scanned!</span>
              </div>
            )}

            {error && (
              <div className="mt-4 p-4 bg-danger-50 border border-danger-200 rounded-lg flex items-center gap-2 text-danger-800 animate-fade-in">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            <div className="mt-4">
              <Button
                onClick={stopScanning}
                variant="outline"
                size="md"
                fullWidth
              >
                Stop Scanning
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Manual entry */}
      {allowManualEntry && !isScanning && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600 mb-3">Or enter code manually:</p>
          <div className="flex gap-2">
            <Input
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder={placeholder}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleManualSubmit();
                }
              }}
              className="flex-1"
            />
            <Button
              onClick={handleManualSubmit}
              variant="primary"
              disabled={!manualCode.trim()}
            >
              Submit
            </Button>
          </div>

          {success && !isScanning && (
            <div className="mt-3 p-3 bg-success-50 border border-success-200 rounded-lg flex items-center gap-2 text-success-800 animate-fade-in">
              <Check className="h-4 w-4" />
              <span className="text-sm font-medium">Code submitted!</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

