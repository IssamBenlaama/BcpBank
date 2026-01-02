import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet,
  Modal, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Linking,
  Alert,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
  ActivityIndicator,
  TextStyle,
  ViewStyle,
  ImageStyle,
  StyleProp,
  Dimensions
} from 'react-native';
import Geolocation, { GeolocationResponse, type GeolocationError } from '@react-native-community/geolocation';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomHeader from '../components/CustomHeader';
import { useLanguage } from '../contexts/LanguageContext';

// Haversine formula to calculate distance between two coordinates in kilometers
const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const toRad = (value: number): number => {
  return value * Math.PI / 180;
};
// Sample BCP agencies data based on Banque Populaire Morocco network
const BCP_AGENCIES: Agency[] = [
  // OUJDA REGION
  {
    id: '1',
    name: 'Banque Populaire Oujda Centre',
    address: 'Avenue Mohammed V, Oujda',
    phone: '0536 50 50 50',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
    coordinates: {
      latitude: 34.6867,
      longitude: -1.9114
    }
  },
  {
    id: '2',
    name: 'Banque Populaire Berkane',
    address: 'Boulevard Hassan II, Berkane',
    phone: '0536 61 61 61',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
    coordinates: {
      latitude: 34.9167,
      longitude: -2.3167
    }
  },
  {
    id: '3',
    name: 'Banque Populaire Taourirt',
    address: 'Avenue Mohammed VI, Taourirt',
    phone: '0536 62 62 62',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'OUJDA',
    coordinates: {
      latitude: 34.4167,
      longitude: -2.9000
    }
  },
  {
    id: '4',
    name: 'Banque Populaire Jerada',
    address: 'Rue de la République, Jerada',
    phone: '0536 63 63 63',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
    coordinates: {
      latitude: 34.3167,
      longitude: -2.1667
    }
  },
  {
    id: '5',
    name: 'Banque Populaire Figuig',
    address: 'Avenue Hassan II, Figuig',
    phone: '0536 64 64 64',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
    coordinates: {
      latitude: 32.4167,
      longitude: -1.2333
    }
  },

  // NADOR-AL-HOCEIMA REGION
  {
    id: '6',
    name: 'Banque Populaire Nador Centre',
    address: 'Boulevard Hassan II, Nador',
    phone: '0536 70 70 70',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
    coordinates: {
      latitude: 35.1740,
      longitude: -2.9286
    }
  },
  {
    id: '7',
    name: 'Banque Populaire Al Hoceima',
    address: 'Avenue Mohammed V, Al Hoceima',
    phone: '0539 71 71 71',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
    coordinates: {
      latitude: 35.2493,
      longitude: -3.9371
    }
  },
  {
    id: '8',
    name: 'Banque Populaire Driouch',
    address: 'Rue de la Liberté, Driouch',
    phone: '0536 72 72 72',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'NADOR-AL-HOCEIMA',
    coordinates: {
      latitude: 34.9833,
      longitude: -3.3833
    }
  },
  {
    id: '9',
    name: 'Banque Populaire Midar',
    address: 'Avenue Mohammed VI, Midar',
    phone: '0536 73 73 73',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
    coordinates: {
      latitude: 34.9333,
      longitude: -3.5333
    }
  },
  {
    id: '10',
    name: 'Banque Populaire Selouane',
    address: 'Boulevard Hassan II, Selouane',
    phone: '0536 74 74 74',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
    coordinates: {
      latitude: 35.0833,
      longitude: -2.9333
    }
  },

  // TANGER-TETOUAN REGION
  {
    id: '11',
    name: 'Banque Populaire Tanger Centre',
    address: 'Boulevard Pasteur, Tanger',
    phone: '0539 80 80 80',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
    coordinates: {
      latitude: 35.7667,
      longitude: -5.8000
    }
  },
  {
    id: '12',
    name: 'Banque Populaire Tétouan',
    address: 'Avenue Mohammed V, Tétouan',
    phone: '0539 81 81 81',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
    coordinates: {
      latitude: 35.5667,
      longitude: -5.3667
    }
  },
  {
    id: '13',
    name: 'Banque Populaire Chefchaouen',
    address: 'Rue Hassan II, Chefchaouen',
    phone: '0539 82 82 82',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'TANGER-TETOUAN',
    coordinates: {
      latitude: 35.1667,
      longitude: -5.2667
    }
  },
  {
    id: '14',
    name: 'Banque Populaire Larache',
    address: 'Avenue Mohammed VI, Larache',
    phone: '0539 83 83 83',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
    coordinates: {
      latitude: 35.1833,
      longitude: -6.1500
    }
  },
  {
    id: '15',
    name: 'Banque Populaire Asilah',
    address: 'Boulevard Hassan II, Asilah',
    phone: '0539 84 84 84',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
    coordinates: {
      latitude: 35.4667,
      longitude: -6.0333
    }
  },

  // CASABLANCA-SETTAT REGION
  {
    id: '16',
    name: 'Banque Populaire Casablanca Centre',
    address: '101, Boulevard Mohamed Zerktouni, Casablanca',
    phone: '0522 20 20 20',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-SETTAT',
    coordinates: {
      latitude: 33.5902,
      longitude: -7.6207
    }
  },
  {
    id: '17',
    name: 'Banque Populaire El Jadida',
    address: 'Avenue Mohammed V, El Jadida',
    phone: '0523 21 21 21',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-SETTAT',
    coordinates: {
      latitude: 33.2500,
      longitude: -8.5000
    }
  },
  {
    id: '18',
    name: 'Banque Populaire Mohammedia',
    address: 'Boulevard Hassan II, Mohammedia',
    phone: '0523 22 22 22',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'CASABLANCA-SETTAT',
    coordinates: {
      latitude: 33.6833,
      longitude: -7.3833
    }
  },
  {
    id: '19',
    name: 'Banque Populaire Settat',
    address: 'Avenue Mohammed VI, Settat',
    phone: '0523 23 23 23',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-SETTAT',
    coordinates: {
      latitude: 33.0000,
      longitude: -7.6167
    }
  },
  {
    id: '20',
    name: 'Banque Populaire Benslimane',
    address: 'Rue de la République, Benslimane',
    phone: '0523 24 24 24',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-SETTAT',
    coordinates: {
      latitude: 33.6167,
      longitude: -7.1167
    }
  },

  // RABAT-SALÉ-KÉNITRA REGION
  {
    id: '21',
    name: 'Banque Populaire Rabat Centre',
    address: 'Avenue Allal Ben Abdellah, Rabat',
    phone: '0537 30 30 30',
    hours: '08:30 - 18:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Assurance', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
    coordinates: {
      latitude: 34.0167,
      longitude: -6.8333
    }
  },
  {
    id: '22',
    name: 'Banque Populaire Salé',
    address: 'Boulevard Hassan II, Salé',
    phone: '0537 31 31 31',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
    coordinates: {
      latitude: 34.0333,
      longitude: -6.8000
    }
  },
  {
    id: '23',
    name: 'Banque Populaire Kénitra',
    address: 'Avenue Mohammed V, Kénitra',
    phone: '0537 32 32 32',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'RABAT-SALÉ-KÉNITRA',
    coordinates: {
      latitude: 34.2667,
      longitude: -6.5833
    }
  },
  {
    id: '24',
    name: 'Banque Populaire Temara',
    address: 'Rue de la Liberté, Temara',
    phone: '0537 33 33 33',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
    coordinates: {
      latitude: 33.9333,
      longitude: -6.9000
    }
  },
  {
    id: '25',
    name: 'Banque Populaire Sidi Kacem',
    address: 'Avenue Mohammed VI, Sidi Kacem',
    phone: '0537 34 34 34',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
    coordinates: {
      latitude: 34.2167,
      longitude: -5.8000
    }
  },

  // MARRAKECH-SAFI REGION
  {
    id: '26',
    name: 'Banque Populaire Marrakech Centre',
    address: 'Avenue Mohammed VI, Marrakech',
    phone: '0524 40 40 40',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
    coordinates: {
      latitude: 31.6333,
      longitude: -8.0000
    }
  },
  {
    id: '27',
    name: 'Banque Populaire Safi',
    address: 'Boulevard Hassan II, Safi',
    phone: '0524 41 41 41',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
    coordinates: {
      latitude: 32.2833,
      longitude: -9.2333
    }
  },
  {
    id: '28',
    name: 'Banque Populaire Essaouira',
    address: 'Avenue Mohammed V, Essaouira',
    phone: '0524 42 42 42',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'MARRAKECH-SAFI',
    coordinates: {
      latitude: 31.5167,
      longitude: -9.7667
    }
  },
  {
    id: '29',
    name: 'Banque Populaire El Kelaa',
    address: 'Rue de la République, El Kelaa',
    phone: '0524 43 43 43',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
    coordinates: {
      latitude: 30.5500,
      longitude: -8.8667
    }
  },
  {
    id: '30',
    name: 'Banque Populaire Chichaoua',
    address: 'Avenue Mohammed VI, Chichaoua',
    phone: '0524 44 44 44',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
    coordinates: {
      latitude: 31.5500,
      longitude: -9.2333
    }
  },

  // FÈS-MEKNÈS REGION
  {
    id: '31',
    name: 'Banque Populaire Fès Centre',
    address: 'Boulevard Hassan II, Fès',
    phone: '0535 50 50 50',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
    coordinates: {
      latitude: 34.0331,
      longitude: -5.0000
    }
  },
  {
    id: '32',
    name: 'Banque Populaire Meknès',
    address: 'Avenue Mohammed V, Meknès',
    phone: '0535 51 51 51',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
    coordinates: {
      latitude: 33.9000,
      longitude: -5.5500
    }
  },
  {
    id: '33',
    name: 'Banque Populaire Taza',
    address: 'Boulevard Hassan II, Taza',
    phone: '0535 52 52 52',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'FÈS-MEKNÈS',
    coordinates: {
      latitude: 34.2167,
      longitude: -4.0167
    }
  },
  {
    id: '34',
    name: 'Banque Populaire Sefrou',
    address: 'Rue de la Liberté, Sefrou',
    phone: '0535 53 53 53',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
    coordinates: {
      latitude: 33.8333,
      longitude: -4.8333
    }
  },
  {
    id: '35',
    name: 'Banque Populaire Ifrane',
    address: 'Avenue Mohammed VI, Ifrane',
    phone: '0535 54 54 54',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
    coordinates: {
      latitude: 33.5167,
      longitude: -5.1000
    }
  },

  // SOUSS-MASSA REGION
  {
    id: '36',
    name: 'Banque Populaire Agadir Centre',
    address: 'Avenue Hassan II, Agadir',
    phone: '0528 60 60 60',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
    coordinates: {
      latitude: 30.4167,
      longitude: -9.5833
    }
  },
  {
    id: '37',
    name: 'Banque Populaire Taroudant',
    address: 'Boulevard Mohammed V, Taroudant',
    phone: '0528 61 61 61',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
    coordinates: {
      latitude: 30.4667,
      longitude: -8.8667
    }
  },
  {
    id: '38',
    name: 'Banque Populaire Tiznit',
    address: 'Avenue Mohammed VI, Tiznit',
    phone: '0528 62 62 62',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'SOUSS-MASSA',
    coordinates: {
      latitude: 29.7000,
      longitude: -9.7333
    }
  },
  {
    id: '39',
    name: 'Banque Populaire Inezgane',
    address: 'Rue de la République, Inezgane',
    phone: '0528 63 63 63',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
    coordinates: {
      latitude: 30.3667,
      longitude: -9.5167
    }
  },
  {
    id: '40',
    name: 'Banque Populaire Chtouka Ait Baha',
    address: 'Avenue Hassan II, Chtouka Ait Baha',
    phone: '0528 64 64 64',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
    coordinates: {
      latitude: 30.0000,
      longitude: -9.0000
    }
  },

  // LAÂYOUNE-SAKIA EL HAMRA REGION
  {
    id: '41',
    name: 'Banque Populaire Laayoune Centre',
    address: 'Avenue Hassan II, Laayoune',
    phone: '0528 70 70 70',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
    coordinates: {
      latitude: 27.1500,
      longitude: -13.2000
    }
  },
  {
    id: '42',
    name: 'Banque Populaire Smara',
    address: 'Boulevard Mohammed V, Smara',
    phone: '0528 71 71 71',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
    coordinates: {
      latitude: 26.7333,
      longitude: -11.6833
    }
  },
  {
    id: '43',
    name: 'Banque Populaire Boujdour',
    address: 'Avenue Mohammed VI, Boujdour',
    phone: '0528 72 72 72',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
    coordinates: {
      latitude: 26.1333,
      longitude: -14.4833
    }
  },
  {
    id: '44',
    name: 'Banque Populaire Tarfaya',
    address: 'Rue de la Liberté, Tarfaya',
    phone: '0528 73 73 73',
    hours: '08:30 - 17:30',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
    coordinates: {
      latitude: 27.9333,
      longitude: -12.9167
    }
  },
  {
    id: '45',
    name: 'Banque Populaire Es-Semara',
    address: 'Avenue Hassan II, Es-Semara',
    phone: '0528 74 74 74',
    hours: '08:30 - 18:00',
    distance: null,
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
    coordinates: {
      latitude: 26.7500,
      longitude: -11.6833
    }
  },
];

