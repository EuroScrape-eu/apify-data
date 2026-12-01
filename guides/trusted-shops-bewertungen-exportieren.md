---
lang: de
title: Trusted Shops Bewertungen exportieren: Shops als JSON, CSV
description: >-
  Trusted Shops Bewertungen und Shop-Listen exportieren: Bewertung, Anzahl, Sterne, Kategorie als JSON oder CSV. Pro Ergebnis, erste 20 frei.
---
# Trusted Shops Bewertungen exportieren: Shop-Listen mit Bewertung als JSON, CSV oder Excel

Trusted Shops zeigt die Bewertungen eines Online-Shops auf dessen Profilseite. Für einen einzelnen Shop reicht das. Wenn Sie dagegen eine ganze Branche vergleichen, Wettbewerber beobachten, Leads für den Vertrieb sammeln oder eine Liste deutscher Online-Shops brauchen, ist Abtippen keine Lösung. Eine öffentliche Export-Funktion für fremde Shop-Profile gibt es bei Trusted Shops nicht, und die Schnittstellen des Anbieters sind für Shop-Betreiber gedacht, die ihre eigenen Bewertungen verwalten.

## Die Möglichkeiten im ehrlichen Vergleich

- **Von Hand kopieren.** Kostenlos und für fünf Shops völlig in Ordnung. Bei fünfzig Shops oder bei einer monatlichen Wiederholung kostet es Stunden.
- **Die eigene Trusted-Shops-Schnittstelle.** Wenn es um die Bewertungen Ihres eigenen Shops geht, ist sie der richtige Weg: offiziell, vollständig und mit Ihrem Konto verbunden. Für fremde Shops hilft sie nicht.
- **Der Trusted Shops Scraper auf Apify** ([EuroScrape](https://apify.com/euroscrape/trusted-shops-scraper)). Er liest die öffentlich sichtbaren Profilseiten und liefert pro Shop eine Zeile: Name, Domain, Gesamtbewertung, Bewertungen der letzten zwölf Monate und insgesamt, Verteilung der Sterne, Anteil negativer Bewertungen, Kategorie, Zertifizierung und häufige Bewertungsthemen. Optional auch Firmenangaben aus dem Impressum des Profils und einzelne Bewertungen.

Keines dieser Werkzeuge ist ein offizielles Trusted-Shops-Produkt. Der Scraper liest nur, was jeder Besucher sieht, und Trusted Shops kann die Seiten jederzeit ändern. Persönliche Daten von Bewertenden gehören nicht zum Ergebnis, die Kontaktfelder der Beispielzeile unten sind hier bewusst weggelassen.

## Ein echtes Beispiel

Eine Zeile aus der Beispieldatei vom 3. Oktober 2026 (Shop für Outdoor-Bekleidung in Übergrößen, Markt Deutschland), gekürzt. Bewertungen ändern sich täglich: Die Werte gelten nur für diesen Lauf.

```json
{
  "type": "shop",
  "name": "RennerXXL - Outdoor- und Sportbekleidung in Übergrößen",
  "domain": "outdoor-renner.de",
  "market": "DE",
  "language": "de",
  "categories": ["Sportartikel"],
  "rating": 4.8,
  "reviewsLast12Months": 1906,
  "reviewsAllTime": 28662,
  "stars": { "1": 19, "2": 10, "3": 34, "4": 214, "5": 1629 },
  "negativeSharePct": 1.5,
  "certified": true,
  "profileType": "member",
  "memberSince": "2010-04-12",
  "buyerProtectionMax": "100 EUR",
  "reviewTopics": [
    { "topic": "Lieferung", "sentiment": "positive" },
    { "topic": "Kundenservice", "sentiment": "positive" }
  ]
}
```

Die [vollständige Beispieldatei](/examples/trusted-shops-scraper) und die zugehörige Eingabe sind öffentlich einsehbar.

## So exportieren Sie Shops und Bewertungen in drei Schritten

1. **Suche festlegen**: ein oder mehrere Suchbegriffe in der Sprache des Marktes (zum Beispiel „fahrrad“, „möbel“, „bio“) und die Länder, die Sie abdecken wollen (DE, AT, CH, FR, ES, IT, NL …).
2. **Lauf starten** in der Apify-Konsole, nach Zeitplan oder per API mit Ihrem Token.
3. **Ergebnis lesen** als JSON, CSV oder Excel, oder per Webhook, Make, Zapier oder n8n weiterleiten, zum Beispiel in ein Google-Sheet oder ein CRM.

Wer eine Liste deutscher Online-Shops mit Impressum sucht, findet in unserem Leitfaden [Impressum-Daten extrahieren](/guides/impressum-daten-extrahieren) die Ergänzung: Er zeigt, wie Firmenangaben aus Websites in Tabellen landen. Für den Einsatz in Claude, Cursor oder anderen KI-Agenten erklärt der [MCP-Leitfaden](/guides/euroscrape-mcp-claude-chatgpt-cursor) die Einrichtung.

## Wofür der Export gut ist

Gut geeignet ist er für Wettbewerbsvergleiche (wie bewerten Kunden die Lieferung bei fünf Konkurrenten?), für die Auswahl von Händlern oder Partnern nach Bewertung, für Marktstudien über eine Branche und für die regelmäßige Beobachtung, ob sich der Anteil negativer Bewertungen verschlechtert. Nicht geeignet ist er, um Bewertungen zu verändern oder zu löschen, und er ersetzt keine Prüfung durch Trusted Shops selbst.

## Preise

Bezahlt wird pro Ergebnis, ohne Abo: 0,003 $ pro Laufstart, 0,002 $ pro Shop, 0,004 $ pro Firmenprofil und 0,0006 $ pro einzelner Bewertung. Die ersten 20 Ergebnisse jedes Laufs (Shops und Bewertungen zusammen) sind frei, Start und Firmenprofil werden trotzdem berechnet. Hundert Shops ohne Firmenprofil kosten damit nach Listenpreis 0,163 $, ein Lauf ohne Treffer nur die Startgebühr. Apify-Abonnenten erhalten je nach Tarif 10 bis 30 % Rabatt. Preise gelesen am 28. November 2026.

## Häufige Fragen

**Gibt es einen offiziellen Export für fremde Trusted-Shops-Profile?** Nein. Die offiziellen Schnittstellen betreffen die Bewertungen des eigenen Shops. Dieses Werkzeug ist inoffiziell und liest öffentliche Seiten.

**Kann ich eine Liste von Online-Shops in Deutschland bekommen?** Ja, nach Suchbegriff und Markt, mit Bewertung und Anzahl der Bewertungen für jeden Shop. Wege und Grenzen zeigt die Seite [Online-Shops Liste Deutschland](/guides/online-shops-liste-deutschland).

**Sind einzelne Bewertungstexte enthalten?** Auf Wunsch ja, als eigene Zeilen mit dem Preis pro Bewertung. Namen der Bewertenden werden nicht weitergegeben.

**Wie aktuell sind die Daten?** So aktuell wie der Lauf: Jede Zeile trägt den Zeitpunkt, zu dem sie gelesen wurde.

**Darf ich die Daten verwenden?** Es sind öffentlich sichtbare Angaben zu Unternehmen. Prüfen Sie für Ihren Fall die Nutzungsbedingungen und die DSGVO, besonders bei Einzelpersonen.

Siehe auch: [App Store and Google Play reviews export](app-store-reviews-export.md) (English).
