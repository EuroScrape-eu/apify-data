# France opened 5,505 liquidations in October 2026, and most of those companies still look "active" in the register - what the BODACC says, month by month

![cover](../assets/cover-french-liquidations.png)

When a French court opens a judicial liquidation, the judgment is published in the BODACC, the official bulletin of civil and commercial notices. The national company register (SIRENE) does not change on that day: the company stays "active" until the case is closed and it is struck off. On 12 November 2026 I counted the BODACC notices through its open data API and checked a sample of fresh liquidations against the register.

## 76 of 91 companies in liquidation still showed as active

I took the first 100 liquidation-opening notices published between 2 and 6 November 2026 (91 distinct companies) and looked each SIREN up in the official register on 12 November. **76 were still "active"**, 15 were marked as ceased. A prospect list, a supplier file or a CRM built from the register alone keeps more than eight in ten of them.

## About 4,400 liquidations a month, flat over a year

Notices of "Jugement d'ouverture de liquidation judiciaire", by month of publication:

| Month | 2025 | 2026 |
|---|---:|---:|
| January | 4,068 | 4,230 |
| February | 4,852 | 4,946 |
| March | 5,034 | 4,509 |
| April | 4,546 | 5,285 |
| May | 4,525 | 4,072 |
| June | 4,278 | 4,569 |
| July | 4,889 | 4,583 |
| August | 2,493 | 1,967 |
| September | 4,430 | 4,349 |
| October | 5,454 | **5,505** |
| **January to October** | **44,569** | **44,015** |

The level is high and stable: 44,015 liquidation openings from January to October 2026, 1.2 % fewer than over the same months of 2025. October is the busiest month of both years and August the quietest, when courts slow down for the summer. Receiverships (redressement judiciaire) follow the same line: 17,104 openings from January to October 2026 against 17,306 a year earlier.

## Where: one in four in Île-de-France

| Region (October 2026) | Liquidation openings |
|---|---:|
| Île-de-France | 1,466 |
| Auvergne-Rhône-Alpes | 838 |
| Nouvelle-Aquitaine | 504 |
| Occitanie | 430 |
| Hauts-de-France | 410 |
| Provence-Alpes-Côte d'Azur | 371 |
| Normandie | 295 |
| Pays de la Loire | 222 |
| Centre-Val de Loire | 218 |
| Bretagne | 209 |

About 87 % of the October notices concern a company (legal person) and about 13 % a sole trader. These are counts of notices as published; a notice can be corrected or followed by another one for the same business.

## Checking your own list

- **Up to 100 numbers, free:** paste SIREN or SIRET numbers in the [bulk SIREN check](/tools/bulk-siren-check). Your browser asks the register and the BODACC directly and gives you a CSV.
- **A whole sector or a large file:** the [French Companies Scraper](https://apify.com/euroscrape/france-companies) adds the BODACC check to any search or SIREN list at no extra cost. `"proceedingsFilter": "exclude"` drops companies under safeguard, receivership or liquidation from a prospect list; `"only"` keeps just them for a risk watch; a monitor name turns it into a weekly check of your customers or suppliers.

More on the method: [is a French company in liquidation?](/guides/french-company-insolvency-check) · The same counts day by day, updated every day: [French company births and liquidations per day](/data/france-company-births-and-liquidations-per-day)

*Sources: BODACC annonces commerciales (DILA) and API Recherche d'entreprises (DINUM), Licence Ouverte 2.0, queried on 12 November 2026. Counts are BODACC notices whose judgment reads "Jugement d'ouverture de liquidation judiciaire" (or "… de redressement judiciaire"), by publication date. No individual business is named in this article.*
