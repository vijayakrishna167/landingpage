import React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef(({
    className,
    label,
    error,
    icon: Icon,
    rightElement,
    ...props
}, ref) => {
    return (
        <div className="space-y-1.5 w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group transition-all duration-200 ease-in-out focus-within:scale-[1.01]">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <Icon className="h-5 w-5" />
                    </div>
                )}
                <input
                    ref={ref}
                    className={cn(
                        'block w-full py-2.5 border rounded-xl text-gray-900 placeholder-gray-400',
                        'focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-gray-50/50 focus:bg-white sm:text-sm',
                        Icon ? 'pl-10' : 'pl-3',
                        rightElement ? 'pr-10' : 'pr-3',
                        error
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10'
                            : 'border-gray-200 focus:border-blue-500',
                        className
                    )}
                    {...props}
                />
                {rightElement && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        {rightElement}
                    </div>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-600 ml-1 animate-in slide-in-from-left-1">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';
