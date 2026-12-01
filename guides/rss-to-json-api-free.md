---
lang: en
title: RSS to JSON API Free: Any Feed or Website to JSON
description: Free RSS to JSON API: read any RSS, Atom or JSON feed, or just a website address, and get clean JSON or CSV with new-items-only monitoring. No actor fee.
---
# RSS to JSON API (free): turn any feed or website into clean data

RSS is still the simplest way to follow a site, but the raw XML is awkward to use. Feeds come as RSS 2.0, RSS 1.0, Atom or JSON Feed, summaries contain HTML, and many sites do not tell you where their feed is. This page shows how to convert feeds to JSON with the [Free RSS Feed Reader](https://apify.com/euroscrape/rss-feed-reader-free), which runs on Apify and has no actor fee.

## What it does

- **Every format** read into one table: title, link, publication date in ISO format, author, summary without HTML, categories, main image and feed title.
- **Feed discovery**: give a website address such as `techcrunch.com` instead of a feed address. The robot reads the page, follows the feed announced in it, or tries the usual paths such as `/feed` and `/rss.xml`. That is also the answer to the question "website to RSS feed": when the site publishes a feed, you find it; when it does not, the tool cannot invent one.
- **Keyword and date filters**: keep only items about your brand or topic, from the last days.
- **Only new items**: give a monitor name, schedule the run, and each run returns only what it has not seen yet, ready for Slack, email, Google Sheets, Make, Zapier or n8n.
- **Full article text** as an option, for AI summaries or archiving.
- Up to 2,000 feeds per run.

## Free alternatives, honestly

Python's feedparser, Node libraries and command-line tools read feeds for free, and they are the right choice if you already run a server and want full control. Online "RSS to JSON" converters are free for one-off tests but often limit the number of requests and give no scheduling. Readers such as Feedly or Inoreader are meant for people, not for pipelines. The robot fits when you want a ready API, a schedule and "only what is new" without hosting anything.

## A real example

From a test run on 10 November 2026 on The Verge's feed (`https://www.theverge.com/rss/index.xml`), limited to three items. The first one:

```json
{
  "type": "item",
  "title": "The PlayStation Plus PC app is shutting down next month",
  "url": "https://www.theverge.com/games/1031144/sony-playstation-plus-windows-pc-app-shutting-down",
  "publishedAt": "2026-11-10T19:40:52.000Z",
  "categories": ["Entertainment", "Gaming", "News", "PC Gaming", "PlayStation", "Sony", "Tech"],
  "feedTitle": "The Verge",
  "feedFormat": "atom",
  "scrapedAt": "2026-11-10T20:33:12.758Z"
}
```

The run took 2.5 seconds. The article is the property of its publisher; the tool returns the data the feed itself publishes. See the [full sample output](/examples/rss-feed-reader-free).

## Convert a feed to JSON in three steps

1. **List your feeds or sites** in the Apify Console, with a maximum number of items per feed.
2. **Run it**, once or on a schedule. Add keywords or a monitor name if you want filtering or new items only.
3. **Read the dataset** as JSON, CSV or Excel, or call it by API.

```json
{
  "urls": ["https://www.theverge.com", "techcrunch.com"],
  "maxItemsPerFeed": 20
}
```

AI agents can use it through `https://mcp.apify.com?tools=euroscrape/rss-feed-reader-free`; see our [MCP guide](/guides/euroscrape-mcp-claude-chatgpt-cursor). For sites without any feed, our [bulk URL status checker](/guides/bulk-url-status-checker) is a different but related monitoring tool.

## Pricing

There is no actor fee (0 USD per run and per result): the tool is free. A run only uses Apify platform resources, billed at Apify's usual rates and covered for light use by the monthly free credit of a free account. Read from the actor's pricing file on 10 November 2026.

## FAQ

**Is there a free RSS to JSON API?** Yes: this tool returns feeds as JSON through the Apify API with no actor fee.

**How do I find the RSS feed of a website?** Give the site address; the tool looks for the announced feed and the common paths.

**Can I turn a website without RSS into a feed?** Not with this tool; it reads existing feeds. Sites without any feed need a scraper built for that site.

**Can I get only new articles?** Yes, set a monitor name and schedule the run.

**Which formats are supported?** RSS 2.0, RSS 1.0, Atom and JSON Feed.

[Open the Free RSS Feed Reader on Apify](https://apify.com/euroscrape/rss-feed-reader-free)
