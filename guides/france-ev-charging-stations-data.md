---
lang: en
ref: irve-guide
title: "France EV Charging Stations Data: 143,107 Points (IRVE)"
description: >-
  The national IRVE base listed 143,107 public charging points on 30 November 2026: power, plugs, payment, top départements, and how to get the data as CSV or JSON.
---
# France EV charging stations data: what the national IRVE base contains

France publishes its public charging points in one open dataset, the **Base nationale des IRVE** (infrastructures de recharge pour véhicules électriques). Operators declare their points on data.gouv.fr and Etalab consolidates the declarations into a single file every day, under the Licence Ouverte 2.0.

We read the consolidated file of 30 November 2026 in full: **143,107 unique charging points in 43,429 stations** (154,607 rows before removing the points declared more than once).

## Power: half the points are standard AC chargers

| Power | Charging points | Share |
|---|---|---|
| Below 7.4 kW | 14,063 | 9.8% |
| 7.4 to 22 kW | 73,807 | 51.6% |
| 22 to 50 kW | 20,868 | 14.6% |
| 50 to 150 kW | 13,579 | 9.5% |
| 150 kW and more | 20,704 | 14.5% |

**34,283 points (24.0%) deliver 50 kW or more**, the usual threshold for fast charging; 86 points have no usable power value.

## Plugs, payment and access

- **Plugs**: Type 2 on 103,687 points (72.5%), CCS Combo on 35,763 (25.0%), a domestic E/F socket on 45,727 (32.0%), CHAdeMO on 6,540 (4.6%). A point can carry several plugs.
- **Payment**: payment by bank card is declared on 43,894 points (30.7%); 346 points are declared free; 12,328 can be booked in advance.
- **Access**: 131,985 points (92.2%) are open to all, 11,122 are restricted (staff, residents, customers); 971 points are suitable for two-wheelers.
- **Location**: 50,080 points stand in private car parks open to the public, 44,984 on the street, 34,895 in public car parks, 11,185 in stations dedicated to fast charging and 1,963 in car parks reserved for customers.

## Where the charging points are

| Département | Charging points | Of which 50 kW and more |
|---|---|---|
| Paris (75) | 6,253 | 168 |
| Nord (59) | 5,581 | 1,253 |
| Gironde (33) | 4,338 | 868 |
| Bouches-du-Rhône (13) | 4,174 | 999 |
| Seine-et-Marne (77) | 3,918 | 838 |
| Alpes-Maritimes (06) | 3,540 | 355 |
| Moselle (57) | 3,344 | 734 |
| Haute-Garonne (31) | 3,317 | 930 |
| Hauts-de-Seine (92) | 3,313 | 243 |
| Rhône (69) | 3,250 | 790 |

Paris has the most points but few fast ones: 168 of its 6,253 points (2.7%) reach 50 kW, against 1,253 in the Nord. Outside the top ten, Pas-de-Calais (781), Hérault (718) and Essonne (631) also have more than 600 fast points each.

## The largest declared networks

By brand name as declared: Freshmile (15,373 points), the Indigo group's network (7,831), Power Dot (6,611), Lidl (5,562), Driveco (5,442), Tesla Supercharger (4,509), Engie Vianeo (4,016), eborn (3,723), Aldi (3,032) and Electra (2,656).

## When the points were commissioned

74,445 points carry a commissioning date: 8,572 opened in 2021, 11,691 in 2022, 17,320 in 2023, 14,618 in 2024, 10,598 in 2025 and 6,425 so far in 2026. Operators often declare their points months after opening, and 68,662 points have no date at all, so the recent years are incomplete: do not read the last two figures as a slowdown.

## Three traps in the raw file

1. **One point, several rows.** The same charging point can appear in several operators' declarations. Keep one row per point identifier (`id_pdc_itinerance`), the most recently modified.
2. **Four rows in ten have no location code.** On 30 November 2026, 39% of the points had neither an INSEE code nor a consolidated postcode. The postcode is usually in the address text ("Rue Augustin Fresnel, Châlons-en-Champagne 51000 France"). Reading it there, and checking it against the point's coordinates, brings the share of points without a département down to 1.3%.
3. **Broken accents and euro signs.** About 25,000 text fields were saved in the wrong encoding: "Accčs libre", "par dķfaut", "0.33Ć par kWh", "Chemin des Pr√©s". They need repairing before any search on an address or an access condition.

The file listed on data.gouv.fr can also be missing: on 30 November 2026 its links answered 404, while transport.data.gouv.fr kept a dated copy of the day's file.

## How to get the data

- **Free, in the browser**: [EV charging stations in a French town](/tools/ev-charging-stations-france) lists the points of one commune (in French: [bornes de recharge d'une commune](/fr/outils/bornes-recharge)).
- **The full file**: the [Base nationale des IRVE on data.gouv.fr](https://www.data.gouv.fr/fr/datasets/5448d3e0c751df01f85d0572/), about 107 MB of CSV.
- **Filtered and cleaned, as JSON, CSV or Excel**: the [IRVE Charging Stations Actor on Apify](https://apify.com/euroscrape/irve-charging-stations?fpr=53ztcw) handles the three traps above and filters by département, town, operator, power, plug type, free charging or update date. It costs $0.003 per charging point plus $0.003 per run, and the first 10 points of each run are free.

Example input, the CCS points of 150 kW and more in the Rhône:

```json
{ "departments": ["69"], "minPowerKw": 150, "plugTypes": ["ccs"], "maxItems": 50 }
```

Each row gives the point and station identifiers, network, operator, address, postcode, town, département, latitude and longitude, power in kW, plugs, location type, access, opening hours, payment, declared pricing text, booking, commissioning date and last update.

## FAQ

**How often is the base updated?**
Etalab regenerates the consolidated file every day from the operators' declarations. A new point appears once its operator has declared it.

**Does the file give charging prices?**
Only as free text declared by the operator (for example "0.45€ par kWh"), on part of the points. There is no standard price field and no live availability.

**Can I be told when new charging points open in my area?**
Yes. Schedule the Actor with a monitor name: each run then returns only the points that were not in the previous runs.

**Does it contain operators' contact details?**
The national file has a contact e-mail and phone for operators; the Actor leaves them out, along with the electricity meter number and free-text observations.

**Related guides:** [FINESS: French hospitals, EHPAD and clinics](/guides/french-health-establishments-finess-data) · [French schools database](/guides/french-schools-database-directory) · [French product recalls (RappelConso)](/guides/french-product-recalls-rappelconso-data) · [French fuel prices API](/guides/french-fuel-prices-api)

*Data source: Base nationale des IRVE, consolidated by Etalab on data.gouv.fr, Licence Ouverte 2.0; figures read on 30 November 2026 from the consolidated file. Not affiliated with Etalab or any operator.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
