---
lang: fr
ref: supplier-insolvency-alerts
title: "Alerte quand un client ou fournisseur passe en liquidation"
description: >-
  Surveillez chaque semaine une liste de SIREN et recevez une alerte (Slack, Telegram, webhook) dès qu'une société entre en redressement ou en liquidation au BODACC.
---
# Être alerté quand un client ou un fournisseur passe en redressement ou en liquidation

Une société placée en liquidation judiciaire reste « active » dans le répertoire SIRENE jusqu'à sa radiation, souvent des mois plus tard. Le jugement, lui, paraît au **BODACC** en quelques jours. Si vous vendez à crédit ou si vous dépendez de fournisseurs, c'est là que l'alerte apparaît en premier.

Ce guide met en place une surveillance hebdomadaire de votre propre liste avec le [French Companies Scraper](https://apify.com/euroscrape/france-companies) : chaque passage vérifie chaque SIREN au registre et au BODACC, et ne signale que les sociétés dont la situation a changé.

## Un essai réel, le 13 novembre 2026

Six SIREN : trois grands groupes et trois sociétés dont la liquidation a été publiée au BODACC entre le 10 et le 13 novembre 2026.

```json
{
  "sirens": ["421512567", "821108917", "852147982", "552032534", "542051180", "306138900"],
  "legalProceedings": true,
  "monitorName": "mes-fournisseurs",
  "monitorChanges": true
}
```

- **Premier passage (3,7 secondes) :** 6 sociétés et le bilan `List check: 5 active, 1 ceased, 3 under collective proceedings.` Les trois liquidations sont trouvées, avec la date de leur annonce au BODACC. **Deux des trois étaient encore « actives » au registre officiel.**
- **Deuxième passage, juste après :** 0 société et le message `✅ Monitor "mes-fournisseurs": nothing new or changed since the last run (6 tracked).` Rien n'a changé, rien n'est facturé à part le démarrage du passage.

Une liste contrôlée au seul registre aurait affiché cinq sociétés saines sur six.

## Ce qui déclenche une alerte

Avec un « Monitor name », le robot garde chaque société en mémoire d'un passage à l'autre. Une société revient dans les résultats, et dans l'alerte, seulement quand l'un de ces points change :

- la procédure collective au BODACC : sauvegarde, redressement judiciaire, liquidation, plan, clôture ;
- l'état au registre (active ou cessée), le nom, l'adresse ou le SIRET du siège, le code NAF, la forme juridique, la tranche d'effectif, les dirigeants ;
- une année de comptes publiés plus récente.

Chaque alerte dit ce qui a changé, par exemple `proceedingsStatus none → liquidation`, avec la date du BODACC et le lien vers la fiche officielle de la société.

## La mise en place, en cinq minutes

1. Ouvrez le [French Companies Scraper](https://apify.com/euroscrape/france-companies) et collez vos SIREN ou SIRET dans **Enrich your own list** (un par ligne).
2. Cochez **Check insolvency proceedings (BODACC)** et donnez un **Monitor name** à la recherche.
3. En option : un bot Telegram, un webhook Slack ou Discord, ou toute adresse de webhook (Make, Zapier, n8n, votre CRM) pour recevoir chaque changement.
4. Lancez une première fois : ce passage sert de référence et rend toute votre liste.
5. Dans la console Apify, **Schedules → Create new**, choisissez le robot et sa saisie, puis une fréquence hebdomadaire (ou quotidienne).

## Ce que ça coûte

0,004 $ par société rendue et 0,003 $ par passage. Le premier passage d'une liste de 500 sociétés coûte environ 2,00 $, environ 1,80 $ sur un nouveau compte Apify : les 50 premières sociétés sont offertes, une fois par compte. Ensuite, un passage hebdomadaire coûte 0,003 $ plus 0,004 $ par société qui a vraiment changé : pour une liste où cinq sociétés changent dans le mois, environ 0,03 $ par mois.

## Sans compte

Pour un contrôle ponctuel de 100 sociétés au plus, le [contrôle de SIREN en masse](/fr/outils/verifier-siren) lit le registre et le BODACC depuis votre navigateur et fournit un CSV. Il ne surveille pas la liste dans le temps.

## Questions fréquentes

**En combien de temps une liquidation apparaît-elle ?**
Le BODACC publie le jugement quelques jours après la décision du tribunal. Une surveillance quotidienne le voit le jour de la parution, une surveillance hebdomadaire dans la semaine.

**Les entrepreneurs individuels sont-ils couverts ?**
Oui : ils ont un SIREN et leurs procédures paraissent au BODACC comme celles des sociétés.

**Peut-on surveiller tout un secteur plutôt qu'une liste ?**
Oui. Remplacez `sirens` par des filtres comme `nafCodes` et `departments`. Avec `"proceedingsFilter": "only"`, chaque passage ne rend que les sociétés du secteur en procédure.

**D'où viennent les chiffres de liquidations ?**
Des données ouvertes du BODACC, par département et mis à jour chaque jour : [liquidations judiciaires par département](/fr/liquidations/). Pourquoi le registre est en retard : [vérifier si une entreprise est en liquidation](/fr/entreprise-en-liquidation).
