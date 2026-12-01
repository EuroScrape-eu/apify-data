---
lang: de
title: Neue Firmen Schweiz Liste: SHAB-Neueintragungen als CSV
description: Neue Firmen der Schweiz aus dem SHAB (Handelsregister): UID, Rechtsform, Kanton, Adresse, Zweck, Kapital. Filter nach Kanton. Die ersten 20 gratis.
---
# Neue Firmen in der Schweiz: die Liste der Handelsregister-Neueintragungen

Jede neue Firma in der Schweiz wird im Schweizerischen Handelsamtsblatt (SHAB, auf Französisch FOSC, auf Italienisch FUSC) veröffentlicht. Das Blatt ist öffentlich, aber es ist für das Lesen einzelner Meldungen gebaut, nicht für Listen: Wer wissen will, welche AG und GmbH diese Woche in Zürich, Genf oder der Waadt gegründet wurden, klickt sich durch Meldung für Meldung.

Diese Seite zeigt ehrlich, welche Wege es zu **neuen Firmen in der Schweiz** gibt und wo der [Swiss Company Registry Scraper](https://apify.com/euroscrape/switzerland-companies) passt. Er ist ein inoffizielles Werkzeug auf Apify und liest die offizielle Veröffentlichungsschnittstelle des Amtsblattportals.

## Die Möglichkeiten im Überblick

- **Zefix** (zefix.ch), die zentrale Firmensuche des Bundes. Kostenlos und amtlich, ideal, um eine bestimmte Firma nachzuschlagen. Für Listen neuer Firmen mit Zweck, Adresse und Kapital ist sie nicht gedacht.
- **Das SHAB auf shab.ch** und die kantonalen Handelsregisterämter. Hier steht die Originalmeldung, sinnvoll zum Lesen und Zitieren einzelner Einträge.
- **Kommerzielle Firmendatenbanken.** Abonnements mit Suche, Kontaktdaten und Bonitätsangaben. Sinnvoll, wenn Sie deren Zusatzdaten täglich brauchen.
- **Der Swiss Company Registry Scraper.** Eine Eingabe mit Filtern (Zeitraum, Kantone, Rechtsform, Stichwörter im Zweck), eine saubere Zeile pro Meldung, Export als CSV, Excel oder JSON. Abgerechnet wird pro Firma, ohne Abonnement.

Nutzen Sie Zefix oder das SHAB, wenn es um eine einzelne Firma geht. Nutzen Sie den Scraper, wenn Sie **alle Neueintragungen** eines Kantons oder einer Branche als Tabelle brauchen, zum Beispiel für Vertrieb, Treuhänder, Banken, Versicherer oder Marktbeobachtung.

Er liefert keine E-Mail-Adressen oder Telefonnummern, denn das Handelsregister veröffentlicht sie nicht, und er ist nicht dafür gedacht, eine bestehende Firma anhand ihres Namens abzufragen.

## Schweizerisches Handelsamtsblatt: Neueintragungen als Liste statt Einzelmeldungen

Im Schweizerischen Handelsamtsblatt steht jede Neueintragung als einzelne Meldung. Wie viel an einem Tag zusammenkommt, zeigt die Ausgabe vom Freitag, 6. November 2026: 236 Meldungen zu neuen Firmen, davon 47 aus Zürich, 22 aus der Waadt, je 20 aus Genf und dem Aargau und je 18 aus Zug und Bern. 99 davon waren eine GmbH, 78 ein Einzelunternehmen und 35 eine AG. In der Woche vom 2. bis 6. November 2026 waren es 1050 neue Firmen.

Als Liste lässt sich das nach Kanton, Ort, Rechtsform, Kapital und Stichwort im Zweck eingrenzen und als CSV oder Excel weiterverarbeiten. Die Sprache der Meldung bleibt erhalten: Der Zweck steht auf Deutsch, Französisch oder Italienisch, so wie er veröffentlicht wurde.

## Was eine Zeile enthält

Firmenname, UID, Rechtsform (auch als Code), Sitz und Kanton, Adresse, Zweck, Stamm- oder Aktienkapital und das einbezahlte Kapital, das zuständige Handelsregisteramt, Sprache der Meldung, Publikations- und Journaldatum sowie Links zur Originalmeldung. Jeder Lauf endet mit einer kostenlosen Zusammenfassung nach Kanton, Rechtsform und Sprache.

Wie viele Firmen in jedem Kanton neu eingetragen werden, Tag für Tag und werktäglich aktualisiert: [neue Firmen pro Kanton](/de/neue-firmen/).

## Ein echtes Beispiel

Aus dem SHAB vom 6. November 2026, eine Neugründung in Genf (gekürzt):

```json
{
  "type": "incorporation",
  "name": "FB Création SARL",
  "uid": "CHE-234.177.761",
  "legalForm": "Limited liability company (GmbH / Sàrl)",
  "seat": "Genève",
  "canton": "GE",
  "addressLine": "Rue de Lyon 45, 1203 Genève",
  "capitalChf": 20000,
  "capitalPaidChf": 20000,
  "registryOffice": "Registre du commerce du Canton de Genève",
  "language": "fr",
  "publicationDate": "2026-11-06",
  "journalDate": "2026-11-03"
}
```

Gezeigt wird eine Firmenmeldung; Personennamen sind in dieser Beispieldatei nicht enthalten. Die vollständigen Dateien liegen auf der [Beispielseite](/examples/switzerland-companies/). Zur Herkunft der Daten lesen Sie auch unseren Leitfaden [Swiss company data: Zefix und SOGC](/guides/swiss-company-data-sogc) (englisch).

## In drei Schritten zur Liste

1. Öffnen Sie den [Swiss Company Registry Scraper](https://apify.com/euroscrape/switzerland-companies) auf Apify (ein kostenloses Konto genügt).
2. Wählen Sie Zeitraum, Kantone und Art der Meldung (Neugründung, Änderung, Löschung).
3. Starten Sie den Lauf und laden Sie die Tabelle herunter oder planen Sie ihn wöchentlich.

Eingabe für die Neugründungen der letzten sieben Tage in Zürich, Genf und der Waadt:

```json
{
  "daysBack": 7,
  "cantons": ["ZH", "GE", "VD"],
  "eventTypes": ["incorporation"],
  "maxItems": 50
}
```

Wer auch französische Firmen braucht, findet sie im Leitfaden zur [Datenbank französischer Firmen](/de/franzoesische-firmendaten-api).

## Preis

0,004 $ pro Firma plus 0,003 $ pro Lauf. Die ersten 20 Firmen jedes Laufs und die Zusammenfassung sind gratis. Kein Abonnement, und neue Apify-Konten erhalten monatlich Testguthaben.

## Häufige Fragen

**Woher stammen die Daten?**
Aus den amtlichen Veröffentlichungen des SHAB, abgerufen über das Amtsblattportal des Bundes. Das Werkzeug ist inoffiziell und nicht mit Bund oder Kantonen verbunden.

**Wie aktuell sind die Neueintragungen?**
So aktuell wie das SHAB selbst, das an Werktagen erscheint. Sie können den Lauf täglich oder wöchentlich planen.

**Kann ich nach Kanton oder Rechtsform filtern?**
Ja, nach Kanton, Zeitraum, Rechtsform (AG, GmbH und andere) und Stichwörtern im Zweck.

**Sind Kontaktdaten enthalten?**
Nein. Das Handelsregister veröffentlicht keine E-Mail-Adressen oder Telefonnummern.

**Gibt es die Liste kostenlos?**
Das SHAB selbst ist frei lesbar. Der Scraper macht daraus eine Tabelle; die ersten 20 Firmen jedes Laufs kosten nichts.

[Zum Swiss Company Registry Scraper auf Apify](https://apify.com/euroscrape/switzerland-companies)
