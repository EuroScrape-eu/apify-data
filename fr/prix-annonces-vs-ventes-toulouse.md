---
lang: fr
title: "Toulouse : prix demandés et prix de vente, par code postal"
description: >-
  À Toulouse, pour l'ancien, le prix demandé dans les annonces dépasse le prix de vente réel (DVF) de 12 % dans le 31000 à 39 % dans le 31100. Mesure du 30 novembre 2026, code postal par code postal.
---
# Toulouse : les prix demandés dans les annonces face aux prix de vente réels

Deux sources publiques disent le prix d'un appartement à Toulouse : les **annonces** en ligne (ce que demandent les vendeurs aujourd'hui) et la base **DVF** de l'État (ce que les acheteurs ont réellement payé, chez le notaire). Nous avons mis les deux face à face, code postal par code postal, le 30 novembre 2026, ancien contre ancien :

- **1 653 annonces d'appartements à vendre** lues sur Bien'ici, jusqu'à 300 par code postal, dont 87 programmes neufs écartés de la comparaison ;
- **10 457 ventes d'appartements** de la base DVF, de janvier 2025 à juin 2026, hors ventes en l'état futur d'achèvement.

Pour un autre code postal ou une autre ville : [refaire la mesure](#refaire-la-mesure) avec les deux mêmes robots, en libre accès sur Apify.

## L'écart, code postal par code postal

![Prix au m² médian des appartements anciens à Toulouse par code postal : prix demandé dans les annonces et prix de vente DVF ; écart de +39 % dans le 31100 à +12 % dans le 31000](/assets/toulouse-annonces-vs-ventes.png){: width="1200" height="675" loading="lazy"}

| Code postal | Prix demandé médian | Prix de vente médian (DVF) | Écart |
|---|---|---|---|
| 31000 | 5 136 €/m² (269 annonces) | 4 587 €/m² (1 960 ventes) | +12 % |
| 31100 | 3 034 €/m² (149 annonces) | 2 183 €/m² (899 ventes) | +39 % |
| 31200 | 3 150 €/m² (279 annonces) | 2 696 €/m² (2 429 ventes) | +17 % |
| 31300 | 4 347 €/m² (290 annonces) | 3 447 €/m² (1 541 ventes) | +26 % |
| 31400 | 4 283 €/m² (285 annonces) | 3 566 €/m² (2 027 ventes) | +20 % |
| 31500 | 4 345 €/m² (294 annonces) | 3 154 €/m² (1 601 ventes) | +38 % |

Le plus petit écart est dans le 31000 (+12 %), le plus grand dans le 31100 (+39 %). Le 31200, qui compte le plus de ventes (2 429 en dix-huit mois), est à +17 %.

Les programmes neufs pèsent peu ici : 87 annonces sur 1 653, écartées de la comparaison comme les ventes en VEFA.

Mesurés le même jour avec la même méthode : Paris de +2 % à +15 %, Lyon de +1 % à +16 %, Marseille de +4 % à +56 % et Nice de +20 % à +30 %. Les mêmes mesures : [Paris](prix-annonces-vs-ventes-paris.md), [Lyon](prix-annonces-vs-ventes-lyon.md), [Marseille](prix-annonces-vs-ventes-marseille.md), [Nice](prix-annonces-vs-ventes-nice.md), [Nantes](prix-annonces-vs-ventes-nantes.md) et [Montpellier](prix-annonces-vs-ventes-montpellier.md) ; [le classement des 23 villes](prix-annonces-vs-ventes.md).

Cet écart ne mesure pas que la marge de négociation. Il mêle aussi :

- les biens trop chers qui restent en ligne et ne se vendent pas ;
- la composition : taille, étage et état ne sont pas les mêmes dans les annonces et dans les ventes ;
- le temps : des ventes de 2025 et du premier semestre 2026 face à des annonces de fin novembre 2026 ;
- la taille des échantillons : 899 ventes et 149 annonces anciennes seulement dans le 31100.

## Un mois plus tard, le 30 décembre 2026

Même lecture, un mois après : 1 650 annonces, dont 94 programmes neufs écartés, face aux mêmes ventes DVF. Les annonces lues sont les plus récentes, 300 au plus par zone : ce ne sont pas toutes les mêmes qu'en novembre, et une différence de quelques points entre les deux dates ne prouve ni une hausse ni une baisse.

| Code postal | Écart le 30 novembre | Écart le 30 décembre | Prix demandé médian le 30 décembre |
|---|---|---|---|
| 31000 | +12 % | +9 % | 5 019 €/m² (264 annonces) |
| 31100 | +39 % | +37 % | 2 985 €/m² (146 annonces) |
| 31200 | +17 % | +13 % | 3 047 €/m² (273 annonces) |
| 31300 | +26 % | +27 % | 4 372 €/m² (286 annonces) |
| 31400 | +20 % | +24 % | 4 436 €/m² (290 annonces) |
| 31500 | +38 % | +51 % | 4 768 €/m² (297 annonces) |

## Ce que disent aussi les annonces

- **Étiquette énergie** : sur les 1 099 annonces qui affichent une classe, 26 sont classées F ou G (2,4 %) et 176 A ou B (16,0 %).
- **Baisses de prix** : 30 annonces affichent une baisse par rapport à leur premier prix.
- **Travaux** : 21 annonces signalent des travaux à prévoir.

## Refaire la mesure, pour Toulouse ou une autre ville {#refaire-la-mesure}

- **Les ventes réelles** : la page [prix immobilier à Toulouse](/fr/prix-immobilier-villes/toulouse) donne les médianes DVF de la ville, et le robot [DVF Scraper France](https://apify.com/euroscrape/france-property-prices?fpr=53ztcw) rend chaque vente (prix, date, surface, adresse, étiquette énergie) avec les médianes de chaque commune, arrondissement ou code postal ; `"newBuild": "exclude"` écarte les ventes en VEFA. 0,0005 $ par vente, les 20 premières offertes à chaque exécution. Le guide : [prix immobilier, les ventes réelles](/fr/prix-immobilier).
- **Les prix demandés** : le robot [Bien'ici Scraper](https://apify.com/euroscrape/bienici-scraper?fpr=53ztcw) rend les annonces d'une ville, d'un arrondissement ou d'un code postal (prix, surface, prix au m², pièces, étiquette énergie, baisse de prix, programme neuf ou non, coordonnées) et donne le prix médian au m² de chaque recherche ; programmé avec un nom de suivi, il ne rend que les nouvelles annonces et les baisses de prix. 1 $ les 1 000 annonces, les 100 premières offertes une fois par compte Apify.

Les 102 zones des 23 villes en CSV (médianes, effectifs, neuf, étiquettes énergie) : [Kaggle](https://www.kaggle.com/datasets/euroscrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11) et [Hugging Face](https://huggingface.co/datasets/EuroScrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11).

Exemples de saisie :

```json
{ "locations": ["31000", "31100"], "transaction": "buy", "propertyTypes": ["flat"], "maxItemsPerSearch": 300 }
```

```json
{ "locations": ["31000", "31100"], "propertyTypes": ["apartment"], "years": [2025, 2026], "newBuild": "exclude", "includeSummary": true }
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

**Quel est le rendement locatif brut à Toulouse ?**
Environ 5,2 % brut : un loyer d'annonce de 13,98 € le m² par mois (carte des loyers 2025) pour un prix médian de 3 250 € le m² (statistiques DVF 2024-2025). Les autres communes du département : [rendement locatif brut, Haute-Garonne (31)](/fr/rendement-locatif/31-haute-garonne).

*Sources : annonces Bien'ici lues le 30 novembre 2026 (appartements à vendre, jusqu'à 300 par code postal) ; DVF (demandes de valeurs foncières), DGFiP, Licence Ouverte 2.0, ventes d'appartements de janvier 2025 à juin 2026. Sans lien avec Bien'ici.*

<sub>Les liens vers apify.com portent le code d'affiliation Apify d'EuroScrape : si vous prenez un abonnement Apify payant, Apify peut verser une commission à EuroScrape, sans surcoût pour vous.</sub>
