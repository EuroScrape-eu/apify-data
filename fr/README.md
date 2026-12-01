---
lang: fr
description: >-
  Les robots EuroScrape sur données publiques françaises, expliqués en français : prix immobilier (DVF), DPE,
  permis de construire, prix des carburants, entreprises (SIRENE), marchés publics. Payés au résultat sur Apify.
---
# Les robots EuroScrape en français

EuroScrape publie vingt robots de collecte de données sur [Apify](https://apify.com/euroscrape), une plateforme où chacun se lance en un clic, s'appelle comme une API et se paie au résultat, sans abonnement. Six d'entre eux lisent des données publiques françaises. Leur documentation complète est en anglais ; ces pages expliquent en français ce qu'ils donnent, avec un exemple du jour et ce que ça coûte.

| Robot | Ce qu'il rend | Prix |
|---|---|---|
| [Prix immobilier (DVF)](prix-immobilier.md) | Les ventes réellement enregistrées d'une ville : prix, surface, prix au m², classe énergie, résumé par ville | 0,0005 $ par vente |
| [DPE](dpe.md) | Les diagnostics énergie officiels d'une ville, et ses passoires thermiques | 0,001 $ par diagnostic |
| [Permis de construire](permis-de-construire.md) | Les chantiers autorisés dans une commune ou un département, avec la société qui les dépose | 0,003 $ par permis |
| [Entreprises RGE et organismes Qualiopi](entreprises-rge.md) | La liste officielle des entreprises RGE par département et domaine, avec téléphone et e-mail | 0,003 $ par entreprise |
| [Prix des carburants](prix-carburants.md) | Les stations autour d'une ville, de la moins chère à la plus chère, avec la date de chaque prix | 0,001 $ par station |
| [Entreprises (SIRENE)](entreprises.md) | Un fichier d'entreprises par activité, département et taille, avec contacts en option | 0,004 $ par entreprise |
| [Marchés publics](marches-publics.md) | Les appels d'offres ouverts (TED, BOAMP) et les marchés attribués, avec alertes | 0,003 $ par avis |

Chaque robot a aussi un lancement prêt à l'emploi en français sur Apify : [prix immobilier par commune](https://apify.com/euroscrape/france-property-prices/examples/prix-immobilier-ventes-reelles-par-commune), [DPE par commune](https://apify.com/euroscrape/france-energy-ratings/examples/dpe-par-commune-classes-energie), [permis de construire par commune](https://apify.com/euroscrape/france-building-permits/examples/permis-de-construire-par-commune), [carburants autour d'une ville](https://apify.com/euroscrape/france-fuel-prices/examples/prix-carburants-autour-d-une-ville), [entreprises par code NAF et département](https://apify.com/euroscrape/france-companies/examples/liste-entreprises-par-code-naf-et-departement), [appels d'offres par mot-clé et département](https://apify.com/euroscrape/eu-public-tenders/examples/appels-d-offres-par-mot-cle-et-departement).

## Sans rien lancer

[Le carburant le moins cher aujourd'hui dans 20 villes de France](../data/prix-carburants-villes.md), une page refaite chaque jour par le robot des carburants.

[Lyon : prix demandés et prix de vente, arrondissement par arrondissement](prix-annonces-vs-ventes-lyon.md) : 2 700 annonces (498 de neuf écartées) face à 10 356 ventes DVF, mesure du 30 novembre 2026.

[Prix demandés et prix de vente dans 23 grandes villes : le classement](prix-annonces-vs-ventes.md) : annonces contre ventes DVF, ancien contre ancien, mesure du 30 novembre 2026.

[Paris : prix demandés et prix de vente, arrondissement par arrondissement](prix-annonces-vs-ventes-paris.md) : 6 000 annonces face à 47 513 ventes DVF, mesure du 30 novembre 2026.

[Marseille : prix demandés et prix de vente, arrondissement par arrondissement](prix-annonces-vs-ventes-marseille.md) : 4 800 annonces (1 264 de neuf écartées) face à 16 831 ventes DVF, mesure du 30 novembre 2026.

[Toulouse : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-toulouse.md) : 1 653 annonces (87 de neuf écartées) face à 10 457 ventes DVF, mesure du 30 novembre 2026.

[Nice : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-nice.md) : 1 200 annonces (149 de neuf écartées) face à 11 417 ventes DVF, mesure du 30 novembre 2026.

[Nantes : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-nantes.md) : 1 175 annonces (163 de neuf écartées) face à 6 090 ventes DVF, mesure du 30 novembre 2026.

[Montpellier : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-montpellier.md) : 885 annonces (86 de neuf écartées) face à 6 122 ventes DVF, mesure du 30 novembre 2026.

[Bordeaux : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-bordeaux.md) : 1 371 annonces face à 5 494 ventes DVF, mesure du 30 novembre 2026.

[Rennes : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-rennes.md) : 808 annonces (405 de neuf écartées) face à 4 328 ventes DVF, mesure du 30 novembre 2026.

[Grenoble : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-grenoble.md) : 600 annonces (4 de neuf écartées) face à 3 825 ventes DVF, mesure du 30 novembre 2026.

[Lille : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-lille.md) : 600 annonces (11 de neuf écartées) face à 3 743 ventes DVF, mesure du 30 novembre 2026.

[Toulon : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-toulon.md) : 600 annonces (126 de neuf écartées) face à 2 871 ventes DVF, mesure du 30 novembre 2026.

[Saint-Étienne : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-saint-etienne.md) : 600 annonces (4 de neuf écartées) face à 4 173 ventes DVF, mesure du 30 novembre 2026.

[Le Havre : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-le-havre.md) : 688 annonces (23 de neuf écartées) face à 2 620 ventes DVF, mesure du 30 novembre 2026.

[Clermont-Ferrand : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-clermont-ferrand.md) : 600 annonces (10 de neuf écartées) face à 2 790 ventes DVF, mesure du 30 novembre 2026.

[Tours : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-tours.md) : 792 annonces (344 de neuf écartées) face à 2 611 ventes DVF, mesure du 30 novembre 2026.

[Rouen : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-rouen.md) : 600 annonces (40 de neuf écartées) face à 2 958 ventes DVF, mesure du 30 novembre 2026.

[Nîmes : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-nimes.md) : 600 annonces (51 de neuf écartées) face à 2 668 ventes DVF, mesure du 30 novembre 2026.

[Le Mans : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-le-mans.md) : 600 annonces (114 de neuf écartées) face à 1 994 ventes DVF, mesure du 30 novembre 2026.

[Limoges : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-limoges.md) : 600 annonces face à 2 203 ventes DVF, mesure du 30 novembre 2026.

[Perpignan : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-perpignan.md) : 600 annonces (62 de neuf écartées) face à 2 610 ventes DVF, mesure du 30 novembre 2026.

[Orléans : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-orleans.md) : 600 annonces (161 de neuf écartées) face à 2 066 ventes DVF, mesure du 30 novembre 2026.

[Amiens : prix demandés et prix de vente, code postal par code postal](prix-annonces-vs-ventes-amiens.md) : 689 annonces (4 de neuf écartées) face à 1 361 ventes DVF, mesure du 30 novembre 2026.

## Un septième, pour les sites web

[Impressum & Legal Notice Scraper](https://apify.com/euroscrape/company-identity) lit les mentions légales d'un site et rend la société qui est derrière (raison sociale, SIREN, TVA, dirigeants, contacts), vérifiée au registre pour la France et le Royaume-Uni : [trouver la société derrière un site web](https://apify.com/euroscrape/company-identity/examples/trouver-la-societe-derriere-un-site-web).

## Dans ChatGPT, Claude ou Cursor

[Brancher les robots sur votre assistant par MCP](donnees-entreprises-chatgpt-claude-mcp.md) : quatre packs prêts à coller (prospection, immobilier, marchés publics, prix), une connexion Apify, sans code. L'assistant lance lui-même le bon robot.

## Les autres robots

Vols (Google Flights, Ryanair), hôtels, électricité en Europe, occasion (Vinted, Kleinanzeigen, 18 pays), entreprises britanniques, numéros de TVA, technologies des sites web, avis d'applications : [la liste complète, en anglais](../README.md).

---

*[EuroScrape](https://apify.com/euroscrape) · [English](../README.md)*
