# French Companies Scraper: SIRENE Leads, Directors & Emails

French companies API & SIRENE scraper, a company scraper: French company data, 26M+ companies (entreprises françaises, France annuaire) from INSEE SIRENE (SIREN, SIRET) by activity (NAF), area, size, revenue. Directors, VAT; verified website, emails, phones: company data France, B2B leads, no cap.

**Run it on Apify:** [apify.com/euroscrape/france-companies](https://apify.com/euroscrape/france-companies) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/france-companies
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "nafCodes": [
    "43.22A"
  ],
  "departments": [
    "38"
  ],
  "employeeRanges": [
    "11",
    "12"
  ],
  "maxItems": 100,
  "findContacts": true
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "siren": "501542021",
  "name": "SYSTEMES SOLAIRES",
  "legalName": "SYSTEMES SOLAIRES",
  "acronym": null,
  "status": "active",
  "createdAt": "2007-12-07",
  "ageYears": 18,
  "closedAt": null,
  "legalForm": {
    "code": "5599",
    "label": "SA à conseil d'administration (s.a.i.)"
  },
  "companyCategory": "PME",
  "nafCode": "43.22B",
  "nafLabel": "Travaux d’installation d’équipements thermiques et de climatisation",
  "sector": "F",
  "sectorLabel": "Construction",
  "employees": {
    "code": "12",
    "label": "20 à 49 salariés",
    "min": 20,
    "max": 49,
    "year": 2023
  },
  "isEmployer": null,
  "establishmentsCount": 273,
  "openEstablishmentsCount": 251,
  "headquarters": {
    "siret": "50154202100057",
    "isHeadquarters": true,
    "status": "active",
    "tradeName": null,
    "address": "20 RUE LE CORBUSIER 63800 COURNON-D'AUVERGNE",
    "postalCode": "63800",
    "city": "COURNON-D'AUVERGNE",
    "cityCode": "63124",
    "department": "63",
    "departmentName": "Puy-de-Dôme",
    "region": "84",
    "regionName": "Auvergne-Rhône-Alpes"
  },
  "matchingEstablishments": [],
  "latestFinances": {
    "year": 2024,
    "revenue": 36754436,
    "netIncome": 9196836,
    "revenueDisclosed": true
  },
  "financesHistory": [
    {
      "year": 2024,
      "revenue": 36754436,
      "netIncome": 9196836,
      "revenueDisclosed": true
    }
  ],
  "vatNumber": "FR02501542021",
  "labels": [
    "RGE"
  ],
  "collectiveAgreements": [
    "2420",
    "1597",
    "2609"
  ],
  "links": {
    "annuaireEntreprises": "https://annuaire-entreprises.data.gouv.fr/entreprise/501542021",
    "pappers": "https://www.pappers.fr/entreprise/501542021",
    "societeCom": "https://www.societe.com/cgi-bin/search?champs=501542021"
  },
  "changeType": null,
  "scrapedAt": "2026-09-29T13:25:01.228Z"
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Company | $0.004 |
| Website & contacts found | $0.025 |

Apify subscribers get 10–30% off depending on their plan.

## More

- Ready-made example: [Build a list of French plumbing companies by area](https://apify.com/euroscrape/france-companies/examples/french-plumbing-companies-with-contacts)
- Ready-made example: [Liste d'entreprises par code NAF et par département](https://apify.com/euroscrape/france-companies/examples/liste-entreprises-par-code-naf-et-departement)
- Ready-made example: [Find newly created French companies by sector and area](https://apify.com/euroscrape/france-companies/examples/new-french-companies-by-sector-and-area)
- Ready-made example: [KYB check of French companies from a list of SIREN numbers](https://apify.com/euroscrape/france-companies/examples/kyb-check-french-companies-siren-list)
- Ready-made example: [French companies under insolvency proceedings (BODACC)](https://apify.com/euroscrape/france-companies/examples/french-companies-in-insolvency-proceedings-bodacc)
- Ready-made example: [Get alerted when new companies open in your French area](https://apify.com/euroscrape/france-companies/examples/alert-new-french-companies-in-your-area)
- Ready-made example: [Entreprises en redressement ou liquidation judiciaire (BODACC)](https://apify.com/euroscrape/france-companies/examples/entreprises-en-liquidation-ou-redressement-judiciaire)
- Ready-made example: [Entreprises nouvellement créées par activité et département](https://apify.com/euroscrape/france-companies/examples/entreprises-nouvellement-creees-par-departement)
- Article: [Build B2B lead lists from official company registers (France SIRENE and UK Companies House)](../../articles/05-company-registers-leads.md)
- [All EuroScrape Actors](../../README.md)
