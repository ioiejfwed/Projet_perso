import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { couleurs, commun } from '../theme';

export function Marque() {
  return (
    <View style={styles.marque}>
      <View style={styles.symbole}>
        <Ionicons aria-hidden name="bag-handle-outline" size={18} color={couleurs.surface} />
      </View>
      <Text style={styles.nom}>Comptoir</Text>
    </View>
  );
}

export function Bouton({ children, onPress, icone = null, variante = 'principal', style = null }) {
  const couleur = variantes[variante];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={children}
      onPress={onPress}
      style={({ pressed }) => [styles.bouton, couleur.conteneur, style, pressed && commun.pression]}
    >
      {icone && <Ionicons aria-hidden name={icone} size={19} color={couleur.texte} />}
      <Text style={[styles.libelle, { color: couleur.texte }]}>{children}</Text>
    </Pressable>
  );
}

export function EtatVide({ icone, titre, description = null, action = null, onAction = null }) {
  return (
    <View style={styles.etat}>
      <View style={styles.illustrationEtat}>
        <Ionicons aria-hidden name={icone} size={29} color={couleurs.encre} />
      </View>
      <Text accessibilityRole="header" style={styles.titreEtat}>{titre}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {action && <Bouton onPress={onAction} style={styles.action}>{action}</Bouton>}
    </View>
  );
}

const variantes = {
  principal: { conteneur: { backgroundColor: couleurs.encre }, texte: couleurs.surface },
  accent: { conteneur: { backgroundColor: couleurs.corail }, texte: couleurs.encre },
  secondaire: {
    conteneur: { backgroundColor: couleurs.surface, borderWidth: 1, borderColor: couleurs.bordure },
    texte: couleurs.encre,
  },
  danger: { conteneur: { backgroundColor: couleurs.corailPale }, texte: couleurs.danger },
};

const styles = StyleSheet.create({
  marque: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  symbole: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.encre,
  },
  nom: { ...commun.titre, fontSize: 24, letterSpacing: -0.5 },
  bouton: {
    minHeight: 48,
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  libelle: { flexShrink: 1, fontSize: 15, fontWeight: '700', textAlign: 'center' },
  etat: { alignItems: 'center', paddingHorizontal: 22, paddingVertical: 32, gap: 10 },
  illustrationEtat: {
    backgroundColor: couleurs.lavande,
    width: 62,
    height: 62,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  titreEtat: { ...commun.titre, fontSize: 23, textAlign: 'center' },
  description: { color: couleurs.texteSecondaire, textAlign: 'center', fontSize: 15, lineHeight: 22 },
  action: { marginTop: 6 },
});
