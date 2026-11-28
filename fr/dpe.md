---
lang: fr
title: API DPE ADEME : liste des DPE F et G d'une ville
description: >-
  Lisez la base DPE de l'ADEME par ville ou code postal : classes F et G, surface, consommation, facture estimée. Payé au résultat, essai gratuit.
---
# API DPE ADEME : les diagnostics énergie d'une ville, et la liste de ses passoires thermiques

Chaque diagnostic de performance énergétique est enregistré par l'ADEME et publié en données ouvertes. Ce robot les lit pour une ville ou un code postal, et peut ne garder que les classes qui vous intéressent, par exemple F et G, les logements que la loi interdit progressivement à la location.

**On lui donne** : une ville ou un code postal, et si on veut les classes recherchées.

**Il rend** : un diagnostic par ligne (classe énergie, classe CO2, date du diagnostic et de fin de validité, année d'interdiction de louer quand elle s'applique, type de logement, surface, période de construction, étage, énergie principale, consommation en kWh/m²/an, émissions, facture annuelle estimée, état de l'isolation), et un résumé par ville : nombre de diagnostics par classe et part des passoires.

**Pour qui** : artisans de la rénovation, diagnostiqueurs, investisseurs qui cherchent les logements à rénover d'une ville.

## Exemple : Grenoble, classes F et G, le 8 octobre 2026

Lancé sur un ordinateur portable, 2 secondes. Grenoble compte 56 932 diagnostics ; voici leur répartition :

| Classe | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| Part | 0,8 % | 7 % | 33,7 % | 33,5 % | 17,2 % | 5,4 % | 2,4 % |

Les passoires (F et G) : 4 448 logements, soit 7,8 %. Sur les 50 diagnostics livrés, la facture énergétique annuelle estimée médiane est de 1 882 €.

Une ligne de résultat ressemble à ceci :

```json
{
  "energyRating": "F",
  "ghgRating": "F",
  "issuedAt": "2026-10-05",
  "rentalBanFrom": 2028,
  "propertyType": "apartment",
  "surfaceM2": 73.2,
  "constructionPeriod": "1948-1974",
  "mainEnergy": "Gaz naturel",
  "primaryEnergyKwhM2Year": 329,
  "estimatedAnnualEnergyCostEur": 2526,
  "postalCode": "38100",
  "city": "Grenoble"
}
```

## Les solutions gratuites, et ce que le robot ajoute

La base des DPE est ouverte : l'ADEME la publie sur data.ademe.fr avec une API et des fichiers à télécharger, et c'est gratuit. Si vous savez écrire une requête avec filtres, vous pouvez y trouver les logements F et G d'une commune. La difficulté est pratique : les champs portent des noms techniques, il faut paginer, et une liste « à jour » demande de relancer la requête chaque semaine.

Le robot sert quand vous voulez **le résultat plutôt que l'API brute** : une ville ou un code postal en entrée, les classes voulues (par exemple F et G), un rayon autour d'une adresse, une date minimale de diagnostic, une surface, puis un tableau lisible avec l'année d'interdiction de louer, la facture annuelle estimée et un résumé de la ville (part des passoires). Avec un `monitorName`, il ne livre que les nouveaux diagnostics depuis le dernier lancement.

## Comment obtenir la liste des passoires thermiques en 3 étapes

1. **Choisir la zone** : une ville, un code postal, ou une adresse avec un rayon en mètres.
2. **Choisir les classes** : F et G pour les passoires, ou toutes les classes pour mesurer le parc d'une commune.
3. **Lancer et exporter** : depuis Apify ou avec l'appel `curl` ci-dessous, puis récupérez le résultat en JSON, CSV ou Excel. Pour une veille, ajoutez un `monitorName` et programmez le lancement.

## Ce que ça coûte

0,001 $ par diagnostic livré, plus 0,003 $ par lancement. Mille diagnostics : 1 $. Pas d'abonnement.

## Lancer le robot

- Sur Apify, avec la documentation complète en anglais : [apify.com/euroscrape/france-energy-ratings](https://apify.com/euroscrape/france-energy-ratings)
- Un lancement prêt à l'emploi, en français : [DPE par commune et classes énergie](https://apify.com/euroscrape/france-energy-ratings/examples/dpe-par-commune-classes-energie)

Depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-energy-ratings/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["Grenoble"], "ratings": ["F", "G"], "maxRatingsPerLocation": 50}'
```

## D'où viennent les données

De la base des DPE de l'ADEME (logements existants, depuis juillet 2021, Licence Ouverte). Le diagnostic décrit un logement, jamais son occupant : le robot ne livre aucun nom.

Pour aller plus loin : [les logements classés F ou G se vendent 16 % moins cher au m²](../articles/12-dvf-dpe-energy-discount.md).

## Questions fréquentes

**Où trouver les DPE en données ouvertes ?** Sur data.ademe.fr, qui publie la base des diagnostics des logements existants. Le robot la lit pour vous et la filtre par ville, classe et date.

**Peut-on chercher les DPE par adresse ?** Oui : on donne une adresse et un rayon en mètres, et le robot rend les diagnostics des logements voisins. Les diagnostics décrivent un logement, jamais son occupant.

**Comment lister les passoires thermiques d'une commune ?** En demandant les classes F et G pour la commune : le résumé donne le nombre et la part des passoires, comme dans l'exemple de Grenoble ci-dessus.

**Les données sont-elles à jour ?** Elles sont lues à chaque lancement dans la base de l'ADEME, avec la date de chaque diagnostic dans chaque ligne.

**Y a-t-il un abonnement ?** Non : on paie chaque diagnostic livré, plus quelques millièmes de dollar par lancement.

À lire aussi : [les ventes immobilières réelles (DVF)](prix-immobilier.md) pour croiser classe énergie et prix, et [les permis de construire](permis-de-construire.md).

**[Lancer le robot sur Apify](https://apify.com/euroscrape/france-energy-ratings)**

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/france-energy-ratings/README.md)*
