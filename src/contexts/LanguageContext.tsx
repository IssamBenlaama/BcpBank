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
  // Common UI
  errorTitle: {
    en: 'Error',
    fr: 'Erreur',
    ar: 'خطأ',
  },
  cancel: {
    en: 'Cancel',
    fr: 'Annuler',
    ar: 'إلغاء',
  },
  settings: {
    en: 'Settings',
    fr: 'Paramètres',
    ar: 'الإعدادات',
  },
  later: {
    en: 'Later',
    fr: 'Plus tard',
    ar: 'لاحقًا',
  },
  activate: {
    en: 'Activate',
    fr: 'Activer',
    ar: 'تفعيل',
  },
  deny: {
    en: 'Deny',
    fr: 'Refuser',
    ar: 'رفض',
  },
  openSettings: {
    en: 'Open Settings',
    fr: 'Ouvrir les paramètres',
    ar: 'فتح الإعدادات',
  },
  // Location/Agencies specific
  locationRequiredTitle: {
    en: 'Location Required',
    fr: 'Localisation requise',
    ar: 'الموقع مطلوب',
  },
  locationRequiredDescription: {
    en: 'Enable your location to see the nearest Banque Populaire agencies.',
    fr: 'Activez votre position pour voir les agences Banque Populaire les plus proches de vous.',
    ar: 'فعّل موقعك لعرض أقرب وكالات البنك الشعبي.',
  },
  enableLocation: {
    en: 'Enable Location',
    fr: 'Activer la localisation',
    ar: 'تفعيل الموقع',
  },
  permissionTitle: {
    en: 'Location Permission',
    fr: 'Autorisation de localisation',
    ar: 'إذن الموقع',
  },
  permissionMessage: {
    en: 'Enable your location to view the nearest agencies.',
    fr: 'Activez votre position pour voir les agences les plus proches de vous.',
    ar: 'فعّل موقعك لعرض أقرب الوكالات.',
  },
  permissionRequiredTitle: {
    en: 'Permission Required',
    fr: 'Autorisation requise',
    ar: 'الإذن مطلوب',
  },
  permissionRequiredMessage: {
    en: 'Please enable location access in the app settings to view nearby agencies.',
    fr: 'Veuillez activer l\'accès à la localisation dans les paramètres de l\'application pour afficher les agences à proximité.',
    ar: 'يرجى تفعيل الوصول إلى الموقع في إعدادات التطبيق لعرض الوكالات القريبة.',
  },
  useWithoutLocation: {
    en: 'Use without location',
    fr: 'Utiliser sans localisation',
    ar: 'الاستخدام بدون موقع',
  },
  locationErrorTitle: {
    en: 'Location Error',
    fr: 'Erreur de localisation',
    ar: 'خطأ في الموقع',
  },
  locationErrorCannotGetPosition: {
    en: 'Unable to get your position',
    fr: 'Impossible d\'obtenir votre position',
    ar: 'غير قادر على الحصول على موقعك',
  },
  locationErrorPermissionDenied: {
    en: 'Location permission denied. Please enable location in settings.',
    fr: 'Permission de localisation refusée. Veuillez activer la localisation dans les paramètres.',
    ar: 'تم رفض إذن الموقع. يرجى تفعيل الموقع في الإعدادات.',
  },
  locationErrorUnavailable: {
    en: 'Location unavailable. Ensure GPS is enabled and you have internet connection.',
    fr: 'Position indisponible. Vérifiez que le GPS est activé et que vous avez une connexion internet.',
    ar: 'الموقع غير متاح. تأكد من تفعيل GPS وتوفر اتصال بالإنترنت.',
  },
  locationErrorTimeout: {
    en: 'Location request timed out. Check your connection and try again.',
    fr: 'La recherche de localisation a pris trop de temps. Vérifiez votre connexion et réessayez.',
    ar: 'انتهت مهلة طلب الموقع. تحقق من الاتصال وحاول مرة أخرى.',
  },
  errorCannotMakeCall: {
    en: 'Unable to place a call',
    fr: 'Impossible de passer un appel téléphonique',
    ar: 'غير قادر على إجراء مكالمة هاتفية',
  },
  errorCannotOpenMaps: {
    en: 'Unable to open the maps application',
    fr: 'Impossible d\'ouvrir l\'application de cartes',
    ar: 'غير قادر على فتح تطبيق الخرائط',
  },
  availableServicesTitle: {
    en: 'Available services:',
    fr: 'Services disponibles:',
    ar: 'الخدمات المتاحة:',
  },
  banquePopulaire: {
    en: 'Banque Populaire',
    fr: 'Banque Populaire',
    ar: 'البنك الشعبي',
  },
  regionalOffice: {
    en: 'Regional Office',
    fr: 'Direction Régionale',
    ar: 'الإدارة الجهوية',
  },
  call: {
    en: 'Call',
    fr: 'Appeler',
    ar: 'اتصال',
  },
  directions: {
    en: 'Directions',
    fr: 'Itinéraire',
    ar: 'الاتجاهات',
  },
  'feature.closestAgency': {
    en: 'Quickly find the closest agency',
    fr: 'Trouvez rapidement l\'agence la plus proche',
    ar: 'اعثر بسرعة على أقرب وكالة',
  },
  'feature.openingHoursRealtime': {
    en: 'See opening hours in real time',
    fr: 'Voir les horaires d\'ouverture en temps réel',
    ar: 'عرض ساعات العمل في الوقت الفعلي',
  },
  'feature.getDirections': {
    en: 'Get directions to the agency',
    fr: 'Obtenir l\'itinéraire vers l\'agence',
    ar: 'الحصول على الاتجاهات إلى الوكالة',
  },
  servicesTitle: {
    en: 'Services',
    fr: 'Services',
    ar: 'الخدمات',
  },
  // Login-related
  username: {
    en: 'Username',
    fr: 'Nom d\'utilisateur',
    ar: 'اسم المستخدم',
  },
  password: {
    en: 'Password',
    fr: 'Mot de passe',
    ar: 'كلمة المرور',
  },
  rememberMe: {
    en: 'Remember me',
    fr: 'Se souvenir de moi',
    ar: 'تذكرني',
  },
  forgotPassword: {
    en: 'Forgot Password?',
    fr: 'Mot de passe oublié ?',
    ar: 'هل نسيت كلمة المرور؟',
  },
  signup: {
    en: 'Sign Up',
    fr: 'S\'inscrire',
    ar: 'إنشاء حساب',
  },
  login: {
    en: 'Login',
    fr: 'Se connecter',
    ar: 'تسجيل الدخول',
  },
  show: {
    en: 'Show',
    fr: 'Afficher',
    ar: 'إظهار',
  },
  hide: {
    en: 'Hide',
    fr: 'Masquer',
    ar: 'إخفاء',
  },
  loginMissingFields: {
    en: 'Please enter both username and password',
    fr: 'Veuillez saisir le nom d\'utilisateur et le mot de passe',
    ar: 'يرجى إدخال اسم المستخدم وكلمة المرور',
  },
  loginFailed: {
    en: 'Login failed. Please check your credentials and try again.',
    fr: 'Échec de la connexion. Veuillez vérifier vos identifiants et réessayer.',
    ar: 'فشل تسجيل الدخول. يرجى التحقق من بيانات الاعتماد والمحاولة مرة أخرى.',
  },
  'service.coursDevise.title': {
    en: 'Exchange Rates',
    fr: 'Cours de Devise',
    ar: 'أسعار الصرف',
  },
  'service.coursDevise.subtitle': {
    en: 'Track currencies in real time and convert instantly',
    fr: 'Suivez les devises en temps réel et convertissez instantanément',
    ar: 'تابع العملات لحظيًا وقم بالتحويل فورًا',
  },
  'service.coursDesValeurs.title': {
    en: 'Market Values',
    fr: 'Cours des Valeurs',
    ar: 'قيم السوق',
  },
  'service.coursDesValeurs.subtitle': {
    en: 'Track market values in real time and visualize trends',
    fr: 'Suivez les valeurs du marché en temps réel et visualisez les tendances',
    ar: 'تابع قيم السوق لحظيًا وشاهد الاتجاهات',
  },
  'service.banquePopulaire.title': {
    en: 'Banque Populaire',
    fr: 'Banque Populaire',
    ar: 'البنك الشعبي',
  },
  'service.banquePopulaire.subtitle': {
    en: 'Access the official Banque Populaire page',
    fr: 'Accédez à la page officielle de la Banque Populaire',
    ar: 'الوصول إلى الصفحة الرسمية للبنك الشعبي',
  },
  'service.alertesPrix.title': {
    en: 'Price Alerts',
    fr: 'Alertes Prix',
    ar: 'تنبيهات الأسعار',
  },
  'service.alertesPrix.subtitle': {
    en: 'Receive notifications for price thresholds',
    fr: 'Recevez des notifications pour les seuils des prix',
    ar: 'استقبل إشعارات عند تجاوز حدود الأسعار',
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
    };
  };
  // Add missing properties that are used in the implementation
  label?: string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

type LanguageProviderProps = {
  children: ReactNode;
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('fr');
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
          // If no saved language, default to French and persist it
          const lang: Language = 'fr';
          setCurrentLanguage(lang);
          setIsRTL(false);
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
        fr: { label: 'Français' },
        en: { label: 'English' },
        ar: { label: 'العربية' },
      };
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
          fr: { label: 'Français' },
          en: { label: 'English' },
          ar: { label: 'العربية' },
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
