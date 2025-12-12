import * as React from 'react';
import InputMask from 'react-input-mask';
import { cn } from '@/shared/utils/cn';

export interface MaskedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  mask: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export function MaskedInput({
  mask,
  value,
  onChange,
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  id,
  className,
  ...props
}: MaskedInputProps) {
  const inputId = id || `masked-input-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = !!error;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}
          {props.required && <span className="text-danger-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}

        <InputMask
          mask={mask}
          value={value}
          onChange={handleChange}
          {...props}
        >
          {(inputProps: any) => (
            <input
              {...inputProps}
              id={inputId}
              className={cn(
                'w-full px-4 py-2.5 text-base rounded-lg border transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-offset-0',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50',
                'placeholder:text-gray-400',
                hasError
                  ? 'border-danger-300 focus:border-danger-500 focus:ring-danger-200'
                  : 'border-gray-300 focus:border-primary-500 focus:ring-primary-200',
                leftIcon && 'pl-10',
                rightIcon && 'pr-10',
                className
              )}
              aria-invalid={hasError}
              aria-describedby={
                error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
              }
            />
          )}
        </InputMask>

        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>

      {error && (
        <p id={`${inputId}-error`} className="text-sm text-danger-600 flex items-center gap-1">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${inputId}-helper`} className="text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
}

// Preset masks
export const InputMasks = {
  phone: '(999) 999-9999',
  phoneInternational: '+1 (999) 999-9999',
  creditCard: '9999 9999 9999 9999',
  expiry: '99/99',
  cvv: '999',
  ssn: '999-99-9999',
  zipCode: '99999',
  date: '99/99/9999',
};

// Convenience components
export function PhoneInput(props: Omit<MaskedInputProps, 'mask'>) {
  return <MaskedInput mask={InputMasks.phone} {...props} />;
}

export function CreditCardInput(props: Omit<MaskedInputProps, 'mask'>) {
  return <MaskedInput mask={InputMasks.creditCard} {...props} />;
}

export function ExpiryInput(props: Omit<MaskedInputProps, 'mask'>) {
  return <MaskedInput mask={InputMasks.expiry} {...props} />;
}

export function CVVInput(props: Omit<MaskedInputProps, 'mask'>) {
  return <MaskedInput mask={InputMasks.cvv} {...props} />;
}

export function ZipCodeInput(props: Omit<MaskedInputProps, 'mask'>) {
  return <MaskedInput mask={InputMasks.zipCode} {...props} />;
}

