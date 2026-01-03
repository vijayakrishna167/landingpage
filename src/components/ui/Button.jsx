import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils'; // Adjust path based on location

export const Button = React.forwardRef(({
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    children,
    disabled,
    type = 'button',
    ...props
}, ref) => {
    const variants = {
        primary: 'bg-gray-900 text-white hover:bg-gray-800 border-transparent focus:ring-gray-900',
        secondary: 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300 focus:ring-gray-900',
        ghost: 'bg-transparent text-gray-600 hover:bg-gray-50 border-transparent focus:ring-gray-900 hover:text-gray-900',
        link: 'bg-transparent text-blue-600 hover:text-blue-500 underline-offset-4 hover:underline border-transparent shadow-none',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-6 py-3 text-base',
    };

    return (
        <button
            ref={ref}
            type={type}
            disabled={disabled || isLoading}
            className={cn(
                'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 active:scale-[0.98]',
                'border shadow-sm',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </button>
    );
});

Button.displayName = 'Button';
