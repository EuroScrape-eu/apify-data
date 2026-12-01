---
lang: en
ref: bienici-guide
title: "Bien'ici Data: French Property Listings, Prices per m², DPE"
description: >-
  Asking prices of apartments for sale on Bien'ici on 30 November 2026, from 3,730 €/m² in Lyon 9th to 5,741 in Lyon 7th. How to export French property listings with energy class and price cuts.
---
# Bien'ici data: French property listings with prices per m² and energy class

**Bien'ici** is one of the main French property portals: homes for sale and to rent, posted by agencies, independent agents (mandataires) and developers of new builds; it carries no listings from private owners. It has no public API, but its listings show the French market as sellers price it today, months before the State's register of completed sales.

We read 10,071 listings of apartments for sale on 30 November 2026: 6,000 in Paris (300 per arrondissement), 2,700 in Lyon (about 300 per arrondissement) and 1,371 in Bordeaux (up to 300 per postcode).

## Asking prices, 30 November 2026

| Area | Median asking price per m² | Area | Median asking price per m² |
|---|---:|---|---:|
| Lyon 1st | 5,077 € | Lyon 7th | 5,741 € |
| Lyon 2nd | 5,739 € | Lyon 8th | 5,066 € |
| Lyon 3rd | 5,160 € | Lyon 9th | 3,730 € |
| Lyon 4th | 5,106 € | Bordeaux 33000 | 4,900 € |
| Lyon 5th | 4,558 € | Bordeaux 33100 | 4,959 € |
| Lyon 6th | 5,530 € | Bordeaux 33200 | 4,000 € |
| | | Bordeaux 33300 | 4,085 € |
| | | Bordeaux 33800 | 4,474 € |

In Paris, the median asking price ran from 8,312 €/m² in the 19th arrondissement to 15,145 €/m² in the 6th ([all 20 arrondissements](/fr/prix-annonces-vs-ventes-paris)).

These medians include new-build programmes, as the Actor returns them. Existing apartments only, against the notarised sales of the DVF register (January 2025 to June 2026, off-plan sales left out), asking prices run from 2% to 15% above in Paris, from 1% to 16% above in Lyon and from 6% to 21% above in Bordeaux: [the full comparison](/articles/30-asking-vs-sold-prices-paris-lyon-bordeaux).

- **Energy class**: in Paris, 5,293 of the 6,000 listings show a DPE class and 17.1% of them are F or G. In Lyon, 1,968 of 2,700 show one, 4.3% F or G. In Bordeaux, 759 of 1,371, 3.3% F or G and 19.5% A or B.
- **Price cuts**: 98 Paris listings, 78 in Lyon and 31 in Bordeaux show a price below their first one.
- **Who sells**: in Bordeaux, the accounts Bien'ici labels broker (588 listings), agency (494), independent agent (281), developer (5) and network (3).
- **Size and price**: the median Bordeaux apartment for sale had 67 m² and asked 279,500 €.

## What each listing gives

Title, transaction, property type, new build or not, price (a minimum and a maximum for new-build programmes), price per m², area, rooms, bedrooms, floor and building floors, DPE energy class with kWh/m²/year, gas-emissions class, heating, exposure, fibre, works needed, city, postcode, département, district, approximate coordinates, advertiser type and name, reference, publication and modification dates, number of photos, main image, listing URL, and optionally the full description. In monitor mode, the previous price and the drop in percent.

## Traps

1. **2,500 listings per search.** Bien'ici never shows more for one search: split a big city by postcode, price or area. In Bordeaux, the 2,500 most recent apartments held only 187 listings in 33200, in Montpellier 114 in 34080.
2. **Approximate locations.** Bien'ici blurs the position of every listing (all 1,371 Bordeaux listings were flagged approximate): map by postcode or district, not by point.
3. **New builds.** In Lyon, 498 of the 2,700 apartment listings were new-build programmes (1,264 of 4,800 in Marseille), 177 of 300 in the 7th: with them, the 7th asks 5,741 €/m²; without them, 5,000. Filter on `isNewBuild` before comparing listings with sales of existing homes, and keep the price and surface ranges of programmes apart.
4. **Asking is not sold.** Listings say what sellers want; for what buyers paid, use the [DVF sales register](/guides/french-property-prices-dvf-data).

