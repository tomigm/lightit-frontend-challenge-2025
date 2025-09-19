'use client'

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, ReactNode } from 'react'

export interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string,
  icon?: ReactNode,
  variant?: 'primary' | 'secondary'
}

const Button = ({ label, className, icon = false, variant = 'primary', ...props }: IButton) =>{
    return (
        
    <button {...props} className={cn( 
        'cursor-pointer flex items-center justify-center gap-2 shadow-input py-3 px-5 rounded-full',
        variant === 'primary' && 'bg-primary hover:bg-primary-hover text-white dark:bg-dark-elements',
        variant === 'secondary' && 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
        className
      )}>
        {icon}
        {label}
    </button>
);
}

export default Button;
