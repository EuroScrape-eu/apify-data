# France lists 143,107 public charging points, and Paris has only 168 fast ones - what the national EV charging file really says

![cover](../assets/cover-ev-charging-france.png)

France publishes every public charging point for electric vehicles in one open file, the Base nationale des IRVE: operators declare their points on data.gouv.fr and Etalab consolidates them every day. On 30 November 2026 I read the whole file with the [IRVE Charging Stations](https://apify.com/euroscrape/irve-charging-stations) Actor and counted.

## 143,107 points, a quarter of them fast

The file had 154,607 rows. Once each point is kept once (the same point is often declared in several files), **143,107 charging points in 43,429 stations** remain.

| Power | Points | Share |
|---|---:|---:|
| Below 7.4 kW | 14,063 | 9.8% |
| 7.4 to 22 kW | 73,807 | 51.6% |
| 22 to 50 kW | 20,868 | 14.6% |
| 50 to 150 kW | 13,579 | 9.5% |
| 150 kW and more | 20,704 | 14.5% |

34,283 points (24%) deliver 50 kW or more.

## Paris: many points, few fast ones

Paris has more charging points than any other département, 6,253, but **only 168 of them reach 50 kW: 2.7%**, against 24% nationally. Its points are grouped in large sites: 10.9 points per station on average, against 3.3 in the whole file. Paris and its three neighbouring départements together have 13,157 points and 1,044 fast ones (7.9%).

The pattern is the opposite in several rural départements of the east and centre: in the Cher, 276 of 515 points are fast (54%), in the Haute-Marne 49%, in the Haute-Saône 45%, in the Doubs 42% and in Corrèze 42%. Among départements with at least 300 points, the lowest shares after Paris are the Hauts-de-Seine (7.3%), La Réunion (8.1%) and the Alpes-Maritimes (10%).

## Paying is not always simple

Payment by bank card is declared on 43,894 points, 30.7% of the total; the rest work with a network card or an app. The share runs from 70% in the Alpes-de-Haute-Provence to 10% or less in the Ardennes and La Réunion. Only 346 points are declared free.

## Two things the raw file does not tell you

**Four rows in ten have no location code.** On 30 November 2026, 39% of the points had neither an INSEE code nor a postcode in the consolidated columns; the postcode was only in the address text. Filter the raw file by département and you lose them: for Paris, 4,504 points instead of 6,253. The Actor now reads the postcode in the address and keeps it only if the point's coordinates are within 250 km of that département, which brings the points without a département down to 1.3%.

**About 25,000 text fields are garbled.** Accents and euro signs were saved in the wrong encoding by some declarants: "Accčs libre", "par dķfaut : 0.33Ć par kwh", "Chemin des Pr√©s". They have to be repaired before you search an address or a price.

And the file itself can vanish: on 30 November 2026, every link listed on data.gouv.fr answered 404, while transport.data.gouv.fr kept a dated copy of the day's file.

## Get the data

- The full guide, with plugs, payment, locations and the largest networks: [France EV charging stations data](https://euroscrape.com/guides/france-ev-charging-stations-data).
- The counts by département as a CSV: [Kaggle](https://www.kaggle.com/datasets/euroscrape/france-ev-charging-points-by-department-2026-11) and [Hugging Face](https://huggingface.co/datasets/EuroScrape/france-ev-charging-points-by-department-2026-11).
- The points of one town, free in the browser: [EV charging stations in a French town](https://euroscrape.com/tools/ev-charging-stations-france).
- Every point, filtered by département, power, plug or operator: [IRVE Charging Stations](https://apify.com/euroscrape/irve-charging-stations) on Apify, $0.003 per point, the first 10 of each run free.

*Source: Base nationale des IRVE, Etalab, data.gouv.fr, Licence Ouverte 2.0; consolidated file of 30 November 2026.*
