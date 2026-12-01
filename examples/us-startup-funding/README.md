# US Startup Funding: SEC Form D Filings, Rounds & Investors

Every private fundraising declared to the SEC (Form D, Regulation D): company, state, industry, amount sold, total offering, investors count, security type, filing date and the link to EDGAR. Filter by state, industry, amount, equity rounds, keywords. Investment funds excluded by default. Monitor mode + alerts. First 20 filings free.

**Run it on Apify:** [apify.com/euroscrape/us-startup-funding](https://apify.com/euroscrape/us-startup-funding) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~us-startup-funding/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/us-startup-funding
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API. Technology and health-care companies that sold at least $1M of equity in the last 7 days:

```json
{
  "daysBack": 7,
  "industries": [
    "Technology",
    "Health Care"
  ],
  "securityTypes": [
    "equity"
  ],
  "minAmountSold": 1000000,
  "maxItems": 100
}
```

## Output

One real filing (week of 2–6 November 2026; [`output-sample.json`](output-sample.json) has six). Executive officers and directors are counted by role; their names are never returned:

```json
{
  "type": "filing",
  "form": "D",
  "isAmendment": false,
  "filingDate": "2026-11-02",
  "accessionNumber": "0002127537-26-000001",
  "cik": "0002127537",
  "issuerName": "A10 Systems Inc.",
  "previousNames": [],
  "entityType": "Corporation",
  "jurisdictionOfIncorporation": "Delaware",
  "yearOfIncorporation": 2023,
  "incorporatedWithinFiveYears": true,
  "address": {
    "street1": "491 Dutton Street",
    "street2": "Suite 104",
    "city": "Lowell",
    "state": "MA",
    "stateName": "Massachusetts",
    "zip": "01854"
  },
  "state": "MA",
  "phone": "4048190314",
  "industry": "Telecommunications",
  "industryGroup": "Technology",
  "isPooledInvestmentFund": false,
  "fundType": null,
  "revenueRange": "Decline to Disclose",
  "federalExemptions": [
    "06b"
  ],
  "dateOfFirstSale": "2026-01-14",
  "moreThanOneYear": false,
  "securityTypes": [
    "equity"
  ],
  "isBusinessCombination": false,
  "minimumInvestment": 0,
  "totalOfferingAmount": 5032831,
  "offeringAmountIndefinite": false,
  "totalAmountSold": 4814331,
  "totalRemaining": 218500,
  "investorsCount": 68,
  "hasNonAccreditedInvestors": false,
  "salesCommissions": 0,
  "findersFees": 0,
  "relatedPersonsCount": 2,
  "relatedPersonRoles": {
    "Executive Officer": 1,
    "Director": 2
  },
  "xmlUrl": "https://www.sec.gov/Archives/edgar/data/2127537/000212753726000001/primary_doc.xml",
  "edgarUrl": "https://www.sec.gov/Archives/edgar/data/2127537/000212753726000001/0002127537-26-000001-index.htm",
  "source": "U.S. Securities and Exchange Commission, EDGAR Form D filings (public domain)."
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Form D filing | $0.004 |

Apify subscribers get 10–30% off depending on their plan.

## More

- Guide: [Form D filings list: find startups that just raised funding](../../guides/form-d-filings-list.md)
- [All EuroScrape Actors](../../README.md)
