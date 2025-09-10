import React from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView, Alert } from 'react-native';
import CustomHeader from '../components/CustomHeader';
import Svg, { Path } from 'react-native-svg';

type Props = NativeStackScreenProps<any, 'Contacts'>;

const ContactsScreen = ({ navigation }: Props) => {


  const contactInfo = {
    phone: '(+230) 207 8600',
    email: 'serviceclient@bcpbank.mu',
    openingHours: '9h00 - 17h00 (Lundi - Vendredi)',
    socialMedia: {
      facebook: 'https://www.facebook.com/BCP.Mauritius',
      twitter: 'https://twitter.com/BCP_Mauritius',
      instagram: 'https://www.instagram.com/bcp_mauritius'
    }
  };

  const handlePress = async (url: string, appUrl?: string) => {
    try {
      if (appUrl) {
        const supportedApp = await Linking.canOpenURL(appUrl);
        if (supportedApp) {
          await Linking.openURL(appUrl);
          return;
        }
      }
      // Always attempt to open the web URL
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Unable to open link', 'Please try again later.');
      console.error('Error opening URL:', error);
    }
  };

  const handleCall = () => {
    Linking.openURL(`tel:${contactInfo.phone.replace(/[\s()+-]/g, '')}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${contactInfo.email}`);
  };

  return (
    <ScrollView style={styles.container}>
      <CustomHeader title="Contacts" />
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Comment nous contacter</Text>
        <Text style={styles.description}>
          Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos démarches.
        </Text>
        
        <View style={styles.contactItem}>
          <View style={styles.iconContainer}>
            <Text style={{ fontSize: 24, color: '#0033A1' }}>📞</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Téléphone</Text>
            <TouchableOpacity onPress={handleCall}>
              <Text style={styles.contactValue}>{contactInfo.phone}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={styles.iconContainer}>
            <Text style={{ fontSize: 24, color: '#0033A1' }}>✉️</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <TouchableOpacity onPress={handleEmail}>
              <Text style={styles.contactValue}>{contactInfo.email}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={styles.iconContainer}>
            <Text style={{ fontSize: 24, color: '#0033A1' }}>🕒</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Horaires d'ouverture</Text>
            <Text style={styles.contactValue}>{contactInfo.openingHours}</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, styles.socialCard]}>
        <Text style={styles.sectionTitle}>Suivez-nous</Text>
        <Text style={styles.socialDescription}>Restez connecté avec BCP Bank sur les réseaux sociaux</Text>
        
        <View style={styles.socialIcons}>
          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => handlePress('https://www.facebook.com/PopulaireEtDigitale')}
          >
            <Svg width={28} height={28} viewBox="0 0 24 24" fill="#3b5998">
              <Path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </Svg>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => handlePress('https://www.instagram.com/banque_populaire_officiel/?hl=en')}
          >
            <Svg width={28} height={28} viewBox="0 0 24 24" fill="#E1306C">
              <Path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </Svg>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => handlePress('https://x.com/bp_maroc?lang=en')}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="#000000">
              <Path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.9 1.153zm-2.067 19.637h1.27L6.985 3.24H5.61L16.834 20.79z" />
            </Svg>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.mapPlaceholder}>
        <Text style={{ fontSize: 40, color: '#999' }}>📍</Text>
        <Text style={styles.mapText}>Carte des agences</Text>
        <Text style={styles.mapSubtext}>Trouvez l'agence la plus proche de chez vous</Text>
        <TouchableOpacity style={styles.mapButton}>
          <Text style={styles.mapButtonText}>Voir sur la carte</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#ffa62b',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',  // Changed to black
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 51, 161, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 13,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  socialCard: {
    marginTop: 8,
  },
  socialDescription: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f5f7fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  mapPlaceholder: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    margin: 16,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
    marginBottom: 4,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginBottom: 16,
  },
  mapButton: {
    backgroundColor: '#0033A1',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  mapButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});

export default ContactsScreen;