import { useState, useEffect } from 'react';
import { Text } from 'react-native';
import { Bouton } from '../components/Interface';
import { ChampCompte, FormulaireCompte } from '../components/FormulaireCompte';
import { validerFormulaireLogin } from '../utils/validation';
import { initDb } from '../database/schema';
import { useAuth } from '../context/AuthContext';
import styles from './InscriptionStyles';

export const LoginScreen = ({ onAllerInscription }) => {
  const { seConnecter } = useAuth();
  const [form, setForm] = useState({ email: '', mdp: '' });
  const [erreurs, setErreurs] = useState({});
  const [erreurGenerale, setErreurGenerale] = useState(null);

  useEffect(() => {
    initDb().catch((e) => console.log('Erreur init base', e));
  }, []);

  const maj = (champ, valeur) => setForm((f) => ({ ...f, [champ]: valeur }));

  const valider = async () => {
    setErreurGenerale(null);

    const e = validerFormulaireLogin(form);
    setErreurs(e);
    if (Object.keys(e).length > 0) return;

    const message = await seConnecter(form.email, form.mdp);
    if (message) setErreurGenerale(message);
  };

  return (
    <FormulaireCompte
      titre="Connexion"
      description="Accédez au catalogue et à votre panier."
      question="Première visite ?"
      lien="Créer un compte"
      onLien={onAllerInscription}
    >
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
        libelle="Mot de passe"
        erreur={erreurs.mdp}
        placeholder="••••••"
        autoComplete="current-password"
        secureTextEntry
        value={form.mdp}
        onChangeText={(t) => maj('mdp', t)}
      />

      {erreurGenerale && <Text style={styles.erreur} accessibilityRole="alert">{erreurGenerale}</Text>}

      <Bouton onPress={valider} variante="accent" icone="arrow-forward-outline" style={styles.soumission}>
        Se connecter
      </Bouton>
    </FormulaireCompte>
  );
};
