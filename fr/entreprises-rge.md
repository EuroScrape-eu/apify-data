---
lang: fr
title: Liste entreprises RGE : export par département, avec e-mail
description: >-
  Liste des entreprises RGE (ADEME) avec téléphone, e-mail et site, par département et domaine. Payé au résultat, essai gratuit.
---
# Où trouver une liste d'entreprises RGE à exporter, avec téléphone et e-mail ?

Vous cherchez la liste des entreprises RGE d'un département, pour démarcher des installateurs de pompes à chaleur, de panneaux solaires ou d'isolation, ou pour vérifier une qualification ? La liste est publique, mais elle se consulte entreprise par entreprise. Ce robot Apify la lit à votre place et rend un tableau prêt à exporter, avec une ligne par entreprise.

**On lui donne** : un ou plusieurs départements, un ou plusieurs domaines de travaux (pompe à chaleur, solaire photovoltaïque, isolation des combles, chaudière à condensation…), et un nombre maximum de lignes.

**Il rend** : le nom, le SIRET, l'adresse, le téléphone (aussi au format international), l'e-mail et le site quand ils sont publiés, les domaines de travaux, chaque qualification avec l'organisme certificateur (Qualibat, Qualit'EnR…) et ses dates de validité, la date de première certification et la prochaine échéance. Plus un résumé : nombre d'entreprises trouvées, combien ont un téléphone ou un e-mail, répartition par domaine et par organisme.

**Pour qui** : fabricants et grossistes qui vendent aux installateurs, éditeurs de logiciels de devis, banques et courtiers en travaux, comparateurs, bureaux d'études, et toute entreprise qui veut contrôler qu'un artisan est bien qualifié RGE.

## D'où viennent les données

La liste vient de l'ADEME : « Liste des entreprises RGE » publiée sur data.ademe.fr sous Licence Ouverte. Le même robot lit aussi la liste des organismes de formation du ministère du Travail, avec leur statut Qualiopi, ce qui répond à la recherche « annuaire Qualiopi export ». Aucune donnée n'est inventée : chaque ligne reprend ce que publie la source, avec la date de la qualification.

## Les solutions gratuites, et ce que le robot ajoute

Gratuit et sans inscription, dans le navigateur : [les entreprises RGE d'une commune ou d'un département](/fr/outils/artisans-rge), regroupées par SIRET avec qualifications, organisme, validité et certificat, et [les entreprises RGE par département](/fr/rge/) (comptes par type de travaux, organismes, communes).

L'ADEME propose gratuitement l'annuaire France Rénov' (faire-rge.fr) pour trouver un professionnel, et le jeu de données complet est téléchargeable sur data.ademe.fr. Pour vérifier une seule entreprise, ces sources suffisent largement.

Elles deviennent pénibles dès que vous voulez une liste de prospection : l'annuaire ne s'exporte pas, et le fichier brut est fait d'une ligne par qualification, pas par entreprise. Une même société apparaît donc plusieurs fois, avec ses contacts répétés, et il faut regrouper, filtrer par département, puis traduire les domaines. Le robot ajoute :

- une ligne par entreprise, avec toutes ses qualifications regroupées ;
- le filtre par département et par domaine de travaux, en une seule requête ;
- les contacts publiés (téléphone, e-mail, site) et un compteur de ce qui est joignable ;
- l'option du profil officiel de l'entreprise (dirigeants, effectif, forme juridique, activité) tiré du registre français ;
- un mode suivi qui ne rend que les entreprises nouvellement certifiées, pour une alerte régulière.

## Exemple : pompes à chaleur dans le Rhône, le 10 novembre 2026

Lancé le 10 novembre 2026 sur le département 69 (Rhône), domaine « Pompe à chaleur : chauffage », avec un maximum de 20 lignes : 418 entreprises correspondantes au total, 20 livrées, toutes avec un téléphone ou un e-mail, 5 avec un site web. Une ligne ressemble à ceci (qualifications raccourcies à la première) :

