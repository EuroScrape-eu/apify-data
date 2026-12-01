---
lang: fr
ref: fr-companies-api
title: Base de données entreprises France : fichier SIRENE par NAF
description: >-
  Exportez une liste d'entreprises françaises par code NAF, département et effectif, avec site, e-mails et téléphones. Payé au résultat, essai gratuit.
---
# Base de données des entreprises françaises : un fichier SIRENE filtré, prêt pour la prospection

Le registre SIRENE connaît chaque entreprise de France : activité, adresse du siège, effectif, date de création, dirigeants. Ce robot le filtre pour vous et, si vous le demandez, cherche le site web de chaque entreprise et y lit ses e-mails et téléphones.

**On lui donne** : une activité (un mot-clé comme « plomberie », ou des codes NAF), des départements, des codes postaux ou des régions, une tranche d'effectif, une date de création, une forme juridique.

**Il rend** : une entreprise par ligne (SIREN, nom, statut, date de création, forme juridique, catégorie, code et libellé NAF, effectif, nombre d'établissements, siège avec SIRET et adresse, dirigeants), et avec l'option contacts : site web vérifié, e-mails, téléphones.

**Pour qui** : commerciaux et agences qui construisent des fichiers de prospection entre entreprises.

## Exemple : plombiers de l'Isère, le 8 octobre 2026

Lancé sur un ordinateur portable, 2 secondes, 30 entreprises demandées et livrées. La première ligne : une SAS de plomberie créée en 2018, catégorie PME, 6 à 9 salariés, deux établissements, activité 43.22A (installation d'eau et de gaz).

Une ligne de résultat ressemble à ceci :

```json
{
  "siren": "…",
  "legalName": "…",
  "status": "active",
  "createdAt": "2018-01-23",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "43.22A",
  "nafLabel": "Travaux d'installation d'eau et de gaz en tous locaux",
  "employees": { "label": "6 à 9 salariés", "min": 6, "max": 9, "year": 2024 },
  "headquarters": { "siret": "…", "postalCode": "38…", "city": "…" }
}
```

## Les solutions gratuites, et ce que le robot ajoute

Il existe déjà de bons outils gratuits, et il faut les connaître. L'[Annuaire des Entreprises](https://annuaire-entreprises.data.gouv.fr) (data.gouv.fr) permet de consulter une entreprise ou de générer une liste d'établissements. Le fichier stock SIRENE, publié en données ouvertes sur data.gouv.fr, contient toutes les unités légales : il est gratuit, mais il pèse plusieurs gigaoctets et il faut le filtrer soi-même.

Le robot sert quand vous voulez **le résultat plutôt que le fichier brut** : un filtre par activité (mot-clé ou codes NAF), par département, région ou code postal, par tranche d'effectif, par date de création ou forme juridique ; un export en JSON, CSV ou Excel ; un appel depuis votre code ou un tableur ; une exécution programmée avec seulement les entreprises nouvelles ou modifiées ; et, en option, le site web, les e-mails et les téléphones que le registre ne donne pas.

Avant d'exporter, le [compteur d'entreprises](/fr/outils/compteur-entreprises) gratuit donne en direct le nombre d'entreprises pour un code NAF et un département, lu dans le registre officiel. L'API officielle Recherche d'entreprises s'arrête à 10 000 résultats par recherche : le 16 novembre 2026, une recherche nationale des éditeurs de logiciels actifs (NAF 62.01Z) annonçait 10 000, alors que la somme des 101 départements (Paris par code postal) donnait environ 125 100, soit environ 101 200 entreprises distinctes une fois les doublons retirés par SIREN. Le compteur fait ce découpage pour vous, et le robot aussi lors de l'export. Le [convertisseur SIREN vers TVA](/fr/outils/siren-tva) et la [recherche de code NAF](/fr/outils/code-naf) sont gratuits aussi. Vous avez déjà une liste ? Le [contrôle de SIREN en masse](/fr/outils/verifier-siren) dit, pour 100 numéros au plus, quelles sociétés sont actives, fermées ou en procédure collective au BODACC, avec un CSV. Pour les sociétés tout juste créées (62 504 créations publiées au BODACC en octobre 2026) : [liste des entreprises nouvellement créées](/fr/nouvelles-entreprises).

## Comment obtenir votre fichier en 3 étapes

1. **Choisir la cible** : un secteur (par exemple le code NAF 43.22A, installation d'eau et de gaz), une zone (départements 38, 73, 74) et une taille (6 à 49 salariés).
2. **Lancer le robot** sur Apify avec ces filtres, depuis l'interface ou avec l'appel `curl` ci-dessous. Un premier lancement avec `maxItems` à 30 permet de vérifier le format pour quelques centimes.
3. **Exporter** le résultat en CSV ou Excel, ou le relire par l'API. Pour un suivi régulier, ajoutez un `monitorName` : chaque lancement ne rend que les nouveautés.

## Ce que ça coûte

0,004 $ par entreprise livrée, plus 0,003 $ par lancement. Mille entreprises : 4 $. Les 50 premières entreprises sont offertes, une fois par compte Apify (les contacts restent payants). Avec l'option contacts, une entreprise dont le site a été trouvé et lu (site, e-mails, téléphones) coûte 0,025 $ au lieu de 0,004 $. Pas d'abonnement.

## Lancer le robot

- Sur Apify, avec la documentation complète en anglais : [apify.com/euroscrape/france-companies](https://apify.com/euroscrape/france-companies)
- Un lancement prêt à l'emploi, en français : [liste d'entreprises par code NAF et département](https://apify.com/euroscrape/france-companies/examples/liste-entreprises-par-code-naf-et-departement)

Depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query": "plomberie", "departments": ["38"], "employeeRanges": ["03", "11"], "findContacts": true, "maxItems": 100}'
```

Les tranches d'effectif sont les codes de l'INSEE : `03` pour 6 à 9 salariés, `11` pour 10 à 19, `12` pour 20 à 49, `21` pour 50 à 99.

```bash
# même chose, sans les contacts, pour un fichier moins cher
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nafCodes": ["43.22A"], "departments": ["38", "73", "74"], "maxItems": 500}'
```

Avec un `monitorName`, chaque lancement ne rend que les entreprises nouvelles ou modifiées depuis le précédent.

## D'où viennent les données

Du registre SIRENE (INSEE) par l'API officielle de recherche d'entreprises, et des sites web des entreprises elles-mêmes pour les contacts. Les adresses livrées sont celles des sièges, telles que le registre public les publie ; les 30 lignes de l'exemple sont toutes des sociétés.

## Questions fréquentes

**Peut-on obtenir gratuitement la liste des entreprises françaises ?** Oui : le répertoire SIRENE est en données ouvertes, et l'Annuaire des Entreprises est gratuit. Le robot est utile pour filtrer et exporter sans traiter le fichier complet, et pour ajouter les contacts.

**Que signifie le code NAF ?** C'est le code d'activité principale attribué par l'INSEE (par exemple 43.22A). Le robot accepte une liste de codes, ou un simple mot-clé comme « plomberie ».

**Les e-mails et téléphones viennent d'où ?** Du site web de l'entreprise, lu au moment du lancement, uniquement si vous activez l'option contacts. Le registre SIRENE ne les contient pas.

**Peut-on l'utiliser par API ?** Oui, avec l'appel `curl` ci-dessus ou n'importe quel langage ; la documentation est sur la fiche Apify.

**Y a-t-il un abonnement ?** Non : on paie chaque entreprise livrée, et un lancement de test coûte quelques centimes.

À lire aussi : [les appels d'offres publics](marches-publics.md) et [les permis de construire](permis-de-construire.md), pour repérer les entreprises qui investissent.

**[Lancer le robot sur Apify](https://apify.com/euroscrape/france-companies)**

À lire aussi : [les permis de construire accordés par commune](permis-de-construire.md), pour repérer les promoteurs et constructeurs.

Dans ChatGPT, Claude ou Cursor : [brancher ce robot par MCP](donnees-entreprises-chatgpt-claude-mcp.md), avec le BODACC, la TVA intracommunautaire et les commerces sans site web dans le même pack.

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/france-companies/README.md)*

Comparatif : [alternative à l’API Pappers pour une liste d’entreprises par code NAF](/guides/alternative-api-pappers).
