---
lang: de
ref: fr-software
title: Französische Softwareunternehmen: Liste nach Region und Größe
description: >-
  Französische Software- und IT-Unternehmen aus dem amtlichen SIRENE-Register exportieren: nach Region, Département und Größe, mit Finanzdaten und USt-IdNr.
---
# Liste französischer Softwareunternehmen: IT-Firmen nach Region, Größe und Finanzdaten exportieren

Personalvermittler, Investoren, SaaS-Anbieter und Agenturen, die Partner in Frankreich suchen, brauchen dieselbe Liste: Softwareunternehmen mit Personal, ihren Standort und ihre Größe. Das amtliche Unternehmensregister hat sie, unter dem NAF-Code 62.01Z (Programmierung). Dieser Leitfaden nennt die echten Zahlen und zeigt, wie man sie mit dem [French Companies Scraper](https://apify.com/euroscrape/france-companies) exportiert, einem inoffiziellen Werkzeug auf Apify, das die amtlichen offenen Daten liest.

## Wie viele es sind (amtliches Register, 9. November 2026)

Zahlen aus der staatlichen API Recherche d'entreprises, aktive Unternehmen mit NAF-Code 62.01Z, abgerufen am 9. November 2026:

| Größe | Softwareunternehmen |
|---|---|
| 1 bis 2 Beschäftigte | 5.285 |
| 3 bis 5 Beschäftigte | 2.064 |
| 6 bis 9 Beschäftigte | 1.185 |
| 10 bis 19 Beschäftigte | 1.138 |
| 20 bis 49 Beschäftigte | 758 |
| 50 Beschäftigte oder mehr | 348 |

Das sind 10.778 Programmierunternehmen mit Beschäftigten, 2.244 davon mit 10 oder mehr. Mehr als 10.000 weitere aktive Unternehmen mit diesem Code haben keine Beschäftigtenzahl im Register, und 652 melden null Beschäftigte (Freiberufler, Holdingstrukturen und neue Unternehmen): Lassen Sie den Größenfilter leer, um sie einzuschließen.

Insgesamt tragen etwa **101.200 verschiedene aktive Unternehmen** den Code 62.01Z (16. November 2026), gezählt nach SIREN. Eine einzige landesweite Suche zeigt das nicht, denn die API zählt nur bis 10.000. Wir haben eine Suche pro Département addiert, Paris nach Postleitzahl: Paris 27.885, Hauts-de-Seine 6.743, Rhône 5.553, Bouches-du-Rhône 4.168. Ein Unternehmen mit Niederlassungen in mehreren Départements zählt in jedem: Die Summe ergibt 125.100, ohne doppelte SIREN 101.200 (Paris: 23.667 verschiedene). Der [Zähler für französische Unternehmen](/tools/french-company-counter) rechnet diese Summe live für jeden NAF-Code nach.

Wo sie sitzen, gezählt werden Unternehmen mit Beschäftigten, die ihren Hauptsitz oder eine Betriebsstätte im Département haben: Paris (3.661), Hauts-de-Seine (1.295), Rhône (794), Bouches-du-Rhône (513), Val-de-Marne (485) und Gironde (463). Verwandte Codes passen in dieselbe Suche: 62.02A (IT-Beratung), 62.03Z (Betrieb von IT-Anlagen), 58.29C (Softwareverlag).

## Ein echter Datensatz

Aus einem Lauf vom 9. November 2026 (Code 62.01Z, Rhône, 50 bis 199 Beschäftigte), ein Datensatz, gekürzt; die Namen der Geschäftsführer sind hier weggelassen:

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

`companyCategory` ist die Kategorie des INSEE für das gesamte Unternehmen einschließlich Gruppe: Eine Tochter mit 100 bis 199 Personen kann wegen ihrer Gruppe „GE“ (Großunternehmen) sein. Für die Größe der Gesellschaft selbst nehmen Sie `employees`.

## Die Eingabe

Alle Programmierunternehmen mit 20 bis 99 Beschäftigten in Auvergne-Rhône-Alpes und Okzitanien:

```json
{
  "nafCodes": ["62.01Z"],
  "regions": ["84", "76"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000
}
```

Setzen Sie `findContacts` auf `true`, um die eigene Website, E-Mails und Telefonnummern jedes Unternehmens zu ergänzen: Eine Website wird nur behalten, wenn sie die SIREN-Nummer des Unternehmens zeigt, wie es das französische Recht verlangt. Die [Beispielseite](/examples/france-companies/) (auf Englisch) enthält eine echte Ausgabedatei, und der [Leitfaden zu französischen Firmendaten per API](/de/franzoesische-firmendaten-api) vergleicht die anderen Wege zu denselben Daten.

## Preise

4 $ pro 1.000 Unternehmen, dazu 25 $ pro 1.000 Unternehmen nur dann, wenn Website und Kontakte gefunden werden, und 0,003 $ pro Laufstart. Die 2.244 Programmierunternehmen mit 10 Beschäftigten oder mehr kosten ohne Kontakte etwa 9 $. Kein Abonnement.

## FAQ

**Sehe ich, wer einstellt oder Kapital aufnimmt?**
Nicht direkt: Das Register liefert Größenklassen, Gründungsdaten und veröffentlichte Abschlüsse. Planen Sie dieselbe Suche monatlich mit einem Monitornamen, um Unternehmen zu sehen, die Größenklasse, Anschrift oder Rechtsform gewechselt haben.

**Warum ergeben die Zahlen nach Département zusammen mehr als die landesweite Summe?**
Weil ein Unternehmen mit Büros in mehreren Départements in jedem davon zählt. Die landesweiten Zahlen in der Tabelle zählen jedes Unternehmen einmal. Um nur Unternehmen mit Hauptsitz in Ihrem Gebiet zu behalten, setzen Sie `headquartersInArea` auf `true`.

**Gibt es die Finanzzahlen für jedes Unternehmen?**
Nur für Unternehmen, die ihre Abschlüsse veröffentlicht haben. Vertrauliche Abschlüsse kommen als `null` zurück, nicht als 0, sodass sich „unbekannt“ von „null“ unterscheiden lässt.

**Ist die Nutzung für die Akquise erlaubt?**
SIRENE-Daten sind offene Daten unter der Licence Ouverte. Namen von Geschäftsführern sind personenbezogene Daten: Verwenden Sie sie im Einklang mit der DSGVO (berechtigtes Interesse, Widerspruchsmöglichkeit). Unternehmen, die der Veröffentlichung widersprochen haben, werden nicht geliefert.

*Datenquelle: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Keine Verbindung zu INSEE oder einer Firmendatenbank. Diese Seite gibt es auch [auf Englisch](/guides/french-software-companies-list); eine französische Übersicht steht unter [/fr/entreprises](/fr/entreprises).*
