---
lang: fr
title: "Liste des entreprises en liquidation judiciaire, chaque semaine"
description: >-
  1 779 annonces de liquidation judiciaire au BODACC en 7 jours. Comment obtenir la liste des entreprises en liquidation d'un département ou d'un secteur, gratuitement ou en fichier.
---
# Liste des entreprises en liquidation judiciaire : par département, par secteur, chaque semaine

Chaque jugement qui ouvre une liquidation judiciaire est publié au **BODACC**, le bulletin officiel des annonces civiles et commerciales. C'est public et gratuit. Du 6 au 13 novembre 2026, le BODACC a publié **1 779 annonces d'ouverture ou de conversion en liquidation judiciaire**, dont 1 534 concernent des sociétés (les autres, des entrepreneurs individuels). Compté le 13 novembre 2026 dans les données ouvertes du BODACC.

Qui cherche ces listes : repreneurs de fonds de commerce, acheteurs de matériel et de stocks, concurrents qui veulent reprendre une clientèle, fournisseurs qui doivent déclarer leur créance, cabinets qui suivent leurs clients.

## Gratuit : la liste de la semaine dans votre département

L'outil [entreprises en liquidation cette semaine](/fr/outils/liquidations-semaine) lit le BODACC en direct depuis votre navigateur. Vous choisissez un département, la procédure (liquidation, redressement, sauvegarde) et la période (7 à 30 jours) ; il affiche chaque entreprise avec sa commune, la date de parution et le lien vers l'annonce officielle, et propose un CSV des sociétés. Mesure du 13 novembre 2026 sur 7 jours : 118 entreprises à Paris, 44 dans les Bouches-du-Rhône.

Les entrepreneurs individuels sont des personnes : leur nom n'est pas affiché.

## Par secteur : les sociétés d'une activité en procédure collective

Le BODACC ne dit pas l'activité d'une société en liquidation. Pour une liste par secteur (restaurants, BTP, commerce…), il faut croiser avec le registre des entreprises : c'est ce que fait le [French Companies Scraper](https://apify.com/euroscrape/france-companies) avec `"proceedingsFilter": "only"`, qui ne garde que les sociétés sous sauvegarde, redressement ou liquidation, avec la date et le tribunal du dernier jugement :

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["13"],
  "legalProceedings": true,
  "proceedingsFilter": "only",
  "maxItems": 200
}
```

0,004 $ par société, sans abonnement ; les 50 premières sont offertes, une fois par compte Apify. Avec un « Monitor name » et une planification, chaque passage ne rend plus que les nouvelles procédures.

## Les chiffres, département par département

Liquidations et redressements des 30 derniers jours et mois par mois sur un an : [liquidations judiciaires par département](/fr/liquidations/). Les mêmes comptes en fichier CSV : [jeu de données sur Hugging Face](https://huggingface.co/datasets/EuroScrape/france-insolvencies-by-department-2026-11).

## Questions fréquentes

**Une entreprise en liquidation peut-elle encore être « active » ?**
Oui. Elle reste active dans le répertoire SIRENE jusqu'à sa radiation, souvent des mois après le jugement. Le 13 novembre 2026, sur 3 sociétés mises en liquidation dans la semaine, 2 l'étaient encore. Pour vérifier une liste : [contrôle de SIREN en masse](/fr/outils/verifier-siren).

**Comment racheter des actifs d'une entreprise en liquidation ?**
Le liquidateur judiciaire désigné dans le jugement vend les actifs (fonds, matériel, stock), souvent par appel d'offres ou aux enchères. L'annonce du BODACC indique le tribunal ; le liquidateur se trouve dans le jugement ou auprès du greffe.

**Ces données sont-elles libres ?**
Oui : le BODACC est publié en données ouvertes par la DILA, sous Licence Ouverte 2.0. Les noms des entrepreneurs individuels et des dirigeants sont des données personnelles : utilisez-les dans le respect du RGPD.
