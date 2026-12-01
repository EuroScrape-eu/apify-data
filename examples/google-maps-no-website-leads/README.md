# Google Maps No-Website Leads: Businesses Without Website

Finds local businesses on Google Maps that have no website, with phone, address, rating and a lead score. Double-checks for hidden sites (a registered domain with nothing on it, a social page only, a platform page only); in France and the UK, matches the registered company. Monitor mode: only new businesses each week. Pay per lead: a 20-lead test costs about $0.06.

**Run it on Apify:** [apify.com/euroscrape/google-maps-no-website-leads](https://apify.com/euroscrape/google-maps-no-website-leads) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~google-maps-no-website-leads/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/google-maps-no-website-leads
```

It is a pay-per-event Actor, so agents can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments)).

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API. Three trades in one city, up to 100 leads:

```json
{
  "searches": [
    "plumber",
    "electrician",
    "roofer"
  ],
  "locations": [
    "Plymouth, UK"
  ],
  "maxPlacesPerSearch": 60,
  "maxLeads": 100,
  "language": "en"
}
```

## Output

One real lead (run of 14 October 2026, Plymouth: 28 leads for 3 searches), shortened ([`output-sample.json`](output-sample.json) has six). Phone numbers are masked in this sample only; the Actor returns them as shown on Google Maps. The `leadScore` (0–100) and `leadReasons` say why the business is worth a call:

```json
{
  "type": "lead",
  "placeId": "ChIJ_cBikzftbEgRyDhEYoCwxUg",
  "name": "Prime Plumbing & Heating SW LTD",
  "category": "Plumber",
  "categories": [
    "Plumber",
    "Heating contractor"
  ],
  "phone": "+44 7••• •••••• (masked in this sample; the Actor returns the number shown on Google Maps)",
  "phoneInternational": "+44 7••• •••••• (masked in this sample; the Actor returns the number shown on Google Maps)",
  "address": "36 William Prance Rd, Plymouth PL6 5WR, United Kingdom",
  "street": "36 William Prance Rd",
  "postcode": "PL6 5WR",
  "city": "Plymouth",
  "countryCode": "GB",
  "latitude": 50.4108836,
  "longitude": -4.1213966,
  "rating": 5,
  "reviewsCount": 15,
  "websiteOnMaps": null,
  "openingHours": [
    "Wednesday: 8 AM–5 PM",
    "Thursday: 8 AM–5 PM",
    "…"
  ],
  "googleMapsUrl": "https://www.google.com/maps/place/?q=place_id:ChIJ_cBikzftbEgRyDhEYoCwxUg",
  "websiteStatus": "no_website_found",
  "website": null,
  "socials": {},
  "domain": null,
  "domainPage": null,
  "domainPageTitle": null,
  "registeredDomains": [],
  "domainsChecked": 9,
  "websiteEvidence": null,
  "companyMatched": true,
  "companyMatchConfidence": "high",
  "companyCountry": "GB",
  "companyNumber": "17388472",
  "companyName": "PRIME PLUMBING & HEATING SW LTD",
  "companySoleTrader": false,
  "companyLegalForm": "Private limited company",
  "companyRegisteredOn": "2026-08-07",
  "companyAgeYears": 0,
  "companyActivityCode": "43220",
  "companyActivity": null,
  "companyEmployees": null,
  "companySource": "Companies House",
  "companyUrl": "https://find-and-update.company-information.service.gov.uk/company/17388472",
  "search": "plumber",
  "location": "Plymouth, UK",
  "rank": 36,
  "scrapedAt": "2026-10-14T06:41:58.786Z",
  "leadScore": 90,
  "leadReasons": [
    "no website and no domain at its name",
    "phone number listed",
    "15 reviews",
    "rated 5",
    "registered company identified"
  ]
}
```

`websiteStatus` takes the values `no_website_found`, `domain_registered` (a domain at its name exists but nothing is on it: the business bought the name and never built the site), `social_only`, `platform_only`. Businesses with a working website are not returned as leads.

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Lead (business without website) | $0.003 |
| Place checked (with a website, not returned) | $0.001 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All EuroScrape Actors](../../README.md)
- Article: [How many UK plumbers have no website?](../../articles/) on euroscrape.com
