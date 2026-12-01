---
lang: en
title: "French Building Permits Data (Sitadel): Who Builds Where"
description: >-
  France's Sitadel register lists every building permit granted: 100,130 homes on 8,137 permits to companies since 1 June 2026, by département, with each developer's SIREN.
---
# French building permits data (Sitadel): new projects by town, with the company behind each

**In short:** France publishes every building permit it grants in **Sitadel**, the open register of the statistics office of the ministry in charge of housing (SDES), refreshed once a month under the Licence Ouverte. From 1 June 2026 to 10 November 2026, companies and public bodies obtained **8,137 housing permits** for **100,130 homes** (6,949 applicants, each counted once per département). Each permit names the company (developer, social landlord, property company) with its SIREN number: a list of construction projects before the first shovel, and of who is building them.

## Where companies build the most (1 June 2026 to 10 November 2026)

Housing permits granted to legal entities, counted on 1 December 2026:

| # | Département | Permits | Homes | Applicant with the most homes |
|---|---|---|---|---|
| 1 | Hauts-de-Seine (92) | 99 | 5,643 | ACCUEIL IMMOBILIER |
| 2 | Ille-et-Vilaine (35) | 197 | 4,780 | OMNIUM CONSTRUCTIONS DEVELOP LOCATIONS |
| 3 | Rhône (69) | 213 | 3,732 | BOUYGUES IMMOBILIER |
| 4 | Nord (59) | 227 | 3,429 | TISSERIN PROMOTION |
| 5 | Haute-Garonne (31) | 145 | 3,414 | GA PROMOTION |
| 6 | Val-de-Marne (94) | 100 | 3,358 | ALFORTVILLE BABEUF |
| 7 | Seine-Saint-Denis (93) | 85 | 3,119 | CDC HABITAT |
| 8 | Alpes-Maritimes (06) | 118 | 2,478 | NICE ARENA |
| 9 | Yvelines (78) | 95 | 2,428 | SCCV RUE DES ARTS |
| 10 | Bouches-du-Rhône (13) | 194 | 2,413 | BOUYGUES IMMOBILIER |

Hauts-de-Seine alone accounts for 5.6% of the homes. The average permit covers 12 homes. Towns with the most homes permitted to companies include Rennes (2,386), Toulouse (1,607), Marseille (1,089) and Nice (1,073). Every département, with its most active developers and towns: [building permits by département](/data/france-building-permits-by-department); in French, one page per département: [permis de construire par département](/fr/permis-construire/).

## What one permit looks like

A real record returned by the Actor (Grenoble, January 2026): an 18-home building, 5 of them social rentals, filed by a build-to-sell company.

```json
{
  "permitNumber": "03818525U1068",
  "permitType": "building permit",
  "status": "authorized",
  "authorizedAt": "2026-01-12",
  "worksStartedAt": null,
  "applicantType": "company",
  "applicant": { "name": "57 BLUM", "siren": "988734208", "legalForm": "SCCV (build-to-sell real-estate company)", "activityCode": "41.10D" },
  "address": "57 AVENUE LEON BLUM",
  "postalCode": "38100",
  "city": "Grenoble",
  "dwellingsCreated": 18,
  "socialRentalDwellings": 5,
  "floorAreaCreatedM2": 1242
}
```

## Three ways to get the permits

1. **The raw register.** The SDES publishes Sitadel as national files (housing, non-residential buildings, development and demolition permits) and through its DiDo API. Free, but you filter around a hundred columns, join the four files and refresh them every month yourself.
2. **Free, in the browser.** [Recent building permits by département](/tools/french-building-permits-recent) lists the latest company permits of a département or postcode and writes the input for the Actor; the [counts by département](/data/france-building-permits-by-department) are refreshed every week.
3. **The Actor.** [France Building Permits](https://apify.com/euroscrape/france-building-permits) on Apify takes a city, a postcode, an arrondissement ("Lyon 3e"), a département number or a radius around an address, filters on permit type, status, date, number of homes and floor area, and returns one row per permit with the applicant's name, SIREN, legal form and activity. A free summary row per place ranks the applicants. With a `monitorName` and a monthly schedule, you only get the new permits and the sites that started.

Example input, housing programmes of 10 homes or more in Hauts-de-Seine over six months:

```json
{
  "locations": [
    "92"
  ],
  "permitTypes": [
    "housing"
  ],
  "minDwellings": 10,
  "monthsBack": 6,
  "monitorName": "permits-92"
}
```

## What it costs

$0.003 per permit and $0.003 per run; the location summaries are free and **the first 20 permits of every run are free**. 100 permits cost $0.24 and 1,000 about $2.94, plus the run start. No subscription: you pay per result on Apify, and a monitor only charges for what is new.

## Who uses it

- **Building suppliers and subcontractors** (structural work, windows, lifts, kitchens, energy systems): the projects of a territory months before the works. Across eight large départements, company housing projects opened their site a median 8 months after the permit, 14 months for programmes of 10 homes or more (permits of 2022-2023, among the sites that have opened).
- **Developers and land agents**: who is building where, and how fast competitors' programmes start.
- **Social landlords, local authorities and researchers**: new homes by town, social rental share, floor area by use.
- **Lenders and insurers** following the pipeline of a developer through its SIREN.

## What the data does not contain

- **Private individuals' names**: the register names an applicant only when it is a legal entity. Permits of individuals for their own house are left out by default; `includeIndividualProjects` adds them at commune level, without address, parcels or permit number.
- **Refused or pending applications**: only granted permits, and their later status (started, completed, cancelled).
- **The current month**: Sitadel is published monthly with one to two months of delay.
- **Coordinates and contacts**: no latitude or longitude (a radius search works on communes), no phone or e-mail. Pass the SIRENs to [French Companies](https://apify.com/euroscrape/france-companies) for directors, websites and phones.

## FAQ

**Is French building permit data public?**
Yes. Sitadel is open data of the SDES under the Licence Ouverte 2.0: it can be reused, commercially too, with the source cited.

**How recent are the permits?**
The register is updated once a month and covers permits recorded up to the end of the previous month, so the latest weeks are always missing. In the count above, the most recent permit was granted on 10 November 2026.

**Can I see who applied for a building permit in France?**
Only when the applicant is a company or a public body: its name, SIREN, legal form and activity are public. Private individuals are never named.

**How do I find construction projects near an address?**
Set `nearAddress` and `radiusKm` (1 to 50 km) in the Actor: every commune that touches the circle is read and each permit gets its distance. In the browser, the [recent permits tool](/tools/french-building-permits-recent) works by département or postcode.

**How much does a list of French building permits cost?**
$0.003 per permit, the first 20 of every run free, plus $0.003 per run; summary rows are free. 1,000 permits come to about $2.94.

Related: [construction leads from US building permits](/guides/construction-leads-building-permits) · [French energy ratings data (DPE)](/guides/french-energy-ratings-dpe-data) · [French property prices data (DVF)](/guides/french-property-prices-dvf-data).

*Sources: Sitadel, SDES (statistics office of the French ministry in charge of housing), via the DiDo API, Licence Ouverte 2.0. Housing permits whose applicant is a legal entity, granted from 1 June 2026, counted on 1 December 2026. Unofficial page.*
