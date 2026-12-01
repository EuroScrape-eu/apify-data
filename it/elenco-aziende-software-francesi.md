---
lang: it
ref: fr-software
title: Elenco delle aziende di software francesi, per regione e dimensione
description: >-
  Esporta le aziende francesi di software e informatica dal registro ufficiale SIRENE per regione, dipartimento e dipendenti, con dati di bilancio e partita IVA.
---
# Elenco delle aziende di software francesi: esportare le imprese informatiche per regione, dimensione e bilanci

Società di selezione, investitori, fornitori SaaS e agenzie che cercano partner in Francia hanno bisogno dello stesso elenco: aziende di software con personale, dove si trovano e quanto sono grandi. Il registro ufficiale delle imprese ce l'ha, sotto il codice NAF 62.01Z (programmazione informatica). Questa guida dà le cifre reali e mostra come esportarle con il [French Companies Scraper](https://apify.com/euroscrape/france-companies), uno strumento non ufficiale su Apify che legge i dati aperti ufficiali.

## Quante sono (registro ufficiale, 9 novembre 2026)

Conteggi dell'API governativa Recherche d'entreprises, imprese attive con codice NAF 62.01Z, letti il 9 novembre 2026:

| Dimensione | Aziende di software |
|---|---|
| 1-2 dipendenti | 5.285 |
| 3-5 dipendenti | 2.064 |
| 6-9 dipendenti | 1.185 |
| 10-19 dipendenti | 1.138 |
| 20-49 dipendenti | 758 |
| 50 dipendenti o più | 348 |

Sono 10.778 imprese di programmazione con dipendenti, di cui 2.244 con 10 o più. Oltre 10.000 altre imprese attive con questo codice non hanno una classe di dipendenti registrata, e 652 dichiarano zero dipendenti (liberi professionisti, holding e imprese nuove): lasciate vuoto il filtro sui dipendenti per includerle.

In tutto, circa **101.200 aziende attive distinte** hanno il codice 62.01Z (16 novembre 2026), contate per SIREN. Una sola ricerca nazionale non lo mostra: l'API smette di contare a 10.000. Abbiamo sommato una ricerca per dipartimento, e Parigi per codice postale: Parigi 27.885, Hauts-de-Seine 6.743, Rhône 5.553, Bouches-du-Rhône 4.168. Un'azienda con sedi in più dipartimenti conta in ciascuno: la somma fa 125.100, senza doppioni per SIREN 101.200 (Parigi: 23.667 distinte). Il [contatore di aziende francesi](/tools/french-company-counter) rifà questa somma in diretta per qualsiasi codice NAF.

Dove si trovano, contando le imprese con dipendenti che hanno la sede o un'unità locale nel dipartimento: Parigi (3.661), Hauts-de-Seine (1.295), Rodano (794), Bocche del Rodano (513), Val-de-Marne (485) e Gironda (463). I codici affini rientrano nella stessa ricerca: 62.02A (consulenza informatica), 62.03Z (gestione di strutture informatiche), 58.29C (edizione di software).

## Un record reale

Da un'esecuzione del 9 novembre 2026 (codice 62.01Z, Rodano, 50-199 dipendenti), un record, abbreviato; i nomi degli amministratori qui sono omessi:

```json
{
  "siren": "387495799",
  "name": "VISIATIV SOLUTIONS ENTREPRISE",
  "status": "active",
  "createdAt": "1992-05-04",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "companyCategory": "GE",
  "nafCode": "62.01Z",
  "nafLabel": "Programmation informatique",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 15,
  "headquarters": { "siret": "38749579900067", "city": "CHARBONNIERES-LES-BAINS", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 84495737, "netIncome": 3817639, "revenueDisclosed": true },
  "vatNumber": "FR27387495799",
  "labels": ["Qualiopi", "training organization"]
}
```

`companyCategory` è la categoria INSEE dell'impresa nel suo complesso, gruppo compreso: una controllata da 100 a 199 persone può essere «GE» (grande impresa) per via del gruppo. Per la dimensione della singola società usate `employees`.

## L'input

Tutte le imprese di programmazione con 20-99 dipendenti in Alvernia-Rodano-Alpi e Occitania:

```json
{
  "nafCodes": ["62.01Z"],
  "regions": ["84", "76"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000
}
```

Impostate `findContacts` su `true` per aggiungere il sito web proprio, le e-mail e i telefoni di ogni impresa: un sito viene conservato solo quando riporta il SIREN dell'impresa, cosa che la legge francese impone. La [pagina di esempio](/examples/france-companies/) (in inglese) ha un file di output reale, e la [guida all'API dei dati sulle imprese francesi](/it/api-dati-imprese-francesi) confronta gli altri modi di ottenere gli stessi dati.

## Prezzi

4 $ ogni 1.000 imprese, più 25 $ ogni 1.000 imprese solo quando vengono trovati sito web e contatti, e 0,003 $ per avvio di esecuzione. Le 2.244 imprese di programmazione con 10 dipendenti o più costano circa 9 $ senza contatti. Nessun abbonamento.

## Domande frequenti

**Posso vedere chi assume o chi raccoglie fondi?**
Non direttamente: il registro dà classi di dipendenti, date di costituzione e bilanci pubblicati. Pianificate la stessa ricerca ogni mese con un nome di monitor per vedere le imprese che hanno cambiato classe di dipendenti, indirizzo o forma giuridica.

**Perché i conteggi per dipartimento sommati superano il totale nazionale?**
Perché un'impresa con uffici in più dipartimenti conta in ciascuno. Le cifre nazionali della tabella contano ogni impresa una sola volta. Per tenere solo le imprese con sede legale nella vostra zona, impostate `headquartersInArea` su `true`.

**Ci sono dati di bilancio per tutte le imprese?**
Solo per quelle che hanno pubblicato i bilanci. I bilanci riservati arrivano come `null`, non come 0, per distinguere «sconosciuto» da «zero».

**È legale usarlo per la prospezione?**
I dati SIRENE sono dati aperti pubblici sotto la Licence Ouverte. I nomi degli amministratori sono dati personali: usateli nel rispetto del GDPR (legittimo interesse, diritto di opposizione). Le imprese che hanno chiesto di non essere diffuse non vengono restituite.

*Fonte dei dati: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Nessun legame con INSEE o con qualsiasi banca dati sulle imprese. Questa pagina esiste anche [in inglese](/guides/french-software-companies-list); una panoramica in francese è su [/fr/entreprises](/fr/entreprises).*
