'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelAr?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  isRTL?: boolean;
}

export const Input: React.FC<InputProps> = ({
  className,
  type,
  label,
  labelAr,
  error,
  leftIcon,
  rightIcon,
  fullWidth = false,
  isRTL = false,
  id,
  ...props
}) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [inputId] = React.useState(id || `input-${Math.random().toString(36).substr(2, 9)}`);
  
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={cn('space-y-2', fullWidth && 'w-full')}>
      {(label || labelAr) && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {isRTL && labelAr ? labelAr : label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className={cn(
            'absolute top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none',
            isRTL ? 'right-3' : 'left-3'
          )}>
            {leftIcon}
          </div>
        )}
        
        <input
          type={inputType}
          id={inputId}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            leftIcon && (isRTL ? 'pr-10' : 'pl-10'),
            (rightIcon || isPassword) && (isRTL ? 'pl-10' : 'pr-10'),
            error && 'border-danger focus:ring-red-500',
            className
          )}
          {...props}
        />
        
        {isPassword && (
          <button
            type="button"
            className={cn(
              'absolute top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors',
              isRTL ? 'left-3' : 'right-3'
            )}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
        
        {rightIcon && !isPassword && (
          <div className={cn(
            'absolute top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none',
            isRTL ? 'left-3' : 'right-3'
          )}>
            {rightIcon}
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-danger">{error}</p>
      )}
    </div>
  );
};