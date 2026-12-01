# Australia New Companies: Weekly ASIC Register (ACN, ABN, Type)

Every company newly registered (or deregistered) with ASIC, from the official weekly ASIC Company Dataset on data.gov.au: name, ACN, ABN, type, class, sub-class, status, dates, former names. Filter by type, class, status, keywords. About 6,000 new companies a week. First 20 companies of every run free.

**Run it on Apify:** [apify.com/euroscrape/australia-companies](https://apify.com/euroscrape/australia-companies) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~australia-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/australia-companies
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API. Operating proprietary companies (no superannuation-trustee shells) registered in the last two weeks:

```json
{
  "daysBack": 14,
  "events": ["registration"],
  "companyTypes": ["APTY"],
  "subClasses": ["PROP"],
  "maxItems": 100
}
```

## Output

One real company (week of 19–25 October 2026; [`output-sample.json`](output-sample.json) has five rows: an operating company, a renamed one, a public non-profit company, a superannuation trustee and the free summary row). The ASIC file has no directors and no addresses; nothing personal is returned:

```json
{
  "event": "registration",
  "name": "FOREST FLOORS AUSTRALIA PTY LTD",
  "acn": "701 990 730",
  "abn": "91 701 990 730",
  "type": "APTY",
  "typeName": "Australian proprietary company",
  "class": "LMSH",
  "className": "Limited by shares",
  "subClass": "PROP",
  "subClassName": "Proprietary (other)",
  "status": "REGD",
  "statusName": "Registered",
  "registrationDate": "2026-10-19",
  "deregistrationDate": null,
  "previousNames": [],
  "asicUrl": "https://connectonline.asic.gov.au/RegistrySearch/faces/landing/panelSearch.jspx?searchText=701990730&searchType=OrgAndBusNm",
  "abnLookupUrl": "https://abr.business.gov.au/ABN/View?id=91701990730"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Company | $0.003 |

Apify subscribers get 10–30% off depending on their plan.

## More

- Guide: [New companies registered in Australia: how to get the ASIC list](../../guides/australia-new-companies-list.md)
- [All EuroScrape Actors](../../README.md)
