---
lang: en
title: SAM.gov Opportunity Alerts and Federal Contract Data
description: >-
  Get SAM.gov opportunity alerts and USAspending federal contract awards as JSON, by keyword, NAICS and state. From $0.002 per row, first 20 free.
---
# SAM.gov opportunity alerts and federal contract awards, as data

**In short:** SAM.gov lets you save a search and get email notifications, and that is enough for one person watching one NAICS code. If you want the opportunities as data, with keyword, agency and set-aside filters, alerts in Slack or Telegram, and the awards that were already made, the [US Federal Contracts actor](https://apify.com/euroscrape/us-federal-contracts) reads both SAM.gov (open opportunities, with your free SAM.gov Public API key) and USAspending.gov (awards, no key). Prices read on 13 November 2026: $0.003 per opportunity, $0.002 per award, first 20 rows of every run free.

## Option 1: the alerts built into SAM.gov

Log in to SAM.gov, run a Contract Opportunities search, choose your NAICS code, keep the active notices, save the search and turn on notifications. You get a daily email. It is free and it is the official way. Its limits are the usual ones: one inbox, no export to your own tools, and no way to combine opportunities with the history of who won similar contracts.

## Option 2: opportunities as JSON

The actor calls the SAM.gov opportunities API with your own free Public API key and returns one row per open notice: title, agency and office, posted date, response deadline, NAICS and PSC codes, set-aside, place of performance and a link. It covers solicitations, presolicitations and sources sought notices. Schedule it daily and send new rows to Slack or Telegram.

## Option 3: awards, to see who wins

Before you bid, you want to know who won the last contract like this one, and for how much. The actor reads USAspending.gov, the official federal spending database, with no key needed. Here is a real row from a run on 31 October to 7 November 2026:

```json
{
  "type": "award",
  "awardType": "Delivery Order",
  "recipientName": "SERVEFED INC.",
  "recipientState": "MD",
  "amount": 25979558.94,
  "description": "CLINICAL WEST OCCUPATIONAL HEALTH SUPPORT SERVICES",
  "awardingAgency": "Department of Health and Human Services",
  "startDate": "2023-05-01",
  "endDate": "2027-03-31",
  "naicsCode": "621999",
  "pscCode": "Q999",
  "placeOfPerformanceState": "MD"
}
```

The same run produced a free summary row. Across 400 contract awards that week it showed a total of about $74.6 billion and a median award of $25,986,676. The agency with the most awards was the General Services Administration (56), then Homeland Security (49). By amount, the Department of Energy led. A single recipient, Savannah River Nuclear Solutions, accounted for $28.0 billion of the total, which is why medians are more useful than totals here.

## Inputs

```json
{
  "daysBack": 7,
  "awardTypes": ["contracts"],
  "keywords": ["cloud"],
  "minAmount": 100000,
  "maxItems": 100
}
```

You can also filter by agency, NAICS code and state, and sort by amount.

## What it costs

A run starts at $0.003. Each award is $0.002 and each SAM.gov opportunity $0.003. A weekly run of 100 awards costs about $0.20. Summary rows are free. There is no subscription.

## Who uses this

- **Small contractors** watching their NAICS codes and checking incumbent winners.
- **Business development teams** building a pipeline of recent awards in a state.
- **Analysts** tracking federal spending by agency.
- **Consultants** who send clients a weekly digest.

## Use it as an API

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~us-federal-contracts/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack":7,"awardTypes":["contracts"],"minAmount":1000000}'
```

## Why bother with data instead of email alerts

An email alert tells you that something was posted. Data tells you what to do with it. With rows in a spreadsheet or a database you can rank notices by deadline, drop the ones with a set-aside you do not qualify for, and join each opportunity with the awards the same office made in the past two years. That history shows typical contract size, how often the incumbent wins, and which competitors keep appearing, which is the groundwork for a go or no-go decision on a bid.

## Limits

This is an unofficial tool built on public government data. SAM.gov opportunities need your own Public API key, which SAM.gov issues for free in your account profile and which is subject to its rate limits. USAspending data lags the real award date, so very recent awards may appear later. Always confirm deadlines on the notice itself before you bid.

See the [example with real output](https://euroscrape.com/examples/us-federal-contracts/) and the weekly [federal contracts pages by state](https://euroscrape.com/us/federal-contracts/).

## FAQ

**Do I need an API key?**
Only for SAM.gov opportunities. You create a free Public API key in your SAM.gov account profile. USAspending awards need no key at all.

**Is this an official SAM.gov alert service?**
No. It is an unofficial tool that reads public government data. Always confirm the deadline and the requirements on the notice itself.

**How much does a weekly run cost?**
A run of 100 awards costs about $0.20 and 100 opportunities about $0.30, with the first 20 rows free. Summary rows are never charged.
