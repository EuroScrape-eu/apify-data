---
lang: en
title: New Restaurant Openings List: New York & Texas, Weekly
description: >-
  Get a list of new restaurants, bars and liquor stores from official liquor licenses in New York and Texas. Free tool with CSV, or an API at $3 per 1,000.
---
# New restaurant openings: how to get a list from official liquor licenses

A restaurant that wants to serve alcohol must get a license first, and the license is public. New York and Texas publish the licenses they issue as open data, with the date, the company, the address and the type of place. That makes it one of the earliest official signs that a **new restaurant, bar or liquor store** is opening, or that an existing one has a new owner.

In November 2026, companies received **675 new licenses in New York** and **470 in Texas**.

**The quick way**: the free tool [new bars and restaurants this week](/tools/new-liquor-licenses-this-week) reads both states live in your browser. Choose a state, a city or a ZIP code and a kind of place, then download the CSV.

## What the numbers look like

New licenses issued to companies from November 1 to 30, 2026, renewals left out, one line per company and address:

| | New York | Texas |
|---|---|---|
| New licensed places | 675 | 470 |
| Busiest counties | Kings (Brooklyn) 106, New York (Manhattan) 106, Queens 86, Suffolk 50, Nassau 42 | Harris (Houston) 73, Dallas 40, Bexar (San Antonio) 33, Tarrant (Fort Worth) 26, Travis (Austin) 24 |
| Largest types | temporary retail permit 323, restaurant 125, grocery store 115, food and beverage business 64, liquor store 13 | mixed beverage permit (bar or restaurant) 183, wine and malt beverage permit 90, wine-only package store 81, store selling beer and wine 71, liquor store 19 |

*Counted on December 28, 2026 in the open data of the New York State Liquor Authority and the Texas Alcoholic Beverage Commission.*

## Three things to know before you use the list

- **A new license is not always a new place.** When a restaurant is sold, the buyer needs a new license too. Both cases matter to a supplier: a new owner also chooses a till, an insurer, a drinks distributor and a cleaning company.
- **In New York, almost half of the lines are temporary permits.** A *temporary retail permit* lets a business sell alcohol while its full license is being examined. The place is real, but the permit does not say if it is a bar, a restaurant or a shop.
- **A restaurant that serves no alcohol is not there.** For those, look at new company filings or, in Texas, at first sales tax permits.

New York also has a trap: its "original issue date" is filled again when some licenses are renewed. If you filter the table by that date alone, old places come back as new. The license number holds the year (`0081-26-163240` was numbered in 2026), so keep only the numbers of the current year. The tool and the robot below do it for you.

## Do it yourself, free

Both tables are open and need no key:

- New York: [data.ny.gov, dataset 9s3h-dpkz](https://data.ny.gov/d/9s3h-dpkz) (columns `originalissuedate`, `description`, `legalname`, `dba`, `actualaddressofpremises`)
- Texas: [data.texas.gov, dataset 7hf9-qc9f](https://data.texas.gov/d/7hf9-qc9f) (columns `original_issue_date`, `license_type`, `trade_name`, `owner`, `address`)

Filter on the date, export, and clean. In Texas the license type is a code: `MB` is a mixed beverage permit, `BG` a wine and malt beverage permit, `P` a liquor store.

## Get it every week without the work

The [US New Business Leads robot](https://apify.com/euroscrape/us-new-companies) reads the same two sources with the codes `NYL` (New York) and `TXL` (Texas):

```json
{"states": ["NYL", "TXL"], "daysBack": 7, "keywords": ["restaurant"], "monitorName": "new-restaurants", "maxItems": 500}
```

With a `monitorName`, each run returns only the places it has not given you yet. Schedule it every Monday and send the result to Google Sheets, a webhook or your CRM. One line looks like this:

```json
{
  "type": "company",
  "companyNumber": "NYL-0081-26-163240",
  "name": "792 URBAN DELI 1 CORP.",
  "tradeName": "Urban Market",
  "entityType": "corporation",
  "registeredOn": "2026-12-26",
  "activity": "Grocery Store (liquor license)",
  "address": "792 Nostrand Ave, Brooklyn, NY 11216",
  "area": "Kings",
  "stateCode": "NY"
}
```

**Price**: the first 20 places of every run are free, then $0.003 per place and $0.003 per run. At list price, 500 places cost about $1.44. No subscription.

## Who uses such a list

- Point-of-sale, payment and reservation software sellers
- Food, wine and beer distributors, kitchen equipment dealers
- Insurance brokers, accountants, payroll services
- Web designers and local marketing agencies
- Pest control, cleaning, signs, uniforms and linen services

## FAQ

**Does the list give a phone number or an e-mail?**
No. The licenses give the company, the sign name when it is declared, the address, the county and the license type. The robot never returns the name of a person: licenses held by individuals are left out.

**How fresh is it?**
On December 28, 2026, the newest New York license was dated December 27 and the newest Texas one December 23.

**Can I get only one city?**
Yes: a city, a county or a ZIP code, for example `"locations": ["Brooklyn"]`, `"locations": ["Harris"]` or `"locations": ["78704"]`.

**Are other states covered?**
Not for liquor licenses. For other places, the same robot reads the business licenses of Chicago, Seattle, Los Angeles and San Francisco, and the company registers of six states and Washington, DC.

**Can I contact these businesses?**
The data is public, but marketing has its own rules (CAN-SPAM for e-mail, TCPA for calls and texts). Check them before you write.

## Related

- [New bars and restaurants this week](/tools/new-liquor-licenses-this-week), the free tool
- [Secretary of State new business filings](secretary-of-state-new-business-filings.md), for every new LLC and corporation
- [New businesses without a website](new-businesses-without-website.md)
- [Construction leads from building permits](construction-leads-building-permits.md), to see the works before the opening

---

*A robot from the [EuroScrape](https://apify.com/euroscrape) collection. Not affiliated with the State of New York or the State of Texas.*
