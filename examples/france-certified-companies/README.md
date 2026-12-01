# France RGE & Qualiopi Scraper: Certified Company Leads

Official French lists: RGE contractors (entreprises RGE, artisans RGE, Qualibat, QualiPAC: heat pumps, solar, insulation; 59,000 with phone and email) and training providers (organismes de formation, Qualiopi). Optional directors, headcount, revenue. Alerts on new certifications.

**Run it on Apify:** [apify.com/euroscrape/france-certified-companies](https://apify.com/euroscrape/france-certified-companies) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-certified-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/france-certified-companies
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "list": "rge",
  "departments": [
    "69"
  ],
  "domains": [
    "Pompe à chaleur : chauffage"
  ],
  "maxItems": 20
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "rgeCompany",
  "list": "rge",
  "siret": "10963356000015",
  "siren": "109633560",
  "name": "PHENIX",
  "address": "50 RUE TETE D'OR",
  "postalCode": "69006",
  "city": "LYON",
  "department": "69",
  "latitude": null,
  "longitude": null,
  "phone": "(removed)",
  "phoneE164": "(removed)",
  "email": "(removed)",
  "website": null,
  "certifierPageUrl": "https://www.qualit-enr.org/acs_entreprise.php?id=86998",
  "worksForIndividuals": true,
  "domains": [
    "Pompe à chaleur : chauffage",
    "Chauffage et/ou eau chaude solaire",
    "Chauffe-Eau Thermodynamique"
  ],
  "domainsEn": [
    "Heat pump (heating)",
    "Solar heating or hot water",
    "Heat pump water heater"
  ],
  "matchedDomains": [
    "Pompe à chaleur : chauffage"
  ],
  "metaDomains": [
    "Installations d'énergies renouvelables"
  ],
  "certificationBodies": [
    "qualitenr"
  ],
  "qualificationCount": 3,
  "firstCertifiedOn": "2026-10-31",
  "latestCertifiedOn": "2026-10-31"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| RGE company | $0.003 |
| Training provider | $0.0015 |
| Official company profile | $0.002 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All examples](../README.md) · [All EuroScrape Actors](../../README.md)
