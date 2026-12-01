---
lang: it
ref: fr-restaurants
title: Database dei ristoranti francesi, per città e dimensione
description: >-
  Esporta le imprese francesi della ristorazione dal registro ufficiale SIRENE per città, dipartimento e dipendenti, con dati di bilancio, partita IVA e marchi.
---
# Database dei ristoranti francesi: esportare le imprese della ristorazione per città, dimensione e bilanci

Distributori alimentari, software di cassa e di prenotazione, fornitori di pagamenti, società di selezione e assicuratori vendono agli stessi clienti: i ristoranti francesi con personale. Il registro ufficiale delle imprese li elenca tutti, con codice di attività, dimensione, sede legale e bilanci pubblicati. Questa guida dà le cifre reali della ristorazione tradizionale (codice NAF 56.10A) e mostra come esportarle con il [French Companies Scraper](https://apify.com/euroscrape/france-companies), uno strumento non ufficiale su Apify che legge i dati aperti ufficiali.

## Quanti sono (registro ufficiale, 9 novembre 2026)

Conteggi dell'API governativa Recherche d'entreprises, imprese attive con codice NAF 56.10A, letti il 9 novembre 2026:

| Dimensione | Imprese della ristorazione |
|---|---|
| 1-9 dipendenti | oltre 30.000 (la ricerca ufficiale smette di contare a 10.000 in ciascuna delle tre classi) |
| 10-19 dipendenti | 9.096 |
| 20-49 dipendenti | 3.169 |
| 50 dipendenti o più | 353 |

Dunque oltre 42.000 imprese della ristorazione tradizionale hanno dipendenti, e 12.618 ne hanno 10 o più: gli indipendenti di media dimensione e i piccoli gruppi che comprano software, attrezzature e servizi.

Dove si trovano, contando le imprese con dipendenti che hanno la sede o un'unità locale nel dipartimento: Parigi (8.720), Bocche del Rodano (2.292), Hauts-de-Seine (2.200), Rodano (2.152), Alpi Marittime (2.060) e Nord (1.765). La ristorazione veloce ha un codice proprio (56.10C) e si può aggiungere alla stessa ricerca.

## Un record reale

Da un'esecuzione del 9 novembre 2026 (ristorazione tradizionale, Parigi, 50-199 dipendenti), un record, abbreviato; i nomi degli amministratori qui sono omessi:

```json
{
  "siren": "489358366",
  "name": "MSM 1888 (ANNETTE ET VICTOR)",
  "status": "active",
  "createdAt": "2006-03-30",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "56.10A",
  "nafLabel": "Restauration traditionnelle",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 29,
  "headquarters": { "siret": "48935836600024", "city": "PARIS", "department": "75", "regionName": "Île-de-France" },
  "latestFinances": { "year": 2024, "revenue": 19870779, "netIncome": 4121464, "revenueDisclosed": true },
  "vatNumber": "FR92489358366",
  "labels": ["food safety inspected (Alim'Confiance)", "gender equality index published"]
}
```

Il numero di unità locali aperte distingue un ristorante singolo da un gruppo (qui 29 locali). Nella stessa esecuzione, un'altra impresa della ristorazione di Parigi aveva il marchio biologico del registro dell'Agence Bio.

## L'input

Tutte le imprese della ristorazione tradizionale con 20-99 dipendenti a Parigi e negli Hauts-de-Seine, con sito web e contatti:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["75", "92"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000,
  "findContacts": true
}
```

Un sito web viene conservato solo quando riporta il SIREN dell'impresa, cosa che la legge francese impone ai siti aziendali; poi vi si leggono e-mail, telefoni e profili social. Fatturato e risultato netto arrivano quando l'impresa ha pubblicato i bilanci, e come `null` (mai 0) quando sono riservati. La [pagina di esempio](/examples/france-companies/) (in inglese) ha un file di output reale, e la [guida all'API dei dati sulle imprese francesi](/it/api-dati-imprese-francesi) confronta gli altri modi di ottenere gli stessi dati.

## Prezzi

4 $ ogni 1.000 imprese, più 25 $ ogni 1.000 imprese solo quando vengono trovati sito web e contatti, e 0,003 $ per avvio di esecuzione. I 3.169 ristoranti con 20-49 dipendenti costano circa 12,70 $ senza contatti. Nessun abbonamento.

## Domande frequenti

**Elenca tutti i ristoranti di una via, come farebbe una mappa?**
No. Elenca le imprese registrate con un codice di attività della ristorazione, con la sede legale e le unità locali nella vostra zona. Per i locali con recensioni e orari usate uno strumento per Google Maps; per l'impresa che c'è dietro (ragione sociale, dimensione, bilanci, IVA) usate il registro.

**Perché i conteggi per dipartimento sommati superano il totale nazionale?**
Perché un gruppo con ristoranti in più dipartimenti conta in ciascuno. Le cifre nazionali della tabella contano ogni impresa una sola volta. Per tenere solo le imprese con sede legale nella vostra zona, impostate `headquartersInArea` su `true`.

**Posso ricevere solo i ristoranti appena aperti?**
Sì: impostate `createdAfter`, oppure date alla ricerca un nome di monitor e pianificatela ogni settimana per ricevere solo le imprese nuove, con avvisi su Telegram, Slack, Discord o un webhook.

**È legale usarlo per la prospezione commerciale?**
I dati SIRENE sono dati aperti pubblici sotto la Licence Ouverte. I nomi degli amministratori sono dati personali: usateli nel rispetto del GDPR (legittimo interesse, diritto di opposizione). Le imprese che hanno chiesto di non essere diffuse non vengono restituite.

*Fonte dei dati: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Nessun legame con INSEE o con qualsiasi banca dati sulle imprese. Questa pagina esiste anche [in inglese](/guides/french-restaurants-database); una panoramica in francese è su [/fr/entreprises](/fr/entreprises).*
