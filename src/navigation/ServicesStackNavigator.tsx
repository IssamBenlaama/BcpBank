import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ServicesScreen from '../screens/ServicesScreen';
import CoursDeDeviseScreen from '../screens/screens/CoursDeDeviseScreen';
import CoursDesValeursScreen from '../screens/screens/CoursDesValeursScreen';
import CurrencyDetailScreen from '../screens/CurrencyDetailScreen';
import CurrencyChartScreen from '../screens/screens/CurrencyChartScreen';
import { ServicesStackParamList } from '../types/navigation';
import BanquePopulaireScreen from '../screens/screens/BanquePopulaireScreen';
import AlertesPrixScreen from '../screens/screens/AlertesPrixScreen';

const Stack = createNativeStackNavigator<ServicesStackParamList>();

const headerCommon = {
  headerShown: true,
  headerStyle: {
    backgroundColor: '#E89149',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold' as const,
  },
};

const ServicesStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Services" component={ServicesScreen} />
      <Stack.Screen 
        name="CoursDeDevise" 
        component={CoursDeDeviseScreen}
        options={{ 
          title: 'Cours de Devise',
          ...headerCommon,
        }}
      />
      <Stack.Screen 
        name="CoursDesValeurs" 
        component={CoursDesValeursScreen} 
        options={{ 
          title: 'Cours des Valeurs',
          ...headerCommon,
        }}
      />

      <Stack.Screen 
        name="BanquePopulaire" 
        component={BanquePopulaireScreen}
        options={{ 
          title: 'Banque Populaire',
          ...headerCommon,
        }}
      />
      <Stack.Screen 
        name="AlertesPrix" 
        component={AlertesPrixScreen}
        options={{ 
          title: 'Alertes Prix',
          ...headerCommon,
        }}
      />
      <Stack.Screen 
        name="CurrencyDetail" 
        component={CurrencyDetailScreen}
        options={{
          title: 'Détails de la devise',
          ...headerCommon,
        }}
      />
      <Stack.Screen 
        name="CurrencyChart" 
        component={CurrencyChartScreen}
        options={{
          title: 'Performance',
          ...headerCommon,
        }}
      />

    </Stack.Navigator>
  );
};

export default ServicesStackNavigator;
