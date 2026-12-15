import { View, Text, FlatList, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Bouton, EtatVide } from '../components/Interface';
import PhotoProduit from '../components/PhotoProduit';
import { usePanier } from '../context/PanierContext';
import { formaterPrix } from '../utils/formatage';
import { couleurs, commun } from '../theme';
import styles from './PanierCartStyles';

export default function PanierCart() {
  const navigation = useNavigation();
  const onRetour = () => navigation.navigate('Accueil');

  const { articles, incrementer, diminuer, supprimer, vider, nombreArticles, total } = usePanier();

  const augmenter = (id) => {
    if (!incrementer(id)) Alert.alert('Stock insuffisant', 'Stock maximum atteint.');
  };

  const viderPanier = () => {
    Alert.alert('Vider le panier', 'Voulez-vous supprimer tous les articles ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Vider', style: 'destructive', onPress: vider },
    ]);
  };

  const validerCommande = () => {
    Alert.alert('Confirmation', 'Confirmer votre commande de ' + formaterPrix(total) + ' ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Confirmer',
        onPress: () => {
          vider();
          Alert.alert('Commande validée', 'Votre commande a été validée avec succès !');
        },
      },
    ]);
  };

  const renderArticle = ({ item }) => (
    <View style={styles.carte}>
      <PhotoProduit image={item.image} style={styles.image} />

      <View style={styles.informations}>
        <View style={styles.ligneArticle}>
          <View style={styles.libelle}>
            <Text style={styles.nom}>{item.nom}</Text>
            <Text style={styles.prix}>{formaterPrix(item.prix)} / unité</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={'Supprimer ' + item.nom}
            onPress={() => supprimer(item.id)}
            style={({ pressed }) => [styles.supprimer, pressed && commun.pression]}
          >
            <Ionicons name="trash-outline" size={19} color={couleurs.danger} />
          </Pressable>
        </View>

        <View style={styles.commandes}>
          <View style={styles.controleQuantite}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={'Diminuer la quantité de ' + item.nom}
              style={({ pressed }) => [styles.boutonQuantite, pressed && commun.pression]}
              onPress={() => diminuer(item.id)}
            >
              <Ionicons name="remove" size={18} color={couleurs.encre} />
            </Pressable>
            <Text accessibilityLabel={'Quantité ' + item.quantite} style={styles.quantite}>
              {item.quantite}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={'Augmenter la quantité de ' + item.nom}
              style={({ pressed }) => [styles.boutonQuantite, pressed && commun.pression]}
              onPress={() => augmenter(item.id)}
            >
              <Ionicons name="add" size={18} color={couleurs.encre} />
            </Pressable>
          </View>
          <Text style={styles.sousTotal} accessibilityLabel={'Sous-total ' + formaterPrix(item.prix * item.quantite)}>
            {formaterPrix(item.prix * item.quantite)}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={['left', 'right']} style={commun.ecran}>
      <View style={[commun.largeur, styles.ecranContenu]}>
        <View style={styles.entete}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retour au catalogue"
            onPress={onRetour}
            style={({ pressed }) => [styles.retour, pressed && commun.pression]}
          >
            <Ionicons name="arrow-back-outline" size={18} color={couleurs.encre} />
            <Text style={styles.retourTexte}>Catalogue</Text>
          </Pressable>
          <Text accessibilityRole="header" style={styles.titre}>Mon panier</Text>
          <View style={styles.ligneEntete}>
            <Text style={styles.nombre}>{nombreArticles} {nombreArticles === 1 ? 'article' : 'articles'}</Text>
            {articles.length > 0 && (
              <Pressable
                accessibilityRole="button"
                onPress={viderPanier}
                style={({ pressed }) => [styles.vider, pressed && commun.pression]}
              >
                <Text style={styles.viderTexte}>Vider le panier</Text>
              </Pressable>
            )}
          </View>
        </View>

        <FlatList
          data={articles}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderArticle}
          contentContainerStyle={[styles.liste, articles.length === 0 && styles.listeVide]}
          ListEmptyComponent={
            <EtatVide
              icone="bag-handle-outline"
              titre="Votre panier est vide"
              description="Ajoutez des produits depuis le catalogue."
              action="Voir les produits"
              onAction={onRetour}
            />
          }
        />

        {articles.length > 0 && (
          <View style={styles.resume}>
            <View style={styles.ligneTotal}>
              <Text style={styles.labelTotal}>Total à payer</Text>
              <Text style={styles.total}>{formaterPrix(total)}</Text>
            </View>
            <Bouton onPress={validerCommande} variante="accent" icone="checkmark-outline">
              Valider la commande
            </Bouton>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
