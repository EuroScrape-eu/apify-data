---
lang: en
ref: carburants-guide
title: "French Fuel Prices API: Live Prices of 9,627 Stations"
description: >-
  France publishes every filling station's prices as open data. On 30 November 2026: 9,627 stations, diesel at a median 1.999 €/L, motorways 23 cents dearer. How to read the feed.
---
# French fuel prices API: live prices of every filling station

France publishes the pump prices of its filling stations as open data on **prix-carburants.gouv.fr**, under the Licence Ouverte. Stations declare their price changes and the "instant" feed republishes them throughout the day: when we read it at 14:27 on 30 November 2026, its latest price was eight minutes old.

That feed listed **9,627 stations with at least one price**: 435 on motorways and 8,364 (86.9%) with an automatic pump open 24/7. Of their 32,696 prices, 11,355 had changed in the previous 24 hours.

## Prices on 30 November 2026

Medians of the prices updated in the last 7 days, in euros per litre:

| Fuel | Stations | Median | Lowest | Highest | Motorway median |
|---|---|---|---|---|---|
| Diesel (Gazole) | 8,225 | 1.999 | 1.866 | 2.530 | 2.232 |
| Unleaded 95-E10 (E10) | 6,616 | 1.894 | 1.727 | 2.921 | 2.061 |
| Unleaded 98 (SP98) | 6,271 | 1.990 | 1.851 | 2.509 | 2.163 |
| Unleaded 95 (SP95) | 1,912 | 1.959 | 1.822 | 2.380 | 1.956 |
| Bioethanol (E85) | 2,431 | 0.885 | 0.690 | 1.990 | 1.039 |
| LPG (GPLc) | 871 | 1.089 | 0.866 | 2.120 | 1.168 |

On motorways the median diesel price is **23 cents higher** than off the motorway (2.232 against 1.999 €/L), and 17 cents higher for E10 and SP98.

## Cheapest and dearest départements

Off-motorway medians, départements with at least 20 stations reporting the fuel:

- **Diesel, cheapest**: Vendée 1.957, Loire-Atlantique 1.959, Deux-Sèvres 1.959, Ille-et-Vilaine 1.963, Côtes-d'Armor 1.965, Charente-Maritime 1.967.
- **Diesel, dearest**: Paris 2.214, Haute-Corse 2.170, Corse-du-Sud 2.155, Hauts-de-Seine 2.129, Val-de-Marne 2.099, Seine-Saint-Denis 2.099.
- **E10, cheapest**: Charente-Maritime, Ille-et-Vilaine and Loire-Atlantique at 1.849, Vendée 1.855, Finistère 1.858.
- **E10, dearest**: Paris 1.990, Hauts-de-Seine 1.969, Haut-Rhin 1.946, Allier 1.935, Meurthe-et-Moselle 1.933.

A 50-litre diesel tank costs about €13 more at the Paris median than at the Vendée median. The feed covers mainland France and Corsica; overseas départements, where fuel prices are regulated, are not in it.

## Traps in the raw feed

1. **A ZIP of Latin-1 XML.** The feed is a zipped XML file in ISO-8859-1, with coordinates multiplied by 100,000 ("4377300" is 43.773°).
2. **Stale prices.** A price stays in the feed until the station declares a new one. 9,453 stations list a diesel price, but only 8,225 updated it in the last 7 days: an old price is often a closed station or a forgotten declaration, and it would wrongly come out as the cheapest. Filter on the update time.
3. **No station name or brand.** Each station has an identifier, an address, a postcode, a town, its services and opening hours, but no name: you identify it by its address.
4. **Motorway flag.** Motorway stations are marked in the feed; leave them out when you compare local prices.

## How to get the data

- **Free, in the browser**: the official search on prix-carburants.gouv.fr, and our [fuel prices by French city](/data/prix-carburants-villes) page (in French).
- **The raw feed**: the instant ZIP at donnees.roulez-eco.fr/opendata/instantane, free, no key.
- **Stations around a place, cheapest first, as JSON, CSV or Excel**: the [Fuel Prices France API Actor on Apify](https://apify.com/euroscrape/france-fuel-prices?fpr=53ztcw) takes towns, postcodes, street addresses or GPS points, a radius and your fuels; it skips stale prices (older than 30 days by default) and motorway stations if you ask. Scheduled with a monitor name, it alerts you on Telegram, Discord, Slack or a webhook when a station drops its price by a few cents or goes under your threshold. It costs $0.001 per station plus $0.003 per run.

Example input, diesel and E10 within 10 km of Grenoble, motorways excluded:

```json
{ "locations": ["Grenoble"], "radiusKm": 10, "fuels": ["Gazole", "E10"], "excludeMotorway": true }
```

Each row gives the station identifier, address, postcode, town, latitude and longitude, distance from your location, the price of each requested fuel with its official update time, whether it is on a motorway, 24/7 pumps and services.

## FAQ

**Is there an official API?**
The official open data is the downloadable feed (instant, daily and yearly files), not a query API: you download it and filter it yourself, or use a service that does it for you.

**How often do prices change?**
Each station declares its own changes; on a weekday thousands of prices change within 24 hours (11,355 on 30 November 2026).

**Can I get historical fuel prices?**
Yes: prix-carburants.gouv.fr also publishes yearly files with every price change of the year.

**Does it work for fleets and delivery routes?**
Yes: list the places your vehicles go, set a radius, and schedule the run each morning; the cheapest stations near each place come first.

**Related guides:** [France EV charging stations data](/guides/france-ev-charging-stations-data) · [French product recalls (RappelConso)](/guides/french-product-recalls-rappelconso-data)

*Data source: prix-carburants.gouv.fr, French Ministry of the Economy, Licence Ouverte; figures read on 30 November 2026 at 14:27 from the instant feed. Not affiliated with the Ministry or any fuel brand.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
