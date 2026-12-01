# Free RSS Feed Reader: Feeds to JSON

Read any RSS, Atom or JSON feed, or a website address, and get clean JSON or CSV. One real item shown.

**Run it on Apify:** [apify.com/euroscrape/rss-feed-reader-free](https://apify.com/euroscrape/rss-feed-reader-free) (full documentation, free, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~rss-feed-reader-free/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

```
https://mcp.apify.com?tools=euroscrape/rss-feed-reader-free
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "urls": [
    "https://www.theverge.com/rss/index.xml"
  ],
  "maxItemsPerFeed": 3
}
```

## Output

Real results from a test run on 10 November 2026 ([`output-sample.json`](output-sample.json)):

```json
[
  {
    "type": "item",
    "title": "The PlayStation Plus PC app is shutting down next month",
    "url": "https://www.theverge.com/games/1031144/sony-playstation-plus-windows-pc-app-shutting-down",
    "id": "https://www.theverge.com/?p=1031144",
    "publishedAt": "2026-11-10T19:40:52.000Z",
    "updatedAt": "2026-11-10T19:40:52.000Z",
    "author": "Stevie Bonifield",
    "summary": "Sony is retiring the PlayStation Plus app for PC on December 10th. Sony says it will notify users directly about the shutdown. The app allowed PlayStation Plus Premium subscribers to stream certain ga…",
    "categories": [
      "Entertainment",
      "Gaming",
      "News",
      "PC Gaming",
      "PlayStation",
      "Sony",
      "Tech"
    ],
    "image": "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/23426446/playstation_plus_logo_blog.jpg?quality=90&#038;strip=all&#038;crop=0,0,100,100",
    "feedTitle": "The Verge",
    "feedUrl": "https://www.theverge.com/rss/index.xml",
    "siteUrl": "https://www.theverge.com",
    "feedFormat": "atom",
    "inputUrl": "https://www.theverge.com/rss/index.xml",
    "scrapedAt": "2026-11-10T20:33:12.758Z"
  }
]
```
