import { Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

/**
 * Loading Spinner Component
 * Animated loading indicator with optional text
 */
export function LoadingSpinner({ size = 'md', className, text }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2 className={cn('animate-spin text-purple-600', sizeClasses[size], className)} />
      {text && <p className="text-sm text-gray-600 animate-pulse">{text}</p>}
    </div>
  );
}

/**
 * Full Page Loading Spinner
 * Centered spinner that takes up the full viewport
 */
export function FullPageLoader({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <LoadingSpinner size="xl" text={text} />
    </div>
  );
}

/**
 * Inline Loading Button State
 * Small spinner for button loading states
 */
export function ButtonSpinner() {
  return <Loader2 className="w-4 h-4 animate-spin" />;
}

export default LoadingSpinner;

