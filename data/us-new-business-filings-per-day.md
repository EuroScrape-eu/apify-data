---
lang: en
---
# New business filings per day in New York, Colorado and Connecticut (18 November to 1 December 2026)

The number of new business entities registered each day in New York, Colorado and Connecticut, counted on 2 December 2026 in each state's open-data portal. Updated every day. The last few days still rise while the states publish late filings, so every count is the figure as published on the day of counting. Weekends are always far below working days.

| Day | New York | Colorado | Connecticut | Total |
|---|---|---|---|---|
| Tue 1 December | — | — | 1 | — |
| Mon 30 November | 889 | 723 | 114 | 1,726 |
| Sun 29 November | 155 | 241 | 55 | 451 |
| Sat 28 November | 149 | 202 | 60 | 411 |
| Fri 27 November | 291 | 330 | 93 | 714 |
| Thu 26 November | 166 | 283 | 49 | 498 |
| Wed 25 November | 779 | 568 | 197 | 1,544 |
| Tue 24 November | 889 | 611 | 189 | 1,689 |
| Mon 23 November | 1,036 | 661 | 241 | 1,938 |
| Sun 22 November | 153 | 227 | 60 | 440 |
| Sat 21 November | 130 | 210 | 62 | 402 |
| Fri 20 November | 789 | 498 | 192 | 1,479 |
| Thu 19 November | 924 | 631 | 206 | 1,761 |
| Wed 18 November | 1,061 | 614 | 206 | 1,881 |

Average per working day over these 14 days: New York 758, Colorado 547, Connecticut 149.

## Get the companies behind the numbers

This page only counts. The [US New Companies Scraper](https://apify.com/euroscrape/us-new-companies) returns the companies themselves from the same official sources: name, legal form, registration date, address, activity when the state publishes it, and a link to the source record. It covers six states and four cities, filters by keyword, entity type and place, and can run every morning to deliver only the new filings. $0.003 per company and $0.003 per run; the first 20 companies of each run are free.

```json
{
  "daysBack": 7,
  "states": ["NY", "CO", "CT"],
  "maxItems": 100
}
```

See the names now, free, in your browser: [new US companies this week](/tools/us-new-companies-this-week), by state, city or keyword, with a CSV. Per city over 30 days: [new US companies by state and city](/us/new-companies/).

Step by step: [new business filings from the Secretary of State](/guides/secretary-of-state-new-business-filings) · [the same list in Google Sheets](/guides/google-sheets-new-us-companies).

## Sources

- **New York**: [data.ny.gov](https://data.ny.gov/d/n9v6-gdp6), active corporations and LLCs, by initial filing date with the Department of State.
- **Colorado**: [data.colorado.gov](https://data.colorado.gov/d/4ykn-tg5h), business entities, by formation date with the Secretary of State.
- **Connecticut**: [data.ct.gov](https://data.ct.gov/d/n7gp-d28j), business registrations, by registration date with the Secretary of the State.

A [JSON copy](us-new-business-filings-per-day.json) of this table keeps up to 45 days. Feeds: [RSS](us-new-business-filings-per-day.xml) · [JSON Feed](us-new-business-filings-per-day.feed.json). Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from the open-data portals of New York, Colorado and Connecticut".

*Unofficial page. Not affiliated with any Secretary of State or state agency. Counts are what the portals returned on the day of counting.*

[The same count by month](us-new-business-filings-per-month.md) · [All data pages](README.md) · [All EuroScrape Actors](../README.md)
