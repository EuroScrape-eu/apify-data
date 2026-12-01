---
lang: en
title: Form D Filings List: Startups That Just Raised, CSV/JSON
description: >-
  Get SEC Form D filings as a clean list: startup, amount sold, investors, industry and state. Filter by amount and sector. Pay per result, free tier credit.
---
# Form D filings list: find startups that just raised funding

When a US startup sells shares to investors without a public offering, it usually files a Form D with the SEC within fifteen days of the first sale. The filing is public on EDGAR and it carries what a sales or investor-relations person wants to know: who raised, how much, how many investors took part, in which industry and from which state. It is one of the few free signals that a company has just received money to spend.

Reading Form D on EDGAR directly is slow, though. Each filing is an XML document behind an index page, and the daily index lists every filer with no way to filter by amount or sector. This guide lists the realistic ways to get a list of recent Form D filings and says where the [US Startup Funding (Form D)](https://apify.com/euroscrape/us-startup-funding) Actor fits. It is an unofficial tool that runs on Apify and reads EDGAR, a public-domain source.

## The options

- **EDGAR full-text search and the daily indexes.** Free and authoritative. Good for looking up one company. For a list you download the index, open each filing and extract the fields yourself.
- **Paid funding databases.** Several vendors sell startup funding data, usually on a subscription, often with founders, investors and news added. Worth it if you need that wider picture and not only the SEC filing.
- **News and newsletters.** They cover the large rounds. Many Form D filings are small or quiet and never make the news.
- **An Apify Actor you run when you need it.** You pay per filing returned, with no subscription, and you can call it from a script, a spreadsheet or a scheduler. That is what US Startup Funding does.

## What the Actor returns

For each filing you get the filing date, the accession number, the issuer name and its previous names, the entity type and state of incorporation, the year of incorporation, the address, the industry and industry group, the exemptions claimed, the date of the first sale, the type of securities, the total offering amount, the amount sold so far, the amount remaining, the number of investors, whether any are non-accredited, the sales commissions and finders' fees, and the roles of the related persons. Links point to the filing on EDGAR.

You can filter by days back, state, industry, security type and a minimum amount sold. Form D says what was sold and to how many investors. It does not name the investors, so this is a list of companies that raised, not of who funded them.

## A real record

From the example file of the Actor, a filing dated 2 November 2026 (as returned, shortened, without the phone number):

```json
{
  "type": "filing",
  "form": "D",
  "isAmendment": false,
  "filingDate": "2026-11-02",
  "accessionNumber": "0002127537-26-000001",
  "issuerName": "A10 Systems Inc.",
  "entityType": "Corporation",
  "jurisdictionOfIncorporation": "Delaware",
  "yearOfIncorporation": 2023,
  "state": "MA",
  "industry": "Telecommunications",
  "industryGroup": "Technology",
  "dateOfFirstSale": "2026-01-14",
  "securityTypes": ["equity"],
  "totalOfferingAmount": 5032831,
  "totalAmountSold": 4814331,
  "totalRemaining": 218500,
  "investorsCount": 68,
  "hasNonAccreditedInvestors": false,
  "edgarUrl": "https://www.sec.gov/Archives/edgar/data/2127537/000212753726000001/0002127537-26-000001-index.htm",
  "source": "U.S. Securities and Exchange Commission, EDGAR Form D filings (public domain)."
}
```

Here the company had sold about $4.8 million of a $5.0 million offering to 68 investors, with its first sale in January 2026 and the filing in November. Filing dates can lag the sale, so read the date of first sale as well as the filing date.

## How to get the list in three steps

1. Open [US Startup Funding](https://apify.com/euroscrape/us-startup-funding) on Apify and choose how many days back to look.
2. Set the filters, for example industries, equity only and a minimum amount sold.
3. Run it, then download CSV, Excel or JSON, or read the results through the API.

The input of the example run looks like this:

```json
{
  "daysBack": 7,
  "industries": ["Technology", "Health Care"],
  "securityTypes": ["equity"],
  "minAmountSold": 1000000,
  "maxItems": 100
}
```

The [example page](/examples/us-startup-funding/) has the full input and output files. For other US prospecting lists, see the [guide to new US business filings](/guides/secretary-of-state-new-business-filings) and the [Google Sheets list of new US companies](/guides/google-sheets-new-us-companies). The [overview of our data robots for AI assistants](/guides/euroscrape-mcp-claude-chatgpt-cursor) shows how to call this Actor from Claude or ChatGPT.

## Pricing

$0.003 per run start plus $0.004 per filing returned, and the first 20 filings of a run are free. A list of 1,000 filings therefore costs about $4.00. There is no subscription, and Apify gives new accounts free monthly credit to try it.

## FAQ

**Is this official SEC data?**
Yes. It comes from EDGAR, which is public domain. The Actor is not affiliated with the SEC. It reads the filings and gives you a filtered, structured list.

**Does a Form D mean the company is a startup?**
Not always. Funds and other issuers also file Form D. The output shows whether the issuer is a pooled investment fund, so you can exclude those and keep operating companies.

**Does it tell me who the investors are?**
No. Form D reports the number of investors and the amounts, not their names.

**How fresh is it?**
As fresh as the filings on EDGAR. A company has fifteen days after its first sale to file, so a raise can appear weeks after the money came in.

**Can I get only large rounds in one sector?**
Yes. Set the industry and a minimum amount sold before the run, so you only pay for the rows you keep.

**Related guides:** [SAM.gov opportunity alerts and federal contract awards](/guides/sam-gov-opportunities-alerts) if you also sell to the US government.
