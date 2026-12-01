---
lang: en
title: Zefix, SOGC and SHAB: New Swiss Companies as a List
description: >-
  Zefix finds one company; the SOGC gazette (SHAB, FOSC) publishes every new one. How to get Swiss company data as a list, with a real record and price.
---
# Swiss company data: Zefix, the official gazette (SOGC), or a scraper?

Switzerland has no single national company file to download. Each canton keeps its own commercial register, the Confederation runs a central index of company names (Zefix), and every new entry is published in the Swiss Official Gazette of Commerce: SOGC in English, SHAB in German, FOSC in French, FUSC in Italian.

All of it is public and free to read. What is missing is a list: "the companies registered in Zurich and Geneva this month with at least CHF 100,000 of capital" is not a question any official page answers with a table.

This guide compares the options honestly and shows where the [Switzerland New Companies Scraper](https://apify.com/euroscrape/switzerland-companies) fits. It is an unofficial tool that runs on Apify and reads the "Commercial register" section of the SOGC through the official publications portal.

## The options for Swiss company data

- **Zefix (zefix.ch), the central business name index.** Free, official, run by the Federal Office of Justice. Ideal to find a company you already know, by name or by UID, and to follow the link to its cantonal register extract. It is a lookup, not a way to list what was registered last week.
- **The cantonal commercial registers.** The authoritative record of each company, with its current extract and its history. One canton at a time, one company at a time.
- **The SOGC itself (shab.ch).** Free and official, published every working day. Every incorporation, change and deletion appears there as a notice, a few days after the entry in the register. You can search and read notices one by one; building a list means opening each of them.
- **The official publications portal (amtsblattportal.ch).** The portal behind the gazette offers a programming interface to the publications, described as freely accessible for anyone to use. The right starting point if you write your own code: you page through the notices, read each one's XML and turn its text into fields yourself.
- **Commercial company databases.** Subscription services built on the same registers, with search, credit information and exports. A good fit when you need their extras and use them every day.
- **The Switzerland New Companies Scraper on Apify.** One input with filters (dates, cantons, towns, legal forms, keywords, capital), one clean record per notice, at no more than two requests per second to the portal. You pay per company, with no subscription.

Use Zefix when you need one company by name or UID. Use the scraper when you need every new company of a canton or a sector as rows, each day or each week.

It is not built to look up an existing company, and it returns no emails or phone numbers: the gazette does not publish them.

## What a record contains

The company name and its translations, the UID, the legal form with its official code, the seat, the canton, the address, the purpose as published (in the language of the canton), the share capital and the paid-in part, the audit opt-out, the register office, the publication date and the date of the register journal, and links to the notice on shab.ch and to its XML.

**Names of people are never returned.** SOGC notices list the partners, directors and signatories of each company; the Actor leaves them out of the dataset.

Legal form codes follow the register: `0101` sole proprietorship, `0106` company limited by shares (AG / SA), `0107` limited liability company (GmbH / Sàrl), `0108` cooperative, `0109` association, `0110` foundation, `0111` branch of a foreign company.

## A real example

From the SOGC of 6 November 2026, one record, shortened. The register changes daily: these values are valid for that run only.

```json
{
  "type": "incorporation",
  "name": "FB Création SARL",
  "uid": "CHE-234.177.761",
  "legalFormCode": "0107",
  "legalForm": "Limited liability company (GmbH / Sàrl)",
  "seat": "Genève",
  "canton": "GE",
  "addressLine": "Rue de Lyon 45, 1203 Genève",
  "capitalChf": 20000,
  "capitalPaidChf": 20000,
  "auditOptingOut": true,
  "language": "fr",
  "publicationDate": "2026-11-06",
  "journalDate": "2026-11-03"
}
```

And what one day looks like: the SOGC of Friday 6 November 2026 held 236 new-company notices, read in 2 minutes. Zurich had 47, Vaud 22, Geneva 20, Aargau 20, Zug 18 and Bern 18. 99 (42%) were a GmbH or Sàrl, 78 (33%) a sole proprietorship and 35 (15%) an AG or SA. The median capital was CHF 20,000, the legal minimum of a GmbH, chosen exactly by 96 companies; 35 had CHF 100,000. 123 of the 236 opted out of the audit. 173 notices were in German, 55 in French and 8 in Italian.

Over the week of 2 to 6 November 2026 the gazette published 1,050 new companies (191, 181, 207, 235 and 236 per day): Zurich 202, Vaud 100, Geneva 88, Bern 82, Aargau 60, Zug 59. More in the article on [a week of new companies in Switzerland](/articles/21-switzerland-new-companies-week).

## The input

New AG and GmbH in Zurich and Geneva since 1 November, in fiduciary services or real estate, with at least CHF 100,000 of capital:

```json
{
  "dateFrom": "2026-11-01",
  "cantons": ["Zurich", "Geneva"],
  "legalForms": ["AG", "GmbH"],
  "minCapital": 100000,
  "keywords": ["Treuhand", "immobilier", "Immobilien"]
}
```

Keywords are matched in the name and the purpose, so write them in the languages of the cantons you target. Other filters: `daysBack`, `dateTo`, `towns`, `eventTypes` (changes and deletions as well as incorporations), `excludeKeywords`, `maxCapital`, `maxItems`. One run can cover up to 400 days. Give the run a `monitorName` and schedule it: each run then returns only what it has not returned before. The [example page](/examples/switzerland-companies/) has an input with a real output file.

From an AI assistant, add `https://mcp.apify.com?tools=euroscrape/switzerland-companies` to Claude, Cursor or any MCP client (see [EuroScrape over MCP](/guides/euroscrape-mcp-claude-chatgpt-cursor)). From your code, call `POST https://api.apify.com/v2/acts/euroscrape~switzerland-companies/run-sync-get-dataset-items`. In a spreadsheet, the [Google Sheets script](/guides/google-sheets-new-us-companies) works with this Actor too.

## Data protection

The dataset contains companies, not people: no partner, director or signatory name is returned. A sole proprietorship often carries its owner's name in its business name, and its address can be a home address. Treat those records as personal data under the Swiss Data Protection Act and the GDPR: a legitimate purpose, an opt-out, no profiling.

## Pricing

$4 per 1,000 companies, plus $0.003 per run start. The first 20 results of every run and the summary row are free. The 236 new companies of 6 November 2026 would cost $0.87 for that day. No subscription. Prices read from the actor's pricing file on 10 November 2026.

## FAQ

**SOGC, SHAB, FOSC, FUSC: are these different sources?**
No. They are the names of the same official gazette in English, German, French and Italian.

**How fresh is it?**
The Actor reads the gazette of the day. On 6 November 2026, notices appeared 3 days after the entry in the register journal.

**Can I look up a company by name or UID?**
Use Zefix (zefix.ch) for that: it is free and official. This Actor lists what the gazette published in a period.

**In which language are the records?**
Field names and legal forms are in English. The company purpose stays in the language of the notice: German, French or Italian.

**Which guide for other countries?**
See [official API or a scraper, country by country](/guides/official-api-or-scraper).

*Data source: Swiss Official Gazette of Commerce (SOGC), Federal Office of Justice, via the official publications portal amtsblattportal.ch. Not affiliated with the Swiss Confederation, the SOGC or the cantonal commercial registers.*

[Open the Switzerland New Companies Scraper on Apify](https://apify.com/euroscrape/switzerland-companies)

Auf Deutsch: [Neue Firmen in der Schweiz als Liste](/guides/neue-firmen-schweiz-liste).
