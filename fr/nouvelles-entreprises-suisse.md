---
lang: fr
title: Nouvelles entreprises suisses : liste de la FOSC en CSV
description: Liste des nouvelles entreprises suisses issues de la FOSC (SOGC) : IDE, forme juridique, canton, capital, but. Filtre par canton. 20 lignes gratuites.
---
# Nouvelles entreprises en Suisse : comment obtenir la liste en tableau

Chaque jour ouvrable, la Feuille officielle suisse du commerce (FOSC, en allemand FOSC/SHAB, en italien FUSC) publie les entreprises inscrites au registre du commerce : raison sociale, numéro IDE, forme juridique, siège, adresse, but et capital. Tout cela est public et gratuit. Ce qui manque, c'est une **liste** : aucune page officielle ne répond par un tableau à « les sociétés créées cette semaine à Genève et dans le canton de Vaud avec au moins 100 000 CHF de capital ».

Cette page explique honnêtement quelles options existent pour obtenir une **liste de nouvelles entreprises suisses**, et où se place le [Switzerland New Companies Scraper](https://apify.com/euroscrape/switzerland-companies), un outil non officiel qui tourne sur Apify et lit la FOSC telle que la Confédération la publie.

## Les options pour obtenir les entreprises nouvelles

- **Zefix (zefix.ch).** L'index central des raisons de commerce, gratuit et officiel, tenu par l'Office fédéral de la justice. Idéal pour retrouver une entreprise que vous connaissez déjà, par nom ou par numéro IDE, et suivre le lien vers l'extrait du registre cantonal. C'est une recherche unitaire, pas un moyen de lister ce qui a été inscrit la semaine dernière.
- **La FOSC elle-même (shab.ch).** Gratuite et officielle, publiée chaque jour ouvrable. Chaque inscription, modification et radiation y figure sous forme de publication, quelques jours après l'entrée au registre. On peut chercher et lire les publications une à une ; construire une liste oblige à ouvrir chacune d'elles.
- **Le portail officiel des publications (amtsblattportal.ch).** Il offre une interface de programmation vers les publications. C'est le bon point de départ si vous codez vous-même : il faut parcourir les publications, lire le XML de chacune et transformer le texte en champs.
- **Les registres du commerce cantonaux.** Chaque canton tient le sien et fournit les extraits officiels. Ils font foi pour une entreprise précise, mais ne servent pas à comparer plusieurs cantons.
- **Les bases de données commerciales.** Des services par abonnement avec moteur de recherche, données financières et export. Ils valent le coup si vous en exploitez les options chaque jour.
- **Le scraper FOSC sur Apify.** Une entrée avec filtres (période, cantons, forme juridique, mots-clés, capital) et une ligne propre par publication, payée au résultat, sans abonnement.

Utilisez la FOSC ou Zefix quand vous devez lire ou citer une publication, ou vérifier une entreprise précise. Utilisez le scraper quand vous voulez **toutes les entreprises nouvelles d'un canton ou d'un secteur** sous forme de lignes, chaque jour ou chaque semaine : prospection commerciale, études de marché, alertes pour fiduciaires, banques ou fournisseurs.

Il ne sert pas à chercher une entreprise existante par son nom (utilisez Zefix) et ne renvoie ni e-mail ni téléphone, puisque la FOSC ne les publie pas.

Combien d'entreprises sont inscrites dans chaque canton, jour par jour et mis à jour chaque jour ouvré (en allemand) : [nouvelles entreprises par canton](/de/neue-firmen/).

## Ce que contient chaque ligne

Raison sociale et traductions éventuelles, numéro IDE, forme juridique (SA, Sàrl, entreprise individuelle, association, succursale…), siège et canton, adresse complète, but social tel que publié, capital et capital libéré en francs, option de renonciation au contrôle restreint, office du registre, langue de la publication, date de publication et lien vers la publication officielle et son XML. Pour les entreprises individuelles, les noms de personnes physiques sont omis dans les exemples publics de ce site.

## Un exemple réel

Extrait de la FOSC du 6 novembre 2026, une Sàrl de Genève (champs raccourcis) :

```json
{
  "type": "incorporation",
  "name": "FB Création SARL",
  "uid": "CHE-234.177.761",
  "legalFormLocal": "Société à responsabilité limitée",
  "seat": "Genève",
  "canton": "GE",
  "addressLine": "Rue de Lyon 45, 1203 Genève",
  "capitalChf": 20000,
  "capitalPaidChf": 20000,
  "registryOffice": "Registre du commerce du Canton de Genève",
  "language": "fr",
  "publicationDate": "2026-11-06",
  "sogcUrl": "https://www.shab.ch/#!/search/publications/detail/acc1dfe0-0a7a-43d8-80d3-10ea78c68c33"
}
```

Et à quoi ressemble une journée entière : ce 6 novembre 2026, la FOSC contenait 236 publications de nouvelles entreprises, lues en deux minutes. Zurich en comptait 47, Vaud 22, Genève 20, Argovie 20, Zoug 18 et Berne 18. 99 (42 %) étaient des Sàrl ou GmbH, 78 (33 %) des entreprises individuelles et 35 (15 %) des SA ou AG. Le capital médian était de 20 000 CHF, le minimum légal d'une Sàrl. 173 publications étaient en allemand, 55 en français et 8 en italien.

La [page d'exemple](/examples/switzerland-companies/) contient l'entrée et la sortie complètes. Pour mieux comprendre les sources, voyez le [guide des données d'entreprises suisses et de la FOSC](/guides/swiss-company-data-sogc) (en anglais).

## Obtenir la liste en trois étapes

1. Ouvrez le [Switzerland New Companies Scraper](https://apify.com/euroscrape/switzerland-companies) sur Apify (un compte gratuit suffit).
2. Choisissez la période, les cantons et le type d'événement (inscription, modification, radiation).
3. Lancez l'exécution et téléchargez le résultat en CSV, Excel ou JSON, ou programmez-la chaque jour ouvrable.

Exemple d'entrée, pour les sociétés inscrites la semaine passée à Zurich, Genève et Vaud :

```json
{
  "daysBack": 7,
  "cantons": ["ZH", "GE", "VD"],
  "eventTypes": ["incorporation"],
  "maxItems": 50
}
```

Si vous travaillez aussi sur la France, consultez la [base de données des entreprises françaises](/fr/entreprises).

## Tarif

0,004 $ par entreprise et 0,003 $ par exécution. Les 20 premières entreprises de chaque exécution sont gratuites, ainsi que la ligne de synthèse. Une journée complète comme le 6 novembre (236 entreprises) coûterait environ 0,87 $. Pas d'abonnement ; les nouveaux comptes Apify reçoivent un crédit mensuel gratuit pour essayer.

## Questions fréquentes

**D'où viennent les données ?**
De la Feuille officielle suisse du commerce, via l'API publique du portail des publications. L'outil n'est ni officiel ni affilié à la Confédération.

**À quelle fréquence y a-t-il de nouvelles entreprises ?**
La FOSC paraît chaque jour ouvrable. Vous pouvez lancer l'outil tous les jours pour ne recevoir que les inscriptions récentes.

**Puis-je filtrer par canton, capital ou forme juridique ?**
Oui : par canton, période, forme juridique, mots-clés du but social et capital.

**Y a-t-il un e-mail ou un téléphone ?**
Non. La FOSC ne publie pas ces données. Pour trouver le site d'une entreprise, vous pouvez le combiner avec d'autres outils.

**Existe-t-il une liste gratuite des entreprises suisses ?**
La FOSC et Zefix sont gratuits, mais ils se consultent publication par publication. Cet outil les transforme en lignes ; les 20 premières de chaque exécution ne coûtent rien.

[Essayer le Switzerland New Companies Scraper sur Apify](https://apify.com/euroscrape/switzerland-companies)
