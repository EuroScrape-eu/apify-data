---
lang: en
ref: fr-insolvency
title: "Is a French Company in Liquidation? Bulk BODACC Check"
description: >-
  A French company in liquidation still shows as active in SIRENE. Check a list of SIREN numbers against the BODACC for free, or screen a whole sector.
---
# Is a French company in liquidation? How to check one company or a whole list

A French company that goes into liquidation does not disappear from the national register on the day of the judgment. Its SIRENE entry stays "active" until the court closes the case and the company is struck off, which often takes months or years. The judgment itself is published in the **BODACC**, the official bulletin of civil and commercial notices.

We measured it on 12 November 2026: of the 91 companies whose liquidation was opened in the BODACC between 2 and 6 November 2026 (the first 100 notices of that week), **76 still showed as active** in the official company register. Only 15 had been marked as ceased. A list built from the register alone keeps more than eight in ten of these companies.

## How many companies are concerned

In October 2026 the BODACC published 22,129 notices about collective proceedings (procédures collectives), including 8,037 opening judgments: 5,505 judicial liquidations, 2,342 receiverships (redressement judiciaire) and 155 safeguard procedures. The same month, 6,691 notices closed a case for insufficient assets. These are counts of notices, read from the BODACC open data API on 12 November 2026; one company can have several. Month by month since 2025, by region: [France opened 5,505 liquidations in October 2026](/articles/27-french-liquidations-bodacc). Day by day, updated daily: [French company births and liquidations per day](/data/france-company-births-and-liquidations-per-day).

## Check one company or a list, free

- **One company:** search its SIREN on the BODACC website or in the public directory annuaire-entreprises.data.gouv.fr, which shows collective proceedings on the company page.
- **Up to 100 companies:** paste the SIREN or SIRET numbers in the free [bulk SIREN check](/tools/bulk-siren-check). For each number it reads the register status and the latest collective-proceedings notice in the BODACC, straight from the two public APIs in your browser, and gives you a CSV.
- **Everyone put into liquidation this week in a département:** the free [weekly liquidations tool](/fr/outils/liquidations-semaine) (in French) lists the opening judgments published in the BODACC, with a CSV of the companies.
- **A list you want to watch:** [get an alert when a French supplier goes into liquidation](/guides/french-supplier-insolvency-alerts), a weekly check that only reports the companies whose status changed.

## Screen a whole sector or a large list

The [French Companies Scraper](https://apify.com/euroscrape/france-companies) adds the BODACC check to any search or list of SIREN numbers, at no extra cost:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["13"],
  "legalProceedings": true,
  "proceedingsFilter": "exclude",
  "maxItems": 500
}
```

- `"proceedingsFilter": "exclude"` drops companies under safeguard, receivership or liquidation from a prospect list.
- `"proceedingsFilter": "only"` keeps only them, for a risk watch, debt recovery or buyers of distressed assets.
- With `"sirens": [...]` it checks your own list (suppliers, customers, a CRM export), and a run with a monitor name reports only what changed since the last run.

Each record gets `inCollectiveProceedings`, a `proceedingsStatus` (safeguard, receivership, liquidation, recovery plan, sale plan, closed) and up to ten `collectiveProceedings` events with their date and a link to the official notice. Pricing: $4 per 1,000 companies, with no subscription; your first 50 companies are free, once per Apify account.

## FAQ

**Why does a company in liquidation still show as active?**
SIRENE records whether a company exists, not its court cases. The company is only marked as ceased when it is struck off, after the case is closed.

**Is a receivership the same as a liquidation?**
No. In a receivership (redressement judiciaire) the company keeps trading while the court looks for a recovery plan. A liquidation ends the business. The tool and the Actor report them separately.

**Is the BODACC data free to use?**
Yes. The BODACC is published by the DILA as open data under the Licence Ouverte.

The full KYB checklist (register status, Kbis, BODACC, VAT): [how to verify a French company](/guides/verify-french-company). UK companies: [is a UK company in liquidation?](/guides/uk-company-liquidation-check).

*Sources: BODACC (DILA) and API Recherche d'entreprises (DINUM), Licence Ouverte 2.0, read on 12 November 2026. Not affiliated with the DILA, INSEE or any court.* En français : [vérifier si une entreprise est en liquidation](/fr/entreprise-en-liquidation).
