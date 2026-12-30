---
lang: fr
title: "Nice : prix demandés et prix de vente, par code postal"
description: >-
  À Nice, pour l'ancien, le prix demandé dans les annonces dépasse le prix de vente réel (DVF) de 20 % dans le 06000 à 30 % dans le 06100. Mesure du 30 novembre 2026, code postal par code postal.
---
# Nice : les prix demandés dans les annonces face aux prix de vente réels

Deux sources publiques disent le prix d'un appartement à Nice : les **annonces** en ligne (ce que demandent les vendeurs aujourd'hui) et la base **DVF** de l'État (ce que les acheteurs ont réellement payé, chez le notaire). Nous avons mis les deux face à face, code postal par code postal, le 30 novembre 2026, ancien contre ancien :

- **1 200 annonces d'appartements à vendre** lues sur Bien'ici, jusqu'à 300 par code postal, dont 149 programmes neufs écartés de la comparaison ;
- **11 417 ventes d'appartements** de la base DVF, de janvier 2025 à juin 2026, hors ventes en l'état futur d'achèvement.

Pour un autre code postal ou une autre ville : [refaire la mesure](#refaire-la-mesure) avec les deux mêmes robots, en libre accès sur Apify.

## L'écart, code postal par code postal

![Prix au m² médian des appartements anciens à Nice par code postal : prix demandé dans les annonces et prix de vente DVF ; écart de +30 % dans le 06100 à +20 % dans le 06000](/assets/nice-annonces-vs-ventes.png){: width="1200" height="675" loading="lazy"}

| Code postal | Prix demandé médian | Prix de vente médian (DVF) | Écart |
|---|---|---|---|
| 06000 | 6 266 €/m² (226 annonces) | 5 240 €/m² (4 478 ventes) | +20 % |
| 06100 | 5 625 €/m² (271 annonces) | 4 329 €/m² (2 324 ventes) | +30 % |
| 06200 | 6 051 €/m² (265 annonces) | 4 824 €/m² (2 200 ventes) | +25 % |
| 06300 | 6 375 €/m² (289 annonces) | 5 053 €/m² (2 415 ventes) | +26 % |

Le 06000, qui compte le plus de ventes (4 478 en dix-huit mois), a le plus petit écart (+20 %) ; le plus grand est dans le 06100 (+30 %).

Mesurés le même jour avec la même méthode : Paris de +2 % à +15 %, Lyon de +1 % à +16 %, Marseille de +4 % à +56 % et Toulouse de +12 % à +39 %. Les mêmes mesures : [Paris](prix-annonces-vs-ventes-paris.md), [Lyon](prix-annonces-vs-ventes-lyon.md), [Marseille](prix-annonces-vs-ventes-marseille.md), [Toulouse](prix-annonces-vs-ventes-toulouse.md), [Nantes](prix-annonces-vs-ventes-nantes.md) et [Montpellier](prix-annonces-vs-ventes-montpellier.md) ; [le classement des 23 villes](prix-annonces-vs-ventes.md).

Cet écart ne mesure pas que la marge de négociation. Il mêle aussi :

- les biens trop chers qui restent en ligne et ne se vendent pas ;
- la composition : taille, étage et état ne sont pas les mêmes dans les annonces et dans les ventes ;
- le temps : des ventes de 2025 et du premier semestre 2026 face à des annonces de fin novembre 2026 ;
- la taille des échantillons, large ici : au moins 2 200 ventes et 226 annonces anciennes par code postal.

## Un mois plus tard, le 30 décembre 2026

Même lecture, un mois après : 1 200 annonces, dont 94 programmes neufs écartés, face aux mêmes ventes DVF. Les annonces lues sont les plus récentes, 300 au plus par zone : ce ne sont pas toutes les mêmes qu'en novembre, et une différence de quelques points entre les deux dates ne prouve ni une hausse ni une baisse.

| Code postal | Écart le 30 novembre | Écart le 30 décembre | Prix demandé médian le 30 décembre |
|---|---|---|---|
| 06000 | +20 % | +17 % | 6 124 €/m² (253 annonces) |
| 06100 | +30 % | +32 % | 5 701 €/m² (292 annonces) |
| 06200 | +25 % | +29 % | 6 220 €/m² (265 annonces) |
| 06300 | +26 % | +36 % | 6 868 €/m² (296 annonces) |

## Le piège du neuf

149 des 1 200 annonces lues sont des programmes neufs (12 %), dont 74 sur 300 dans le 06000. Si on les garde, l'écart y paraît de +26 % au lieu de +20 %. Le tableau compare donc les annonces hors programmes neufs aux ventes hors VEFA.

## Ce que disent aussi les annonces

- **Étiquette énergie** : sur les 987 annonces qui affichent une classe, 23 sont classées F ou G (2,3 %) et 263 A ou B (26,6 %).
- **Baisses de prix** : 45 annonces affichent une baisse par rapport à leur premier prix.
- **Travaux** : 111 annonces signalent des travaux à prévoir.

## Refaire la mesure, pour Nice ou une autre ville {#refaire-la-mesure}

- **Les ventes réelles** : la page [prix immobilier à Nice](/fr/prix-immobilier-villes/nice) donne les médianes DVF de la ville, et le robot [DVF Scraper France](https://apify.com/euroscrape/france-property-prices?fpr=53ztcw) rend chaque vente (prix, date, surface, adresse, étiquette énergie) avec les médianes de chaque commune, arrondissement ou code postal ; `"newBuild": "exclude"` écarte les ventes en VEFA. 0,0005 $ par vente, les 20 premières offertes à chaque exécution. Le guide : [prix immobilier, les ventes réelles](/fr/prix-immobilier).
- **Les prix demandés** : le robot [Bien'ici Scraper](https://apify.com/euroscrape/bienici-scraper?fpr=53ztcw) rend les annonces d'une ville, d'un arrondissement ou d'un code postal (prix, surface, prix au m², pièces, étiquette énergie, baisse de prix, programme neuf ou non, coordonnées) et donne le prix médian au m² de chaque recherche ; programmé avec un nom de suivi, il ne rend que les nouvelles annonces et les baisses de prix. 1 $ les 1 000 annonces, les 100 premières offertes une fois par compte Apify.

Les 102 zones des 23 villes en CSV (médianes, effectifs, neuf, étiquettes énergie) : [Kaggle](https://www.kaggle.com/datasets/euroscrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11) et [Hugging Face](https://huggingface.co/datasets/EuroScrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11).

Exemples de saisie :

```json
{ "locations": ["06000", "06100"], "transaction": "buy", "propertyTypes": ["flat"], "maxItemsPerSearch": 300 }
```

```json
{ "locations": ["06000", "06100"], "propertyTypes": ["apartment"], "years": [2025, 2026], "newBuild": "exclude", "includeSummary": true }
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

**Quel est le rendement locatif brut à Nice ?**
Environ 5,1 % brut : un loyer d'annonce de 20,43 € le m² par mois (carte des loyers 2025) pour un prix médian de 4 782 € le m² (statistiques DVF 2024-2025). Les autres communes du département : [rendement locatif brut, Alpes-Maritimes (06)](/fr/rendement-locatif/06-alpes-maritimes).

*Sources : annonces Bien'ici lues le 30 novembre 2026 (appartements à vendre, jusqu'à 300 par code postal) ; DVF (demandes de valeurs foncières), DGFiP, Licence Ouverte 2.0, ventes d'appartements de janvier 2025 à juin 2026. Sans lien avec Bien'ici.*

<sub>Les liens vers apify.com portent le code d'affiliation Apify d'EuroScrape : si vous prenez un abonnement Apify payant, Apify peut verser une commission à EuroScrape, sans surcoût pour vous.</sub>
