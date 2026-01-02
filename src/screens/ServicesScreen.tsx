import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  Image,
  SafeAreaView,
  StatusBar,
  ImageSourcePropType
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ServicesStackParamList } from '../types/navigation';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useLanguage } from '../contexts/LanguageContext';
import CustomHeader from '../components/CustomHeader';

type ServicesScreenNavigationProp = StackNavigationProp<ServicesStackParamList>;
type ScreenName = keyof Omit<ServicesStackParamList, 'Services'>;

type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: string | ImageSourcePropType;
  useImage?: boolean;
  color: string;
  screen: ScreenName;
};

const ServicesScreen = () => {
  const { t } = useLanguage();
  const navigation = useNavigation<ServicesScreenNavigationProp>();

  const services: ServiceItem[] = [
    { 
      id: '1', 
      title: t('service.coursDevise.title'), 
      subtitle: t('service.coursDevise.subtitle'),
      icon: 'attach-money',
      color: '#FF6B6B',
      screen: 'CoursDeDevise'
    },
    { 
      id: '2', 
      title: t('service.coursDesValeurs.title'), 
      subtitle: t('service.coursDesValeurs.subtitle'),
      icon: 'show-chart',
      color: '#4ECDC4',
      screen: 'CoursDesValeurs'
    },
    { 
      id: '3', 
      title: t('service.banquePopulaire.title'), 
      subtitle: t('service.banquePopulaire.subtitle'),
      icon: 'account-balance',
      color: '#45B7D1',
      screen: 'BanquePopulaire'
    },
    { 
      id: '4', 
      title: t('service.alertesPrix.title'), 
      subtitle: t('service.alertesPrix.subtitle'),
      icon: 'notifications',
      color: '#96CEB4',
      screen: 'AlertesPrix'
    },
    
  ];

  const handleServicePress = (screen: ScreenName) => {
    if (screen === 'CurrencyDetail') {
      navigation.navigate('CurrencyDetail', { 
        currency: { 
          id: 'usd',
          code: 'USD', 
          name: 'US Dollar',
          buy: 1.0,
          sell: 1.0,
          change: 0,
          lastUpdated: new Date().toISOString()
        } 
      });
    } else if (screen === 'CurrencyChart') {
      navigation.navigate('CurrencyChart', { currencyCode: 'USD' });
    } else {
      // Safe navigation for other screens
      navigation.navigate(screen as any);
    }
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#FF8C00" />
      <CustomHeader title={t('servicesTitle')} />
      <View style={styles.container}>
        {/* Services Grid */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.grid}>
            {services.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={[styles.serviceCard, { backgroundColor: service.color + '20' }]}
                onPress={() => handleServicePress(service.screen)}
              >
                <View style={[styles.iconContainer, { backgroundColor: service.color + '20' }]}>
                  {service.useImage ? (
                    <Image 
                      source={service.icon as ImageSourcePropType} 
                      style={styles.logoImage} 
                      resizeMode="contain"
                    />
                  ) : (
                    <Icon name={service.icon as string} size={24} color={service.color} />
                  )}
                </View>
                <View style={styles.serviceTextContainer}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                </View>
                <Icon name="chevron-right" size={24} color="#999" />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  grid: {
    width: '100%',
  },
  serviceCard: {
    width: '100%',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  serviceTextContainer: {
    flex: 1,
  },
  serviceSubtitle: {
    fontSize: 12,
    color: '#666',
  },
});

export default ServicesScreen;
