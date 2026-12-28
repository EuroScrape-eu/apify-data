# Six US cities issued 6,102 building permits in one week, and only 121 were for new buildings - what city open data says about construction right now

![cover](../assets/cover-us-building-permits.png)

Every large American city publishes the permits its building department issues, usually the next day, on an open-data portal. The formats differ, the vocabularies differ, the lags differ. On 8 November 2026 I read the week of 31 October to 6 November from six of them with the new [US Building Permits Actor](https://apify.com/euroscrape/us-building-permits), which maps the six into one table, and this is what a week of permitted construction looks like.

## 6,102 permits, six very different registers

| City | Permits issued | Median estimated cost | Permits of $1M or more |
|---|---:|---:|---:|
| New York City | 3,615 | $35,040 | 261 |
| Austin | 1,277 | not declared on most permits | 5 |
| Chicago | 715 | $18,950 | 20 |
| San Francisco | 344 | $21,733 | 11 |
| Seattle | 136 | $120,438 | 8 |
| Los Angeles | 15 | $5,600 | 0 |

Los Angeles is not asleep: its dataset is refreshed once a week and was a week behind (last issue date 31 October). That is the first lesson of this data: before comparing cities, check each register's latest date, which the Actor prints in every run.

By day of issue: Monday 1,120, Tuesday 492, Wednesday 1,970, Thursday 1,264, Friday 1,213, and 43 over the weekend. Wednesday is New York's big day.

## What gets permitted

| Category (normalised across cities) | Permits |
|---|---:|
| Additions, alterations, renovations, repairs | 2,581 |
| Site protection and other (sidewalk sheds, scaffolds, fences) | 1,310 |
| Plumbing | 782 |
| Electrical | 575 |
| Mechanical / HVAC | 555 |
| **New buildings** | **121** |
| Signs | 103 |
| Demolitions | 75 |

New buildings are 2% of the permits. Seattle issued 33 of them, Austin 65, Chicago 20, San Francisco 2. New York issued some too, but its DOB NOW register files new buildings and alterations under the same "General Construction" label, so in these figures they only show up through the description ("A new 8 story building with affordable housing", $43.4M, was one of them).

New York's 825 permits for sidewalk sheds, scaffolds and construction fences deserve their own line: they are a quarter of the city's weekly permits and the reason the city looks like a building site. For a scaffolding company, that list, with the general contractor named on each permit, is the market.

## The largest permits of the week

| City | Estimated cost | What |
|---|---:|---|
| Chicago | $52.2M | new 11-storey building |
| San Francisco | $48.0M | new 9-storey building, 168 residential units |
| New York | $43.4M | new 8-storey affordable-housing building |
| New York | $29.6M | plumbing for a new building in Queens |
| Seattle | $21.4M | demolition of a multi-family structure |

## Who is on the permit

Three of the six cities publish the contractor company on the permit: New York on 100% of its rows, Austin on 89%, Chicago on 82%. San Francisco, Seattle and Los Angeles do not. Owners and applicants are often individuals; the Actor keeps company names only and drops the people, whatever the city publishes.

The week's most frequent names say something about each market. In Austin, one battery installer took out 105 "auxiliary power" electrical permits in five days, more than any general contractor. In New York, the two busiest permittees are a scaffolding firm and a filing consultancy. In Chicago, the top contractor is a solar installer.

## Renewals, trade permits and other traps

- New York publishes a row each time a permit is renewed: 1,455 of its 3,615 rows are renewals. The Actor flags them and can drop them.
- Austin's volume is mostly trade permits (electrical 463, plumbing 345, mechanical 221), issued separately from the building permit; a valuation is declared on fewer than one row in ten.
- San Francisco's 341 "over-the-counter alterations" are the city's everyday work: a median of $21,733, kitchens, roofs, seismic bolts.
- Housing units are only comparable for new buildings: Austin's 65 new buildings carry 92 units, Seattle's 33 carry 41.

## Reproduce it

The whole week, all six cities:

```json
{ "dateFrom": "2026-10-31", "dateTo": "2026-11-06", "maxPermitsPerCity": 5000 }
```

New buildings in Austin and Seattle over the last two weeks:

```json
{ "cities": ["austin", "seattle"], "daysBack": 14, "categories": ["new_building"] }
```

$2 per 1,000 permits, the first 20 of every run free, one free summary row per city. Every row links to the permit record or dataset of the city.

*Source: open-data portals of the cities of New York (DOB NOW: Build, approved permits), Chicago, Los Angeles, San Francisco, Austin and Seattle, read on 8 November 2026 for issue dates 31 October to 6 November 2026. Categories are the Actor's mapping of each city's own permit and work types; costs are as declared by the applicants.*
