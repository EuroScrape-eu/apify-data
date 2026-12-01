---
lang: en
title: Bulk VAT Number Check: Validate EU VAT IDs via VIES, CSV
description: >-
  Check EU VAT numbers in VIES in bulk: a free web checker for up to 100 at a time with CSV, or a pay-per-result Actor with consultation numbers.
---
# Bulk VAT number check: validate a list of EU VAT numbers against VIES

You have a supplier file, a customer export or an invoice backlog with a few hundred VAT numbers, and you need to know which ones are valid. The official tool, VIES (the European Commission's VAT Information Exchange System), answers one number at a time on a web form. For a long list that means hours of copy and paste, and no proof of what you checked unless you save each answer yourself.

**Just need a quick list checked?** Use our [free bulk VAT number checker](/tools/bulk-vat-checker): paste up to 100 numbers, see which ones VIES confirms and download the CSV, with no account.

This guide lists the realistic ways to check VAT numbers in bulk, says what each is good for, and shows where the [VAT Validator (VIES)](https://apify.com/euroscrape/vat-validator) fits. It is an unofficial tool that runs on Apify and queries the same VIES service as the Commission's own page.

## The options for a bulk VAT check

- **The VIES web form** on the European Commission site. Free and authoritative, one number per query. Fine for ten numbers, painful beyond that.
- **Free batch checkers.** Our [free EU VAT checker](/tools/bulk-vat-checker) takes up to 100 numbers per go and returns the status, the registered name and address when the country publishes them, and a CSV. It does not give a consultation number. Several other websites let you paste a list and download Excel or PDF. Some cover the EU plus a few other countries; some cap each check at around 100 numbers and each day at a few thousand (as shown in their search listings on 9 November 2026). Good for an occasional list; check the limits against your volume.
- **Paid APIs and enterprise tools.** Several vendors sell API access or large batches, usually on a subscription. Worth it if VAT checks are a core part of your product.
- **An Apify Actor you run when you need it.** You pay per number checked, with no subscription, and you can call it from a script, a spreadsheet automation or a scheduler. That is what the VAT Validator does.

## How to read a VIES VAT check

- **Valid.** VIES confirms the number is registered for trade between EU countries on the day of the check. Compare the registered name with the one on the invoice when the country returns it; Germany and Spain return no name or address.
- **Invalid.** VIES does not know the number for intra-EU trade that day. Look for a typing error or a wrong country prefix (Greece uses EL, Northern Ireland XI), then ask your partner: a business can hold a national VAT number without being registered for intra-EU trade.
- **Not checked.** The national service did not answer. This says nothing about the number: run it again later and do not record it as invalid.

A validity check is dated: a number that was valid last month can be cancelled since. Keep the result with its date, and check again before zero-rating a new invoice.

## What the VAT Validator returns

For each number you get: whether the syntax is valid, whether VIES says the number is valid, the registered company name and address when the member state publishes them, the check date and, if you give your own VAT number as requester, the official **consultation number**. That number is the proof tax authorities look for when you zero-rate an intra-EU invoice. Numbers with a wrong syntax and member-state outages are not charged. The Actor also checks EORI numbers and can run on a schedule to tell you when a partner's number turns invalid.

## A real record

From the example file of the Actor, checked on 1 October 2026 (one number, as returned):

```json
{
  "type": "vat",
  "input": "IE 6388047V",
  "countryCode": "IE",
  "vatNumber": "6388047V",
  "vatNumberFormatted": "IE6388047V",
  "syntaxValid": true,
  "valid": true,
  "companyName": "GOOGLE IRELAND LIMITED",
  "companyAddress": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
  "consultationNumber": "WAPIAAAAaD5Jk8-i",
  "memberStateUnavailable": false,
  "checkedAt": "2026-10-01T20:27:12.735Z"
}
```

## How to check a list in three steps

1. Open the [VAT Validator](https://apify.com/euroscrape/vat-validator) on Apify and paste your numbers, with or without spaces. Each one starts with its country prefix (FR, DE, IE, PL...).
2. Optionally add your own VAT number as requester to get a consultation number for every valid answer.
3. Run it, then download the results as CSV, Excel or JSON, or read them through the API.

The input looks like this:

```json
{
  "vatNumbers": ["FR40303265045", "IE6388047V", "PL5260250995"],
  "requesterVatNumber": "FR40303265045"
}
```

The [example page](/examples/vat-validator/) has the full input and output files. If you work with French companies, the [French company data API guide](/guides/french-company-data-api) shows how to get the VAT number from a SIREN, and the [English-language overview of all our data robots](/guides/euroscrape-mcp-claude-chatgpt-cursor) explains how to call them from an AI assistant.

## Pricing

$0.002 per VAT number checked (EORI numbers the same), plus $0.003 per run start. A list of 1,000 numbers costs about $2.00. Syntax errors, member-state outages and the summary row are free. No subscription, and Apify gives new accounts free monthly credit to try it.

## FAQ

**Is this the official VIES data?**
Yes. The Actor queries the VIES service of the European Commission. The answer is only as good as what each member state publishes: some countries return the company name and address, others only valid or invalid.

**Is there a free bulk VAT checker?**
Yes: the [free web checker](/tools/bulk-vat-checker) handles up to 100 numbers per go and exports a CSV. Use the Actor when you need longer lists, consultation numbers, scheduling or the API.

**How many numbers can the Actor check at once?**
You set the list size yourself in the input. Large lists run longer because each member state answers at its own pace; numbers that hit an outage are not charged and can be retried.

**Do I get proof for my accountant or an audit?**
Yes, if you give your own VAT number as requester: VIES then returns a consultation number for each valid answer, saved in the output next to the check date.

**Can I be told when a supplier's VAT number stops being valid?**
Yes. Schedule the Actor with a monitor name and it reports the numbers whose status changed since the last run, with alerts on Telegram, Slack, Discord or a webhook.

**Does it work for UK numbers?**
VIES covers EU member states and Northern Ireland. UK (Great Britain) numbers are not part of it.

*Data source: VIES, European Commission. Not affiliated with the European Commission or any tax authority.*
