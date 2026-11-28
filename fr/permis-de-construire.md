---
lang: fr
title: Permis de construire accordés par commune : liste et API
description: >-
  Permis de construire accordés par commune ou département (Sitadel), avec la société demandeuse et son SIREN. Payé au résultat, essai gratuit.
---
# Permis de construire accordés par commune : la liste des chantiers autorisés, avec qui les construit

Vous cherchez les permis de construire accordés dans une commune, un arrondissement ou un département, pour savoir quels chantiers vont ouvrir et qui les porte ? La donnée existe, elle est publique, mais elle n'est pas pratique à exploiter. Ce robot Apify la lit à votre place et rend une ligne par permis, avec la société qui a déposé la demande et son SIREN.

**On lui donne** : une commune, un arrondissement ou un département, une période (les douze derniers mois par défaut), et si vous le souhaitez des filtres : logements ou non résidentiel, nombre minimum de logements.

**Il rend** : un permis par ligne (numéro, type, statut : autorisé, commencé, achevé ; dates de dépôt et d'autorisation ; adresse et parcelles cadastrales ; nombre de logements, de maisons, d'appartements, logements sociaux ; surface de plancher), et pour chaque demandeur qui est une société : son nom, son SIREN et son SIRET, sa forme juridique et son code d'activité. Plus un résumé par lieu : permis et logements par catégorie, par statut, et principaux demandeurs.

**Pour qui** : entreprises du bâtiment et artisans qui cherchent des chantiers, fournisseurs de matériaux, promoteurs qui surveillent la concurrence, bureaux d'études, agences qui prospectent le secteur de la construction.

Pour voir tout de suite les permis récents d'un département ou d'un code postal, avec la société et son SIREN : [permis de construire récents](/fr/outils/permis-construire-recents), outil gratuit qui lit Sitadel en direct. Les chiffres et les principaux promoteurs de chaque département sur six mois : [permis de construire par département](/fr/permis-construire/).

## D'où viennent les données

Les permis viennent de la base Sitadel du ministère chargé du logement (Licence Ouverte), qui enregistre les permis de construire, d'aménager et de démolir ainsi que les déclarations préalables. Les demandeurs qui sont des sociétés sont identifiés grâce au registre SIRENE. Les demandeurs particuliers ne sont pas nommés : ni leur nom ni leur adresse ne sont publiés.

## Les solutions gratuites, et ce que le robot ajoute

Les fichiers Sitadel sont téléchargeables gratuitement sur le site du ministère (statistiques du logement) et sur data.gouv.fr. Ils sont complets, mais ils sont publiés par grands fichiers nationaux ou régionaux, avec des codes plutôt que des libellés : il faut les filtrer vous-même par commune, rapprocher le code INSEE, puis chercher chaque demandeur dans SIRENE pour savoir quelle société se cache derrière un permis. Beaucoup de mairies publient aussi la liste des permis affichés, commune par commune, sans format commun.

Si vous ne suivez qu'une commune de temps en temps, ces sources gratuites suffisent. Le robot sert quand vous voulez :

- une commune ou un département en une requête, sans télécharger ni filtrer de fichier national ;
- la société derrière chaque permis, avec son SIREN, sa forme juridique et son activité ;
- un résumé prêt à lire (permis et logements par statut, principaux demandeurs) ;
- une alerte hebdomadaire qui ne rend que les nouveaux permis, par Telegram, Discord ou Slack.

## Exemple : l'Isère, le 3 octobre 2026

Lancé le 3 octobre 2026 sur le département 38 (Isère), permis de logement de 10 logements ou plus : 85 permis correspondants, dont 82 autorisés et 3 commencés, soit 2 480 logements et 159 110 m² de surface de plancher. Le résumé liste aussi les principaux demandeurs, par nombre de permis. Un permis ressemble à ceci :

