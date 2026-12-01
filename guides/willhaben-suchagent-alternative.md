---
lang: de
title: Willhaben Suchagent Alternative: Anzeigen als Daten, API
description: Neue willhaben-Anzeigen und Preissenkungen als CSV, JSON oder Telegram-Alarm. Bezahlung pro Anzeige, ab 0,0002 $, Testguthaben bei Apify inklusive.
---
# Willhaben Suchagent Alternative: neue Anzeigen und Preissenkungen als Daten

Der Suchagent von willhaben ist praktisch: Sie speichern eine Suche, und willhaben meldet neue Anzeigen. Für viele Fälle reicht das völlig aus. Sobald Sie aber mehr wollen, als eine Benachrichtigung zu lesen, stößt er an Grenzen: Sie können die Treffer nicht als Tabelle exportieren, nicht mit Quadratmeterpreisen vergleichen, nicht automatisch in Ihr eigenes System schreiben und nicht gezielt auf Preissenkungen reagieren.

Diese Seite beschreibt ehrlich, wann der Suchagent genügt, welche Alternativen es gibt und wo der [willhaben Scraper](https://apify.com/euroscrape/willhaben-scraper) sinnvoll ist. Er ist ein inoffizielles Werkzeug, das auf Apify läuft und die öffentlichen Ergebnisseiten von willhaben.at liest, ohne Login.

## Wann der Suchagent genügt

- Sie suchen etwas Bestimmtes (eine Wohnung, ein Auto, ein Fahrrad) und wollen eine Nachricht, wenn etwas Neues erscheint.
- Sie brauchen keine Auswertung: Sie schauen sich die Anzeigen einzeln auf willhaben an.
- Sie haben ein willhaben-Konto und sind mit den Benachrichtigungen der App zufrieden.

In diesem Fall brauchen Sie nichts anderes. Der Suchagent ist kostenlos und kommt direkt von der Plattform.

## Wann eine Alternative sinnvoll ist

- **Export und Auswertung.** Sie wollen alle Mietwohnungen in Wien mit Zimmerzahl, Fläche und Preis pro m² in einer Tabelle, um Angebote zu vergleichen oder einen Markt zu beobachten.
- **Preissenkungen.** Sie wollen nur die Anzeigen sehen, deren Preis gefallen ist, mit altem und neuem Preis.
- **Automatisierung.** Die Daten sollen per Webhook, in Google Sheets, n8n, Make oder Zapier weiterlaufen, oder eine KI-Anwendung soll sie abfragen.
- **Mehrere Suchen gleichzeitig**, auch mit Filtern, die Sie auf willhaben einstellen und als Link einfügen.
- **Wiederverkauf und Marktbeobachtung.** Händler, die Gebrauchtwaren oder Autos beobachten, vergleichen Angebote mit dem Marktpreis (Bewertungsfeld `dealScore`, sobald genug vergleichbare Anzeigen vorhanden sind).

## Was der willhaben Scraper liefert

Pro Anzeige eine Zeile mit Titel, Preis, Ort und Postleitzahl, Bundesland, Anbieter-Typ (privat oder gewerblich), Veröffentlichungsdatum, Bilder und Beschreibung. Bei Immobilien kommen Objektart, Fläche, Zimmer, Stockwerk und Preis pro m² dazu, bei Autos die Fahrzeugdaten. Drei große Bereiche sind abgedeckt: Marktplatz, Gebrauchtwagen und Motorräder, Immobilien (Miete und Kauf).

Im Überwachungsmodus (`monitorName`) liefert jeder Lauf nur neue Anzeigen und Preissenkungen und kann sie an Telegram, Discord, Slack oder einen Webhook schicken. Der erste Lauf ist die Basis, danach sehen Sie nur noch Änderungen. Ein Lauf ohne Neuigkeiten kostet nur den Start.

## Ein echtes Beispiel

Aus der Beispieldatei des Actors, abgerufen am 10. November 2026 (Mietwohnungen in Wien ab 3 Zimmern, eine Anzeige, gekürzt):

```json
{
  "type": "listing",
  "id": "1609483100",
  "title": "***SÜDSEITIGE KLASSISCHE ALTBAUWOHNUNG MIT ERKERZIMMER NÄCHST TÜRKENSCHANZPARK***",
  "price": 1678.31,
  "currency": "EUR",
  "vertical": "real_estate",
  "location": "Wien, 18. Bezirk, Währing",
  "postcode": "1180",
  "postedAt": "2026-11-10T01:09:00Z",
  "sellerType": "business",
  "property": {
    "propertyType": "Wohnung",
    "sizeSqm": 98,
    "rooms": 3,
    "floor": "3",
    "pricePerSqm": 17.13,
    "monthlyRent": 1678.31
  },
  "scrapedAt": "2026-11-10T01:34:14.797Z"
}
```

Die Werte gelten nur für diesen Abruf; willhaben ändert sich ständig. Die vollständigen Eingabe- und Ausgabedateien finden Sie auf der [Beispielseite](/examples/willhaben-scraper/).

## So richten Sie es in drei Schritten ein

1. Öffnen Sie den [willhaben Scraper](https://apify.com/euroscrape/willhaben-scraper) auf Apify (ein kostenloses Konto genügt).
2. Wählen Sie einen Bereich und ein Bundesland oder fügen Sie den Link Ihrer willhaben-Suche mit allen Filtern ein.
3. Starten Sie den Lauf, laden Sie das Ergebnis als CSV, Excel oder JSON herunter, oder planen Sie ihn stündlich mit einem Überwachungsnamen.

Eine Eingabe für alle Mietwohnungen ab 3 Zimmern in Wien sieht so aus:

```json
{
  "section": "flatsForRent",
  "state": "wien",
  "minRooms": 3,
  "maxItemsPerSearch": 50
}
```

Weitere Daten aus Österreich und der Region finden Sie in unseren Anleitungen zu [Kleinanzeigen als API](/guides/kleinanzeigen-api) und zur [Preisüberwachung bei Autoscout24](/guides/autoscout24-api-preisalarm). Für andere Länder gibt es Anleitungen zu [Marktplaats (Niederländisch)](/guides/marktplaats-zoekopdracht-alert), [Subito (Italienisch)](/guides/subito-api-avviso-annunci) und [Wallapop (Spanisch)](/guides/alerta-wallapop-bajada-de-precio).

## willhaben Bot oder Crawler: selbst bauen oder fertig nutzen?

Wer nach einem willhaben Bot oder Crawler sucht, will meist eines von zwei Dingen: regelmäßig nach neuen Anzeigen schauen oder viele Anzeigen als Tabelle sammeln. Ein eigenes Skript ist möglich, muss aber betrieben und bei Änderungen der Seite angepasst werden. Der Scraper übernimmt das Auslesen; Zeitplan und Benachrichtigung stellen Sie auf Apify ein. Er schreibt keine Nachrichten an Verkäufer und kauft nichts automatisch.

## Gibt es eine willhaben API?

Uns ist keine öffentlich dokumentierte Schnittstelle von willhaben für Anzeigen bekannt, die Sie ohne Weiteres nutzen könnten. Wenn Sie Anzeigen programmatisch brauchen, ist die Alternative, die öffentlichen Ergebnisseiten auszulesen, wie es der Scraper tut, und die Daten über die Apify-API abzurufen: ein Aufruf, ein JSON-Ergebnis. Prüfen Sie für Ihren Einsatz die Nutzungsbedingungen von willhaben und gehen Sie mit personenbezogenen Daten sorgfältig um.

## Preis

0,0002 $ pro Anzeige (rund 0,20 $ pro 1.000), dazu 0,003 $ pro Lauf. Zusammenfassungen und Anzeigen, die nicht mehr online sind, kosten nichts. Es gibt kein Abonnement, und neue Apify-Konten erhalten monatlich ein kostenloses Guthaben zum Ausprobieren.

## Häufige Fragen

**Ersetzt der Scraper den Suchagent von willhaben?**
Nicht ganz. Der Suchagent ist eine Benachrichtigung auf der Plattform. Der Scraper liefert die Anzeigen als Daten, die Sie filtern, exportieren und automatisch weiterverarbeiten. Viele nutzen beides.

**Wie oft kann ich nach neuen Anzeigen suchen?**
So oft Sie den Lauf planen, etwa stündlich. Jeder Lauf mit einem Überwachungsnamen zeigt nur Neues und Preissenkungen.

**Brauche ich ein willhaben-Konto oder Programmierkenntnisse?**
Nein. Der Actor liest öffentliche Seiten ohne Login. Sie füllen ein Formular auf Apify aus oder fügen einen Suchlink ein.

**Kann ich eigene Filter verwenden?**
Ja. Stellen Sie die Suche auf willhaben ein und fügen Sie den Link ein: Alle Filter bleiben erhalten.

**Was kostet es, einen Monat lang jede Stunde zu prüfen?**
Pro Lauf fallen 0,003 $ für den Start an, dazu 0,0002 $ pro gefundener neuer Anzeige. Läufe ohne Neuigkeiten kosten nur den Start.

[Zum willhaben Scraper auf Apify](https://apify.com/euroscrape/willhaben-scraper)
