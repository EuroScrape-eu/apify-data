---
lang: de
ref: fr-companies-api
title: Französische Firmendaten per API: SIRENE-Export nach NAF-Code
description: >-
  Französische Unternehmen aus dem amtlichen SIRENE-Register exportieren: nach NAF-Code, Gebiet und Größe, mit Geschäftsführern, USt-IdNr. und geprüften Kontakten.
---
# Französische Firmendaten per API: das SIRENE-Register nach Branche, Gebiet und Größe exportieren

Jedes Unternehmen in Frankreich hat eine SIREN-Nummer und einen Eintrag im nationalen Register: Tätigkeitscode (NAF), Anschrift des Hauptsitzes, Beschäftigtenklasse, Gründungsdatum, Rechtsform und Geschäftsführer. Die Daten sind öffentlich, kostenlos und werden täglich aktualisiert. Schwierig ist nur, sie als saubere Liste herauszubekommen: Die amtliche Such-API beantwortet eine Anfrage nach der anderen und hört bei 10.000 Treffern auf, die Gesamtdateien sind groß und roh, und nichts davon nennt die Website eines Unternehmens oder einen Weg, es zu erreichen.

Dieser Leitfaden vergleicht die Möglichkeiten ehrlich und zeigt, wo der [French Companies Scraper](https://apify.com/euroscrape/france-companies) seinen Platz hat. Er ist ein inoffizielles Werkzeug, das auf Apify läuft und die amtlichen offenen Daten liest. Diese Seite gibt es auch [auf Englisch](/guides/french-company-data-api) und [auf Französisch](/fr/entreprises).

Wie viele Unternehmen eine Branche in einem Département zählt, zeigt der kostenlose [Unternehmenszähler](/tools/french-company-counter) (auf Englisch): Er fragt das Register live ab.

## Die Möglichkeiten für französische Firmendaten

- **Die amtliche API Recherche d'entreprises** (betrieben von der Digitalbehörde der französischen Regierung). Kostenlos, ohne Schlüssel, mit denselben Daten wie das öffentliche Verzeichnis annuaire-entreprises.data.gouv.fr. Ideal, um eine bekannte SIREN-Nummer nachzuschlagen oder eine kleine Suche auszuführen. Jede Suche endet bei 10.000 Treffern, und um Seitenwechsel, Abfragelimits und die Bereinigung der Codes kümmern Sie sich selbst.
- **Die SIRENE-API des INSEE und die Gesamtdateien.** Maßgeblich und kostenlos, für die API mit Konto. Die Gesamtdateien enthalten jedes Unternehmen und jede Betriebsstätte, aber Sie laden große Dateien herunter, verarbeiten sie und verknüpfen sie für Geschäftsführer oder Finanzen mit weiteren Quellen.
- **Kommerzielle Firmendatenbanken.** Abonnementdienste auf Grundlage derselben Register, mit ausgefeilter Oberfläche, Jahresabschlüssen und Exporten. Passend, wenn Sie deren Extras brauchen und täglich damit arbeiten.
- **Der French Companies Scraper auf Apify.** Eine Eingabe mit Filtern (NAF-Codes oder ein Stichwort, Départements, Postleitzahlen, Regionen, Beschäftigtenzahl, Umsatz, Gründungsdatum, Rechtsform, amtliche Labels), ein sauberer Datensatz pro Unternehmen. Würde eine Suche die Grenze von 10.000 Treffern überschreiten, teilt er sie selbst nach Département, Beschäftigtenklasse und Tätigkeit auf, sodass Sie eine ganze Branche exportieren können. Bezahlt wird pro Unternehmen, ohne Abonnement.

Nehmen Sie die amtliche API, wenn Sie ein einzelnes Unternehmen oder eine kleine kostenlose Abfrage brauchen. Nehmen Sie den Scraper, wenn Sie eine Liste für Vertrieb, Marktübersicht oder Lieferantenprüfung brauchen, als Tabelle oder direkt im CRM.

**Nach Branche, mit echten Zahlen aus dem Register:** [Installateure und Elektriker, mit RGE-Label](/de/franzoesische-installateure-elektriker-liste) · [Restaurants](/de/franzoesische-restaurants-datenbank) · [Softwareunternehmen](/de/franzoesische-softwareunternehmen-liste).

## Was ein Datensatz enthält

SIREN, Name, Status, Gründungsdatum und Alter des Unternehmens, Rechtsform, Unternehmenskategorie (KMU, mittelgroß, groß), NAF-Code mit Bezeichnung, Beschäftigtenklasse mit Zahlengrenzen, Hauptsitz mit SIRET, Anschrift, Département, Region und Koordinaten, die Betriebsstätten, die zu Ihrem Gebiet passen, letzter Umsatz und Jahresergebnis, sofern veröffentlicht (vertrauliche Abschlüsse kommen als `null` zurück, nicht als 0), die europäische USt-IdNr., amtliche Labels wie RGE, Tarifverträge und Links zum öffentlichen Verzeichnis. Geschäftsführer sind enthalten, wenn das Register sie nennt.

Drei Optionen ergänzen, was das Register nicht liefert:

- **Website und Kontakte.** Der Actor sucht die eigene Website des Unternehmens und behält sie nur dann als `verified_siren`, wenn die SIREN-Nummer des Unternehmens auf der Website steht, wie es das französische Recht für jede Unternehmenswebsite verlangt. Anschließend liest er E-Mails, Telefonnummern und Social-Media-Links von Startseite, Impressum und Kontaktseite.
- **Insolvenzprüfung (BODACC).** Ein Unternehmen in Liquidation erscheint in SIRENE noch als aktiv, bis es gelöscht wird. Die Prüfung ergänzt Schutzverfahren, Sanierungsverfahren, Liquidation und gerichtliche Pläne mit Datum und Link zur amtlichen Bekanntmachung, damit Sie solche Unternehmen aus einer Akquiseliste streichen oder für eine Risikobeobachtung gerade sie behalten können.
- **Unternehmensprüfung (KYB).** Die USt-IdNr. wird in VIES geprüft, dem Register der Europäischen Kommission, und eine Liste `riskFlags` nennt nüchterne Fakten: Tätigkeit eingestellt, Hauptsitz geschlossen, Gerichtsverfahren, USt-IdNr. ungültig, vor weniger als sechs Monaten gegründet, Jahresfehlbetrag, seit drei Jahren keine Abschlüsse.

## Ein echtes Beispiel

Aus einem Lauf vom 29. September 2026, ein Datensatz, gekürzt. Das Register ändert sich täglich: Diese Werte gelten nur für diesen Lauf.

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

Und was ein paar Läufe zeigen können: Am 2. November 2026 ergaben sechs Läufe mit dem NAF-Code 10.71C (Bäckereien), dass in sechs großen Départements etwa jede zehnte Bäckerei nach dem 1. Januar 2025 gegründet wurde, von 7,7 % in der Gironde bis 11,7 % in den Bouches-du-Rhône, die meisten als SAS. Jeder Lauf dauerte 21 bis 70 Sekunden. Mehr solche Zahlen stehen in den [Artikeln](/articles/) (auf Englisch).

## Die Eingabe

Alle Sanitärbetriebe (NAF 43.22A) mit 10 bis 49 Beschäftigten im Département Isère, mit Website und Kontakten:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["38"],
  "employeeRanges": ["11", "12"],
  "maxItems": 100,
  "findContacts": true
}
```

Die [Beispielseite](/examples/france-companies/) (auf Englisch) zeigt diese Eingabe mit einer echten Ausgabedatei. Planen Sie dieselbe Suche wöchentlich mit einem Monitornamen, dann erhalten Sie nur neue Unternehmen und solche, deren Kerndaten sich geändert haben (Status, Geschäftsführer, Anschrift, Tätigkeit, Beschäftigtenklasse oder Rechtsform), mit Benachrichtigung über Telegram, Discord, Slack oder einen Webhook.

## Preise

4 $ pro 1.000 Unternehmen, dazu 25 $ pro 1.000 Unternehmen nur dann, wenn Website und Kontakte gefunden werden, und 0,003 $ pro Laufstart. Insolvenz- und USt-Prüfung kosten nichts extra. Es gibt kein Abonnement: Eine Liste von 500 Unternehmen ohne Kontakte kostet etwa 2 $.

## FAQ

**Darf man französische Firmendaten verwenden?**
Die Daten aus SIRENE und RNE sind offene Daten unter der Licence Ouverte. Namen von Geschäftsführern sind personenbezogene Daten: Verwenden Sie sie im Einklang mit der DSGVO, zum Beispiel für B2B-Akquise mit berechtigtem Interesse und Widerspruchsmöglichkeit. Unternehmen, die der Veröffentlichung widersprochen haben, werden nicht geliefert.

**Bekomme ich mehr als 10.000 Unternehmen?**
Ja. Würde eine Suche die amtliche Grenze überschreiten, teilt der Actor sie nach Département, Beschäftigtenklasse und Tätigkeit auf und führt die Ergebnisse zusammen.

**Wie aktuell sind die Daten?**
Die amtliche API wird täglich aus den Beständen von INSEE und INPI aktualisiert, und jeder Lauf liest sie live.

**Kann ein KI-Agent den Actor aufrufen?**
Ja. Fügen Sie `https://mcp.apify.com?tools=euroscrape/france-companies` in Claude, Cursor oder einem anderen MCP-Client hinzu, oder rufen Sie `POST https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items` aus Ihrem Code auf.

*Datenquelle: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Keine Verbindung zu INSEE, INPI oder einer Firmendatenbank.*

Sie müssen die USt-IdNrn. einer Lieferantenliste prüfen? Siehe [USt-IdNrn. in großer Zahl gegen VIES prüfen](/guides/bulk-vat-number-check) (auf Englisch).
