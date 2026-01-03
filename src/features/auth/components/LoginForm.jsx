import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

import { loginSchema } from '../utils/validation';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

export const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { login, isLoading, error: authError } = useAuthStore();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
    });

    const onSubmit = async (data) => {
        try {
            await login(data);
            alert('Login Successful! Redirecting...');
            // Navigation would happen here
        } catch (err) {
            // Error is handled by store but we could do local things too
            console.error('Login failed form side', err);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Global Error Alert */}
            {authError && (
                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2 animate-shake border border-red-100">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{authError}</span>
                </div>
            )}

            {/* Email Field */}
            <Input
                label="Email address"
                type="email"
                placeholder="name@company.com"
                icon={Mail}
                error={errors.email?.message}
                {...register('email')}
            />

            {/* Password Field */}
            <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={Lock}
                error={errors.password?.message}
                {...register('password')}
                rightElement={
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:text-gray-600 p-1 rounded-md"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                    </button>
                }
            />

            {/* Actions: Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <input
                        id="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded cursor-pointer transition-transform active:scale-95"
                        {...register('rememberMe')}
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600 select-none cursor-pointer">
                        Remember me
                    </label>
                </div>
                <div className="text-sm">
                    <a href="#" className="font-medium text-gray-900 hover:text-gray-700 transition-colors">
                        Forgot password?
                    </a>
                </div>
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                isLoading={isLoading}
                className="w-full shadow-lg shadow-gray-900/10"
            >
                Sign in
                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
        </form>
    );
};
