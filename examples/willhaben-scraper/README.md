# willhaben Scraper: Marketplace, Cars & Real Estate (Austria)

willhaben.at scraper for Austria: marketplace listings, used cars and motorbikes, flats and houses for rent or sale, by keyword, any willhaben search URL or section. Car specs, m², rooms and price per m², deal score and price drop alerts.

**Run it on Apify:** [apify.com/euroscrape/willhaben-scraper](https://apify.com/euroscrape/willhaben-scraper) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~willhaben-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/willhaben-scraper
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "section": "flatsForRent",
  "state": "wien",
  "minRooms": 3,
  "maxItemsPerSearch": 50
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "listing",
  "id": "1609483100",
  "url": "https://www.willhaben.at/iad/immobilien/d/mietwohnungen/wien/wien-1180-waehring/-suedseitige-klassische-altbauwohnung-mit-erkerzimmer-nae…",
  "title": "***SÜDSEITIGE KLASSISCHE ALTBAUWOHNUNG MIT ERKERZIMMER NÄCHST TÜRKENSCHANZPARK***",
  "price": 1678.31,
  "priceText": "€ 1.678,31",
  "currency": "EUR",
  "vertical": "real_estate",
  "condition": null,
  "conditionLabel": null,
  "conditionSource": null,
  "location": "Wien, 18. Bezirk, Währing",
  "postcode": "1180",
  "district": "Wien",
  "state": "Wien",
  "address": null,
  "latitude": 48.23,
  "longitude": 16.34,
  "postedAt": "2026-11-10T01:09:00Z",
  "updatedAt": null,
  "expiresAt": null,
  "sellerType": "business",
  "shippingAvailable": null,
  "promoted": true,
  "imageUrl": "https://cache.willhaben.at/mmo/0/160/948/3100_428080054_hoved.jpg"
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
