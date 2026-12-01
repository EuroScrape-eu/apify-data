---
lang: fr
ref: euroscrape-mcp
title: Données d'entreprises dans ChatGPT, Claude et Cursor (MCP)
description: >-
  Branchez les robots EuroScrape (SIRENE, BODACC, TVA, DVF, DPE, permis) sur ChatGPT, Claude ou Cursor par MCP : une adresse, connexion Apify, sans code.
---

# Données d'entreprises françaises dans ChatGPT, Claude et Cursor : les robots EuroScrape en MCP

**En bref :** les robots de données EuroScrape (SIRENE, BODACC, TVA intracommunautaire, appels d'offres, DVF, DPE, permis de construire, prix des carburants) deviennent des outils dans Claude, ChatGPT, Cursor et VS Code grâce au serveur MCP d'Apify. Collez l'une des quatre adresses ci-dessous comme serveur MCP distant (un « connecteur personnalisé » dans Claude et ChatGPT), connectez-vous avec un compte Apify gratuit, et chaque robot du pack devient un outil `euroscrape--<robot>` que l'assistant appelle seul : pas de clé d'API à copier, pas de code. Les premiers résultats de la plupart de nos robots sont offerts ; tous les prix sont sur la [page des tarifs](/pricing) (en anglais). Chaque appel lance le robot à ce moment-là sur le registre officiel ou le site en direct. Packs au 1er décembre 2026.

## Les quatre packs {#packs}

Un pack, une adresse. Collez-la une fois et l'assistant reçoit les outils listés dessous ; la [marche à suivre](#brancher) est la même pour tous.

### Prospection et entreprises {#prospection}

Le répertoire SIRENE, les commerces et les entreprises récentes sans site web, la TVA intracommunautaire, l'éditeur d'un site, le BODACC et les entreprises RGE ou Qualiopi. Nom conseillé : `euroscrape-prospection`.

```text
https://mcp.apify.com?tools=euroscrape/france-companies,euroscrape/google-maps-no-website-leads,euroscrape/no-website-leads,euroscrape/vat-validator,euroscrape/company-identity,euroscrape/bodacc-scraper,euroscrape/france-company-signals,euroscrape/france-certified-companies
```

[Ajouter à Cursor](https://cursor.com/install-mcp?name=euroscrape-prospection&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9mcmFuY2UtY29tcGFuaWVzLGV1cm9zY3JhcGUvZ29vZ2xlLW1hcHMtbm8td2Vic2l0ZS1sZWFkcyxldXJvc2NyYXBlL25vLXdlYnNpdGUtbGVhZHMsZXVyb3NjcmFwZS92YXQtdmFsaWRhdG9yLGV1cm9zY3JhcGUvY29tcGFueS1pZGVudGl0eSxldXJvc2NyYXBlL2JvZGFjYy1zY3JhcGVyLGV1cm9zY3JhcGUvZnJhbmNlLWNvbXBhbnktc2lnbmFscyxldXJvc2NyYXBlL2ZyYW5jZS1jZXJ0aWZpZWQtY29tcGFuaWVzIn0%3D) · [Ajouter à VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-prospection%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Ffrance-companies%2Ceuroscrape%2Fgoogle-maps-no-website-leads%2Ceuroscrape%2Fno-website-leads%2Ceuroscrape%2Fvat-validator%2Ceuroscrape%2Fcompany-identity%2Ceuroscrape%2Fbodacc-scraper%2Ceuroscrape%2Ffrance-company-signals%2Ceuroscrape%2Ffrance-certified-companies%22%7D)

- [`euroscrape--france-companies`](https://apify.com/euroscrape/france-companies) — Les entreprises du répertoire SIRENE par activité (code NAF ou secteur), département, code postal ou distance d'une adresse, effectif et chiffre d'affaires ; trouve et vérifie aussi leur site, leurs e-mails et leurs téléphones.
- [`euroscrape--google-maps-no-website-leads`](https://apify.com/euroscrape/google-maps-no-website-leads) — Les commerces et artisans présents sur Google Maps sans site web, par activité et par ville.
- [`euroscrape--no-website-leads`](https://apify.com/euroscrape/no-website-leads) — Les entreprises tout juste immatriculées en France, au Royaume-Uni et aux États-Unis qui n'ont pas encore de site.
- [`euroscrape--vat-validator`](https://apify.com/euroscrape/vat-validator) — Vérifie des numéros de TVA intracommunautaire en masse auprès de VIES : valide ou non, nom et adresse déclarés.
- [`euroscrape--company-identity`](https://apify.com/euroscrape/company-identity) — L'entreprise derrière un site web, lue dans ses mentions légales, avec en option la vérification au registre (France, Royaume-Uni) et le contrôle de la TVA dans VIES.
- [`euroscrape--bodacc-scraper`](https://apify.com/euroscrape/bodacc-scraper) — Le BODACC officiel : immatriculations, ventes de fonds, procédures collectives et radiations, par type, département, mot-clé, SIREN et date.
- [`euroscrape--france-company-signals`](https://apify.com/euroscrape/france-company-signals) — Les signaux de la semaine : créations, procédures collectives et marchés publics gagnés, chaque entreprise rattachée à son SIREN.
- [`euroscrape--france-certified-companies`](https://apify.com/euroscrape/france-certified-companies) — Les entreprises RGE et les organismes Qualiopi, par département, domaine de travaux et date de certification.

Exemples de questions :

- « Liste les entreprises de plomberie du Rhône (69) de 10 à 49 salariés, avec leur site et leur téléphone. »
- « Quels salons de coiffure de Bordeaux n'ont pas de site web ? »
- « Parmi ces 30 SIREN, lesquels ont une procédure collective publiée au BODACC cette année ? »
- « Artisans RGE en pompe à chaleur dans le Finistère (29). »

### Immobilier et construction {#immobilier}

Les ventes DVF, les DPE, les permis de construire et les annonces en cours. Nom conseillé : `euroscrape-immobilier`.

```text
https://mcp.apify.com?tools=euroscrape/france-property-prices,euroscrape/france-energy-ratings,euroscrape/france-building-permits,euroscrape/bienici-scraper
```

[Ajouter à Cursor](https://cursor.com/install-mcp?name=euroscrape-immobilier&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9mcmFuY2UtcHJvcGVydHktcHJpY2VzLGV1cm9zY3JhcGUvZnJhbmNlLWVuZXJneS1yYXRpbmdzLGV1cm9zY3JhcGUvZnJhbmNlLWJ1aWxkaW5nLXBlcm1pdHMsZXVyb3NjcmFwZS9iaWVuaWNpLXNjcmFwZXIifQ%3D%3D) · [Ajouter à VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-immobilier%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Ffrance-property-prices%2Ceuroscrape%2Ffrance-energy-ratings%2Ceuroscrape%2Ffrance-building-permits%2Ceuroscrape%2Fbienici-scraper%22%7D)

- [`euroscrape--france-property-prices`](https://apify.com/euroscrape/france-property-prices) — Les ventes immobilières DVF depuis 2021 : prix, prix au m² et adresse, par commune ou autour d'une adresse.
- [`euroscrape--france-energy-ratings`](https://apify.com/euroscrape/france-energy-ratings) — Les diagnostics de performance énergétique (DPE, ADEME) autour d'une adresse ou dans une commune, par étiquette.
- [`euroscrape--france-building-permits`](https://apify.com/euroscrape/france-building-permits) — Les permis de construire (Sitadel) : projets de logements et de locaux par commune, département ou rayon.
- [`euroscrape--bienici-scraper`](https://apify.com/euroscrape/bienici-scraper) — Les annonces Bien'ici : prix, prix au m², surface, pièces, classe énergie, baisses de prix.

Exemples de questions :

- « Prix médian au m² des appartements vendus à Nantes en 2025. »
- « Logements classés F ou G à moins de 500 m de la gare Lille-Flandres. »
- « Projets de 20 logements ou plus autorisés autour de Bordeaux depuis 6 mois. »
- « Maisons à vendre à Rennes sous 300 000 € avec une baisse de prix. »

### Marchés publics {#marches}

Les appels d'offres français et européens, ouverts ou attribués. Nom conseillé : `euroscrape-marches-publics`.

```text
https://mcp.apify.com?tools=euroscrape/boamp-scraper,euroscrape/eu-public-tenders
```

[Ajouter à Cursor](https://cursor.com/install-mcp?name=euroscrape-marches-publics&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9ib2FtcC1zY3JhcGVyLGV1cm9zY3JhcGUvZXUtcHVibGljLXRlbmRlcnMifQ%3D%3D) · [Ajouter à VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-marches-publics%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Fboamp-scraper%2Ceuroscrape%2Feu-public-tenders%22%7D)

- [`euroscrape--boamp-scraper`](https://apify.com/euroscrape/boamp-scraper) — Les appels d'offres du BOAMP par mot-clé, département, type de marché, code CPV, montant et date limite.
- [`euroscrape--eu-public-tenders`](https://apify.com/euroscrape/eu-public-tenders) — Les appels d'offres européens et britanniques : TED, BOAMP, attributions françaises (DECP), marchés allemands et Find a Tender.

Exemples de questions :

- « Appels d'offres ouverts en services informatiques dans le Nord (59), publiés cette semaine. »
- « Marchés de travaux de plus de 500 000 € encore ouverts en Gironde (33). »

### Prix et consommation {#prix}

Carburants, rappels de produits, Vinted, hôtels et vols pas chers. Nom conseillé : `euroscrape-prix`.

```text
https://mcp.apify.com?tools=euroscrape/france-fuel-prices,euroscrape/rappelconso-scraper,euroscrape/vinted-scraper,euroscrape/google-hotels-prices,euroscrape/ryanair-low-fares
```

[Ajouter à Cursor](https://cursor.com/install-mcp?name=euroscrape-prix&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9mcmFuY2UtZnVlbC1wcmljZXMsZXVyb3NjcmFwZS9yYXBwZWxjb25zby1zY3JhcGVyLGV1cm9zY3JhcGUvdmludGVkLXNjcmFwZXIsZXVyb3NjcmFwZS9nb29nbGUtaG90ZWxzLXByaWNlcyxldXJvc2NyYXBlL3J5YW5haXItbG93LWZhcmVzIn0%3D) · [Ajouter à VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-prix%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Ffrance-fuel-prices%2Ceuroscrape%2Frappelconso-scraper%2Ceuroscrape%2Fvinted-scraper%2Ceuroscrape%2Fgoogle-hotels-prices%2Ceuroscrape%2Fryanair-low-fares%22%7D)

- [`euroscrape--france-fuel-prices`](https://apify.com/euroscrape/france-fuel-prices) — Les prix des carburants dans 10 000 stations (flux officiel), les moins chères d'abord autour d'une ville, d'un code postal ou d'un point GPS.
- [`euroscrape--rappelconso-scraper`](https://apify.com/euroscrape/rappelconso-scraper) — Les rappels de produits officiels (RappelConso, DGCCRF) par catégorie, marque, mot-clé, date ou code-barres.
- [`euroscrape--vinted-scraper`](https://apify.com/euroscrape/vinted-scraper) — Les annonces Vinted de tous les pays Vinted, par recherche, prix, état et marque.
- [`euroscrape--google-hotels-prices`](https://apify.com/euroscrape/google-hotels-prices) — Les prix des hôtels pour une destination et des dates, avec le prix sur chaque site de réservation.
- [`euroscrape--ryanair-low-fares`](https://apify.com/euroscrape/ryanair-low-fares) — Les vols Ryanair les moins chers depuis un aéroport sous un prix plafond, ou le jour le moins cher du mois.

Exemples de questions :

- « Gazole le moins cher à moins de 10 km de Lyon, hors autoroute. »
- « Rappels de produits pour bébé publiés ce mois-ci. »
- « Nike Air Max 90 à moins de 40 € sur Vinted en France, en Allemagne et en Italie. »
- « Vols Ryanair à moins de 30 € au départ de Marseille en janvier. »

Composez votre pack : chacun de nos 60+ robots s'ajoute à l'adresse sous la forme `euroscrape/<nom-du-robot>`, séparé par des virgules. La liste complète est sur [notre page Apify](https://apify.com/euroscrape), et le [guide en anglais](/guides/euroscrape-mcp-claude-chatgpt-cursor) propose six packs, dont les entreprises étrangères et les sites d'occasion européens.

## Brancher un pack sur votre assistant {#brancher}

Les menus sont cités tels qu'ils apparaissent dans l'interface en anglais.

### Claude {#claude}

1. Dans Claude, ouvrez **Customize › Connectors**, puis **Add › Add custom connector**.
2. Donnez un nom (celui conseillé sous le pack), collez l'adresse du pack et cliquez sur **Add**.
3. Connectez-vous à Apify (ou créez un compte gratuit) et cliquez sur **Allow**.
4. Dans une conversation, activez le connecteur depuis **+ › Connectors**.

Un connecteur personnalisé ne se modifie pas : pour changer de pack, supprimez-le et ajoutez la nouvelle adresse. En offre Team ou Enterprise, c'est un Owner ou un Primary Owner qui ajoute les connecteurs personnalisés.

### ChatGPT {#chatgpt}

1. Activez le **Developer mode** dans les réglages de ChatGPT : la zone de saisie se borde d'orange.
2. Ouvrez **Settings › Apps & Connectors › Create**. Si **Create** n'apparaît pas, vérifiez le Developer mode et rechargez la page.
3. Remplissez **Name** (par exemple EuroScrape prospection), une courte **Description**, l'adresse du pack dans **MCP Server URL**, et choisissez **OAuth** sous **Authentication**. Ni client ID ni secret.
4. Cliquez sur **Create**, connectez-vous à Apify et autorisez l'accès.
5. Dans une conversation, ouvrez **+ › More** et choisissez le connecteur.

ChatGPT garde la liste des outils lue à la création du connecteur : un connecteur par pack.

### Claude Code {#claude-code}

Ici avec le pack Marchés publics :

```bash
claude mcp add --transport http euroscrape-marches-publics "https://mcp.apify.com?tools=euroscrape/boamp-scraper,euroscrape/eu-public-tenders"
```

Tapez ensuite `/mcp` dans Claude Code et connectez-vous à Apify.

### Cursor et VS Code {#cursor}

Cliquez sur **Ajouter à Cursor** ou **Ajouter à VS Code** sous un pack, ou ajoutez-le à la main puis connectez-vous à Apify quand l'éditeur le demande.

`.cursor/mcp.json` :

```json
{
  "mcpServers": {
    "euroscrape-marches-publics": {
      "url": "https://mcp.apify.com?tools=euroscrape/boamp-scraper,euroscrape/eu-public-tenders"
    }
  }
}
```

`.vscode/mcp.json` :

```json
{
  "servers": {
    "euroscrape-marches-publics": {
      "type": "http",
      "url": "https://mcp.apify.com?tools=euroscrape/boamp-scraper,euroscrape/eu-public-tenders"
    }
  }
}
```

### Autres clients MCP {#autres-clients}

Ajoutez l'adresse du pack comme serveur distant en Streamable HTTP. Si le client ne sait pas se connecter par OAuth, envoyez votre jeton d'API Apify dans un en-tête `Authorization: Bearer` et gardez-le hors des fichiers partagés.

## Quelle question, quel outil {#outils}

| Votre question | Outil | Pack |
|---|---|---|
| Les entreprises d'un secteur dans un département, avec site et téléphone | `euroscrape--france-companies` | [Prospection](#prospection) |
| Les commerces sans site web | `euroscrape--google-maps-no-website-leads` | [Prospection](#prospection) |
| Ce numéro de TVA est-il valide ? | `euroscrape--vat-validator` | [Prospection](#prospection) |
| Quelle entreprise édite ce site ? | `euroscrape--company-identity` | [Prospection](#prospection) |
| Cette entreprise est-elle en procédure collective ? | `euroscrape--bodacc-scraper` | [Prospection](#prospection) |
| Les artisans RGE d'un département | `euroscrape--france-certified-companies` | [Prospection](#prospection) |
| Le prix de vente des logements d'une commune | `euroscrape--france-property-prices` | [Immobilier](#immobilier) |
| Les DPE d'un quartier | `euroscrape--france-energy-ratings` | [Immobilier](#immobilier) |
| Les permis de construire autour d'une ville | `euroscrape--france-building-permits` | [Immobilier](#immobilier) |
| Les appels d'offres ouverts | `euroscrape--boamp-scraper` | [Marchés publics](#marches) |
| Le carburant le moins cher autour de moi | `euroscrape--france-fuel-prices` | [Prix](#prix) |
| Les rappels de produits du mois | `euroscrape--rappelconso-scraper` | [Prix](#prix) |

## Un exemple {#exemple}

Avec le pack Prospection branché, demandez : *« Liste les entreprises de plomberie du Rhône de 10 à 49 salariés, avec leur site et leur téléphone. »*

1. L'assistant choisit `euroscrape--france-companies`, lit son schéma d'entrée et le remplit seul : code NAF 43.22A (travaux d'installation d'eau et de gaz), département 69, tranches de 10 à 19 et de 20 à 49 salariés, recherche du site et des contacts activée.
2. Le robot interroge le répertoire SIRENE, puis cherche le site de chaque entreprise et le vérifie (le SIREN doit figurer dans les mentions légales) avant d'en tirer e-mails et téléphones.
3. L'assistant répond avec la liste et peut l'exporter en CSV.

Ce sont les données brutes du robot : rien n'est résumé de notre côté. La page [Liste des entreprises françaises](/fr/entreprises) montre une entrée et un extrait de sortie réels.

## Questions fréquentes {#faq}

**Faut-il une clé d'API Apify ?** Non. Claude, ChatGPT, Cursor et VS Code se connectent à Apify par OAuth quand vous ajoutez un pack. Le jeton ne sert qu'aux clients MCP sans OAuth.

**Est-ce gratuit pour essayer ?** Le compte Apify est gratuit et les premiers résultats de la plupart de nos robots sont offerts. Tous les prix sont sur la [page des tarifs](/pricing).

**Les données sont-elles à jour ?** Chaque appel lance le robot à ce moment-là. Les registres officiels gardent leur rythme (DVF est mis à jour deux fois par an) ; les robots d'annonces et de prix lisent les sites en direct.

**L'assistant peut-il utiliser d'autres robots ?** Seuls les robots présents dans l'adresse deviennent des outils. Pour les entreprises étrangères, les sites d'occasion européens ou les vols, voyez les six packs du [guide en anglais](/guides/euroscrape-mcp-claude-chatgpt-cursor), ou ajoutez `euroscrape/<nom-du-robot>` à l'adresse.

**ChatGPT n'affiche pas un robot ajouté à l'adresse : pourquoi ?** ChatGPT garde la liste des outils lue à la création du connecteur. Créez un nouveau connecteur avec la nouvelle adresse.

Voir aussi : [le guide en anglais et ses six packs](/guides/euroscrape-mcp-claude-chatgpt-cursor) · [Liste des entreprises françaises](/fr/entreprises) · [Entreprises en liquidation](/fr/entreprise-en-liquidation) · [Prix de l'immobilier](/fr/prix-immobilier) · [Tous nos robots sur Apify](https://apify.com/euroscrape)
