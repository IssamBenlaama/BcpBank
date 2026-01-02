import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ServicesStackParamList } from '../../types/navigation';

interface CurrencyChartScreenProps {
  route: RouteProp<ServicesStackParamList, 'CurrencyChart'>;
  navigation: StackNavigationProp<ServicesStackParamList, 'CurrencyChart'>;
}

// Using a keyless source: https://github.com/fawazahmed0/currency-api (via jsDelivr)
// We'll fetch daily snapshots for the last ~14 days for the selected base to TND.

const CurrencyChartScreen: React.FC<CurrencyChartScreenProps> = ({ route }) => {
  const rawParams: any = (route as any)?.params ?? {};
  const currencyCode: string = rawParams.currencyCode ?? rawParams.currency?.code ?? 'USD';

  // State for fetched series
  const [series, setSeries] = useState<{ labels: string[]; values: number[] } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Synthetic series generator (deterministic per currencyCode + today)
  const synthetic = useMemo(() => {
    const days = 14;
    const end = new Date();
    const baseCode = (currencyCode || 'USD').toUpperCase();
    const toISO = (d: Date) => d.toISOString().slice(0, 10);
    const todayKey = toISO(end);
    // Base anchors (approximate TND rates for realism)
    const anchors: Record<string, number> = {
      USD: 3.1,
      EUR: 3.3,
      GBP: 3.9,
      CAD: 2.3,
      JPY: 0.021,
      TRY: 0.095,
      MAD: 0.31,
    };
    const base = anchors[baseCode] ?? 2.5;
    // Deterministic seed from currency + date
    const seedStr = `${baseCode}|${todayKey}`;
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    const rand = () => {
      // Simple LCG
      seed = (1664525 * seed + 1013904223) >>> 0;
      return (seed & 0xfffffff) / 0xfffffff;
    };
    const labels: string[] = [];
    const values: number[] = [];
    let value = base * (0.98 + rand() * 0.04); // start near base +/-2%
    const trend = (rand() - 0.5) * (base * 0.01); // gentle trend ~ +/-1%
    for (let i = days; i >= 0; i--) {
      const d = new Date(end);
      d.setDate(end.getDate() - i);
      const label = `${d.getDate()}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
      labels.push(label);
      // Random walk with small noise
      const noise = (rand() - 0.5) * (base * 0.005); // +/-0.5%
      value = Math.max(0.0001, value + trend / (days + 1) + noise);
      values.push(Number(value.toFixed(4)));
    }
    return { labels, values };
  }, [currencyCode]);

  // Fetch last ~14 days from keyless currency-api snapshots (EUR->TND, USD->TND, etc.)
  const fetchData = useCallback(async () => {
      try {
        setLoading(true);
        setError(null);
        const end = new Date();
        const days = 14; // keep requests reasonable
        const base = (currencyCode || 'USD').toLowerCase();
        const target = 'tnd';

        const toISO = (d: Date) => d.toISOString().slice(0, 10);
        const dates: string[] = [];
        for (let i = days; i >= 0; i--) {
          const d = new Date(end);
          d.setDate(end.getDate() - i);
          dates.push(toISO(d));
        }

        // Fetch in parallel, ignore missing days gracefully
        const results = await Promise.all(
          dates.map(async (date) => {
            const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@${date}/v1/currencies/${base}/${target}.json`;
            try {
              const r = await fetch(url);
              if (!r.ok) throw new Error(String(r.status));
              const j = await r.json();
              const v = j?.[target];
              if (typeof v === 'number') {
                return { date, value: v as number };
              }
            } catch {}
            return null;
          })
        );

        const entries = results.filter(Boolean) as Array<{ date: string; value: number }>;
        if (entries.length === 0) throw new Error('Aucune donnée disponible (source publique).');

        // Ensure sorted
        entries.sort((a, b) => (a.date < b.date ? -1 : 1));

        const labels = entries.map((e) => {
          const d = new Date(e.date);
          return `${d.getDate()}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
        });
        const values = entries.map((e) => e.value);
        setSeries({ labels, values });
      } catch (e: any) {
        console.warn('Currency fetch error', e);
        const msg = String(e?.message || e);
        setError(msg || 'Impossible de récupérer les données.');
        setSeries(null);
      } finally {
        setLoading(false);
      }
  }, [currencyCode]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Build chart data either from fetched series or fallback
  const chartData = useMemo(() => {
    const useSeries = series ?? synthetic;
    if (useSeries) {
      // Throttle labels to ~6 evenly spaced labels to reduce clutter
      const total = useSeries.labels.length;
      const step = Math.max(1, Math.floor(total / 6));
      const throttledLabels = useSeries.labels.map((l, i) => (i % step === 0 ? l : ''));
      return {
        labels: throttledLabels,
        datasets: [
          {
            data: useSeries.values,
            color: (opacity = 1) => `rgba(224, 141, 60, ${opacity})`,
            strokeWidth: 2,
          },
        ],
        legend: [`${currencyCode} Exchange Rate (TND)`],
      };
    }
    // Should not happen, but keep a minimal fallback
    return { labels: [], datasets: [{ data: [] }], legend: [] } as any;
  }, [series, currencyCode, synthetic]);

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

  // Guard Dimensions in case environment doesn't provide it at runtime
  const windowWidth = (Dimensions as any)?.get?.('window')?.width ?? 360;

  // Compute summary stats
  const { currentRate, ch24h, ch7d, ch30d } = useMemo(() => {
    const src = series ?? synthetic;
    if (src && src.values.length > 0) {
      const vals = src.values;
      const last = vals[vals.length - 1];
      const idx24 = Math.max(0, vals.length - 2);
      const idx7 = Math.max(0, vals.length - 7);
      const idx30 = Math.max(0, vals.length - 30);
      const pct = (a: number, b: number) => (b ? ((a - b) / b) * 100 : 0);
      return {
        currentRate: last,
        ch24h: pct(last, vals[idx24]),
        ch7d: pct(last, vals[idx7]),
        ch30d: pct(last, vals[idx30]),
      };
    }
    return { currentRate: 0, ch24h: 0, ch7d: 0, ch30d: 0 };
  }, [series, synthetic]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{currencyCode} Exchange Rate History</Text>
      <View style={styles.chartContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#E08D3C" />
        ) : (
          <LineChart
            data={chartData}
            width={windowWidth - 32}
            height={300}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            fromZero={false}
            yAxisSuffix=" TND"
            yAxisInterval={1}
          />
        )}
        {!!error && (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Impossible de récupérer les données</Text>
            <Text style={styles.errorTextSmall}>{error}</Text>
            {(/access\s*key|access_key/i.test(error)) && (
              <Text style={styles.errorHint}>
                Ajoutez un access key à l'API ou fournissez-moi une clé pour configurer l'application.
              </Text>
            )}
            <View style={styles.errorActions}>
              <TouchableOpacity style={styles.retryBtn} onPress={fetchData}>
                <Text style={styles.retryText}>Réessayer</Text>
              </TouchableOpacity>
              <View style={{ width: 8 }} />
              <TouchableOpacity style={styles.secondaryBtn} onPress={() => setError(null)}>
                <Text style={styles.secondaryBtnText}>Utiliser les valeurs exemples</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Current Rate:</Text>
          <Text style={styles.value}>{currentRate.toFixed(3)} TND</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>24h Change:</Text>
          <Text style={[styles.value, { color: ch24h >= 0 ? '#4CAF50' : '#F44336' }]}>
            {ch24h >= 0 ? '+' : ''}{ch24h.toFixed(2)}%
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>7d Change:</Text>
          <Text style={[styles.value, { color: ch7d >= 0 ? '#4CAF50' : '#F44336' }]}>
            {ch7d >= 0 ? '+' : ''}{ch7d.toFixed(2)}%
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>30d Change:</Text>
          <Text style={[styles.value, { color: ch30d >= 0 ? '#4CAF50' : '#F44336' }]}>
            {ch30d >= 0 ? '+' : ''}{ch30d.toFixed(2)}%
          </Text>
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
  // Error card styles
  errorCard: {
    width: '100%',
    backgroundColor: '#fff5f2',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ffd9cc',
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#b04a2b',
    marginBottom: 4,
    textAlign: 'center',
  },
  errorTextSmall: {
    fontSize: 13,
    color: '#8a4a3a',
    textAlign: 'center',
  },
  errorHint: {
    marginTop: 6,
    fontSize: 12,
    color: '#8a4a3a',
    textAlign: 'center',
  },
  errorActions: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  retryBtn: {
    backgroundColor: '#E08D3C',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: '#f1f1f1',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  secondaryBtnText: {
    color: '#333',
    fontWeight: '700',
  },
});

export default CurrencyChartScreen;
