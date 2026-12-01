# Wallapop Scraper: Listings, Price Alerts & Deals (Spain, Italy)

Wallapop scraper: search used items (iPhone, cars, furniture) by keyword in Madrid, Barcelona or any Spanish, Italian or Portuguese city, with price filters, car make/model/year/km, new-listing tracking, price drop alerts and deal score. Fast API, no browser.

**Run it on Apify:** [apify.com/euroscrape/wallapop-scraper](https://apify.com/euroscrape/wallapop-scraper) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~wallapop-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/wallapop-scraper
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "searches": [
    "bicicleta electrica"
  ],
  "country": "ES",
  "maxItemsPerSearch": 5
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "listing",
  "id": "4z48wv37xrjy",
  "url": "https://es.wallapop.com/item/bicicleta-electrica-plegable-negra-1322637538",
  "title": "Bicicleta Eléctrica Plegable Negra",
  "price": 550,
  "currency": "EUR",
  "market": "ES",
  "category": "Bicicletas > Bicicletas y triciclos > Bicicletas eléctricas",
  "categoryId": 17000,
  "shippingAvailable": true,
  "shippable": true,
  "reserved": false,
  "promoted": null,
  "refurbished": false,
  "hasWarranty": false,
  "sellerTopProfile": false,
  "city": "Sitges",
  "postalCode": "08870",
  "region": "Cataluña",
  "province": "Barcelona",
  "countryCode": "ES",
  "latitude": 41.23,
  "longitude": 1.82,
  "postedAt": "2026-11-09T19:03:41.148Z",
  "updatedAt": "2026-11-09T19:03:56.553Z"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Listing | $0.0002 |
| Listing with details | $0.0006 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All examples](../README.md) · [All EuroScrape Actors](../../README.md)
