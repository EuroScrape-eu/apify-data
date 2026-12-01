---
lang: en
title: Land Registry Price Paid Data: Download by Postcode
description: >-
  Download HM Land Registry Price Paid Data by town, district or postcode as JSON or CSV, with medians and new-sale alerts. $0.0005 per sale, first 20 free.
---
# Land Registry Price Paid Data: download sold prices by postcode, town or district

**In short:** HM Land Registry publishes every registered residential sale in England and Wales as open data, free under the Open Government Licence v3.0. The official route is the full monthly or yearly file on GOV.UK, a CSV of several gigabytes that you filter yourself. If you only want one town, district or postcode, the [UK Sold House Prices Scraper](https://apify.com/euroscrape/uk-sold-prices) queries the same register for you and returns clean rows plus a free summary. It costs $0.0005 per sale (price read on 13 November 2026), and the first 20 sales of every run are free.

## HM Land Registry price paid data search: which one do you need?

For one address or one street, a free search is enough: use the Land Registry's own Price Paid Data search. For the whole of England and Wales, take the official property price paid data file. For all sales of a few towns or postcodes as a table, again every month, a scraper saves the filtering.

## Three ways to get HM Land Registry Price Paid Data

**1. The official download.** GOV.UK offers the complete Price Paid Data file, the yearly files and the current month, in text or CSV format. It is the right choice if you need all of England and Wales since 1995 in one database. The catch: the file has no column headers, one line per sale, and you must filter by postcode or town and join the address fields yourself.

**2. The HM Land Registry search and linked data.** The Land Registry open data site lets you search by street, town or postcode and download the selection as CSV. It is good for a quick one-off. It is not built for a scheduled job, for several places at once, or for getting summary statistics.

**3. A ready-made scraper.** The Apify actor reads the same register and returns one JSON object per sale. You give it a list of places such as `["Manchester", "M1"]`, how many months back to look, and a cap per place. It is an unofficial tool built on public open data, not a Land Registry product.

## What one sale looks like

Real row from a run for Manchester, September 2026 (house number and part of the postcode masked here, record link shortened):

```json
{
  "type": "sale",
  "price": 290000,
  "date": "2026-09-29",
  "propertyType": "terraced",
  "newBuild": false,
  "tenure": "leasehold",
  "address": "••, Ashbourne Road",
  "town": "Manchester",
  "district": "Salford",
  "county": "Greater Manchester",
  "postcode": "M30 •••",
  "sourceUrl": "http://landregistry.data.gov.uk/data/ppi/transaction/…"
}
```

Every row links back to the official record, so you can check any figure at the source.

## The free summary row

Each place also gets a summary row, and summary rows are never charged. For Manchester in September 2026 it reported 60 sales in the sample, a median price of £257,500, a mean of £289,587, a range from £115,000 to £795,000, and a split by property type: terraced 30 sales (median £249,225), semi-detached 15 (£265,000), detached 9 (£345,000) and flat 6 (£165,000). You also get the freehold and leasehold split and the share of new builds.

## A known delay you should plan for

HM Land Registry publishes a sale one to three months after completion. The latest month in any extract is therefore always incomplete, and it fills in over the following months. The summary row says this explicitly in its `knownDelay` field. If you compare months, compare complete months only.

## Inputs

```json
{
  "locations": ["Manchester", "M1"],
  "monthsBack": 6,
  "maxSalesPerLocation": 100
}
```

A location can be a town, a district or a postcode area. The actor tells you in `matchedBy` how it interpreted each one.

## What it costs

A run starts at $0.003. Each sale is $0.0005, so 1,000 sales cost about $0.50 and 10,000 about $5.00. The first 20 sales of every run and all summary rows are free. There is no subscription: you pay per result on Apify.

## Who uses this

- **Estate agents and valuers** who want recent comparable sales around a postcode.
- **Property investors** tracking the median price of a district month after month.
- **Developers of property apps** who need Price Paid Data as an API without hosting the whole file.
- **Journalists and researchers** who want a clean extract for one area.

## Use it as an API

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~uk-sold-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations":["Manchester"],"monthsBack":6,"maxSalesPerLocation":100}'
```

You can also export the result as CSV or Excel from the dataset, push it to Google Sheets, or schedule the run weekly to get alerts on new sales.

## Licence and limits

The data is Crown copyright, used under the Open Government Licence v3.0. Keep the attribution line that the summary row contains. The register covers England and Wales only: Scotland and Northern Ireland have their own registers and are not included. Sales that are not at full market value are marked with a category so you can filter them out.

## Rental yield by area

Prices are half of a buy-to-let sum. Against the ONS average private rent (October 2026), the average price of the UK House Price Index (September 2026) gives a median gross yield of 4.5% across 316 council areas of England and Wales, from 3.0% in Derbyshire Dales to 7.0% in Newcastle upon Tyne. Every council, region by region: [UK rental yield by area](/tools/uk-rental-yield-by-area).

## Official file or scraper?

Use the official file if you want the whole country in your own database. Use the scraper if you want a handful of places, a medians table, or a scheduled job without writing the filtering code. See the [full example with real output](https://euroscrape.com/examples/uk-sold-prices/) and the [UK sold prices by town](https://euroscrape.com/uk/sold-prices/) pages for ready-made tables.

## FAQ

**Is Land Registry Price Paid Data free to use?**
Yes. It is published under the Open Government Licence v3.0, so you can reuse it commercially if you keep the attribution. The scraper is a paid service: a run start plus a price per sale returned, with the first 20 sales of every run free.

**Does it cover Scotland and Northern Ireland?**
No. Price Paid Data covers England and Wales only. Scotland (Registers of Scotland) and Northern Ireland publish their own figures separately.

**How recent are the sales?**
Sales appear one to three months after completion, so the latest month is always incomplete. Compare complete months when you look at trends.

**What is the average rental yield in England and Wales?**
4.5% gross for the median council area, comparing ONS average private rents with UK House Price Index average prices; half of the 316 areas sit between 4.0% and 5.1%. The figure is before letting fees, repairs, voids, mortgage and tax.
