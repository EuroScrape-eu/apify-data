# AutoScout24 Scraper: Used Car Listings Europe, Deals & Alerts

Scrapes AutoScout24 used car and motorbike listings in Germany, France, Italy, Spain, Netherlands, Belgium, Austria and Luxembourg in one run, with price, mileage, year, fuel, seller type, market price of similar cars and a deal score. Alerts on new listings.

**Run it on Apify:** [apify.com/euroscrape/autoscout24-scraper](https://apify.com/euroscrape/autoscout24-scraper) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~autoscout24-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/autoscout24-scraper
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "searches": [
    "BMW 320"
  ],
  "countries": [
    "DE"
  ],
  "maxListingsPerSearchAndCountry": 5
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "listing",
  "id": "94f9471d-e79a-43a9-a279-fc3ab37333aa",
  "url": "https://www.autoscout24.com/offers/bmw-320-3-touring-automatik-klimaauto-pdc-ahk-diesel-silver-cat_ma13mo1641-94f9471d-e79a-43a9-a279-fc3…",
  "title": "BMW 320 3 Touring Automatik Klimaauto. PDC AHK",
  "vehicleType": "car",
  "make": "BMW",
  "model": "320",
  "modelGroup": "3 Series",
  "variant": "Touring",
  "version": "3 Touring Automatik Klimaauto. PDC AHK",
  "motorType": "320d",
  "equipment": null,
  "condition": "used",
  "firstRegistration": "2008-10",
  "year": 2008,
  "mileageKm": 320000,
  "fuel": "Diesel",
  "transmission": "Automatic",
  "powerKw": 130,
  "powerHp": 177,
  "engineCcm": 1995,
  "consumption": null,
  "co2": null,
  "price": 2200,
  "currency": "EUR"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Car listing delivered | $0.0008 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All examples](../README.md) · [All EuroScrape Actors](../../README.md)
