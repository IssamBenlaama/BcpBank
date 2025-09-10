import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { I18nManager, NativeModules, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, useNavigation } from '@react-navigation/native';

// Helper to get device locale without expo
const getDeviceLocale = (): string => {
  try {
    // iOS
    if (Platform.OS === 'ios') {
      return NativeModules.SettingsManager.settings.AppleLocale ||
             NativeModules.SettingsManager.settings.AppleLanguages[0];
    } 
    // Android
    return NativeModules.I18nManager.localeIdentifier;
  } catch (e) {
    console.warn('Error getting device locale', e);
    return 'en';
  }
};

type Language = 'en' | 'fr' | 'ar';

type Translations = {
  [key: string]: {
    [key in Language]: string;
  };
};

const translations: Translations = {
  welcome: {
    en: 'Welcome',
    fr: 'Bienvenue',
    ar: 'مرحبا بك',
  },
  searchPlaceholder: {
    en: 'Search for a location',
    fr: 'Rechercher un lieu',
    ar: 'ابحث عن موقع',
  },
  nearbyAgencies: {
    en: 'Nearby BCP Agencies',
    fr: 'Agences BCP à proximité',
    ar: 'فروع BCP القريبة',
  },
  callAgency: {
    en: 'Call Agency',
    fr: 'Appeler l\'agence',
    ar: 'اتصل بالفرع',
  },
  getDirections: {
    en: 'Get Directions',
    fr: 'Itinéraire',
    ar: 'احصل على الاتجاهات',
  },
  loadingLocation: {
    en: 'Loading your location...',
    fr: 'Chargement de votre position...',
    ar: 'جاري تحميل موقعك...',
  },
  errorLocation: {
    en: 'Error getting location',
    fr: 'Erreur de localisation',
    ar: 'خطأ في تحديد الموقع',
  },
  retry: {
    en: 'Retry',
    fr: 'Réessayer',
    ar: 'إعادة المحاولة',
  },
  away: {
    en: 'away',
    fr: 'loin',
    ar: 'بعيد',
  },
  fromYourLocation: {
    en: 'from your location',
    fr: 'de votre position',
    ar: 'من موقعك',
  },
  open: {
    en: 'Open',
    fr: 'Ouvert',
    ar: 'مفتوح',
  },
  closed: {
    en: 'Closed',
    fr: 'Fermé',
    ar: 'مغلق',
  },
};

type LanguageContextType = {
  t: (key: string) => any;
  language: Language;
  showLanguageConfirmation: (lang: Language, callback: () => void) => void;
  changeLanguage: (lang: Language) => void;
  isRTL: boolean;
  languages: {
    [key: string]: {
      label: string;
      flag: string;
    };
  };
  // Add missing properties that are used in the implementation
  label?: string;
  flag?: string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

type LanguageProviderProps = {
  children: ReactNode;
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [isRTL, setIsRTL] = useState(false);
  // Remove direct use of useNavigation here as it's not available in the context provider
  // We'll handle navigation through callbacks instead

  // Load saved language from AsyncStorage on initial render
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('@language');
        if (savedLanguage) {
          setCurrentLanguage(savedLanguage as Language);
          setIsRTL(savedLanguage === 'ar');
        } else {
          // If no saved language, use device locale
          const deviceLocale = getDeviceLocale();
          let deviceLanguage = 'en';
          
          // Extract language code (e.g., 'en' from 'en-US')
          if (deviceLocale) {
            deviceLanguage = deviceLocale.split('-')[0];
          }
          
          const supportedLanguages: Language[] = ['en', 'fr', 'ar'];
          const lang = supportedLanguages.includes(deviceLanguage as Language) 
            ? deviceLanguage as Language 
            : 'en';
          
          setCurrentLanguage(lang);
          setIsRTL(lang === 'ar');
          await AsyncStorage.setItem('@language', lang);
        }
      } catch (error) {
        console.error('Error loading language', error);
      }
    };

    loadLanguage();
  }, []);

  // Force RTL layout for RTL languages
  useEffect(() => {
    I18nManager.forceRTL(isRTL);
  }, [isRTL]);

  const changeLanguage = useCallback(async (lang: Language) => {
    if (lang === currentLanguage) return;
    
    try {
      console.log('Changing language to:', lang);
      await AsyncStorage.setItem('@language', lang);
      
      // Update the language and RTL settings
      setCurrentLanguage(lang);
      const shouldBeRTL = lang === 'ar';
      setIsRTL(shouldBeRTL);
      I18nManager.forceRTL(shouldBeRTL);
      
      // Return true to indicate success
      // The actual navigation should be handled by the component using the callback
      return true;
    } catch (error) {
      console.error('Error saving language', error);
      return false;
    }
  }, [currentLanguage]);

  // Show language confirmation dialog
  const showLanguageConfirmation = (lang: Language, callback: () => void) => {
    Alert.alert(
      currentLanguage === 'fr' ? 'Changer de langue' : 'Change Language',
      currentLanguage === 'fr' 
        ? 'Voulez-vous changer la langue de l\'application ?' 
        : 'Do you want to change the application language?',
      [
        {
          text: currentLanguage === 'fr' ? 'Annuler' : 'Cancel',
          style: 'cancel',
        },
        {
          text: currentLanguage === 'fr' ? 'Changer' : 'Change',
          onPress: async () => {
            await changeLanguage(lang);
            callback();
          },
        },
      ],
      { cancelable: true }
    );
  };

  // Translation function
  const t = (key: string): any => {
    // Get the current language value at the time of the function call
    const currentLang = currentLanguage;
    console.log(`Getting translation for key: ${key}, current language: ${currentLang}`);
    
    // Handle special cases
    if (key === 'languages') {
      return {
        fr: { label: 'Français', flag: '🇫🇷' },
        en: { label: 'English', flag: '🇬🇧' },
        ar: { label: 'العربية', flag: '🇹🇳' },
      };
    }
    
    // Handle hardcoded translations
    const hardcodedTranslations: Record<string, string> = {
      username: 'Username',
      password: 'Password',
      rememberMe: 'Remember me',
      forgotPassword: 'Forgot Password?',
      signup: 'Sign Up',
      login: 'Login',
      // Add more hardcoded translations here if needed
    };
    
    if (hardcodedTranslations[key]) {
      return hardcodedTranslations[key];
    }
    
    // Handle tab labels
    if (key === 'tabLabels') {
      const labels: Record<Language, string[]> = {
        en: ['Agencies', 'Services', 'Contacts'],
        fr: ['Agences', 'Services', 'Contacts'],
        ar: ['الفروع', 'الخدمات', 'اتصل بنا']
      };
      return labels[currentLang] || ['Agencies', 'Services', 'Contacts'];
    }
    
    // Handle translations from the translations object
    if (translations[key]) {
      const translation = translations[key][currentLang];
      if (!translation) {
        console.warn(`No ${currentLang} translation found for key: ${key}`);
        return key;
      }
      return translation;
    }
    
    console.warn(`No translation found for key: ${key}`);
    return key;
  };

  return (
    <LanguageContext.Provider 
      value={{ 
        t, 
        language: currentLanguage, 
        changeLanguage, 
        isRTL,
        showLanguageConfirmation,
        languages: {
          fr: { label: 'Français', flag: '🇫🇷' },
          en: { label: 'English', flag: '🇬🇧' },
          ar: { label: 'العربية', flag: '🇹🇳' },
        }
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
