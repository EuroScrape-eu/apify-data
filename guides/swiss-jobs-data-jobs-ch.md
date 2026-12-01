---
lang: en
ref: jobsch-guide
title: "Swiss Job Ads Data: jobs.ch Part-Time Rates and Employers"
description: >-
  2,115 job offers read on jobs.ch on 30 November 2026: 78% of care jobs and 44% of software jobs accept part time, the 80-100% workload, top employers, and how to export offers.
---
# Swiss job ads data: what jobs.ch offers show about part time and hiring

**jobs.ch** is one of the main job boards in Switzerland. Swiss job ads rarely show a salary, but they almost always give a **workload range** (Pensum), such as "80 – 100%", which says whether a job can be done part time. We read the offers for four jobs in Zürich, Bern, Basel and Geneva on 30 November 2026: up to 300 per search, **2,115 offers** in all, 1,465 of them first published in the previous 30 days.

## Part time is ordinary

An offer is open to part time when its lowest workload is under 100%.

| Job searched | Offers | Open to part time |
|---|---|---|
| Pflege (nursing and care) | 813 | 634 (78%) |
| Comptable (accountant) | 369 | 208 (56%) |
| Software engineer | 629 | 275 (44%) |
| Data analyst | 304 | 120 (39%) |

The most common ranges were full time only (858 offers), **80 – 100%** (662), 60 – 100% (135) and 50 – 100% (75).

## Who hires

The employers with the most offers in the sample were the Bern university hospital (Inselspital, 67 offers), the care-home group Senevita (47), the City of Zürich's care centres for the elderly (28), the Adullam foundation in Basel (26), the private bank Lombard Odier (26), the Spitäler fmi hospitals (23), the Lebensart foundation (22), Julius Bär (21), the Zürich university hospital (21) and Deloitte (21).

1,072 offers were for employees, 928 for specialists and 105 for managers; most contracts were permanent.

## Search in the local language

A keyword is searched as written. "Pflege" returned 300 offers in Zürich and only 4 in Geneva, where the same jobs are advertised in French ("soins infirmiers", "infirmier"). For a national picture, run each job in German, French and, for Ticino, Italian.

## What each offer gives

Job title, company and its jobs.ch page, street, postcode, city, canton and coordinates, workload range, contract type, position level, the benefits the employer lists (160 offers in the sample listed some: training, part-time work, flexible hours, working from home…), first publication and last publication dates, a "new" flag and the link to the offer.

## How to get the data

The [jobs.ch Scraper Actor on Apify](https://apify.com/euroscrape/jobs-ch-scraper?fpr=53ztcw) returns offers as JSON, CSV or Excel for any keywords, in any city, canton or postcode (or all of Switzerland), with links in English, German or French. At the end of each run it lists the companies with the most offers in the results. Scheduled with a monitor name, it returns only the offers you have not seen before: a job alert, or a hiring signal for sales and recruitment teams. It costs $1 per 1,000 offers plus $0.003 per run, and the first 50 offers are free once per Apify account.

Example input:

```json
{ "keywords": ["Pflege", "soins infirmiers"], "locations": ["Zürich", "Genève"], "maxItemsPerSearch": 300 }
```

## FAQ

**Does jobs.ch show salaries?**
Rarely: Swiss job ads usually give the workload and the benefits, not the pay. The offers in our sample carried no salary field.

**Who uses Swiss job ads data?**
Recruitment agencies and staffing firms finding companies that hire, HR teams watching competitors' openings, and analysts following demand by job and canton.

**Does it include recruiters' names or e-mails?**
No. It returns the offer and the hiring company, not people's contact details.

**Related guides:** [UK advertised salaries (Reed)](/guides/uk-job-salaries-reed-data) · [Swiss company data (SOGC)](/guides/swiss-company-data-sogc) · [New companies in Switzerland](/guides/neue-firmen-schweiz-liste)

*Figures read on 30 November 2026 from up to 300 offers per job and city on jobs.ch (the first offers returned by each search). Not affiliated with jobs.ch or JobCloud.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
