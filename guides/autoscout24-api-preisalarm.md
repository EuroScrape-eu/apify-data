---
lang: de
title: AutoScout24 API & Preisalarm: Fahrzeuge als JSON
description: >-
  AutoScout24-Angebote als JSON abrufen, mit Preisalarm für neue Fahrzeuge und Preissenkungen. Zahlung pro Ergebnis, 0,0008 $ je Angebot.
---
# AutoScout24 API: Fahrzeugangebote, Preisalarm und Marktübersicht als JSON

Wer Gebrauchtwagen auf AutoScout24 beobachtet, sei es als Käufer, Händler oder Freiberufler im Fahrzeughandel, will meist zwei Dinge: sofort erfahren, wenn ein passendes Fahrzeug neu eingestellt wird oder im Preis sinkt, und einschätzen, ob der Preis fair ist. Die Plattform bietet gespeicherte Suchen mit E-Mail-Benachrichtigung. Eine öffentliche Schnittstelle, mit der man Suchergebnisse in eigenen Programmen oder Tabellen auswertet, haben wir nicht gefunden; die Schnittstellen für Händler dienen dem Einstellen und Verwalten eigener Inserate. Es bleiben drei Wege: von Hand kopieren, einen eigenen Scraper pflegen oder ein fertiges Werkzeug nutzen.

