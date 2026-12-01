# UK Sold House Prices: Land Registry Price Paid by Postcode & Town

UK sold house prices from HM Land Registry Price Paid Data (England & Wales): every registered sale by town, district, county or postcode, with price, date, property type, new build, tenure and address. Free summary per location (median, by type). Monitor new sales with alerts. First 20 sales free.

**Run it on Apify:** [apify.com/euroscrape/uk-sold-prices](https://apify.com/euroscrape/uk-sold-prices) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~uk-sold-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/uk-sold-prices
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "locations": [
    "Manchester",
    "M1"
  ],
  "monthsBack": 6,
  "maxSalesPerLocation": 100
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "sale",
  "transactionId": "••••••••",
  "price": 290000,
  "date": "2026-09-29",
  "propertyType": "terraced",
  "newBuild": false,
  "tenure": "leasehold",
  "category": "standard",
  "address": "••, Ashbourne Road",
  "paon": "••",
  "saon": null,
  "street": "Ashbourne Road",
  "locality": "Eccles",
  "town": "Manchester",
  "district": "Salford",
  "county": "Greater Manchester",
  "postcode": "M30 •••",
  "outwardCode": "M30",
  "location": "Manchester",
  "sourceUrl": "http://landregistry.data.gov.uk/data/ppi/transaction/••••••••",
  "scrapedAt": "2026-11-07T23:52:58.936Z"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Sale | $0.0005 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All EuroScrape Actors](../../README.md)
