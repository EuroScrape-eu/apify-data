---
lang: en
title: New Companies Registered in Australia: ASIC List, CSV/JSON
description: >-
  Get the list of newly registered Australian companies from ASIC data, with ACN, ABN, type and date. Filter by company type. Pay per result, free credit.
---
# New companies registered in Australia: how to get the ASIC list

If you sell to new businesses, you want to know about an Australian company in the first days after it exists: a new accounting client, a bank account to open, insurance to sell, a website to build. The registrations are public. ASIC, the Australian Securities and Investments Commission, publishes its company register as an open dataset on data.gov.au. The difficulty is not access but format: one very large CSV file that is refreshed regularly, with no filter and no way to ask "what was registered in the last two weeks".

This guide lists the realistic ways to get new Australian company registrations and says where the [Australia Companies (ASIC)](https://apify.com/euroscrape/australia-companies) Actor fits. It is an unofficial tool that runs on Apify and reads the same ASIC open dataset.

## The options

- **ASIC Connect and the ABN Lookup.** The official search pages answer one company at a time. They are the right tool to check a single name, ACN or ABN, and they are free. They do not give you a list of the newest registrations.
- **The raw dataset on data.gov.au.** Free and authoritative. You download the whole company file, open it in a script or a spreadsheet and filter by registration date yourself. Fine if you have a developer and do it once; tedious if you want the same list every week.
- **Paid lead-list vendors.** Several data sellers resell Australian business lists, usually on a subscription or per list. Worth it if you also need contact details, phone numbers or enrichment that the open register does not hold.
- **An Apify Actor you run when you need it.** You pay per company returned, with no subscription, and you can call it from a script, a spreadsheet automation or a scheduler. That is what Australia Companies does.

## What the Actor returns

For each company you get the name, the ACN and, when ASIC links one, the ABN, the company type (for example an Australian proprietary company), the class and sub-class, the status, the registration date, and two links: one to the ASIC registry search and one to the ABN Lookup. You can filter by event (new registrations, deregistrations, changes of status), by company type, class, status and keywords in the name, and by how many days back to look.

The register holds company identity data only. It has no email, no phone number and no director names, so the output is a list of who exists and when they were registered, not a contact list.

## A real record

From the example file of the Actor, scraped on 8 November 2026 (one company, as returned, shortened):

```json
{
  "event": "registration",
  "name": "FOREST FLOORS AUSTRALIA PTY LTD",
  "acn": "701 990 730",
  "abn": "91 701 990 730",
  "type": "APTY",
  "typeName": "Australian proprietary company",
  "class": "LMSH",
  "className": "Limited by shares",
  "status": "REGD",
  "statusName": "Registered",
  "registrationDate": "2026-10-19",
  "asicUrl": "https://connectonline.asic.gov.au/RegistrySearch/faces/landing/panelSearch.jspx?searchText=701990730&searchType=OrgAndBusNm",
  "abnLookupUrl": "https://abr.business.gov.au/ABN/View?id=91701990730",
  "scrapedAt": "2026-11-08T03:24:58.864Z"
}
```

Some new companies have no ABN yet. In that case the field is empty and the ABN link is missing, because the ABN is issued by a separate registry and can arrive a few days after the ACN.

## How to get the list in three steps

1. Open [Australia Companies](https://apify.com/euroscrape/australia-companies) on Apify and choose how many days back you want.
2. Pick the filters: registrations only, the company types you care about, and a maximum number of results.
3. Run it, then download the results as CSV, Excel or JSON, or read them through the API.

The input of the example run looks like this:

```json
{
  "daysBack": 14,
  "events": ["registration"],
  "companyTypes": ["APTY"],
  "subClasses": ["PROP"],
  "maxItems": 100
}
```

The [example page](/examples/australia-companies/) has the full input and output files. If you also prospect in other countries, the [new UK companies list](/guides/new-uk-companies-list) and the [new French companies list](/guides/new-french-companies-list) work the same way, and the [overview of all our data robots for AI assistants](/guides/euroscrape-mcp-claude-chatgpt-cursor) shows how to call them from Claude or ChatGPT.

## Pricing

$0.003 per run start plus $0.003 per company returned, and the first 20 companies of a run are free. A list of 1,000 new companies therefore costs about $3.00. There is no subscription, and Apify gives new accounts free monthly credit to try it.

## FAQ

**Is this the official ASIC data?**
Yes, it is the ASIC company dataset published on data.gov.au. The Actor is not affiliated with ASIC. It reads the open file and gives you a filtered list; the answer is as fresh as the latest file ASIC has published.

**How many new companies are registered in Australia?**
The Actor's own documentation puts it at roughly 6,000 new companies per week in the dataset. The exact number of any run depends on the filters and on the days you choose.

**Does the list include emails or phone numbers?**
No. The ASIC register does not publish them. You get names, ACN, ABN, type, status and dates, plus links to the official lookup pages.

**Can I get only proprietary companies, or only companies with certain words in the name?**
Yes. Filter by company type, class, status and keywords in the name before the run, so you only pay for the rows you keep.

**Can I run it every week automatically?**
Yes. Schedule the Actor on Apify and send the results to a spreadsheet, a webhook or your CRM.