const REGIONALES = [
  'OUJDA',
  'NADOR-AL-HOCEIMA',
  'TANGER-TETOUAN',
  'CASABLANCA-SETTAT',
  'RABAT-SALÉ-KÉNITRA',
  'MARRAKECH-SAFI',
  'FÈS-MEKNÈS',
  'SOUSS-MASSA',
  'ORIENTAL',
  'BÉNI MELLAL-KHÉNIFRA',
  'DRÂA-TAFILALET',
  'GUELMIM-OUED NOUN',
  'LAÂYOUNE-SAKIA EL HAMRA',
  'DAKHLA-OUED ED-DAHAB',
];

type Agency = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  distance: number | null;
  services: string[];
  isOpen: boolean;
  regionale: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
};

const AgencesScreen = () => {
  // Use type assertion for translation function
  const { t } = useLanguage() as { t: (key: string) => string };
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegionale, setSelectedRegionale] = useState('TOUS');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showRegionaleDropdown, setShowRegionaleDropdown] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [loading, setLoading] = useState(true);
  const [agencies, setAgencies] = useState<Agency[]>(BCP_AGENCIES);
  const [filteredAgencies, setFilteredAgencies] = useState<Agency[]>(BCP_AGENCIES);
  const [locationStatus, setLocationStatus] = useState<string>('');

  // Function to check if agency is currently open based on working hours
  const isAgencyOpen = (hours: string): boolean => {
    try {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 6 = Saturday
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      // Weekend rule: closed on Saturday and Sunday
      if (day === 0 || day === 6) return false;

      // Hard cap: no bank should be open after 17:30
      const HARD_CLOSE_MIN = 17 * 60 + 30; // 17:30 in minutes

      // Normalize and support multiple intervals like "08:30-12:30,14:30-18:00"
      const normalized = hours.replace(/\s/g, '');
      const intervals = normalized.split(',').filter(Boolean);

      // If no intervals parsed, default to closed
      if (intervals.length === 0) return false;

      for (const interval of intervals) {
        const parts = interval.split('-');
        if (parts.length !== 2) continue;
        const [openStr, closeStr] = parts;
        const [openHour, openMinute] = openStr.split(':').map(Number);
        const [closeHour, closeMinute] = closeStr.split(':').map(Number);

        if (
          Number.isNaN(openHour) || Number.isNaN(openMinute) ||
          Number.isNaN(closeHour) || Number.isNaN(closeMinute)
        ) {
          continue;
        }

        const openTime = openHour * 60 + openMinute;
        // Apply hard close cap at 17:30
        const closeTimeRaw = closeHour * 60 + closeMinute;
        const closeTime = Math.min(closeTimeRaw, HARD_CLOSE_MIN);

        if (openTime <= closeTime) {
          // Same-day window
          if (currentMinutes >= openTime && currentMinutes <= closeTime) {
            return true;
          }
        } else {
          // Overnight window (rare for banks, but handle generically)
          // Even in overnight case, cap ensures not after 17:30 next day
          if (currentMinutes >= openTime || currentMinutes <= closeTime) {
            return currentMinutes <= HARD_CLOSE_MIN; // still respect hard cap
          }
        }
      }

      return false;
    } catch (error) {
      console.error('Error checking agency hours:', error);
      return false;
    }
  };

  // Function to update agencies with current open/closed status
  // Helper: cap any closing time after 17:30 in an hours string
  const capClosingTimeInHoursString = (hours: string): string => {
    try {
      const HARD_CLOSE_MIN = 17 * 60 + 30;
      const normalized = hours.replace(/\s/g, '');
      const intervals = normalized.split(',').filter(Boolean);
      if (intervals.length === 0) return hours;

      const adjusted = intervals.map((interval) => {
        const [openStr, closeStr] = interval.split('-');
        if (!openStr || !closeStr) return interval;
        const [openHour, openMinute] = openStr.split(':').map(Number);
        const [closeHour, closeMinute] = closeStr.split(':').map(Number);
        if ([openHour, openMinute, closeHour, closeMinute].some((n) => Number.isNaN(n))) {
          return interval;
        }
        const closeMin = Math.min(closeHour * 60 + closeMinute, HARD_CLOSE_MIN);
        const capH = Math.floor(closeMin / 60);
        const capM = closeMin % 60;
        const openFormatted = `${String(openHour).padStart(2, '0')}:${String(openMinute).padStart(2, '0')}`;
        const closeFormatted = `${String(capH).padStart(2, '0')}:${String(capM).padStart(2, '0')}`;
        return `${openFormatted}-${closeFormatted}`;
      });

      // Return with standard spacing for readability
      return adjusted.map(intv => {
        const [o, c] = intv.split('-');
        return `${o} - ${c}`;
      }).join(', ');
    } catch {
      return hours;
    }
  };

  const updateAgenciesStatus = (agenciesList: Agency[]): Agency[] => {
    return agenciesList.map(agency => ({
      ...agency,
      hours: capClosingTimeInHoursString(agency.hours),
      isOpen: isAgencyOpen(agency.hours)
    }));
  };

  // Function to refresh location
  const refreshLocation = () => {
    console.log('Refreshing location...');
    setLoading(true);
    const updatedAgencies = updateAgenciesStatus(BCP_AGENCIES);
    setAgencies(updatedAgencies);
    setFilteredAgencies(updatedAgencies);
    setUserLocation(null);
    requestLocationPermission(true);
  };

  // Quick fallback helper: stop loading and show agencies without location
  const fallbackToNoLocation = (message?: string) => {
    if (message) setLocationStatus(message);
    const updated = updateAgenciesStatus(BCP_AGENCIES);
    setAgencies(updated);
    setFilteredAgencies(updated);
    setLoading(false);
  };

  // Fast, resilient current location fetcher
  const getCurrentLocation = () => {
    console.log('Attempting to get current location (shorter fail-safe)...');
    setLoading(true);

    // Keep current list visible; don't clear agencies while fetching

    let finished = false;

    const finishSafely = (fn: () => void) => {
      if (finished) return;
      finished = true;
      fn();
    };

    // Fail-safe timeout: if nothing returns quickly, gracefully fallback
    const failSafe = setTimeout(() => {
      console.warn('Location fail-safe triggered');
      finishSafely(() => fallbackToNoLocation('Localisation indisponible (délai dépassé). Affichage sans localisation.'));
    }, 7000);

    // Try NETWORK (low accuracy) first for speed
    setLocationStatus('Tentative de localisation via le réseau…');
    Geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(failSafe);
        setLocationStatus('Position obtenue (réseau).');
        finishSafely(() => handleLocationSuccess(position));
      },
      (error) => {
        console.warn('Network location failed, trying GPS', error);
        setLocationStatus('Échec via réseau. Tentative via GPS…');
        // Try GPS (high accuracy) as second attempt
        Geolocation.getCurrentPosition(
          (position) => {
            clearTimeout(failSafe);
            setLocationStatus('Position obtenue (GPS).');
            finishSafely(() => handleLocationSuccess(position));
          },
          (gpsError) => {
            clearTimeout(failSafe);
            console.error('GPS location failed', gpsError);
            finishSafely(() => {
              setLocationStatus('Échec via GPS. Affichage sans localisation.');
              handleLocationError(gpsError);
            });
          },
          {
            enableHighAccuracy: true,
            timeout: 9000,
            maximumAge: 120000, // accept cached up to 2 minutes
          }
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 6000,
        maximumAge: 120000, // accept cached up to 2 minutes
      }
    );
  };

  // Function to handle location permission
  const requestLocationPermission = async (retry = false) => {
    try {
      console.log('Requesting location permission...');
      setLoading(true);
      
      if (Platform.OS === 'android') {
        // First check if we already have permission
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );

        if (hasPermission) {
          console.log('Already have location permission, getting location...');
          getCurrentLocation();
          return;
        }

        // If we don't have permission, request it
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: t('permissionTitle'),
            message: t('permissionMessage'),
            buttonNeutral: t('later'),
            buttonNegative: t('deny'),
            buttonPositive: t('activate'),
          },
        );
        console.log('Location permission status:', granted);
        
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission granted, getting location...');
          getCurrentLocation();
        } else if (!retry && granted === 'never_ask_again') {
          // If user selected "Don't ask again", guide them to app settings
          Alert.alert(
            t('permissionRequiredTitle'),
            t('permissionRequiredMessage'),
            [
              { text: t('cancel'), style: 'cancel' },
              { 
                text: t('openSettings'), 
                onPress: () => Linking.openSettings() 
              }
            ]
          );
        } else {
          console.log('Location permission denied');
          // Show agencies without location but with real-time status
          setAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setFilteredAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setLoading(false);
        }
      } else {
        // For iOS
        const permission = Platform.OS === 'ios' 
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE 
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
          
        const status = await request(permission);
        console.log('Location permission status:', status);
        
        if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
          console.log('Location permission granted on iOS, getting location...');
          getCurrentLocation();
        } else if (!retry) {
          // On first denial, show explanation and retry
          Alert.alert(
            t('locationRequiredTitle'),
            t('locationRequiredDescription'),
            [
              { text: t('cancel'), style: 'cancel' },
              { 
                text: t('retry'), 
                onPress: () => requestLocationPermission(true) 
              },
              { 
                text: t('settings'), 
                onPress: () => Linking.openSettings() 
              }
            ]
          );
          setAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setFilteredAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setLoading(false);
        } else {
          console.log('Location permission denied on iOS');
          setAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setFilteredAgencies(updateAgenciesStatus(BCP_AGENCIES));
          setLoading(false);
        }
      }
    } catch (err) {
      console.warn('Error in requestLocationPermission:', err);
      setAgencies(updateAgenciesStatus(BCP_AGENCIES));
      setFilteredAgencies(updateAgenciesStatus(BCP_AGENCIES));
      setLoading(false);
    }
  };

  // Show location confirmation dialog on first load
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only show the modal if we haven't already asked for location
      const hasAskedBefore = false; // You might want to use AsyncStorage to persist this
      if (!hasAskedBefore) {
        setShowLocationModal(true);
      } else {
        // If we've asked before, just show all agencies without location
        const updated = updateAgenciesStatus(BCP_AGENCIES);
        setAgencies(updated);
        setFilteredAgencies(updated);
        setLoading(false);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleLocationSuccess = (position: GeolocationResponse) => {
    console.log('Location obtained:', position.coords);
    const { latitude, longitude, accuracy } = position.coords;
    console.log(`Location accuracy: ${accuracy} meters`);
    setLocationStatus('Localisation obtenue.');
    
    // Only update if the location changed significantly (more than 100m)
    const shouldUpdate = !userLocation || 
      haversineDistance(
        latitude, 
        longitude, 
        userLocation.latitude, 
        userLocation.longitude
      ) > 0.1; // 100 meters in kilometers
    
    if (!shouldUpdate) {
      console.log('Location hasn\'t changed significantly, skipping update');
      setLoading(false);
      return;
    }
    
    setUserLocation({ latitude, longitude });
  };

  const handleLocationError = (error: GeolocationError) => {
    console.error('Error getting location:', error);
    setLoading(false);
    
    let errorMessage = 'Impossible d\'obtenir votre position';
    let showRetry = true;
    
    if (error.code === 1) {
      errorMessage = 'Permission de localisation refusée. Veuillez activer la localisation dans les paramètres.';
      showRetry = false;
    } else if (error.code === 2) {
      errorMessage = 'Position indisponible. Vérifiez que le GPS est activé et que vous avez une connexion internet.';
    } else if (error.code === 3) {
      errorMessage = 'La recherche de localisation a pris trop de temps. Vérifiez votre connexion et réessayez.';
    }
    
    // Show error to user with appropriate actions
    const buttons = [];
    
    if (showRetry) {
      buttons.push({
        text: 'Réessayer',
        onPress: () => getCurrentLocation()
      });
    }
    
    buttons.push({
      text: 'Utiliser sans localisation',
      onPress: () => {
        setLoading(false);
        const updated = updateAgenciesStatus(BCP_AGENCIES);
        setAgencies(updated);
        setFilteredAgencies(updated);
      },
      style: 'cancel' as const
    });
    
    if (error.code === 1) {
      // Add settings button if permission was denied
      buttons.unshift({
        text: 'Paramètres',
        onPress: () => {
          Linking.openSettings();
          setLoading(false);
        }
      });
    }
    
    Alert.alert('Erreur de localisation', errorMessage, buttons);
  };

  // Format distance for display
  const formatDistance = (distance: number | null): string => {
    if (distance === null) return 'N/A';
    return distance < 1 
      ? `${Math.round(distance * 1000)} m` 
      : `${distance.toFixed(1)} km`;
  };

  // Handle phone call press
  const handleCallPress = (phoneNumber: string) => {
    const url = `tel:${phoneNumber}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert(t('errorTitle'), t('errorCannotMakeCall'));
      }
    });
  };

  // Handle directions press
  const handleDirectionsPress = (address: string) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert(t('errorTitle'), t('errorCannotOpenMaps'));
    });
  };

  // Memoize the haversine calculation
  const calculateDistance = React.useMemo(() => {
    const cache = new Map<string, number>();
    
    return (lat1: number, lng1: number, lat2: number, lng2: number): number => {
      const cacheKey = `${lat1.toFixed(4)},${lng1.toFixed(4)}_${lat2.toFixed(4)},${lng2.toFixed(4)}`;
      
      if (cache.has(cacheKey)) {
        return cache.get(cacheKey)!;
      }
      
      const distance = haversineDistance(lat1, lng1, lat2, lng2);
      const roundedDistance = Math.round(distance * 10) / 10; // Round to 1 decimal place
      cache.set(cacheKey, roundedDistance);
      
      return roundedDistance;
    };
  }, []);

  // Function to update agencies with distances
  const updateAgenciesWithDistances = React.useCallback((userLat: number, userLng: number) => {
    console.log('Updating agencies with distances...');
    const startTime = Date.now();

    const updatedAgencies = BCP_AGENCIES.map((agency) => {
      const distance = calculateDistance(
        userLat,
        userLng,
        agency.coordinates.latitude,
        agency.coordinates.longitude
      );
      return {
        ...agency,
        distance,
        isOpen: isAgencyOpen(agency.hours),
      };
    });

    updatedAgencies.sort((a, b) => {
      if (a.distance === null) return 1;
      if (b.distance === null) return -1;
      return a.distance - b.distance;
    });

    console.log(`Distance calculation took ${Date.now() - startTime}ms`);
    setAgencies(updatedAgencies);
  }, [calculateDistance]);

  // React to userLocation changes to compute distances
  useEffect(() => {
    if (userLocation) {
      updateAgenciesWithDistances(userLocation.latitude, userLocation.longitude);
    }
  }, [userLocation, updateAgenciesWithDistances]);

  // Periodically refresh open/closed status every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setAgencies(prev => updateAgenciesStatus(prev));
      setFilteredAgencies(prev => updateAgenciesStatus(prev));
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Initial update of agency status on mount (in case no location)
  useEffect(() => {
    const updated = updateAgenciesStatus(BCP_AGENCIES);
    setAgencies(updated);
    setFilteredAgencies(updated);
  }, []);

  // Recompute filteredAgencies when agencies, selectedRegionale, or searchQuery changes
  useEffect(() => {
    let list = agencies;
    if (selectedRegionale && selectedRegionale !== 'TOUS') {
      list = list.filter(a => a.regionale === selectedRegionale);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.address.toLowerCase().includes(q) ||
        a.services.some(s => s.toLowerCase().includes(q))
      );
    }
    setFilteredAgencies(list);
  }, [agencies, selectedRegionale, searchQuery]);

// Render empty state when no agencies are loaded
const renderEmptyState = () => (
  <View style={styles.emptyContainer}>
    <MaterialCommunityIcons name="map-marker-off" size={64} color="#E0E0E0" />
    <Text style={styles.emptyTitle}>{t('locationRequiredTitle')}</Text>
    <Text style={styles.emptyText}>{t('locationRequiredDescription')}</Text>
    <TouchableOpacity 
      style={styles.enableButton}
      onPress={() => requestLocationPermission()}
    >
      <Text style={styles.enableButtonText}>{t('enableLocation')}</Text>
    </TouchableOpacity>
  </View>
);
  return (
    <View style={styles.container}>
      <CustomHeader title="Agences" />
      <Modal
        visible={showLocationModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Icon name="location-on" size={28} color="#E89149" />
              <Text style={styles.modalTitle}>{t('enableLocation')}</Text>
            </View>

          {/* Location status (user-visible) */}
          {locationStatus ? (
            <View style={styles.locationStatusContainer}>
              <Text style={styles.locationStatusText}>{locationStatus}</Text>
            </View>
          ) : null}

            <View style={styles.modalBody}>
              <Text style={styles.modalText}>{t('locationRequiredDescription')}</Text>
              <View style={styles.modalFeature}>
                <MaterialCommunityIcons name="map-marker-radius" size={20} color="#4CAF50" style={styles.featureIcon} />
                <Text style={styles.featureText}>{t('feature.closestAgency')}</Text>
              </View>
              <View style={styles.modalFeature}>
                <MaterialCommunityIcons name="clock-time-four" size={20} color="#2196F3" style={styles.featureIcon} />
                <Text style={styles.featureText}>{t('feature.openingHoursRealtime')}</Text>
              </View>
              <View style={styles.modalFeature}>
                <MaterialCommunityIcons name="walk" size={20} color="#9C27B0" style={styles.featureIcon} />
                <Text style={styles.featureText}>{t('feature.getDirections')}</Text>
              </View>
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={() => {
                  setShowLocationModal(false);
                  setLoading(false);
                  const updated = updateAgenciesStatus(BCP_AGENCIES);
                  setAgencies(updated);
                  setFilteredAgencies(updated);
                }}
              >
                <Text style={[styles.buttonText, { color: '#555' }]}>{t('later')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => {
                  setShowLocationModal(false);
                  requestLocationPermission();
                }}
              >
                <Text style={[styles.buttonText, { color: '#fff' }]}>{t('enableLocation')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E89149" />
          <Text style={styles.loadingText}>{t('loadingLocation')}</Text>
          <TouchableOpacity onPress={() => fallbackToNoLocation(t('locationUnavailableFallback') || 'Localisation indisponible. Affichage sans localisation.')}
            style={styles.loadingFallbackButton}
          >
            <Text style={styles.loadingFallbackText}>{t('useWithoutLocation') || 'Utiliser sans localisation'}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          {/* Regional Selection */}
          <View style={styles.regionaleContainer}>
            <View style={styles.regionaleHeader}>
              <Text style={styles.regionaleLabel}>
                {t?.('banquePopulaire') || 'Banque Populaire'}{'\n'}
                {t?.('regionalOffice') || 'Direction Régionale'}
              </Text>
              <TouchableOpacity onPress={refreshLocation} disabled={loading}>
                <Icon name="refresh" size={20} color={loading ? '#ccc' : '#E89149'} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity 
              style={styles.regionaleDropdown}
              onPress={() => setShowRegionaleDropdown(!showRegionaleDropdown)}
            >
              <Text style={styles.regionaleText}>
                {selectedRegionale}
                {loading && <ActivityIndicator size="small" color="#000" style={{ marginLeft: 5 }} />}
              </Text>
              <Icon name="keyboard-arrow-down" size={20} color="#999" />
            </TouchableOpacity>
          </View>

          {showRegionaleDropdown && (
            <View style={styles.dropdownContainer}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {REGIONALES.map((regionale) => (
                  <TouchableOpacity
                    key={regionale}
                    style={[
                      styles.dropdownItem,
                      selectedRegionale === regionale && styles.selectedDropdownItem
                    ]}
                    onPress={() => {
                      setSelectedRegionale(regionale);
                      setShowRegionaleDropdown(false);
                    }}
                  >
                    <Text style={[
                      styles.dropdownText,
                      selectedRegionale === regionale && styles.selectedDropdownText
                    ]}>
                      {regionale}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      )}

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('searchPlaceholder')}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Agency List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.agenciesContainer}>
          {filteredAgencies.map((agency) => (
            <View key={agency.id} style={styles.agencyCard}>
              <View style={styles.agencyHeader}>
                <View style={styles.agencyTitleContainer}>
                  <Text style={styles.agencyName}>{agency.name}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: agency.isOpen ? '#4CAF50' : '#F44336' }]}>
                    <Text style={styles.statusText}>{agency.isOpen ? (t ? t('open') : 'Ouvert') : (t ? t('closed') : 'Fermé')}</Text>
                  </View>
                </View>
                <Text style={styles.distance}>
                  {formatDistance(agency.distance)}
                  {agency.distance !== null && (
                    <Text style={styles.kmText}> km</Text>
                  )}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Icon name="location-on" size={16} color="#E89149" />
                <Text style={styles.infoText}>{agency.address}</Text>
              </View>
              
              <View style={styles.infoRow}>
                <Icon name="phone" size={16} color="#E89149" />
                <Text style={styles.infoText}>{agency.phone}</Text>
              </View>
              
              <View style={styles.infoRow}>
                <Icon name="access-time" size={16} color="#E89149" />
                <Text style={styles.infoText}>{agency.hours}</Text>
              </View>

              <View style={styles.servicesContainer}>
                <Text style={styles.servicesTitle}>{t('availableServicesTitle')}</Text>
                <View style={styles.servicesList}>
                  {agency.services.map((service, index) => (
                    <View key={index} style={styles.serviceTag}>
                      <Text style={styles.serviceText}>{service}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.callButton]}
                  onPress={() => handleCallPress(agency.phone)}
                >
                  <Icon name="phone" size={16} color="#fff" />
                  <Text style={styles.actionButtonText}>{t('call') || 'Appeler'}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.directionsButton]}
                  onPress={() => handleDirectionsPress(agency.address)}
                >
                  <Icon name="directions" size={16} color="#E89149" />
                  <Text style={[styles.actionButtonText, styles.directionsButtonText]}>{t('directions') || 'Itinéraire'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  regionFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
    fontSize: 16,
  },
  agencyCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  agencyAddress: {
    color: '#666',
    marginBottom: 5,
  },
  agencyPhone: {
    color: '#007AFF',
    marginBottom: 5,
  },
  agencyHours: {
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  callButton: {
    backgroundColor: '#007AFF',
  },
  directionsButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E89149',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  directionsButtonText: {
    color: '#E89149',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
  },
  modalHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
    color: '#333',
  },
  modalBody: {
    padding: 20,
  },
  modalText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  featureIcon: {
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
  },
  modalFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  modalButton: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCancelButton: {
    borderRightWidth: 1,
    borderRightColor: '#f0f0f0',
  },
  confirmButton: {
    backgroundColor: '#E89149',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  regionDropdown: {
    position: 'absolute',
    top: 60,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 200,
    width: 200,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  regionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  regionItemText: {
    fontSize: 14,
  },
  serviceTag: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  serviceText: {
    fontSize: 12,
    color: '#666',
  },
  enableButton: {
    backgroundColor: '#E89149',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  enableButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  // Loading and modal styles
  regionaleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  regionaleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    marginRight: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  regionaleLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 16,
    lineHeight: 18,
  },
  regionaleDropdown: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  regionaleText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  dropdownContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 4,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    maxHeight: 300,
    zIndex: 1000,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
  },
  selectedDropdownItem: {
    backgroundColor: '#E89149',
  },
  selectedDropdownText: {
    color: '#fff',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },
  scrollView: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#333',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  distance: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  agenciesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  agencyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  agencyTitleContainer: {
    flex: 1,
  },
  agencyName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  agencyDistance: {
    fontSize: 14,
    color: '#E89149',
    fontWeight: '600',
  },
  agencyAddressText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  kmText: {
    fontSize: 12,
    color: '#999',
  },
  agencyInfo: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    marginLeft: 8,
    flex: 1,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    marginBottom: 16,
  },
  servicesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  locationStatusContainer: {
    paddingHorizontal: 16,
    marginTop: 6,
  },
  locationStatusText: {
    fontSize: 12,
    color: '#777',
  },
  loadingFallbackButton: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#FFF6EF',
    borderWidth: 1,
    borderColor: '#E89149',
  },
  loadingFallbackText: {
    color: '#E89149',
    fontSize: 14,
    fontWeight: '600',
  },
} );

export default AgencesScreen;