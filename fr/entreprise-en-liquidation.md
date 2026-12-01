---
lang: fr
ref: fr-insolvency
title: "Entreprise en liquidation ? Vérifier une liste au BODACC"
description: >-
  Une société en liquidation reste « active » dans SIRENE. Contrôlez gratuitement une liste de SIREN au BODACC, ou filtrez tout un secteur.
---
# Vérifier si une entreprise est en liquidation : une société ou toute une liste

Une société placée en liquidation judiciaire ne disparaît pas du répertoire SIRENE le jour du jugement. Elle reste « active » jusqu'à la clôture de la procédure et sa radiation, souvent des mois plus tard. Le jugement, lui, est publié au **BODACC**.

Mesure du 12 novembre 2026 : sur les 91 sociétés dont la liquidation a été ouverte au BODACC entre le 2 et le 6 novembre 2026 (les 100 premières annonces de la semaine), **76 étaient encore actives** dans le registre officiel des entreprises, 15 seulement marquées fermées. Un fichier tiré du seul registre garde plus de huit de ces sociétés sur dix.

## Combien d'entreprises sont concernées

En octobre 2026, le BODACC a publié 22 129 annonces de procédures collectives, dont 8 037 jugements d'ouverture : 5 505 liquidations judiciaires, 2 342 redressements judiciaires et 155 sauvegardes. Le même mois, 6 691 annonces ont clôturé une procédure pour insuffisance d'actif. Ce sont des nombres d'annonces, lus dans l'API open data du BODACC le 12 novembre 2026 ; une société peut en avoir plusieurs. Mois par mois depuis 2025 et par région (en anglais) : [5 505 liquidations ouvertes en octobre 2026](/articles/27-french-liquidations-bodacc). Les 30 derniers jours et l'évolution sur un an, département par département : [liquidations judiciaires par département](/fr/liquidations/). Être prévenu quand un client ou un fournisseur y passe : [alerte de liquidation sur une liste de SIREN](/fr/alerte-liquidation-fournisseur). Voir les entreprises touchées cette semaine dans un département : [liquidations de la semaine](/fr/outils/liquidations-semaine). Pour reprendre des actifs ou une clientèle : [la liste des entreprises en liquidation judiciaire](/fr/liste-entreprises-liquidation).

## Contrôler une société ou une liste, gratuitement

- **Une société :** cherchez son SIREN sur le site du BODACC ou dans l'annuaire des entreprises (annuaire-entreprises.data.gouv.fr), qui affiche les procédures collectives.
- **Jusqu'à 100 sociétés :** collez les SIREN ou SIRET dans le [contrôle de SIREN en masse](/fr/outils/verifier-siren). Pour chaque numéro, il lit l'état au registre et la dernière annonce de procédure collective au BODACC, directement auprès des deux API publiques depuis votre navigateur, et fournit un CSV.

## Filtrer tout un secteur ou une grande liste

Le [French Companies Scraper](https://apify.com/euroscrape/france-companies) ajoute le contrôle BODACC à toute recherche ou liste de SIREN, sans surcoût :

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["13"],
  "legalProceedings": true,
  "proceedingsFilter": "exclude",
  "maxItems": 500
}
```

- `"proceedingsFilter": "exclude"` retire d'un fichier de prospection les sociétés en sauvegarde, redressement ou liquidation.
- `"proceedingsFilter": "only"` ne garde qu'elles : veille risque, recouvrement, reprise d'actifs.
- Avec `"sirens": [...]`, il contrôle votre propre liste (fournisseurs, clients, export CRM) ; avec un nom de veille, il ne signale que ce qui a changé depuis le dernier passage.

Chaque fiche reçoit `inCollectiveProceedings`, un `proceedingsStatus` (sauvegarde, redressement, liquidation, plan de redressement, plan de cession, clôture) et jusqu'à dix événements `collectiveProceedings` datés, avec le lien vers l'annonce officielle. Prix : 4 $ les 1 000 sociétés, sans abonnement ; les 50 premières sont offertes, une fois par compte Apify.

## Questions fréquentes

**Pourquoi une société en liquidation apparaît-elle encore active ?**
SIRENE dit si une société existe, pas où en sont ses procédures. Elle n'est marquée fermée qu'à sa radiation, après la clôture.

**Redressement et liquidation, est-ce pareil ?**
Non. En redressement judiciaire, la société continue son activité pendant que le tribunal cherche un plan. La liquidation met fin à l'activité. L'outil et le robot les distinguent.

**Les données du BODACC sont-elles libres ?**
Oui. Le BODACC est publié par la DILA en open data, sous Licence Ouverte.

*Sources : BODACC (DILA) et API Recherche d'entreprises (DINUM), Licence Ouverte 2.0, lues le 12 novembre 2026. Sans lien avec la DILA, l'INSEE ou un tribunal.* In English: [is a French company in liquidation?](/guides/french-company-insolvency-check).