Diese Seite beschreibt den dritten Weg: den [AutoScout24 Scraper](https://apify.com/euroscrape/autoscout24-scraper), eine inoffizielle AutoScout24-API auf Apify. Sie geben Suchbegriffe (zum Beispiel „BMW 320“), Länder und Filter an und erhalten pro Angebot einen JSON-Datensatz. Gelesen werden nur öffentlich sichtbare Angebote.

## Was Sie bekommen

- Marke, Modell, Variante, Erstzulassung, Kilometerstand, Kraftstoff, Getriebe, Leistung in kW und PS;
- Preis als Zahl, das Preisurteil der Plattform (zum Beispiel „good_price“), Land, Postleitzahl und Ort;
- Verkäufertyp (Händler oder privat), Link zum Angebot, Bilder, auf Wunsch weitere Details;
- einen **Deal-Score** von 0 bis 100 im Vergleich zu ähnlichen Fahrzeugen, wenn genug Vergleichsangebote vorliegen (im Beispiel unten ist er bei nur 5 Angeboten leer);
- am Ende des Laufs eine **Marktübersicht** (`marketSummary`) pro Suche mit den Eckwerten der gefundenen Fahrzeuge, und beim Überwachen die Kennzeichnung neuer Angebote und Preissenkungen im Feld `changeType`.
- Filter, die in der Praxis Zeit sparen: Postleitzahl mit Umkreis, Unfallfahrzeuge ein- oder ausschließen, Zustand (neu oder gebraucht), Händler oder Privatverkäufer und Karosserieform.

## Ein echtes Beispiel

Dieser Datensatz stammt aus einem echten Lauf vom 2026-11-09 mit der Suche „BMW 320“ in Deutschland und höchstens 5 Angeboten (ausgewählte Felder, Händlerdaten und Bilder weggelassen):

```json
{
  "type": "listing",
  "id": "94f9471d-e79a-43a9-a279-fc3ab37333aa",
  "url": "https://www.autoscout24.com/offers/bmw-320-3-touring-automatik-klimaauto-pdc-ahk-diesel-silver-cat_ma13mo1641-94f9471d-e79a-43a9-a279-fc3ab37333aa",
  "title": "BMW 320 3 Touring Automatik Klimaauto. PDC AHK",
  "make": "BMW",
  "model": "320",
  "firstRegistration": "2008-10",
  "mileageKm": 320000,
  "fuel": "Diesel",
  "transmission": "Automatic",
  "powerKw": 130,
  "powerHp": 177,
  "price": 2200,
  "currency": "EUR",
  "priceLabel": "good_price",
  "country": "DE",
  "city": "Seddiner See",
  "sellerType": "dealer",
  "dealScore": null,
  "scrapedAt": "2026-11-09T19:07:00.229Z"
}
```

## In drei Schritten zum Preisalarm

1. **Suche festlegen**: Suchbegriffe, Länder (zum Beispiel DE, FR, IT), Preis-, Baujahr- und Kilometergrenzen, Kraftstoff, Getriebe, Verkäufertyp. Mit einem Mindest-Deal-Score zeigen Sie nur auffällig günstige Fahrzeuge.
2. **Lauf planen** in der Apify Console, etwa stündlich, immer mit demselben `monitorName`. Der Name merkt sich, welche Angebote schon bekannt sind. Mit `alertOn` wählen Sie, ob neue Angebote, Preissenkungen oder beides gemeldet werden.
3. **Kanal verbinden**: Telegram-Bot, Discord- oder Slack-Webhook oder eine eigene Webhook-Adresse.

Aufruf aus eigenem Code:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~autoscout24-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searches": ["BMW 320"], "countries": ["DE"], "maxListingsPerSearchAndCountry": 50, "priceTo": 15000}'
```

KI-Agenten können den Scraper über den Apify-MCP-Server nutzen: `https://mcp.apify.com?tools=euroscrape/autoscout24-scraper`.

## Was kostet das?

Abgerechnet wird pro Ergebnis, ohne Abo: 0,003 $ für den Start eines Laufs und 0,0008 $ je Angebot (Preise aus der Aktor-Seite, Stand 2026-11-09). Ein Test mit 50 Angeboten kostet damit etwa 0,043 $. Ein Überwachungslauf ohne Treffer kostet nur den Start. Apify-Abonnenten erhalten je nach Tarif 10 bis 30 % Rabatt.

## Wann lohnt sich das, wann nicht?

Für einen einzelnen Wunschwagen reicht die gespeicherte Suche der Plattform meist aus; sie kostet nichts und benachrichtigt per E-Mail. Interessant wird ein Scraper, wenn Sie systematisch vergleichen: dasselbe Modell in Deutschland, Frankreich und Italien, Preisentwicklung über Wochen, Weitergabe an eine Tabelle oder ein CRM, oder ein Alarm, der nur bei auffällig günstigen Fahrzeugen auslöst. Wer nur gelegentlich schaut, spart sich den Aufwand.

## Häufige Fragen

**Gibt es eine offizielle AutoScout24-API zum Auslesen von Angeboten?** Eine öffentliche zum Lesen von Suchergebnissen haben wir nicht gefunden. Das Werkzeug ist inoffiziell und liest nur öffentliche Seiten; prüfen Sie die Nutzungsbedingungen für Ihren Zweck.

**Reicht die gespeicherte Suche von AutoScout24 nicht?** Für einzelne Suchen oft schon. Der Scraper lohnt sich bei vielen Suchen in mehreren Ländern, bei Filterung nach Deal-Score, bei Preissenkungsalarm per Telegram, Discord oder Slack oder wenn Sie die Daten weiterverarbeiten.

**Kann ich mehrere Länder gleichzeitig durchsuchen?** Ja, über die Länderliste in der Eingabe; das Limit gilt je Suche und Land.

**Werden personenbezogene Daten ausgegeben?** Sie erhalten Fahrzeugdaten und die Art des Verkäufers. Bei Weiterverwendung über den privaten Gebrauch hinaus sind Sie selbst für die DSGVO verantwortlich.

[AutoScout24 Scraper auf Apify öffnen](https://apify.com/euroscrape/autoscout24-scraper)

Verwandte Seiten: [Kleinanzeigen API und Preisalarm](/guides/kleinanzeigen-api), [Marktplaats-Alarm (niederländisch)](/guides/marktplaats-zoekopdracht-alert) und [alle Guides](/guides/).
