import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Linking,
  Alert,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useLanguage } from '../contexts/LanguageContext';
import CustomHeader from '../components/CustomHeader';

// Sample BCP agencies data based on Banque Populaire Morocco network
const BCP_AGENCIES = [
  // OUJDA REGION
  {
    id: '1',
    name: 'Banque Populaire Oujda Centre',
    address: 'Avenue Mohammed V, Oujda',
    phone: '0536 50 50 50',
    hours: '08:30 - 18:00',
    distance: '0.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
  },
  {
    id: '2',
    name: 'Banque Populaire Berkane',
    address: 'Boulevard Hassan II, Berkane',
    phone: '0536 61 61 61',
    hours: '08:30 - 17:30',
    distance: '1.5 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
  },
  {
    id: '3',
    name: 'Banque Populaire Taourirt',
    address: 'Avenue Mohammed VI, Taourirt',
    phone: '0536 62 62 62',
    hours: '08:30 - 18:00',
    distance: '2.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'OUJDA',
  },
  {
    id: '4',
    name: 'Banque Populaire Jerada',
    address: 'Rue de la République, Jerada',
    phone: '0536 63 63 63',
    hours: '08:30 - 17:30',
    distance: '3.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
  },
  {
    id: '5',
    name: 'Banque Populaire Figuig',
    address: 'Avenue Hassan II, Figuig',
    phone: '0536 64 64 64',
    hours: '08:30 - 18:00',
    distance: '4.5 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'OUJDA',
  },

  // NADOR-AL-HOCEIMA REGION
  {
    id: '6',
    name: 'Banque Populaire Nador Centre',
    address: 'Boulevard Hassan II, Nador',
    phone: '0536 70 70 70',
    hours: '08:30 - 18:00',
    distance: '0.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
  },
  {
    id: '7',
    name: 'Banque Populaire Al Hoceima',
    address: 'Avenue Mohammed V, Al Hoceima',
    phone: '0539 71 71 71',
    hours: '08:30 - 17:30',
    distance: '1.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
  },
  {
    id: '8',
    name: 'Banque Populaire Driouch',
    address: 'Rue de la Liberté, Driouch',
    phone: '0536 72 72 72',
    hours: '08:30 - 18:00',
    distance: '2.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'NADOR-AL-HOCEIMA',
  },
  {
    id: '9',
    name: 'Banque Populaire Midar',
    address: 'Avenue Mohammed VI, Midar',
    phone: '0536 73 73 73',
    hours: '08:30 - 17:30',
    distance: '3.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
  },
  {
    id: '10',
    name: 'Banque Populaire Selouane',
    address: 'Boulevard Hassan II, Selouane',
    phone: '0536 74 74 74',
    hours: '08:30 - 18:00',
    distance: '4.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'NADOR-AL-HOCEIMA',
  },

  // TANGER-TETOUAN REGION
  {
    id: '11',
    name: 'Banque Populaire Tanger Centre',
    address: 'Boulevard Pasteur, Tanger',
    phone: '0539 80 80 80',
    hours: '08:30 - 18:00',
    distance: '0.4 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
  },
  {
    id: '12',
    name: 'Banque Populaire Tétouan',
    address: 'Avenue Mohammed V, Tétouan',
    phone: '0539 81 81 81',
    hours: '08:30 - 17:30',
    distance: '1.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
  },
  {
    id: '13',
    name: 'Banque Populaire Chefchaouen',
    address: 'Rue Hassan II, Chefchaouen',
    phone: '0539 82 82 82',
    hours: '08:30 - 18:00',
    distance: '2.5 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'TANGER-TETOUAN',
  },
  {
    id: '14',
    name: 'Banque Populaire Larache',
    address: 'Avenue Mohammed VI, Larache',
    phone: '0539 83 83 83',
    hours: '08:30 - 17:30',
    distance: '3.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
  },
  {
    id: '15',
    name: 'Banque Populaire Asilah',
    address: 'Boulevard Hassan II, Asilah',
    phone: '0539 84 84 84',
    hours: '08:30 - 18:00',
    distance: '4.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'TANGER-TETOUAN',
  },

  // CASABLANCA-EL JADIDA REGION
  {
    id: '16',
    name: 'Banque Populaire Casablanca Centre',
    address: '101, Boulevard Mohamed Zerktouni, Casablanca',
    phone: '0522 20 20 20',
    hours: '08:30 - 18:00',
    distance: '0.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-EL JADIDA',
  },
  {
    id: '17',
    name: 'Banque Populaire El Jadida',
    address: 'Avenue Mohammed V, El Jadida',
    phone: '0523 21 21 21',
    hours: '08:30 - 17:30',
    distance: '1.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-EL JADIDA',
  },
  {
    id: '18',
    name: 'Banque Populaire Mohammedia',
    address: 'Boulevard Hassan II, Mohammedia',
    phone: '0523 22 22 22',
    hours: '08:30 - 18:00',
    distance: '2.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'CASABLANCA-EL JADIDA',
  },
  {
    id: '19',
    name: 'Banque Populaire Settat',
    address: 'Avenue Mohammed VI, Settat',
    phone: '0523 23 23 23',
    hours: '08:30 - 17:30',
    distance: '3.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-EL JADIDA',
  },
  {
    id: '20',
    name: 'Banque Populaire Benslimane',
    address: 'Rue de la République, Benslimane',
    phone: '0523 24 24 24',
    hours: '08:30 - 18:00',
    distance: '4.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'CASABLANCA-EL JADIDA',
  },

  // RABAT-SALÉ-KÉNITRA REGION
  {
    id: '21',
    name: 'Banque Populaire Rabat Centre',
    address: 'Avenue Allal Ben Abdellah, Rabat',
    phone: '0537 30 30 30',
    hours: '08:30 - 18:30',
    distance: '0.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Assurance', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
  },
  {
    id: '22',
    name: 'Banque Populaire Salé',
    address: 'Boulevard Hassan II, Salé',
    phone: '0537 31 31 31',
    hours: '08:30 - 18:00',
    distance: '1.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
  },
  {
    id: '23',
    name: 'Banque Populaire Kénitra',
    address: 'Avenue Mohammed V, Kénitra',
    phone: '0537 32 32 32',
    hours: '08:30 - 17:30',
    distance: '2.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'RABAT-SALÉ-KÉNITRA',
  },
  {
    id: '24',
    name: 'Banque Populaire Temara',
    address: 'Rue de la Liberté, Temara',
    phone: '0537 33 33 33',
    hours: '08:30 - 18:00',
    distance: '3.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
  },
  {
    id: '25',
    name: 'Banque Populaire Sidi Kacem',
    address: 'Avenue Mohammed VI, Sidi Kacem',
    phone: '0537 34 34 34',
    hours: '08:30 - 17:30',
    distance: '4.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'RABAT-SALÉ-KÉNITRA',
  },

  // MARRAKECH-SAFI REGION
  {
    id: '26',
    name: 'Banque Populaire Marrakech Centre',
    address: 'Avenue Mohammed VI, Marrakech',
    phone: '0524 40 40 40',
    hours: '08:30 - 18:00',
    distance: '0.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
  },
  {
    id: '27',
    name: 'Banque Populaire Safi',
    address: 'Boulevard Hassan II, Safi',
    phone: '0524 41 41 41',
    hours: '08:30 - 17:30',
    distance: '1.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
  },
  {
    id: '28',
    name: 'Banque Populaire Essaouira',
    address: 'Avenue Mohammed V, Essaouira',
    phone: '0524 42 42 42',
    hours: '08:30 - 18:00',
    distance: '2.4 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'MARRAKECH-SAFI',
  },
  {
    id: '29',
    name: 'Banque Populaire El Kelaa',
    address: 'Rue de la République, El Kelaa',
    phone: '0524 43 43 43',
    hours: '08:30 - 17:30',
    distance: '3.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
  },
  {
    id: '30',
    name: 'Banque Populaire Chichaoua',
    address: 'Avenue Mohammed VI, Chichaoua',
    phone: '0524 44 44 44',
    hours: '08:30 - 18:00',
    distance: '4.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'MARRAKECH-SAFI',
  },

  // FÈS-MEKNÈS REGION
  {
    id: '31',
    name: 'Banque Populaire Fès Centre',
    address: 'Boulevard Hassan II, Fès',
    phone: '0535 50 50 50',
    hours: '08:30 - 18:00',
    distance: '0.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
  },
  {
    id: '32',
    name: 'Banque Populaire Meknès',
    address: 'Avenue Mohammed V, Meknès',
    phone: '0535 51 51 51',
    hours: '08:30 - 17:30',
    distance: '1.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
  },
  {
    id: '33',
    name: 'Banque Populaire Taza',
    address: 'Boulevard Hassan II, Taza',
    phone: '0535 52 52 52',
    hours: '08:30 - 18:00',
    distance: '2.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'FÈS-MEKNÈS',
  },
  {
    id: '34',
    name: 'Banque Populaire Sefrou',
    address: 'Rue de la Liberté, Sefrou',
    phone: '0535 53 53 53',
    hours: '08:30 - 17:30',
    distance: '3.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
  },
  {
    id: '35',
    name: 'Banque Populaire Ifrane',
    address: 'Avenue Mohammed VI, Ifrane',
    phone: '0535 54 54 54',
    hours: '08:30 - 18:00',
    distance: '4.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'FÈS-MEKNÈS',
  },

  // SOUSS-MASSA REGION
  {
    id: '36',
    name: 'Banque Populaire Agadir Centre',
    address: 'Avenue Hassan II, Agadir',
    phone: '0528 60 60 60',
    hours: '08:30 - 18:00',
    distance: '0.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
  },
  {
    id: '37',
    name: 'Banque Populaire Taroudant',
    address: 'Boulevard Mohammed V, Taroudant',
    phone: '0528 61 61 61',
    hours: '08:30 - 17:30',
    distance: '1.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
  },
  {
    id: '38',
    name: 'Banque Populaire Tiznit',
    address: 'Avenue Mohammed VI, Tiznit',
    phone: '0528 62 62 62',
    hours: '08:30 - 18:00',
    distance: '2.4 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'SOUSS-MASSA',
  },
  {
    id: '39',
    name: 'Banque Populaire Inezgane',
    address: 'Rue de la République, Inezgane',
    phone: '0528 63 63 63',
    hours: '08:30 - 17:30',
    distance: '3.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
  },
  {
    id: '40',
    name: 'Banque Populaire Chtouka Ait Baha',
    address: 'Avenue Hassan II, Chtouka Ait Baha',
    phone: '0528 64 64 64',
    hours: '08:30 - 18:00',
    distance: '4.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'SOUSS-MASSA',
  },

  // LAÂYOUNE-SAKIA EL HAMRA REGION
  {
    id: '41',
    name: 'Banque Populaire Laayoune Centre',
    address: 'Avenue Hassan II, Laayoune',
    phone: '0528 70 70 70',
    hours: '08:30 - 18:00',
    distance: '0.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
  },
  {
    id: '42',
    name: 'Banque Populaire Smara',
    address: 'Boulevard Mohammed V, Smara',
    phone: '0528 71 71 71',
    hours: '08:30 - 17:30',
    distance: '1.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
  },
  {
    id: '43',
    name: 'Banque Populaire Boujdour',
    address: 'Avenue Mohammed VI, Boujdour',
    phone: '0528 72 72 72',
    hours: '08:30 - 18:00',
    distance: '2.1 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit'],
    isOpen: false,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
  },
  {
    id: '44',
    name: 'Banque Populaire Tarfaya',
    address: 'Rue de la Liberté, Tarfaya',
    phone: '0528 73 73 73',
    hours: '08:30 - 17:30',
    distance: '3.2 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
  },
  {
    id: '45',
    name: 'Banque Populaire Es-Semara',
    address: 'Avenue Hassan II, Es-Semara',
    phone: '0528 74 74 74',
    hours: '08:30 - 18:00',
    distance: '4.3 km',
    services: ['Retrait', 'Dépôt', 'Change', 'Crédit', 'Chaabi Cash'],
    isOpen: true,
    regionale: 'LAÂYOUNE-SAKIA EL HAMRA',
  },
];

