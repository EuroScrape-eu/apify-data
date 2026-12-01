---
lang: en
ref: oertliche-guide
title: "German Businesses Without a Website: Das Örtliche Data"
description: >-
  One local business in three lists no website in Das Örtliche: 53% of hairdressers in Cologne, 17% of dentists in Munich. Measured on 900 listings on 30 November 2026, with how to export the leads.
---
# German businesses without a website: what Das Örtliche shows

**Das Örtliche** is the German phone book and local business directory: tradespeople, practices, shops and firms, each with a phone number, an address and, when the business gave one, a website. A listing with no website is the classic lead for web designers, local SEO agencies and site builders.

We read the first 75 listings for four trades in Berlin, Munich and Cologne on 30 November 2026, opening each listing for its website: **900 businesses, 300 of them (33%) with no website listed**.

## Share of listings with no website

| Trade | Berlin | Munich | Cologne |
|---|---|---|---|
| Hairdressers (Friseur) | 40% | 35% | 53% |
| Electricians (Elektriker) | 31% | 31% | 39% |
| Tax advisers (Steuerberater) | 25% | 25% | 47% |
| Dentists (Zahnarzt) | 21% | 17% | 36% |

By city: **Cologne 44%** (131 of 300 listings), Berlin 29% (88), Munich 27% (81).

- **Hairdressers** are the least online of the four trades in every city.
- **Dentists in Munich** are the most online: 83% list a website.
- **Cologne** stands out: for every trade, its share without a website is the highest of the three cities.

## A missing website is a lead to check, not a proof

Das Örtliche shows the website the business declared. Some businesses do have a site and never added it to their listing, and some listed sites no longer work. Before you call, check the name quickly on a search engine, or check the domain: that is what turns a directory gap into a real prospect.

## What each listing gives

Business name, trade, street, postcode, city and federal state, coordinates, phone, website, opening hours, accepted payment methods, rating and number of reviews when the directory has them, and the link to the listing. As an option, the e-mail addresses published on the business's own website (home, Impressum or contact page).

## How to get the leads

- The [Das Örtliche Scraper Actor on Apify](https://apify.com/euroscrape/dasoertliche-scraper?fpr=53ztcw) takes any trades and German cities or districts; turn on `onlyWithoutWebsite` to keep only the businesses with no website (the others are not charged). Scheduled with a monitor name, it returns only the businesses new since the last run. $1 per 1,000 businesses plus $0.003 per run; e-mails found on websites are charged $0.004 each, only when one is found; the first 50 businesses are free once per Apify account.
- For any country, the [Google Maps No Website Leads](https://apify.com/euroscrape/google-maps-no-website-leads?fpr=53ztcw) Actor checks businesses listed on Google Maps without a website and writes an opening line in German, French, Spanish, Italian, Dutch, Portuguese or English.

Example input, hairdressers and electricians in Cologne without a website:

```json
{ "categories": ["Friseur", "Elektriker"], "locations": ["Köln"], "maxItemsPerSearch": 200, "onlyWithoutWebsite": true }
```

See also [the best tool to find businesses without a website](/guides/best-tool-businesses-without-website) and [new businesses without a website](/guides/new-businesses-without-website).

## FAQ

**Is it legal to contact these businesses?**
B2B prospecting in Germany is regulated (UWG): unsolicited advertising e-mails generally need prior consent, even between businesses, and cold calls to businesses need at least presumed consent. Use the data to qualify and plan, and follow the rules for each channel.

**Does it include private persons?**
The directory also lists private entries; the Actor searches business categories. Many small businesses carry the owner's name, so handle the data under the GDPR.

**How fresh is it?**
Each run reads the live directory.

*Figures read on 30 November 2026 from the first 75 listings returned for each trade and city on dasoertliche.de, each listing opened for its website. Not affiliated with Das Örtliche.*

<sub>Links to apify.com carry EuroScrape's Apify affiliate code: if you take a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you.</sub>
