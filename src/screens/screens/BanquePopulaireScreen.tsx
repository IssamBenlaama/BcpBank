import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl, ScrollView, Dimensions } from 'react-native';
import WebView from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';

// Guard Dimensions in case environment doesn't provide it at runtime
const windowWidth = (Dimensions as any)?.get?.('window')?.width ?? 360;
const LOAD_TIMEOUT = 15000; // 15 seconds timeout

const BanquePopulaireScreen = () => {
  const navigation = useNavigation();
  const webViewRef = useRef<WebView>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loadStartTime, setLoadStartTime] = useState(0);
  
  const url = 'https://www.groupebcp.com/fr/Pages/home.aspx';
  let timeoutId: ReturnType<typeof setTimeout>;

  // Set navigation options
  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Banque Populaire',
      headerShown: true,
      headerStyle: { backgroundColor: '#E89149' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    });
  }, [navigation]);

  const handleLoadStart = () => {
    setLoadStartTime(Date.now());
    setIsLoading(true);
    setError('');
    // Set a timeout for the page load
    timeoutId = setTimeout(() => {
      if (isLoading) {
        setError('Le chargement prend plus de temps que prévu. Vérifiez votre connexion ou réessayez.');
        setIsLoading(false);
      }
    }, LOAD_TIMEOUT);
  };

  const handleLoadEnd = () => {
    const loadTime = Date.now() - loadStartTime;
    console.log(`Page loaded in ${loadTime}ms`);
    clearTimeout(timeoutId);
    setIsLoading(false);
    setRefreshing(false);
  };

  const handleError = (syntheticEvent: any) => {
    clearTimeout(timeoutId);
    setError('Erreur de chargement. Veuillez vérifier votre connexion internet.');
    console.warn('WebView error: ', syntheticEvent.nativeEvent);
    setIsLoading(false);
    setRefreshing(false);
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    webViewRef.current?.reload();
  }, []);

  const handleRetry = () => {
    setError('');
    webViewRef.current?.reload();
  };

  return (
    <View style={styles.container}>
      <View style={styles.webviewContainer}>
        <WebView
          ref={webViewRef}
          source={{ uri: url }}
          style={styles.webview}
          onLoadStart={handleLoadStart}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#7e4a46" />
              <Text style={styles.loadingText}>Chargement en cours...</Text>
            </View>
          )}
          renderError={() => (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                {error || 'Impossible de charger la page. Veuillez réessayer.'}
              </Text>
              <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                <Text style={styles.retryButtonText}>Réessayer</Text>
              </TouchableOpacity>
            </View>
          )}
          cacheEnabled={true}
          domStorageEnabled={true}
          javaScriptEnabled={true}
          allowsBackForwardNavigationGestures={true}
          pullToRefreshEnabled={true}
          onHttpError={(syntheticEvent) => {
            const { statusCode } = syntheticEvent.nativeEvent;
            console.warn('WebView HTTP error: ', statusCode);
          }}
        />
        
        {(isLoading || refreshing) && !error && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#7e4a46" />
            <Text style={styles.loadingText}>
              {refreshing ? 'Actualisation...' : 'Chargement...'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  logoContainer: {
    padding: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logo: {
    width: windowWidth * 0.6,
    height: 50,
  },
  webviewContainer: {
    flex: 1,
    position: 'relative',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    marginTop: 10,
    color: '#333',
    fontSize: 16,
    textAlign: 'center',
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 20,
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  retryButton: {
    backgroundColor: '#7e4a46',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BanquePopulaireScreen;
