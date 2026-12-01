# US Federal Contracts: USAspending Awards & SAM.gov Opportunities

Federal contract awards from USAspending.gov (official API, no key): recipients, amounts, agencies, NAICS, states, dates; plus open SAM.gov opportunities with your free SAM.gov API key. Keyword, agency, NAICS and state filters, summaries, alerts.

**Run it on Apify:** [apify.com/euroscrape/us-federal-contracts](https://apify.com/euroscrape/us-federal-contracts) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~us-federal-contracts/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/us-federal-contracts
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "daysBack": 7,
  "awardTypes": [
    "contracts"
  ],
  "minAmount": 1000000,
  "maxItems": 400,
  "sortBy": "amount"
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "award",
  "awardId": "75P00123F37007",
  "generatedInternalId": "CONT_AWD_75P00123F37007_7570_75P00118D00009_7570",
  "awardFamily": "contracts",
  "awardType": "Delivery Order",
  "recipientName": "SERVEFED INC.",
  "recipientUei": "DJS8EKA7DLZ6",
  "recipientAddress": "4539 Metropolitan Ct",
  "recipientCity": "Frederick",
  "recipientState": "MD",
  "recipientZip": "21704",
  "recipientCountry": "USA",
  "recipientCounty": "Frederick",
  "amount": 25979558.94,
  "outlays": 18046506.22,
  "description": "CLINICAL WEST OCCUPATIONAL HEALTH SUPPORT SERVICES",
  "awardingAgency": "Department of Health and Human Services",
  "awardingSubAgency": "Office of the Assistant Secretary for Administration",
  "fundingAgency": "Department of Health and Human Services",
  "startDate": "2023-05-01",
  "endDate": "2027-03-31",
  "lastModified": "2026-10-31",
  "baseObligationDate": "2023-04-20",
  "naicsCode": "621999",
  "naicsLabel": "All Other Miscellaneous Ambulatory Health Care Services",
  "pscCode": "Q999",
  "pscLabel": "Medical- Other",
  "assistanceListing": null
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Federal award | $0.002 |
| SAM.gov opportunity | $0.003 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All EuroScrape Actors](../../README.md)