const REGIONALES = [
  'OUJDA',
  'NADOR-AL-HOCEIMA',
  'TANGER-TETOUAN',
  'CASABLANCA-EL JADIDA',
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
  distance: string;
  services: string[];
  isOpen: boolean;
  regionale: string;
};

const AgencesScreen = () => {
  const { t } = useLanguage() as { t: Record<string, any> };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegionale, setSelectedRegionale] = useState('OUJDA');
  const [showRegionaleDropdown, setShowRegionaleDropdown] = useState(false);
  const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);

  const filteredAgencies = BCP_AGENCIES.filter(agency => {
    const matchesSearch = agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agency.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegionale = agency.regionale === selectedRegionale;
    return matchesSearch && matchesRegionale;
  });

  const handleCallPress = (phoneNumber: string) => {
    const url = `tel:${phoneNumber}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Alert.alert('Error', 'Phone calls are not supported on this device');
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => {
        console.error('Error opening phone app:', err);
        Alert.alert('Error', 'Could not open phone app');
      });
  };

  const handleDirectionsPress = (address: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    Linking.openURL(url).catch((err) => {
      console.error('Error opening maps:', err);
      Alert.alert('Error', 'Could not open maps');
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Agences" />
      
      {/* Regional Selection */}
      <View style={styles.regionaleContainer}>
        <Text style={styles.regionaleLabel}>Banque Populaire{'\n'}Régionale</Text>
        <TouchableOpacity 
          style={styles.regionaleDropdown}
          onPress={() => setShowRegionaleDropdown(!showRegionaleDropdown)}
        >
          <Text style={styles.regionaleText}>{selectedRegionale}</Text>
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

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une agence..."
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
                    <Text style={styles.statusText}>{agency.isOpen ? 'Ouvert' : 'Fermé'}</Text>
                  </View>
                </View>
                <Text style={styles.agencyDistance}>{agency.distance}</Text>
              </View>

              <View style={styles.agencyInfo}>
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
              </View>

              <View style={styles.servicesContainer}>
                <Text style={styles.servicesTitle}>Services disponibles:</Text>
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
                  <Text style={styles.actionButtonText}>Appeler</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.directionsButton]}
                  onPress={() => handleDirectionsPress(agency.address)}
                >
                  <Icon name="directions" size={16} color="#E89149" />
                  <Text style={[styles.actionButtonText, styles.directionsButtonText]}>Itinéraire</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  regionaleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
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
  },
  scrollView: {
    flex: 1,
  },
  agenciesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  agencyCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    color: '#2c3e50',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  agencyDistance: {
    fontSize: 14,
    color: '#E89149',
    fontWeight: '600',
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
    color: '#555',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  callButton: {
    backgroundColor: '#E89149',
  },
  directionsButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E89149',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  directionsButtonText: {
    color: '#E89149',
  },
});

export default AgencesScreen;