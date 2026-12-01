---
lang: en
title: Website Technology Lookup: Tech Stack API & Bulk Checker
description: Look up the tech stack of any website: CMS, e-commerce, 280+ technologies, plus company contacts. Pay per website, unreachable sites are free.
---
# Website technology lookup: find the tech stack of any website, one by one or in bulk

You want to know what a website is built with: WordPress or Shopify, which page builder, which analytics, whether it still runs an old PHP version. For one site, a browser extension answers in a second. For 500 sites, or for a pipeline that needs the answer as data, you need something else. This page covers the realistic ways to do a **website technology lookup** and shows where the [Tech Stack Detector](https://apify.com/euroscrape/website-intelligence) fits. It is an unofficial tool that runs on Apify.

## What a technology lookup should tell you

At minimum: the CMS (WordPress, Shopify, Wix, Joomla), the e-commerce platform (WooCommerce, PrestaShop, Magento), the page builder, the web server, JavaScript libraries and their versions, analytics and advertising trackers, and the cookie consent tool. For sales or agency work you also want signals: no analytics installed, no mobile viewport, an expired SSL certificate, an outdated CMS or PHP version, no HTTPS. Together they say whether a business needs a new site.

## Technology checker, platform checker, technology identifier: the same question

People ask it in several ways: check the technologies of a website, identify its tech stack, find which platform or type of site it is. The answer comes in layers:

- **Type of site**: an online shop (an e-commerce platform such as WooCommerce, PrestaShop or Magento is found) or not.
- **Platform**: the CMS or site builder, for example WordPress or Wix.
- **Everything else**: web server, JavaScript libraries, analytics, cookie consent tool.

In the real result further down, `platformSummary` answers the platform question in one field ("WordPress + WooCommerce + Divi") and `technologyNames` lists the rest.

## The options

- **Browser extensions.** Fast and free for one page at a time. They do not export a list of 1,000 sites.
- **Online lookup tools.** Paste a domain, read the result. Fine for occasional checks; look at the daily limit and whether an API exists.
- **Large technographics databases.** They sell lists of sites per technology, usually on annual contracts. Right for market-sizing, expensive for a one-off job.
- **Your own script.** Fetch the HTML and headers, match signatures. It works until you need hundreds of signatures, redirects, timeouts and clean output.
- **An Apify Actor.** You give it websites or a Google search ("plumber Lyon"), it returns one row per site as JSON, CSV or through an API. That is what this tool does.

## What the Actor does

Give it a list of websites, or a search query and a country: it then reads the Google results and analyses each site found.

- **Technologies**: 280+ detected, each with its category (CMS, e-commerce, page builder, analytics, server, consent) and the evidence (HTML, header).
- **Audit**: HTTPS, status code, response time, mobile viewport, title and meta description, SSL expiry date, CMS and PHP version against the latest known.
- **Sales signals and score**: an `opportunityScore` with readable reasons, such as "No analytics detected".
- **Company identity and contacts**: read from the legal notice (Impressum, mentions légales): company name, VAT ID, address, e-mail, phone.

Websites that cannot be reached are not charged.

## A real result

Run on 29 September 2026 on a German garage website (fields shortened):

```json
{
  "url": "https://ubiagarage.de/",
  "cms": "WordPress",
  "ecommercePlatform": "WooCommerce",
  "platformSummary": "WordPress + WooCommerce + Divi",
  "technologyNames": ["WordPress", "WooCommerce", "Divi", "Gutenberg blocks", "Usercentrics", "Nginx", "jQuery"],
  "opportunityScore": 7,
  "salesSignals": [{"code": "no_analytics", "severity": 1, "label": "No analytics detected: they cannot measure their marketing."}],
  "audit": {"https": true, "statusCode": 200, "responseTimeMs": 686, "mobileViewport": true, "sslDaysLeft": 86},
  "country": "DE",
  "primaryEmail": "info@ubia-garage.de",
  "scrapedAt": "2026-09-29T18:58:11.797Z"
}
```

Results are from that date; websites change. The complete record is in the [full example](/examples/website-intelligence).

## How to look up technologies in three steps

1. Open the [Tech Stack Detector](https://apify.com/euroscrape/website-intelligence) on Apify (a free account is enough).
2. Paste the websites, or enter a search query and a country.
3. Run it and download CSV, Excel or JSON, or call it from your code through the Apify API.

```json
{
  "searchQueries": ["plombier Lyon"],
  "searchCountry": "fr",
  "resultsPerQuery": 20
}
```

Related guides: [find businesses without a website](/guides/businesses-without-website-list), [extract Impressum data from German websites](/guides/impressum-daten-extrahieren) and [check thousands of URLs for broken links](/guides/bulk-url-status-checker).

## Price

Pay per result: $0.003 per run start and $0.004 per website analysed (a Google results page of 10 sites is $0.004). Unreachable websites are free. Volume discounts apply on higher Apify plans. 100 websites cost about $0.40 plus the start fee.

## FAQ

**Can I look up the technology of a website through an API?**
Yes. Run the Actor through the Apify API with a list of websites and read the dataset as JSON.

**Can it find all websites using Shopify or WordPress?**
It analyses the sites you give it or those a Google search returns, for example a trade in a city, and tells which use which platform. It is not an index of the whole web.

**How accurate is the detection?**
It reads the HTML and HTTP headers, like most detectors. A technology only visible after a login or fully hidden behind a proxy is not seen.

**Does it find contact details?**
When the site has a legal notice, yes: company name, VAT ID, address, e-mail and phone are extracted from it.

**Is there a free way to check one site?**
Yes, browser extensions do that. The Actor is for lists and for data you want to use in a spreadsheet or a pipeline.

[Run the Tech Stack Detector on Apify](https://apify.com/euroscrape/website-intelligence)
