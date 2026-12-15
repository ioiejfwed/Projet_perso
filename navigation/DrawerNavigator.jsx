import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, useEffect } from 'react';
import { ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfilScreen } from '../screen/ProfilScreen';
import { LoginScreen } from '../screen/LoginScreen';
import { InscriptionScreen } from '../screen/InscriptionScreen';
import TabNavigator from './TabNavigator';
import { EtatVide, Marque } from '../components/Interface';

import { initDb } from '../database/schema';
import { useAuth } from '../context/AuthContext';
import { couleurs, commun } from '../theme';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  // L'utilisateur vient du Context 
  const { utilisateur } = useAuth();

  // Seul état local : connexion ou inscription
  const [ecran, setEcran] = useState('login');
  const [etatBase, setEtatBase] = useState('chargement');

  const initialiser = () => {
    initDb()
      .then(() => setEtatBase('prete'))
      .catch((error) => {
        console.error('Erreur initialisation DB :', error);
        setEtatBase('erreur');
      });
  };

  useEffect(initialiser, []);

  const reessayer = () => {
    setEtatBase('chargement');
    initialiser();
  };

  if (etatBase !== 'prete') {
    return (
      <SafeAreaView style={[commun.ecran, commun.centre]}>
        {etatBase === 'chargement' ? (
          <ActivityIndicator size="large" color={couleurs.encre} accessibilityLabel="Chargement de Comptoir" />
        ) : (
          <EtatVide
            icone="alert-circle-outline"
            titre="Impossible d’ouvrir Comptoir"
            action="Réessayer"
            onAction={reessayer}
          />
        )}
      </SafeAreaView>
    );
  }

  // Personne n'est connecté : connexion ou inscription
  if (!utilisateur) {
    return ecran === 'login' ? (
      <LoginScreen onAllerInscription={() => setEcran('inscription')} />
    ) : (
      <InscriptionScreen onAllerLogin={() => setEcran('login')} />
    );
  }

  // Connecté : le Drawer
  return (
    <Drawer.Navigator
      initialRouteName="Menu Principal"
      screenOptions={{
        headerTitle: () => <Marque />,
        headerTitleAlign: 'center',
        headerShadowVisible: false,
        headerTintColor: couleurs.encre,
        headerStyle: { backgroundColor: couleurs.fond },
        drawerStyle: { backgroundColor: couleurs.fond },
        drawerItemStyle: { borderRadius: 13 },
        drawerActiveBackgroundColor: couleurs.lavande,
        drawerActiveTintColor: couleurs.encre,
        drawerInactiveTintColor: couleurs.texteSecondaire,
      }}
    >
      <Drawer.Screen
        name="Menu Principal"
        component={TabNavigator}
        options={{
          drawerLabel: 'Catalogue',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Profil"
        component={ProfilScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