```json
{
  "type": "rgeCompany",
  "list": "rge",
  "siret": "10963356000015",
  "siren": "109633560",
  "name": "PHENIX",
  "address": "50 RUE TETE D'OR",
  "postalCode": "69006",
  "city": "LYON",
  "department": "69",
  "latitude": null,
  "longitude": null,
  "phone": "07 59 68 65 51",
  "phoneE164": "+33759686551",
  "email": "direction@phenixfrance.fr",
  "website": null,
  "worksForIndividuals": true,
  "domains": [
    "Pompe à chaleur : chauffage",
    "Chauffage et/ou eau chaude solaire",
    "Chauffe-Eau Thermodynamique"
  ],
  "domainsEn": [
    "Heat pump (heating)",
    "Solar heating or hot water",
    "Heat pump water heater"
  ],
  "matchedDomains": [
    "Pompe à chaleur : chauffage"
  ],
  "metaDomains": [
    "Installations d'énergies renouvelables"
  ],
  "certificationBodies": [
    "qualitenr"
  ],
  "qualificationCount": 3,
  "firstCertifiedOn": "2026-10-31",
  "latestCertifiedOn": "2026-10-31",
  "nextExpiryOn": "2027-10-31",
  "qualifications": [
    {
      "code": "41",
      "name": "QualiPAC Chauffage - Pose de pompe à chaleur (PAC aérothermique ou géothermique et chauffe-eau thermodynamique)",
      "certificate": "QualiPAC module Chauffage et ECS",
      "domain": "Pompe à chaleur : chauffage",
      "domainEn": "Heat pump (heating)",
      "metaDomain": "Installations d'énergies renouvelables",
      "metaDomainEn": "Renewable energy installations",
      "certificationBody": "qualitenr",
      "validFrom": "2026-10-31",
      "validUntil": "2027-10-31"
    }
  ],
  "scrapedAt": "2026-11-10T01:34:15.861Z"
}
```

## Comment faire en 3 étapes

1. Ouvrez [le robot sur Apify](https://apify.com/euroscrape/france-certified-companies) (un compte gratuit suffit) et choisissez la liste « rge ».
2. Indiquez vos départements et vos domaines de travaux, puis le nombre maximum d'entreprises.
3. Lancez, puis téléchargez le résultat en CSV, Excel ou JSON, ou appelez-le depuis votre code :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-certified-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"list": "rge", "departments": ["69"], "domains": ["Pompe à chaleur : chauffage"], "maxItems": 20}'
```

Pour la liste Qualiopi, choisissez « training » à la place, avec une région.

## Ce que ça coûte

0,003 $ par entreprise RGE livrée, plus 0,003 $ par lancement. 100 entreprises coûtent donc 0,303 $. Un organisme de formation coûte 0,0015 $, et le profil officiel optionnel 0,002 $ quand il est trouvé. Pas d'abonnement, et un compte Apify gratuit comprend des crédits mensuels qui couvrent les premiers essais.

## Questions fréquentes

**Où trouver la liste des entreprises RGE ?**
Sur l'annuaire France Rénov' de l'ADEME pour une recherche à l'unité, sur data.ademe.fr pour le fichier brut, ou avec ce robot qui rend une liste exportable par département et par domaine.

**Peut-on exporter la liste des artisans RGE en CSV ?**
Oui : le résultat se télécharge en CSV, Excel ou JSON. L'annuaire officiel, lui, ne propose pas d'export.

**Les e-mails et téléphones sont-ils fiables ?**
Ce sont ceux que l'entreprise a déclarés à son organisme certificateur et que l'ADEME publie. Tous ne sont pas renseignés : le résumé indique combien le sont dans votre lot.

**Comment savoir si une qualification RGE est encore valable ?**
Chaque qualification porte sa date de début et de fin de validité, et la ligne indique la prochaine échéance.

**Puis-je avoir seulement les nouvelles entreprises certifiées ?**
Oui, avec le mode suivi : programmez le robot, il ne rend que les entreprises apparues depuis le dernier lancement.

## Pour aller plus loin

- [Base de données des entreprises françaises](entreprises.md) pour qualifier une société par son SIREN
- [Diagnostics énergétiques (DPE)](dpe.md) pour croiser les logements à rénover avec les installateurs de la zone
- [Permis de construire par commune](permis-de-construire.md) pour repérer les chantiers à venir

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md)*
