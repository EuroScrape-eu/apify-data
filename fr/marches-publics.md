---
lang: fr
title: API BOAMP et TED : appels d'offres par mot-clé et alertes
description: >-
  Interrogez l'API BOAMP et TED en une fois : appels d'offres par mot-clé, département et CPV, avec alertes. Payé au résultat, essai gratuit.
---
# API BOAMP et TED : les appels d'offres de la semaine, et qui a gagné les précédents

Trois sources publiques : le journal officiel européen (TED), le bulletin français (BOAMP) et les données essentielles des marchés attribués (DECP). Ce robot les interroge ensemble, par mot-clé, pays, département français, catégorie d'achat (code CPV) et montant, en deux modes : les appels d'offres encore ouverts, ou les marchés déjà attribués avec leur gagnant.

**On lui donne** : des mots-clés, des pays ou des départements, une catégorie, une fourchette de montant, une période.

**Il rend** : un avis par ligne (source, numéro, lien vers l'avis et son PDF, date de publication, acheteur avec sa ville et son site, titre, description, type de contrat, procédure, code CPV, montant, date limite, lots), et un résumé : nombre d'avis, montant cumulé, répartition par pays et par catégorie. En mode « attribués » : l'attributaire, le montant, le nombre d'offres reçues.

**Pour qui** : entreprises qui répondent aux marchés publics, et celles qui veulent savoir ce que gagnent leurs concurrents.

## Exemple : « logiciel », France, sept jours, le 8 octobre 2026

Lancé sur un ordinateur portable, 2 secondes, 30 avis publiés depuis le 1er octobre, pour 83,9 millions d'euros sur les 14 avis qui indiquent un montant.

| Catégorie d'achat (CPV) | Avis | Montant indiqué |
|---|---|---|
| Services de programmation et de conseil en logiciels | 10 | 12,58 M€ |
| Logiciels et systèmes d'information | 5 | non indiqué |
| Services de technologies de l'information | 2 | 1,15 M€ |

Parmi eux, publié le jour même : une infogérance scientifique certifiée ISO 27001 et HDS pour le CEA Paris-Saclay, en procédure négociée.

Une ligne de résultat ressemble à ceci :

```json
{
  "source": "TED",
  "noticeId": "696424-2026",
  "url": "https://ted.europa.eu/fr/notice/-/detail/696424-2026",
  "publishedAt": "2026-10-08",
  "country": "FR",
  "buyerName": "CEA Paris-Saclay - Service Marchés Achats",
  "buyerCity": "Gif-sur-Yvette",
  "title": "DRF INFOGERANCE SCIENTIFIQUE ISO 27001 et HDS",
  "contractType": "services",
  "procedureType": "Negotiated with call for competition"
}
```

Pour voir tout de suite les avis de la semaine dans un département, avec un mot-clé : [appels d'offres de la semaine](/fr/outils/appels-offres-semaine), outil gratuit qui lit le BOAMP en direct.

## Les solutions gratuites, et ce que le robot ajoute

Gratuit et sans inscription, dans le navigateur : [les avis de marché de la semaine d'un département](/fr/outils/appels-offres-semaine), avec objet, acheteur et date limite, et [les appels d'offres par département sur 30 jours](/fr/appels-offres/) (avis ouverts, types, acheteurs publics les plus actifs).

Les deux sources sont ouvertes, et il faut le dire. Le BOAMP, bulletin officiel des annonces des marchés publics tenu par la DILA, expose ses avis en données ouvertes avec une API de recherche. TED, le journal officiel européen, propose lui aussi une API gratuite pour les avis publiés au niveau de l'Union. Si vous avez un développeur et le temps de lire deux documentations, vous pouvez les appeler directement.

Ce que le robot fait de plus : **une seule requête pour les deux sources** (avis français et européens dans le même format), un filtre par mot-clé, département, pays, code CPV et montant, un mode « marchés attribués » qui donne le gagnant et le nombre d'offres reçues, un export JSON, CSV ou Excel, et surtout **des alertes** : avec un `monitorName` et une programmation quotidienne, chaque lancement ne rend que les avis nouveaux et vous prévient sur Telegram, Discord ou Slack. C'est la veille sur les marchés publics sans surveiller trois sites chaque matin.

## Comment suivre les appels d'offres en 3 étapes

1. **Définir la veille** : vos mots-clés (« logiciel », « nettoyage »), vos départements ou pays, éventuellement un code CPV et un montant minimum.
2. **Lancer le robot** sur Apify, depuis l'interface ou avec l'appel `curl` ci-dessous. Un premier essai avec peu de résultats coûte quelques centimes.
3. **Programmer et recevoir l'alerte** : ajoutez un `monitorName`, planifiez un lancement par jour, et branchez Telegram, Discord ou Slack. Vous ne recevez que ce qui est nouveau.

## Ce que ça coûte

0,003 $ par appel d'offres livré, 0,005 $ par marché attribué (mode « attribués »), plus 0,003 $ par lancement. Les 30 avis ci-dessus : 0,09 $. Pas d'abonnement.

## Lancer le robot

- Sur Apify, avec la documentation complète en anglais : [apify.com/euroscrape/eu-public-tenders](https://apify.com/euroscrape/eu-public-tenders)
- Un lancement prêt à l'emploi, en français : [appels d'offres par mot-clé et département](https://apify.com/euroscrape/eu-public-tenders/examples/appels-d-offres-par-mot-cle-et-departement)

Depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~eu-public-tenders/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords": ["logiciel"], "countries": ["FR"], "sources": ["boamp", "ted"], "language": "fr", "publishedWithinDays": 7}'
```

Avec un `monitorName` et une programmation quotidienne, chaque lancement ne rend que les avis nouveaux, avec une alerte Telegram, Discord ou Slack.

## D'où viennent les données

De TED (Office des publications de l'Union européenne), du BOAMP (DILA) et des DECP (data.gouv.fr), toutes en licence ouverte. Ce sont des acheteurs publics et des entreprises ; aucun particulier.

Pour aller plus loin : [ce que disent les attributions de marchés](../articles/03-eu-tenders.md).

## Questions fréquentes

**Existe-t-il une API gratuite pour le BOAMP ?** Oui : la DILA publie les avis du BOAMP en données ouvertes. Le robot sert à interroger BOAMP et TED ensemble, avec filtres et alertes, sans écrire le code d'appel.

**Peut-on recevoir une alerte quand un appel d'offres correspond à mes mots-clés ?** Oui, avec un nom de veille (`monitorName`) et une exécution quotidienne : seuls les avis nouveaux sont livrés, avec une notification Telegram, Discord ou Slack.

**Quelle différence entre le BOAMP et TED ?** Le BOAMP publie les avis français, TED ceux de toute l'Union européenne, en particulier les marchés au-dessus des seuils européens. Les deux sont lus par le robot.

**Peut-on savoir qui a gagné un marché ?** Oui, en mode « attribués » : attributaire, montant et nombre d'offres reçues, à partir des données essentielles des marchés (DECP).

**Y a-t-il un abonnement ?** Non : on paie chaque avis livré, plus quelques millièmes de dollar par lancement.

À lire aussi : [les entreprises françaises par code NAF](entreprises.md) et [les permis de construire](permis-de-construire.md), pour repérer qui investit et qui répond aux marchés.

**[Lancer le robot sur Apify](https://apify.com/euroscrape/eu-public-tenders)**

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/eu-public-tenders/README.md)*
