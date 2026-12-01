---
lang: en
ref: rappelconso-guide
title: "French Product Recalls Data: RappelConso API and Export"
description: >-
  RappelConso, France's official recall register, held 19,357 notices on 30 November 2026: 3,214 in 2026, 695 for Listeria. Categories, reasons, and how to export or monitor them.
---
# French product recalls data: what RappelConso contains and how to export it

**RappelConso** is the French government's official register of product recalls. Since 2021, every company that recalls a product sold in France must declare it there: food, cars and bikes, baby products, household appliances, cosmetics, clothing and toys. The notices are published as open data by the Ministry of the Economy (data.economie.gouv.fr), under the Licence Ouverte.

On 30 November 2026 the register held **19,357 recall notices**. 14,161 of them (73%) concern food.

## Recalls per year

| Year | Recall notices |
|---|---|
| 2021 | 3,895 |
| 2022 | 3,130 |
| 2023 | 2,832 |
| 2024 | 2,881 |
| 2025 | 3,167 |
| 2026 (to 30 November) | 3,214 |

2026 has already passed the whole of 2025. In the last 30 days alone (31 October to 30 November 2026), 239 notices were published: 148 for food, 51 for cars and other vehicles, 15 for baby and children's products, 8 for the home, 6 for electrical appliances and tools, and 5 for hygiene and beauty.

## Why products are recalled

Searching the recall reason of the 3,214 notices of 2026 (a notice can name several reasons):

- **Listeria**: 695 notices
- **Salmonella**: 265
- **E. coli** (including STEC): 95
- **Foreign bodies** (glass, metal, plastic): 68
- **Allergens** or an allergy risk: 64

Among the 2,044 food recalls of 2026, meat leads (693), followed by milk and dairy products (280), fish and seafood (262), ready meals and snacks (200), fruit and vegetables (106), cereals and bakery (83) and sweet products (66).

2,375 recalls of 2026 were voluntary and 167 were imposed by a prefect's order; the other 672 do not say.

## What a notice contains

Each notice gives the product name and brand, models or references, barcodes (GTIN), batch numbers and packaging, sale dates, storage temperature, health mark, the area of sale and the distributors, the reason and the risks, what consumers should do, the compensation offered, the end date of the recall, and links to photos, the product list, the distributor list and the printable poster.

## Three traps

1. **A notice can be updated.** Notices carry a version number (850 are at version 2, 72 beyond); keep the latest version of each notice number.
2. **Barcodes are one text field.** In the open data file the GTINs of a notice are listed in a single field separated by spaces. To check a barcode, split the field first.
3. **Categories are in French.** "alimentation", "automobiles et moyens de déplacement", "bébés-enfants (hors alimentaire)": a filter written in English finds nothing.

## How to get the data

- **Free, in the browser**: [check a product or barcode against French recalls](/tools/product-recall-check) (in French: [vérifier un rappel de produit](/fr/outils/verifier-rappels-produits)).
- **The open data**: the RappelConso dataset on data.economie.gouv.fr, with its own query API.
- **Filtered, as JSON, CSV or Excel**: the [RappelConso Scraper Actor on Apify](https://apify.com/euroscrape/rappelconso-scraper?fpr=53ztcw) accepts English category words ("food", "cars", "baby", "beauty"…) and filters by keyword, brand, barcode, publication dates and voluntary or imposed recall. Scheduled with a monitor name, it returns only the recalls you have not seen yet, which turns it into a recall alert for your brands, suppliers or product barcodes. It costs $0.003 per recall plus $0.003 per run, and the first 10 recalls of each run are free.

Example input, the food recalls published since 1 November 2026:

```json
{ "categories": ["food"], "publishedSince": "2026-11-01", "maxItems": 500 }
```

Each row gives the notice number and version, publication date, category and sub-category, recall nature, product title, brand, models, barcodes, products and packaging, sale dates, storage, health mark, area of sale, distributors, reason and risks.

## FAQ

**Who uses recall data?**
Retailers and marketplaces that must pull recalled products, food-safety and quality teams following their suppliers, insurers, journalists, and apps that let shoppers scan a barcode.

**How quickly does a recall appear?**
Notices are published as companies declare them; schedule a daily run with a monitor name to receive the new ones each morning.

**Does it cover products sold only online?**
Yes, if the recall concerns products sold in France: the area of sale and the distributors of each notice say where the product was sold.

**Is it the same as the EU Safety Gate?**
No. Safety Gate is the European alert system for dangerous non-food products; RappelConso is the French register of recalls, and includes food.

**Related guides:** [French restaurant hygiene inspections](/guides/french-restaurant-hygiene-inspections-data) · [FINESS: French hospitals, EHPAD and clinics](/guides/french-health-establishments-finess-data) · [France EV charging stations data](/guides/france-ev-charging-stations-data)

*Data source: RappelConso, French Ministry of the Economy, data.economie.gouv.fr, Licence Ouverte; figures read on 30 November 2026. Not affiliated with the Ministry.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
