---
lang: en
---
# New business filings per month in New York, Colorado and Connecticut (October 2025 to October 2026)

The number of new business entities registered each month in New York, Colorado and Connecticut, counted on 28 November 2026 in each state's open-data portal. This page keeps the same address and is recounted every day, so the latest full month is always here. For the day-by-day figures, see [new business filings per day](us-new-business-filings-per-day.md).

| Month | New York | Colorado | Connecticut | Total |
|---|---|---|---|---|
| November 2026 (so far, to 28 November) | 17,998 | 10,306 | 4,340 | 32,644 |
| October 2026 | 22,622 | 15,234 | 5,109 | 42,965 |
| September 2026 | 21,893 | 14,401 | 5,359 | 41,653 |
| August 2026 | 21,987 | 15,500 | 5,299 | 42,786 |
| July 2026 | 22,454 | 16,443 | 5,362 | 44,259 |
| June 2026 | 23,428 | 16,428 | 5,652 | 45,508 |
| May 2026 | 23,158 | 18,855 | 5,540 | 47,553 |
| April 2026 | 24,311 | 21,315 | 5,918 | 51,544 |
| March 2026 | 26,302 | 19,980 | 6,393 | 52,675 |
| February 2026 | 21,413 | 16,262 | 5,305 | 42,980 |
| January 2026 | 24,401 | 17,847 | 5,728 | 47,976 |
| December 2025 | 21,164 | 13,952 | 4,710 | 39,826 |
| November 2025 | 19,221 | 13,352 | 4,726 | 37,299 |
| October 2025 | 21,877 | 14,989 | 5,141 | 42,007 |

## October 2026 against October 2025

New York 22,622 against 21,877 (+3.4 %); Colorado 15,234 against 14,989 (+1.6 %); Connecticut 5,109 against 5,141 (-0.6 %).

Read these with care. The New York file only lists entities that are still active, so an older month loses entities as they dissolve and the New York gap overstates growth. Colorado and Connecticut publish their registrations whatever the current status. In every state the latest months can still rise a little while late filings are published.

## Get the companies behind the numbers

This page only counts. The [US New Companies Scraper](https://apify.com/euroscrape/us-new-companies) returns the companies themselves from the same official sources: name, legal form, registration date, address, activity when the state publishes it, and a link to the source record. It covers six states and four cities, filters by keyword, entity type and place, and can run every morning to deliver only the new filings. $0.003 per company and $0.003 per run; the first 20 companies of each run are free.

Step by step: [new business filings from the Secretary of State](/guides/secretary-of-state-new-business-filings) · [the same list in Google Sheets](/guides/google-sheets-new-us-companies).

## Sources and method

- **New York**: [data.ny.gov](https://data.ny.gov/d/n9v6-gdp6), active corporations and LLCs, by initial filing date with the Department of State.
- **Colorado**: [data.colorado.gov](https://data.colorado.gov/d/4ykn-tg5h), business entities, by formation date with the Secretary of State.
- **Connecticut**: [data.ct.gov](https://data.ct.gov/d/n7gp-d28j), business registrations, by registration date with the Secretary of the State.

One counting query per state, grouped by month, on the date column named above. Every figure is the count as published on the day of counting, not a final statistic.

A [JSON copy](us-new-business-filings-per-month.json) keeps up to 25 full months. Feed: [RSS](us-new-business-filings-per-month.xml). Free to reuse with the source line: "Source: EuroScrape (euroscrape.com), from the open-data portals of New York, Colorado and Connecticut".

*Unofficial page. Not affiliated with any Secretary of State or state agency. Counts are what the portals returned on the day of counting.*

[All data pages](README.md) · [All EuroScrape Actors](../README.md)
