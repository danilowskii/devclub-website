import React from 'react';
import { Slot } from '@radix-ui/react-slot';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'cta';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  className = '', 
  children, 
  asChild = false,
  ...props 
}) => {
  const Comp = asChild ? Slot : 'button';
  
  const baseStyles = 'px-6 py-3 rounded-md transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-color-focus disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-color-accent text-white hover:bg-opacity-90 active:scale-95',
    secondary: 'bg-color-surface text-color-foreground border border-color-border hover:bg-color-surface-elevated active:scale-95',
    ghost: 'bg-transparent cursor-pointer text-color-foreground border border-black hover:border hover:border-white/30 transition-all duration-300 ease-in-out active:scale-95',
    cta: 'group cursor-pointer bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 duration-300 ease-in-out transition-colors text-white font-bold uppercase active:scale-95'
  };

  return (
    <Comp 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
};
