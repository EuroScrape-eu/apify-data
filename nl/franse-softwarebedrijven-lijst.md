---
lang: nl
ref: fr-software
title: Lijst van Franse softwarebedrijven, per regio en omvang
description: >-
  Exporteer Franse software- en IT-bedrijven uit het officiële SIRENE-register per regio, departement en personeelsomvang, met jaarcijfers en btw-nummer.
---
# Lijst van Franse softwarebedrijven: IT-bedrijven exporteren per regio, omvang en jaarcijfers

Wervingsbureaus, investeerders, SaaS-leveranciers en bureaus die partners in Frankrijk zoeken, hebben dezelfde lijst nodig: softwarebedrijven met personeel, waar ze zitten en hoe groot ze zijn. Het officiële bedrijvenregister heeft die, onder NAF-code 62.01Z (computerprogrammering). Deze gids geeft de echte cijfers en laat zien hoe u ze exporteert met de [French Companies Scraper](https://apify.com/euroscrape/france-companies), een niet-officiële tool op Apify die de officiële open data leest.

## Hoeveel het er zijn (officieel register, 9 november 2026)

Aantallen uit de overheids-API Recherche d'entreprises, actieve bedrijven met NAF-code 62.01Z, opgevraagd op 9 november 2026:

| Omvang | Softwarebedrijven |
|---|---|
| 1 tot 2 werknemers | 5.285 |
| 3 tot 5 werknemers | 2.064 |
| 6 tot 9 werknemers | 1.185 |
| 10 tot 19 werknemers | 1.138 |
| 20 tot 49 werknemers | 758 |
| 50 werknemers of meer | 348 |

Dat zijn 10.778 programmeerbedrijven met personeel, waarvan 2.244 met 10 werknemers of meer. Nog eens ruim 10.000 actieve bedrijven met deze code hebben geen geregistreerde personeelsklasse, en 652 geven nul werknemers op (zzp'ers, holdings en nieuwe bedrijven): laat het personeelsfilter leeg om ze mee te nemen.

In totaal hebben ongeveer **101.200 verschillende actieve bedrijven** code 62.01Z (16 november 2026), geteld op SIREN. Eén landelijke zoekopdracht laat dat niet zien: de API telt maar tot 10.000. We telden één zoekopdracht per departement op, en Parijs per postcode: Parijs 27.885, Hauts-de-Seine 6.743, Rhône 5.553, Bouches-du-Rhône 4.168. Een bedrijf met vestigingen in meerdere departementen telt in elk ervan mee: opgeteld 125.100, zonder dubbele SIREN 101.200 (Parijs: 23.667 verschillende). De [teller voor Franse bedrijven](/tools/french-company-counter) maakt deze som live voor elke NAF-code.

Waar ze zitten, geteld naar bedrijven met personeel die hun hoofdkantoor of een vestiging in het departement hebben: Parijs (3.661), Hauts-de-Seine (1.295), Rhône (794), Bouches-du-Rhône (513), Val-de-Marne (485) en Gironde (463). Verwante codes passen in dezelfde zoekopdracht: 62.02A (IT-advies), 62.03Z (beheer van computerfaciliteiten), 58.29C (uitgeven van software).

## Een echt record

Uit een run van 9 november 2026 (code 62.01Z, Rhône, 50 tot 199 werknemers), één record, ingekort; de namen van de bestuurders zijn hier weggelaten:

```json
{
  "siren": "387495799",
  "name": "VISIATIV SOLUTIONS ENTREPRISE",
  "status": "active",
  "createdAt": "1992-05-04",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "companyCategory": "GE",
  "nafCode": "62.01Z",
  "nafLabel": "Programmation informatique",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 15,
  "headquarters": { "siret": "38749579900067", "city": "CHARBONNIERES-LES-BAINS", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 84495737, "netIncome": 3817639, "revenueDisclosed": true },
  "vatNumber": "FR27387495799",
  "labels": ["Qualiopi", "training organization"]
}
```

`companyCategory` is de INSEE-categorie voor de onderneming als geheel, inclusief de groep: een dochter met 100 tot 199 mensen kan door haar groep «GE» (grote onderneming) zijn. Gebruik `employees` voor de omvang van de rechtspersoon zelf.

## De invoer

Alle programmeerbedrijven met 20 tot 99 werknemers in Auvergne-Rhône-Alpes en Occitanie:

```json
{
  "nafCodes": ["62.01Z"],
  "regions": ["84", "76"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000
}
```

Zet `findContacts` op `true` om de eigen website, e-mailadressen en telefoonnummers van elk bedrijf toe te voegen: een website wordt alleen bewaard wanneer het SIREN-nummer van het bedrijf erop staat, wat de Franse wet voorschrijft. De [voorbeeldpagina](/examples/france-companies/) (in het Engels) heeft een echt uitvoerbestand, en de [gids over de API voor Franse bedrijfsgegevens](/nl/franse-bedrijfsgegevens-api) vergelijkt de andere manieren om dezelfde gegevens te krijgen.

## Prijzen

$ 4 per 1.000 bedrijven, plus $ 25 per 1.000 bedrijven alleen wanneer een website en contactgegevens worden gevonden, en $ 0,003 per gestarte run. De 2.244 programmeerbedrijven met 10 werknemers of meer kosten ongeveer $ 9 zonder contactgegevens. Geen abonnement.

## Veelgestelde vragen

**Kan ik zien wie personeel werft of geld ophaalt?**
Niet rechtstreeks: het register geeft personeelsklassen, oprichtingsdata en gepubliceerde jaarrekeningen. Plan dezelfde zoekopdracht maandelijks in met een monitornaam om te zien welke bedrijven van personeelsklasse, adres of rechtsvorm zijn veranderd.

**Waarom tellen de aantallen per departement op tot meer dan het landelijke totaal?**
Omdat een bedrijf met kantoren in meerdere departementen in elk daarvan meetelt. De landelijke cijfers in de tabel tellen elk bedrijf één keer. Wilt u alleen bedrijven met het hoofdkantoor in uw gebied, zet dan `headquartersInArea` op `true`.

**Zijn er jaarcijfers voor elk bedrijf?**
Alleen voor bedrijven die hun jaarrekening hebben gepubliceerd. Vertrouwelijke jaarrekeningen komen terug als `null`, niet als 0, zodat «onbekend» en «nul» van elkaar te onderscheiden zijn.

**Mag ik dit voor prospectie gebruiken?**
De SIRENE-gegevens zijn openbare open data onder de Licence Ouverte. Namen van bestuurders zijn persoonsgegevens: gebruik ze in overeenstemming met de AVG (gerechtvaardigd belang, recht van bezwaar). Bedrijven die hebben gevraagd niet te worden verspreid, worden niet geleverd.

*Gegevensbron: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Niet verbonden met het INSEE of een bedrijvendatabank. Deze pagina bestaat ook [in het Engels](/guides/french-software-companies-list); een Frans overzicht staat op [/fr/entreprises](/fr/entreprises).*
