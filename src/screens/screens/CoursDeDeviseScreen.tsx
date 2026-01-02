import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ServicesStackParamList } from '../../types/navigation';

// Sample data - you might want to fetch this from an API
const currencyRates = [
  { id: 1, currency: 'Dollar Américain', code: 'USD', buy: '9.80', sell: '9.90' },
  { id: 2, currency: 'Euro', code: 'EUR', buy: '10.50', sell: '10.60' },
  { id: 3, currency: 'Livre Sterling', code: 'GBP', buy: '12.30', sell: '12.50' },
  { id: 4, currency: 'Dinar Algérien', code: 'DZD', buy: '0.072', sell: '0.075' },
  { id: 5, currency: 'Dirham EAU', code: 'AED', buy: '2.67', sell: '2.70' },
  { id: 6, currency: 'Dollar Canadien', code: 'CAD', buy: '7.20', sell: '7.30' },
  { id: 7, currency: 'Franc CFA', code: 'XOF', buy: '0.016', sell: '0.017' },
  { id: 8, currency: 'Yen Japonais', code: 'JPY', buy: '0.072', sell: '0.075' },
];

type NavigationProp = NativeStackNavigationProp<ServicesStackParamList, 'CoursDeDevise'>;

const CoursDeDeviseScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const getFlag = (code: string) => {
    switch ((code || '').toUpperCase()) {
      case 'USD': return '🇺🇸';
      case 'EUR': return '🇪🇺';
      case 'GBP': return '🇬🇧';
      case 'CAD': return '🇨🇦';
      case 'JPY': return '🇯🇵';
      case 'AED': return '🇦🇪';
      case 'DZD': return '🇩🇿';
      case 'MAD': return '🇲🇦';
      case 'TND': return '🇹🇳';
      case 'XOF': return '🇸🇳'; // one of the major XOF countries
      default: return '🏳️';
    }
  };

  return (
    <View style={styles.container}>
      {/* Date */}
      <Text style={styles.dateText}>Mise à jour le {currentDate}</Text>

      {/* Currency Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.headerText, { flex: 3 }]}>Devise</Text>
        <Text style={[styles.headerText, { textAlign: 'right' }]}>Achat</Text>
        <Text style={[styles.headerText, { textAlign: 'right' }]}>Vente</Text>
      </View>

      {/* Currency List */}
      <ScrollView style={styles.scrollView}>
        {currencyRates.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.currencyRow}
            onPress={() => navigation.navigate('CurrencyChart', { currency: item })}
          >
            <View style={styles.currencyInfo}>
              <View style={styles.flagAndCode}>
                <Text style={styles.flag}>{getFlag(item.code)}</Text>
                <Text style={styles.currencyCode}>{item.code}</Text>
              </View>
              <Text style={styles.currencyName}>{item.currency}</Text>
            </View>
            <Text style={styles.rateText}>{item.buy}</Text>
            <Text style={[styles.rateText, { color: '#2ecc71' }]}>{item.sell}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default CoursDeDeviseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  dateText: {
    padding: 16,
    color: '#7f8c8d',
    fontSize: 14,
    backgroundColor: '#f8f9fa',
  },
  tableHeader: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    flex: 2,
    fontWeight: '600',
    color: '#7f8c8d',
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  currencyRow: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  currencyInfo: {
    flex: 3,
  },
  flagAndCode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  flag: {
    fontSize: 18,
    marginRight: 6,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  currencyName: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  rateText: {
    flex: 2,
    textAlign: 'right',
    fontSize: 15,
    color: '#e74c3c',
    fontWeight: '500',
  },
});