```json
{
  "type": "permit",
  "location": "38",
  "category": "housing",
  "permitNumber": "0385632611030",
  "permitType": "building permit",
  "status": "authorized",
  "authorizedAt": "2026-08-24",
  "filedAt": "2026-06-13",
  "worksStartedAt": null,
  "completedAt": null,
  "lastUpdateMonth": "2026-08",
  "applicantType": "company",
  "applicant": {
    "name": "SCI VILLA SALMORINGA",
    "siren": "807949953",
    "siret": "80794995300010",
    "legalForm": "SCI (real-estate civil company)",
    "legalCategoryCode": 6540,
    "activityCode": "68.20B",
    "postalCode": "38430",
    "city": "MOIRANS"
  },
  "address": "26 AVENUE EDOUARD HERRIOT",
  "parcels": [
    "AM 139"
  ],
  "postalCode": "38500",
  "city": "Voiron",
  "inseeCode": "38563",
  "department": "38",
  "region": "Auvergne-Rhône-Alpes",
  "landAreaM2": 1057,
  "architect": false,
  "projectNature": "conversion with extension",
  "levels": 2,
  "dwellingsCreated": 13,
  "housingType": "apartment building",
  "houses": 0,
  "apartments": 13,
  "residenceType": null,
  "socialRentalDwellings": 6,
  "dwellingsDemolished": 0,
  "intendedUse": "rental",
  "floorAreaCreatedM2": 215,
  "features": {
    "pool": false,
    "garage": false,
    "veranda": false,
    "gardenShed": false
  },
  "changeType": null,
  "previousStatus": null,
  "scrapedAt": "2026-10-03T13:47:47.286Z"
}
```

## Comment faire en 3 étapes

1. Ouvrez [le robot sur Apify](https://apify.com/euroscrape/france-building-permits) (un compte gratuit suffit) et saisissez votre commune, votre arrondissement ou le numéro de votre département.
2. Choisissez les filtres : logement ou non résidentiel, nombre minimum de logements, nombre maximum de permis par lieu.
3. Lancez, puis téléchargez le résultat en CSV, Excel ou JSON, ou appelez-le depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-building-permits/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["38"], "permitTypes": ["housing"], "minDwellings": 10}'
```

Avec un `monitorName` et une programmation hebdomadaire, chaque lancement ne rend que les nouveaux permis.

## Ce que ça coûte

0,003 $ par permis livré, plus 0,003 $ par lancement. 50 permis coûtent donc 0,153 $. Pas d'abonnement, et un compte Apify gratuit comprend des crédits mensuels qui couvrent les premiers essais.

## Questions fréquentes

**Où trouver les permis de construire accordés dans ma commune ?**
Sur le panneau d'affichage de la mairie et sur son site, dans les fichiers Sitadel du ministère (gratuits, par grands fichiers) ou avec ce robot, qui rend la liste d'une commune ou d'un département en quelques secondes, avec le demandeur.

**Qu'est-ce que Sitadel ?**
La base statistique du ministère chargé du logement qui recense les permis de construire, d'aménager et de démolir et les déclarations préalables. C'est la source de ce robot.

**Les permis sont-ils à jour ?**
La base est mise à jour chaque mois, avec un décalage de quelques semaines : un permis apparaît après son enregistrement. Chaque ligne porte un mois de dernière mise à jour.

**Puis-je savoir qui a déposé le permis ?**
Oui quand c'est une société : nom, SIREN, SIRET, forme juridique et activité. Quand c'est un particulier, il n'est pas nommé.

**Puis-je recevoir les nouveaux permis automatiquement ?**
Oui : donnez un nom de suivi et programmez le robot chaque semaine. Il ne rend que les nouveaux permis et peut prévenir par Telegram, Discord ou Slack.

## Pour aller plus loin

- [La fenêtre entre le permis et le chantier](../articles/13-building-permits-window.md)
- [Prix de l'immobilier par commune (DVF)](prix-immobilier.md) et [diagnostics énergétiques (DPE)](dpe.md) pour compléter l'étude d'une commune
- [Base de données des entreprises françaises](entreprises.md) pour qualifier les promoteurs et constructeurs repérés
- Lancement prêt à l'emploi : [permis de construire par commune](https://apify.com/euroscrape/france-building-permits/examples/permis-de-construire-par-commune)

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/france-building-permits/README.md)*
