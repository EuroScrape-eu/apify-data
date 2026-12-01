---
lang: en
title: "New UK Companies List: Daily Companies House Feed"
description: >-
  About 2,500 to 3,700 UK companies are incorporated every working day. Get the new ones by SIC code and town, every day or week, as a clean list.
---
# New UK companies list: every company incorporated today, by SIC code and town

A company that was incorporated last week needs a bank, an accountant, insurance, a website and suppliers. Every UK incorporation is public on Companies House the day it happens. The [UK Companies House Scraper](https://apify.com/euroscrape/uk-companies) turns that into a list you can filter by activity (SIC code), town or postcode and incorporation date, and run every morning.

## How many companies are incorporated

Companies incorporated per day on Companies House, counted on 12 November 2026 (active companies, all types):

| Day (2026) | New companies |
|---|---:|
| Monday 2 November | 3,732 |
| Tuesday 3 November | 2,508 |
| Wednesday 4 November | 2,682 |
| Thursday 5 November | 2,725 |
| Friday 6 November | 2,317 |
| Saturday 7 November | 335 |
| Sunday 8 November | 415 |
| **Week of 2 to 8 November** | **14,714** |
| Monday 9 November | 2,689 |
| Tuesday 10 November | 3,411 |

So about 15,000 a week, with a Monday peak and a few hundred online incorporations over the weekend. Over the whole of October 2026, Companies House lists 65,948 companies incorporated that month and still active. City by city, updated daily (London, Manchester, Birmingham, Leeds and 21 more): [new UK companies by city](/uk/new-companies/).

## What they do: one day in detail

All 2,508 companies incorporated on Tuesday 3 November 2026, downloaded in 23 seconds. 97 % are private limited companies (2,438), 61 are limited by guarantee. Their first SIC code:

| SIC code | Activity | Companies |
|---|---|---:|
| 47910 | Retail sale via mail order houses or via Internet | 211 |
| 62012 | Business and domestic software development | 118 |
| 68100 | Buying and selling of own real estate | 115 |
| 70229 | Management consultancy activities (other than financial management) | 106 |
| 68209 | Other letting and operating of own or leased real estate | 97 |
| 64209 | Activities of other holding companies n.e.c. | 68 |
| 56103 | Take-away food shops and mobile food stands | 53 |
| 62020 | Information technology consultancy activities | 47 |
| 96020 | Hairdressing and other beauty treatment | 45 |
| 82990 | Other business support service activities n.e.c. | 42 |

Online retail, software, property and consulting lead every day. Many registered offices are formation-agent or virtual-office addresses, so filter by SIC code first, then by town or postcode.

## Get the list

New plumbing and heating companies (SIC 43220) in Leeds, incorporated in the last 7 days:

```json
{
  "sicCodes": ["43220"],
  "location": "Leeds",
  "incorporatedInLastDays": 7,
  "maxItems": 500
}
```

Each record has the company number, name, status, type, incorporation date, registered office and postcode, SIC codes, accounts and confirmation statement dates, and a link to the Companies House page. Options add the officers, the persons with significant control, charges, filing history, accounts figures, and the company's own website with emails and phones (checked against the company number or the full company name).

## Every morning, only the new ones

Give the search a monitor name and schedule it in Apify Console (Schedules, e.g. daily at 7:00): each run then returns only companies that are new in your filters, or whose key data changed, with an optional alert on Telegram, Discord, Slack or a webhook.

Pricing: $4 per 1,000 companies, plus $25 per 1,000 when a website and contacts are found, and $0.003 per run start. A daily feed of 50 new companies costs about 20 cents a day.

## FAQ

**Is Companies House data free to reuse?**
Yes. Companies House data is public and published under the Open Government Licence. Officers' names are personal data: use them in line with UK GDPR, for example for B2B outreach with a legitimate interest and an easy opt-out.

**Why do the numbers differ from the official monthly statistics?**
These are companies incorporated on each day and still active when we counted, read from the Companies House search on 12 November 2026. Official statistics count all incorporations in a period, including companies dissolved since.

**Can I get companies incorporated today?**
Yes, or close to it: on 12 November 2026 the search already listed 3,411 companies incorporated on 10 November. Schedule the run every morning with "incorporatedInLastDays": 2 and a monitor name, so that each company comes once.

*Source: Companies House (Open Government Licence v3.0), searched on 12 November 2026. Not affiliated with Companies House.* More on UK company data: [Companies House API alternative](/guides/companies-house-api-alternative).

More company registers: [new companies registered in Australia (ASIC)](/guides/australia-new-companies-list).
