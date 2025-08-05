'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, User } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/stores/useAuthStore';
import { useAppStore } from '@/stores/useAppStore';
import { validateEmail, validatePassword } from '@/lib/utils';
import { RegisterData } from '@/types';

export default function RegisterPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { language } = useAppStore();
  const { register, isLoading, error, clearError } = useAuthStore();
  
  const [formData, setFormData] = React.useState<RegisterData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  
  const isRTL = language === 'ar';

  React.useEffect(() => {
    clearError();
  }, [clearError]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === 'confirmPassword') {
      setConfirmPassword(value);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear field error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        errors.password = passwordValidation.errors[0];
      }
    }
    
    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await register(formData);
      router.push('/');
    } catch {
      // Error is handled by the store
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground">
            {t('auth.registerTitle')}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {t('auth.registerSubtitle')}
          </p>
        </div>
        
        <Card padding="lg">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-md text-sm">
                {error}
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                name="firstName"
                label={t('auth.firstName')}
                labelAr={language === 'ar' ? 'الاسم الأول' : undefined}
                placeholder="John"
                value={formData.firstName}
                onChange={handleInputChange}
                error={formErrors.firstName}
                leftIcon={<User className="h-4 w-4" />}
                fullWidth
                isRTL={isRTL}
                required
              />
              
              <Input
                type="text"
                name="lastName"
                label={t('auth.lastName')}
                labelAr={language === 'ar' ? 'اسم العائلة' : undefined}
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleInputChange}
                error={formErrors.lastName}
                leftIcon={<User className="h-4 w-4" />}
                fullWidth
                isRTL={isRTL}
                required
              />
            </div>
            
            <Input
              type="email"
              name="email"
              label={t('auth.email')}
              labelAr={language === 'ar' ? 'البريد الإلكتروني' : undefined}
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleInputChange}
              error={formErrors.email}
              leftIcon={<Mail className="h-4 w-4" />}
              fullWidth
              isRTL={isRTL}
              required
            />
            
            <Input
              type="password"
              name="password"
              label={t('auth.password')}
              labelAr={language === 'ar' ? 'كلمة المرور' : undefined}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              error={formErrors.password}
              leftIcon={<Lock className="h-4 w-4" />}
              fullWidth
              isRTL={isRTL}
              required
            />
            
            <Input
              type="password"
              name="confirmPassword"
              label={t('auth.confirmPassword')}
              labelAr={language === 'ar' ? 'تأكيد كلمة المرور' : undefined}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={handleInputChange}
              error={formErrors.confirmPassword}
              leftIcon={<Lock className="h-4 w-4" />}
              fullWidth
              isRTL={isRTL}
              required
            />
            
            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
              className="h-12"
            >
              {t('auth.register')}
            </Button>
            
            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                {t('auth.hasAccount')}{' '}
              </span>
              <Link 
                href="/auth/login" 
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                {t('nav.login')}
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}