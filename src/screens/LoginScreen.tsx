import * as React from 'react';
import { useState, useEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Alert } from 'react-native';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Switch,
  ImageBackground,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const LogoBCP = require('../assets/images/Logo_BCP.svg.png');
const backgroundImage = require('../assets/images/imageBackground.png');
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { RootStackParamList } from '../types/navigation';

// Define the type for the component's props
type LoginScreenProps = {};

type Language = 'fr' | 'en' | 'ar';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<LoginScreenProps> = (): React.ReactElement => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { language, showLanguageConfirmation, t } = useLanguage();
  const [showLanguages, setShowLanguages] = useState(false);
  
  // Debug effect to log language changes
  useEffect(() => {
    console.log('Current language in LoginScreen:', language);
  }, [language]);

  const backgroundColor = '#f5f5f5'; // Light gray background
  const { login, isLoading } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('errorTitle'), t('loginMissingFields'));
      return;
    }
    try {
      await login(email, password);
    } catch (error) {
      console.error('Login failed:', error);
      Alert.alert(t('errorTitle'), t('loginFailed'));
    }
  };

  const handleLanguageSelect = (lang: Language) => {
    if (lang !== language) {
      showLanguageConfirmation(lang, () => {
        setShowLanguages(false);
      });
    } else {
      setShowLanguages(false);
    }
  };

  const languageMap = t('languages') as Record<Language, LanguageOption>;

  const toggleLanguageDropdown = () => {
    setShowLanguages(!showLanguages);
  };

  // Type guard to check if the key is a valid language
  const isLanguage = (key: string): key is Language => {
    return ['en', 'fr', 'ar'].includes(key);
  };

  return (
    <ImageBackground 
      source={backgroundImage}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={styles.background}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={LogoBCP} 
            style={{width: 200, height: 100}} 
            resizeMode="contain"
          />
        </View>
        
        {/* Language Switch */}
        <View style={styles.languageSwitchContainer}>
          <TouchableOpacity
            style={[styles.languageButton, styles.activeLanguage]}
            onPress={toggleLanguageDropdown}
          >
            <Text style={styles.languageText}>
              {languageMap[language].label} ▼
            </Text>
          </TouchableOpacity>

          {showLanguages && (
            <View style={styles.languageDropdown}>
              {Object.entries(languageMap).map(([key, lang]) => {
                if (!isLanguage(key)) return null;
                return (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.languageOption,
                      key === language && styles.activeLanguageOption
                    ]}
                    onPress={() => handleLanguageSelect(key)}
                  >
                    <Text style={styles.languageText}>
                      {lang.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        

        {/* Login Form */}
        <View style={styles.blurContainer}>
          {/* Username */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={t('username')}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="default"
              placeholderTextColor="#666"
            />
          </View>

          {/* Password */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={t('password')}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor="#666"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Text style={styles.eyeText}>{showPassword ? t('hide') : t('show')}</Text>
            </TouchableOpacity>
          </View>

          {/* Remember Me */}
          <View style={styles.rememberContainer}>
            <Text style={styles.rememberText}>{t('rememberMe')}</Text>
            <Switch
              value={rememberMe}
              onValueChange={setRememberMe}
              thumbColor={rememberMe ? '#7f5af0' : '#ccc'}
            />
          </View>
        </View>

        {/* Links */}
        <View style={styles.linksContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.link}>{t('forgotPassword')}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>{t('signup')}</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity 
          style={[styles.button, isLoading && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>{t('login')}</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Custom Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('MainTabs', { screen: 'Agences' })}
        >
          <Text style={styles.tabIcon}>🏢</Text>
          <Text style={styles.tabLabel}>{t('tabLabels')[0]}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.tabItem}
          onPress={() => navigation.navigate('MainTabs', { screen: 'Services' })}
        >
          <Text style={styles.tabIcon}>📞</Text>
          <Text style={styles.tabLabel}>{t('tabLabels')[1]}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.tabItem}
          onPress={() => navigation.navigate('MainTabs', { screen: 'Contacts' })}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>{t('tabLabels')[2]}</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

interface LanguageOption {
  label: string;
}

interface Styles {
  background: ViewStyle;
  logoImage: {
    width: number;
    height: number;
    resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  };
  languageSwitch: ViewStyle;
  languageSwitchContainer: ViewStyle;
  languageButton: ViewStyle;
  languageText: TextStyle;
  logoContainer: ViewStyle;
  blurContainer: ViewStyle;
  inputWrapper: ViewStyle;
  input: TextStyle;
  rememberContainer: ViewStyle;
  rememberText: TextStyle;
  link: TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  activeLanguage: ViewStyle;
  activeLanguageOption: ViewStyle;
  languageDropdown: ViewStyle;
  languageOption: ViewStyle;
  tabBar: ViewStyle;
  tabItem: ViewStyle;
  tabIcon: TextStyle;
  tabLabel: TextStyle;
  linksContainer: ViewStyle;
  buttonDisabled: ViewStyle;
  eyeIcon: ViewStyle;
  eyeText: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  background: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  // Links visible and styled
  link: {
    color: '#000000',
    fontSize: 14,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  // Tab bar styles
  tabBar: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    color: '#7e4a46',
  },
  linksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: -10,
    marginBottom: 5,
  },
  languageSwitchContainer: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1000,
    alignItems: 'flex-end',
  },
  languageSwitch: {
  },
  languageButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  languageText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  activeLanguage: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeLanguageOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  languageDropdown: {
    position: 'absolute',
    top: 40,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    borderRadius: 10,
    overflow: 'hidden',
    minWidth: 150,
    marginTop: 5,
    elevation: 5,
  },
  languageOption: {
    padding: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: -80,
  },
  logoImage: {
    width: 200,
    height: 100,
  },
  blurContainer: {
    borderRadius: 15,
    padding: 25,
    marginVertical: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    width: '90%',
    maxWidth: 400,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    height: 55,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    position: 'relative',
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    padding: 5,
  },
  rightIconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  eyeIcon: {
    padding: 5,
    marginLeft: 5,
  },
  eyeText: {
    color: '#7e4a46',
    fontWeight: '600',
  },
  input: {
    flex: 1,
    color: '#333',
    paddingVertical: 8,
    fontSize: 15,
    marginLeft: 10,
    height: '100%',
    backgroundColor: 'transparent',
    fontFamily: 'System',
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 15,
  },
  rememberText: {
    color: '#333',
    fontSize: 13,
  },
  button: {
    backgroundColor: '#7e4a46',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    minHeight: 50,
    alignSelf: 'center',
    minWidth: 200,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    letterSpacing: 0.3,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});

export default LoginScreen;