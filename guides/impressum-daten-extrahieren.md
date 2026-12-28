---
lang: de
title: Impressum Daten extrahieren: Firmendaten auslesen
description: >-
  Impressum-Daten automatisch auslesen: Firmenname, HRB, USt-ID, E-Mail, Telefon. Mit Registerprüfung. Zahlung pro Ergebnis ab 0,004 $, leere Seiten gratis.
---
# Impressum-Daten extrahieren: Firmenname, Handelsregister, USt-ID und Kontakt automatisch auslesen

Jede geschäftsmäßige Website in Deutschland, Österreich und der Schweiz muss ein Impressum haben. Dort stehen Firmenname, Rechtsform, Anschrift, Registernummer, Umsatzsteuer-ID und Kontaktdaten. Für eine einzelne Firma kopiert man das in einer Minute. Bei 500 Domains aus einer Kundenliste, einer Lead-Recherche oder einer Lieferantenprüfung ist von Hand nichts mehr zu machen, und die Impressen sind nie gleich aufgebaut: mal „Angaben gemäß § 5 TMG“, mal „Impressum und Datenschutz“ auf einer einzigen Seite, mal E-Mail-Adressen mit „(at)“ oder per Skript verschleiert.

Hier hilft der [Impressum Scraper](https://apify.com/euroscrape/company-identity). Er findet die Seite mit den Rechtlichen Angaben, liest sie aus und liefert pro Website einen strukturierten JSON-Datensatz.

## Was Sie pro Website bekommen

- **Firmenname, Handelsname und Rechtsform** (GmbH, e.K., AG, UG, Einzelunternehmen und weitere);
- **Registernummern**: Handelsregister (HRB/HRA mit Gericht), Firmenbuch in Österreich, UID in der Schweiz, dazu französische SIREN, britische Company Number, niederländische KvK und weitere;
- **USt-IDs** für alle EU-Länder sowie CH, UK und NO, mit Formatprüfung; die erste EU-Nummer wird zusätzlich im VIES-Register der EU-Kommission geprüft;
- **Anschrift, E-Mail und Telefon**, Telefonnummern im internationalen Format, E-Mails auch hinter „(at)“, HTML-Entities oder Cloudflare-Schutz;
- Stammkapital und Links zu sozialen Netzwerken;
- bei französischen und britischen Firmen mit `verifyInRegistry` ein **Abgleich mit dem amtlichen Register**: offizieller Name, aktiv oder gelöscht, Branche, Gründungsdatum, und ob der Name auf der Website mit dem Register übereinstimmt.

Agenturen, Hoster und Dienstleister, die im Impressum oder in der Datenschutzerklärung nur am Rand genannt werden, werden herausgefiltert, damit nicht der Webdesigner statt der Firma im Ergebnis steht.

## Kostenlose Wege und ihre Grenzen

Für wenige Firmen reicht das Handelsregister (handelsregister.de) oder das Unternehmensregister, und die VIES-Abfrage der EU ist kostenlos. Das Problem ist die Menge: Sie müssten jede Domain öffnen, das Impressum suchen, die Nummer abtippen und im Register nachschlagen. Der Scraper erledigt genau diese Kette. Die Registerprüfung in Frankreich und Großbritannien nutzt amtliche Daten, für Deutschland liefert er die Angaben, die auf der Website stehen, nicht einen Auszug des Handelsregisters.

## Ein echtes Beispiel

Aus einem Beispiellauf vom 29. September 2026 (Suche „menuisier Grenoble“, Ergebnis eine Jobbörse mit Sitz in Rennes): Der Scraper fand die Seite mit den rechtlichen Angaben, den Firmennamen, die SIREN, die USt-ID und die Kontaktdaten und glich die SIREN mit dem französischen Register ab.

```json
{
  "domain": "grenoble-emplois.com",
  "legalNoticeUrl": "https://www.grenoble-emplois.com/infos-legales.html",
  "country": "FR",
  "companyName": "HelloWork SASU",
  "legalForm": "SASU",
  "primaryRegistration": { "type": "FR_SIREN", "value": "428843130", "registry": "RCS RENNES" },
  "vatIds": ["FR69428843130"],
  "shareCapital": 168672,
  "primaryEmail": "contact@hellowork.com",
  "registryCheck": { "found": true, "officialName": "HELLOWORK", "status": "active", "nameMatches": true },
  "scrapedAt": "2026-09-29T13:24:00.000Z"
}
```

Der Datensatz ist gekürzt; die vollständige [Beispielausgabe](/examples/company-identity) enthält alle Felder. Webseiten ändern sich, die Angaben gelten für diesen Lauf.

## So geht es in drei Schritten

1. **Eingabe**: eine Liste von Domains, oder Suchbegriffe wie „Steuerberater München“. Branchenverzeichnisse wie Gelbe Seiten oder 11880 werden übersprungen.
2. **Lauf starten** in der Apify Console oder per API aus Ihrem Code.
3. **Ergebnis** als JSON, CSV oder Excel in CRM, Tabelle oder Prüfprozess übernehmen.

```json
{ "websites": ["https://example.de"], "verifyInRegistry": true }
```

KI-Agenten rufen den Scraper über den [Apify-MCP-Server](/guides/euroscrape-mcp-claude-chatgpt-cursor) auf. Eine ähnliche Lösung für Anzeigenportale finden Sie in unserer [Kleinanzeigen-API](/guides/kleinanzeigen-api).

## Was kostet das?

Abgerechnet wird pro Ergebnis, ohne Abo: 0,003 $ für den Start eines Laufs und 0,004 $ je Website, bei der eine Firmenidentität oder Kontaktdaten gefunden wurden. Nicht erreichbare oder leere Websites kosten nichts. Eine Google-Suchseite mit 10 Websites kostet 0,004 $. Preise gelesen am 8. November 2026.

## Häufige Fragen

**Muss jede Website ein Impressum haben?** Geschäftsmäßige Websites in Deutschland und Österreich in der Regel ja; Details regelt das Digitale-Dienste-Gesetz. Der Scraper liest nur, was öffentlich dasteht.

**Findet er auch Geschäftsführer?** Er kann Geschäftsführer oder Inhaber erkennen, wenn sie im Impressum stehen. Für die weitere Verwendung personenbezogener Daten sind Sie selbst verantwortlich, insbesondere nach DSGVO.

**Prüft er das deutsche Handelsregister?** Nein, die Registerprüfung gibt es für Frankreich und Großbritannien. Für Deutschland erhalten Sie die Angaben vom Impressum.

**Wie genau sind die Daten?** Registernummern und USt-IDs werden auf gültiges Format geprüft, E-Mails und Telefonnummern normalisiert. Stimmt eine Nummer nicht mit dem Register überein, wird das gemeldet.

[Impressum Scraper auf Apify öffnen](https://apify.com/euroscrape/company-identity)

Sie suchen Online-Shops samt Bewertung? Siehe [Online-Shops Liste Deutschland](/guides/online-shops-liste-deutschland) und [Trusted Shops Bewertungen exportieren](/guides/trusted-shops-bewertungen-exportieren).

To check the links of a site after a migration, see the [bulk URL status checker](/guides/bulk-url-status-checker).
