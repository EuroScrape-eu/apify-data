---
lang: en
ref: fr-new-companies
title: "New Companies in France: Daily List by Area and Sector"
description: >-
  62,504 business creations were published in France in October 2026, 26 % more than a year earlier. How to get the new companies of a sector and département every day.
---
# New companies in France: a daily list by département and activity

A company created last week needs a bank, an accountant, insurance, a website, premises and suppliers. In France every creation is public: it is announced in the BODACC and enters the SIRENE register. The hard part is a clean list, filtered on your trade and your area, kept up to date.

## How many businesses are created

Notices of the "Créations" category of the BODACC, by month of publication (counted on 12 November 2026 through the BODACC open data API):

| Month | 2025 | 2026 |
|---|---:|---:|
| July | 43,039 | 48,620 |
| August | 36,460 | 46,589 |
| September | 39,570 | 50,893 |
| October | 49,626 | **62,504** |
| **January to October** | **436,749** | **491,719** |

October 2026 is the biggest month of both years: 62,504 notices, 26 % more than in October 2025, and 12.6 % more from January to October. About two notices in three concern an individual (sole trader), one in three a company. Île-de-France had 17,424 in October, ahead of Auvergne-Rhône-Alpes (7,439) and Provence-Alpes-Côte d'Azur (5,699). Day by day: [French company births and liquidations per day](/data/france-company-births-and-liquidations-per-day).

To browse this week's creation notices of one département for free, filtered by an activity keyword, use the [new companies this week tool](/fr/outils/creations-semaine) (in French); department by department over the month: [new companies in France by department](/data/france-new-companies-by-department).

## A real example: restaurants created since 1 October around Lyon

On 12 November 2026 the [French Companies Scraper](https://apify.com/euroscrape/france-companies) looked for restaurants (NAF code 56.10A) in the Rhône département created since 1 October:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["69"],
  "createdAfter": "2026-10-01",
  "maxItems": 200
}
```

Result in 60 seconds: **19 companies**, 10 of them in Lyon; 9 SAS, 6 sole traders and 4 SARL; 18 with their directors. Three had a creation date after the day of the run (15 and 27 November, 1 December): it is the start of activity they declared, sometimes set in advance. Cost: about $0.08.

The official API cannot sort by creation date, so the Actor scans the companies that match your other filters (up to 20,000) and keeps those of the period. The more precise the search (NAF code, département), the faster it runs.

## Only the new ones, every day or week

Give the search a monitor name and schedule it in Apify Console (Schedules): each run then returns only companies that are **new** in your filters, or whose key data changed (status, directors, address, activity, headcount, legal form), with an optional alert on Telegram, Discord, Slack or a webhook.

## The ones without a website yet

For web agencies, printers and sign makers: [No-Website Leads](https://apify.com/euroscrape/no-website-leads) reads the creations published in the BODACC (and the UK and US registers), then checks whether a domain exists in the new company's name. It keeps only those without one, with activity, address and dates. $0.005 per company kept, the first 20 free once per Apify account.

## FAQ

**Is French company creation data free to reuse?**
Yes. The BODACC (DILA) and the SIRENE register (INSEE) are open data under the Licence Ouverte. Names of directors and sole traders are personal data: use them in line with the GDPR, for example for B2B outreach with a legitimate interest and an easy opt-out.

**How soon does a new company appear?**
The BODACC notice is published after registration, and the company enters SIRENE at about the same time; a few days of gap are common. A daily scheduled search catches the late ones.

**Can I filter new companies by headcount or revenue?**
For a company that was just created, headcount and revenue are almost always empty. Filter by NAF code, département, legal form and creation date instead.

*Sources: BODACC (DILA), API Recherche d'entreprises (DINUM, SIRENE), Licence Ouverte 2.0, read on 12 November 2026. Not affiliated with INSEE, the DILA or any administration.* En français : [entreprises nouvellement créées](/fr/nouvelles-entreprises). UK: [new UK companies list](/guides/new-uk-companies-list).
