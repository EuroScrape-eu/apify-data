---
lang: en
ref: reed-guide
title: "UK Advertised Salaries: London vs Manchester, 6 Jobs (Reed)"
description: >-
  Median advertised salaries on Reed.co.uk on 30 November 2026 for accountants, software engineers, data analysts, nurses, electricians and project managers, London against Manchester.
---
# UK advertised salaries: London against Manchester for six jobs

UK job adverts usually show a salary range, which makes job boards a quick, current source on pay. We read the offers on **Reed.co.uk**, one of the largest UK job boards, for six jobs in London and Manchester on 30 November 2026: up to 200 offers per job and city, **1,857 offers** in all. 1,839 of them (99%) showed a salary: 1,526 a yearly one, 188 a day rate and 125 an hourly rate.

## Median advertised salary

Each offer counts for the midpoint of its advertised range; yearly salaries only.

| Job searched | London | Offers with a yearly salary | Manchester | Offers with a yearly salary |
|---|---|---|---|---|
| Accountant | £52,500 | 166 | £45,000 | 186 |
| Software engineer | £52,500 | 165 | £42,500 | 178 |
| Electrician | £44,914 | 80 | £45,000 | 46 |
| Registered nurse | £44,038 | 50 | £43,500 | 20 |
| Data analyst | £40,000 | 169 | £40,000 | 123 |
| Project manager | £38,500 | 165 | £50,197 | 178 |

- **The London premium is not general.** Accountants (+17%) and software engineers (+24%) are paid more in London, but data analysts, electricians and nurses are advertised at about the same salary in both cities.
- **A keyword mixes levels.** For "project manager", 96 of the 200 London titles were assistant, junior, coordinator or similar roles, against 38 in Manchester, hence the lower London median: filter on the title or a minimum salary before comparing.
- **Hourly rates** are common for nurses and electricians: registered nurses £22.27 an hour in London (37 offers) and £20.50 in Manchester (23); electricians £23.50 and £22.24.

## Who posts the offers

- **Recruitment agencies** posted 194 of the 200 London accountant offers and 184 of the 200 in Manchester, against 81 of 200 London data-analyst offers.
- **Remote and hybrid work**: 49 of the 200 London software-engineer offers were fully remote and 76 hybrid; for electricians, 86 of 107 London offers were on site.
- **Contracts**: 1,529 offers were permanent, 214 fixed-term contracts and 114 temporary.

## What each offer gives

Job title, company or agency (and which of the two), location and county, salary from and to with its period (year, day or hour), contract type, full or part time, on-site, hybrid or remote, sector, easy-apply flag, posting, update and expiry dates, a description snippet and the links to the offer.

## How to get the data

The [Reed Jobs Scraper Actor on Apify](https://apify.com/euroscrape/reed-jobs-scraper?fpr=53ztcw) returns Reed offers as JSON, CSV or Excel for any job titles or skills, in any towns or counties (or the whole UK), with a minimum salary and a remote-only option. Scheduled with a monitor name, it returns only the offers you have not seen before, which works as a job alert or a hiring signal. It costs $1 per 1,000 offers plus $0.003 per run, and the first 50 offers are free once per Apify account.

Example input:

```json
{ "keywords": ["data analyst", "software engineer"], "locations": ["London", "Manchester"], "maxItemsPerSearch": 200 }
```

## FAQ

**Who uses job-board data?**
Recruiters and staffing agencies looking for companies that hire, HR teams benchmarking salaries, job-market analysts, and sales teams using hiring as a buying signal.

**Is an advertised salary what people earn?**
No. It is what employers and agencies offer today for a new hire; official earnings statistics measure what employees are paid, and lag by months.

**Does it give candidates' or recruiters' personal details?**
No. Only the offer, the company or agency that posted it, and the links.

**How fresh is it?**
Each run reads the live job board; three quarters of the offers in our sample (1,403 of 1,857) had been posted in the previous 30 days.

**Related guides:** [Swiss job ads data (jobs.ch)](/guides/swiss-jobs-data-jobs-ch) · [New UK companies list](/guides/new-uk-companies-list) · [UK company liquidation check](/guides/uk-company-liquidation-check)

*Figures read on 30 November 2026 from up to 200 offers per job and city on Reed.co.uk (the first offers returned by each search). Not affiliated with Reed.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
