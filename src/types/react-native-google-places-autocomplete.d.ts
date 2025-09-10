import * as React from 'react';

declare module 'react-native-google-places-autocomplete' {
  interface GooglePlacesAutocompleteProps {
    placeholder?: string;
    onPress: (data: any, details?: any) => void;
    query: {
      key: string;
      language: string;
    };
    styles: {
      textInput: any;
      listView: any;
    };
    fetchDetails?: boolean;
    enablePoweredByContainer?: boolean;
  }
  
  const GooglePlacesAutocomplete: React.FC<GooglePlacesAutocompleteProps>;
  export { GooglePlacesAutocomplete };
}
