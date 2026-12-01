# Booking.com Scraper: Hotel Prices, Rate Calendar & Alerts

Booking rate calendar and hotel price tracker: Booking.com hotel prices for a city and dates: price per night, review score and count, stars, free cancellation, breakfast and distance to centre. Price calendars over many dates, competitor rate tracking and price-drop alerts. Pay per hotel.

**Run it on Apify:** [apify.com/euroscrape/booking-prices](https://apify.com/euroscrape/booking-prices) (full documentation, pay per result, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~booking-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

Add this server to Claude, Cursor, VS Code or any MCP client: the Actor becomes a tool your agent can call.

```
https://mcp.apify.com?tools=euroscrape/booking-prices
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "locations": [
    "Lisbon"
  ],
  "checkInDate": "2026-12-12",
  "nights": 1,
  "maxHotelsPerLocation": 5
}
```

## Output

One real result, shortened ([`output-sample.json`](output-sample.json) has the full sample; personal data removed):

```json
{
  "type": "hotel",
  "location": "Lisbon",
  "checkIn": "2026-12-12",
  "checkOut": "2026-12-13",
  "nights": 1,
  "adults": 2,
  "children": 0,
  "rooms": 1,
  "position": 1,
  "name": "Lisbon Art Stay Hotel & Apartments",
  "url": "https://www.booking.com/hotel/pt/lisbon-short-stay-apartments-baixa.en-gb.html",
  "hotelSlug": "lisbon-short-stay-apartments-baixa",
  "countryCode": "PT",
  "area": "Santa Maria Maior, Lisbon",
  "distanceFromCentreKm": null,
  "stars": 4,
  "starsLabel": "Property rating: 4 out of 5 for accommodation quality",
  "reviewScore": 8.8,
  "reviewLabel": "Fabulous",
  "reviewCount": 4792,
  "guestFavourite": true,
  "dealBadge": "Limited-time Deal",
  "priceTotal": 79,
  "pricePerNight": 79,
  "originalPriceTotal": 159
}
```

## Price

| Event | Price |
|---|---|
| Run start | $0.003 |
| Hotel price delivered | $0.002 |

Apify subscribers get 10–30% off depending on their plan.

## More

- [All examples](../README.md) · [All EuroScrape Actors](../../README.md)