## How to get the data

The [Bien'ici Scraper Actor on Apify](https://apify.com/euroscrape/bienici-scraper?fpr=53ztcw) returns the listings of a French city, arrondissement or postcode as JSON, CSV or Excel, for sale or rent, with filters on price, area, rooms, bedrooms, DPE class, new builds, price cuts and advertiser type, and the median price per m² of each search. Since 30 November 2026 a postcode returns only that postcode: `"33000"` is part of Bordeaux, not the whole city. Scheduled with a monitor name, it returns only new listings and price cuts. It costs $0.001 per listing plus $0.003 per run, and the first 100 listings are free once per Apify account.

Example input, apartments for sale in two Bordeaux postcodes:

```json
{ "locations": ["33000", "33100"], "transaction": "buy", "propertyTypes": ["flat"], "maxItemsPerSearch": 300 }
```

The same comparison in French, one page per city: [Paris](/fr/prix-annonces-vs-ventes-paris), [Lyon](/fr/prix-annonces-vs-ventes-lyon), [Marseille](/fr/prix-annonces-vs-ventes-marseille), [Toulouse](/fr/prix-annonces-vs-ventes-toulouse), [Nice](/fr/prix-annonces-vs-ventes-nice), [Nantes](/fr/prix-annonces-vs-ventes-nantes), [Montpellier](/fr/prix-annonces-vs-ventes-montpellier), [Bordeaux](/fr/prix-annonces-vs-ventes-bordeaux), [Rennes](/fr/prix-annonces-vs-ventes-rennes), [Grenoble](/fr/prix-annonces-vs-ventes-grenoble), [Lille](/fr/prix-annonces-vs-ventes-lille), [Toulon](/fr/prix-annonces-vs-ventes-toulon), [Saint-Étienne](/fr/prix-annonces-vs-ventes-saint-etienne), [Le Havre](/fr/prix-annonces-vs-ventes-le-havre), [Clermont-Ferrand](/fr/prix-annonces-vs-ventes-clermont-ferrand), [Tours](/fr/prix-annonces-vs-ventes-tours), [Rouen](/fr/prix-annonces-vs-ventes-rouen), [Nîmes](/fr/prix-annonces-vs-ventes-nimes), [Le Mans](/fr/prix-annonces-vs-ventes-le-mans), [Limoges](/fr/prix-annonces-vs-ventes-limoges), [Perpignan](/fr/prix-annonces-vs-ventes-perpignan), [Orléans](/fr/prix-annonces-vs-ventes-orleans) and [Amiens](/fr/prix-annonces-vs-ventes-amiens). In Marseille, new-build programmes were 1,264 of the 4,800 apartment listings (247 of 300 in the 15th arrondissement); in Nantes, existing flats were listed at the price they sell for (0% to +6%), in Nice 20% to 30% above.

## FAQ

**Does it include private sellers?**
No: Bien'ici only carries listings from professionals.

**Does it give phone numbers or e-mails?**
No. It gives the advertiser's name and type, never a person's contact details.

**Can I track price cuts?**
Yes: schedule the Actor with a monitor name; each run returns the new listings and those whose price went down, with the previous price.

**How fresh is it?**
Each run reads the live portal; a few hundred listings take about a minute.

From sale prices to rents: the [gross rental yield of 862 French towns](/tools/french-rental-yield-by-town) puts the State's asking rents against DVF sale prices, town by town.

*Figures read on 30 November 2026: apartments for sale, 300 listings per Paris arrondissement, about 300 per Lyon arrondissement and up to 300 per Bordeaux postcode. Not affiliated with Bien'ici.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
