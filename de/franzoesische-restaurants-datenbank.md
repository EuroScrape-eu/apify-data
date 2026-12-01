---
lang: de
ref: fr-restaurants
title: Französische Restaurants: Datenbank nach Stadt und Größe
description: >-
  Französische Restaurantunternehmen aus dem amtlichen SIRENE-Register exportieren: nach Stadt, Département und Größe, mit Finanzdaten, USt-IdNr. und Labels.
---
# Datenbank französischer Restaurants: Restaurantunternehmen nach Stadt, Größe und Finanzdaten exportieren

Lebensmittelgroßhändler, Anbieter von Kassen- und Reservierungssoftware, Zahlungsdienstleister, Personalvermittler und Versicherer verkaufen alle an dieselben Kunden: französische Restaurants mit Personal. Das amtliche Unternehmensregister führt jedes davon, mit Tätigkeitscode, Größe, Hauptsitz und veröffentlichten Abschlüssen. Dieser Leitfaden nennt die echten Zahlen für die klassische Gastronomie (NAF-Code 56.10A) und zeigt, wie man sie mit dem [French Companies Scraper](https://apify.com/euroscrape/france-companies) exportiert, einem inoffiziellen Werkzeug auf Apify, das die amtlichen offenen Daten liest.

## Wie viele es sind (amtliches Register, 9. November 2026)

Zahlen aus der staatlichen API Recherche d'entreprises, aktive Unternehmen mit NAF-Code 56.10A, abgerufen am 9. November 2026:

| Größe | Restaurantunternehmen |
|---|---|
| 1 bis 9 Beschäftigte | über 30.000 (die amtliche Suche zählt in jeder der drei Klassen nur bis 10.000) |
| 10 bis 19 Beschäftigte | 9.096 |
| 20 bis 49 Beschäftigte | 3.169 |
| 50 Beschäftigte oder mehr | 353 |

Mehr als 42.000 Unternehmen der klassischen Gastronomie haben also Beschäftigte, und 12.618 davon haben 10 oder mehr: die mittelgroßen Unabhängigen und kleinen Gruppen, die Software, Ausstattung und Dienstleistungen kaufen.

Wo sie sitzen, gezählt werden Unternehmen mit Beschäftigten, die ihren Hauptsitz oder eine Betriebsstätte im Département haben: Paris (8.720), Bouches-du-Rhône (2.292), Hauts-de-Seine (2.200), Rhône (2.152), Alpes-Maritimes (2.060) und Nord (1.765). Schnellgastronomie hat einen eigenen Code (56.10C) und lässt sich derselben Suche hinzufügen.

## Ein echter Datensatz

Aus einem Lauf vom 9. November 2026 (klassische Gastronomie, Paris, 50 bis 199 Beschäftigte), ein Datensatz, gekürzt; die Namen der Geschäftsführer sind hier weggelassen:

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

Die Zahl der offenen Betriebsstätten unterscheidet ein einzelnes Restaurant von einer Gruppe (hier 29 Standorte). Im selben Lauf trug ein anderes Pariser Restaurantunternehmen das Bio-Label aus dem Register der Agence Bio.

## Die Eingabe

Alle Unternehmen der klassischen Gastronomie mit 20 bis 99 Beschäftigten in Paris und den Hauts-de-Seine, mit Website und Kontakten:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["75", "92"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000,
  "findContacts": true
}
```

Eine Website wird nur behalten, wenn sie die SIREN-Nummer des Unternehmens zeigt, wie es das französische Recht für Unternehmenswebsites verlangt; E-Mails, Telefonnummern und Social-Media-Links werden dann von dort gelesen. Umsatz und Jahresergebnis kommen zurück, wenn das Unternehmen seine Abschlüsse veröffentlicht hat, und als `null` (nie 0), wenn sie vertraulich sind. Die [Beispielseite](/examples/france-companies/) (auf Englisch) enthält eine echte Ausgabedatei, und der [Leitfaden zu französischen Firmendaten per API](/de/franzoesische-firmendaten-api) vergleicht die anderen Wege zu denselben Daten.

## Preise

4 $ pro 1.000 Unternehmen, dazu 25 $ pro 1.000 Unternehmen nur dann, wenn Website und Kontakte gefunden werden, und 0,003 $ pro Laufstart. Die 3.169 Restaurants mit 20 bis 49 Beschäftigten kosten ohne Kontakte etwa 12,70 $. Kein Abonnement.

## FAQ

**Listet der Actor jedes Restaurant einer Straße auf, wie eine Karte?**
Nein. Er listet Unternehmen, die mit einem Gastronomie-Tätigkeitscode eingetragen sind, mit ihrem Hauptsitz und den Betriebsstätten in Ihrem Gebiet. Für Lokale mit Bewertungen und Öffnungszeiten nehmen Sie ein Google-Maps-Werkzeug; für das Unternehmen dahinter (Firmenname, Größe, Abschlüsse, USt-IdNr.) das Register.

**Warum ergeben die Zahlen nach Département zusammen mehr als die landesweite Summe?**
Weil eine Gruppe mit Restaurants in mehreren Départements in jedem davon zählt. Die landesweiten Zahlen in der Tabelle zählen jedes Unternehmen einmal. Um nur Unternehmen mit Hauptsitz in Ihrem Gebiet zu behalten, setzen Sie `headquartersInArea` auf `true`.

**Bekomme ich nur neu eröffnete Restaurants?**
Ja: Setzen Sie `createdAfter`, oder geben Sie der Suche einen Monitornamen und planen Sie sie wöchentlich. Dann erhalten Sie nur neue Unternehmen, mit Benachrichtigung über Telegram, Slack, Discord oder einen Webhook.

**Ist die Nutzung für die Vertriebsakquise erlaubt?**
SIRENE-Daten sind offene Daten unter der Licence Ouverte. Namen von Geschäftsführern sind personenbezogene Daten: Verwenden Sie sie im Einklang mit der DSGVO (berechtigtes Interesse, Widerspruchsmöglichkeit). Unternehmen, die der Veröffentlichung widersprochen haben, werden nicht geliefert.

*Datenquelle: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Keine Verbindung zu INSEE oder einer Firmendatenbank. Diese Seite gibt es auch [auf Englisch](/guides/french-restaurants-database); eine französische Übersicht steht unter [/fr/entreprises](/fr/entreprises).*
