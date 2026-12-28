---
lang: en
title: Secretary of State New Business Filings: Daily List & API
description: >-
  Get new LLC and corporation filings from US Secretary of State registers as a daily list, CSV or API. Pay per result, first 20 of each run free.
---
# Secretary of State new business filings: get every new LLC and company as a list or API

Every US state publishes the companies formed in it, but each Secretary of State does it differently: a search form, an open-data table, a monthly file, or nothing at all. If you want the **new business filings** of several states in one clean list, every week, this Apify robot does it: one row per new company, with the same fields whatever the state.

**You give it**: the states you want (NY, CO, CT, TX, OR, PA, plus the city business-license lists of Chicago, Seattle, Los Angeles and San Francisco), how many days back to look, and a maximum number of results.

**It returns**: one company per row (name, entity type such as LLC or corporation, filing date, address, city, ZIP code, activity with its NAICS code when the register publishes it), plus a free summary per state: how many companies were formed, split by entity type, the busiest cities, the newest and oldest filing date.

**Who uses it**: agencies and freelancers selling to new businesses (accounting, insurance, banking, web design, payroll, registered agent services), sales teams building lead lists, researchers counting business formation.

## Where the data comes from

The robot reads the official sources: state open-data portals and Secretary of State registers, and the business-license datasets published by cities. Every row carries a `source` field with the register it came from, so you can check any company at the origin. Registers publish with different delays; a summary row says when a source is late.

To see this week's filings of New York, Colorado, Connecticut, Texas or Oregon right now, by city or by a word of the name: the free [new US companies this week](/tools/us-new-companies-this-week) tool reads the state's open data from your browser.

## Free options, and what the robot adds

If you only need one state, the free route is good. Most Secretary of State websites have a public business search where you can look a company up by name, and several states publish their register as an open-data table you can filter by date (New York, Colorado and Connecticut do, on their open-data portals). For one state and an occasional need, use those.

The robot becomes useful when you want:

- several states in one file, with one format;
- only the filings of the last days, again every week, without the ones you already saw;
- a ready summary per state;
- an API, a webhook or a Google Sheet instead of a web form.

It does not cover all fifty states: it reads the sources listed above.

## New LLC list by state: where a new business filings list comes from

| State | What the robot reads | Delay to expect |
|---|---|---|
| New York, Colorado, Connecticut | state register published as open data | daily |
| Texas | state register | about 10 days late |
| Oregon | state register | weekly |
| Pennsylvania | state register | monthly |

For a **new LLC list**, keep the rows whose `entityType` is `llc`. For Texas, look back 21 days rather than 7; for Oregon 14, for Pennsylvania 45. Free pages on this site show the last 30 days for some states and cities: [new US companies by state and city](/us/new-companies/).

## Example: real output from November 7, 2026

Run on November 7, 2026 for New York, Colorado and Connecticut over the last 7 days, the robot returned company rows and one summary per state. New York's summary for October 31 to November 7: 14 new companies, 12 LLCs and 2 corporations. A company row looks like this (name hidden here):

```json
{
  "type": "company",
  "companyNumber": "CT-3546983",
  "name": "\u2026",
  "legalForm": "Limited liability company (LLC)",
  "entityType": "llc",
  "registeredOn": "2026-11-07",
  "activity": "Custom Computer Programming Services (NAICS 541511)",
  "city": "Trumbull",
  "postcode": "06611",
  "stateCode": "CT",
  "source": "Connecticut register (Secretary of the State)",
  "scrapedAt": "2026-11-07T18:09:03.597Z"
}
```

## How to get the list in 3 steps

1. Open [the robot on Apify](https://apify.com/euroscrape/us-new-companies) (a free account is enough).
2. Pick your states and the number of days back, for example `{"daysBack": 7, "states": ["NY", "CO", "CT"], "maxItems": 100}`.
3. Run it, then download CSV, Excel or JSON, or call it from code:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~us-new-companies/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack": 7, "states": ["NY", "CO", "CT"], "maxItems": 100}'
```

Schedule it every Monday and it will only return what is new, with an alert if you want one.

## Price

The first 20 companies of every run are free. After that, $0.003 per new company delivered, plus $0.003 per run. At list price, 100 companies cost $0.243 and a run of up to 20 costs $0.003. Summaries are free (prices checked on November 28, 2026). There is no subscription, and a free Apify account includes monthly credit for your first runs.

## FAQ

**Where can I see new business filings for my state?**
On the Secretary of State website (business search), or on the state open-data portal when it publishes the register as a table. For several states at once, use this robot.

**How fast do new filings appear?**
It depends on the register: some publish daily, others weekly. Each row has the filing date, and the summary tells you the newest filing date it found.

**Can I get a list of new LLCs by state?**
Yes. Choose the states and filter on the `entityType` field (`llc`, `corporation`).

**Can I get new businesses in a Google Sheet?**
Yes. Export the dataset to Google Sheets from Apify. See the [robot page](../examples/us-new-companies/README.md).

**Is it legal to use this data?**
The data is published by public registers. Check the terms of each source and the rules on marketing contact (CAN-SPAM, TCPA) before you reach out.

## Related

- [All US new-company filings: robot page and sample](../examples/us-new-companies/README.md)
- [Google Sheets template for new-company leads](https://docs.google.com/spreadsheets/d/1n81RIWWIgnX1QjIGxU85ApbkJLCKf9aeyA1hAXOQL-k/edit)
- [New businesses without a website](new-businesses-without-website.md), to find the ones that need a site
- [New US companies without a website, week by week](/data/us-new-companies-without-website): how many of each week's New York, Colorado and Connecticut filings have no .com or .net at their name (counted every Monday)
- [New US companies this week, free tool](/tools/us-new-companies-this-week): the filings of one state in your browser, with a CSV and a domain-name check
- [New restaurant openings list](new-restaurant-openings-list.md): new bars, restaurants and stores of New York and Texas, from their liquor licenses
- [UK companies: Companies House alternative](companies-house-api-alternative.md)

---

*A robot from the [EuroScrape](https://apify.com/euroscrape) collection.*

Related US lead lists: [Form D filings of startups that just raised](/guides/form-d-filings-list) and [construction leads from building permits](/guides/construction-leads-building-permits). For Australia, see [new companies registered in Australia](/guides/australia-new-companies-list).
