---
lang: en
title: Spanish Company Data: BORME, the Official Sources and a Scraper
description: >-
  Where Spanish company data comes from: the BORME gazette, its open-data summary and the Registro Mercantil. What each gives, and when a scraper saves time.
---
# Spanish company data: the official BORME, its open data, or a scraper?

Every new company in Spain is published in the BORME (Boletín Oficial del Registro Mercantil), the official gazette of the commercial register. It appears every working day, it is free to read, and the notice of a new company gives its name, its object, its registered office, its capital and its directors.

The difficulty is the format. The BORME is a daily set of PDF files, one per province, where each notice is a paragraph of text. There is no official search that answers "the new companies of Málaga this month with more than €10,000 of capital" with a table.

This guide compares the options honestly and shows where the [Spain New Companies Scraper](https://apify.com/euroscrape/spain-companies) fits. It is an unofficial tool that runs on Apify and reads the official BORME as published by the Agencia Estatal Boletín Oficial del Estado.

## The options for Spanish company data

- **The BORME itself, on boe.es.** Free, official, published every working day. Section A carries the register notices, one PDF per province. Ideal to read one notice or to check a publication. To build a list you open dozens of PDFs a day and copy text by hand.
- **The BOE open-data summary.** The same agency publishes a daily machine-readable summary of the BORME (boe.es/datosabiertos): the list of that day's documents, with their links. Free and documented, and the right starting point if you write your own code. It lists the documents, not the companies: the name, the capital and the directors are still inside the text of each province's notices, and you parse them yourself.
- **The Registro Mercantil's own services.** The authoritative answer about one company you already know: its current entries, its filed accounts, an official extract. They are built for one company at a time and most are charged per request. They are the right tool for due diligence on a named company, not for a list of new ones.
- **Commercial company databases.** Subscription services built on the same publications, with search, financials and exports. A good fit when you need their extras and use them every day.
- **The Spain New Companies Scraper on Apify.** One input with filters (dates, provinces, keywords, CNAE codes, legal forms, capital), one clean record per notice. It reads the open-data summary, then one page per province, at no more than two requests per second. You pay per company, with no subscription.

Use the official BORME when you need to read or cite one notice, and the Registro Mercantil when you need a certified answer about one company. Use the scraper when you need every new company of a province or a sector as rows, each day or each week.

It is not built to look up an existing company by name or by NIF, and it returns no emails or phone numbers: the BORME does not publish them.

## What a record contains

The company name and legal form, the province, the object as published, the CNAE code when the notice gives one, the registered office with city, the capital, the start date of operations, the directors and the sole shareholder as published, the register references (sheet, entry, registration date), the date of the BORME and a link to the official PDF.

Measured on the BORME of Friday 6 November 2026 (700 new companies): object, address, city, capital and directors were filled in 100% of records, the start of operations in 99.9%, the postal code in 39% and the CNAE code in 23%. The last two depend on how each provincial register words its notices.

## A real example

From the BORME of 6 November 2026, one record, shortened (street number masked here). The register changes daily: these values are valid for that run only.

```json
{
  "name": "SIN PAR EMPLEO SOCIAL, SOCIEDAD LIMITADA",
  "legalForm": "SL",
  "events": ["incorporation", "sole_shareholder_change", "appointment"],
  "operationsStart": null,
  "cnae": "8292",
  "address": "C/ PANADEROS, •• 47004",
  "postalCode": "47004",
  "city": "VALLADOLID",
  "capitalEur": 3000,
  "soleShareholder": "REMOLONAS FOODS SL",
  "appointments": [
    { "role": "Adm. Unico", "roleEn": "Sole director", "name": "REMOLONAS FOODS SL" }
  ],
  "registry": { "sheet": "VA 36856", "entry": "1", "registeredOn": "2026-10-29" },
  "province": "VALLADOLID",
  "publicationDate": "2026-11-06",
  "bormeUrl": "https://www.boe.es/borme/dias/2026/11/06/pdfs/BORME-A-2026-214-47.pdf"
}
```

`operationsStart` is `null` here because the deed gives no date: fields are never guessed. The full record also carries the object of the company (`businessPurpose`) and, on request, the raw text of the notice.

And what one day looks like: that BORME held 2,788 notices in 36 provinces, read in 20 seconds, of which 700 were new companies. Madrid had 117, Sevilla 88, Málaga 80, Alicante 73, Santa Cruz de Tenerife 73 and Valencia 39. 649 of the 700 (93%) were an SL. The median capital was €3,000, the amount 454 of them chose exactly. 323 (46%) had a sole shareholder. Notices appeared 7 to 23 days after the entry in the register, with a median of 8 days. More numbers are in the article on [new companies in Spain](/articles/23-spain-new-companies-borme).

## The input

New real-estate companies in Málaga and Alicante since 1 November, with at least €10,000 of capital:

```json
{
  "dateFrom": "2026-11-01",
  "provinces": ["Málaga", "Alicante"],
  "keywords": ["inmobiliaria", "inmuebles"],
  "minCapital": 10000
}
```

Other filters: `daysBack`, `dateTo`, `eventTypes`, `excludeKeywords`, `cnaeCodes`, `legalForms`, `maxCapital`, `soleShareholderOnly`, `maxItems`. Give the run a `monitorName` and schedule it: each run then returns only what it has not returned before. The [example page](/examples/spain-companies/) has an input with a real output file.

From an AI assistant, add `https://mcp.apify.com?tools=euroscrape/spain-companies` to Claude, Cursor or any MCP client (see [EuroScrape over MCP](/guides/euroscrape-mcp-claude-chatgpt-cursor)). From your code, call `POST https://api.apify.com/v2/acts/euroscrape~spain-companies/run-sync-get-dataset-items`. In a spreadsheet, the [Google Sheets script](/guides/google-sheets-new-us-companies) works with this Actor too.

## Data protection

The BORME publishes the names of directors and of sole shareholders, and the law makes them public. The Actor returns them as published. They are personal data when they name a person: use them in line with the GDPR, for example for B2B contact with a legitimate interest and an opt-out, and do not build profiles of individuals. The example above was chosen because its sole shareholder is a company.

## Pricing

$4 per 1,000 companies, plus $0.003 per run start. The first 20 results of every run are free. The 117 new companies of Madrid on 6 November 2026 cost $0.39, plus $0.003 for the run. No subscription. Prices read from the actor's pricing file on 10 November 2026.

## FAQ

**Is the BORME free to reuse?**
Yes. The BOE's conditions allow the reuse of its content, with the source cited. The scraper reads the public site at a slow, fixed pace.

**Can I get all the companies of Spain, not only the new ones?**
Not from this tool. The BORME is a daily record of events: constitutions, appointments, changes, dissolutions. You can go back in time with `dateFrom` and `dateTo`, and choose other events with `eventTypes`, but it is not a directory of every existing company.

**How fresh is it?**
The Actor reads the BORME of the day as soon as it is published. The notice itself appears about a week after the entry in the register (median 8 days on 6 November 2026).

**Does it give the NIF?**
No. BORME notices do not print it, so the record has none. The register references (sheet and entry) identify the company.

**Which guide for other countries?**
See [official API or a scraper, country by country](/guides/official-api-or-scraper).

*Data source: BORME, Agencia Estatal Boletín Oficial del Estado (www.boe.es). Not affiliated with the BOE or the Registro Mercantil.*

[Open the Spain New Companies Scraper on Apify](https://apify.com/euroscrape/spain-companies)

Versión en español para quien busca el listado: [Empresas de nueva creación del BORME](/guides/empresas-nuevas-espana-borme).
