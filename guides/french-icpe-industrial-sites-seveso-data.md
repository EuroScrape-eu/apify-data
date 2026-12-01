---
lang: en
ref: icpe-guide
title: "French ICPE Data: Seveso Sites, Quarries, Wind Farms"
description: >-
  Géorisques lists 135,805 French installations: 26,091 under authorisation, 1,351 Seveso sites, 3,284 quarries, 1,901 wind farms, 7,245 pig farms. Counts, inspection reports and how to export them.
---
# French ICPE data: Seveso sites, factories, quarries, wind farms and livestock farms

In France, any site whose activity can harm its surroundings, from a chemical plant to a quarry, a wind farm or a large pig farm, is an **ICPE** (installation classée pour la protection de l'environnement). The State lists them in the **Géorisques** database of the Ministry of Ecological Transition, with their regime, their Seveso status and the reports of their inspections, under the Licence Ouverte.

We read the whole database, département by département, on 30 November 2026: **135,805 installations**.

## Regimes and Seveso status

| Regime | Installations |
|---|---|
| Authorisation (Autorisation), the heaviest regime | 26,091 |
| Registration (Enregistrement) | 31,796 |
| Other regimes, mostly declared installations | 46,375 |
| Listed but no longer classified (Non ICPE) | 31,543 |

**1,351 sites are Seveso**, the European regime for major-accident hazards: **731 upper-tier** (seuil haut) and 620 lower-tier (seuil bas). 6,396 installations fall under the EU Industrial Emissions Directive (IED) and 9,578 are flagged as a national inspection priority.

## What kind of sites

The database flags some activities: **43,546 industrial sites**, 7,245 pig farms, 3,284 quarries, 1,901 wind farms, 1,575 poultry farms and 69 cattle farms. These flags only cover some activities, so read them as lower bounds.

The départements with the most installations are in Brittany and the North, because of livestock farming and industry: Côtes-d'Armor (4,889), Ille-et-Vilaine (4,363), Finistère (3,899), Nord (3,883), Pas-de-Calais (3,570), Seine-et-Marne (3,259), Morbihan (3,105) and Seine-Maritime (2,853).

## Inspections and identifiers

- 128,233 installations show at least one inspection, and **56,922 have a published inspection report** (a PDF on Géorisques, with the inspector's findings).
- 123,591 installations (91%) carry the **SIRET** of the operating company, which links the site to the French business register (directors, revenue, headcount).
- 42,205 are in operation with a valid permit, 14,471 are being closed down and 661 operate without a permit; the others give no status.

## How to get the data

- **Free, in the browser**: [French industrial sites (ICPE) of a town](/tools/icpe-industrial-sites-france) (in French: [installations classées](/fr/outils/installations-classees-icpe)).
- **The official API**: Géorisques publishes the installations through its own API, page by page.
- **Filtered, as JSON, CSV or Excel**: the [France ICPE Installations Actor on Apify](https://apify.com/euroscrape/france-icpe-installations?fpr=53ztcw) filters by département or town, regime, Seveso status, type (wind, quarry, cattle, pigs, poultry, industry), words in the company name, with or without inspection report, IED or national priority, and returns each site with its SIRET, coordinates, latest published inspection and classified activities. Scheduled with a monitor name, it returns only the new installations, or those with a newly published inspection report. $0.003 per installation plus $0.003 per run; the first 10 of each run are free.

Example input, the upper-tier Seveso sites of the Rhône:

```json
{ "departments": ["69"], "sevesoStatus": ["high"], "maxItems": 100 }
```

**Related guides:** [How to verify a French company](/guides/verify-french-company) · [Construction leads from building permits](/guides/construction-leads-building-permits) · [France EV charging stations data](/guides/france-ev-charging-stations-data)

## FAQ

**Who uses ICPE data?**
Industrial maintenance, safety, environmental consulting, waste and insurance companies prospecting industrial sites; buyers checking a supplier's site; and anyone mapping risks around an address.

**What is the difference between Seveso upper and lower tier?**
The tier depends on the quantity of hazardous substances on site. Upper-tier sites face the strictest rules: safety reports, public information and risk-prevention plans around them.

**How fresh is it?**
The database is updated by the regional inspectorates as permits and inspections change; each run reads it live.

*Data source: Géorisques, Ministry of Ecological Transition, installations classées API, Licence Ouverte; figures read on 30 November 2026 for every département. Not affiliated with the Ministry.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
