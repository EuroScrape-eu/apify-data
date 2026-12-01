---
lang: en
title: "Is a UK Company in Liquidation? Bulk Companies House Check"
description: >-
  Check a list of UK company numbers against Companies House: active, dissolved, in liquidation or administration, with a one-line summary. Real counts by city.
---
# Is a UK company in liquidation? Check one company or a whole list

Every UK company has a status on Companies House: active, dissolved, in liquidation, in administration, under a voluntary arrangement or in receivership. A supplier in liquidation, a customer in administration or a prospect that was dissolved last month changes what you should do next. Companies House shows the status company by company; checking a file of 500 numbers by hand is the problem.

## How many companies are in liquidation right now

Companies whose registered office address matches each city and whose current status on Companies House is "liquidation" or "administration", counted on 12 November 2026:

| City (registered office) | In liquidation | In administration |
|---|---:|---:|
| London | 18,602 | 1,118 |
| Manchester | 6,154 | 467 |
| Birmingham | 3,691 | 219 |
| Leeds | 2,893 | 238 |

A company stays "in liquidation" until it is dissolved, which can take months or years: these are the companies currently in the process, not the ones that entered it this month. Many registered offices are accountants' or formation agents' addresses, so a city count includes companies that trade elsewhere.

## Check a list of company numbers

The [UK Companies House Scraper](https://apify.com/euroscrape/uk-companies) takes your own list (customers, suppliers, a CRM export) and returns one record per company with its status, dissolution date if any, type, registered office, SIC codes, accounts and confirmation statement dates, and whether it has insolvency history:

```json
{
  "companyNumbers": ["OC346179", "OC350058", "06987433", "OC307955", "00445790", "02366995", "99999999"],
  "includeOfficers": false
}
```

The run ends with a one-line summary. On 12 November 2026, this list of four companies taken from the Leeds liquidation search, two well-known active companies and one invented number returned:

> 6 companies saved. List check: 4 liquidation, 2 active. 1 company number(s) not found at Companies House (99999999).

Options add the officers, the persons with significant control, charges, the filing history and the accounts figures. Give the run a monitor name and schedule it weekly: each run then reports only the companies whose status or key data changed since the last one, with an optional alert on Telegram, Discord, Slack or a webhook.

## Get an alert when a company on your list changes status

Give the same list a `monitorName` and schedule the Actor weekly in Apify Console (Schedules → Create new). The first run is the reference and returns the whole list; each later run returns only the companies whose status, name, registered office, SIC codes, company type, date of last accounts or active directors (with `includeOfficers`) changed, and can send each change to Telegram, Slack, Discord or any webhook.

Real test on 13 November 2026, two LLPs in liquidation in Leeds and two active companies:

```json
{
  "companyNumbers": ["OC307955", "OC350058", "00445790", "02366995"],
  "includeOfficers": false,
  "monitorName": "uk-suppliers",
  "monitorChanges": true
}
```

- First run (2 seconds): 4 companies, `List check: 2 liquidation, 2 active.`
- Second run, right after: 0 companies, `✅ Monitor "uk-suppliers": nothing new or changed since the last run (4 tracked).`

A weekly watch costs $0.003 per run plus $0.004 for each company that actually changed, so a 500-company supplier list costs about $2.00 for the first run and a few cents a month after that. The French version, where the register lags behind the court gazette: [alerts when a French supplier goes into liquidation](/guides/french-supplier-insolvency-alerts).

## Or find all companies in a given status

The same Actor searches by status, SIC code, town or postcode and incorporation or dissolution dates. Every plumbing and heating company (SIC 43220) in liquidation with a Leeds registered office:

```json
{
  "statuses": ["liquidation"],
  "sicCodes": ["43220"],
  "location": "Leeds",
  "maxItems": 500
}
```

Pricing: $4 per 1,000 companies and $0.003 per run start. A weekly check of 500 suppliers costs about $2 a week.

## FAQ

**What is the difference between liquidation and administration?**
In administration, an insolvency practitioner runs the company to rescue it or sell the business; in liquidation, the company's assets are sold and the company is then dissolved. Companies House shows both as statuses.

**Is the status on Companies House up to date?**
It changes when the filings and notices reach Companies House, usually within days. A weekly scheduled check catches the changes.

**Is Companies House data free to reuse?**
Yes, under the Open Government Licence. Officers' names are personal data: use them in line with UK GDPR.

*Source: Companies House (Open Government Licence v3.0), searched on 12 November 2026. Not affiliated with Companies House.* France: [is a French company in liquidation?](/guides/french-company-insolvency-check) · [New UK companies list](/guides/new-uk-companies-list).
