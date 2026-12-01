---
lang: en
---
# New UK companies without a website, week by week

How many companies incorporated at Companies House each week have no domain name at their name, so no website yet? Counted every Monday from the public register and the public DNS, with the same rules as the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor. Latest count, the 7 days from 23 November 2026 to 29 November 2026: **about 5,936 new UK companies with no .co.uk, .com or .uk domain at their name**, 46.9% of the 516 companies checked from a random sample of 600.

| Step | Count |
|---|---|
| Active companies incorporated over the 7 days | 14,718 |
| Random sample read from the register | 600 |
| Holding, property-owning, dormant or non-trading companies (set aside, by SIC code) | 84 |
| Companies checked in the DNS | 516 |
| No domain name at their name | 242 (46.9%) |
| A domain exists, nothing answers | 16 |
| An active domain (theirs, or a namesake’s) | 256 |
| **Estimate with no domain name, per week** | **5,936** |

## By activity

From the first SIC code of each company; activities with at least 15 companies in the sample.

| Activity | Companies checked | No domain | Share |
|---|---|---|---|
| Construction trades | 42 | 29 | 69.0% |
| Health and care | 24 | 15 | 62.5% |
| Hair, beauty and personal services | 19 | 11 | 57.9% |
| Restaurants, takeaways and cafés | 28 | 13 | 46.4% |
| Retail and online shops | 87 | 39 | 44.8% |
| Transport and delivery | 27 | 12 | 44.4% |
| Consulting and management | 27 | 11 | 40.7% |
| IT and software | 42 | 11 | 26.2% |

## Day by day

| Incorporated on | Active companies |
|---|---|
| 2026-11-23 | 3,169 |
| 2026-11-24 | 3,018 |
| 2026-11-25 | 2,815 |
| 2026-11-26 | 2,625 |
| 2026-11-27 | 2,345 |
| 2026-11-28 | 388 |
| 2026-11-29 | 358 |

## Week by week

| Counted on | Period | Active companies incorporated | Share without a domain | Estimate per week |
|---|---|---|---|---|
| 2026-11-30 | 2026-11-23 to 2026-11-29 | 14,718 | 46.9% | 5,936 |

## Get the companies themselves

This page only counts. Every week, every new company, with the page that answers read (under construction, for sale, a namesake) and the domain’s creation date compared with the incorporation date: the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor ($0.005 per company without a website; companies set aside cost nothing). Input for London restaurants and takeaways, to schedule every Monday:

```json
{"countries": ["UK"], "ukLocations": ["London"], "registeredInLastDays": 7, "activityKeywords": ["restaurant", "takeaway"], "monitorName": "london-new-food"}
```

The same weekly count for the United States ([New York, Colorado and Connecticut](/data/us-new-companies-without-website)) and for [France](/data/france-new-companies-without-website). Guide: [new businesses without a website, the first web-design lead](/guides/new-businesses-without-website).

Three countries side by side, with what the share means and what it does not: [one week of company registers, checked domain by domain](/articles/28-new-companies-without-website-weekly).

The weekly series of the three countries, by register and by activity, as a CSV: [Kaggle](https://www.kaggle.com/datasets/euroscrape/new-companies-without-website-weekly) · [Hugging Face](https://huggingface.co/datasets/EuroScrape/new-companies-without-website-weekly).

## Sources and method

- **Companies House** advanced company search (public register): active companies by incorporation date, one query per day; random result pages in each day, in proportion to the day’s count.

- Set aside like the Actor does: companies whose SIC codes are all those of a holding company, a property-owning or letting company, a dormant or non-trading company.

- Domain names .co.uk, .com and .uk built from the company name (Ltd, Limited, LLP and similar words removed, words joined or hyphenated, with and without “ltd”), checked through public DNS over HTTPS (Google). “No domain name” means none of these names exists. An active domain may belong to an older namesake, which makes the real share higher; a company may also run its site under another name, which makes it lower.

A [JSON copy](uk-new-companies-without-website.json) holds the latest count and the weekly history. No company name is kept. Contains public sector information licensed under the Open Government Licence v3.0. Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from Companies House data".

*Unofficial page. Not affiliated with Companies House.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
