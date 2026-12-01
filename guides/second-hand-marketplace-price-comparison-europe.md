---
lang: en
title: Second Hand Marketplace Price Comparison Europe
description: Compare used prices across Vinted, Kleinanzeigen, Marktplaats, Subito, Wallapop and willhaben in euros. Deal score and resale margin. Pay per result.
---
# Second-hand marketplace price comparison in Europe: one search, many countries

The same used console, bike or phone sells for very different prices in Vienna, Amsterdam, Madrid or Copenhagen. Checking each marketplace by hand means different languages, different currencies, different filters and a lot of tabs. This page explains how to compare second-hand prices across European marketplaces in one run with the [EU Second-Hand Marketplaces Scraper](https://apify.com/euroscrape/eu-marketplace-deals), and what to expect.

## Which marketplaces

The robot covers Kleinanzeigen (Germany), Vinted, Marktplaats (Netherlands), Subito (Italy), Wallapop (Spain), willhaben (Austria), Blocket, DBA, FINN and OLX in Poland, Portugal, Romania and Bulgaria: 18 countries in total. Each listing is returned with its price converted to euros, so a comparison between countries needs no spreadsheet work.

## How to compare prices on used items

A fair price comparison for second-hand items takes more than the lowest number on the page:

- **Same item**: same model and version. A lite edition or a missing accessory changes the price.
- **Same currency**: convert Danish, Swedish, Norwegian, Polish or Romanian prices before comparing.
- **Several listings**: use the median of comparable ads, not a single one. Asking prices are not sale prices.
- **Total cost**: add shipping and platform fees, and check the condition before you buy.

## What you get for each search

- **The listing**: title, price, condition when the site shows it, location, date, seller type and link.
- **A market price** estimated from comparable listings, with a confidence level and the number of comparables used.
- **A deal score** from 0 to 100 and the difference with the market price in percent.
- **A country comparison**: the median price in the listing's own country, the European median, the country where the item sells highest, and the potential margin if you bought here and sold there.
- **A free market summary** per search, to see the spread without counting rows.

Treat the resale margin as an indication: it ignores shipping, fees, customs for non-euro countries and the time you need to sell.

## Free alternatives, honestly

Each marketplace has its own search page and its own saved-search alerts, all free. If you only follow one site in one country, those alerts are enough. Price comparison tools exist for new goods, but they rarely cover classified ads. The robot is useful when you compare across countries, want one table in euros, and need a score to sort hundreds of listings. For one site only, see our dedicated guides, for example the [Vinted price alert](/guides/vinted-price-alert) or the [willhaben alert](/guides/willhaben-suchagent-alternative).

## A real example

From the sample kept for this robot (a search for "nintendo switch oled" on willhaben, Austria, collected on 30 September 2026):

```json
{
  "type": "listing",
  "query": "nintendo switch oled",
  "marketplace": "willhaben",
  "country": "AT",
  "price": 99.99,
  "currency": "EUR",
  "marketPriceEur": 200,
  "priceVsMarketPct": -50,
  "dealScore": 100,
  "comparablesCount": 8,
  "europeMedianEur": 218.33,
  "bestResaleCountry": "DK",
  "bestResaleMedianEur": 266.33,
  "potentialMarginEur": 166.34
}
```

The listing was priced at half the market price and the median in Denmark was higher than in Austria. Note what the data does not say: the seller's title mentioned a lite console and accessories, so a high score is a reason to read the ad, not to buy. Prices on these sites change daily. See the [full sample output](/examples/eu-marketplace-deals).

## Compare prices in three steps

1. **Enter what you look for** in the Apify Console (a search term such as a model name), the countries or marketplaces, and a maximum number of results.
2. **Run it**, or schedule it daily to catch new bargains and price drops.
3. **Sort the dataset** by deal score or margin, download it as CSV or Excel, or send it to Slack or a sheet through the API.

AI agents can use it through `https://mcp.apify.com?tools=euroscrape/eu-marketplace-deals`; see our [MCP guide](/guides/euroscrape-mcp-claude-chatgpt-cursor).

## Pricing

Pay per result, no subscription: 0.003 USD per run and 0.001 USD per listing delivered. 100 listings cost about 0.10 USD plus the start fee. The market summary is free. Read from the robot's pricing file on 10 November 2026.

## FAQ

**How can I compare used prices across several European countries?** Run one search over several marketplaces; every price comes back in euros with the median of each country.

**Is there an arbitrage or resale tool for second-hand goods?** The robot computes a potential margin between the country of the listing and the best resale country, as an indication only.

**Does it include Vinted and OLX?** Yes, Vinted and OLX Poland, Portugal, Romania and Bulgaria are included.

**Can I be alerted to new bargains?** Yes, schedule the run and filter on the deal score.

**Are prices reliable?** The market price comes from comparable listings and comes with a confidence level and the number of comparables; check it before acting.

[Open the EU Second-Hand Marketplaces Scraper on Apify](https://apify.com/euroscrape/eu-marketplace-deals)

Comparison: [best Vinted scraper 2026](/guides/best-vinted-scraper).
