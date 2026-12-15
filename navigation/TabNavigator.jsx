import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Home from '../screen/Home';
import PanierCart from '../screen/PanierCart';
import { usePanier } from '../context/PanierContext';
import { couleurs } from '../theme';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const { nombreArticles } = usePanier();
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const hauteur = 68 + bottom + Math.max(0, fontScale - 1) * 16;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: couleurs.encre,
        tabBarInactiveTintColor: couleurs.texteSecondaire,
        tabBarStyle: [styles.barre, { height: hauteur, paddingBottom: Math.max(bottom, 6) }],
        tabBarLabelStyle: styles.libelle,
        tabBarBadgeStyle: styles.badge,
        tabBarIcon: ({ color, focused }) => {
          const iconName = route.name === 'Accueil'
            ? (focused ? 'grid' : 'grid-outline')
            : (focused ? 'bag-handle' : 'bag-handle-outline');
          return (
            <View style={[styles.icone, focused && styles.iconeActive]}>
              <Ionicons name={iconName} size={21} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Accueil" component={Home} options={{ tabBarLabel: 'Catalogue' }} />

      <Tab.Screen
        name="Panier"
        component={PanierCart}
        options={{ tabBarBadge: nombreArticles > 0 ? nombreArticles : undefined }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  barre: { backgroundColor: couleurs.surface, borderTopColor: couleurs.bordure, paddingTop: 4 },
  libelle: { fontSize: 12, lineHeight: 16, fontWeight: '700' },
  icone: { width: 49, minHeight: 28, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  iconeActive: { backgroundColor: couleurs.lavande },
  badge: { backgroundColor: couleurs.corail, color: couleurs.encre, fontWeight: '800' },
});
