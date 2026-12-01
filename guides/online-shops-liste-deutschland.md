---
lang: de
title: Online-Shops Liste Deutschland: nach Branche als CSV
description: >-
  Liste deutscher Online-Shops nach Suchbegriff, mit Bewertung, Ort und Firmenangaben als CSV. Bezahlung pro Ergebnis, die ersten 20 Shops frei.
---
# Online-Shops Liste Deutschland: so bekommen Sie sie nach Branche

Eine vollständige, amtliche Liste aller Online-Shops in Deutschland gibt es nicht: Das Handelsregister führt Unternehmen, nicht Shops. Was Sie bekommen können, sind Teillisten. Kostenlos ist das [Shop-Verzeichnis von Trusted Shops](https://www.trustedshops.de/shops) zum Durchklicken. Fertige Adresslisten verkaufen spezialisierte Anbieter. Wer eine Liste **zu einer Branche** als CSV oder Excel braucht, kann das Trusted-Shops-Verzeichnis mit einem Werkzeug auslesen, hier mit dem [Trusted Shops Scraper auf Apify](https://apify.com/euroscrape/trusted-shops-scraper).

Wichtig vorab: Die Liste enthält nur Shops, die bei Trusted Shops ein Profil haben. Viele Shops fehlen darin.

## Die Wege im Vergleich

| Weg | Kosten | Passt, wenn |
|---|---|---|
| Verzeichnis von Trusted Shops | kostenlos | Sie einige Shops einer Kategorie ansehen wollen |
| Eigene Recherche über Suchmaschinen | kostenlos, viel Zeit | Sie wenige, sehr spezielle Shops suchen |
| Gekaufte Adressliste | Festpreis je nach Anbieter | Sie eine breite Liste sofort brauchen; fragen Sie nach Stand und Herkunft der Daten |
| Scraper auf das Trusted-Shops-Verzeichnis | pro Ergebnis | Sie eine Branche mit Bewertung und Größenhinweis als Tabelle wollen |

## Echtes Beispiel: Suchwort „fahrrad“, 28. November 2026

Ein Lauf am 28. November 2026 mit dem Suchwort „fahrrad“, Markt Deutschland, höchstens 15 Shops und mit Firmenprofil, lieferte 15 Shops. 14 davon tragen das Gütesiegel; die mittlere Bewertung (Median) lag bei 4,81. Die sechs mit den meisten Bewertungen der letzten zwölf Monate:

| Shop | Bewertung | Bewertungen, 12 Monate | Bewertungen gesamt |
|---|---|---|---|
| bergfreunde.de | 4,88 | 84.798 | 662.486 |
| obelink.de | 4,80 | 62.018 | 396.330 |
| bike-discount.de | 4,85 | 37.863 | 298.048 |
| sport-conrad.com | 4,87 | 15.742 | 41.405 |
| r2-bike.com | 4,88 | 14.588 | 57.042 |
| sport-bittl.com | 4,81 | 13.628 | 30.819 |

Die Tabelle zeigt auch die Grenzen: Das Suchwort trifft nicht nur reine Fahrradhändler, sondern auch Sport- und Outdoor-Shops. Und im Markt „DE“ stehen auch Shops mit Sitz im Ausland, die nach Deutschland verkaufen (obelink etwa sitzt in den Niederlanden). Filtern Sie nach `countryCode`, wenn Sie nur deutsche Firmen wollen.

Eine Zeile der Datei, gekürzt (E-Mail, Telefon und Straße hier weggelassen):

```json
{
  "type": "shop",
  "domain": "lucky-bike.de",
  "companyName": "Lucky Bike.de GmbH",
  "market": "DE",
  "categories": ["Bekleidung", "Sportartikel"],
  "rating": 4.42,
  "reviewsLast12Months": 9756,
  "reviewsAllTime": 40163,
  "negativeSharePct": 9.5,
  "certified": true,
  "postalCode": "33649",
  "city": "Bielefeld",
  "commercialRegister": "HRB 38636",
  "registerCourt": "Amtsgericht Bielefeld",
  "scrapedAt": "2026-11-28T07:53:10.705Z"
}
```

Bei einem der 15 Shops wurden die Kontaktdaten absichtlich zurückgehalten: Ohne Hinweis auf eine Firma könnten Straße, Telefon und E-Mail zu einer Privatperson gehören.

## In drei Schritten zur Liste

1. **Suchbegriffe wählen**, in der Sprache des Marktes: „fahrrad“, „möbel“, „bio“. Als Länder DE, bei Bedarf auch AT und CH.
2. **Lauf starten**, zum Beispiel mit dieser Eingabe:

```
{"searchTerms": ["fahrrad"], "countries": ["DE"], "maxShopsPerSearch": 100, "includeProfile": true}
```

3. **Herunterladen** als CSV, Excel oder JSON, oder per API und Webhook weiterleiten.

Mit `minReviews` lassen Sie sehr kleine Shops weg, mit `certifiedOnly` behalten Sie nur Shops mit Gütesiegel. Die Zahl der Bewertungen ist ein Anhaltspunkt für die Größe, keine Umsatzzahl.

## Was kostet das?

Die ersten 20 Ergebnisse jedes Laufs (Shops und Bewertungen zusammen) sind frei; Start und Firmenprofil werden trotzdem berechnet. Danach: 0,002 $ pro Shop, dazu 0,004 $ je Firmenprofil und 0,003 $ pro Laufstart. Nach Listenpreis kosten 100 Shops mit Profil 0,563 $, ohne Profil 0,163 $. Apify-Abonnenten erhalten je nach Tarif 10 bis 30 % Rabatt. Preise gelesen am 28. November 2026.

## Darf ich die Shops anschreiben?

Die Liste zu besitzen, heißt nicht, werben zu dürfen. In Deutschland braucht Werbung per E-Mail in der Regel eine vorherige Einwilligung, auch gegenüber Unternehmen (§ 7 UWG). Prüfen Sie das vor jeder Kampagne, ebenso die DSGVO und die Nutzungsbedingungen der Quelle.

## Häufige Fragen

**Wie viele Online-Shops gibt es in Deutschland?** Das hängt davon ab, was man mitzählt (reine Online-Händler, Händler mit Laden, Marktplatz-Verkäufer). Diese Seite nennt dazu keine Zahl, weil wir keine selbst geprüfte haben.

**Ist die Liste vollständig?** Nein. Sie enthält nur Shops mit Profil bei Trusted Shops, je Suchbegriff und Markt.

**Kann ich die Liste regelmäßig aktualisieren?** Ja. Mit einem `monitorName` und einem Zeitplan liefert jeder Lauf nur, was neu ist.

**Ist das ein Angebot von Trusted Shops?** Nein. Das Werkzeug ist inoffiziell und liest öffentliche Seiten.

## Weiterlesen

- [Trusted Shops Bewertungen exportieren](/guides/trusted-shops-bewertungen-exportieren)
- [Impressum-Daten extrahieren](/guides/impressum-daten-extrahieren), um Firmenangaben von eigenen Fundstellen zu ergänzen
- [Beispiel-Eingabe und Ausgabe des Scrapers](/examples/trusted-shops-scraper/)

[Trusted Shops Scraper auf Apify öffnen](https://apify.com/euroscrape/trusted-shops-scraper)
