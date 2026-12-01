---
lang: nl
ref: fr-plumbers
title: Lijst van Franse loodgieters en elektriciens, met RGE-label
description: >-
  Exporteer Franse loodgieters- en elektrotechnische bedrijven uit het officiële SIRENE-register per gebied en personeelsomvang, met RGE-label, btw-nummer en jaarcijfers.
---
# Lijst van Franse loodgieters en elektriciens: installateurs exporteren per gebied, omvang en RGE-label

Wie warmtepompen, ketels, gereedschap, software of verzekeringen aan Franse installateurs wil verkopen, begint met één vraag: wie zijn het en hoeveel zijn het er? Het officiële bedrijvenregister geeft het antwoord gratis, als u het als lijst weet te krijgen. Deze gids geeft de echte cijfers voor twee vakgebieden, loodgieterswerk (NAF-code 43.22A) en elektrische installatie (NAF-code 43.21A), en laat zien hoe u ze exporteert met de [French Companies Scraper](https://apify.com/euroscrape/france-companies), een niet-officiële tool op Apify die de officiële open data leest.

## Hoeveel het er zijn (officieel register, 9 november 2026)

Aantallen uit de overheids-API Recherche d'entreprises, alleen actieve bedrijven, opgevraagd op 9 november 2026:

| | Loodgieterswerk (43.22A) | Elektra (43.21A) |
|---|---|---|
| Bedrijven met 1 tot 2 werknemers | 8.499 | meer dan 10.000 |
| 3 tot 5 werknemers | 3.649 | 5.611 |
| 6 tot 9 werknemers | 1.660 | 2.752 |
| 10 werknemers of meer | 1.454 | 3.299 |
| Met RGE-label (elke omvang) | 6.965 | 5.607 |
| RGE en 10 werknemers of meer | 907 | 1.089 |

Dat zijn 15.262 loodgietersbedrijven met personeel en meer dan 21.000 elektrotechnische installateurs (de officiële zoekfunctie stopt met tellen bij 10.000 in de kleinste klasse). Het RGE-label («Reconnu Garant de l'Environnement») is het label dat Franse huishoudens nodig hebben om overheidssteun voor energierenovatie te krijgen: een RGE-installateur is de natuurlijke klant voor warmtepompen, isolatie en zonne-installaties.

Waar ze zitten, geteld naar bedrijven met personeel die hun hoofdkantoor of een vestiging in het departement hebben: bij loodgieterswerk staan Parijs (782), Seine-Saint-Denis (760), Val-de-Marne (557), Bouches-du-Rhône (551) en Val-d'Oise (541) bovenaan; bij elektra Seine-Saint-Denis (1.365), Parijs (1.112), Rhône (1.014), Val-d'Oise (982) en Bouches-du-Rhône (957).

## Een echt record

Uit een run van 9 november 2026 (loodgieterswerk, Rhône, 10 tot 49 werknemers, alleen RGE), één record, ingekort; de namen van de bestuurders zijn hier weggelaten:

```json
{
  "siren": "444879100",
  "name": "INITIALES",
  "status": "active",
  "createdAt": "2002-12-19",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "43.22A",
  "nafLabel": "Travaux d’installation d’eau et de gaz en tous locaux",
  "employees": { "code": "11", "label": "10 à 19 salariés", "min": 10, "max": 19, "year": 2024 },
  "openEstablishmentsCount": 2,
  "headquarters": { "siret": "44487910000022", "city": "LYON", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2025, "revenue": 3325646, "netIncome": 20215, "revenueDisclosed": true },
  "vatNumber": "FR53444879100",
  "labels": ["RGE"]
}
```

Een zoekopdracht per departement levert ook bedrijven op die elders hun hoofdkantoor hebben maar een vestiging in het gebied, en die vestiging staat in de lijst: in dezelfde run verscheen een bedrijf met hoofdkantoor in Parijs vanwege zijn vestiging in de Rhône.

## De invoer

Alle RGE-loodgietersbedrijven met 10 tot 49 werknemers in de Rhône:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["69"],
  "employeeRanges": ["11", "12"],
  "labels": ["rge"],
  "maxItems": 500
}
```

Voeg `"43.21A"` toe aan `nafCodes` voor elektriciens, `"43.22B"` voor installateurs van verwarming en airconditioning, of geef meerdere departementen op. Zet `findContacts` op `true` om de eigen website, e-mailadressen en telefoonnummers van elk bedrijf toe te voegen: een website wordt alleen bewaard wanneer het SIREN-nummer van het bedrijf erop staat, wat de Franse wet voorschrijft. De [voorbeeldpagina](/examples/france-companies/) (in het Engels) heeft een echt uitvoerbestand, en de [gids over de API voor Franse bedrijfsgegevens](/nl/franse-bedrijfsgegevens-api) vergelijkt de andere manieren om dezelfde gegevens te krijgen.

## Prijzen

$ 4 per 1.000 bedrijven, plus $ 25 per 1.000 bedrijven alleen wanneer een website en contactgegevens worden gevonden, en $ 0,003 per gestarte run. De 907 RGE-loodgieters met 10 werknemers of meer kosten ongeveer $ 3,60 zonder contactgegevens. Geen abonnement.

## Veelgestelde vragen

**Staat het RGE-label in de officiële gegevens?**
Ja. De overheidsgids markeert bedrijven die het RGE-label hebben, en de Actor geeft het terug in `labels` en kan erop filteren (`"labels": ["rge"]`).

**Waarom tellen de aantallen per departement op tot meer dan het landelijke totaal?**
Omdat een bedrijf met vestigingen in meerdere departementen in elk daarvan meetelt. De landelijke cijfers in de tabel tellen elk bedrijf één keer. Wilt u alleen bedrijven met het hoofdkantoor in uw gebied, zet dan `headquartersInArea` op `true`.

**Kan ik alleen nieuwe installateurs krijgen?**
Ja: stel `createdAfter` in, of geef de zoekopdracht een monitornaam en plan haar wekelijks in om alleen bedrijven te krijgen die nog niet eerder zijn geleverd, met meldingen via Telegram, Slack, Discord of een webhook.

**Mag ik deze gegevens voor prospectie gebruiken?**
De SIRENE-gegevens zijn openbare open data onder de Licence Ouverte. Namen van bestuurders zijn persoonsgegevens: gebruik ze in overeenstemming met de AVG (gerechtvaardigd belang, recht van bezwaar). Bedrijven die hebben gevraagd niet te worden verspreid, worden niet geleverd.

*Gegevensbron: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Niet verbonden met het INSEE, de ADEME of een bedrijvendatabank. Deze pagina bestaat ook [in het Engels](/guides/french-plumbers-electricians-list); een Frans overzicht staat op [/fr/entreprises](/fr/entreprises).*
