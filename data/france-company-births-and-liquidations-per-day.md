---
lang: en
---
# French company births and liquidations per day in the BODACC (13 November to 2 December 2026)

The number of notices published each day in the BODACC, the French official bulletin of commercial notices, counted on 2 December 2026 through its open-data API. Updated every day. New businesses are the notices of the "Créations" category; liquidations and receiverships are the first notices of the court judgments that open them (corrections, cancellations and extensions to other companies are not counted); struck off are the "Radiations". The BODACC does not appear every day: days without an issue are not listed.

| Day | New businesses | Liquidations opened | Receiverships opened | Struck off |
|---|---|---|---|---|
| Wed 2 December | 3,207 | 157 | 71 | 2,278 |
| Mon 30 November | 2,945 | 122 | 73 | 2,105 |
| Sun 29 November | 2,091 | 151 | 84 | 8,128 |
| Fri 27 November | 2,554 | 351 | 114 | 1,587 |
| Thu 26 November | 1,925 | 147 | 70 | 1,295 |
| Wed 25 November | 3,729 | 469 | 244 | 2,429 |
| Tue 24 November | 2,671 | 37 | 27 | 2,330 |
| Sun 22 November | 2,664 | 131 | 39 | 1,190 |
| Fri 20 November | 2,664 | 253 | 138 | 3,240 |
| Thu 19 November | 1,078 | 109 | 54 | 1,633 |
| Wed 18 November | 3,066 | 110 | 67 | 677 |
| Tue 17 November | 4,704 | 69 | 41 | 2,587 |
| Sun 15 November | 1,098 | 225 | 100 | 567 |
| Fri 13 November | 4,326 | 397 | 189 | 2,635 |

Over these 14 publication days: 38,722 new businesses, 2,728 liquidations and 1,311 receiverships opened, 32,681 businesses struck off.

## Get the companies behind the numbers

This page only counts. The [French Companies Scraper](https://apify.com/euroscrape/france-companies) returns the companies themselves from the official register, with their insolvency status from the BODACC: `"proceedingsFilter": "only"` keeps only companies under safeguard, receivership or liquidation, `"exclude"` removes them from a prospect list, and `"createdAfter"` lists the newly created ones. $4 per 1,000 companies.

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["75"],
  "legalProceedings": true,
  "proceedingsFilter": "only",
  "maxItems": 200
}
```

New businesses that have no website yet: [No-Website Leads](https://apify.com/euroscrape/no-website-leads). A list of SIREN numbers to check by hand: the free [bulk SIREN check](/tools/bulk-siren-check). Why it matters: [most companies in liquidation still show as active in the register](/guides/french-company-insolvency-check).

## Source

- **BODACC** (Bulletin officiel des annonces civiles et commerciales), published by the DILA: [annonces commerciales open data](https://bodacc-datadila.opendatasoft.com/explore/dataset/annonces-commerciales/), Licence Ouverte 2.0. Counts by publication date; a notice can concern a company or a sole trader.

A [JSON copy](france-company-births-and-liquidations-per-day.json) of this table keeps up to 60 days. Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from the BODACC open data (DILA)".

*Unofficial page. Not affiliated with the DILA or any court. Counts are what the API returned on the day of counting.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
