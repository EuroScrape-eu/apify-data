---
lang: fr
ref: fr-new-companies
title: "Entreprises nouvellement créées en France : la liste"
description: >-
  62 504 créations publiées au BODACC en octobre 2026, +26 % sur un an. Comment obtenir chaque jour la liste des nouvelles entreprises d'un secteur et d'un département.
---
# Liste des entreprises nouvellement créées : par département, par activité, chaque jour

Une entreprise qui vient d'être créée a tout à acheter : un compte bancaire, un expert-comptable, une assurance, un site web, des locaux, des fournisseurs. Les créations sont publiques en France : elles paraissent au BODACC et entrent dans le répertoire Sirene. Le difficile est d'en tirer une liste propre, filtrée sur votre métier et votre zone, et tenue à jour.

## Combien d'entreprises sont créées

Annonces de la rubrique « Créations » du BODACC, par mois de publication (relevé du 12 novembre 2026 par l'API open data du BODACC) :

| Mois | 2025 | 2026 |
|---|---:|---:|
| Juillet | 43 039 | 48 620 |
| Août | 36 460 | 46 589 |
| Septembre | 39 570 | 50 893 |
| Octobre | 49 626 | **62 504** |
| **Janvier à octobre** | **436 749** | **491 719** |

Octobre 2026 est le plus gros mois des deux années : 62 504 annonces, 26 % de plus qu'en octobre 2025. De janvier à octobre, la hausse est de 12,6 %. Les chiffres du jour, mis à jour chaque jour (en anglais) : [créations et liquidations par jour au BODACC](/data/france-company-births-and-liquidations-per-day). Département par département, sur 30 jours et mois par mois : [créations d'entreprises par département](/fr/creations/). La liste de la semaine dans votre département, filtrée par activité : [nouvelles entreprises cette semaine](/fr/outils/creations-semaine). Environ deux annonces sur trois concernent une personne physique (entrepreneur individuel), une sur trois une société. L'Île-de-France en compte 17 424 en octobre, devant l'Auvergne-Rhône-Alpes (7 439) et la Provence-Alpes-Côte d'Azur (5 699).

## Un exemple réel : les restaurants créés depuis le 1er octobre dans le Rhône

Le 12 novembre 2026, le [French Companies Scraper](https://apify.com/euroscrape/france-companies) a cherché les restaurants (code NAF 56.10A) du Rhône créés depuis le 1er octobre :

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["69"],
  "createdAfter": "2026-10-01",
  "maxItems": 200
}
```

Résultat en 60 secondes : **19 entreprises**, dont 10 à Lyon ; 9 SAS, 6 entrepreneurs individuels et 4 SARL ; 18 avec leurs dirigeants. Trois ont une date de création postérieure au jour du relevé (15 et 27 novembre, 1er décembre) : c'est la date de début d'activité déclarée, parfois fixée à l'avance. Coût : environ 0,08 $.

L'API officielle ne sait pas trier par date de création : le robot parcourt les entreprises qui correspondent à vos filtres (jusqu'à 20 000) pour garder celles de la période. Plus la recherche est précise (code NAF, département), plus elle est rapide.

## Recevoir les nouvelles chaque jour ou chaque semaine

Donnez un nom à la recherche (« Monitor name ») et planifiez-la dans Apify (Schedules) : chaque passage ne rend plus que les entreprises **nouvelles** dans vos filtres, ou dont une donnée clé a changé (statut, dirigeants, adresse, activité, effectif, forme juridique), avec une alerte possible sur Telegram, Discord, Slack ou un webhook.

## Celles qui n'ont pas encore de site web

Pour les agences web, les imprimeurs, les fabricants d'enseignes : [No-Website Leads](https://apify.com/euroscrape/no-website-leads) lit les créations publiées au BODACC (et les registres britannique et américains), puis vérifie si un nom de domaine existe au nom de la nouvelle entreprise. Il ne rend que celles qui n'en ont pas, avec activité, adresse et date d'immatriculation. 0,005 $ par entreprise retenue, les 20 premières offertes une fois par compte Apify. Pour les commerces déjà installés, l'outil gratuit [commerces sans site web](/fr/outils/commerces-sans-site-web) donne, ville par ville, la part de coiffeurs, plombiers, électriciens, restaurants et instituts de beauté qui n'ont pas de site à eux (20 grandes villes, relevé de novembre 2026).

## Questions fréquentes

**Les créations d'entreprises sont-elles des données libres ?**
Oui. Le BODACC (DILA) et la base Sirene (INSEE) sont publiés en données ouvertes, sous Licence Ouverte. Les noms des dirigeants et des entrepreneurs individuels sont des données personnelles : utilisez-les dans le respect du RGPD, par exemple en prospection B2B avec un intérêt légitime et une possibilité d'opposition.

**Combien de temps après sa création une entreprise apparaît-elle ?**
L'annonce paraît au BODACC après l'immatriculation, et l'entreprise entre dans Sirene à peu près au même moment ; quelques jours d'écart sont courants. Une recherche planifiée chaque jour rattrape ces retards.

**Peut-on filtrer par effectif ou par chiffre d'affaires ?**
Pour une entreprise qui vient d'être créée, l'effectif et le chiffre d'affaires sont presque toujours vides. Filtrez plutôt par code NAF, département, forme juridique et date de création.

*Sources : BODACC (DILA), API Recherche d'entreprises (DINUM, base Sirene), Licence Ouverte 2.0, lues le 12 novembre 2026. Sans lien avec l'INSEE, la DILA ni l'administration.* Voir aussi : [base de données des entreprises françaises](/fr/entreprises), [entreprises en liquidation](/fr/entreprise-en-liquidation).
