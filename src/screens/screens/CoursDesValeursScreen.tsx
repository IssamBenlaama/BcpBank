import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ServicesStackParamList } from '../../types/navigation';

// Instruments to display (example Moroccan market + a few globals)
const INSTRUMENTS = [
  { symbol: 'MASI', name: 'MASI Index' },
  { symbol: 'IAM', name: 'Maroc Telecom' },
  { symbol: 'ATW', name: 'Attijariwafa Bank' },
  { symbol: 'BCP', name: 'Banque Populaire' },
  { symbol: 'ADX', name: 'Addoha' },
  { symbol: 'CFG', name: 'CFG Bank' },
  { symbol: 'BMCE', name: 'BMCE Bank' },
  { symbol: 'CRYPTO', name: 'BTC (Proxy)' },
];

type NavigationProp = NativeStackNavigationProp<ServicesStackParamList, 'CoursDesValeurs'>;

const CoursDesValeursScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  // Deterministic synthetic series per symbol for a quick, nice UI
  const seriesBySymbol = useMemo(() => {
    const end = new Date();
    const days = 14;
    const toLabel = (d: Date) => `${d.getDate()}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
    return INSTRUMENTS.reduce((acc: any, it) => {
      // Seed from symbol + date
      const seedStr = `${it.symbol}|${end.toISOString().slice(0,10)}`;
      let seed = 0;
      for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
      const rand = () => { seed = (1664525 * seed + 1013904223) >>> 0; return (seed & 0xfffffff) / 0xfffffff; };
      // Choose an anchor per symbol for realism
      const anchors: Record<string, number> = { MASI: 11800, IAM: 125, ATW: 420, BCP: 300, ADX: 12, CFG: 120, BMCE: 180, CRYPTO: 700000 }; // crypto proxy in MAD
      const base = anchors[it.symbol] ?? 100;
      const labels: string[] = [];
      const values: number[] = [];
      let value = base * (0.98 + rand() * 0.04);
      const trend = (rand() - 0.5) * (base * 0.01);
      for (let i = days; i >= 0; i--) {
        const d = new Date(end); d.setDate(end.getDate() - i);
        labels.push(toLabel(d));
        const noise = (rand() - 0.5) * (base * 0.005);
        value = Math.max(0.0001, value + trend / (days + 1) + noise);
        values.push(Number(value.toFixed(2)));
      }
      acc[it.symbol] = { labels, values };
      return acc;
    }, {} as Record<string, { labels: string[]; values: number[] }>);
  }, []);

  // Build items with last, change, changePct for sorting
  const items = useMemo(() => {
    return INSTRUMENTS.map((it) => {
      const s = seriesBySymbol[it.symbol];
      const vals = s?.values ?? [];
      const last = vals[vals.length - 1] ?? 0;
      const prev = vals[vals.length - 2] ?? last;
      const change = last - prev;
      const changePct = prev ? (change / prev) * 100 : 0;
      return { ...it, last, change, changePct };
    });
  }, [seriesBySymbol]);

  const [sortMode, setSortMode] = useState<'gainers'|'losers'|'name'>('gainers');
  const sorted = useMemo(() => {
    const clone = [...items];
    if (sortMode === 'gainers') clone.sort((a,b) => b.changePct - a.changePct);
    else if (sortMode === 'losers') clone.sort((a,b) => a.changePct - b.changePct);
    else clone.sort((a,b) => a.symbol.localeCompare(b.symbol));
    return clone;
  }, [items, sortMode]);

  const windowWidth = (Dimensions as any)?.get?.('window')?.width ?? 360;

  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>Mise à jour le {currentDate}</Text>

      {/* Sort/Filter bar */}
      <View style={styles.sortBar}>
        <TouchableOpacity onPress={() => setSortMode('gainers')} style={[styles.sortBtn, sortMode==='gainers' && styles.sortBtnActive]}>
          <Text style={[styles.sortText, sortMode==='gainers' && styles.sortTextActive]}>Gagnants</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSortMode('losers')} style={[styles.sortBtn, sortMode==='losers' && styles.sortBtnActive]}>
          <Text style={[styles.sortText, sortMode==='losers' && styles.sortTextActive]}>Perdants</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSortMode('name')} style={[styles.sortBtn, sortMode==='name' && styles.sortBtnActive]}>
          <Text style={[styles.sortText, sortMode==='name' && styles.sortTextActive]}>A–Z</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {sorted.map((it) => {
          const s = seriesBySymbol[it.symbol];
          const labels = s.labels;
          const data = s.values;
          const color = it.change >= 0 ? '#4CAF50' : '#F44336';
          const datasetColor = (opacity = 1) => (it.change >= 0 ? `rgba(76,175,80,${opacity})` : `rgba(244,67,54,${opacity})`);
          return (
            <View key={it.symbol} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.symbol}>{it.symbol}</Text>
                  <Text style={styles.name}>{it.name}</Text>
                </View>
                <View style={styles.rightCol}>
                  <Text style={styles.last}>{it.last.toFixed(2)}</Text>
                  <View style={[styles.pill, { backgroundColor: it.change >= 0 ? 'rgba(76,175,80,0.12)' : 'rgba(244,67,54,0.12)', borderColor: it.change >= 0 ? 'rgba(76,175,80,0.35)' : 'rgba(244,67,54,0.35)' }]}>
                    <Text style={[styles.pillText, { color }]}>
                      {it.change >= 0 ? '+' : ''}{it.change.toFixed(2)} ({it.changePct.toFixed(2)}%)
                    </Text>
                  </View>
                </View>
              </View>
              <LineChart
                data={{ labels: labels.map((l: string, i: number) => (i % 3 === 0 ? l : '')), datasets: [{ data, color: datasetColor }] }}
                width={windowWidth - 32}
                height={110}
                chartConfig={{
                  backgroundColor: '#fff',
                  backgroundGradientFrom: '#fff',
                  backgroundGradientTo: '#fff',
                  decimalPlaces: 2,
                  color: (opacity=1) => `rgba(0,0,0,${opacity})`,
                  labelColor: (opacity=1) => `rgba(0,0,0,${opacity})`,
                  propsForDots: { r: '0' },
                }}
                bezier
                style={styles.chart}
                withInnerLines={false}
                withOuterLines={false}
                withVerticalLabels={false}
                yAxisLabel=""
                yAxisSuffix=""
              />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CoursDesValeursScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  dateText: {
    padding: 16,
    color: '#6b7280',
    fontSize: 12,
    backgroundColor: '#f5f7fa',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sortBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  sortBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: '#eceff3',
  },
  sortBtnActive: {
    backgroundColor: '#E08D3C',
  },
  sortText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 12,
  },
  sortTextActive: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  symbol: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  name: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  rightCol: {
    alignItems: 'flex-end',
  },
  last: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  pill: {
    marginTop: 4,
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  chart: {
    marginTop: 4,
    borderRadius: 12,
  },
});
