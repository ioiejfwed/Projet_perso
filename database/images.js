const imagesParCategorie = new Map([
  ['Maison', require('../assets/maison.jpg')],
  ['Informatique', require('../assets/informatique.jpg')],
  ['Sport', require('../assets/sport.jpg')],
  ['Livres', require('../assets/livres.jpg')],
]);

const imageParDefaut = require('../assets/comptoir.jpg');

export const imagePour = (categorie) => imagesParCategorie.get(categorie) ?? imageParDefaut;
