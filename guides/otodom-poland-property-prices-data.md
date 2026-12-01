---
lang: en
ref: otodom-guide
title: "Otodom Data: Flat Prices per m² in Warsaw, Kraków, Wrocław"
description: >-
  Asking prices of flats for sale on Otodom on 30 November 2026: 18,400 PLN/m² in Warsaw, 15,300 in Kraków, 13,900 in Wrocław. How to export Polish property listings.
---
# Otodom data: asking prices of flats in Warsaw, Kraków and Wrocław

**Otodom** is the largest property portal in Poland: flats, houses, plots and commercial space, for sale and to rent, from agencies, developers and private owners. It has no public API, but its listings are the quickest way to read the Polish market as it stands today, before any official statistics.

We read the first 600 listings of flats for sale returned for each of three cities on 30 November 2026.

## Asking prices, 30 November 2026

| City | Median price per m² | In euros | Middle half | Median asking price | Median area |
|---|---|---|---|---|---|
| Warsaw | 18,400 PLN | €4,118 | 15,263 to 21,964 PLN | 923,500 PLN | 54 m² |
| Kraków | 15,300 PLN | €3,425 | 13,756 to 17,741 PLN | 788,774 PLN | 52 m² |
| Wrocław | 13,900 PLN | €3,111 | 11,978 to 15,890 PLN | 689,000 PLN | 53 m² |

Euros at the European Central Bank rate of 27 November 2026 (4.4678 PLN). Sellers in Warsaw asked 32% more per square metre than in Wrocław.

- **Who sells**: about 90% of the listings came from professionals, agencies and developers (538 to 549 of 600); private owners posted 51 to 62.
- **New builds**: 74 of the Warsaw listings, 134 in Kraków and 118 in Wrocław belonged to a developer's new-build project.
- **Size**: two- and three-room flats made up 62% to 68% of the listings in each city.

These are asking prices, not sale prices: they show what sellers want today and move faster than notarial statistics, but a sale usually closes below the asking price.

## What each listing gives

Title, transaction, property type, price and currency, price per square metre, area, rooms, floor, city, district, neighbourhood and street, voivodeship, features, new-build project name, agency or private owner, publication and refresh dates, number of photos, exclusive and promoted flags, and the previous price with the drop in percent when a monitored listing is reduced.

## Traps

1. **Promoted and refreshed listings.** Agencies pay to push listings back to the top; a listing first published years ago can look new. Use the creation date, not the position.
2. **Price on request.** Some listings, often developers', show no price; leave them out of any median.
3. **Duplicates across agencies.** The same flat can be listed by several agencies; group by street, area and floor before counting stock.

## How to get the data

The [Otodom Scraper Actor on Apify](https://apify.com/euroscrape/otodom-scraper?fpr=53ztcw) returns Otodom listings as JSON, CSV or Excel: about 65 cities by name, voivodeships or any Otodom search URL; sale or rent; flats, houses, rooms, plots, commercial space, garages or new-build investments; price and area ranges; private owners only. Scheduled with a monitor name, it returns only new listings, or only price drops. It costs $1 per 1,000 listings plus $0.003 per run, and the first 100 listings are free once per Apify account.

Example input, flats for sale in three cities:

```json
{ "locations": ["Warszawa", "Kraków", "Wrocław"], "transaction": "sale", "propertyType": "flat", "maxItems": 600 }
```

For France, see [French property prices from the DVF sales register](/guides/french-property-prices-dvf-data).

## FAQ

**Who uses Otodom data?**
Investors comparing cities and districts, agencies and developers watching competing stock and prices, valuers, proptech apps and researchers.

**Can I track price reductions?**
Yes: schedule the Actor with a monitor name and price drops only; each run returns the listings whose price went down, with the previous price.

**Does it include sellers' phone numbers?**
No. It gives the agency's name and page when the seller is a professional, never a private owner's identity or phone.

**How fresh is it?**
Each run reads the live portal; a few hundred listings take a minute or two.

*Figures read on 30 November 2026 from the first 600 listings of flats for sale returned for each city; exchange rate: European Central Bank, 27 November 2026. Not affiliated with Otodom.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
