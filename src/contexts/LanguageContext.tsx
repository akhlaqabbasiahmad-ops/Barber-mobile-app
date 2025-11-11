import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';

interface LanguageContextType {
  language: string;
  changeLanguage: (lang: string) => Promise<void>;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language || 'en');
  const [isRTL, setIsRTL] = useState(I18nManager.isRTL);

  useEffect(() => {
    // Set initial RTL based on saved language FIRST, before loading language
    const initializeRTL = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('app_language');
        const isArabic = savedLanguage === 'ar';
        if (savedLanguage) {
          I18nManager.forceRTL(isArabic);
          I18nManager.allowRTL(true);
          setIsRTL(isArabic);
          setLanguage(savedLanguage);
          // Change i18n language immediately
          await i18n.changeLanguage(savedLanguage);
        } else {
          // Default to English
          I18nManager.forceRTL(false);
          I18nManager.allowRTL(true);
          setIsRTL(false);
          setLanguage('en');
        }
      } catch (error) {
        console.error('Error initializing RTL:', error);
      }
    };
    initializeRTL();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('app_language');
      if (savedLanguage) {
        await changeLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    }
  };

  const changeLanguage = async (lang: string) => {
    try {
      await i18n.changeLanguage(lang);
      await AsyncStorage.setItem('app_language', lang);
      setLanguage(lang);
      
      const isArabic = lang === 'ar';
      setIsRTL(isArabic);
      
      // Update RTL setting - force RTL for Arabic, LTR for English
      // Note: I18nManager.forceRTL requires app restart, but we'll set it anyway
      // The isRTL state will be used throughout the app for manual RTL styling
      I18nManager.forceRTL(isArabic);
      I18nManager.allowRTL(true);
      
      // Try to reload app to apply RTL changes
      try {
        if (Updates.isEnabled) {
          await Updates.reloadAsync();
        } else {
          // In development or if Updates not available, use RNRestart or manual reload
          console.log('RTL change requires app restart. Please reload the app.');
        }
      } catch (e) {
        console.log('Could not reload app automatically. Please restart manually.');
      }
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

