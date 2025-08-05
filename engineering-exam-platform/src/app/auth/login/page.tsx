'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Mail, Lock } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/stores/useAuthStore';
import { useAppStore } from '@/stores/useAppStore';
import { validateEmail } from '@/lib/utils';

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { language } = useAppStore();
  const { login, isLoading, error, clearError } = useAuthStore();
  
  const [formData, setFormData] = React.useState({
    email: '',
    password: '',
  });
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  
  const isRTL = language === 'ar';

  React.useEffect(() => {
    clearError();
  }, [clearError]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear field error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await login(formData.email, formData.password);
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
            {t('auth.loginTitle')}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {t('auth.loginSubtitle')}
          </p>
        </div>
        
        <Card padding="lg">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-md text-sm">
                {error}
              </div>
            )}
            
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
            
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <Link 
                  href="#" 
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  {t('auth.forgotPassword')}
                </Link>
              </div>
            </div>
            
            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
              className="h-12"
            >
              {t('auth.login')}
            </Button>
            
            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                {t('auth.noAccount')}{' '}
              </span>
              <Link 
                href="/auth/register" 
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                {t('nav.register')}
              </Link>
            </div>
          </form>
        </Card>
        
        {/* Demo Credentials */}
        <Card padding="md" className="bg-muted/30">
          <div className="text-center text-sm">
            <p className="font-medium text-foreground mb-2">Demo Credentials:</p>
            <p className="text-muted-foreground">
              Email: test@example.com<br />
              Password: password
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}