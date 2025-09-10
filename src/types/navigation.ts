import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type MainStackParamList = {
  Services: undefined;
  Agences: undefined;
  Contacts: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  MainTabs: NavigatorScreenParams<MainStackParamList>;
};

export type ServicesStackParamList = {
  Services: undefined;
  CoursDeDevise: undefined;
  CoursDesValeurs: undefined;
  CurrencyDetail: { currency: Currency };
  CurrencyChart: { currencyCode: string };
  BanquePopulaire: undefined;
  AlertesPrix: undefined;
};

export type Currency = {
  id: string;
  code: string;
  name: string;
  buy: number;
  sell: number;
  change: number;
  lastUpdated: string;
};

// Screen props types
export type ServicesScreenProps = NativeStackScreenProps<ServicesStackParamList, 'Services'>;
export type CoursDeDeviseScreenProps = NativeStackScreenProps<ServicesStackParamList, 'CoursDeDevise'>;
export type CurrencyDetailScreenProps = NativeStackScreenProps<ServicesStackParamList, 'CurrencyDetail'>;
export type CurrencyChartScreenProps = NativeStackScreenProps<ServicesStackParamList, 'CurrencyChart'>;
export type AlertesPrixScreenProps = NativeStackScreenProps<ServicesStackParamList, 'AlertesPrix'>;
