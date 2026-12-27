# Examples: one page per Actor, and five small projects

Each Actor has a page with what it returns, the API call, the MCP server URL for AI agents, its price, a ready-to-paste input and a real result.

## Actors

**Travel prices**

- [Google Flights Scraper: Cheapest Dates & Prices](google-flights-prices/README.md)
- [Google Hotels Scraper 💰$2/1K (Google Travel): Hotel Prices](google-hotels-prices/README.md)
- [Ryanair Low Fare Finder: Cheapest Days, Anywhere & Alerts](ryanair-low-fares/README.md)

**Company data and B2B leads**

- [French Companies Scraper: SIRENE Leads, Directors & Emails](france-companies/README.md)
- [Company Verification API: Bulk KYB Check, UK & France](company-verification/README.md)
- [UK Companies House API & Scraper: UK Leads, PSC, Charges](uk-companies/README.md)
- [US New Business Leads: New LLC & Company Filings by State](us-new-companies/README.md)
- [Switzerland New Companies Scraper: Daily Commercial Register (SOGC)](switzerland-companies/README.md)
- [Impressum Scraper: Imprint, Legal Notice, VAT & Registry No.](company-identity/README.md)
- [VAT Validation (VIES): Bulk EU VAT Number Checker & Alerts](vat-validator/README.md)
- [Tech Stack Detector: Website Technology Lookup, CMS & Leads](website-intelligence/README.md)
- [Trusted Shops Reviews Scraper: E-commerce Leads, Shop Leads](trusted-shops-scraper/README.md)
- [No-Website Leads: New Businesses Without a Website (US, UK, FR)](no-website-leads/README.md)

**US federal spending**

- [US Federal Contracts: USAspending Awards & SAM.gov Opportunities](us-federal-contracts/README.md)

**Real estate and energy (France, UK, EU)**

- [DVF France Scraper: Sold Property Prices, €/m² & Trends](france-property-prices/README.md)
- [UK Sold House Prices: Land Registry Price Paid by Postcode & Town](uk-sold-prices/README.md)
- [DPE Scraper (France): Energy Certificates by Address, F/G List](france-energy-ratings/README.md)
- [Construction Leads France: Building Permits (Sitadel) & Alerts](france-building-permits/README.md)
- [Electricity Prices API (EU): Day-Ahead Hourly & Cheap Hours](eu-electricity-prices/README.md)
- [Gas Station Prices France: Diesel, E10, SP98 & Cheapest Alerts](france-fuel-prices/README.md)

**Second-hand marketplaces**

- [Vinted Scraper: Search 26 Countries, Prices, Deals & Alerts](vinted-scraper/README.md)
- [Kleinanzeigen Scraper: German Classifieds, Prices & Deal Alerts](kleinanzeigen-scraper/README.md)
- [willhaben Scraper: Marketplace, Cars & Real Estate (Austria)](willhaben-scraper/README.md)
- [Subito Scraper: Italian Listings, Cars, Real Estate & Alerts](subito-scraper/README.md)
- [Wallapop Scraper: Listings, Price Alerts & Deals (Spain, Italy)](wallapop-scraper/README.md)
- [AutoScout24 Scraper: Used Car Listings Europe, Deals & Alerts](autoscout24-scraper/README.md)
- [Booking.com Scraper: Hotel Prices, Rate Calendar & Alerts](booking-prices/README.md)
- [France RGE & Qualiopi Scraper: Certified Company Leads](france-certified-companies/README.md)
- [EU Second-Hand Marketplaces Scraper: Vinted, OLX & More](eu-marketplace-deals/README.md)

**Public tenders and app reviews**

- [EU Tenders Scraper: TED Tenders, BOAMP & Tender Alerts](eu-public-tenders/README.md)
- [App Store Reviews Scraper + Google Play Reviews (All Countries)](app-reviews/README.md)

## Example projects

Single-file Python scripts that call an Actor and do something useful with the result:

- [`flight-fare-calendar/fare_calendar.py`](https://euroscrape.com/examples/flight-fare-calendar/fare_calendar.py): print the cheapest day to fly on your routes as a fare calendar
- [`hotel-rate-parity-monitor/parity.py`](https://euroscrape.com/examples/hotel-rate-parity-monitor/parity.py): check whether a hotel's official site is the cheapest place to book it
- [`shop-complaint-rate/complaints.py`](https://euroscrape.com/examples/shop-complaint-rate/complaints.py): rank the shops of a niche by their share of 1 and 2 star reviews
- [`eu-tenders-slack-alerts/tenders.py`](https://euroscrape.com/examples/eu-tenders-slack-alerts/tenders.py): post new tenders matching your keywords to Slack, daily
- [`new-company-leads/leads.py`](https://euroscrape.com/examples/new-company-leads/leads.py): list this week's new companies in your town that have no website, the ones that just bought a domain first

[All EuroScrape Actors](../README.md)
