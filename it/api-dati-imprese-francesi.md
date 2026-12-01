---
lang: it
ref: fr-companies-api
title: API dati imprese francesi: esportare SIRENE per codice NAF
description: >-
  Esporta le imprese francesi dal registro ufficiale SIRENE per codice NAF, zona e dipendenti, con amministratori, partita IVA e contatti verificati. Si paga per impresa.
---
# API dei dati sulle imprese francesi: esportare il registro SIRENE per attività, zona e dimensione

Ogni impresa in Francia ha un numero SIREN e una scheda nel registro nazionale: codice di attività (NAF), indirizzo della sede legale, classe di dipendenti, data di costituzione, forma giuridica e amministratori. I dati sono pubblici, gratuiti e aggiornati ogni giorno. La parte difficile è ottenerli sotto forma di elenco pulito: l'API ufficiale di ricerca risponde a una richiesta alla volta e si ferma a 10.000 risultati, i file completi sono grandi e grezzi, e nessuno dei due indica il sito web di un'impresa né come contattarla.

Questa guida confronta le opzioni con onestà e mostra dove si colloca il [French Companies Scraper](https://apify.com/euroscrape/france-companies). È uno strumento non ufficiale che gira su Apify e legge i dati aperti ufficiali. Questa pagina esiste anche [in inglese](/guides/french-company-data-api) e [in francese](/fr/entreprises).

Per sapere quante imprese conta un settore in un dipartimento, il [contatore di imprese](/tools/french-company-counter) gratuito (in inglese) interroga il registro in tempo reale.

## Le opzioni per ottenere dati sulle imprese francesi

- **L'API ufficiale Recherche d'entreprises** (gestita dall'agenzia digitale del governo francese). Gratuita, senza chiave, con gli stessi dati dell'elenco pubblico annuaire-entreprises.data.gouv.fr. Ideale per consultare un SIREN noto o fare una piccola ricerca. Ogni ricerca si ferma a 10.000 risultati, e paginazione, limiti di frequenza e pulizia dei codici restano a carico vostro.
- **L'API SIRENE dell'INSEE e i file completi.** Fonte di riferimento e gratuita, con un account per l'API. I file completi contengono tutte le imprese e tutte le unità locali, ma bisogna scaricare ed elaborare file grandi e poi incrociarli con altre fonti per avere amministratori o bilanci.
- **Banche dati commerciali sulle imprese.** Servizi in abbonamento costruiti sugli stessi registri, con un'interfaccia curata, bilanci ed esportazioni. Vanno bene quando servono i loro extra e li si usa ogni giorno.
- **Il French Companies Scraper su Apify.** Un input con filtri (codici NAF o una parola chiave, dipartimenti, codici postali, regioni, dipendenti, fatturato, data di costituzione, forma giuridica, marchi ufficiali) e un record pulito per impresa. Quando una ricerca supererebbe il tetto dei 10.000 risultati, la suddivide da solo per dipartimento, classe di dipendenti e attività, così si può esportare un settore intero. Si paga per impresa, senza abbonamento.

Usate l'API ufficiale quando vi serve una sola impresa o una piccola richiesta gratuita. Usate lo scraper quando vi serve un elenco per le vendite, l'analisi di mercato o la verifica dei fornitori, in un foglio di calcolo o direttamente nel CRM.

**Per settore, con conteggi reali del registro:** [idraulici ed elettricisti, con il marchio RGE](/it/elenco-idraulici-elettricisti-francesi) · [ristoranti](/it/database-ristoranti-francesi) · [aziende di software](/it/elenco-aziende-software-francesi).

## Che cosa contiene un record

SIREN, denominazione, stato, data di costituzione ed età dell'impresa, forma giuridica, categoria d'impresa (PMI, media, grande), codice NAF con descrizione, classe di dipendenti con limiti numerici, sede legale con SIRET, indirizzo, dipartimento, regione e coordinate, le unità locali che corrispondono alla vostra zona, ultimo fatturato e risultato netto quando pubblicati (i bilanci riservati arrivano come `null`, non come 0), la partita IVA comunitaria, marchi ufficiali come RGE, contratti collettivi e link all'elenco pubblico. Gli amministratori sono inclusi quando il registro li indica.

Tre opzioni aggiungono ciò che il registro non dà:

- **Sito web e contatti.** L'Actor cerca il sito web proprio dell'impresa e lo conserva come `verified_siren` solo quando il SIREN dell'impresa compare sul sito, cosa che la legge francese impone a ogni sito aziendale. Poi legge e-mail, telefoni e profili social dalla home page, dalle note legali e dalla pagina dei contatti.
- **Controllo delle procedure concorsuali (BODACC).** Un'impresa in liquidazione risulta ancora attiva in SIRENE finché non viene cancellata. Il controllo aggiunge procedure di salvaguardia, amministrazione controllata, liquidazione e piani giudiziari, con le date e un link all'avviso ufficiale, per toglierle da un elenco di prospect o tenere solo quelle in un monitoraggio del rischio.
- **Verifica dell'impresa (KYB).** La partita IVA viene convalidata in VIES, il registro della Commissione europea, e un elenco `riskFlags` riporta fatti semplici: attività cessata, sede chiusa, procedura giudiziaria in corso, partita IVA non valida, costituita da meno di sei mesi, perdita netta, nessun bilancio da tre anni.

## Un esempio reale

Da un'esecuzione del 29 settembre 2026, un record, abbreviato. Il registro cambia ogni giorno: questi valori valgono solo per quell'esecuzione.

```json
{
  "siren": "501542021",
  "name": "SYSTEMES SOLAIRES",
  "status": "active",
  "createdAt": "2007-12-07",
  "legalForm": { "code": "5599", "label": "SA à conseil d'administration (s.a.i.)" },
  "companyCategory": "PME",
  "nafCode": "43.22B",
  "nafLabel": "Travaux d’installation d’équipements thermiques et de climatisation",
  "employees": { "code": "12", "label": "20 à 49 salariés", "min": 20, "max": 49, "year": 2023 },
  "openEstablishmentsCount": 251,
  "headquarters": { "siret": "50154202100057", "city": "COURNON-D'AUVERGNE", "department": "63", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 36754436, "netIncome": 9196836 },
  "vatNumber": "FR02501542021",
  "labels": ["RGE"]
}
```

E ciò che possono dire poche esecuzioni: il 2 novembre 2026, sei esecuzioni sul codice NAF 10.71C (panifici) hanno mostrato che, in sei grandi dipartimenti, circa un panificio su dieci è stato costituito dopo il 1º gennaio 2025, dal 7,7 % in Gironda all'11,7 % nelle Bocche del Rodano, per lo più come SAS. Ogni esecuzione è durata da 21 a 70 secondi. Altri numeri come questi si trovano negli [articoli](/articles/) (in inglese).

## L'input

Tutte le imprese idrauliche (NAF 43.22A) con 10-49 dipendenti nell'Isère, con sito web e contatti:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["38"],
  "employeeRanges": ["11", "12"],
  "maxItems": 100,
  "findContacts": true
}
```

La [pagina di esempio](/examples/france-companies/) (in inglese) mostra questo input con un file di output reale. Pianificate la stessa ricerca ogni settimana con un nome di monitor e riceverete solo le imprese nuove e quelle i cui dati chiave sono cambiati (stato, amministratori, indirizzo, attività, dipendenti o forma giuridica), con avvisi su Telegram, Discord, Slack o un webhook.

## Prezzi

4 $ ogni 1.000 imprese, più 25 $ ogni 1.000 imprese solo quando vengono trovati sito web e contatti, e 0,003 $ per avvio di esecuzione. I controlli sulle procedure concorsuali e sull'IVA non costano nulla in più. Non c'è abbonamento: un elenco di 500 imprese senza contatti costa circa 2 $.

## Domande frequenti

**È legale usare i dati sulle imprese francesi?**
I dati SIRENE e RNE sono dati aperti pubblici sotto la Licence Ouverte. I nomi degli amministratori sono dati personali: usateli nel rispetto del GDPR, per esempio per la prospezione B2B con un legittimo interesse e un diritto di opposizione. Le imprese che hanno chiesto di non essere diffuse non vengono restituite.

**Posso ottenere più di 10.000 imprese?**
Sì. Quando una ricerca supererebbe il tetto ufficiale, l'Actor la suddivide per dipartimento, classe di dipendenti e attività e unisce i risultati.

**Quanto sono aggiornati i dati?**
L'API ufficiale è aggiornata ogni giorno a partire da INSEE e INPI, e ogni esecuzione la legge in tempo reale.

**Può chiamarlo un agente IA?**
Sì. Aggiungete `https://mcp.apify.com?tools=euroscrape/france-companies` a Claude, Cursor o qualsiasi client MCP, oppure chiamate `POST https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items` dal vostro codice.

*Fonte dei dati: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Nessun legame con INSEE, INPI o qualsiasi banca dati sulle imprese.*

Dovete controllare le partite IVA di un elenco di fornitori? Vedete il [controllo massivo delle partite IVA in VIES](/guides/bulk-vat-number-check) (in inglese).
