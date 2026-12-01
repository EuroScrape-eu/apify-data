# About 5,900 new UK companies a week start with no website, and 3,200 in just three US states - one week of company registers, checked domain by domain

![cover](../assets/cover-new-companies-no-website.png)

A company that was registered this week has no website, no agency and often no accountant yet. How many are there? I took the official registers of the week of 23 November 2026, set aside the holding and property companies that will never need a site, and checked, for a random sample of each register, whether any domain name built from the company name exists. The answer is close to one company in two, everywhere.

## The week in numbers

| Register | New companies | Set aside (holdings, property, dormant) | Checked | No domain at their name | Estimate per week |
|---|---:|---:|---:|---:|---:|
| UK, Companies House (active, 23-29 Nov) | 14,718 | 84 of 600 read | 516 | 242 (46.9%) | **5,936** |
| New York (domestic, from 23 Nov) | 3,079 | 254 | 400 | 245 (61.2%) | **1,730** |
| Colorado (in good standing, from 23 Nov) | 2,438 | 141 | 400 | 212 (53.0%) | **1,217** |
| Connecticut (active, from 23 Nov) | 532 | 41 | 400 | 198 (49.5%) | **243** |
| France, BODACC (companies, 23-30 Nov) | 4,960 | 2,590 | 1,500 | 698 (46.5%) | **1,103** |

![Share of new companies with no domain name at their name, week of 23 November 2026: New York 61.2%, Colorado 53.0%, Connecticut 49.5%, United Kingdom 46.9%, France 46.5%](../assets/charts/new-companies-no-website-2026-11-30.png)

In France the gazette published 12,970 creation notices that week; 8,010 were sole traders, who are people, and are never counted here. The estimate per week applies the share without a domain to the companies that may need a website (in the UK, to the share kept in the sample).

## Trades lag, IT does not

The same split shows up on both sides of the Channel: companies in construction, care and personal services are the least likely to have a domain at their name, IT and consulting the most.

| UK, by first SIC code | Checked | No domain |
|---|---:|---:|
| Construction trades | 42 | 69.0% |
| Health and care | 24 | 62.5% |
| Hair, beauty and personal services | 19 | 57.9% |
| Restaurants, takeaways and cafés | 28 | 46.4% |
| Retail and online shops | 87 | 44.8% |
| IT and software | 42 | 26.2% |

| France, by declared activity | Checked | No domain |
|---|---:|---:|
| Restaurants and food | 159 | 49.7% |
| Construction trades | 263 | 47.1% |
| Retail and trade | 289 | 45.0% |
| Consulting | 293 | 32.8% |
| IT | 101 | 29.7% |

The samples by trade are small (a few dozen companies in the UK), so read them as a ranking, not as exact shares.

## What "no domain" means, and what it does not

For each company I built the names it would most likely use (in the UK `.co.uk`, `.com` and `.uk`; in the US `.com` and `.net`; in France `.fr` and `.com`), with and without hyphens and legal words such as Ltd, LLC or SAS, and asked the public DNS whether they exist. "No domain" means none of them exists: there is nothing to call a website yet.

Two things move the real number. An active domain at the same name often belongs to an older namesake, which makes the real share higher. A company can also run its site under a brand that is not its legal name, which makes it lower. The share is an estimate, not a list. And it does not go away quickly: a month after registration, only [18% of new Manchester companies had a website, against 15% in their first week](19-new-companies-website-after-a-month.md).

## Counted every Monday

The same count runs every Monday, with a JSON copy of each week:

- [New UK companies without a website, week by week](https://euroscrape.com/data/uk-new-companies-without-website), with the share by activity
- [New US companies without a website, week by week](https://euroscrape.com/data/us-new-companies-without-website), New York, Colorado and Connecticut (Texas and Oregon publish one to three weeks late)
- [New French companies without a website, week by week](https://euroscrape.com/data/france-new-companies-without-website), with the share by activity
- The whole series as a CSV, by register and by activity: [Kaggle](https://www.kaggle.com/datasets/euroscrape/new-companies-without-website-weekly) and [Hugging Face](https://huggingface.co/datasets/EuroScrape/new-companies-without-website-weekly)

## Getting the companies themselves

For one place, free, in your browser: [new US companies this week](https://euroscrape.com/tools/us-new-companies-this-week) lists the filings of New York, Colorado, Connecticut, Texas or Oregon and checks which have no domain yet, and [new French companies without a website](https://euroscrape.com/tools/new-french-companies-without-website) does the same for one French département.

For every new company, every week, with the page that answers read (under construction, for sale, a namesake) and the domain's creation date compared with the registration date, the [No-Website Leads](https://apify.com/euroscrape/no-website-leads) Actor reads the same registers. Scheduled every Monday with a monitor name, it returns only the companies it has not sent before. New UK plumbing companies around Manchester:

```json
{"countries": ["UK"], "ukLocations": ["Manchester"], "registeredInLastDays": 7, "activityKeywords": ["plumbing"], "monitorName": "manchester-new-plumbers"}
```

It costs $0.005 per company without a website, plus $0.003 per run; companies set aside cost nothing, and the first 20 are free once per Apify account. To get them in a Google Sheet every Monday: [the ready script](https://euroscrape.com/guides/google-sheets-new-businesses-without-website).

---

*Counts only: no company name is kept by the counting scripts. Sources: Companies House advanced search (contains public sector information licensed under the Open Government Licence v3.0); the open-data portals of New York, Colorado and Connecticut; the BODACC (DILA, Licence Ouverte 2.0); public DNS over HTTPS (Google). Measured on 30 November 2026.*
