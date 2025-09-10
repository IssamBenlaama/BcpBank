import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ServicesStackParamList } from '../../types/navigation';
import Icon from 'react-native-vector-icons/MaterialIcons';

type AlertesPrixScreenNavigationProp = StackNavigationProp<ServicesStackParamList, 'AlertesPrix'>;

const AlertesPrixScreen = () => {
  const navigation = useNavigation<AlertesPrixScreenNavigationProp>();
  const [alerts, setAlerts] = useState([
    { id: '1', currency: 'USD', target: 3.1, isEnabled: true, current: 3.05 },
    { id: '2', currency: 'EUR', target: 3.3, isEnabled: true, current: 3.22 },
    { id: '3', currency: 'GBP', target: 3.9, isEnabled: false, current: 3.8 },
  ]);

  const toggleSwitch = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isEnabled: !alert.isEnabled } : alert
    ));
  };

  const addAlert = () => {
    // Navigation to add new alert screen would go here
    console.log('Add new alert');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionTitle}>Alertes actives</Text>
        
        {alerts.filter(alert => alert.isEnabled).length > 0 ? (
          alerts
            .filter(alert => alert.isEnabled)
            .map(alert => (
              <View key={alert.id} style={styles.alertCard}>
                <View style={styles.alertInfo}>
                  <Text style={styles.currency}>{alert.currency}</Text>
                  <Text style={styles.alertText}>Alerte à {alert.target} TND</Text>
                  <Text style={styles.currentPrice}>Cours actuel: {alert.current} TND</Text>
                </View>
                <Switch
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={alert.isEnabled ? '#f5dd4b' : '#f4f3f4'}
                  onValueChange={() => toggleSwitch(alert.id)}
                  value={alert.isEnabled}
                />
              </View>
            ))
        ) : (
          <View style={styles.emptyState}>
            <Icon name="notifications-off" size={50} color="#cccccc" />
            <Text style={styles.emptyText}>Aucune alerte active</Text>
          </View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Alertes inactives</Text>
        
        {alerts.filter(alert => !alert.isEnabled).length > 0 ? (
          alerts
            .filter(alert => !alert.isEnabled)
            .map(alert => (
              <View key={alert.id} style={[styles.alertCard, styles.inactiveAlert]}>
                <View style={styles.alertInfo}>
                  <Text style={[styles.currency, styles.inactiveText]}>{alert.currency}</Text>
                  <Text style={[styles.alertText, styles.inactiveText]}>Alerte à {alert.target} TND</Text>
                  <Text style={[styles.currentPrice, styles.inactiveText]}>Cours actuel: {alert.current} TND</Text>
                </View>
                <Switch
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={alert.isEnabled ? '#f5dd4b' : '#f4f3f4'}
                  onValueChange={() => toggleSwitch(alert.id)}
                  value={alert.isEnabled}
                />
              </View>
            ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Toutes vos alertes sont actives</Text>
          </View>
        )}
      </ScrollView>
      
      <TouchableOpacity style={styles.addButton} onPress={addAlert}>
        <Icon name="add" size={24} color="white" />
        <Text style={styles.addButtonText}>Nouvelle alerte</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  alertCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inactiveAlert: {
    opacity: 0.7,
  },
  alertInfo: {
    flex: 1,
  },
  currency: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  alertText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  currentPrice: {
    fontSize: 14,
    color: '#666',
  },
  inactiveText: {
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
  },
  emptyText: {
    marginTop: 12,
    color: '#999',
    textAlign: 'center',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#E08D3C',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default AlertesPrixScreen;
