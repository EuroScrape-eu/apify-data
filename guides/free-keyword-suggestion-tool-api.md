---
lang: en
title: Free Keyword Suggestion Tool API: Google Autocomplete
description: Free keyword suggestion tool with an API: Google, YouTube, Amazon and Bing autocomplete, A-Z and questions, exported to JSON or CSV. No actor fee.
---
# Free keyword suggestion tool with an API: export Google autocomplete keywords

Autocomplete is the cheapest keyword research there is: the suggestions that appear while you type are what real people search for, in your country and language. The trouble is collecting them. Typing a seed and each letter of the alphabet by hand takes an hour, and the big SEO suites charge a monthly fee for the same idea list. This page shows how to export autocomplete suggestions as a table with the [Free Keyword Suggestions Tool](https://apify.com/euroscrape/keyword-suggestions-free), which runs on Apify and has no actor fee.

## What it does

You give one or more seed keywords, a country and a language. The tool asks the autocomplete service of the source you choose and returns every suggestion with its position, the seed it came from and whether it is a question.

- **A to Z expansion**: "electric bike a", "electric bike b" and so on up to 9, which uncovers the long-tail keywords.
- **Questions and prepositions**: how, what, why, best, for, with, vs, near, price, review, to build FAQ and blog ideas.
- **Eight sources**: Google, YouTube, TikTok, Amazon (15 marketplaces), Bing, DuckDuckGo, and the App Store and Google Play search for app store optimisation.
- **Any country and language**: you see what people see in that country.
- **Depth 1 or 2**: suggestions can be expanded again for thousands of ideas from one seed.

## Free alternatives, honestly

Google has no official autocomplete API. You can type in the search box by hand, use the free browser extensions, or call the unofficial suggest endpoint from your own script, which works until it is rate limited or changed. Free tools on the web give you a few suggestions per query and no export. Paid suites add search volume and difficulty, which this tool does not provide: it gives you the list of ideas, not the number of searches. If you need volumes, pair the list with a volume source afterwards.

## A real example

From a test run on 10 November 2026 (seed "electric bike", source Google, country US), the first suggestions returned:

```json
[
  { "keyword": "electric bike", "source": "google", "position": 1, "level": 0, "words": 2, "isQuestion": false, "country": "US" },
  { "keyword": "electric bike for adults", "source": "google", "position": 2, "level": 0, "words": 4, "isQuestion": false, "country": "US" },
  { "keyword": "electric bikes lyon", "source": "google", "position": 3, "level": 0, "words": 3, "isQuestion": false, "country": "US" }
]
```

That run produced 365 rows for the one seed and one source. Autocomplete changes from day to day and between locations, so another run will give a different list; the third row also shows that suggestions are not limited to the country you ask for. See the [full sample output](/examples/keyword-suggestions-free).

## Export keyword suggestions in three steps

1. **Enter your seeds** in the Apify Console, choose the sources and the country and language.
2. **Run it.** A run with one seed takes a few seconds.
3. **Download the dataset** as CSV, Excel or JSON, or read it by API from a script or a spreadsheet.

```json
{
  "keywords": ["electric bike", "e-scooter"],
  "sources": ["google"],
  "questions": true,
  "country": "US",
  "language": "en"
}
```

AI agents can call it through `https://mcp.apify.com?tools=euroscrape/keyword-suggestions-free`; see our [MCP guide](/guides/euroscrape-mcp-claude-chatgpt-cursor). To check how interest in a keyword evolves, combine it with the [free Google Trends export](/guides/google-trends-api-free).

## Keyword suggestion API: request and response

One HTTP call runs the tool and returns the suggestions in the response. You need the API token of your Apify account, sent in the `Authorization` header.

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~keyword-suggestions-free/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords":["electric bike"],"sources":["google"],"country":"US"}'
```

The answer is a JSON array, one object per suggestion. Here is the first object from the test run of 10 November 2026:

```json
{
  "keyword": "electric bike",
  "seed": "electric bike",
  "typed": "electric bike",
  "source": "google",
  "modifier": null,
  "position": 1,
  "level": 0,
  "words": 2,
  "isQuestion": false,
  "country": "US",
  "language": "en"
}
```

`typed` is what was sent to the autocomplete box, `position` the rank of the suggestion, `level` the expansion depth and `isQuestion` tells you which ideas are phrased as questions. Add `?format=csv` to the address to get CSV instead of JSON. For long lists of seeds, start a normal run and read its dataset when it finishes: a synchronous call is limited to 300 seconds.

## Pricing

There is no actor fee (0 USD per run and per result): the tool is free. Your run only uses Apify platform resources, billed at Apify's usual rates and covered for light use by the monthly free credit of a free account. Read from the actor's pricing file on 10 November 2026.

## FAQ

**Is there a free keyword suggestion tool with an API?** Yes: this tool returns autocomplete suggestions through the Apify API, with no actor fee.

**Can I export Google autocomplete keywords to CSV?** Yes, every run produces a dataset downloadable as CSV, Excel or JSON.

**Does it give search volume?** No. It returns the suggestions only; add a volume source if you need numbers.

**Can I get YouTube or Amazon suggestions?** Yes, choose them in the sources list.

**Can I get keywords in French, German or Spanish?** Yes, set the country and the language.

[Open the Free Keyword Suggestions Tool on Apify](https://apify.com/euroscrape/keyword-suggestions-free)
