import 'react-native-gesture-handler';

import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import DrawerNavigator from './navigation/DrawerNavigator';
import { AuthProvider } from './context/AuthContext';
import { PanierProvider } from './context/PanierContext';
import { couleurs } from './theme';

const themeNavigation = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: couleurs.encre,
    background: couleurs.fond,
    card: couleurs.surface,
    text: couleurs.encre,
    border: couleurs.bordure,
    notification: couleurs.corail,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthProvider>
        <PanierProvider>
          <NavigationContainer theme={themeNavigation}>
            <DrawerNavigator />
          </NavigationContainer>
        </PanierProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
