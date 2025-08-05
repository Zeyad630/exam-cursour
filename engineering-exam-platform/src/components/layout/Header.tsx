'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Globe, 
  User, 
  LogOut,
  Settings,
  BookOpen,
  BarChart3,
  Library
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/stores/useAppStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { cn } from '@/lib/utils';

type NavItemKey = 'home' | 'exam' | 'results' | 'resources';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  
  const { language, theme, setLanguage, toggleTheme } = useAppStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const navigationItems: Array<{ key: NavItemKey; href: string; icon: typeof BookOpen; requiresAuth?: boolean }> = [
    { key: 'home', href: '/', icon: BookOpen },
    { key: 'exam', href: '/exam', icon: BarChart3, requiresAuth: true },
    { key: 'results', href: '/results', icon: BarChart3, requiresAuth: true },
    { key: 'resources', href: '/resources', icon: Library },
  ];

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    router.push('/');
  };

  const isRTL = language === 'ar';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">
              Engineering Exam Platform
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => {
              if (item.requiresAuth && !isAuthenticated) return null;
              
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{t(`nav.${item.key}` as const)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLanguageToggle}
              className="h-9 w-9 p-0"
            >
              <Globe className="h-4 w-4" />
              <span className="sr-only">{t('common.language')}</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="h-9 w-9 p-0"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
              <span className="sr-only">{t('common.theme')}</span>
            </Button>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="h-9 w-9 p-0 rounded-full"
                >
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                    {user?.firstName?.charAt(0) || 'U'}
                  </div>
                </Button>

                {/* User Menu Dropdown */}
                {isUserMenuOpen && (
                  <div className={cn(
                    "absolute top-full mt-2 w-48 rounded-md border bg-background shadow-lg z-50",
                    isRTL ? "left-0" : "right-0"
                  )}>
                    <div className="py-1">
                      <div className="px-3 py-2 border-b">
                        <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                      
                      <Link
                        href="/profile"
                        className="flex items-center px-3 py-2 text-sm hover:bg-accent"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4 mr-2" />
                        {t('nav.profile')}
                      </Link>
                      
                      <Link
                        href="/profile/settings"
                        className="flex items-center px-3 py-2 text-sm hover:bg-accent"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        {t('profile.settings')}
                      </Link>
                      
                      <hr className="my-1" />
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-3 py-2 text-sm hover:bg-accent text-danger"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {t('nav.logout')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/auth/login">{t('nav.login')}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/auth/register">{t('nav.register')}</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden h-9 w-9 p-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-3">
              {navigationItems.map((item) => {
                if (item.requiresAuth && !isAuthenticated) return null;
                
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{t(`nav.${item.key}` as const)}</span>
                  </Link>
                );
              })}
              
              {!isAuthenticated && (
                <div className="pt-3 border-t space-y-2">
                  <Link
                    href="/auth/login"
                    className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>{t('nav.login')}</span>
                  </Link>
                  <Link
                    href="/auth/register"
                    className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>{t('nav.register')}</span>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>

      {/* Overlay for mobile menu */}
      {(isMobileMenuOpen || isUserMenuOpen) && (
        <div
          className="fixed inset-0 z-40 bg-black/20 md:hidden"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};