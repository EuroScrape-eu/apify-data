---
lang: it
ref: fr-plumbers
title: Elenco di idraulici ed elettricisti francesi, con marchio RGE
description: >-
  Esporta le imprese francesi di idraulica ed elettricità dal registro ufficiale SIRENE per zona e dipendenti, con marchio RGE, partita IVA e dati di bilancio.
---
# Elenco di idraulici ed elettricisti francesi: esportare gli installatori per zona, dimensione e marchio RGE

Vendere pompe di calore, caldaie, utensili, software o assicurazioni agli installatori francesi comincia da una domanda: chi sono e quanti sono? Il registro ufficiale delle imprese risponde gratis, se si riesce a estrarlo sotto forma di elenco. Questa guida dà le cifre reali di due mestieri, l'idraulica (codice NAF 43.22A) e l'installazione elettrica (codice NAF 43.21A), e mostra come esportarli con il [French Companies Scraper](https://apify.com/euroscrape/france-companies), uno strumento non ufficiale su Apify che legge i dati aperti ufficiali.

## Quanti sono (registro ufficiale, 9 novembre 2026)

Conteggi dell'API governativa Recherche d'entreprises, solo imprese attive, letti il 9 novembre 2026:

| | Idraulica (43.22A) | Elettricità (43.21A) |
|---|---|---|
| Imprese con 1-2 dipendenti | 8.499 | oltre 10.000 |
| 3-5 dipendenti | 3.649 | 5.611 |
| 6-9 dipendenti | 1.660 | 2.752 |
| 10 dipendenti o più | 1.454 | 3.299 |
| Con marchio RGE (qualsiasi dimensione) | 6.965 | 5.607 |
| RGE e 10 dipendenti o più | 907 | 1.089 |

Sono 15.262 imprese idrauliche con dipendenti e oltre 21.000 installatori elettrici (la ricerca ufficiale smette di contare a 10.000 nella classe più piccola). Il marchio RGE («Reconnu Garant de l'Environnement») è quello che serve alle famiglie francesi per ottenere gli aiuti pubblici alla riqualificazione energetica: un installatore RGE è il cliente naturale di pompe di calore, isolamento e impianti solari.

Dove si trovano, contando le imprese con dipendenti che hanno la sede o un'unità locale nel dipartimento: nell'idraulica sono in testa Parigi (782), Seine-Saint-Denis (760), Val-de-Marne (557), Bocche del Rodano (551) e Val-d'Oise (541); nell'elettricità, Seine-Saint-Denis (1.365), Parigi (1.112), Rodano (1.014), Val-d'Oise (982) e Bocche del Rodano (957).

## Un record reale

Da un'esecuzione del 9 novembre 2026 (idraulica, Rodano, 10-49 dipendenti, solo RGE), un record, abbreviato; i nomi degli amministratori qui sono omessi:

```json
{
  "siren": "444879100",
  "name": "INITIALES",
  "status": "active",
  "createdAt": "2002-12-19",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "43.22A",
  "nafLabel": "Travaux d’installation d’eau et de gaz en tous locaux",
  "employees": { "code": "11", "label": "10 à 19 salariés", "min": 10, "max": 19, "year": 2024 },
  "openEstablishmentsCount": 2,
  "headquarters": { "siret": "44487910000022", "city": "LYON", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2025, "revenue": 3325646, "netIncome": 20215, "revenueDisclosed": true },
  "vatNumber": "FR53444879100",
  "labels": ["RGE"]
}
```

Una ricerca per dipartimento restituisce anche le imprese con sede altrove ma con un'unità locale nella zona, e quell'unità compare nell'elenco: nella stessa esecuzione, un'impresa con sede a Parigi è comparsa per il suo sito nel Rodano.

## L'input

Tutte le imprese idrauliche RGE con 10-49 dipendenti nel Rodano:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["69"],
  "employeeRanges": ["11", "12"],
  "labels": ["rge"],
  "maxItems": 500
}
```

Aggiungete `"43.21A"` a `nafCodes` per gli elettricisti, `"43.22B"` per gli installatori di riscaldamento e climatizzazione, oppure indicate più dipartimenti. Impostate `findContacts` su `true` per aggiungere il sito web proprio, le e-mail e i telefoni di ogni impresa: un sito viene conservato solo quando riporta il SIREN dell'impresa, cosa che la legge francese impone. La [pagina di esempio](/examples/france-companies/) (in inglese) ha un file di output reale, e la [guida all'API dei dati sulle imprese francesi](/it/api-dati-imprese-francesi) confronta gli altri modi di ottenere gli stessi dati.

## Prezzi

4 $ ogni 1.000 imprese, più 25 $ ogni 1.000 imprese solo quando vengono trovati sito web e contatti, e 0,003 $ per avvio di esecuzione. I 907 idraulici RGE con 10 dipendenti o più costano circa 3,60 $ senza contatti. Nessun abbonamento.

## Domande frequenti

**Il marchio RGE è nei dati ufficiali?**
Sì. L'elenco governativo segnala le imprese titolari del marchio RGE, e l'Actor lo restituisce in `labels` e può filtrare su di esso (`"labels": ["rge"]`).

**Perché i conteggi per dipartimento sommati superano il totale nazionale?**
Perché un'impresa con sedi in più dipartimenti conta in ciascuno. Le cifre nazionali della tabella contano ogni impresa una sola volta. Per tenere solo le imprese con sede legale nella vostra zona, impostate `headquartersInArea` su `true`.

**Posso ricevere solo i nuovi installatori?**
Sì: impostate `createdAfter`, oppure date alla ricerca un nome di monitor e pianificatela ogni settimana per ricevere solo le imprese non ancora consegnate, con avvisi su Telegram, Slack, Discord o un webhook.

**Posso usare questi dati per la prospezione?**
I dati SIRENE sono dati aperti pubblici sotto la Licence Ouverte. I nomi degli amministratori sono dati personali: usateli nel rispetto del GDPR (legittimo interesse, diritto di opposizione). Le imprese che hanno chiesto di non essere diffuse non vengono restituite.

*Fonte dei dati: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Nessun legame con INSEE, ADEME o qualsiasi banca dati sulle imprese. Questa pagina esiste anche [in inglese](/guides/french-plumbers-electricians-list); una panoramica in francese è su [/fr/entreprises](/fr/entreprises).*
