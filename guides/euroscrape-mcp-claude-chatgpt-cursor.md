---
lang: en
ref: euroscrape-mcp
title: MCP server for company and price data (Claude, ChatGPT)
description: >-
  Ready-made MCP URLs for Claude, ChatGPT, Cursor and VS Code: company registers, VAT checks, public tenders, marketplaces, hotel prices. Sign in, no code.
---

# EuroScrape MCP packs: company, tender, marketplace and property data in Claude, ChatGPT and Cursor

**In short:** EuroScrape's data Actors (company registers, VAT checks, public tenders, second-hand marketplaces, hotel and flight prices, property sales) work as tools in Claude, ChatGPT, Cursor and VS Code through Apify's MCP server. Paste one of the six pack URLs below as a remote MCP server (a "custom connector" in Claude and ChatGPT), sign in with a free Apify account, and each Actor in the pack becomes a tool named `euroscrape--<actor>` that the assistant calls by itself: no API token to copy, no code. Most of our Actors give their first results free; every price is on the [pricing page](/pricing). Each call runs the Actor at that moment against the official register or the live site. Packs as of 1 December 2026.

## The six packs {#packs}

Each pack is one URL. Paste it once and the assistant gets the tools listed under it; the [connection steps](#connect) are the same for every pack.

### Leads and companies {#leads}

French companies from SIRENE, local businesses and new companies without a website, EU VAT checks, the company behind a website, tech stacks and BODACC notices. Suggested connector name: `euroscrape-leads`.

```text
https://mcp.apify.com?tools=euroscrape/france-companies,euroscrape/google-maps-no-website-leads,euroscrape/no-website-leads,euroscrape/vat-validator,euroscrape/company-identity,euroscrape/website-intelligence,euroscrape/bodacc-scraper,euroscrape/france-company-signals
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-leads&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9mcmFuY2UtY29tcGFuaWVzLGV1cm9zY3JhcGUvZ29vZ2xlLW1hcHMtbm8td2Vic2l0ZS1sZWFkcyxldXJvc2NyYXBlL25vLXdlYnNpdGUtbGVhZHMsZXVyb3NjcmFwZS92YXQtdmFsaWRhdG9yLGV1cm9zY3JhcGUvY29tcGFueS1pZGVudGl0eSxldXJvc2NyYXBlL3dlYnNpdGUtaW50ZWxsaWdlbmNlLGV1cm9zY3JhcGUvYm9kYWNjLXNjcmFwZXIsZXVyb3NjcmFwZS9mcmFuY2UtY29tcGFueS1zaWduYWxzIn0%3D) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-leads%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Ffrance-companies%2Ceuroscrape%2Fgoogle-maps-no-website-leads%2Ceuroscrape%2Fno-website-leads%2Ceuroscrape%2Fvat-validator%2Ceuroscrape%2Fcompany-identity%2Ceuroscrape%2Fwebsite-intelligence%2Ceuroscrape%2Fbodacc-scraper%2Ceuroscrape%2Ffrance-company-signals%22%7D)

- [`euroscrape--france-companies`](https://apify.com/euroscrape/france-companies) — French companies from the SIRENE register by activity (NAF code or sector), department, postcode or distance from an address, headcount and revenue; can find and verify each company's website, emails and phones.
- [`euroscrape--google-maps-no-website-leads`](https://apify.com/euroscrape/google-maps-no-website-leads) — Local businesses listed on Google Maps that have no website, by search term and town.
- [`euroscrape--no-website-leads`](https://apify.com/euroscrape/no-website-leads) — Newly registered companies in the UK, France and the US that have no website yet.
- [`euroscrape--vat-validator`](https://apify.com/euroscrape/vat-validator) — Checks EU VAT numbers in bulk against VIES: valid or not, registered name and address.
- [`euroscrape--company-identity`](https://apify.com/euroscrape/company-identity) — The company behind a website (any European site), read from its legal notice or imprint, with the register check (France, UK) and the VIES VAT check as options.
- [`euroscrape--website-intelligence`](https://apify.com/euroscrape/website-intelligence) — Tech stack and CMS of any website (280+ technologies), with DNS and company identity as options.
- [`euroscrape--bodacc-scraper`](https://apify.com/euroscrape/bodacc-scraper) — The official French BODACC journal: registrations, business sales, insolvency proceedings and deregistrations, by type, department, keyword, SIREN and date.
- [`euroscrape--france-company-signals`](https://apify.com/euroscrape/france-company-signals) — Weekly French company signals: new registrations, insolvency filings and public contract winners, each matched to its SIREN.

Try asking:

- "List plumbing companies in the Rhône (69) with 10 to 49 employees, with their website and phone number."
- "Find hair salons in Bordeaux that have no website."
- "Check these 40 EU VAT numbers and tell me which ones are invalid."
- "Which of these 30 SIREN numbers had an insolvency notice in the BODACC this year?"

### New companies outside France {#new-companies}

New companies from official registers in the US, the UK, Spain, Australia and Switzerland, plus US startups that raised money. Suggested connector name: `euroscrape-new-companies`.

```text
https://mcp.apify.com?tools=euroscrape/us-new-companies,euroscrape/uk-companies,euroscrape/spain-companies,euroscrape/australia-companies,euroscrape/switzerland-companies,euroscrape/us-startup-funding
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-new-companies&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS91cy1uZXctY29tcGFuaWVzLGV1cm9zY3JhcGUvdWstY29tcGFuaWVzLGV1cm9zY3JhcGUvc3BhaW4tY29tcGFuaWVzLGV1cm9zY3JhcGUvYXVzdHJhbGlhLWNvbXBhbmllcyxldXJvc2NyYXBlL3N3aXR6ZXJsYW5kLWNvbXBhbmllcyxldXJvc2NyYXBlL3VzLXN0YXJ0dXAtZnVuZGluZyJ9) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-new-companies%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Fus-new-companies%2Ceuroscrape%2Fuk-companies%2Ceuroscrape%2Fspain-companies%2Ceuroscrape%2Faustralia-companies%2Ceuroscrape%2Fswitzerland-companies%2Ceuroscrape%2Fus-startup-funding%22%7D)

