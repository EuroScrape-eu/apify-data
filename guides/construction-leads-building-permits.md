---
lang: en
title: Construction Leads from Building Permits: US, CSV/JSON
description: >-
  Turn US city building permit data into construction leads: new buildings, cost, address and contractor, for six cities. Pay per permit, free tier credit.
---
# Construction leads from building permits: how to get them in bulk

A building permit is one of the earliest public signs that money is about to be spent on a site. Someone has applied, the city has issued the permit, and in the next weeks they will need a roofer, a supplier, an inspector, a landscaper or a lender. If you sell to builders and owners, permits are a lead list that nobody had to type in for you.

The catch is that US permits are not published in one place. Each city runs its own open data portal, with its own column names, categories and update rhythm. This guide lists the realistic ways to get construction leads from building permits and says where the [US Building Permits](https://apify.com/euroscrape/us-building-permits) Actor fits. It is an unofficial tool that runs on Apify and reads the open data portals of the cities themselves.

## The options

- **The city portals themselves.** Free and authoritative. Most large cities publish permits on a Socrata-style open data site with filters and a CSV export. It works well for one city. With five or six cities you maintain five or six different exports.
- **Paid lead services.** Several vendors sell construction lead lists and project alerts, usually on a subscription, often with phone numbers and plan data added by their own research. Worth it if you need that extra layer and a national scope.
- **Permit data aggregators.** Some companies sell national permit datasets or an API. Check the cities and fields they cover before you pay.
- **An Apify Actor you run when you need it.** You pay per permit returned, with no subscription, and you can call it from a script, a spreadsheet or a scheduler. That is what US Building Permits does.

## November 2026 in numbers

We ran the Actor on the six cities for 1 to 30 November 2026: **24,493 permits issued**.

| City | Permits issued | New buildings | Declared cost of $1M or more | Mention solar |
|---|---|---|---|---|
| New York City | 12,941 | not separated (see below) | 685 | 341 |
| Austin | 4,186 | 260 | 19 | 46 |
| Los Angeles | 3,670 | 359 | 38 | 5 |
| Chicago | 2,183 | 104 | 72 | 114 |
| San Francisco | 1,120 | 4 | 43 | 14 |
| Seattle | 393 | 75 | 19 | 0 |

- 18,120 permits carry a declared cost, adding up to **$5.02 billion** (median $20,500); 876 declare $1 million or more.
- 18,549 permits (75.7%) name a contractor or the applicant's company.
- In the descriptions, 2,515 permits mention a roof, 532 an accessory dwelling unit (ADU), 520 solar panels and 65 EV charging; Los Angeles alone issued 144 pool permits.
- New York's permit dataset does not say which sites are new buildings: that is in a second dataset, the job filings. The figures above predate the link between the two. Since 28 December 2026 the Actor joins them, so New York new buildings have their own category (one permit per trade: keep `General Construction` for one line per building); Austin rarely fills the declared cost.

## What the Actor returns

For each permit you get the city and state, the permit number, a category (new building, addition or alteration and so on), the permit type and work type, the description written by the applicant, the use class, the status, the applied, issued and expiration dates, the street address, zip code and coordinates, the estimated cost and the number of housing units when the city publishes them, and a link to the city's own record. When a city publishes the contractor or the architect, those fields are filled in; when it does not, they are empty.

The six cities covered today are New York City, Chicago, Los Angeles, San Francisco, Austin and Seattle. Fields that a city does not publish stay empty rather than being guessed.

## A real record

From the example file of the Actor, a permit issued in Seattle on 6 November 2026 (as returned, shortened):

```json
{
  "type": "permit",
  "city": "seattle",
  "cityLabel": "Seattle",
  "state": "WA",
  "permitNumber": "7136280-CN",
  "category": "new_building",
  "permitType": "Building / New",
  "workType": "Single Family/Duplex",
  "useClass": "residential",
  "status": "Issued",
  "issueDate": "2026-11-06",
  "appliedDate": "2026-06-12",
  "expirationDate": "2028-05-06",
  "address": "2535 31st Ave W",
  "zip": "98199",
  "estimatedCost": 352518,
  "housingUnits": 1,
  "sourceUrl": "https://services.seattle.gov/portal/customize/LinkToRecord.aspx?altId=7136280-CN",
  "source": "Seattle Department of Construction and Inspections, Building Permits (Seattle Open Data)"
}
```

Note the gap between the applied date and the issue date: this permit waited about five months. If you want leads that are about to start building, filter on issued permits from the last days, not on applications.

## How to get the leads in three steps

1. Open [US Building Permits](https://apify.com/euroscrape/us-building-permits) on Apify and choose the cities.
2. Set how many days back to look, the categories (for example new buildings only) and a maximum per city.
3. Run it, then download CSV, Excel or JSON, or read the results through the API.

The input of the example run looks like this:

```json
{
  "cities": ["austin", "seattle"],
  "daysBack": 14,
  "categories": ["new_building"],
  "maxPermitsPerCity": 100
}
```

The [example page](/examples/us-building-permits/) has the full input and output files. If you also want to know which companies were just created in the same states, the [guide to new US business filings](/guides/secretary-of-state-new-business-filings) covers that side, and the [overview of our data robots for AI assistants](/guides/euroscrape-mcp-claude-chatgpt-cursor) shows how to call this Actor from Claude or ChatGPT.

## Pricing

$0.003 per run start plus $0.002 per permit returned, and the first 20 permits of a run are free. A list of 1,000 permits therefore costs about $2.00. There is no subscription, and Apify gives new accounts free monthly credit to try it.

## FAQ

**Which cities are covered?**
New York City, Chicago, Los Angeles, San Francisco, Austin and Seattle. Each city publishes different fields, so the contractor, the estimated cost and the number of units are filled only where the city provides them.

**Does it give me the contractor's phone number?**
Only when the city publishes it, which is rare. The permits tell you who is building what and where. Contact details usually need another source.

**Is this real-time?**
It is as fresh as each city's open data portal, which is usually updated daily or weekly. The issue date in each record tells you how recent the permit is.

**Can I get only new buildings and skip small repairs?**
Yes. Filter by category before the run, for example new buildings only, so you only pay for the rows you keep.

**Can I schedule it?**
Yes. Run it every week on Apify and send the results to a spreadsheet, a webhook or your CRM.

**Related guides:** [SAM.gov opportunity alerts and federal contract data](/guides/sam-gov-opportunities-alerts) for public-sector construction and infrastructure bids.
