# Free Keyword Suggestions Tool: Autocomplete to JSON

Google, YouTube, Amazon and Bing autocomplete suggestions for any seed keyword, country and language. Three real rows shown.

**Run it on Apify:** [apify.com/euroscrape/keyword-suggestions-free](https://apify.com/euroscrape/keyword-suggestions-free) (full documentation, free, no subscription).

## Use it as an API

Get your token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations), then:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~keyword-suggestions-free/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
```

## Use it from an AI agent (MCP)

```
https://mcp.apify.com?tools=euroscrape/keyword-suggestions-free
```

## Input

[`input.json`](input.json), ready to paste in Apify Console or to send to the API:

```json
{
  "keywords": [
    "electric bike"
  ],
  "sources": [
    "google"
  ],
  "country": "US"
}
```

## Output

Real results from a test run on 10 November 2026 ([`output-sample.json`](output-sample.json)):

```json
[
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
  },
  {
    "keyword": "electric bike for adults",
    "seed": "electric bike",
    "typed": "electric bike",
    "source": "google",
    "modifier": null,
    "position": 2,
    "level": 0,
    "words": 4,
    "isQuestion": false,
    "country": "US",
    "language": "en"
  },
  {
    "keyword": "electric bikes lyon",
    "seed": "electric bike",
    "typed": "electric bike",
    "source": "google",
    "modifier": null,
    "position": 3,
    "level": 0,
    "words": 3,
    "isQuestion": false,
    "country": "US",
    "language": "en"
  }
]
```