- [`euroscrape--us-new-companies`](https://apify.com/euroscrape/us-new-companies) — New companies from state registers (New York, Colorado, Connecticut, Oregon, Pennsylvania), Texas Comptroller data and city business licences (Chicago, Seattle, Los Angeles, San Francisco).
- [`euroscrape--uk-companies`](https://apify.com/euroscrape/uk-companies) — UK companies from Companies House by SIC code, location, incorporation or dissolution date; directors, PSC and charges by company number.
- [`euroscrape--spain-companies`](https://apify.com/euroscrape/spain-companies) — New Spanish companies from the BORME, by province, date, CNAE code, legal form and capital.
- [`euroscrape--australia-companies`](https://apify.com/euroscrape/australia-companies) — Australian companies from the weekly ASIC data: new registrations and other events by type and state, with ACN and ABN.
- [`euroscrape--switzerland-companies`](https://apify.com/euroscrape/switzerland-companies) — Swiss companies from the SOGC (FOSC / SHAB): new registrations, changes and deletions by canton or keyword, with UID, legal form and capital.
- [`euroscrape--us-startup-funding`](https://apify.com/euroscrape/us-startup-funding) — US companies that raised money, from new SEC Form D filings (investment funds excluded by default): state, industry, amount sold, date.

Try asking:

- "How many new companies were registered in New York State last week, and how many of them are LLCs?"
- "UK companies incorporated this week under SIC code 62020 (IT consultancy)."
- "New companies in the province of Barcelona this month, from the BORME."
- "Which California startups filed a Form D in the last 30 days, and what amount did each report?"

### Public tenders {#tenders}

Open tenders and contract awards in Europe, the UK and the US federal market. Suggested connector name: `euroscrape-tenders`.

```text
https://mcp.apify.com?tools=euroscrape/eu-public-tenders,euroscrape/boamp-scraper,euroscrape/us-federal-contracts
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-tenders&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9ldS1wdWJsaWMtdGVuZGVycyxldXJvc2NyYXBlL2JvYW1wLXNjcmFwZXIsZXVyb3NjcmFwZS91cy1mZWRlcmFsLWNvbnRyYWN0cyJ9) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-tenders%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Feu-public-tenders%2Ceuroscrape%2Fboamp-scraper%2Ceuroscrape%2Fus-federal-contracts%22%7D)

- [`euroscrape--eu-public-tenders`](https://apify.com/euroscrape/eu-public-tenders) — Public tenders across Europe and the UK: TED, the French BOAMP, French contract awards (DECP), German tenders and UK Find a Tender, by keyword, country, CPV code and value.
- [`euroscrape--boamp-scraper`](https://apify.com/euroscrape/boamp-scraper) — French public tenders from the BOAMP by keyword, department, contract type, CPV code, value and open deadline.
- [`euroscrape--us-federal-contracts`](https://apify.com/euroscrape/us-federal-contracts) — US federal contract awards from USAspending by recipient, agency, NAICS code, state, date and amount.

Try asking:

- "Open IT services tenders published in France this week, with their deadline."
- "Construction tenders above €1 million in Germany and Austria published this month."
- "Who won US federal contracts under NAICS 541512 in Virginia this quarter?"

### Second-hand marketplaces {#marketplaces}

Used goods, cars and property listings on the big European classifieds sites, one site at a time or all at once. Suggested connector name: `euroscrape-marketplaces`.

```text
https://mcp.apify.com?tools=euroscrape/vinted-scraper,euroscrape/kleinanzeigen-scraper,euroscrape/wallapop-scraper,euroscrape/willhaben-scraper,euroscrape/marktplaats-scraper,euroscrape/subito-scraper,euroscrape/eu-marketplace-deals
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-marketplaces&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS92aW50ZWQtc2NyYXBlcixldXJvc2NyYXBlL2tsZWluYW56ZWlnZW4tc2NyYXBlcixldXJvc2NyYXBlL3dhbGxhcG9wLXNjcmFwZXIsZXVyb3NjcmFwZS93aWxsaGFiZW4tc2NyYXBlcixldXJvc2NyYXBlL21hcmt0cGxhYXRzLXNjcmFwZXIsZXVyb3NjcmFwZS9zdWJpdG8tc2NyYXBlcixldXJvc2NyYXBlL2V1LW1hcmtldHBsYWNlLWRlYWxzIn0%3D) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-marketplaces%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Fvinted-scraper%2Ceuroscrape%2Fkleinanzeigen-scraper%2Ceuroscrape%2Fwallapop-scraper%2Ceuroscrape%2Fwillhaben-scraper%2Ceuroscrape%2Fmarktplaats-scraper%2Ceuroscrape%2Fsubito-scraper%2Ceuroscrape%2Feu-marketplace-deals%22%7D)

- [`euroscrape--vinted-scraper`](https://apify.com/euroscrape/vinted-scraper) — Vinted listings in any Vinted country by search, price, condition and brand, with a below-market filter.
- [`euroscrape--kleinanzeigen-scraper`](https://apify.com/euroscrape/kleinanzeigen-scraper) — Kleinanzeigen (Germany) listings by keyword, place, radius and maximum price.
- [`euroscrape--wallapop-scraper`](https://apify.com/euroscrape/wallapop-scraper) — Wallapop listings in Spain, Italy and Portugal by keyword, place, radius and price.
- [`euroscrape--willhaben-scraper`](https://apify.com/euroscrape/willhaben-scraper) — willhaben (Austria): marketplace items, used cars and property, by keyword, section and state.
- [`euroscrape--marktplaats-scraper`](https://apify.com/euroscrape/marktplaats-scraper) — Marktplaats (Netherlands) and 2dehands / 2ememain (Belgium) listings by keyword, near a postcode.
- [`euroscrape--subito-scraper`](https://apify.com/euroscrape/subito-scraper) — Subito.it (Italy) listings by keyword, category, region and town.
- [`euroscrape--eu-marketplace-deals`](https://apify.com/euroscrape/eu-marketplace-deals) — One search compared across Vinted, Kleinanzeigen, Marktplaats, Wallapop, Subito, OLX, Blocket and willhaben.

Try asking:

- "Nike Air Max 90 under €40 on Vinted in France, Germany and Italy."
- "Used iPhone 15 under €500 within 30 km of Munich on Kleinanzeigen."
- "Compare the price of a used Nintendo Switch OLED across European marketplaces."

### Travel and prices {#prices}

Hotel prices, flights and French fuel prices for given places and dates. Suggested connector name: `euroscrape-prices`.

```text
https://mcp.apify.com?tools=euroscrape/google-hotels-prices,euroscrape/booking-prices,euroscrape/google-flights-prices,euroscrape/ryanair-low-fares,euroscrape/france-fuel-prices
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-prices&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9nb29nbGUtaG90ZWxzLXByaWNlcyxldXJvc2NyYXBlL2Jvb2tpbmctcHJpY2VzLGV1cm9zY3JhcGUvZ29vZ2xlLWZsaWdodHMtcHJpY2VzLGV1cm9zY3JhcGUvcnlhbmFpci1sb3ctZmFyZXMsZXVyb3NjcmFwZS9mcmFuY2UtZnVlbC1wcmljZXMifQ%3D%3D) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-prices%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Fgoogle-hotels-prices%2Ceuroscrape%2Fbooking-prices%2Ceuroscrape%2Fgoogle-flights-prices%2Ceuroscrape%2Fryanair-low-fares%2Ceuroscrape%2Ffrance-fuel-prices%22%7D)

- [`euroscrape--google-hotels-prices`](https://apify.com/euroscrape/google-hotels-prices) — Hotel prices for any destination and dates from Google Hotels, including the price on each booking site.
- [`euroscrape--booking-prices`](https://apify.com/euroscrape/booking-prices) — Booking.com prices for a city or a list of hotels and dates: price per night, review score, free cancellation, breakfast.
- [`euroscrape--google-flights-prices`](https://apify.com/euroscrape/google-flights-prices) — Google Flights prices for any route and dates: airlines, stops, CO2.
- [`euroscrape--ryanair-low-fares`](https://apify.com/euroscrape/ryanair-low-fares) — Cheapest Ryanair flights from an airport under a price cap, or the cheapest day of a month per route.
- [`euroscrape--france-fuel-prices`](https://apify.com/euroscrape/france-fuel-prices) — Fuel prices at 10,000 French stations from the official feed, cheapest first near a town, postcode or GPS point.

Try asking:

- "3 nights in Rome from 12 December: the cheapest hotels and their price on each booking site."
- "Cheapest Ryanair flights from Dublin under €30 in January."
- "Cheapest diesel within 10 km of Lyon, motorway stations excluded."

### Property and building {#property}

Property sales, energy ratings, building permits and listings in France, the UK, the US and Poland. Suggested connector name: `euroscrape-property`.

```text
https://mcp.apify.com?tools=euroscrape/france-property-prices,euroscrape/france-energy-ratings,euroscrape/france-building-permits,euroscrape/bienici-scraper,euroscrape/uk-sold-prices,euroscrape/us-building-permits,euroscrape/otodom-scraper
```

[Add to Cursor](https://cursor.com/install-mcp?name=euroscrape-property&config=eyJ1cmwiOiJodHRwczovL21jcC5hcGlmeS5jb20%2FdG9vbHM9ZXVyb3NjcmFwZS9mcmFuY2UtcHJvcGVydHktcHJpY2VzLGV1cm9zY3JhcGUvZnJhbmNlLWVuZXJneS1yYXRpbmdzLGV1cm9zY3JhcGUvZnJhbmNlLWJ1aWxkaW5nLXBlcm1pdHMsZXVyb3NjcmFwZS9iaWVuaWNpLXNjcmFwZXIsZXVyb3NjcmFwZS91ay1zb2xkLXByaWNlcyxldXJvc2NyYXBlL3VzLWJ1aWxkaW5nLXBlcm1pdHMsZXVyb3NjcmFwZS9vdG9kb20tc2NyYXBlciJ9) · [Add to VS Code](vscode:mcp/install?%7B%22name%22%3A%22euroscrape-property%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.apify.com%3Ftools%3Deuroscrape%2Ffrance-property-prices%2Ceuroscrape%2Ffrance-energy-ratings%2Ceuroscrape%2Ffrance-building-permits%2Ceuroscrape%2Fbienici-scraper%2Ceuroscrape%2Fuk-sold-prices%2Ceuroscrape%2Fus-building-permits%2Ceuroscrape%2Fotodom-scraper%22%7D)

- [`euroscrape--france-property-prices`](https://apify.com/euroscrape/france-property-prices) — French property sales from DVF since 2021: price, €/m² and address, by town or around an address.
- [`euroscrape--france-energy-ratings`](https://apify.com/euroscrape/france-energy-ratings) — French energy performance certificates (DPE, from ADEME) around an address or in a town, by rating.
- [`euroscrape--france-building-permits`](https://apify.com/euroscrape/france-building-permits) — French building permits (Sitadel): housing and construction projects by town, department or radius.
- [`euroscrape--bienici-scraper`](https://apify.com/euroscrape/bienici-scraper) — French property listings from Bien'ici: price, €/m², area, rooms, energy class, price drops.
- [`euroscrape--uk-sold-prices`](https://apify.com/euroscrape/uk-sold-prices) — Sold prices in England and Wales from the Land Registry price paid data, by postcode, town or district.
- [`euroscrape--us-building-permits`](https://apify.com/euroscrape/us-building-permits) — Building permits in Austin, New York, Chicago, Los Angeles, San Francisco and Seattle, by keyword, cost and contractor.
- [`euroscrape--otodom-scraper`](https://apify.com/euroscrape/otodom-scraper) — Otodom.pl property listings for any Polish city, with price drops.

Try asking:

- "Median price per m² of flats sold in Nantes in 2025."
- "Homes rated F or G for energy in Lille."
- "Housing projects of 20 dwellings or more authorised around Bordeaux in the last 6 months."
- "Sold house prices in the SW11 postcode over the last 12 months."

Build your own pack: any of our 60+ Actors works in the URL as `euroscrape/<actor-name>`, separated by commas. The full list is on [our Apify Store page](https://apify.com/euroscrape).

## Connect a pack to your assistant {#connect}

### Claude {#claude}

1. In Claude, open **Customize › Connectors**, then **Add › Add custom connector**.
2. Enter a name (the suggested one under the pack), paste the pack URL and click **Add**.
3. Sign in to Apify (or create a free account) and click **Allow**.
4. In a chat, switch the connector on from **+ › Connectors**.

A custom connector can't be edited: to change packs, remove it and add the new URL. On Team and Enterprise plans, an Owner or Primary Owner adds custom connectors.

### ChatGPT {#chatgpt}

1. Turn on **Developer mode** in ChatGPT's settings; the message box gets an orange outline.
2. Open **Settings › Apps & Connectors › Create**. If **Create** is missing, check Developer mode and reload the page.
3. Fill in **Name** (for example EuroScrape leads), a short **Description**, the pack URL as **MCP Server URL**, and choose **OAuth** under **Authentication**. No client ID or secret is needed.
4. Click **Create**, sign in to Apify and allow access.
5. In a chat, open **+ › More** and pick the connector.

ChatGPT keeps the tool list it read when the connector was created, so use one connector per pack.

### Claude Code {#claude-code}

Here with the Public tenders pack:

```bash
claude mcp add --transport http euroscrape-tenders "https://mcp.apify.com?tools=euroscrape/eu-public-tenders,euroscrape/boamp-scraper,euroscrape/us-federal-contracts"
```

Then type `/mcp` in Claude Code and sign in to Apify.

### Cursor and VS Code {#cursor}

Click **Add to Cursor** or **Add to VS Code** under a pack, or add it by hand and sign in to Apify when the editor asks.

`.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "euroscrape-tenders": {
      "url": "https://mcp.apify.com?tools=euroscrape/eu-public-tenders,euroscrape/boamp-scraper,euroscrape/us-federal-contracts"
    }
  }
}
```

`.vscode/mcp.json`:

```json
{
  "servers": {
    "euroscrape-tenders": {
      "type": "http",
      "url": "https://mcp.apify.com?tools=euroscrape/eu-public-tenders,euroscrape/boamp-scraper,euroscrape/us-federal-contracts"
    }
  }
}
```

### Any other MCP client {#other-clients}

Add the pack URL as a remote server over Streamable HTTP. If the client can't sign in with OAuth, send your Apify API token in an `Authorization: Bearer` header and keep it out of shared files.

## Which tool answers which question {#tools}

| Your question | Tool | Pack |
|---|---|---|
| Companies in a French sector and area, with website and phone | `euroscrape--france-companies` | [Leads](#leads) |
| Local businesses without a website | `euroscrape--google-maps-no-website-leads` | [Leads](#leads) |
| Is this EU VAT number valid? | `euroscrape--vat-validator` | [Leads](#leads) |
| Which company runs this website? | `euroscrape--company-identity` | [Leads](#leads) |
| Insolvency, sale or closure of a French company | `euroscrape--bodacc-scraper` | [Leads](#leads) |
| New companies in a US state | `euroscrape--us-new-companies` | [New companies](#new-companies) |
| UK companies by SIC code | `euroscrape--uk-companies` | [New companies](#new-companies) |
| Open public tenders in Europe | `euroscrape--eu-public-tenders` | [Tenders](#tenders) |
| A used item across European marketplaces | `euroscrape--eu-marketplace-deals` | [Marketplaces](#marketplaces) |
| Hotel prices for given dates | `euroscrape--google-hotels-prices` | [Prices](#prices) |
| What homes sold for in a French town | `euroscrape--france-property-prices` | [Property](#property) |
| Sold house prices in England and Wales | `euroscrape--uk-sold-prices` | [Property](#property) |

## A real example {#example}

Ask Claude, with the New companies pack connected: *"Which companies were registered in Texas in the last 7 days with 'solar' in their name?"*

1. The agent picks `euroscrape--us-new-companies`, reads its input schema and calls it with `{"states": ["TX"], "daysBack": 7, "keywords": ["solar"]}`.
2. The run finishes in about a minute; the agent fetches the dataset: one row per company with name, entity type, registration date, state, city, activity and the official register link.
3. It answers with the list and can export it as CSV, or schedule the same question every Monday.

For scale: over 31 October to 6 November 2026, the same Actor counted **4,598 new companies in New York State** (72% LLCs, Brooklyn 700, Albany 588), straight from the state's open data. The [US New Business Filings example page](/examples/us-new-companies/) shows the exact input and a sample of the output; the [French companies page](/fr/entreprises) does the same for SIRENE. Both are the data your agent receives, nothing is summarised on our side.

## Good habits {#habits}

- One pack per connector: a short tool list helps the assistant pick the right tool.
- Ask for a number of rows ("the first 50"): most Actors have a row limit and the assistant passes it on.
- Every call shows up in Apify Console under **Runs**, with its input and its dataset.
- You can revoke the assistant's access at any time in [Apify Console › Settings › Integrations](https://console.apify.com/settings/integrations).

## FAQ {#faq}

**Do I need an Apify API token?** No. Claude, ChatGPT, Cursor and VS Code sign in to Apify with OAuth when you add a pack. A token is only for MCP clients without OAuth.

**Is it free to try?** Creating an Apify account is free, and most of our Actors give their first results free. Every price is on the [pricing page](/pricing).

**Can the assistant use Actors that are not in the pack?** No, only the Actors listed in the URL become tools. Without `?tools=`, Apify's default tools let the assistant search the Apify Store and call any public Actor.

**ChatGPT doesn't show an Actor I added to the URL. Why?** ChatGPT keeps the tool list it read when the connector was created. Create a new connector with the new URL.

**Which assistants work?** Claude, ChatGPT with Developer mode, Claude Code, Cursor, VS Code and any MCP client that connects to remote servers over Streamable HTTP.

**Is the data live?** Each call runs the Actor at that moment. Official registers keep their own rhythm (DVF property sales are updated twice a year), while the marketplace and price Actors read the live sites.

More: [all EuroScrape Actors on Apify](https://apify.com/euroscrape) · [version française](/fr/donnees-entreprises-chatgpt-claude-mcp) · [Google Hotels API](/guides/google-hotels-api) · [businesses without a website](/guides/businesses-without-website-list) · [all guides](/guides/)
