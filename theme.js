import { Platform, StyleSheet } from 'react-native';

export const couleurs = {
  fond: '#F8F5EF',
  surface: '#FFFDF9',
  encre: '#211D38',
  texteSecondaire: '#655F70',
  bordure: '#E4DDD3',
  lavande: '#EEEAF7',
  corail: '#FF845F',
  corailPale: '#FBE6DC',
  danger: '#A03230',
  succes: '#38624C',
};

const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });

export const commun = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  largeur: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  centre: { flex: 1, justifyContent: 'center' },
  titre: { color: couleurs.encre, fontFamily: serif, fontWeight: '700', fontSize: 36 },
  pression: { opacity: 0.72 },
});
