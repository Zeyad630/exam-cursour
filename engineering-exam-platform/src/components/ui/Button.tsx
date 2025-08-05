'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  asChild = false,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-md disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-blue-500',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-blue-500',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground focus:ring-blue-500',
    ghost: 'hover:bg-accent hover:text-accent-foreground focus:ring-blue-500',
    destructive: 'bg-danger text-white hover:bg-danger-600 focus:ring-red-500',
  };
  
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-11 px-8 text-lg',
  };
  
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const buttonClasses = cn(
    baseClasses,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
  );

  // If asChild is true, we clone the child element and apply our classes
  if (asChild) {
    return React.Children.map(children, child => {
      if (React.isValidElement(child)) {
        const childProps = child.props as { className?: string };
        return React.cloneElement(child, {
          className: cn(buttonClasses, childProps.className),
          ...props,
        } as React.HTMLAttributes<HTMLElement>);
      }
      return child;
    });
  }

  return (
    <button
      className={buttonClasses}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className={cn('animate-spin', iconSizes[size], children && 'mr-2')} />
      ) : leftIcon ? (
        <span className={cn(iconSizes[size], children && 'mr-2')}>{leftIcon}</span>
      ) : null}
      
      {children}
      
      {rightIcon && !isLoading && (
        <span className={cn(iconSizes[size], children && 'ml-2')}>{rightIcon}</span>
      )}
    </button>
  );
};