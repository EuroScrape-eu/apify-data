---
lang: en
---
# Food hygiene inspection results in France, by department (29 November 2025 to 27 November 2026)

Official hygiene inspection results published by the French Ministry of Agriculture (Alim'confiance scheme) for restaurants, bakeries, butchers, food shops, canteens and farm producers, counted per department over the last twelve months. In total: **69,238 published results** from 29 November 2025 to 27 November 2026: 16,113 "very satisfactory", 48,611 "satisfactory", **4,195 "to be improved"** and **319 "urgent corrective action"**, that is 6.5 % unfavourable results. Counted on 28 November 2026.

This page keeps the same address and is refreshed with every weekly count. The 25 departments with the highest share of unfavourable results are below; every department, with its activity families and the towns most concerned, is on the French pages linked from each row.

| Rank | Department | Results | Very satisfactory | Satisfactory | To be improved | Urgent | Unfavourable share |
|---|---|---|---|---|---|---|---|
| 1 | [Mayotte (976)](/fr/controles-sanitaires/mayotte-976) | 103 | 3 | 61 | 20 | 19 | 37.9 % |
| 2 | [Saint-Pierre-et-Miquelon (975)](/fr/controles-sanitaires/saint-pierre-et-miquelon-975) | 3 | 1 | 1 | 1 | 0 | 33.3 % |
| 3 | [Guadeloupe (971)](/fr/controles-sanitaires/guadeloupe-971) | 243 | 14 | 169 | 51 | 9 | 24.7 % |
| 4 | [Orne (61)](/fr/controles-sanitaires/orne-61) | 368 | 102 | 192 | 74 | 0 | 20.1 % |
| 5 | [Saint-Martin (978)](/fr/controles-sanitaires/saint-martin-978) | 17 | 8 | 6 | 3 | 0 | 17.6 % |
| 6 | [Cantal (15)](/fr/controles-sanitaires/cantal-15) | 238 | 74 | 126 | 37 | 1 | 16.0 % |
| 7 | [Guyane (973)](/fr/controles-sanitaires/guyane-973) | 96 | 24 | 57 | 15 | 0 | 15.6 % |
| 8 | [Territoire de Belfort (90)](/fr/controles-sanitaires/territoire-de-belfort-90) | 101 | 6 | 81 | 14 | 0 | 13.9 % |
| 9 | [Calvados (14)](/fr/controles-sanitaires/calvados-14) | 558 | 73 | 411 | 70 | 4 | 13.3 % |
| 10 | [Hautes-Pyrénées (65)](/fr/controles-sanitaires/hautes-pyrenees-65) | 368 | 74 | 246 | 47 | 1 | 13.0 % |
| 11 | [La Réunion (974)](/fr/controles-sanitaires/la-reunion-974) | 198 | 39 | 135 | 19 | 5 | 12.1 % |
| 12 | [Doubs (25)](/fr/controles-sanitaires/doubs-25) | 474 | 74 | 343 | 56 | 1 | 12.0 % |
| 13 | [Loiret (45)](/fr/controles-sanitaires/loiret-45) | 540 | 58 | 418 | 63 | 1 | 11.9 % |
| 14 | [Nièvre (58)](/fr/controles-sanitaires/nievre-58) | 175 | 28 | 127 | 19 | 1 | 11.4 % |
| 15 | [Lot (46)](/fr/controles-sanitaires/lot-46) | 199 | 30 | 147 | 21 | 1 | 11.1 % |
| 16 | [Eure (27)](/fr/controles-sanitaires/eure-27) | 371 | 60 | 271 | 37 | 3 | 10.8 % |
| 17 | [Yvelines (78)](/fr/controles-sanitaires/yvelines-78) | 825 | 52 | 685 | 77 | 11 | 10.7 % |
| 18 | [Val-d'Oise (95)](/fr/controles-sanitaires/val-d-oise-95) | 986 | 92 | 792 | 88 | 14 | 10.3 % |
| 19 | [Corrèze (19)](/fr/controles-sanitaires/correze-19) | 275 | 52 | 195 | 28 | 0 | 10.2 % |
| 20 | [Jura (39)](/fr/controles-sanitaires/jura-39) | 316 | 88 | 196 | 31 | 1 | 10.1 % |
| 21 | [Haute-Saône (70)](/fr/controles-sanitaires/haute-saone-70) | 130 | 16 | 101 | 13 | 0 | 10.0 % |
| 22 | [Savoie (73)](/fr/controles-sanitaires/savoie-73) | 680 | 94 | 520 | 65 | 1 | 9.7 % |
| 23 | [Pas-de-Calais (62)](/fr/controles-sanitaires/pas-de-calais-62) | 853 | 184 | 591 | 75 | 3 | 9.1 % |
| 24 | [Nord (59)](/fr/controles-sanitaires/nord-59) | 1,986 | 270 | 1,537 | 175 | 4 | 9.0 % |
| 25 | [Cher (18)](/fr/controles-sanitaires/cher-18) | 289 | 104 | 159 | 26 | 0 | 9.0 % |
| | **All 104 departments** | **69,238** | 16,113 | 48,611 | 4,195 | 319 | 6.5 % |

## What stands out

- Mayotte (976) has the highest share of unfavourable results: 37.9 % of 103 published results.
- Paris (75) has the most published results: 5,105, of which 249 unfavourable (4.9 %).
- Saint-Barthélemy (977) has the lowest share of unfavourable results: 0.0 %.

## Get the inspections themselves

This page only counts. The [France Food Hygiene Inspections](https://apify.com/euroscrape/france-food-hygiene) Actor returns each published result: establishment name (never a person's name), SIRET, activity, address, town, department, inspection date, rating, inspection context, approval number and coordinates; filters by location, activity, rating and period. In monitoring mode it only returns the new results since the previous run. $0.003 per inspection, the first 10 free, no subscription. Example input, establishments to follow up in Lyon's department and Paris:

```json
{
  "locations": [
    "69",
    "75"
  ],
  "levels": [
    "To be improved",
    "Urgent corrective action"
  ],
  "inspectedSinceDays": 90,
  "maxItems": 100
}
```

Free, in the browser: [restaurant hygiene inspections in a French city](/tools/restaurant-hygiene-france), with a CSV. Guide: [French food hygiene inspections data: restaurants, food shops and canteens, by department and rating](/guides/french-restaurant-hygiene-inspections-data).

## Sources and method

- **Alim'confiance** (DGAL, French Ministry of Agriculture): results of official hygiene inspections, published for one year, read through the Opendatasoft portal of the ministry. Establishments are counted in the department of their address; a result is one inspection, an establishment inspected twice counts twice.

- Period: results published from 29 November 2025 to 27 November 2026; one count per week. "To be improved" means a formal notice and a new inspection; "urgent corrective action" means the shortcomings may endanger consumers and the establishment may be closed. Figures are what the portal returned on the day of counting, not an official statistic.

A [JSON copy](france-food-hygiene-by-department.json) holds every department with its activity families and the towns with the most unfavourable results. Feed: [RSS](france-food-hygiene-by-department.xml). Licence Ouverte 2.0 (Etalab). Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from Alim'confiance (French Ministry of Agriculture)".

*Unofficial page. Not affiliated with the French ministry.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
