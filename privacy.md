---
title: Privacy policy
description: What the EuroScrape MCP server and the EuroScrape Actors do with your data.
---
# Privacy policy

Last updated: 16 November 2026. This page covers the [EuroScrape MCP server](https://github.com/EuroScrape-eu/euroscrape-mcp) and the [EuroScrape Actors](https://apify.com/euroscrape) on Apify.

## Data collection

The MCP server runs on your own computer. EuroScrape collects nothing through it: no analytics, no telemetry, no account, no cookies. This website (euroscrape.com) is hosted on Cloudflare and sets no cookies. It counts page views and clicks on outgoing links in an aggregate, cookie-free way: for each view it keeps the page, the referring site (domain only), the country, the device type (mobile or desktop) and a daily visitor fingerprint computed from a random salt that is deleted after two days, so a visitor cannot be recognised from one day to the next. IP addresses are never stored. These counts are used only to see which pages are read.

## Usage and storage

When your AI assistant calls a tool, the server sends the tool's arguments to the Apify API (`https://api.apify.com`) with your Apify API token, so that the Actor runs on your own Apify account, and it returns the results to your MCP client. The token is read from your configuration and sent only to Apify. The server writes nothing to disk.

The inputs and results of a run are stored in your Apify account, under your control.

## Third-party sharing

Your requests go to Apify, which runs the Actors and bills you: see [Apify's privacy policy](https://apify.com/privacy-policy). The Actors read the public sources named on each Actor page (official registers, open data portals, public web pages). Nothing is sent to anyone else.

As the publisher of the Actors, EuroScrape sees only aggregate statistics provided by Apify (number of runs and users, success rate). It does not see your inputs, your results or your logs, unless you choose to share a run with the developer in Apify Console.

## Data retention

EuroScrape retains none of your data. Runs and datasets in your Apify account are kept for the retention period of your Apify plan, and you can delete them at any time in Apify Console.

## Personal data in public sources (GDPR)

Some Actors return information about people as it appears in official or public sources: for example the names and roles of company directors published in the French company registers (INSEE Sirene, RNE), or the contact details a business shows on its own website. EuroScrape does not build or keep a database of people. Each run reads the source at that moment and writes the results only to the Apify account of the person who started it. EuroScrape keeps no copy.

Whoever runs an Actor decides what to do with its results and is responsible for that use under the GDPR and local law: a lawful basis (often legitimate interest for business-to-business prospecting), informing the people concerned, and honouring objections. Data from a person who has asked an official register to keep their details private (for example the INSEE "diffusion partielle" status) is not published by that register, so the Actors do not return it either.

If you are named in a result and want it gone, the lasting fix is at the source: the register or website that publishes it. You can also write to euroscrape@proton.me: we will tell you which source the Actor reads and, on request, filter your name out of future results.

## Terms of use and copyright

The Actors' code, the texts of this website and of the Actor pages, and the method notes are © EuroScrape, all rights reserved; copying them to publish a competing product or page is not allowed. The figures in our guides and reports can be quoted freely with the source "EuroScrape" and a link. Links from this website to apify.com carry EuroScrape's Apify affiliate code (`fpr=53ztcw`): if you later subscribe to a paid Apify plan, Apify may pay EuroScrape a commission, at no cost to you; prices are the same with or without it. The data returned by the Actors stays under the licence of its source (for example the Licence Ouverte 2.0 for French open data), which usually requires naming that source.

## Security

- The website is served over HTTPS only: plain `http://` and `www.` addresses redirect to `https://euroscrape.com`, with HSTS.
- No third-party scripts, trackers or fonts: everything, fonts included, is served from euroscrape.com, and a strict Content Security Policy lets only the site's own scripts run.
- The free tools query public sources (official French and EU registers) straight from your browser: what you type is not sent to EuroScrape. The one exception is the bulk VAT checker, whose numbers go through euroscrape.com to the EU's VIES service, because VIES does not answer browsers directly; they are not stored, and VIES answers are cached for 12 hours at the edge.
- To report a vulnerability, write to euroscrape@proton.me (also in [/.well-known/security.txt](/.well-known/security.txt)).

## Contact

Questions about this policy: write to euroscrape@proton.me or open an issue at [github.com/EuroScrape-eu/euroscrape-mcp/issues](https://github.com/EuroScrape-eu/euroscrape-mcp/issues).
