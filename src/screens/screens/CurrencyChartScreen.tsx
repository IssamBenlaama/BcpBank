import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ServicesStackParamList } from '../../types/navigation';

interface CurrencyChartScreenProps {
  route: RouteProp<ServicesStackParamList, 'CurrencyChart'>;
  navigation: StackNavigationProp<ServicesStackParamList, 'CurrencyChart'>;
}

const CurrencyChartScreen: React.FC<CurrencyChartScreenProps> = ({ route }) => {
  const { currencyCode } = route.params;
  
  // Sample data - in a real app, this would come from an API
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [3.0, 3.1, 3.05, 3.15, 3.2, 3.1],
        color: (opacity = 1) => `rgba(224, 141, 60, ${opacity})`, // BPC Orange
        strokeWidth: 2
      }
    ],
    legend: [`${currencyCode} Exchange Rate (TND)`]
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#E08D3C'
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{currencyCode} Exchange Rate History</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={chartData}
          width={Dimensions.get('window').width - 32}
          height={300}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          fromZero={false}
          yAxisSuffix=" TND"
          yAxisInterval={1}
        />
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Current Rate:</Text>
          <Text style={styles.value}>3.10 TND</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>24h Change:</Text>
          <Text style={[styles.value, { color: '#4CAF50' }]}>+0.5%</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>7d Change:</Text>
          <Text style={[styles.value, { color: '#4CAF50' }]}>+1.2%</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>30d Change:</Text>
          <Text style={[styles.value, { color: '#4CAF50' }]}>+3.3%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  chartContainer: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  infoContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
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
});

export default CurrencyChartScreen;
