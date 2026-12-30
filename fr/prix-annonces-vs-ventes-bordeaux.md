---
lang: fr
title: "Bordeaux : prix demandés et prix de vente, par code postal"
description: >-
  À Bordeaux, pour l'ancien, le prix demandé dans les annonces dépasse le prix de vente réel (DVF) de 6 % dans le 33300 (nord) à 21 % dans le 33100 (rive droite). Mesure du 30 novembre 2026, code postal par code postal.
---
# Bordeaux : les prix demandés dans les annonces face aux prix de vente réels

Deux sources publiques disent le prix d'un appartement à Bordeaux : les **annonces** en ligne (ce que demandent les vendeurs aujourd'hui) et la base **DVF** de l'État (ce que les acheteurs ont réellement payé, chez le notaire). Nous avons mis les deux face à face, code postal par code postal, le 30 novembre 2026, ancien contre ancien :

- **1 371 annonces d'appartements à vendre** lues sur Bien'ici, jusqu'à 300 par code postal, dont 36 programmes neufs écartés de la comparaison ;
- **5 494 ventes d'appartements** de la base DVF, de janvier 2025 à juin 2026, hors ventes en l'état futur d'achèvement.

Pour un autre code postal ou une autre ville : [refaire la mesure](#refaire-la-mesure) avec les deux mêmes robots, en libre accès sur Apify.

## L'écart, code postal par code postal

![Prix au m² médian des appartements anciens à Bordeaux par code postal : prix demandé dans les annonces et prix de vente DVF ; écart de +21 % dans le 33100 (rive droite) à +6 % dans le 33300 (nord)](/assets/bordeaux-annonces-vs-ventes.png){: width="1200" height="675" loading="lazy"}

| Code postal | Prix demandé médian | Prix de vente médian (DVF) | Écart |
|---|---|---|---|
| 33000 (centre) | 4 914 €/m² (295 annonces) | 4 493 €/m² (2 618 ventes) | +9 % |
| 33100 (rive droite) | 4 913 €/m² (283 annonces) | 4 058 €/m² (257 ventes) | +21 % |
| 33200 (Caudéran) | 4 000 €/m² (183 annonces) | 3 593 €/m² (799 ventes) | +11 % |
| 33300 (nord) | 4 084 €/m² (279 annonces) | 3 863 €/m² (942 ventes) | +6 % |
| 33800 (sud) | 4 474 €/m² (295 annonces) | 3 898 €/m² (878 ventes) | +15 % |

Sur la rive droite (33100), le prix demandé dépasse d'un cinquième le prix payé ; dans le nord de la ville (33300), l'écart tombe à 6 %. Le centre (33000) reste le plus cher à la vente (4 493 €/m²), mais à l'annonce, la rive droite (4 913 €/m²) demande autant que le centre (4 914 €/m²).

Les programmes neufs pèsent peu ici : 36 annonces sur 1 371, écartées de la comparaison comme les ventes en VEFA.

C'est plus qu'à Paris (de +2 % à +15 %) et qu'à Lyon (de +1 % à +16 %), mesurés le même jour avec la même méthode. Les mêmes mesures : [Paris](prix-annonces-vs-ventes-paris.md), [Lyon](prix-annonces-vs-ventes-lyon.md), [Marseille](prix-annonces-vs-ventes-marseille.md), [Toulouse](prix-annonces-vs-ventes-toulouse.md), [Nice](prix-annonces-vs-ventes-nice.md) et [Nantes](prix-annonces-vs-ventes-nantes.md) ; [le classement des 23 villes](prix-annonces-vs-ventes.md).

Cet écart ne mesure pas que la marge de négociation. Il mêle aussi :

- les biens trop chers qui restent en ligne et ne se vendent pas ;
- la composition : taille, étage et état ne sont pas les mêmes dans les annonces et dans les ventes ;
- le temps : des ventes de 2025 et du premier semestre 2026 face à des annonces de fin novembre 2026 ;
- la taille des échantillons : 257 ventes seulement dans le 33100 sur dix-huit mois.

## Un mois plus tard, le 30 décembre 2026

Même lecture, un mois après : 1 299 annonces, dont 23 programmes neufs écartés, face aux mêmes ventes DVF. Les annonces lues sont les plus récentes, 300 au plus par zone : ce ne sont pas toutes les mêmes qu'en novembre, et une différence de quelques points entre les deux dates ne prouve ni une hausse ni une baisse.

| Code postal | Écart le 30 novembre | Écart le 30 décembre | Prix demandé médian le 30 décembre |
|---|---|---|---|
| 33000 (centre) | +9 % | +16 % | 5 208 €/m² (296 annonces) |
| 33100 (rive droite) | +21 % | +20 % | 4 880 €/m² (289 annonces) |
| 33200 (Caudéran) | +11 % | +16 % | 4 184 €/m² (165 annonces) |
| 33300 (nord) | +6 % | +6 % | 4 085 €/m² (228 annonces) |
| 33800 (sud) | +15 % | +16 % | 4 508 €/m² (298 annonces) |

## Ce que disent aussi les annonces

- **Étiquette énergie** : sur les 759 annonces qui affichent une classe, 25 sont classées F ou G (3,3 %) et 148 A ou B (19,5 %) ; dans le 33300, un tiers des annonces notées sont A ou B (76 sur 226).
- **Baisses de prix** : 31 annonces affichent une baisse par rapport à leur premier prix.
- **Travaux** : 13 annonces signalent des travaux à prévoir.

## Refaire la mesure, pour Bordeaux ou une autre ville {#refaire-la-mesure}

- **Les ventes réelles** : la page [prix immobilier à Bordeaux](/fr/prix-immobilier-villes/bordeaux) donne les médianes DVF de la ville, et le robot [DVF Scraper France](https://apify.com/euroscrape/france-property-prices?fpr=53ztcw) rend chaque vente (prix, date, surface, adresse, étiquette énergie) avec les médianes de chaque commune, arrondissement ou code postal ; `"newBuild": "exclude"` écarte les ventes en VEFA. 0,0005 $ par vente, les 20 premières offertes à chaque exécution. Le guide : [prix immobilier, les ventes réelles](/fr/prix-immobilier).
- **Les prix demandés** : le robot [Bien'ici Scraper](https://apify.com/euroscrape/bienici-scraper?fpr=53ztcw) rend les annonces d'une ville, d'un arrondissement ou d'un code postal (prix, surface, prix au m², pièces, étiquette énergie, baisse de prix, programme neuf ou non, coordonnées) et donne le prix médian au m² de chaque recherche ; programmé avec un nom de suivi, il ne rend que les nouvelles annonces et les baisses de prix. 1 $ les 1 000 annonces, les 100 premières offertes une fois par compte Apify. Depuis le 30 novembre 2026, les deux robots lisent un code postal comme un code postal : « 33000 » rend les ventes et les annonces du 33000 seulement, et non plus tout Bordeaux.

Les 102 zones des 23 villes en CSV (médianes, effectifs, neuf, étiquettes énergie) : [Kaggle](https://www.kaggle.com/datasets/euroscrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11) et [Hugging Face](https://huggingface.co/datasets/EuroScrape/asking-vs-sold-prices-paris-lyon-bordeaux-2026-11).

Exemples de saisie :

```json
{ "locations": ["33000", "33100"], "transaction": "buy", "propertyTypes": ["flat"], "maxItemsPerSearch": 300 }
```

```json
{ "locations": ["33000", "33100"], "propertyTypes": ["apartment"], "years": [2025, 2026], "newBuild": "exclude", "includeSummary": true }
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

**Quel est le rendement locatif brut à Bordeaux ?**
Environ 4,6 % brut : un loyer d'annonce de 15,99 € le m² par mois (carte des loyers 2025) pour un prix médian de 4 174 € le m² (statistiques DVF 2024-2025). Les autres communes du département : [rendement locatif brut, Gironde (33)](/fr/rendement-locatif/33-gironde).

*Sources : annonces Bien'ici lues le 30 novembre 2026 (appartements à vendre, jusqu'à 300 par code postal) ; DVF (demandes de valeurs foncières), DGFiP, Licence Ouverte 2.0, ventes d'appartements de janvier 2025 à juin 2026. Sans lien avec Bien'ici.*

<sub>Les liens vers apify.com portent le code d'affiliation Apify d'EuroScrape : si vous prenez un abonnement Apify payant, Apify peut verser une commission à EuroScrape, sans surcoût pour vous.</sub>
