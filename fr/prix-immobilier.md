---
lang: fr
title: DVF API : prix de vente réels par ville et par adresse
description: >-
  Une API DVF prête à l'emploi : ventes immobilières réelles par ville ou adresse, prix au m², classe énergie. Payé au résultat, essai gratuit.
---
# DVF API : les ventes immobilières réelles d'une ville, prix au m² et tendances

Les annonces disent ce que les vendeurs demandent. Le fichier des *Demandes de valeurs foncières* (DVF), publié par l'État, dit ce qui a été payé : chaque vente enregistrée chez le notaire, avec son prix, sa surface et son adresse. Ce robot le lit pour vous, ville par ville.

**On lui donne** : une ville ou un code postal, et si on veut des années et un type de bien (appartement, maison).

**Il rend** : une ligne par vente (date, prix, surface, prix au m², nombre de pièces, adresse, type de bien, neuf ou ancien, classe énergie quand le diagnostic est connu : 264 des 500 ventes de l'exemple, loyer indicatif au m² et rendement brut), et un résumé par ville : prix médian, prix médian au m², surface médiane, par type de bien et par année, part du neuf, rues les plus actives.

**Pour qui** : agents immobiliers, investisseurs, acheteurs qui veulent le vrai prix d'un quartier et pas celui des annonces.

## Exemple : Grenoble, le 8 octobre 2026

Lancé sur un ordinateur portable, 6 secondes, 500 ventes livrées sur 4 916 trouvées.

| | Ventes | Prix médian | Prix médian au m² | Surface médiane |
|---|---|---|---|---|
| Appartements | 4 791 | 131 350 € | 2 500 € | 60 m² |
| Maisons | 125 | 330 000 € | 3 437 € | 92 m² |

Par année : 2 479 ventes en 2024 (appartements à 2 522 €/m², maisons à 365 000 € en médiane), 2 437 en 2025 (2 500 €/m², 313 500 €). Part du neuf : 1,2 %.

Une ligne de résultat ressemble à ceci :

```json
{
  "date": "2025-12-31",
  "price": 160000,
  "propertyType": "apartment",
  "surface": 109,
  "rooms": 3,
  "pricePerM2": 1468,
  "postalCode": "38000",
  "city": "Grenoble"
}
```

Les prix médians au m² et leur évolution 2024-2025 dans 37 grandes villes : [prix immobilier par ville](/fr/prix-immobilier-villes/).

## Les solutions gratuites, et ce que le robot ajoute

Le fichier DVF est gratuit et il faut le connaître : la Direction générale des finances publiques le publie sur data.gouv.fr, et l'application de consultation app.dvf.etalab.gouv.fr permet de regarder les ventes sur une carte. C'est suffisant pour regarder une rue ou un quartier à la main.

Le robot sert quand vous voulez **des données prêtes à exploiter** plutôt qu'un fichier de plusieurs millions de lignes à nettoyer : une ville, un code postal ou une adresse avec un rayon, des filtres (années, type de bien, surface, prix, pièces, neuf), le prix au m² déjà calculé, un résumé par type de bien et par année, la classe énergie quand le diagnostic correspond, et un export JSON, CSV ou Excel. Il s'appelle comme une API depuis votre code ou un tableur, et avec un `monitorName` il ne livre que les ventes nouvelles depuis le dernier lancement.

## Comment obtenir les prix de vente d'une ville en 3 étapes

1. **Choisir la zone** : une ville, un code postal, ou une adresse avec un rayon en mètres pour les ventes autour d'un bien.
2. **Choisir les filtres** : années, appartement ou maison, fourchette de surface ou de prix.
3. **Lancer et lire** : depuis Apify ou avec l'appel `curl` ci-dessous. Le résumé donne le prix médian au m² ; les lignes donnent chaque vente avec sa date.

## Ce que ça coûte

0,0005 $ par vente livrée, plus 0,003 $ par lancement ; les 20 premières ventes de chaque lancement sont offertes. Les 500 ventes ci-dessus : environ 0,24 $. Pas d'abonnement ; le plan gratuit d'Apify suffit pour essayer.

## Lancer le robot

- Sur Apify, avec la documentation complète en anglais : [apify.com/euroscrape/france-property-prices](https://apify.com/euroscrape/france-property-prices)
- Un lancement prêt à l'emploi, en français : [prix immobilier, ventes réelles par commune](https://apify.com/euroscrape/france-property-prices/examples/prix-immobilier-ventes-reelles-par-commune)

Depuis votre code, avec votre jeton Apify (Console → Settings → Integrations) :

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-property-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["Grenoble"], "years": [2024, 2025], "propertyTypes": ["apartment"]}'
```

## D'où viennent les données

Du fichier DVF de la Direction générale des finances publiques (Licence Ouverte), croisé avec les diagnostics de performance énergétique de l'ADEME quand l'adresse correspond. Les ventes sont publiques, mais les acheteurs et vendeurs n'y figurent pas : le robot ne livre aucun nom de particulier.

Pour aller plus loin : [les logements classés F ou G se vendent 16 % moins cher au m²](../articles/12-dvf-dpe-energy-discount.md), mesuré sur 2 518 ventes d'appartements.

## Questions fréquentes

**Existe-t-il une API DVF gratuite ?** Les données DVF sont gratuites (data.gouv.fr), et plusieurs services les exposent. Le robot est une API prête à l'emploi avec filtres, prix au m² et résumé, payée au résultat.

**Les ventes sont-elles à l'adresse ?** Oui, l'adresse de chaque vente est celle publiée dans le fichier DVF, et on peut chercher autour d'une adresse avec un rayon. Les acheteurs et vendeurs n'y figurent pas.

**Quel est le décalage avec la réalité ?** Le fichier DVF est publié avec plusieurs mois de retard : il décrit des ventes passées, pas les annonces du jour. La date de chaque vente est dans chaque ligne.

**Peut-on connaître le prix au m² d'une rue ?** Oui : en filtrant autour d'une adresse, on obtient les ventes voisines et leur prix au m², et le résumé en donne la médiane.

**Y a-t-il un abonnement ?** Non : on paie chaque vente livrée, plus quelques millièmes de dollar par lancement.

À lire aussi : [les diagnostics énergie (DPE)](dpe.md) pour croiser classe énergie et prix, et [les entreprises françaises](entreprises.md).

**[Lancer le robot sur Apify](https://apify.com/euroscrape/france-property-prices)**

**Prix demandés ou prix payés ?** [Le classement de 23 grandes villes](prix-annonces-vs-ventes.md). À Lyon, pour l'ancien, les annonces dépassent les ventes DVF de +1 % à +16 % selon l'arrondissement : [la comparaison du 30 novembre 2026](prix-annonces-vs-ventes-lyon.md). À Bordeaux, de +6 % à +21 % selon le code postal : [la comparaison de Bordeaux](prix-annonces-vs-ventes-bordeaux.md). À Paris, de +2 % (15e) à +15 % (1er) : [la comparaison de Paris](prix-annonces-vs-ventes-paris.md). À Marseille, de +4 % (7e) à +56 % (15e), où plus d'une annonce sur quatre est un programme neuf : [la comparaison de Marseille](prix-annonces-vs-ventes-marseille.md). Et par code postal : [Toulouse](prix-annonces-vs-ventes-toulouse.md) (+12 % à +39 %), [Nice](prix-annonces-vs-ventes-nice.md) (+20 % à +30 %), [Montpellier](prix-annonces-vs-ventes-montpellier.md) (+7 % à +27 %) et [Nantes](prix-annonces-vs-ventes-nantes.md) (0 à +6 %).

---

*Un robot de la collection [EuroScrape](https://apify.com/euroscrape) · [les autres pages en français](README.md) · [English](../examples/france-property-prices/README.md)*
