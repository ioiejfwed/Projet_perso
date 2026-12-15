import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { usePanier } from '../context/PanierContext';
import { formaterPrix } from '../utils/formatage';
import { imagePour } from '../database/images';
import { couleurs, commun } from '../theme';
import PhotoProduit from './PhotoProduit';

export default function CarteProduit({ produit }) {
  const { ajouter, quantiteDe } = usePanier();

  const image = imagePour(produit.categorie);
  const rupture = Number(produit.stock) <= 0;
  const quantitePanier = quantiteDe(produit.id);

  const ajouterAuPanier = () => {
    const ok = ajouter({
      id: produit.id,
      nom: produit.nom,
      prix: Number(produit.prix),
      stock: Number(produit.stock),
      image,
    });
    if (!ok) Alert.alert('Stock insuffisant', 'Stock maximum atteint.');
  };

  return (
    <View style={styles.carte}>
      <PhotoProduit image={image} style={styles.image} />

      <View style={styles.infos}>
        <Text style={styles.categorie}>{produit.categorie}</Text>
        <Text style={styles.nom}>{produit.nom}</Text>
        <Text style={[styles.stock, rupture && styles.rupture]}>
          {rupture ? 'En rupture' : 'En stock : ' + produit.stock}
        </Text>

        {quantitePanier > 0 && (
          <Text style={styles.quantite} accessibilityLiveRegion="polite">
            Dans le panier : {quantitePanier}
          </Text>
        )}

        <View style={styles.bas}>
          <Text style={styles.prix}>{formaterPrix(produit.prix)}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rupture ? produit.nom + ' indisponible' : 'Ajouter ' + produit.nom + ' au panier'}
            accessibilityState={{ disabled: rupture }}
            onPress={ajouterAuPanier}
            disabled={rupture}
            style={({ pressed }) => [
              styles.bouton,
              rupture && styles.boutonDesactive,
              pressed && commun.pression,
            ]}
          >
            <Ionicons name={rupture ? 'remove' : 'add'} size={23} color={couleurs.encre} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    backgroundColor: couleurs.surface,
  },
  image: { width: '100%', maxHeight: 216, aspectRatio: 1.52 },
  infos: { flex: 1, padding: 11 },
  nom: { color: couleurs.encre, fontSize: 16, fontWeight: '700', marginTop: 3 },
  categorie: { color: couleurs.texteSecondaire, fontSize: 12, fontWeight: '600' },
  stock: { color: couleurs.succes, fontSize: 12, marginTop: 5 },
  rupture: { color: couleurs.danger },
  quantite: { color: couleurs.texteSecondaire, fontSize: 12, marginTop: 4 },
  bas: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', columnGap: 5, marginTop: 6 },
  prix: { color: couleurs.encre, fontSize: 17, fontWeight: '800', paddingVertical: 10 },
  bouton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.corail,
  },
  boutonDesactive: { backgroundColor: couleurs.lavande, opacity: 0.6 },
});
