# Subito Scraper: Italian Listings, Cars, Real Estate & Alerts

Subito.it scraper for Italy: listings for sale, rentals, cars and real estate by keyword, search URL, region, town or category. Cars with km, fuel and power; homes with m², rooms and price per m²; deal score, shipping cost, price drop alerts.

**Run it on Apify:** [apify.com/euroscrape/subito-scraper](https://apify.com/euroscrape/subito-scraper) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~subito-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/subito-scraper
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "searches": [
    "iphone 13"
  ],
  "maxItemsPerSearch": 5
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "listing",
  "id": "667741887",
  "url": "https://www.subito.it/telefonia/iphone-13-promax-256-gb-perugia-667741887.htm",
  "title": "Iphone 13 ProMax 256 gb ",
  "price": 250,
  "currency": "EUR",
  "adType": "sale",
  "category": "Telefonia",
  "categoryId": 12,
  "condition": "good",
  "conditionLabel": "Buono - usato ma ben conservato",
  "region": "Umbria",
  "province": "Perugia",
  "provinceCode": "PG",
  "town": "Castiglione del Lago",
  "townIstat": "054009",
  "latitude": 43.13,
  "longitude": 12.05,
  "postedAt": "2026-11-09T18:36:05.295Z",
  "expiresAt": "2027-11-09T18:36:05.295Z",
  "shippable": true,
  "shippingCost": 0.99,
  "sellerType": "private",
  "businessName": null,
  "imageUrl": "https://images.sbito.it/api/v1/sbt-ads-images-pro/images/c9/c96f2c02-2252-4d33-be81-02acaf389346?rule=gallery-desktop-1x-auto"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Listing | $0.0002 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All examples](../README.md) · [All EuroScrape Actors](../../README.md)
