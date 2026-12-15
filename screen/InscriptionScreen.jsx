import { useState, useEffect } from 'react';
import { View, Text, Switch, Alert } from 'react-native';
import { Bouton } from '../components/Interface';
import { ChampCompte, FormulaireCompte } from '../components/FormulaireCompte';
import { validerFormulaire } from '../utils/validation';
import { insererUtilisateur } from '../database/utilisateur';
import { initDb } from '../database/schema';
import { useAuth } from '../context/AuthContext';
import { couleurs } from '../theme';
import styles from './InscriptionStyles';

const FORMULAIRE_VIDE = {
  nom: '', prenom: '', email: '', telephone: '', mdp: '', confirmation: '',
};

const OPTIONS = {
  newsletter: 'Recevoir la newsletter',
  cgu: 'J’accepte les CGU',
};

const couleursSwitch = { false: couleurs.bordure, true: couleurs.encre };

export const InscriptionScreen = ({ onAllerLogin }) => {
  const { seConnecter } = useAuth();
  const [form, setForm] = useState(FORMULAIRE_VIDE);
  const [newsletter, setNewsletter] = useState(false);
  const [cgu, setCgu] = useState(false);
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    initDb().catch((e) => console.log('Erreur init base', e));
  }, []);

  const maj = (champ, valeur) => setForm((f) => ({ ...f, [champ]: valeur }));

  const valider = () => {
    const e = validerFormulaire(form, cgu);
    setErreurs(e);
    return Object.keys(e).length === 0;
  };

  const envoyer = async () => {
    if (!valider()) return;

    try {
      await insererUtilisateur({ ...form, newsletter, cgu });
      const message = await seConnecter(form.email, form.mdp);
      if (message) {
        Alert.alert('Compte créé', 'Veuillez vous connecter.');
      }
      onAllerLogin?.();
    } catch (e) {
      if (String(e.message).includes('UNIQUE')) {
        setErreurs({ email: 'Cet email est déjà utilisé' });
      } else {
        Alert.alert('Erreur', "Impossible d'enregistrer l'utilisateur");
      }
      console.log(e);
    }
  };

  return (
    <FormulaireCompte
      titre="Créer un compte"
      description="Renseignez vos coordonnées pour vous inscrire."
      question="Déjà un compte ?"
      lien="Se connecter"
      onLien={onAllerLogin}
    >
      <ChampCompte
        libelle="Nom"
        erreur={erreurs.nom}
        placeholder="Dupont"
        autoCapitalize="words"
        autoComplete="family-name"
        value={form.nom}
        onChangeText={(t) => maj('nom', t)}
      />
      <ChampCompte
        libelle="Prénom"
        erreur={erreurs.prenom}
        placeholder="Marie"
        autoCapitalize="words"
        autoComplete="given-name"
        value={form.prenom}
        onChangeText={(t) => maj('prenom', t)}
      />
      <ChampCompte
        libelle="Adresse e-mail"
        erreur={erreurs.email}
        placeholder="marie@exemple.fr"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        value={form.email}
        onChangeText={(t) => maj('email', t)}
      />
      <ChampCompte
        libelle="Téléphone (facultatif)"
        erreur={erreurs.telephone}
        placeholder="06 12 34 56 78"
        keyboardType="phone-pad"
        autoComplete="tel"
        value={form.telephone}
        onChangeText={(t) => maj('telephone', t)}
      />
      <ChampCompte
        libelle="Mot de passe"
        erreur={erreurs.mdp}
        placeholder="••••••"
        autoComplete="new-password"
        secureTextEntry
        value={form.mdp}
        onChangeText={(t) => maj('mdp', t)}
      />
      <ChampCompte
        libelle="Confirmer le mot de passe"
        erreur={erreurs.confirmation}
        placeholder="••••••"
        autoComplete="new-password"
        secureTextEntry
        value={form.confirmation}
        onChangeText={(t) => maj('confirmation', t)}
      />

      <View style={styles.ligneSwitch}>
        <Text style={styles.libelle}>{OPTIONS.newsletter}</Text>
        <Switch
          accessibilityLabel={OPTIONS.newsletter}
          value={newsletter}
          onValueChange={setNewsletter}
          trackColor={couleursSwitch}
        />
      </View>
      <View style={styles.ligneSwitch}>
        <Text style={styles.libelle}>{OPTIONS.cgu}</Text>
        <Switch
          accessibilityLabel={OPTIONS.cgu}
          value={cgu}
          onValueChange={setCgu}
          trackColor={couleursSwitch}
        />
      </View>
      {erreurs.cgu && <Text style={styles.erreur} accessibilityRole="alert">{erreurs.cgu}</Text>}

      <Bouton onPress={envoyer} variante="accent" icone="arrow-forward-outline" style={styles.soumission}>
        S’inscrire
      </Bouton>
    </FormulaireCompte>
  );
};
