---
lang: en
title: Best French Company Data API 2026 (SIRENE, NAF Code)
description: >-
  The best ways to list French companies by NAF code in 2026: free official APIs and Apify tools, compared on price and public success rate (1 December 2026).
---
# Best French company data API in 2026: SIRENE by NAF code

**In short:** if you can code, the best French company data API in 2026 is free: the government's **API Recherche d'entreprises** filters the SIRENE register by NAF code, département and size with no key (up to 7 requests per second). For the whole register, download **INSEE's SIRENE files**. If you want a spreadsheet without coding, the most used Apify tool is **dltik's Pappers / Sirene Scraper** ($0.008 per company, 590 of 590 public runs succeeded in 30 days), and the cheapest is **titoune33's French Company Data API** ($0.001 per record). **EuroScrape's French Companies** ($0.004 per company) adds directors, VAT, BODACC notices and verified contacts ($0.025 per company with contacts). Figures read on 1 December 2026.

## The comparison

| Option | Price | Public runs, last 30 days (success) | Best for |
|---|---|---|---|
| [API Recherche d'entreprises](https://recherche-entreprises.api.gouv.fr/) (DINUM) | free, no key | official service | Developers: search by NAF, area, size |
| [INSEE SIRENE files](https://www.data.gouv.fr/fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret/) | free | official open data | The whole register, millions of rows |
| [dltik Pappers / Sirene Scraper](https://apify.com/dltik/pappers-sirene-scraper) | $0.008 per company ($0.01 analysed) | 590 (100 %) | Most used no-code export |
| [titoune33 French Company Data API](https://apify.com/titoune33/french-company-data) | $0.001 per record | 43 (100 %) | Cheapest no-code export |
| [EuroScrape French Companies](https://apify.com/euroscrape/france-companies) | $0.004 per company, $0.025 with contacts, $0.003 start; first 50 companies free once per Apify account | 71 (90.1 %) | Directors, VAT, BODACC, contacts in one row |
| Pappers API | credits (paid plans) | commercial | Financial accounts and legal documents |

## How to choose

- **You code and need a few thousand companies:** API Recherche d'entreprises. Free and official. One search stops at 10,000 results: on 16 November 2026 a nationwide search for active software companies (NAF 62.01Z) said 10,000, while its 101 départements added up to about 125,100, or about 101,200 distinct companies once duplicates are removed by SIREN. Split larger searches by département or postcode, or use the [French company counter](/tools/french-company-counter), which does it for you.
- **You need every company:** the SIRENE files, loaded into your own database.
- **You want a CSV now, no code:** dltik (most used) or titoune33 (cheapest).
- **You prospect and need who to call:** EuroScrape, which adds directors, VAT number, legal notices and verified company emails and phones.
- **You need financial statements and legal documents:** Pappers.

## Who should not pick EuroScrape

If you only need names, SIREN and NAF codes, the free government API or a cheaper Apify tool is enough. EuroScrape's success rate over 30 days was 90.1 % (71 runs), lower than the two other Apify tools above.

Try the count first, free: the [French company counter](/tools/french-company-counter) gives the live number of active companies for a NAF code and a département. More: [French company data API guide](/guides/french-company-data-api) and [all NAF codes](/fr/naf/).

## FAQ

**Is there a free API for French company data?**
Yes. The government's API Recherche d'entreprises (DINUM) searches the SIRENE register by NAF code, département and size without a key, up to 7 requests per second, and INSEE's SIRENE files give the whole register as open data.

**Why does a search stop at 10,000 companies?**
The API Recherche d'entreprises returns at most 10,000 results per search. On 16 November 2026, active software companies (NAF 62.01Z) showed 10,000 nationwide but about 101,200 distinct companies once counted département by département: split large searches by département or postcode, or use the free [French company counter](/tools/french-company-counter).

**Which tool gives directors, VAT numbers and contacts in one row?**
EuroScrape's [French Companies](https://apify.com/euroscrape/france-companies) Actor adds the directors as published, the VAT number, BODACC legal notices and, as an option, verified company emails and phones: $0.004 per company ($0.025 with contacts), the first 50 companies free once per Apify account.

*Method: prices and run statistics read from the Apify Store API on 1 December 2026; official API limits from its documentation. EuroScrape publishes one of the tools compared; it is not ranked first.*
