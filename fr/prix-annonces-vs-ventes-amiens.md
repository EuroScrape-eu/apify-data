---
lang: fr
title: "Amiens : prix demandés et prix de vente, par code postal"
description: >-
  À Amiens, pour l'ancien, le prix demandé dans les annonces dépasse le prix de vente réel (DVF) de 10 % dans le 80090 à 27 % dans le 80080. Mesure du 30 novembre 2026, code postal par code postal.
---
# Amiens : les prix demandés dans les annonces face aux prix de vente réels

Deux sources publiques disent le prix d'un appartement à Amiens : les **annonces** en ligne (ce que demandent les vendeurs aujourd'hui) et la base **DVF** de l'État (ce que les acheteurs ont réellement payé, chez le notaire). Nous avons mis les deux face à face, code postal par code postal, le 30 novembre 2026, ancien contre ancien :

- **689 annonces d'appartements à vendre** lues sur Bien'ici, jusqu'à 300 par code postal, dont 4 programmes neufs écartés de la comparaison ;
- **1 361 ventes d'appartements** de la base DVF, de janvier 2025 à juin 2026, hors ventes en l'état futur d'achèvement.

Pour un autre code postal ou une autre ville : [refaire la mesure](#refaire-la-mesure) avec les deux mêmes robots, en libre accès sur Apify.

## L'écart, code postal par code postal

![Prix au m² médian des appartements anciens à Amiens par code postal : prix demandé dans les annonces et prix de vente DVF ; écart de +27 % dans le 80080 à +10 % dans le 80090](/assets/amiens-annonces-vs-ventes.png){: width="1200" height="675" loading="lazy"}

| Code postal | Prix demandé médian | Prix de vente médian (DVF) | Écart |
|---|---|---|---|
| 80000 | 2 955 €/m² (296 annonces) | 2 542 €/m² (1 048 ventes) | +16 % |
| 80080 | 1 846 €/m² (164 annonces) | 1 459 €/m² (114 ventes) | +27 % |
| 80090 | 2 449 €/m² (225 annonces) | 2 217 €/m² (199 ventes) | +10 % |

Le plus petit écart est dans le 80090 (+10 %), le plus grand dans le 80080 (+27 %). Le 80000, qui compte le plus de ventes (1 048 en dix-huit mois), est à +16 %.

Les programmes neufs pèsent peu ici : 4 annonces sur 689, écartées de la comparaison comme les ventes en VEFA.

Mesurés le même jour avec la même méthode : Paris de +2 % à +15 %, Lyon de +1 % à +16 %, Marseille de +4 % à +56 % et Toulouse de +12 % à +39 %. Les mêmes mesures : [Paris](prix-annonces-vs-ventes-paris.md), [Lyon](prix-annonces-vs-ventes-lyon.md), [Marseille](prix-annonces-vs-ventes-marseille.md), [Toulouse](prix-annonces-vs-ventes-toulouse.md), [Nice](prix-annonces-vs-ventes-nice.md) et [Nantes](prix-annonces-vs-ventes-nantes.md) ; [le classement des 23 villes](prix-annonces-vs-ventes.md).

Cet écart ne mesure pas que la marge de négociation. Il mêle aussi :

- les biens trop chers qui restent en ligne et ne se vendent pas ;
- la composition : taille, étage et état ne sont pas les mêmes dans les annonces et dans les ventes ;
- le temps : des ventes de 2025 et du premier semestre 2026 face à des annonces de fin novembre 2026 ;
- la taille des échantillons : 114 ventes et 164 annonces anciennes seulement dans le 80080.

## Un mois plus tard, le 30 décembre 2026

Même lecture, un mois après : 692 annonces, dont 9 programmes neufs écartés, face aux mêmes ventes DVF. Les annonces lues sont les plus récentes, 300 au plus par zone : ce ne sont pas toutes les mêmes qu'en novembre, et une différence de quelques points entre les deux dates ne prouve ni une hausse ni une baisse.

| Code postal | Écart le 30 novembre | Écart le 30 décembre | Prix demandé médian le 30 décembre |
|---|---|---|---|
| 80000 | +16 % | +16 % | 2 949 €/m² (291 annonces) |
| 80080 | +27 % | +27 % | 1 859 €/m² (170 annonces) |
| 80090 | +10 % | +10 % | 2 448 €/m² (222 annonces) |

## Ce que disent aussi les annonces

- **Étiquette énergie** : sur les 642 annonces qui affichent une classe, 44 sont classées F ou G (6,9 %) et 50 A ou B (7,8 %).
- **Baisses de prix** : 32 annonces affichent une baisse par rapport à leur premier prix.
- **Travaux** : 8 annonces signalent des travaux à prévoir.

## Refaire la mesure, pour Amiens ou une autre ville {#refaire-la-mesure}

- **Les ventes réelles** : la page [prix immobilier à Amiens](/fr/prix-immobilier-villes/amiens) donne les médianes DVF de la ville, et le robot [DVF Scraper France](https://apify.com/euroscrape/france-property-prices?fpr=53ztcw) rend chaque vente (prix, date, surface, adresse, étiquette énergie) avec les médianes de chaque commune, arrondissement ou code postal ; `"newBuild": "exclude"` écarte les ventes en VEFA. 0,0005 $ par vente, les 20 premières offertes à chaque exécution. Le guide : [prix immobilier, les ventes réelles](/fr/prix-immobilier).
- **Les prix demandés** : le robot [Bien'ici Scraper](https://apify.com/euroscrape/bienici-scraper?fpr=53ztcw) rend les annonces d'une ville, d'un arrondissement ou d'un code postal (prix, surface, prix au m², pièces, étiquette énergie, baisse de prix, programme neuf ou non, coordonnées) et donne le prix médian au m² de chaque recherche ; programmé avec un nom de suivi, il ne rend que les nouvelles annonces et les baisses de prix. 1 $ les 1 000 annonces, les 100 premières offertes une fois par compte Apify.

Les 102 zones des 23 villes en CSV (médianes, effectifs, neuf, étiquettes énergie) : [Kaggle](https://www.kaggle.com/datasets/euroscrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11) et [Hugging Face](https://huggingface.co/datasets/EuroScrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11).

Exemples de saisie :

```json
{ "locations": ["80000", "80080"], "transaction": "buy", "propertyTypes": ["flat"], "maxItemsPerSearch": 300 }
```

```json
{ "locations": ["80000", "80080"], "propertyTypes": ["apartment"], "years": [2025, 2026], "newBuild": "exclude", "includeSummary": true }
```

## Questions fréquentes

**Pourquoi le prix au m² d'une annonce est-il plus haut que celui des ventes ?**
Parce qu'une annonce est un prix de départ : une partie se négocie, une partie ne se vend jamais à ce prix. La base DVF, elle, ne contient que des ventes conclues.

**Pourquoi écarter le neuf ?**
Un appartement neuf se vend plus cher au m² qu'un ancien, et les programmes neufs sont nombreux dans certaines annonces (177 sur 300 dans le 7e arrondissement de Lyon) alors qu'ils pèsent peu dans les ventes DVF. Les garder ferait passer l'écart entre neuf et ancien pour une marge de négociation.

**Les annonces donnent-elles le nom des vendeurs ?**
Non. Les robots rendent l'annonce, son prix et l'agence qui la publie ; jamais l'identité d'un particulier.

**À quelle fréquence la base DVF est-elle mise à jour ?**
Deux fois par an, en avril et en octobre, avec quelques mois de retard sur les ventes ; les annonces, elles, se lisent en direct.

**Quel est le rendement locatif brut à Amiens ?**
Environ 6,3 % brut : un loyer d'annonce de 13,40 € le m² par mois (carte des loyers 2025) pour un prix médian de 2 555 € le m² (statistiques DVF 2024-2025). Les autres communes du département : [rendement locatif brut, Somme (80)](/fr/rendement-locatif/80-somme).

*Sources : annonces Bien'ici lues le 30 novembre 2026 (appartements à vendre, jusqu'à 300 par code postal) ; DVF (demandes de valeurs foncières), DGFiP, Licence Ouverte 2.0, ventes d'appartements de janvier 2025 à juin 2026. Sans lien avec Bien'ici.*

<sub>Les liens vers apify.com portent le code d'affiliation Apify d'EuroScrape : si vous prenez un abonnement Apify payant, Apify peut verser une commission à EuroScrape, sans surcoût pour vous.</sub>
