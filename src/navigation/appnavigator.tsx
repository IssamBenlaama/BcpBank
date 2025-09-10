import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ServicesStackNavigator from './ServicesStackNavigator';
import AgencesScreen from '../screens/AgencesScreen';
import ContactsScreen from '../screens/ContactsScreen';

export type MainStackParamList = {
  Services: undefined;
  Agences: undefined;
  Contacts: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

const AppTabs = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Services" component={ServicesStackNavigator} />
      <Stack.Screen name="Agences" component={AgencesScreen} />
      <Stack.Screen name="Contacts" component={ContactsScreen} />
    </Stack.Navigator>
  );
};

export default AppTabs;
