# US New Business Leads: New LLC & Company Filings by State

New US companies from official state registers and city business licenses (New York, Colorado, Connecticut, Texas, Oregon, Pennsylvania, Chicago, Seattle, Los Angeles, San Francisco): name, type, filing date, address, activity. New business leads daily, with alerts. No key.

**Run it on Apify:** [apify.com/euroscrape/us-new-companies](https://apify.com/euroscrape/us-new-companies) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~us-new-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/us-new-companies
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "daysBack": 7,
  "states": [
    "NY",
    "CO",
    "CT"
  ],
  "maxItems": 100
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "company",
  "companyNumber": "CT-3546983",
  "name": "Gaynor Digital LLC",
  "tradeName": null,
  "legalForm": "Limited liability company (LLC)",
  "entityType": "llc",
  "registeredOn": "2026-11-07",
  "activity": "Custom Computer Programming Services (NAICS 541511)",
  "address": "751 Daniels Farm Rd, Trumbull, CT 06611",
  "city": "Trumbull",
  "postcode": "06611",
  "area": null,
  "stateCode": "CT",
  "stateName": "Connecticut",
  "sourceCode": "CT",
  "sourceKind": "state_register",
  "source": "Connecticut register (Secretary of the State)",
  "sourceUrl": "https://data.ct.gov/resource/n7gp-d28j.json?accountnumber=3546983&$select=accountnumber,name,status,date_registration,business_type,naics…",
  "changeType": null,
  "scrapedAt": "2026-11-07T18:09:03.597Z"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| New company | $0.003 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [Google Sheets template: new companies every Monday](https://docs.google.com/spreadsheets/d/1n81RIWWIgnX1QjIGxU85ApbkJLCKf9aeyA1hAXOQL-k/edit)
- [All EuroScrape Actors](../../README.md)
