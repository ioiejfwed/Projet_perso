import { useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Bouton } from '../components/Interface';
import { useAuth } from '../context/AuthContext';
import { usePanier } from '../context/PanierContext';
import { couleurs, commun } from '../theme';

export const ProfilScreen = () => {
  const { utilisateur, seDeconnecter } = useAuth();
  const { vider } = usePanier();
  const [modalVisible, setModalVisible] = useState(false);
  const fermer = () => setModalVisible(false);

  const initiales = utilisateur
    ? ((utilisateur.prenom?.[0] ?? '') + (utilisateur.nom?.[0] ?? '')).toUpperCase()
    : '?';

  const confirmerDeconnexion = () => {
    fermer();
    vider();
    seDeconnecter();
  };

  const details = [
    { libelle: 'Nom', valeur: utilisateur?.nom, icone: 'person-outline' },
    { libelle: 'Prénom', valeur: utilisateur?.prenom, icone: 'person-outline' },
    { libelle: 'Adresse e-mail', valeur: utilisateur?.email, icone: 'mail-outline' },
  ];

  return (
    <SafeAreaView style={commun.ecran} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={[commun.largeur, styles.contenu]}>
        <Text accessibilityRole="header" style={styles.titre}>Mon profil</Text>

        {utilisateur && (
          <>
            <View style={styles.identite}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTexte}>{initiales}</Text>
              </View>
              <Text style={styles.nom}>{utilisateur.prenom} {utilisateur.nom}</Text>
            </View>
            <View style={styles.carte}>
              {details.map(({ libelle, valeur, icone }, index) => (
                <View key={libelle} style={[styles.ligne, index > 0 && styles.separateur]}>
                  <View style={styles.icone} aria-hidden>
                    <Ionicons name={icone} size={19} color={couleurs.encre} />
                  </View>
                  <View style={styles.identifiant}>
                    <Text style={styles.label}>{libelle}</Text>
                    <Text style={styles.valeur}>{valeur}</Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        <Bouton onPress={() => setModalVisible(true)} variante="danger" icone="log-out-outline">
          Se déconnecter
        </Bouton>
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={fermer}>
        <View style={styles.fond}>
          <Pressable style={StyleSheet.absoluteFill} onPress={fermer} accessible={false} />
          <View style={styles.boite} accessibilityViewIsModal>
            <Text accessibilityRole="header" style={styles.modalTitre}>Déconnexion</Text>
            <Text style={styles.modalTexte}>Voulez-vous vraiment vous déconnecter ?</Text>
            <View style={styles.modalBoutons}>
              <Bouton onPress={fermer} variante="secondaire" style={styles.boutonModal}>Annuler</Bouton>
              <Bouton onPress={confirmerDeconnexion} variante="danger" style={styles.boutonModal}>Confirmer</Bouton>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  contenu: { padding: 20, gap: 16 },
  titre: { ...commun.titre, letterSpacing: -1.15 },
  identite: {
    padding: 20,
    alignItems: 'center',
    gap: 12,
    backgroundColor: couleurs.encre,
    borderRadius: 23,
  },
  avatar: {
    minWidth: 64,
    minHeight: 64,
    padding: 10,
    borderRadius: 21,
    backgroundColor: couleurs.corail,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTexte: { ...commun.titre, fontSize: 27 },
  nom: { ...commun.titre, color: couleurs.surface, fontSize: 26, textAlign: 'center' },
  carte: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 19,
    paddingHorizontal: 13,
  },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 11 },
  separateur: { borderTopWidth: 1, borderTopColor: couleurs.bordure },
  icone: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: couleurs.lavande,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identifiant: { flex: 1 },
  label: { fontSize: 13, fontWeight: '600', color: couleurs.texteSecondaire },
  valeur: { fontSize: 16, color: couleurs.encre, marginTop: 2 },
  fond: {
    flex: 1,
    backgroundColor: 'rgba(33,29,56,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  boite: { width: '100%', maxWidth: 390, backgroundColor: couleurs.surface, borderRadius: 23, padding: 20 },
  modalTitre: { ...commun.titre, fontSize: 26, marginBottom: 7 },
  modalTexte: { fontSize: 15, lineHeight: 22, color: couleurs.texteSecondaire, marginBottom: 17 },
  modalBoutons: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  boutonModal: { flexGrow: 1 },
});
