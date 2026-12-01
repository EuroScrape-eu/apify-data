---
lang: en
---
# New US companies without a website, week by week

How many companies filed each week in New York, Colorado and Connecticut have no domain name at their name, so no website yet? Counted every Monday from the state business registers (open data) and the public DNS, with the same rules as the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor. Latest count, 7 days to November 30, 2026: **about 3,190 new companies with no domain name** in these 3 states alone (61.2% in New York, 53.0% in Colorado, 49.5% in Connecticut).

| Step | New York | Colorado | Connecticut |
|---|---|---|---|
| Domestic companies filed over the period | 3,079 | 2,438 | 532 |
| Holdings, property and condo-association companies, street-address names (set aside) | 254 | 141 | 41 |
| Companies that may need a website | 2,825 | 2,297 | 491 |
| Random sample checked in the DNS | 400 | 400 | 400 |
| No domain name at their name | 245 (61.2%) | 212 (53.0%) | 198 (49.5%) |
| A domain exists, nothing answers | 16 | 8 | 13 |
| An active domain (theirs, or a namesake’s) | 137 | 171 | 186 |
| **Estimate with no domain name, per week** | **1,730** | **1,217** | **243** |

This week’s filings, free in your browser, with the domain check: [New York](/tools/us-new-companies-this-week?state=NY) · [Colorado](/tools/us-new-companies-this-week?state=CO) · [Connecticut](/tools/us-new-companies-this-week?state=CT).

## Week by week

| Counted on | Period | New York: share without a domain | Colorado: share without a domain | Connecticut: share without a domain | Estimate per week, all states |
|---|---|---|---|---|---|
| 2026-11-30 | 7 days from 2026-11-23 | 61.2% | 53.0% | 49.5% | 3,190 |

## Get the companies themselves

This page only counts. Free, in the browser: [new US companies this week](/tools/us-new-companies-this-week) lists the filings of New York, Colorado, Connecticut, Texas or Oregon, then checks which of the most recent have no domain name yet. Every week, every company, with the page that answers read (under construction, for sale, a namesake) and the domain’s creation date compared with the filing date: the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor ($0.005 per company without a website; companies set aside cost nothing). Input for New York, to schedule every Monday:

```json
{"countries": ["US"], "usStates": ["NY"], "registeredInLastDays": 7, "monitorName": "ny-new-no-website"}
```

Every new company each morning, with or without a website (plus Pennsylvania and the new business licenses of four cities): the [US New Business Leads](https://apify.com/euroscrape/us-new-companies) Actor. Daily counts per state: [new business filings per day](/data/us-new-business-filings-per-day).

The same count for France: [new French companies without a website, week by week](/data/france-new-companies-without-website). Guide: [new businesses without a website, the first web-design lead](/guides/new-businesses-without-website).

Three countries side by side, with what the share means and what it does not: [one week of company registers, checked domain by domain](/articles/28-new-companies-without-website-weekly).

The weekly series of the three countries, by register and by activity, as a CSV: [Kaggle](https://www.kaggle.com/datasets/euroscrape/new-companies-without-website-weekly) · [Hugging Face](https://huggingface.co/datasets/EuroScrape/new-companies-without-website-weekly).

## Sources and method

- **New York**: Department of State corporation and business entity database on data.ny.gov, domestic entities by initial filing date. **Colorado**: Secretary of State business entities on data.colorado.gov, entities formed in Colorado and in good standing, by formation date. **Connecticut**: Secretary of the State business registry on data.ct.gov, active domestic businesses, by registration date. Texas and Oregon publish their new companies one to three weeks late: the free tool and the Actor cover them, this weekly count does not.

- Set aside like the Actor does: holdings, property and investment companies, trusts, condominium and homeowners associations, names that are a street address.

- Domain names .com and .net built from the company name (LLC, Inc, Corp and similar words removed, words joined or hyphenated), checked through public DNS over HTTPS (Google). “No domain name” means none of these names exists. An active domain may belong to an older namesake, which makes the real share higher; a company may also run its site under another name, which makes it lower.

- A random sample of up to 400 companies per state, so each share is within about five points.

A [JSON copy](us-new-companies-without-website.json) holds the latest count and the weekly history. No company name is kept. Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from New York, Colorado and Connecticut open data".

*Unofficial page. Not affiliated with any state.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
