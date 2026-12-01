---
lang: en
ref: finess-guide
title: "FINESS Data: French Hospitals, EHPAD and Clinics List"
description: >-
  FINESS lists 84,885 open French health and social establishments outside pharmacies: 7,413 EHPAD, 4,592 laboratories, 1,394 general hospitals. Counts, fields and how to export them.
---
# FINESS data: the list of French hospitals, EHPAD, clinics and care services

**FINESS** (Fichier national des établissements sanitaires et sociaux) is the official French register of health, medico-social and social establishments: hospitals and clinics, nursing homes (EHPAD), laboratories, health centres, home-care services, facilities for disabled people and child protection. It is kept by the health and social authorities and published as open data on data.gouv.fr by the Agence du Numérique en Santé, under the Licence Ouverte.

We read the extract of 1 November 2026 in full: **104,765 open establishments, of which 84,885 outside pharmacies**. 71,726 of those (84.5%) carry a SIRET number and 71,183 (83.9%) a switchboard phone number.

## The largest categories

| Category (FINESS code) | Open establishments |
|---|---|
| Home help and autonomy services, SAA (460) | 10,104 |
| Nursing homes for dependent elderly people, EHPAD (500) | 7,413 |
| Medical biology laboratories (611) | 4,592 |
| Health centres (124) | 3,595 |
| Multi-professional health houses, maisons de santé (603) | 3,237 |
| Independent-living residences for the elderly (202) | 2,383 |
| Medical-psychological centres, CMP (156) | 2,044 |
| Children's homes, MECS (177) | 1,918 |
| Medical-educational institutes, IME (183) | 1,589 |
| Sheltered work establishments, ESAT (246) | 1,511 |
| Home nursing services, SSIAD (354) | 1,440 |
| Specialised psychiatric hospitals (292) | 1,423 |
| General hospitals, centres hospitaliers (355) | 1,394 |

By legal status, 6,573 establishments are public health establishments and 1,760 are private non-profit establishments of collective interest (ESPIC).

## Where they are

The départements with the most establishments are the Nord (3,306), Paris (2,689), Bouches-du-Rhône (2,399), Rhône (2,376), Hauts-de-Seine (1,782), Seine-Saint-Denis (1,740), Seine-Maritime (1,713), Gironde (1,699), Loire-Atlantique (1,691) and Pas-de-Calais (1,647).

For EHPAD alone: Nord 252, Bouches-du-Rhône 193, Loire-Atlantique 182, Gironde 170, Rhône 157, Hérault 149, Alpes-Maritimes 145, Ille-et-Vilaine 145, Pas-de-Calais 136, Vendée 135.

New establishments keep arriving: 3,051 opened in 2022, 2,503 in 2023, 2,331 in 2024, 2,457 in 2025 and 1,336 in 2026 up to the extract.

## Two identifiers: establishment and legal entity

Each site has its own 9-character **FINESS number (ET)**, and belongs to a **legal entity (EJ)** with its own FINESS number: a hospital group or an association running ten EHPAD is one EJ with ten ET. The SIRET (14 digits) links the establishment to the French business register, which is how you join FINESS with company data such as directors, revenue or headcount.

## Traps in the raw file

1. **A very large nested file.** The "FINESS - Structures" file is a JSON of several hundred megabytes, organised by legal entity, each with its establishments, addresses and contacts. It does not open in a spreadsheet.
2. **Closed establishments are still in it.** Keep only the establishments whose state is active and which have no closing date.
3. **Coordinates in Lambert 93.** Positions are given in the French projected system, not in latitude and longitude; they must be converted before any map.
4. **The daily file can disappear.** On 30 November 2026 the only daily file still listed on data.gouv.fr answered 404 and only the monthly extracts remained, so a script pointing at "the latest daily file" returned nothing.
5. **Pharmacies are named after people.** A pharmacy's registered name is often the pharmacist's own name. If you only need organisations, leave category 620 out, as the Actor below does.

## How to get the data

- **The full file**: the [FINESS - Structures dataset on data.gouv.fr](https://www.data.gouv.fr/fr/datasets/finess-structures-1/), free, as compressed JSON.
- **Filtered and flat, as JSON, CSV or Excel**: the [FINESS Scraper Actor on Apify](https://apify.com/euroscrape/finess-scraper?fpr=53ztcw) handles the traps above (open establishments only, latitude and longitude, newest file available, no pharmacies) and filters by département, category (code or name: "EHPAD", "SSIAD", "laboratoire"…), name or town, opening date, update date, or establishments with a SIRET. It costs $0.003 per establishment plus $0.003 per run, and the first 10 establishments of each run are free.

Example input, the EHPAD of the Rhône:

```json
{ "departments": ["69"], "categories": ["EHPAD"], "maxItems": 100 }
```

Each row gives the FINESS number of the establishment and of its legal entity, short and long name, category and category group, address, postcode, town, département, latitude and longitude, phone, SIRET, APE code, funding mode, legal status, opening and authorisation dates and last update.

To add the managing company's directors, revenue or headcount, pass the SIRET numbers to [French Companies](https://apify.com/euroscrape/france-companies?fpr=53ztcw), which reads the official business registers.

## FAQ

**Who uses FINESS data?**
Suppliers of medical equipment and services, home-care and staffing companies, software vendors for care homes, consultants studying the supply of care in an area, and recruiters.

**How fresh is it?**
The register is updated continuously by the regional health and social authorities; the published extracts follow, monthly and sometimes daily. Each row has its last update date.

**Does FINESS give e-mail addresses or names of directors?**
No. It gives the establishment's address and switchboard phone, not the names or e-mail addresses of staff.

**Can I get only the establishments opened recently?**
Yes: filter on the opening date, or schedule the Actor with a monitor name to receive only the establishments that were not in the previous runs.

**Related guides:** [French schools database](/guides/french-schools-database-directory) · [France EV charging stations data](/guides/france-ev-charging-stations-data) · [How to verify a French company](/guides/verify-french-company)

*Data source: FINESS - Structures, Agence du Numérique en Santé, data.gouv.fr, Licence Ouverte; figures read on 30 November 2026 from the extract of 1 November 2026. Not affiliated with the Ministry of Health or the Agence du Numérique en Santé.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
