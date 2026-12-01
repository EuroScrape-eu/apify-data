# England and Wales buy-to-let: a 4.5% median gross yield across 316 councils, 5.3% in the North East and 4.4% in London

![cover](../assets/uk-rental-yield-by-region.png)

A gross rental yield is one year of rent divided by the price of the home. On 1 December 2026 I computed it for every council area of England and Wales that has both figures, from two official sources: the **average monthly private rent** of the ONS Price Index of Private Rents (October 2026, all property types) and the **average house price** of the UK House Price Index (September 2026, all property types).

- **316 councils**, median gross yield **4.5%**; half of them sit between 4.0% and 5.1%.
- **Highest**: Newcastle upon Tyne at 7.0% (£1,225 a month against an average price of £211,451), Portsmouth at 6.8%, then Bristol, Southampton, Manchester and Tower Hamlets at 6.5%.
- **Lowest**: Derbyshire Dales at 3.0% (£828 a month against £332,556), Elmbridge at 3.1%, Waverley and Powys at 3.2%.
- **15 councils** reach 6% or more; **23** stay at 3.5% or less.

## Region by region

Each dot on the chart above is a council; the dark bar is the median of its region.

| Region | Councils | Median gross yield | Highest council |
|---|---|---|---|
| North East | 12 | **5.3%** | Newcastle upon Tyne (7.0%) |
| North West | 35 | **4.9%** | Manchester (6.5%) |
| Yorkshire and The Humber | 15 | **4.8%** | Kingston upon Hull (6.2%) |
| West Midlands | 30 | **4.5%** | Stoke-on-Trent (5.8%) |
| Wales | 22 | **4.4%** | Merthyr Tydfil (6.0%) |
| London | 32 | **4.4%** | Tower Hamlets (6.5%) |
| South East | 64 | **4.4%** | Portsmouth (6.8%) |
| East Midlands | 35 | **4.3%** | Nottingham (6.4%) |
| South West | 26 | **4.2%** | Bristol (6.5%) |
| East of England | 45 | **4.2%** | Norwich (6.1%) |

The North East is the only region where the median council clears 5%. The spread inside each region is wider than the gap between regions: in the South East alone, yields run from 3.1% in Elmbridge to 6.8% in Portsmouth.

## London: from 3.6% to 6.5%

The 32 London boroughs have a median of 4.4%, just under the 4.5% of England and Wales as a whole. Tower Hamlets leads at 6.5%, then Newham (5.9%) and Lambeth (5.7%); at the other end, Kensington and Chelsea (3.9%), Kingston upon Thames (3.7%) and Richmond upon Thames (3.6%). Average rents run from £1,546 to £3,765 a month (×2.4), average prices from £372,551 to £1,170,938 (×3.1): prices vary more than rents, so dearer boroughs tend to yield less, though not always (Kensington and Chelsea, the dearest, yields 3.9%).

## What a gross yield leaves out

- **Costs**: letting fees, repairs, insurance, service charges, empty months, mortgage interest and tax. Net yields are often 1 to 2 points lower.
- **The mix**: both averages cover all property types. A flat and a detached house of the same council can yield very differently, and the average rent and the average price do not describe the same homes.
- **Timing**: the ONS rent index is a slow-moving average of existing tenancies, not today's asking rents; the house price index is revised for a few months after publication.

It is an order of magnitude to compare places, not a valuation of a property.

## Get the data

- Every council, sortable, with the regional tables: [UK rental yield by area](https://euroscrape.com/tools/uk-rental-yield-by-area).
- The 316 rows as a CSV (9 columns): [Kaggle](https://www.kaggle.com/datasets/euroscrape/uk-rental-yield-by-council-2026-12) and [Hugging Face](https://huggingface.co/datasets/EuroScrape/uk-rental-yield-by-council-2026-12), with a [notebook](https://www.kaggle.com/code/euroscrape/uk-buy-to-let-yield-by-council).
- The sales behind the prices: [UK Sold Prices](https://apify.com/euroscrape/uk-sold-prices) on Apify returns every sale of a town, district or postcode from HM Land Registry Price Paid Data (price, date, property type, new build, tenure), with free medians per place; $0.50 per 1,000 sales, the first 20 of every run free. How it works: [Land Registry Price Paid Data by postcode, town or district](https://euroscrape.com/guides/land-registry-price-paid-data-download).
- The same measure in France, with rents and sold prices of 862 towns: [French rental yield by town](https://euroscrape.com/tools/french-rental-yield-by-town). Earlier piece on the same register: [what a home sold for in Manchester](22-uk-sold-prices-manchester.md).

*Sources: Office for National Statistics, Price Index of Private Rents (release of 18 November 2026); HM Land Registry, UK House Price Index (September 2026). Contains public sector information licensed under the Open Government Licence v3.0; contains HM Land Registry data © Crown copyright and database right 2026. Scotland and Northern Ireland are not included: the ONS publishes Scottish private rents by broad rental market area and Northern Irish rents for the whole country only. Not affiliated with the ONS or HM Land Registry.*
