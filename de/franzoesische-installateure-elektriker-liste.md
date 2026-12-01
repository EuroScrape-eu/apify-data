---
lang: de
ref: fr-plumbers
title: Französische Installateure und Elektriker: Liste mit RGE-Status
description: >-
  Französische Sanitär- und Elektrobetriebe aus dem amtlichen SIRENE-Register exportieren: nach Gebiet und Größe, mit RGE-Label, USt-IdNr. und Finanzdaten.
---
# Liste französischer Installateure und Elektriker: Betriebe nach Gebiet, Größe und RGE-Label exportieren

Wer Wärmepumpen, Heizkessel, Werkzeug, Software oder Versicherungen an französische Handwerksbetriebe verkauft, steht zuerst vor einer Frage: Wer sind sie, und wie viele? Das amtliche Unternehmensregister beantwortet sie kostenlos, sofern man die Daten als Liste herausbekommt. Dieser Leitfaden nennt die echten Zahlen für zwei Gewerke, Sanitärinstallation (NAF-Code 43.22A) und Elektroinstallation (NAF-Code 43.21A), und zeigt, wie man sie mit dem [French Companies Scraper](https://apify.com/euroscrape/france-companies) exportiert, einem inoffiziellen Werkzeug auf Apify, das die amtlichen offenen Daten liest.

## Wie viele es sind (amtliches Register, 9. November 2026)

Zahlen aus der staatlichen API Recherche d'entreprises, nur aktive Unternehmen, abgerufen am 9. November 2026:

| | Sanitär (43.22A) | Elektro (43.21A) |
|---|---|---|
| Unternehmen mit 1 bis 2 Beschäftigten | 8.499 | über 10.000 |
| 3 bis 5 Beschäftigte | 3.649 | 5.611 |
| 6 bis 9 Beschäftigte | 1.660 | 2.752 |
| 10 Beschäftigte oder mehr | 1.454 | 3.299 |
| Mit RGE-Label (jede Größe) | 6.965 | 5.607 |
| RGE und 10 Beschäftigte oder mehr | 907 | 1.089 |

Das sind 15.262 Sanitärbetriebe mit Beschäftigten und mehr als 21.000 Elektrobetriebe (die amtliche Suche zählt in der kleinsten Größenklasse nur bis 10.000). Das RGE-Label („Reconnu Garant de l'Environnement“) brauchen französische Haushalte, um staatliche Förderung für energetische Sanierungen zu erhalten: Ein RGE-Betrieb ist der natürliche Kunde für Wärmepumpen, Dämmung und Solartechnik.

Wo sie sitzen, gezählt werden Unternehmen mit Beschäftigten, die ihren Hauptsitz oder eine Betriebsstätte im Département haben: Bei Sanitär führen Paris (782), Seine-Saint-Denis (760), Val-de-Marne (557), Bouches-du-Rhône (551) und Val-d'Oise (541); bei Elektro Seine-Saint-Denis (1.365), Paris (1.112), Rhône (1.014), Val-d'Oise (982) und Bouches-du-Rhône (957).

## Ein echter Datensatz

Aus einem Lauf vom 9. November 2026 (Sanitär, Rhône, 10 bis 49 Beschäftigte, nur RGE), ein Datensatz, gekürzt; die Namen der Geschäftsführer sind hier weggelassen:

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

Eine Suche nach Département liefert auch Unternehmen, deren Hauptsitz woanders liegt, die aber eine Betriebsstätte im Gebiet haben; diese Betriebsstätte wird mit aufgeführt. Im selben Lauf kam ein Unternehmen mit Sitz in Paris wegen seines Standorts im Rhône zurück.

## Die Eingabe

Alle RGE-Sanitärbetriebe mit 10 bis 49 Beschäftigten im Rhône:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["69"],
  "employeeRanges": ["11", "12"],
  "labels": ["rge"],
  "maxItems": 500
}
```

Ergänzen Sie `"43.21A"` in `nafCodes` für Elektriker, `"43.22B"` für Heizungs- und Klimainstallateure, oder geben Sie mehrere Départements an. Setzen Sie `findContacts` auf `true`, um die eigene Website, E-Mails und Telefonnummern jedes Unternehmens zu ergänzen: Eine Website wird nur behalten, wenn sie die SIREN-Nummer des Unternehmens zeigt, wie es das französische Recht verlangt. Die [Beispielseite](/examples/france-companies/) (auf Englisch) enthält eine echte Ausgabedatei, und der [Leitfaden zu französischen Firmendaten per API](/de/franzoesische-firmendaten-api) vergleicht die anderen Wege zu denselben Daten.

## Preise

4 $ pro 1.000 Unternehmen, dazu 25 $ pro 1.000 Unternehmen nur dann, wenn Website und Kontakte gefunden werden, und 0,003 $ pro Laufstart. Die 907 RGE-Sanitärbetriebe mit 10 Beschäftigten oder mehr kosten ohne Kontakte etwa 3,60 $. Kein Abonnement.

## FAQ

**Steht das RGE-Label in den amtlichen Daten?**
Ja. Das staatliche Verzeichnis kennzeichnet Unternehmen mit RGE-Label, und der Actor gibt es in `labels` zurück und kann danach filtern (`"labels": ["rge"]`).

**Warum ergeben die Zahlen nach Département zusammen mehr als die landesweite Summe?**
Weil ein Unternehmen mit Standorten in mehreren Départements in jedem davon zählt. Die landesweiten Zahlen in der Tabelle zählen jedes Unternehmen einmal. Um nur Unternehmen mit Hauptsitz in Ihrem Gebiet zu behalten, setzen Sie `headquartersInArea` auf `true`.

**Bekomme ich nur neue Betriebe?**
Ja: Setzen Sie `createdAfter`, oder geben Sie der Suche einen Monitornamen und planen Sie sie wöchentlich. Dann erhalten Sie nur Unternehmen, die noch nicht geliefert wurden, mit Benachrichtigung über Telegram, Slack, Discord oder einen Webhook.

**Darf ich die Daten für die Akquise nutzen?**
SIRENE-Daten sind offene Daten unter der Licence Ouverte. Namen von Geschäftsführern sind personenbezogene Daten: Verwenden Sie sie im Einklang mit der DSGVO (berechtigtes Interesse, Widerspruchsmöglichkeit). Unternehmen, die der Veröffentlichung widersprochen haben, werden nicht geliefert.

*Datenquelle: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Keine Verbindung zu INSEE, ADEME oder einer Firmendatenbank. Diese Seite gibt es auch [auf Englisch](/guides/french-plumbers-electricians-list); eine französische Übersicht steht unter [/fr/entreprises](/fr/entreprises).*
