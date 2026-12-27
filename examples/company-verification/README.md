# Company Verification API: Bulk KYB Check, UK & France

Company verification in bulk: paste company names, SIREN, SIRET, VAT or Companies House numbers and get a KYB check from the official registers of France and the UK: does the company exist, is it active, address, directors, VAT number, insolvency proceedings. Pay only for companies found.

**Run it on Apify:** [apify.com/euroscrape/company-verification](https://apify.com/euroscrape/company-verification) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~company-verification/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/company-verification
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "companies": [
    "Casino Guichard Perrachon | FR",
    "Doctolib | FR",
    "FR40303265045",
    "00445790",
    "Monzo Bank Ltd"
  ]
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "input": "Casino Guichard Perrachon | FR",
  "matchStatus": "verified",
  "matchMethod": "registered_name",
  "matchConfidence": "high",
  "note": null,
  "name": "CASINO, GUICHARD-PERRACHON",
  "tradeName": null,
  "country": "FR",
  "registrationNumber": "554501171",
  "status": "insolvency_proceedings",
  "registerStatus": "active",
  "incorporatedOn": "1955-01-01",
  "closedOn": null,
  "ageYears": 71,
  "legalForm": "SA à conseil d'administration (s.a.i.)",
  "activityCode": "64.20Z",
  "activity": "Activités des sociétés holding",
  "address": "1 COURS ANTOINE GUICHARD 42000 SAINT-ETIENNE",
  "postalCode": "42000",
  "city": "SAINT-ETIENNE",
  "employees": "10 à 19 salariés",
  "directors": [
    {
      "name": "(removed here)",
      "role": "Administrateur",
      "type": "person",
      "appointedOn": null
    }
  ],
  "vatNumber": "FR85554501171",
  "vatStatus": "valid",
  "insolvency": {
    "status": "safeguard_plan",
    "inProceedings": true,
    "hasHistory": true,
    "lastNoticeOn": "2024-02-28",
    "court": "Greffe du Tribunal de Commerce de Paris",
    "noticeUrl": "https://www.bodacc.fr/pages/annonces-commerciales-detail/?q.id=id:A202400412912"
  },
  "latestAccountsYear": 2024,
  "accountsOverdue": null,
  "registerUrl": "https://annuaire-entreprises.data.gouv.fr/entreprise/554501171"
}
```

## Price

| Event | Price |
|---|---|
| Company verified | $0.004 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All EuroScrape Actors](../../README.md)
