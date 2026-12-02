# Calculateur de débit IPTV

Petit outil web gratuit qui répond à une question simple : **quel débit Internet faut-il pour regarder l'IPTV sans coupure**, en HD, Full HD ou 4K, sur un ou plusieurs écrans en même temps ?

**Essayer en ligne :** https://chocham123-wq.github.io/calculateur-debit-iptv/

## Comment ça marche

Chaque écran qui lit un flux consomme sa propre bande passante. Le calculateur multiplie le débit d'un flux par le nombre d'écrans, puis ajoute 30 % de marge pour les autres usages du foyer.

| Qualité | Débit par flux | 2 écrans | 4 écrans |
|---|---|---|---|
| HD (720p) | 5 Mbit/s | 10 Mbit/s | 20 Mbit/s |
| Full HD (1080p) | 8 Mbit/s | 16 Mbit/s | 32 Mbit/s |
| 4K Ultra HD | 25 Mbit/s | 50 Mbit/s | 100 Mbit/s |

Si vous entrez votre débit mesuré, l'outil indique s'il suffit, s'il est juste ou s'il est insuffisant.

## Pourquoi l'image coupe alors que le débit est bon

- Le test a été fait sur le téléphone, pas sur la TV : le Wi-Fi de la TV est souvent bien plus lent.
- La TV est en Wi-Fi 2,4 GHz : passez en Ethernet ou en Wi-Fi 5 GHz, surtout pour la 4K.
- Les coupures arrivent surtout le soir : les serveurs du fournisseur saturent aux heures de pointe.

Le guide [IPTV qui ne fonctionne plus](https://frenchiptvpremium.com/iptv-ne-fonctionne-plus/) détaille le diagnostic étape par étape.

## Utilisation

Aucune dépendance. Ouvrez `index.html` dans un navigateur, ou importez la logique dans Node :

```js
const { debitConseille } = require('./calculateur.js');
debitConseille(25, 2); // 4K sur 2 écrans → 65 Mbit/s
```

## Fichiers

- `index.html` : la page de l'outil (servie par GitHub Pages)
- `calculateur.js` : la logique de calcul, utilisable dans le navigateur et dans Node
- `LICENSE` : licence MIT

## À propos

Outil maintenu par [French IPTV Premium](https://frenchiptvpremium.com/). Les contributions et suggestions sont bienvenues via les issues.
