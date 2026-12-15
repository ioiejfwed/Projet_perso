import {
  Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { couleurs, commun } from '../theme';
import { Marque } from './Interface';
import styles from '../screen/InscriptionStyles';

const visuel = require('../assets/comptoir.jpg');

export function FormulaireCompte({ titre, description, question, lien, onLien, children }) {
  return (
    <SafeAreaView style={commun.ecran}>
      <KeyboardAvoidingView
        style={styles.clavier}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
          <Marque />
          <Image source={visuel} style={styles.image} resizeMode="cover" accessible={false} />

          <View style={styles.formulaire}>
            <Text accessibilityRole="header" style={styles.titre}>{titre}</Text>
            <Text style={styles.description}>{description}</Text>
            {children}
          </View>

          <View style={styles.pied}>
            <Text style={styles.question}>{question}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={onLien}
              style={({ pressed }) => [styles.zoneLien, pressed && commun.pression]}
            >
              <Text style={styles.lien}>{lien}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function ChampCompte({ libelle, erreur, ...props }) {
  return (
    <View style={styles.groupe}>
      <Text style={styles.label}>{libelle}</Text>
      <TextInput
        {...props}
        accessibilityLabel={libelle}
        placeholderTextColor={couleurs.texteSecondaire}
        selectionColor={couleurs.corail}
        style={[styles.champ, erreur && styles.champErreur]}
      />
      {erreur && <Text style={styles.erreur} accessibilityRole="alert">{erreur}</Text>}
    </View>
  );
}
