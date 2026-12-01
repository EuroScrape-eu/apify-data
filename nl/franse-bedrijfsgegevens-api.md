---
lang: nl
ref: fr-companies-api
title: Franse bedrijfsgegevens via API: SIRENE-export per NAF-code
description: >-
  Exporteer Franse bedrijven uit het officiële SIRENE-register per NAF-code, gebied en personeelsomvang, met bestuurders, btw-nummer en geverifieerde contactgegevens. Betalen per bedrijf.
---
# Franse bedrijfsgegevens via API: het SIRENE-register exporteren per activiteit, gebied en omvang

Elk bedrijf in Frankrijk heeft een SIREN-nummer en een vermelding in het nationale register: activiteitencode (NAF), adres van het hoofdkantoor, personeelsklasse, oprichtingsdatum, rechtsvorm en bestuurders. De gegevens zijn openbaar, gratis en worden dagelijks bijgewerkt. Het lastige is om ze als schone lijst te krijgen: de officiële zoek-API beantwoordt één vraag tegelijk en stopt bij 10.000 resultaten, de volledige bestanden zijn groot en ruw, en geen van beide vertelt wat de website van een bedrijf is of hoe u het bereikt.

Deze gids vergelijkt de mogelijkheden eerlijk en laat zien waar de [French Companies Scraper](https://apify.com/euroscrape/france-companies) past. Het is een niet-officiële tool die op Apify draait en de officiële open data leest. Deze pagina bestaat ook [in het Engels](/guides/french-company-data-api) en [in het Frans](/fr/entreprises).

Wilt u weten hoeveel bedrijven een sector in een departement telt? De gratis [bedrijventeller](/tools/french-company-counter) (in het Engels) vraagt het register live op.

## De mogelijkheden voor Franse bedrijfsgegevens

- **De officiële API Recherche d'entreprises** (beheerd door de digitale dienst van de Franse overheid). Gratis, zonder sleutel, met dezelfde gegevens als de openbare gids annuaire-entreprises.data.gouv.fr. Ideaal om een bekend SIREN-nummer op te zoeken of een kleine zoekopdracht te doen. Elke zoekopdracht stopt bij 10.000 resultaten, en paginering, limieten en het opschonen van codes doet u zelf.
- **De SIRENE-API van het INSEE en de volledige bestanden.** De gezaghebbende bron en gratis, met een account voor de API. De volledige bestanden bevatten elk bedrijf en elke vestiging, maar u downloadt en verwerkt grote bestanden en koppelt ze daarna aan andere bronnen voor bestuurders of jaarcijfers.
- **Commerciële bedrijvendatabanken.** Abonnementsdiensten op basis van dezelfde registers, met een verzorgde interface, jaarrekeningen en exports. Geschikt wanneer u hun extra's nodig hebt en ze dagelijks gebruikt.
- **De French Companies Scraper op Apify.** Eén invoer met filters (NAF-codes of een trefwoord, departementen, postcodes, regio's, personeelsomvang, omzet, oprichtingsdatum, rechtsvorm, officiële labels) en één schoon record per bedrijf. Wanneer een zoekopdracht boven de grens van 10.000 resultaten zou uitkomen, splitst hij die zelf op per departement, personeelsklasse en activiteit, zodat u een hele sector kunt exporteren. U betaalt per bedrijf, zonder abonnement.

Gebruik de officiële API als u één bedrijf of een kleine gratis zoekopdracht nodig hebt. Gebruik de scraper als u een lijst nodig hebt voor verkoop, marktonderzoek of leverancierscontrole, in een spreadsheet of rechtstreeks in uw CRM.

**Per sector, met echte aantallen uit het register:** [loodgieters en elektriciens, met het RGE-label](/nl/franse-loodgieters-elektriciens-lijst) · [restaurants](/nl/franse-restaurants-database) · [softwarebedrijven](/nl/franse-softwarebedrijven-lijst).

## Wat een record bevat

SIREN, naam, status, oprichtingsdatum en leeftijd van het bedrijf, rechtsvorm, bedrijfscategorie (mkb, middelgroot, groot), NAF-code met omschrijving, personeelsklasse met numerieke grenzen, hoofdkantoor met SIRET, adres, departement, regio en coördinaten, de vestigingen die bij uw gebied passen, laatste omzet en nettoresultaat wanneer die zijn gepubliceerd (vertrouwelijke jaarrekeningen komen terug als `null`, niet als 0), het btw-identificatienummer, officiële labels zoals RGE, cao's en links naar de openbare gids. Bestuurders worden meegeleverd wanneer het register ze vermeldt.

Drie opties voegen toe wat het register niet geeft:

- **Website en contactgegevens.** De Actor zoekt de eigen website van het bedrijf en bewaart die alleen als `verified_siren` wanneer het SIREN-nummer van het bedrijf op de site staat, wat de Franse wet voor elke bedrijfswebsite voorschrijft. Daarna leest hij e-mailadressen, telefoonnummers en sociale profielen van de startpagina, de juridische vermeldingen en de contactpagina.
- **Insolventiecontrole (BODACC).** Een bedrijf in liquidatie staat in SIRENE nog als actief totdat het wordt uitgeschreven. De controle voegt beschermingsprocedures, surseance, liquidatie en gerechtelijke plannen toe, met data en een link naar de officiële bekendmaking, zodat u ze uit een prospectlijst kunt halen of juist alleen die bedrijven volgt in een risicobewaking.
- **Bedrijfscontrole (KYB).** Het btw-nummer wordt gecontroleerd in VIES, het register van de Europese Commissie, en een lijst `riskFlags` noemt eenvoudige feiten: activiteit beëindigd, hoofdkantoor gesloten, lopende gerechtelijke procedure, btw-nummer ongeldig, minder dan zes maanden geleden opgericht, nettoverlies, drie jaar geen jaarrekening.

## Een echt voorbeeld

Uit een run van 29 september 2026, één record, ingekort. Het register verandert dagelijks: deze waarden gelden alleen voor die run.

```json
{
  "siren": "501542021",
  "name": "SYSTEMES SOLAIRES",
  "status": "active",
  "createdAt": "2007-12-07",
  "legalForm": { "code": "5599", "label": "SA à conseil d'administration (s.a.i.)" },
  "companyCategory": "PME",
  "nafCode": "43.22B",
  "nafLabel": "Travaux d’installation d’équipements thermiques et de climatisation",
  "employees": { "code": "12", "label": "20 à 49 salariés", "min": 20, "max": 49, "year": 2023 },
  "openEstablishmentsCount": 251,
  "headquarters": { "siret": "50154202100057", "city": "COURNON-D'AUVERGNE", "department": "63", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 36754436, "netIncome": 9196836 },
  "vatNumber": "FR02501542021",
  "labels": ["RGE"]
}
```

En wat een paar runs kunnen laten zien: op 2 november 2026 bleek uit zes runs op NAF-code 10.71C (bakkerijen) dat in zes grote departementen ongeveer één op de tien bakkerijen na 1 januari 2025 is opgericht, van 7,7 % in de Gironde tot 11,7 % in Bouches-du-Rhône, de meeste als SAS. Elke run duurde 21 tot 70 seconden. Meer van zulke cijfers staan in de [artikelen](/articles/) (in het Engels).

## De invoer

Alle loodgietersbedrijven (NAF 43.22A) met 10 tot 49 werknemers in de Isère, met website en contactgegevens:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["38"],
  "employeeRanges": ["11", "12"],
  "maxItems": 100,
  "findContacts": true
}
```

De [voorbeeldpagina](/examples/france-companies/) (in het Engels) toont deze invoer met een echt uitvoerbestand. Plan dezelfde zoekopdracht wekelijks in met een monitornaam en u krijgt alleen nieuwe bedrijven en bedrijven waarvan de kerngegevens zijn gewijzigd (status, bestuurders, adres, activiteit, personeelsomvang of rechtsvorm), met meldingen via Telegram, Discord, Slack of een webhook.

## Prijzen

$ 4 per 1.000 bedrijven, plus $ 25 per 1.000 bedrijven alleen wanneer een website en contactgegevens worden gevonden, en $ 0,003 per gestarte run. De insolventie- en btw-controles kosten niets extra. Er is geen abonnement: een lijst van 500 bedrijven zonder contactgegevens kost ongeveer $ 2.

## Veelgestelde vragen

**Mag ik Franse bedrijfsgegevens gebruiken?**
De gegevens van SIRENE en het RNE zijn openbare open data onder de Licence Ouverte. Namen van bestuurders zijn persoonsgegevens: gebruik ze in overeenstemming met de AVG, bijvoorbeeld voor B2B-prospectie met een gerechtvaardigd belang en een recht van bezwaar. Bedrijven die hebben gevraagd niet te worden verspreid, worden niet geleverd.

**Kan ik meer dan 10.000 bedrijven krijgen?**
Ja. Wanneer een zoekopdracht boven de officiële grens zou uitkomen, splitst de Actor die op per departement, personeelsklasse en activiteit en voegt hij de resultaten samen.

**Hoe actueel zijn de gegevens?**
De officiële API wordt dagelijks bijgewerkt vanuit het INSEE en het INPI, en elke run leest haar live.

**Kan een AI-agent hem aanroepen?**
Ja. Voeg `https://mcp.apify.com?tools=euroscrape/france-companies` toe aan Claude, Cursor of een andere MCP-client, of roep `POST https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items` aan vanuit uw code.

*Gegevensbron: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Niet verbonden met het INSEE, het INPI of een bedrijvendatabank.*

Moet u de btw-nummers van een leverancierslijst controleren? Zie de [bulkcontrole van btw-nummers in VIES](/guides/bulk-vat-number-check) (in het Engels).
