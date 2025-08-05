import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState } from '@/types';
import i18n from '@/lib/i18n';

interface AppStoreState extends AppState {
  isInitialized: boolean;
  initialize: () => void;
}

export const useAppStore = create<AppStoreState>()(
  persist(
    (set, get) => ({
      language: 'en',
      theme: 'light',
      isInitialized: false,

      setLanguage: (language: 'en' | 'ar') => {
        set({ language });
        i18n.changeLanguage(language);
        
        // Update document direction for RTL support
        document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', language);
        
        // Update font class
        document.documentElement.className = document.documentElement.className
          .replace(/font-(arabic|english)/, '')
          .trim();
        document.documentElement.classList.add(`font-${language === 'ar' ? 'arabic' : 'english'}`);
      },

      setTheme: (theme: 'light' | 'dark') => {
        set({ theme });
        
        // Update document class for theme
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      toggleTheme: () => {
        const { theme, setTheme } = get();
        setTheme(theme === 'light' ? 'dark' : 'light');
      },

      initialize: () => {
        const { language, theme, setLanguage, setTheme } = get();
        
        // Apply stored language
        setLanguage(language);
        
        // Apply stored theme
        setTheme(theme);
        
        set({ isInitialized: true });
      },
    }),
    {
      name: 'app-settings',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
      }),
    }
  )
);