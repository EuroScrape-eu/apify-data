---
lang: fr
title: Alerte prix gasoil et API prix carburants par ville
description: >-
  Alerte prix gasoil et API prix carburants : stations classées par prix autour d'une ville, avec la date de chaque relevé. Payé au résultat.
---
# Alerte prix gasoil : être prévenu quand une station passe sous votre prix

Les stations-service déclarent leurs prix à l'État, qui les publie en continu. Ce robot lit ce flux pour un rayon autour d'une ville, d'un code postal ou d'un point GPS, classe les stations de la moins chère à la plus chère, et dit pour chaque prix quand il a été relevé, ce qui compte : une station qui n'a pas mis son prix à jour depuis des semaines est souvent « la moins chère » à tort.

**On lui donne** : une ville, un code postal ou des coordonnées, un rayon en kilomètres, les carburants voulus.

**Il rend** : une station par ligne (adresse, commune, distance, prix de chaque carburant avec sa date de relevé, ouverte 24 h/24 ou non, sur autoroute ou non, services), et un résumé par lieu et par carburant : la moins chère, le prix médian, l'écart entre stations.

**Pour qui** : gestionnaires de flottes, comparateurs, applications de trajet.

## Exemple : Grenoble, 10 km, le 8 octobre 2026

Lancé sur un ordinateur portable, 2 secondes, 31 stations.

| Carburant | Stations | Le moins cher | Prix médian | Écart entre stations |
|---|---|---|---|---|
| Gazole | 31 | 2,250 € | 2,357 € | 27,9 ct |
| SP95-E10 | 28 | 1,990 € | 2,182 € | 30,9 ct |

Le E10 le moins cher est à La Tronche, à 3 km, relevé le matin même à 9 h 19. Le gazole le moins cher, lui, affiche un prix relevé le 14 septembre : c'est le champ `updatedAt` qui le dit, et c'est pour ça qu'il est dans chaque ligne.

Une ligne de résultat ressemble à ceci :

```json
{
  "address": "Avenue de Verdun",
  "city": "La Tronche",
  "distanceKm": 3,
  "open24h": true,
  "motorway": false,
  "e10": 1.99,
  "e10UpdatedAt": "2026-10-08T09:19:34",
  "gazole": 2.29
}
```

## Les solutions gratuites, et ce que le robot ajoute

Les prix viennent d'un flux public : prix-carburants.gouv.fr publie en continu les prix déclarés par les stations, et le même jeu de données est disponible en API sur data.economie.gouv.fr. Des applications grand public (comparateurs de stations) l'affichent gratuitement et font très bien l'affaire pour un plein.

Le robot sert quand vous voulez **automatiser** : une alerte quand le gazole passe sous un seuil (`alertBelow`) ou baisse d'un nombre de centimes (`alertOnPriceDropCts`) autour de votre ville, envoyée sur Telegram, Discord ou Slack ; un export des stations classées par prix pour une flotte ; ou un appel API depuis votre propre application. Chaque prix porte la date de son relevé, et `maxPriceAgeDays` écarte les stations qui n'ont pas mis leur prix à jour : ce sont elles qui faussent les classements « moins cher ».

## Comment créer une alerte prix du gazole en 3 étapes

1. **Choisir le lieu et le carburant** : une ville ou un code postal, un rayon en kilomètres, et le carburant (Gazole, E10…).
2. **Fixer le seuil** : un prix en dessous duquel vous voulez être prévenu (`alertBelow`), ou une baisse en centimes, et donnez un `monitorName`.
3. **Programmer** un lancement par jour sur Apify et branchez Telegram, Discord ou Slack : le message n'arrive que si une station franchit le seuil.

## Ce que ça coûte

0,001 $ par station livrée, plus 0,003 $ par lancement. Les 30 stations ci-dessus : 0,03 $. Pas d'abonnement.

## Lancer le robot

- Sur Apify, avec la documentation complète en anglais : [apify.com/euroscrape/france-fuel-prices](https://apify.com/euroscrape/france-fuel-prices)
- Un lancement prêt à l'emploi, en français : [prix des carburants autour d'une ville](https://apify.com/euroscrape/france-fuel-prices/examples/prix-carburants-autour-d-une-ville)
- Sans rien lancer : [le carburant le moins cher aujourd'hui dans 20 villes](../data/prix-carburants-villes.md), page refaite chaque jour par ce robot.

Depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-fuel-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["Grenoble"], "radiusKm": 10, "fuels": ["Gazole", "E10"]}'
```

## D'où viennent les données

Du flux instantané de prix-carburants.gouv.fr (Licence Ouverte). Ce sont des commerces, pas des particuliers.

Pour aller plus loin : [la station la moins chère est souvent un fantôme](../articles/11-energy-two-assumptions.md), mesuré sur le même flux.

## Questions fréquentes

**Comment être alerté quand le prix du gasoil baisse ?** Avec le robot, un nom de veille, un seuil de prix ou une baisse en centimes, et un lancement quotidien : l'alerte part sur Telegram, Discord ou Slack.

**Existe-t-il une API des prix des carburants ?** Oui : l'État publie le flux sur prix-carburants.gouv.fr et en API sur data.economie.gouv.fr. Le robot l'enveloppe avec un classement par distance et par prix, et la date de chaque relevé.

**Pourquoi la station « la moins chère » est-elle parfois fausse ?** Parce qu'un prix peut dater de plusieurs semaines. Chaque ligne porte sa date de relevé, et on peut exclure les prix trop anciens.

**Peut-on exclure les stations d'autoroute ?** Oui, avec l'option `excludeMotorway`.

**Y a-t-il un abonnement ?** Non : on paie chaque station livrée, plus quelques millièmes de dollar par lancement.

À lire aussi : [les entreprises françaises par code NAF](entreprises.md) pour une flotte, et [les ventes immobilières réelles](prix-immobilier.md).

**[Lancer le robot sur Apify](https://apify.com/euroscrape/france-fuel-prices)**

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/france-fuel-prices/README.md)*
