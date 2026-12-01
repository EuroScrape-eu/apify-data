---
lang: en
---
# New French companies without a website, week by week

How many companies registered in France each week have no domain name at their name, so no website yet? Counted every Monday from the official BODACC creation notices and the public DNS, with the same rules as the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor. Latest count, 7 days to 30 November 2026: **about 1,103 new companies with no domain name**, 46.5 % of a random sample of 1,500.

| Step | Count |
|---|---|
| Creation notices published in the BODACC | 12,970 |
| Sole traders (people, set aside) | 8,010 |
| Companies | 4,960 |
| Property-holding companies, holdings, registrations with no activity yet (set aside) | 2,590 |
| Companies that may need a website | 2,370 |
| Random sample checked in the DNS | 1,500 |
| No domain name at their name | 698 (46.5 %) |
| A domain exists, nothing answers | 22 |
| An active domain (theirs, or a namesake’s) | 778 |

This week’s companies of one département, free in your browser, with the domain check: [Paris](/tools/new-french-companies-without-website?dep=75) · [Rhône](/tools/new-french-companies-without-website?dep=69) · [Bouches-du-Rhône](/tools/new-french-companies-without-website?dep=13) · [Gironde](/tools/new-french-companies-without-website?dep=33) · [Nord](/tools/new-french-companies-without-website?dep=59) · [Haute-Garonne](/tools/new-french-companies-without-website?dep=31).

## By activity

From the words of the declared purpose; activities with at least 20 companies in the sample.

| Activity | Companies checked | No domain | Share |
|---|---|---|---|
| Other activities | 340 | 213 | 62.6 % |
| Transport and delivery | 30 | 17 | 56.7 % |
| Restaurants and food | 159 | 79 | 49.7 % |
| Construction trades | 263 | 124 | 47.1 % |
| Retail and trade | 289 | 130 | 45.0 % |
| Estate agencies and property services | 22 | 8 | 36.4 % |
| Consulting and training | 293 | 96 | 32.8 % |
| IT and digital | 101 | 30 | 29.7 % |

## Week by week

| Counted on | Period | Creation notices | Companies that may need a site | Share without a domain | Estimate per week |
|---|---|---|---|---|---|
| 2026-11-30 | 7 days from 2026-11-23 | 12,970 | 2,370 | 46.5 % | 1,103 |

## Get the companies themselves

This page only counts. Free, in the browser: [new French companies without a website](/tools/new-french-companies-without-website) checks this week’s registrations of one département (in French: [nouvelles sociétés sans site](/fr/outils/nouvelles-entreprises-sans-site)); for the United States, [new US companies this week](/tools/us-new-companies-this-week). Every week, every company, with the page that answers read and the domain’s creation date checked: the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor ($0.005 per company without a website; companies set aside cost nothing). Guide: [new businesses without a website, the first web-design lead](/guides/new-businesses-without-website).

Three countries side by side, with what the share means and what it does not: [one week of company registers, checked domain by domain](/articles/28-new-companies-without-website-weekly).

The weekly series of the three countries, by register and by activity, as a CSV: [Kaggle](https://www.kaggle.com/datasets/euroscrape/new-companies-without-website-weekly) · [Hugging Face](https://huggingface.co/datasets/EuroScrape/new-companies-without-website-weekly).

## Sources and method

- **BODACC** (DILA), creation notices published over the period, one export; companies only (legal entities): sole traders are people and are never counted by name.

- Set aside like the Actor does: property-holding companies (SCI), holdings, registrations declared with no activity yet.

- Domain names .fr and .com built from the company name (legal words removed, words joined or hyphenated), checked through public DNS over HTTPS (Google). “No domain name” means none of these names exists. An active domain may belong to an older namesake, which makes the real share higher; a company may also run its site under another name, which makes it lower.

A [JSON copy](france-new-companies-without-website.json) holds the latest count and the weekly history. No company name is kept. Licence Ouverte 2.0 (Etalab). Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from the BODACC open data (DILA)".

*Unofficial page. Not affiliated with the DILA.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
