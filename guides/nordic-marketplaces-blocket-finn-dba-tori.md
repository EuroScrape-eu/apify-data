---
lang: en
ref: nordiques-guide
title: "Blocket, Finn, DBA, Tori: Nordic Marketplace Data Compared"
description: >-
  A used iPhone 14 cost a median €328 on Finn (Norway), €294 on Blocket (Sweden), €280 on Tori (Finland) and €268 on DBA (Denmark) on 30 November 2026. How to get the listings.
---
# Blocket, Finn, DBA and Tori: Nordic second-hand marketplace data compared

Each Nordic country has its own leading classifieds site: **Blocket** in Sweden, **FINN.no** in Norway, **DBA** in Denmark and **Tori** in Finland. They work alike (a search, a price, a location, private or business sellers, shipping or pick-up) but in four languages and three currencies, so comparing prices across them by hand takes a while.

We compared them on one common product on 30 November 2026.

## A used iPhone 14 in four countries

For each site we took the first 300 listings returned for "iPhone 14" (published from mid-October to 30 November 2026) and kept only the base model: no Pro, Plus or Max, no cases, chargers or screen protectors, no "wanted" ads. Prices are converted at the European Central Bank rates of 27 November 2026.

| Marketplace | Country | Base-model listings | Median price | In euros | Middle half of prices |
|---|---|---|---|---|---|
| FINN.no | Norway | 71 | 3,500 NOK | €328 | 2,500 to 4,190 NOK |
| Blocket | Sweden | 77 | 3,290 SEK | €294 | 2,900 to 3,800 SEK |
| Tori | Finland | 72 | €280 | €280 | €243 to €308 |
| DBA | Denmark | 44 | 2,000 DKK | €268 | 1,800 to 2,337 DKK |

The same phone was **€60 dearer in Norway than in Denmark** at the median, a gap of 22%.

Across the 1,200 listings:

- **Private sellers** posted 72% to 80% of them (216 of 300 on FINN, 225 on Blocket, 232 on DBA, 241 on Tori); the rest are shops, often selling graded refurbished phones ("Grade A", "Grade B").
- **Shipping** was offered on 125 (DBA) to 172 (FINN) of the 300 listings; the others are pick-up only.
- **Only 44 to 77 of the 300 results were the base phone.** Searches return the Pro and Plus models, cases and spare parts too: filter on the title, and on a minimum price, before you compute anything.

## What each listing gives

Title, price and currency, previous price and price drop when the seller lowered it, location with latitude and longitude, private or business seller, shipping available or not, publication date, photo and link. The data is the same on the four sites, so one script reads all of them.

## How to get the data

The four sites have no public API for listings. Four Apify Actors, one per site, return the listings of any search as JSON, CSV or Excel:

- [Blocket Scraper](https://apify.com/euroscrape/blocket-scraper?fpr=53ztcw) (Sweden)
- [FINN.no Scraper](https://apify.com/euroscrape/finn-no-scraper?fpr=53ztcw) (Norway)
- [DBA.dk Scraper](https://apify.com/euroscrape/dba-dk-scraper?fpr=53ztcw) (Denmark)
- [Tori.fi Scraper](https://apify.com/euroscrape/tori-fi-scraper?fpr=53ztcw) (Finland)

Each one takes several searches per run, with minimum and maximum price, private or business sellers and shipping only, and gives the median price of each search at the end of the run. Scheduled with a monitor name, it returns only the new listings and the ones whose price went down, which works as a price-drop alert. They cost $1 per 1,000 listings plus $0.003 per run, and the first 100 listings are free once per Apify account.

Example input, the same for the four Actors (price filters, when you add them, are in the site's own currency):

```json
{ "searches": ["iPhone 14", "PlayStation 5"], "sellerType": "private", "onlyShippable": true, "maxItemsPerSearch": 300 }
```

For the euro-zone marketplaces (Vinted, Kleinanzeigen, Marktplaats, Subito, Wallapop, willhaben), see [second-hand marketplace price comparison in Europe](/guides/second-hand-marketplace-price-comparison-europe).

## FAQ

**Who uses Nordic marketplace data?**
Resellers and refurbishers who buy where a product is cheap and sell where it is dear, price-tracking and deal apps, and brands following the second-hand prices of their products.

**Can I compare prices in one currency?**
Each listing keeps its own currency (SEK, NOK, DKK or EUR); convert with the day's exchange rate, as in the table above.

**Are sellers' names or phone numbers included?**
No. The Actors return the listing, its price and its location, not the seller's identity or contact details.

**How fresh is it?**
Each run reads the live site; a search of a few hundred listings takes seconds.

*Figures read on 30 November 2026 from the first 300 listings returned for "iPhone 14" on each site; exchange rates: European Central Bank, 27 November 2026. Not affiliated with Blocket, FINN.no, DBA or Tori.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
