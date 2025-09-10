import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ServicesStackParamList } from '../types/navigation';

interface CurrencyDetailScreenProps {
  route: RouteProp<ServicesStackParamList, 'CurrencyDetail'>;
  navigation: StackNavigationProp<ServicesStackParamList, 'CurrencyDetail'>;
}

const CurrencyDetailScreen: React.FC<CurrencyDetailScreenProps> = ({ route }) => {
  const { currency } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{currency.name}</Text>
        <Text style={styles.code}>{currency.code}</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Achat</Text>
          <Text style={styles.value}>{currency.buy} TND</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Vente</Text>
          <Text style={styles.value}>{currency.sell} TND</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Variation</Text>
          <Text style={[
            styles.value, 
            currency.change >= 0 ? styles.positive : styles.negative
          ]}>
            {currency.change >= 0 ? '+' : ''}{currency.change}%
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Dernière mise à jour</Text>
          <Text style={styles.value}>{new Date().toLocaleString()}</Text>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Historique des 7 derniers jours</Text>
        {/* Chart would go here */}
        <View style={styles.chartPlaceholder}>
          <Text>Graphique d'évolution</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  code: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  infoContainer: {
    padding: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  positive: {
    color: '#4CAF50',
  },
  negative: {
    color: '#F44336',
  },
  chartContainer: {
    marginTop: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  chartPlaceholder: {
    height: 200,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
  },
});

export default CurrencyDetailScreen;
