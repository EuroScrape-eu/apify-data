---
lang: en
ref: fr-verify
title: "How to Verify a French Company: SIREN, Kbis, BODACC, VAT"
description: >-
  The four official checks for KYB on a French company: SIREN status, registration and Kbis, insolvency in the BODACC, VAT in VIES. Free bulk tools.
---
# How to verify a French company: the four official checks

A French counterparty is identified by its SIREN, a 9-digit number. Four public sources answer the four questions a KYB, onboarding or supplier check asks: does the company exist, who is it registered as, is it in insolvency proceedings, and is its VAT number valid. They are all free to read, all in French, and each lives on a different website.

The register status alone is not enough. On 30 November 2026 we drew 100 companies at random among the **1,003 companies whose judicial liquidation was opened in the BODACC** between 23 and 29 November 2026 (sole traders set aside). **95 of the 100 still showed as active** in the official company register, SIRENE. A company in liquidation stays "active" there until the court closes the case and the company is struck off, which takes months or years.

## The four checks

| Question | Official source | Free access |
|---|---|---|
| Does the company exist, and is it active? | SIRENE directory (INSEE): legal form, activity code (NAF), address, creation date | annuaire-entreprises.data.gouv.fr, or the API Recherche d'entreprises, without a key |
| How is it registered, who represents it? | National register of companies (RNE, kept by INPI) and the trade and companies register (RCS) | Registration details on annuaire-entreprises.data.gouv.fr; the Kbis extract is issued by the commercial court registries through infogreffe.fr, for a fee |
| Is it in insolvency proceedings? | BODACC, the official gazette of commercial notices | bodacc.fr and its open-data API |
| Is its VAT number valid? | VIES, the European Commission's VAT register | the VIES website, one number at a time |

Public access to the French register of beneficial owners (RBE) has been restricted since 2024, after a 2022 ruling of the EU Court of Justice: it now requires a legitimate interest.

## The identifiers in one minute

- **SIREN**: 9 digits, one per company, assigned by INSEE.
- **SIRET**: 14 digits, the SIREN followed by a 5-digit establishment number, one per site.
- **French VAT number**: FR, a 2-digit key, then the SIREN. For most companies the key is (12 + 3 × (SIREN mod 97)) mod 97; the [SIREN to VAT converter](/tools/siren-to-vat) does the arithmetic.
- **Kbis**: a document, the extract of the trade and companies register, not an identifier.

## Check up to 100 companies, free

- [Bulk SIREN check](/tools/bulk-siren-check): paste up to 100 SIREN or SIRET numbers; for each one, the register status and the latest collective-proceedings notice in the BODACC, read in your browser from the two public APIs.
- [SIREN to VAT number](/tools/siren-to-vat), then the [bulk VAT number checker](/tools/bulk-vat-checker) against VIES.
- [French companies in insolvency this week](/tools/french-insolvencies-this-week), by département.

## Check a whole portfolio, automatically

The [French Companies Actor](https://apify.com/euroscrape/france-companies) takes your list of SIREN or SIRET numbers and returns, for each company, the register data (status, legal form, activity, headcount, headquarters, directors as published, finances, VAT number), the BODACC insolvency record and the VIES check:

```json
{
  "sirens": ["891052672"],
  "legalProceedings": true,
  "checkVat": true,
  "monitorName": "supplier-portfolio"
}
```

- `legalProceedings` adds safeguard, receivership, liquidation, court plans and closures, with dates, court and a link to the notice.
- `checkVat` checks the VAT number in VIES, with the date of the check.
- `monitorName`: schedule the run, and each later run returns only the companies whose key data changed (status, directors, address, activity, headcount).
- Price: $4 per 1,000 companies, plus $0.003 per run; your first 50 companies are free (once per Apify account), and a free Apify account ($5 of monthly credit) covers a first test.

For VAT numbers of the 27 member states, the [VAT Validator](https://apify.com/euroscrape/vat-validator) checks them in VIES at $0.002 per number (the first 50 free once per Apify account), with the official consultation number when you add your own VAT number. From a company website, [Company Identity](https://apify.com/euroscrape/company-identity) reads the legal notice page and returns the legal name, form, register number and VAT number.

## What the official registers will not tell you

- **A credit score or payment behaviour**: not public in France.
- **Sanctions**: EU, UN or US lists are separate sources, not covered here.
- **Beneficial owners**: restricted, see above.
- **Accounts**: micro companies may keep their annual accounts confidential and small companies their income statement, so many have no public figures.
- **Sole traders**: their notices name a person; our tools return the business without the person's name.

## FAQ

**How do I check if a French company is still active?**
Look up its SIREN in the SIRENE directory on annuaire-entreprises.data.gouv.fr (free, no key), then check the BODACC: a company in judicial liquidation can still show as active in SIRENE. Of 100 companies drawn among those placed in liquidation between 23 and 29 November 2026, 95 still did.

**Is the Kbis extract free?**
No. The Kbis is issued by the commercial court registries through infogreffe.fr, for a fee. The registration details themselves are free to read on annuaire-entreprises.data.gouv.fr.

**How do I get the VAT number of a French company from its SIREN?**
It is FR, a 2-digit key, then the SIREN; for most companies the key is (12 + 3 × (SIREN mod 97)) mod 97. The [SIREN to VAT converter](/tools/siren-to-vat) does the arithmetic, and VIES confirms the number is valid.

**Can I check many French companies at once?**
Yes: up to 100 SIREN or SIRET numbers for free with the [bulk SIREN check](/tools/bulk-siren-check). For a whole portfolio on a schedule, the [French Companies Actor](https://apify.com/euroscrape/france-companies) returns the register data, the BODACC insolvency record and the VIES check for each company, at $4 per 1,000 companies plus $0.003 per run; your first 50 companies are free, once per Apify account.

Teams that run these checks every week: [French company checks for KYB and compliance teams](/for/kyb-compliance). Related: [is a French company in liquidation?](/guides/french-company-insolvency-check), [bulk VAT number check](/guides/bulk-vat-number-check), [alerts when a French supplier enters insolvency](/guides/french-supplier-insolvency-alerts), [is a UK company in liquidation?](/guides/uk-company-liquidation-check).

*Sources: BODACC (DILA) and API Recherche d'entreprises (DINUM), Licence Ouverte 2.0, read on 30 November 2026. Not affiliated with INSEE, INPI, the DILA, the European Commission or any court.*
