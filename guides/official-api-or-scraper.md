---
lang: en
title: Official Company Data API or a Scraper? Country by Country
description: >-
  UK, Spain, Switzerland, France, the United States and EU VAT: what the official source gives for free, where it stops, and when a scraper is worth paying for.
---
# Official API or a scraper? Company data, country by country

Company registers are public in most of Europe and in most US states, and the official source is nearly always free. So the honest first answer to "which tool should I use?" is often: the official one.

The official sources are built for one task, though: answering a question about one company you already know. They are rarely built for the other task, which is producing a list: every new company of a region, every company of a sector, the same columns every week. That is where a scraper earns its price.

This page gives the short version for six cases, with a link to the full guide for each. The scrapers named here are unofficial tools published by EuroScrape on Apify. Each one reads the official source and says so in every record.

## The short version

| Country | Official source | Free? | What it does well | Where it stops | Full guide |
|---|---|---|---|---|---|
| United Kingdom | Companies House API and monthly bulk file | Yes, with a key for the API | One company by number, live filings | Lists by SIC code and town, with officers and contacts | [Companies House API or scraper](/guides/companies-house-api-alternative) |
| France | Recherche d'entreprises API, INSEE SIRENE files | Yes | One company by SIREN, small searches | 10,000 results per search; no websites or contacts | [French company data API](/guides/french-company-data-api) |
| Spain | BORME gazette and the BOE open-data summary | Yes | Reading or citing one notice | Notices are text in one PDF per province, not rows | [Spanish company data](/guides/spain-company-data-borme) |
| Switzerland | Zefix, the SOGC gazette and its publications portal | Yes | One company by name or UID | No list of what was registered in a period, with filters | [Swiss company data](/guides/swiss-company-data-sogc) |
| United States | Each state's register or open-data portal | Mostly | One state, one download | Every state has its own format, fields and delay | [New business filings by state](/guides/secretary-of-state-new-business-filings) |
| EU VAT numbers | VIES, the European Commission's service | Yes | One number on a web form | Long lists, and keeping proof of each check | [Bulk VAT number check](/guides/bulk-vat-number-check) |

## Use the official source when

- **You need one company.** A number, a name, a SIREN, a UID: the official lookup is free, immediate and authoritative.
- **You need a certified document.** An extract, filed accounts, a certificate. Only the register can issue it.
- **You have a developer and a stable need.** Official APIs and bulk files are free. If someone on your team can handle keys, pagination, rate limits and parsing, and the need will last, building on the source is a sound choice.
- **You need the whole register at once.** Where a complete bulk file exists (United Kingdom, France), it is the right tool for a one-off analysis of every company.

## Use a scraper when

- **You need a list, not a lookup.** Every new company of a canton, a province or a state; every company of a sector in an area.
- **The source is text, not data.** Spain and Switzerland publish notices to be read. Turning them into name, capital, address and legal form is the work you pay for.
- **You want the same columns across sources.** Ten US registers return ten different layouts. One schema saves the mapping.
- **You want only what is new.** A monitor that returns, each morning, the companies it has not returned before.
- **You need it in a spreadsheet or in an AI assistant today.** No key to request from a register, no file to process: a [Google Sheets script](/guides/google-sheets-new-us-companies) or an [MCP connection](/guides/euroscrape-mcp-claude-chatgpt-cursor) is enough.

## What a scraper cannot do

A scraper of public registers returns what the register publishes, and nothing more. It does not certify anything: for a legal act, go back to the official record, which every row links to. It does not invent emails or phone numbers that the register does not hold. And it depends on the source: when a register is late or closed for the day, so is the data. The records say so instead of filling the gap.

## Six cases, with real numbers

**United Kingdom.** The official API is free and well documented, with a key and a rate limit. The [UK Companies Scraper](https://apify.com/euroscrape/uk-companies) searches by SIC code or location and returns profile, officers and persons with significant control, with the website and contacts as an option. $4 per 1,000 companies, $25 per 1,000 when contacts are found.

**France.** The official search API needs no key and is updated daily; each search stops at 10,000 results. The [French Companies Scraper](https://apify.com/euroscrape/france-companies) splits larger searches on its own and can add the company's verified website and contacts. $4 per 1,000 companies, the first 50 free once per Apify account. The free [French company counter](/tools/french-company-counter) tells you how many companies a search holds before you export.

**Spain.** The BORME of Friday 6 November 2026 held 2,788 notices in 36 provinces, of which 700 were new companies; the [Spain New Companies Scraper](https://apify.com/euroscrape/spain-companies) read them in 20 seconds. $4 per 1,000 companies, first 20 of each run free.

**Switzerland.** The SOGC published 1,050 new companies in the week of 2 to 6 November 2026. The [Switzerland New Companies Scraper](https://apify.com/euroscrape/switzerland-companies) returns them by canton, legal form and capital, without any person's name. $4 per 1,000 companies, first 20 of each run free.

**United States.** New York, Colorado and Connecticut publish new entities the day after filing; Texas, Oregon and Pennsylvania with a delay. On Monday 9 November 2026 the three daily states registered 1,679 entities ([daily counts](/data/us-new-business-filings-per-day), counted on 10 November). The [US New Companies](https://apify.com/euroscrape/us-new-companies) Actor reads six states and four cities into one schema. $3 per 1,000 companies, first 20 of each run free.

**EU VAT numbers.** VIES is free and answers one number at a time. The [VAT Validator](https://apify.com/euroscrape/vat-validator) checks a list, returns the name and address when the member state publishes them, and stores the official consultation number when you give your own VAT number. $2 per 1,000 numbers, the first 50 free once per Apify account; syntax errors and member-state outages are not charged. For French companies, the free [SIREN to VAT tool](/tools/siren-to-vat) computes the number first.

Every Actor adds $0.003 per run start. Prices read from each actor's pricing file on 10 November 2026.

## FAQ

**Is scraping a public register legal?**
Company registers are published to be consulted, and several of them state their reuse conditions: an open licence in France, the BOE's reuse terms in Spain. The scrapers here read public pages and official interfaces at a slow pace. What you do with the data is your responsibility: names of directors are personal data in Europe and fall under the GDPR.

**Are these tools official?**
No. They are independent tools, not affiliated with any register, government or agency. Every record links to the official source so you can check it.

**Which is cheaper?**
The official source, always: it is free. The scraper costs a few dollars per thousand companies and saves the hours of building and maintaining the pipeline. For one lookup, do not pay.

**Do I need to code?**
No. Each Actor has a form on Apify and exports to Excel, CSV or JSON. The API, the Google Sheets script and the MCP server are there when you want to automate.

*Data sources: Companies House (UK), API Recherche d'entreprises and INSEE (France), BORME (Spain), SOGC (Switzerland), state and city open-data portals (United States), VIES (European Commission). Not affiliated with any of them.*
