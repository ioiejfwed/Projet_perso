import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { imagePour } from '../database/images';
import { couleurs } from '../theme';

export default function PhotoProduit({ image, style }) {
  const source = image ?? imagePour();
  const [imageEnErreur, setImageEnErreur] = useState(null);

  return (
    <View style={[styles.conteneur, style]}>
      {imageEnErreur === source ? (
        <Ionicons aria-hidden name="image-outline" size={26} color={couleurs.texteSecondaire} />
      ) : (
        <Image
          source={typeof source === 'string' ? { uri: source } : source}
          style={styles.image}
          resizeMode="cover"
          accessible={false}
          onError={() => setImageEnErreur(source)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    overflow: 'hidden',
    backgroundColor: couleurs.lavande,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: '100%', height: '100%' },
});
