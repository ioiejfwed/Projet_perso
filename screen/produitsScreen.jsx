import {
  ActivityIndicator, FlatList, Image, Pressable, ScrollView, Text, TextInput, View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import CarteProduit from '../components/CarteProduit';
import { EtatVide } from '../components/Interface';
import { useProduits } from '../hooks/useProduits';
import { couleurs, commun } from '../theme';
import styles from './ProduitsStyles';

const visuel = require('../assets/comptoir.jpg');
const bords = /** @type {const} */ (['left', 'right']);

export const ProduitsScreen = ({ utilisateur, onDeconnexion }) => {
  const {
    produits, categories, total, recherche, setRecherche, categorie, setCategorie,
    chargement, rafraichissement, chargementPlus, erreur,
    reessayer, rafraichir, chargerPlus, ajouterProduitBDD,
  } = useProduits();
  const { width, fontScale } = useWindowDimensions();
  const colonnes = width >= 350 && fontScale <= 1.3 ? 2 : 1;
  const filtreActif = recherche.trim() !== '' || categorie !== null;
  const effacerFiltres = () => {
    setRecherche('');
    setCategorie(null);
  };

  if (chargement) {
    return (
      <SafeAreaView edges={bords} style={[commun.ecran, commun.centre]}>
        <ActivityIndicator size="large" color={couleurs.encre} accessibilityLabel="Chargement du catalogue" />
      </SafeAreaView>
    );
  }

  if (erreur) {
    return (
      <SafeAreaView edges={bords} style={[commun.ecran, commun.centre]}>
        <EtatVide icone="alert-circle-outline" titre={erreur} action="Réessayer" onAction={reessayer} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={bords} style={commun.ecran}>
      <FlatList
        key={colonnes}
        data={produits}
        numColumns={colonnes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={colonnes === 2 ? styles.demiCarte : styles.cartePleine}>
            <CarteProduit produit={item} />
          </View>
        )}
        columnWrapperStyle={colonnes === 2 ? styles.rangee : undefined}
        style={commun.largeur}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <View style={styles.heroContenu}>
                <Text accessibilityRole="header" style={styles.heroTitre}>
                  {utilisateur?.prenom ? 'Bonjour, ' + utilisateur.prenom + ' !' : 'Bienvenue !'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Se déconnecter"
                  onPress={onDeconnexion}
                  style={({ pressed }) => [styles.deconnexion, pressed && commun.pression]}
                >
                  <Ionicons name="log-out-outline" size={17} color={couleurs.corail} />
                  <Text style={styles.deconnexionTexte}>Se déconnecter</Text>
                </Pressable>
              </View>
              <Image source={visuel} style={styles.heroImage} resizeMode="cover" accessible={false} />
            </View>

            <View style={styles.recherche}>
              <Ionicons aria-hidden name="search-outline" size={21} color={couleurs.encre} />
              <TextInput
                accessibilityLabel="Rechercher un produit"
                placeholder="Rechercher un produit"
                placeholderTextColor={couleurs.texteSecondaire}
                autoCorrect={false}
                returnKeyType="search"
                value={recherche}
                onChangeText={setRecherche}
                style={styles.champ}
              />
              {recherche !== '' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Effacer la recherche"
                  onPress={() => setRecherche('')}
                  style={styles.effacer}
                >
                  <Ionicons name="close-circle" size={21} color={couleurs.texteSecondaire} />
                </Pressable>
              )}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categories}
              keyboardShouldPersistTaps="handled"
            >
              {categories.map((option) => (
                <Pressable
                  key={option ?? 'toutes-les-categories'}
                  accessibilityRole="button"
                  accessibilityState={{ selected: categorie === option }}
                  onPress={() => setCategorie(option)}
                  style={({ pressed }) => [
                    styles.puce,
                    categorie === option && styles.puceActive,
                    pressed && commun.pression,
                  ]}
                >
                  <Text style={[styles.puceTexte, categorie === option && styles.puceTexteActive]}>
                    {option ?? 'Toutes'}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={styles.entete}>
              <View>
                <Text accessibilityRole="header" style={styles.titre}>Le catalogue</Text>
                <Text style={styles.compteur}>{total} {total === 1 ? 'produit' : 'produits'}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Ajouter un produit"
                onPress={ajouterProduitBDD}
                style={({ pressed }) => [styles.ajouter, pressed && commun.pression]}
              >
                <Ionicons name="add" size={19} color={couleurs.encre} />
                <Text style={styles.puceTexte}>Ajouter</Text>
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EtatVide
            icone="search-outline"
            titre={filtreActif ? 'Aucun résultat' : 'Aucun produit'}
            action={filtreActif ? 'Effacer les filtres' : undefined}
            onAction={effacerFiltres}
          />
        }
        ListFooterComponent={
          chargementPlus ? <ActivityIndicator style={styles.pied} color={couleurs.encre} /> : null
        }
        onEndReached={chargerPlus}
        onEndReachedThreshold={0.5}
        refreshing={rafraichissement}
        onRefresh={rafraichir}
      />
    </SafeAreaView>
  );
};
