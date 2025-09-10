import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

type CustomHeaderProps = {
  title: string;
  showBackButton?: boolean;
};

const CustomHeader = ({ title, showBackButton = true }: CustomHeaderProps) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      {showBackButton && (
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    backgroundColor: '#E89149',
    paddingHorizontal: 15,
    height: 70,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingBottom: 5, // Reduced bottom padding
  },
  backButton: {
    padding: 8,
    paddingBottom: 10, // Increased bottom padding
    marginRight: 10,
    marginBottom: 0, // Removed bottom margin since we're controlling position with padding
  },
  backButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
    marginBottom: 0, // Removed bottom margin
    paddingBottom: 5, // Added bottom padding instead
  },
});

export default CustomHeader;
