---
lang: en
ref: supplier-insolvency-alerts
title: "Get Alerted When a French Supplier Goes Into Liquidation"
description: >-
  Watch a list of French SIREN numbers every week and get a Slack, Telegram or email-ready alert when one enters receivership or liquidation (BODACC). Real test.
---
# Get an alert when a French customer or supplier enters receivership or liquidation

A French company placed in liquidation stays "active" in the SIRENE register until it is struck off, often months later. The court judgment is published in the BODACC, the official gazette, within days. If you sell on credit to French customers or depend on French suppliers, the BODACC is where the warning appears first.

This guide sets up a weekly watch of your own list of companies with the [French Companies Scraper](https://apify.com/euroscrape/france-companies): each run checks every SIREN in the register and the BODACC, and only reports the companies whose status changed.

## A real test, 13 November 2026

We gave the Actor six SIREN numbers: three large groups and three companies whose liquidation was published in the BODACC between 10 and 13 November 2026.

```json
{
  "sirens": ["421512567", "821108917", "852147982", "552032534", "542051180", "306138900"],
  "legalProceedings": true,
  "monitorName": "my-suppliers",
  "monitorChanges": true
}
```

- **First run (3.7 seconds):** 6 companies returned, with the summary `List check: 5 active, 1 ceased, 3 under collective proceedings.` The three liquidations were found, each with the date of its BODACC notice. **Two of the three were still marked active in the official register.**
- **Second run, right after:** 0 companies returned and the message `✅ Monitor "my-suppliers": nothing new or changed since the last run (6 tracked).` Nothing had changed, so nothing was charged except the run start.

A list checked only against the register would have shown five healthy companies out of six.

## What triggers an alert

With a `monitorName`, the Actor remembers each company between runs. A company comes back in the results, and in the alert, only when one of these changes:

- collective proceedings status from the BODACC: safeguard (sauvegarde), receivership (redressement judiciaire), liquidation, court-ordered plan, closure;
- registry status (active or ceased), name, head office address or SIRET, main activity (NAF code), legal form, headcount range, directors;
- a newer year of published accounts.

Each alert says what changed, for example `proceedingsStatus none → liquidation`, with the BODACC date and a link to the company's official page.

## Set it up in five minutes

1. Open the [French Companies Scraper](https://apify.com/euroscrape/france-companies) and paste your SIREN or SIRET numbers in **Enrich your own list** (one per line; a SIRET is read as its SIREN).
2. Tick **Check insolvency proceedings (BODACC)** and give the search a **Monitor name**.
3. Optional: paste a Telegram bot token and chat ID, a Slack or Discord webhook, or any webhook URL (Make, Zapier, n8n, your CRM) to receive each change as a message.
4. Run it once: this first run is the reference and returns your whole list.
5. In Apify Console, **Schedules → Create new**, pick this Actor and its saved input, and choose weekly (or daily).

## What it costs

$0.004 per company returned plus $0.003 per run. The first run of a 500-company list costs about $2.00, or about $1.80 on a new Apify account: your first 50 companies are free, once per account. After that, a weekly run costs $0.003 plus $0.004 for each company that actually changed: a list where five companies change in a month costs about $0.03 for the month.

## Watching the whole market instead of a list

To see every French company that enters insolvency proceedings, not only the ones you already work with, the [French Company Signals](https://apify.com/euroscrape/france-company-signals) Actor returns each week's new insolvencies (safeguard, receivership, liquidation), new registrations and public contract wins from the official notices, filtered by département, keyword or NAF code, with the company's SIREN, sector, headcount band and latest finances. $0.005 per signal plus $0.003 per run.

## Checking without an account

For a one-off check of up to 100 companies, the free [bulk SIREN check](/tools/bulk-siren-check) reads the register and the BODACC from your browser and gives you a CSV. It does not watch the list over time.

## FAQ

**How fast does a liquidation appear?**
The BODACC publishes the judgment a few days after the court decision. A daily schedule sees it on the day of publication; a weekly one within a week.

**Does it work for sole traders (entrepreneurs individuels)?**
Yes: they have a SIREN and their proceedings are published in the BODACC like those of companies.

**Can I watch a whole sector instead of a list?**
Yes. Replace `sirens` with filters such as `nafCodes` and `departments`. With `"proceedingsFilter": "only"`, each run returns only the companies of that sector that are under proceedings.

**Where do the figures on liquidations come from?**
From the BODACC open data. Counts per department, updated daily: [French liquidations by department](/data/france-liquidations-by-department). Why the register lags behind: [French company insolvency check](/guides/french-company-insolvency-check).
