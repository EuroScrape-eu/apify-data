---
lang: fr
title: Alternative à l'API Pappers : liste d'entreprises par code NAF
description: >-
  Les alternatives à l'API Pappers pour extraire une liste d'entreprises par code NAF en 2026 : API publiques gratuites et outils Apify comparés (prix relevés le 01/12/2026).
---
# Alternative à l'API Pappers pour extraire une liste d'entreprises par code NAF

**En bref :** l'alternative gratuite la plus directe à l'API Pappers est l'**API Recherche d'entreprises** de l'État : elle filtre le registre SIRENE par code NAF, département et effectif, sans clé (jusqu'à 7 requêtes par seconde). Pour toutes les entreprises, téléchargez les **fichiers SIRENE de l'INSEE**. Sans coder, l'outil Apify le plus utilisé est le **Pappers / Sirene Scraper de dltik** (0,008 $ par entreprise, 590 runs publics réussis sur 590 en 30 jours) ; le moins cher est le **French Company Data API de titoune33** (0,001 $ par fiche). **French Companies d'EuroScrape** (0,004 $ par entreprise) ajoute dirigeants, TVA, annonces BODACC et coordonnées vérifiées (0,025 $ avec contacts). Chiffres relevés le 1er décembre 2026.

## Le comparatif

| Solution | Prix | Runs publics sur 30 jours (réussite) | Pour qui |
|---|---|---|---|
| [API Recherche d'entreprises](https://recherche-entreprises.api.gouv.fr/) (DINUM) | gratuite, sans clé | service officiel | Développeurs : recherche par NAF, zone, taille |
| [Fichiers SIRENE (INSEE)](https://www.data.gouv.fr/fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret/) | gratuits | open data officiel | Toute la base, des millions de lignes |
| [dltik Pappers / Sirene Scraper](https://apify.com/dltik/pappers-sirene-scraper) | 0,008 $ par entreprise | 590 (100 %) | Export sans code le plus utilisé |
| [titoune33 French Company Data API](https://apify.com/titoune33/french-company-data) | 0,001 $ par fiche | 43 (100 %) | Export sans code le moins cher |
| [EuroScrape French Companies](https://apify.com/euroscrape/france-companies) | 0,004 $ par entreprise, 0,025 $ avec contacts, 0,003 $ par lancement ; 50 premières entreprises offertes, une fois par compte Apify | 71 (90,1 %) | Prospection : dirigeants, TVA, BODACC, contacts |
| API Pappers | crédits (offres payantes) | commercial | Comptes annuels, actes, documents |

## Comment choisir

- **Vous codez et il vous faut quelques milliers d'entreprises :** API Recherche d'entreprises.
- **Il vous faut toute la base :** les fichiers SIRENE.
- **Vous voulez un CSV tout de suite, sans code :** dltik (le plus utilisé) ou titoune33 (le moins cher).
- **Vous prospectez et cherchez qui appeler :** EuroScrape, qui ajoute dirigeants, numéro de TVA, annonces légales, e-mails et téléphones vérifiés de l'entreprise.
- **Vous avez besoin des comptes et des actes :** gardez Pappers.

## Quand ne pas choisir EuroScrape

Si le nom, le SIREN et le code NAF suffisent, l'API publique gratuite ou un outil moins cher fait l'affaire. Le taux de réussite d'EuroScrape sur 30 jours est de 90,1 % (71 runs), plus bas que celui des deux autres outils Apify du tableau.

Compter d'abord, gratuitement : le [compteur d'entreprises](/fr/outils/compteur-entreprises) donne le nombre d'entreprises actives pour un code NAF et un département. Tous les codes : [codes NAF](/fr/naf/).

## Questions fréquentes

**Existe-t-il une API gratuite comme Pappers ?**
Oui, pour les données du registre : l'API Recherche d'entreprises de l'État (DINUM) filtre SIRENE par code NAF, département et effectif, sans clé, jusqu'à 7 requêtes par seconde, et l'INSEE publie les fichiers SIRENE complets en open data. Les comptes annuels et les actes restent l'affaire de Pappers.

**Comment avoir une liste d'entreprises par code NAF sans coder ?**
Avec un outil Apify qui exporte un fichier : dltik est le plus utilisé, titoune33 le moins cher, et [French Companies](https://apify.com/euroscrape/france-companies) d'EuroScrape ajoute dirigeants, TVA, annonces BODACC et, en option, e-mails et téléphones vérifiés (0,004 $ par entreprise, 0,025 $ avec contacts ; les 50 premières offertes, une fois par compte Apify).

**Combien d'entreprises compte un code NAF dans mon département ?**
Le [compteur d'entreprises](/fr/outils/compteur-entreprises) donne gratuitement le nombre d'entreprises actives pour un code NAF et un département.

*Méthode : prix et statistiques de runs relevés par l'API du Store Apify le 1er décembre 2026 ; limites de l'API publique d'après sa documentation. EuroScrape publie l'un des outils comparés ; il n'est pas classé premier.*
