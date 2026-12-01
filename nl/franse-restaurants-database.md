---
lang: nl
ref: fr-restaurants
title: Database van Franse restaurants, per stad en omvang
description: >-
  Exporteer Franse restaurantbedrijven uit het officiële SIRENE-register per stad, departement en personeelsomvang, met jaarcijfers, btw-nummer en labels.
---
# Database van Franse restaurants: restaurantbedrijven exporteren per stad, omvang en jaarcijfers

Voedselgroothandels, kassa- en reserveringssoftware, betaaldienstverleners, wervingsbureaus en verzekeraars verkopen aan dezelfde klanten: Franse restaurants met personeel. Het officiële bedrijvenregister vermeldt ze allemaal, met activiteitencode, omvang, hoofdkantoor en gepubliceerde jaarrekeningen. Deze gids geeft de echte cijfers voor traditionele restaurants (NAF-code 56.10A) en laat zien hoe u ze exporteert met de [French Companies Scraper](https://apify.com/euroscrape/france-companies), een niet-officiële tool op Apify die de officiële open data leest.

## Hoeveel het er zijn (officieel register, 9 november 2026)

Aantallen uit de overheids-API Recherche d'entreprises, actieve bedrijven met NAF-code 56.10A, opgevraagd op 9 november 2026:

| Omvang | Restaurantbedrijven |
|---|---|
| 1 tot 9 werknemers | meer dan 30.000 (de officiële zoekfunctie stopt met tellen bij 10.000 in elk van de drie klassen) |
| 10 tot 19 werknemers | 9.096 |
| 20 tot 49 werknemers | 3.169 |
| 50 werknemers of meer | 353 |

Meer dan 42.000 traditionele restaurantbedrijven hebben dus personeel, en 12.618 daarvan hebben 10 werknemers of meer: de middelgrote zelfstandigen en kleine groepen die software, apparatuur en diensten inkopen.

Waar ze zitten, geteld naar bedrijven met personeel die hun hoofdkantoor of een vestiging in het departement hebben: Parijs (8.720), Bouches-du-Rhône (2.292), Hauts-de-Seine (2.200), Rhône (2.152), Alpes-Maritimes (2.060) en Nord (1.765). Fastfood heeft een eigen code (56.10C) en kan aan dezelfde zoekopdracht worden toegevoegd.

## Een echt record

Uit een run van 9 november 2026 (traditionele restaurants, Parijs, 50 tot 199 werknemers), één record, ingekort; de namen van de bestuurders zijn hier weggelaten:

```json
{
  "siren": "489358366",
  "name": "MSM 1888 (ANNETTE ET VICTOR)",
  "status": "active",
  "createdAt": "2006-03-30",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "56.10A",
  "nafLabel": "Restauration traditionnelle",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 29,
  "headquarters": { "siret": "48935836600024", "city": "PARIS", "department": "75", "regionName": "Île-de-France" },
  "latestFinances": { "year": 2024, "revenue": 19870779, "netIncome": 4121464, "revenueDisclosed": true },
  "vatNumber": "FR92489358366",
  "labels": ["food safety inspected (Alim'Confiance)", "gender equality index published"]
}
```

Het aantal open vestigingen onderscheidt een enkel restaurant van een groep (hier 29 locaties). In dezelfde run had een ander Parijs restaurantbedrijf het biologische label uit het register van het Agence Bio.

## De invoer

Alle traditionele restaurantbedrijven met 20 tot 99 werknemers in Parijs en Hauts-de-Seine, met website en contactgegevens:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["75", "92"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000,
  "findContacts": true
}
```

Een website wordt alleen bewaard wanneer het SIREN-nummer van het bedrijf erop staat, wat de Franse wet voor bedrijfswebsites voorschrijft; daarna worden er e-mailadressen, telefoonnummers en sociale profielen van gelezen. Omzet en nettoresultaat komen mee wanneer het bedrijf zijn jaarrekening heeft gepubliceerd, en als `null` (nooit 0) wanneer die vertrouwelijk is. De [voorbeeldpagina](/examples/france-companies/) (in het Engels) heeft een echt uitvoerbestand, en de [gids over de API voor Franse bedrijfsgegevens](/nl/franse-bedrijfsgegevens-api) vergelijkt de andere manieren om dezelfde gegevens te krijgen.

## Prijzen

$ 4 per 1.000 bedrijven, plus $ 25 per 1.000 bedrijven alleen wanneer een website en contactgegevens worden gevonden, en $ 0,003 per gestarte run. De 3.169 restaurants met 20 tot 49 werknemers kosten ongeveer $ 12,70 zonder contactgegevens. Geen abonnement.

## Veelgestelde vragen

**Geeft dit elk restaurant in een straat, zoals een kaart dat doet?**
Nee. Het geeft bedrijven die met een restaurantactiviteitencode zijn geregistreerd, met hun hoofdkantoor en de vestigingen in uw gebied. Gebruik voor locaties met beoordelingen en openingstijden een Google Maps-tool; gebruik voor het bedrijf erachter (rechtspersoon, omvang, jaarcijfers, btw) het register.

**Waarom tellen de aantallen per departement op tot meer dan het landelijke totaal?**
Omdat een groep met restaurants in meerdere departementen in elk daarvan meetelt. De landelijke cijfers in de tabel tellen elk bedrijf één keer. Wilt u alleen bedrijven met het hoofdkantoor in uw gebied, zet dan `headquartersInArea` op `true`.

**Kan ik alleen pas geopende restaurants krijgen?**
Ja: stel `createdAfter` in, of geef de zoekopdracht een monitornaam en plan haar wekelijks in om alleen nieuwe bedrijven te krijgen, met meldingen via Telegram, Slack, Discord of een webhook.

**Mag ik dit voor commerciële prospectie gebruiken?**
De SIRENE-gegevens zijn openbare open data onder de Licence Ouverte. Namen van bestuurders zijn persoonsgegevens: gebruik ze in overeenstemming met de AVG (gerechtvaardigd belang, recht van bezwaar). Bedrijven die hebben gevraagd niet te worden verspreid, worden niet geleverd.

*Gegevensbron: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Niet verbonden met het INSEE of een bedrijvendatabank. Deze pagina bestaat ook [in het Engels](/guides/french-restaurants-database); een Frans overzicht staat op [/fr/entreprises](/fr/entreprises).*
