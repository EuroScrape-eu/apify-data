# EuroScrape: ready-to-use data scrapers (Apify Actors)

[![Apify Store](https://img.shields.io/badge/Apify_Store-62_actors-0d9488)](https://apify.com/euroscrape) [![Articles](https://img.shields.io/badge/Articles-31_articles-0d9488)](#-articles--guides) [![Pay per event](https://img.shields.io/badge/Pricing-pay_per_result-0d9488)](https://apify.com/euroscrape)

![Fare calendars from real Google Flights data](assets/demo-google-flights-prices.gif)

Cloud scrapers for hotel and flight prices, public tenders, second-hand marketplaces, app reviews, company data and website technologies. No code and no servers needed: run them on [Apify](https://apify.com/euroscrape), schedule them, get alerts, and pay only per result.

This repository holds **input templates and real sample outputs** for each Actor, plus code snippets to run them from your own scripts. (The Actors' source code is not public.)

## 📦 Actors

| Actor | What you get | Price | Try it |
|---|---|---|---|
| [Google Hotels Scraper (Google Travel): Prices on Booking Sites](https://apify.com/euroscrape/google-hotels-prices) | Unofficial Google Hotels API and hotel price tracker: hotel prices for any destination and dates, the price on every booking site (official website, Booking.com, Expedia…), rate parity, price calendars, price-drop alerts | $0.002 per hotel and date, +$0.003 with all booking sites | [▶ example](https://apify.com/euroscrape/google-hotels-prices/examples/hotel-price-on-every-booking-site) |
| [Ryanair Low Fare Finder: Cheapest Days, Anywhere & Alerts](https://apify.com/euroscrape/ryanair-low-fares) | Unofficial Ryanair API: Ryanair prices and fare calendars (cheapest price per day, months ahead), every destination under your price cap from any airport, alerts on drops and new deals | $0.0005 per fare | [▶ example](https://apify.com/euroscrape/ryanair-low-fares/examples/fly-under-30-euros-from-paris-beauvais) |
| [Google Flights Scraper: Cheapest Dates, Prices & Price History](https://apify.com/euroscrape/google-flights-prices) | Unofficial Google Flights API and flight price tracker: flight prices for any route and dates, cheapest day to fly, price calendar, typical price range, price history, CO2, round trips, price-drop alerts | $0.003 per flight | [▶ example](https://apify.com/euroscrape/google-flights-prices/examples/cheapest-day-to-fly-berlin-alicante) |
| [EU Electricity Prices API: Day-Ahead Power Prices & Cheap Hours](https://apify.com/euroscrape/eu-electricity-prices) | Electricity prices API (energy prices, power prices): hourly day-ahead spot prices for 15 European bidding zones: tomorrow's prices, the cheapest window of the length you need (1-12 h), negative-price alerts, years of history | $0.0002 per hour row | [▶ example](https://apify.com/euroscrape/eu-electricity-prices/examples/cheapest-electricity-hours-france) |
| [EU Public Tenders Scraper: TED, BOAMP, Awards & Tender Alerts](https://apify.com/euroscrape/eu-public-tenders) | Public procurement API (TED API, BOAMP API): open tenders and contract awards from all of Europe (TED) and France (BOAMP, DECP): deadlines, values in €, buyers, winners per lot, bids received | $0.003 per tender, $0.005 per award | [▶ example](https://apify.com/euroscrape/eu-public-tenders/examples/daily-alerts-eu-software-tenders) |
| [Vinted Scraper & Vinted API: 26 Countries, Deals & Alerts](https://apify.com/euroscrape/vinted-scraper) | Unofficial Vinted API: search Vinted in 26 countries: prices with buyer fees, brand, size, condition, seller ratings, cheapest-country summary, alerts on new listings and price drops | $0.001 per item | [▶ example](https://apify.com/euroscrape/vinted-scraper/examples/vinted-new-listing-alerts-nike-fr) |
| [EU Second-Hand Marketplaces Scraper: Vinted, OLX & More](https://apify.com/euroscrape/eu-marketplace-deals) | Second-hand API: one search for used items on the top second-hand marketplace of 18 European countries: prices in €, deal score, cheapest country, resale margin | $0.001 per listing | [▶ example](https://apify.com/euroscrape/eu-marketplace-deals/examples/compare-iphone-prices-across-18-countries) |
| [Website Technology Stack Detector: Tech Stack API, CMS & Leads](https://apify.com/euroscrape/website-intelligence) | Technology detection API and tech stack API: technologies of any website (CMS detection, e-commerce, analytics…), company identity from the legal notice, contacts and sales signals | $0.004 per website | [▶ example](https://apify.com/euroscrape/website-intelligence/examples/tech-stack-and-sales-signals-of-a-website) |
| [EU VAT Number Validator (VIES): Bulk Check, Proof & Alerts](https://apify.com/euroscrape/vat-validator) | VAT validation API: bulk VAT validation against the EU's official VIES registry: company names, official consultation proof for tax audits, alerts when a customer's number becomes invalid | $0.002 per check | [▶ example](https://apify.com/euroscrape/vat-validator/examples/check-eu-vat-numbers-in-bulk) |
| [Impressum & Legal Notice Scraper: VAT, Registry, Contacts](https://apify.com/euroscrape/company-identity) | Impressum API and imprint scraper: the website owner behind any European website — legal entity name, registry numbers and VAT IDs, checked against official registries | $0.004 per website | [▶ example](https://apify.com/euroscrape/company-identity/examples/legal-identity-behind-any-eu-website) |
| [France Fuel Prices: Gas Station Prices, Diesel Prices & Alerts](https://apify.com/euroscrape/france-fuel-prices) | Fuel prices API (gas prices, petrol prices): official live prices of all ~10,000 French stations: cheapest Diesel, SP95/98, E10, E85, LPG around any point, with distances, medians, local spread and price-drop alerts | $0.001 per station | [▶ example](https://apify.com/euroscrape/france-fuel-prices/examples/cheapest-diesel-around-lyon) |
| [France Real Estate Sold Prices (DVF): €/m², Sales & Trends](https://apify.com/euroscrape/france-property-prices) | DVF API and house prices API: every sale registered by the French State (real estate transactions): real prices, €/m², surfaces, addresses, GPS, **the energy rating (DPE) of the home sold and an indicative rental yield**, median prices per city and per energy class, yields ranked by commune, alerts on new sales | $0.0005 per sale | [▶ example](https://apify.com/euroscrape/france-property-prices/examples/apartments-sold-in-grenoble-real-prices) |
| [France Energy Ratings (DPE): Homes, Energy Certificates, Sieves](https://apify.com/euroscrape/france-energy-ratings) | DPE API (EPC API): official ADEME energy performance certificates of French homes: energy and CO2 class, address, GPS, consumption, estimated yearly bill, insulation quality, F/G share per city, alerts on new certificates | $0.001 per certificate | [▶ example](https://apify.com/euroscrape/france-energy-ratings/examples/energy-sieves-f-g-homes-in-paris) |
| [France Building Permits (Sitadel): Projects, Builders & Alerts](https://apify.com/euroscrape/france-building-permits) | Building permits API (construction permits, planning permission): official register of French building permits: new housing programmes, commercial and industrial buildings, with the developer (name, SIREN), address of the works, dwellings, floor area and status; alerts on new permits and when works start | $0.003 per permit | [▶ example](https://apify.com/euroscrape/france-building-permits/examples/new-housing-programmes-around-lyon) |
| [Trusted Shops Scraper: Shop Leads, Ratings, Reviews & Alerts](https://apify.com/euroscrape/trusted-shops-scraper) | Trusted Shops API: online shops of 11 European markets by keyword and size: legal entity, address, email, phone, register number, rating and 12-month review volume; customer reviews with the shop's replies; alerts on new negative reviews | $0.002 per shop, +$0.004 with company profile, $0.0006 per review | [▶ example](https://apify.com/euroscrape/trusted-shops-scraper/examples/german-bike-shops-with-5000-reviews) |
| [French Companies Scraper: SIRENE Leads, Directors & Emails](https://apify.com/euroscrape/france-companies) | French companies API (SIRENE API, SIRET API): every French company by activity, area and size, with finances and optionally a verified website, emails and phones | $0.004 per company | [▶ example](https://apify.com/euroscrape/france-companies/examples/french-plumbing-companies-with-contacts) |
| [UK Companies House API & Scraper: UK Company Data & B2B Leads](https://apify.com/euroscrape/uk-companies) | Unofficial Companies House API: UK companies by SIC code and location, with officers and optionally website, emails and phones | $0.004 per company | [▶ example](https://apify.com/euroscrape/uk-companies/examples/new-london-software-companies-with-officers) |
| [No-Website Leads: New Businesses Without a Website (US, UK, FR)](https://apify.com/euroscrape/no-website-leads) | No-website leads API: newly registered companies with no website yet, from the official registers of the UK, France and five US states (Texas, New York, Colorado, Connecticut, Oregon): name, activity, registered office, registration date, and for each company whether a domain at its name exists, when it was created and what answers there (web design leads, daily feed) | $0.005 per lead | [▶ example](https://apify.com/euroscrape/no-website-leads/examples/new-companies-that-just-bought-their-domain) |
| [App Store Reviews Scraper + Google Play Reviews (All Countries)](https://apify.com/euroscrape/app-reviews) | App Store reviews API and Google Play reviews API: mobile app reviews from both stores in 58 countries: rating, text, version, developer reply, summary by version and country, alerts on new negative reviews | $0.0001 per review | [▶ example](https://apify.com/euroscrape/app-reviews/examples/track-negative-app-reviews-spotify) |
| [Kleinanzeigen Scraper & Kleinanzeigen API: Deals & Alerts](https://apify.com/euroscrape/kleinanzeigen-scraper) | Unofficial Kleinanzeigen API: German classifieds with a deal score vs. market price, view counts and instant alerts | $0.002 per ad | [▶ example](https://apify.com/euroscrape/kleinanzeigen-scraper/examples/instant-alerts-new-kleinanzeigen-ads) |

<!-- robots:debut -->
### 42 more Actors

| Actor | What you get | Price |
|---|---|---|
| [US New Business Leads: New LLC & Company Filings by State](https://apify.com/euroscrape/us-new-companies) | Every new US company the week it is filed, from official registers (New York, Colorado, Connecticut, Oregon, Pennsylvania, Texas, Washington DC) and city business licences (Chicago, Seattle, Los Angeles, San Francisco): name, legal form, filing date, address. | $3 per 1,000 new companies |
| [Company Verification API: Bulk KYB Check, UK & France](https://apify.com/euroscrape/company-verification) | Paste company names, SIREN, SIRET, VAT or Companies House numbers: does each company exist in the French or UK register, is it active, does the number match the name. | $4 per 1,000 companies |
| [French Associations: New, Changed & Dissolved (JOAFE)](https://apify.com/euroscrape/french-associations) | Extract notices from the official Journal officiel des associations et fondations d'entreprise (JOAFE): every new French association, name or purpose change, dissolution and suspension, with its RNA number, declared purpose, activity domain, seat address… | $3 per 1,000 French association notices |
| [Google Maps No Website Leads: Businesses With No Website $3/1k](https://apify.com/euroscrape/google-maps-no-website-leads) | Find local businesses on Google Maps that have no website of their own, checked twice, and know which registered company is behind each one. | $3 per 1,000 no-website leads |
| [Australia Companies: New Businesses (ASIC Register), ACN & ABN](https://apify.com/euroscrape/australia-companies) | Get every company newly registered in Australia, straight from the official ASIC Company Dataset that the Australian Securities and Investments Commission publishes every week on data.gov.au (CC BY). | $3 per 1,000 companies |
| [AutoScout24 API, Car Arbitrage: Used Cars Europe & Dealer Stock](https://apify.com/euroscrape/autoscout24-scraper) | Search AutoScout24 in Germany, France, Italy, Spain, the Netherlands, Belgium, Austria and Luxembourg in one run, and know which cars are priced under the market. | $0.8 per 1,000 car listings |
| [Bien'ici Scraper: France Property, DPE & Price Drops / $1/1K](https://apify.com/euroscrape/bienici-scraper) | Type a French city, district or postcode: get the Bien'ici listings for sale or rent with their DPE energy class and price per m², as a clean table ready for CSV or Excel. | $1 per 1,000 listings |
| [Blocket Scraper: Sweden Marketplace Data / $1/1K](https://apify.com/euroscrape/blocket-scraper) | Type what you are looking for: get every matching Blocket listing with its price, plus the median price of the search. | $1 per 1,000 listings |
| [BOAMP Scraper: French Public Tenders (Appels d'offres)](https://apify.com/euroscrape/boamp-scraper) | Search the BOAMP, the official French bulletin of public procurement, and get one clean row per tender: subject, buyer, bid deadline, estimated value, lots, CPV category, procedure and a link to the tender documents. | $3 per 1,000 French public tenders |
| [BODACC Scraper: French Company Notices (Official Journal)](https://apify.com/euroscrape/bodacc-scraper) | Search the BODACC, the official French journal of commercial announcements, and get one clean row per notice: new company registrations, business sales, insolvency proceedings, modifications, deregistrations and annual accounts filings. | $3 per 1,000 BODACC notices |
| [Booking API & Booking.com Scraper: Hotel Price Monitoring](https://apify.com/euroscrape/booking-prices) | Every hotel of a city for your dates, as rows: price per night and total, guest score and number of reviews, stars, free cancellation, breakfast, distance to the centre, deals. | $2 per 1,000 hotel prices |
| [Check URLs & Broken Link Checker: Bulk URL Status (Free)](https://apify.com/euroscrape/bulk-url-checker-free) | Free bulk URL checker: get the HTTP status code, the full redirect chain, the final URL, the response time and the main SEO tags of up to 100,000 URLs in one run. | Free |
| [DBA.dk Scraper: Denmark Marketplace Data / $1/1K](https://apify.com/euroscrape/dba-dk-scraper) | Type what you are looking for: get every matching DBA listing with its price, plus the median price of the search. | $1 per 1,000 listings |
| [Eventbrite API: Events Near Me, Prices, Event Organizer Leads](https://apify.com/euroscrape/eventbrite-scraper) | Get Eventbrite events as clean data for any city or online (events near me: just type your city): date, venue, ticket prices, sold-out status and the organizer with its website and followers. | $0.5 per 1,000 events or organizers |
| [FINESS Scraper: French Health & Social Establishments](https://apify.com/euroscrape/finess-scraper) | Get the FINESS register, the official national file of French health, medico-social and social establishments, as one clean row per establishment: name, category, address, SIRET, phone, funding mode, opening date and GPS position. | $3 per 1,000 French health or social establishments |
| [FINN.no Scraper: Norway Marketplace Data / $1/1K](https://apify.com/euroscrape/finn-no-scraper) | Type what you are looking for: get every matching FINN.no listing with its price, plus the median price of the search. | $1 per 1,000 listings |
| [Form D Scraper: Regulation D, Venture Capital Deals, Startups](https://apify.com/euroscrape/us-startup-funding) | Get every private fundraising declared in the United States, straight from SEC EDGAR Form D filings: the notice a company must file within 15 days of its first sale when it raises money under Regulation D (seed rounds, Series A, convertible notes,… | $4 per 1,000 Form D filings |
| [France Classified Hotels & Campsites (Atout France)](https://apify.com/euroscrape/france-classified-accommodation) | Extract the official French register of star-rated tourist accommodation published by Atout France: hotels, campsites, tourist residences, holiday villages, collective hostels and leisure parks, with their star rating, classification date, address, website… | $3 per 1,000 classified accommodations |
| [France Food Hygiene Inspections (Alim'confiance)](https://apify.com/euroscrape/france-food-hygiene) | Get the official results of French food hygiene inspections: restaurants, bakeries, butchers, food shops, canteens, farm producers and food plants. | $3 per 1,000 inspection results |
| [France ICPE Installations: Seveso, Quarries, Farms, Inspections](https://apify.com/euroscrape/france-icpe-installations) | Extract France's classified installations (ICPE) from the official Géorisques database: factories, Seveso sites, wind farms, quarries, livestock farms and waste sites, with their regime, SIRET, GPS position, latest published inspection report and regulated… | $3 per 1,000 French ICPE installations |
| [France Organic Operators Directory (Agence Bio)](https://apify.com/euroscrape/france-organic-operators) | Search the official French directory of organic businesses: farms, processors, distributors, importers and exporters. | $3 per 1,000 organic operators |
| [France RGE & Qualiopi Scraper: Certified Company Leads](https://apify.com/euroscrape/france-certified-companies) | The official French lists of certified companies in one Actor: RGE energy-renovation contractors and Qualiopi training providers. | $3 per 1,000 RGE companies |
| [France Schools Directory](https://apify.com/euroscrape/france-schools-directory) | Get the official directory of French schools: primary schools, middle schools (collèges) and high schools (lycées), public and private. | $3 per 1,000 school results |
| [Free Google Trends Scraper & Google Trends Dataset API](https://apify.com/euroscrape/google-trends-free) | Free Google Trends API: get interest over time, interest by region, related queries and related topics for any keyword, country and period, plus today's trending searches in any country. | Free |
| [Free Keyword List & Suggestions CSV: YouTube, Amazon, Google](https://apify.com/euroscrape/keyword-suggestions-free) | Free keyword research tool: get the autocomplete suggestions of Google, YouTube, TikTok, Amazon, Bing, DuckDuckGo, the App Store and Google Play for any keyword, country and language, expanded A–Z, with questions and prepositions. | Free |
| [French Company Signals: New Companies, Insolvencies, Contracts](https://apify.com/euroscrape/france-company-signals) | Every week, the French companies that just moved: newly registered companies, companies entering insolvency proceedings, and companies that just won a public contract. | $5 per 1,000 signals |
| [IRVE Charging Stations: EV Chargers in France](https://apify.com/euroscrape/irve-charging-stations) | Get the official French national file of electric vehicle charging points (IRVE) as one clean row per charging point: operator, address, GPS position, power in kW, plug types, access, opening hours, payment and pricing link. | $3 per 1,000 EV charging points |
| [jobs.ch Scraper: Swiss Jobs & Hiring Companies / $1/1K](https://apify.com/euroscrape/jobs-ch-scraper) | Type a job title or a skill and a Swiss location: get every matching jobs.ch offer as a clean table, ready for CSV or Excel. | $1 per 1,000 job offers |
| [Marktplaats Scraper & API: 2dehands Listings, Bids & Alerts](https://apify.com/euroscrape/marktplaats-scraper) | Get Marktplaats listings (Netherlands) and 2dehands / 2ememain listings (Belgium) as clean data, with the bids, views and deal score of every listing, and alerts on new listings and price drops. | $0.2 per 1,000 listings |
| [Otodom Scraper: Poland Real Estate & Price Drops / $1/1K](https://apify.com/euroscrape/otodom-scraper) | Pick a Polish city, sale or rent, and a property type: get every Otodom listing as a clean table, ready for CSV or Excel. | $1 per 1,000 listings |
| [RappelConso Scraper: French Product Recalls](https://apify.com/euroscrape/rappelconso-scraper) | Get the official French RappelConso file, the national register of consumer product recalls run by the DGCCRF, as one clean row per recall: product, brand, barcodes (GTIN) and lots, reason, health risks, distributors, what consumers must do, and the link… | $3 per 1,000 French product recalls |
| [Reed.co.uk Jobs Scraper: UK Jobs with Salaries / $1/1K](https://apify.com/euroscrape/reed-jobs-scraper) | Type a job title and a UK town: get every matching reed.co.uk offer with its salary, as a clean table ready for CSV or Excel. | $1 per 1,000 job offers |
| [RSS Feed Reader (Free): Read Any Feed or Find a Site's Feed](https://apify.com/euroscrape/rss-feed-reader-free) | Free RSS feed reader: read any RSS, Atom or JSON feed, or just give a website address and its feed is found for you. | Free |
| [Spain New Companies Scraper: BORME, Nuevas Empresas & Directors](https://apify.com/euroscrape/spain-companies) | Get the companies newly registered in Spain every weekday, straight from the BORME (*Boletín Oficial del Registro Mercantil*), the official gazette of the Spanish Mercantile Registry published by the BOE. | $4 per 1,000 companies |
| [Subito API, Subito Auto & Immobili: Italy Classifieds, Alerts](https://apify.com/euroscrape/subito-scraper) | Get Subito.it listings (Italy classifieds) from all of Italy as clean data: items for sale, cars with their specs, homes for sale or rent with their price per m², and alerts on new listings and price drops. | $0.2 per 1,000 listings |
| [Switzerland New Companies Scraper: Swiss B2B Leads (SOGC)](https://apify.com/euroscrape/switzerland-companies) | Get every company newly registered in Switzerland, straight from the Swiss Official Gazette of Commerce (SOGC in English, *SHAB* in German, *FOSC* in French, *FUSC* in Italian): the official daily publication of the cantonal commercial registers. | $4 per 1,000 companies |
| [Tori.fi Scraper: Finland Marketplace Data / $1/1K](https://apify.com/euroscrape/tori-fi-scraper) | Type what you are looking for: get every matching Tori listing with its price, plus the median price of the search. | $1 per 1,000 listings |
| [UK Sold Prices: Land Registry Price Paid Data, House Prices API](https://apify.com/euroscrape/uk-sold-prices) | Get every house sale registered in England and Wales, straight from HM Land Registry Price Paid Data: the official record of residential sales since 1995. | $0.5 per 1,000 sales |
| [US Building Permits: New Construction Permits, NYC, Chicago, LA](https://apify.com/euroscrape/us-building-permits) | Get the building permits issued in six of the largest US cities, straight from each city's official open-data portal, in one format: permit number, category (new building, alteration, demolition, electrical, plumbing, mechanical, sign…), the city's own… | $2 per 1,000 building permits |
| [US Federal Contracts: USAspending Awards, SAM.gov Opportunities](https://apify.com/euroscrape/us-federal-contracts) | Federal contract awards, grants and loans from USAspending.gov, and open opportunities from SAM.gov, as clean rows. | $2 per 1,000 federal awards |
| [Wallapop API & Listings Monitor: Price Alerts, Wallapop Italy](https://apify.com/euroscrape/wallapop-scraper) | Get Wallapop listings from Spain, Italy and Portugal as clean data, with the deal score of every price and alerts on new listings and price drops. | $0.2 per 1,000 listings |
| [willhaben Alerts & API: Cars, Real Estate, Marktplatz (Austria)](https://apify.com/euroscrape/willhaben-scraper) | Get willhaben.at listings as clean data: the marketplace, used cars and motorbikes, flats and houses for rent or sale, with price per m², deal scores and alerts on new listings and price drops. | $0.2 per 1,000 listings |
<!-- robots:fin -->

Most Actors also charge $0.003 per run start ($0.005 for Google Flights, nothing for Company Verification and the free Actors). Apify subscribers get 10–30% off.

## 🚀 Run an Actor from your code

Get your API token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations).

**curl**
```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~google-hotels-prices/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @examples/google-hotels-prices/input.json
```

**Python** (`pip install apify-client`)
```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("euroscrape/eu-public-tenders").call(run_input={
    "keywords": ["software"],
    "countries": ["DE", "FR", "PL"],
    "publishedWithinDays": 7,
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item.get("title"), item.get("deadline"), item.get("url"))
```

**JavaScript** (`npm install apify-client`)
```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('euroscrape/eu-marketplace-deals').call({ searchQueries: ['nintendo switch oled'] });
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items.filter((x) => x.type === 'listing').slice(0, 5));
```

<!-- agents:debut -->
## 🤖 Use with AI agents (MCP)

Every Actor here works as a tool for Claude, Cursor, VS Code and any MCP client, through Apify's hosted MCP server. Add one URL to your client and the Actors you list become callable tools:

```json
{
  "mcpServers": {
    "euroscrape": {
      "url": "https://mcp.apify.com?tools=euroscrape/france-companies,euroscrape/vat-validator",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

No token in a file? Open [mcp.apify.com](https://mcp.apify.com) and connect your client with OAuth instead.

Step-by-step setup for Claude, ChatGPT, Cursor and VS Code, with one-click install links: [AI agents guide](guides/euroscrape-mcp-claude-chatgpt-cursor.md).

Ready-made sets, one server URL per need:

| For | Server URL |
|---|---|
| Travel prices | `https://mcp.apify.com?tools=euroscrape/google-flights-prices,euroscrape/google-hotels-prices,euroscrape/ryanair-low-fares` |
| Company data and B2B leads | `https://mcp.apify.com?tools=euroscrape/france-companies,euroscrape/uk-companies,euroscrape/us-new-companies,euroscrape/us-startup-funding,euroscrape/switzerland-companies,euroscrape/australia-companies,euroscrape/company-identity,euroscrape/vat-validator,euroscrape/website-intelligence,euroscrape/trusted-shops-scraper,euroscrape/no-website-leads` |
| US federal spending | `https://mcp.apify.com?tools=euroscrape/us-federal-contracts` |
| Real estate and energy (France, UK, EU) | `https://mcp.apify.com?tools=euroscrape/france-property-prices,euroscrape/uk-sold-prices,euroscrape/france-energy-ratings,euroscrape/france-building-permits,euroscrape/us-building-permits,euroscrape/france-fuel-prices` |
| Second-hand marketplaces | `https://mcp.apify.com?tools=euroscrape/vinted-scraper,euroscrape/kleinanzeigen-scraper,euroscrape/eu-marketplace-deals` |
| Public tenders and app reviews | `https://mcp.apify.com?tools=euroscrape/eu-public-tenders,euroscrape/app-reviews` |

All of them are pay-per-event Actors: an agent can also pay per run without an Apify account ([agentic payments](https://github.com/apify/apify-mcp-server#-agentic-payments): x402, Skyfire). Each folder in [`examples/`](examples) has the input an agent should send and a real result.
<!-- agents:fin -->

## 📁 Examples

Each folder in [`examples/`](examples) has a page for its Actor (what it returns, API call, MCP URL, price) and:
- `input.json`: a working input you can paste in Apify Console or send to the API,
- `output-sample.json`: one real result (personal data removed).

## 🔔 Monitoring

Hotels, tenders, second-hand marketplaces, Kleinanzeigen and company registries have a monitoring mode: set a `monitorName`, schedule the Actor (Apify Console → Schedules), and each run returns only what's new (new tenders, new listings, new companies, price drops…). Hotels, tenders and marketplaces can also push alerts to Slack, Telegram, Discord or any webhook.

## 💬 Feedback

Missing a field, a country or a source? Say it in a review on the Actor's page in Apify Store.
## 📊 Data pages, updated daily

Two small tables rebuilt every day from official open data: [the cheapest electricity hours in 28 European bidding zones](data/electricity-cheapest-hours.md) and [the cheapest fuel around twenty French cities](data/prix-carburants-villes.md). Each has a JSON copy.

## 🇫🇷 En français

Six Actors read French public data: [prix immobilier (DVF)](fr/prix-immobilier.md), [DPE](fr/dpe.md), [permis de construire](fr/permis-de-construire.md), [prix des carburants](fr/prix-carburants.md), [entreprises (SIRENE)](fr/entreprises.md), [marchés publics](fr/marches-publics.md). Each has a page in French with a same-day example and prices: [les robots EuroScrape en français](fr/README.md).


## 🤖 MCP server

All twenty Actors as tools for Claude, Cursor and any MCP client, with a spending cap per call: [EuroScrape/euroscrape-mcp](https://github.com/EuroScrape-eu/euroscrape-mcp). In Claude Desktop it installs in one click from the [latest release](https://github.com/EuroScrape-eu/euroscrape-mcp/releases/latest), and it is listed in the official MCP registry as `io.github.EuroScrape/euroscrape-mcp`.

## 📚 Articles & guides

Real numbers, real code, from building and running these Actors:

- [Check a hotel's price on every booking site (and spot rate-parity gaps) without writing a scraper](articles/01-google-hotels.md)
- [Same used iPhone, 62% price gap - comparing second-hand prices across 18 European countries](articles/02-second-hand-europe.md)
- [57% of the contract lots I sampled got a single bid - mining EU tenders and award winners from TED](articles/03-eu-tenders.md)
- [Find websites running WordPress, WooCommerce or Shopify - and the ones that need your help](articles/04-tech-stack-leads.md)
- [Build B2B lead lists from official company registers (France SIRENE and UK Companies House)](articles/05-company-registers-leads.md)
- [The same flight cost $362 or $162 depending on the day - building a fare calendar from Google Flights](articles/06-google-flights-calendar.md)
- [Get every new 1-star review of your app in Slack (App Store and Google Play, 58 countries)](articles/07-app-reviews-alerts.md)
- [When a Vinted search finds nothing, it quietly shows you popular junk - here is how to detect it](articles/08-vinted-fallback-feed.md)
- [Zero-rating an intra-EU invoice? Without a VIES consultation number, you may owe the VAT yourself](articles/09-vat-vies-proof.md)
- [France publishes every property sale as open data - most people compute the price per m² wrong](articles/10-dvf-prix-immobilier.md)
- [Night power is not the cheapest, and the cheapest fuel station is often a ghost - two things official energy data taught me](articles/11-energy-two-assumptions.md)
- [I matched 2,518 apartment sales to their energy certificates - F and G homes sold 16% cheaper per m²](articles/12-dvf-dpe-energy-discount.md)
- [Companies file 1 French building permit in 5 and build 3 homes in 4 - and the register names them 8 months before the site opens](articles/13-building-permits-window.md)
- [A 4.8-star shop tells you nothing - across 444 German online shops the rating fits in a third of a point, while the share of 1 and 2 star reviews varies 11x](articles/14-trusted-shops-ratings.md)
- [The median "PlayStation 5" on Kleinanzeigen costs 55 euros - three traps in second-hand price data](articles/15-kleinanzeigen-price-traps.md)
- [38 of 40 online shops in Germany publish a valid VAT number - what an Impressum gives you, and where reading it breaks](articles/16-impressum-40-shops.md)
- [Fridays cost 25% more than Mondays on Ryanair - what the November fare calendars of three routes look like as data](articles/17-ryanair-fridays.md)
- [Duolingo is rated 4.7 in both app stores, and its newest reviews in Germany average 3.1 - what a store rating hides, country by country](articles/18-duolingo-reviews-by-country.md)
- [A month after registration, 18% of new Manchester companies have a website, up from 15% in their first week - how long a "no website" lead stays a lead](articles/19-new-companies-website-after-a-month.md)
- [4,598 companies were filed in New York State last week, and Albany is the second county - what US state registers really say about new businesses](articles/20-us-new-companies-four-states.md)
- [1,050 companies were registered in Switzerland last week, and every one of them was published three days after the fact - reading the Swiss commercial register as open data](articles/21-switzerland-new-companies-week.md)
- [Manchester's median sold price in September 2026 was £257,000, and the register still has a third of the month to publish - what Land Registry Price Paid Data really tells you](articles/22-uk-sold-prices-manchester.md)
- [Spain registered 2,293 companies in four issues of the BORME, and 68% of them started with exactly €3,000 - what the Spanish gazette gives you that a company database does not](articles/23-spain-new-companies-borme.md)
- [370 US companies declared $10.6 billion of private fundraising in one week, and 179 of them were incorporated this year - what SEC Form D filings look like as data](articles/24-us-startup-funding-form-d.md)
- [Six US cities issued 6,102 building permits in one week, and only 121 were for new buildings - what city open data says about construction right now](articles/25-us-building-permits-six-cities.md)
- [Australia registered 5,995 companies in one week and deregistered 4,341, two thirds of them in two batches - what the weekly ASIC register says about company births and deaths](articles/26-australia-new-companies-asic.md)
- [France opened 5,505 liquidations in October 2026, and most of those companies still look "active" in the register - what the BODACC says, month by month](articles/27-french-liquidations-bodacc.md)
- [About 5,900 new UK companies a week start with no website, and 3,200 in just three US states - one week of company registers, checked domain by domain](articles/28-new-companies-without-website-weekly.md)
- [France lists 143,107 public charging points, and Paris has only 168 fast ones - what the national EV charging file really says](articles/29-france-ev-charging-points.md)
- [Asking prices run up to 21% above sold prices in Paris, Lyon and Bordeaux - and new builds can make the gap look like 27%](articles/30-asking-vs-sold-prices-paris-lyon-bordeaux.md)
- [England and Wales buy-to-let: a 4.5% median gross yield across 316 councils, 5.3% in the North East and 4.4% in London](articles/31-uk-buy-to-let-yields-by-region.md)


## 🧪 Example projects

Small, runnable Python projects built on these Actors (one file each, `pip install apify-client`):

| Project | What it does |
|---|---|
| [`examples/flight-fare-calendar`](examples/flight-fare-calendar/fare_calendar.py) | Prints the cheapest day to fly on your routes as a fare calendar, and writes `fares.csv` |
| [`examples/hotel-rate-parity-monitor`](examples/hotel-rate-parity-monitor/parity.py) | Checks whether a hotel's official site is the cheapest place to book it, night by night |
| [`examples/shop-complaint-rate`](examples/shop-complaint-rate/complaints.py) | Ranks the online shops of a niche by their share of 1 and 2 star reviews - what the star rating hides - and writes `shops.csv` with company and contact |
| [`examples/eu-tenders-slack-alerts`](examples/eu-tenders-slack-alerts/tenders.py) | Posts new EU public tenders matching your keywords to a Slack channel, daily |
| [`examples/new-company-leads`](examples/new-company-leads/leads.py) | Lists this week's new companies in your town that have no website - the ones that just bought a domain first - and writes `leads.csv` |


[Privacy policy](privacy.md)
