---
lang: nl
title: Marktplaats zoekopdracht alert: prijsdalingen en nieuw
description: Ontvang een alert op Telegram of Discord bij nieuwe Marktplaats-advertenties en prijsdalingen. Betaal per resultaat, vanaf $0,0002 per advertentie.
---
# Marktplaats zoekopdracht alert: nieuwe advertenties en prijsdalingen direct in Telegram

Marktplaats laat je een zoekopdracht opslaan en stuurt je dan een melding. Voor één of twee zoekopdrachten is dat genoeg. Het wordt lastig als je er veel tegelijk volgt, als je alleen advertenties wilt zien die onder de marktprijs zitten, als je de melding in Telegram, Discord of je eigen systeem wilt, of als je de data in een spreadsheet nodig hebt.

Deze pagina laat zien hoe je met de [Marktplaats Scraper](https://apify.com/euroscrape/marktplaats-scraper) zelf een alert bouwt. Het is een onofficiële tool die op Apify draait en alleen leest wat voor iedere bezoeker zichtbaar is. Ook 2dehands en 2ememain (België) worden ondersteund.

## Wat een goede alert nodig heeft

- **Je zoekopdracht**: trefwoord of een zoek-URL van Marktplaats met je filters, een postcode met een straal in kilometers, sortering op nieuwste, en de keuze om alleen verzendbare advertenties te tonen.
- **Een schema**: laat de scraper elk uur of elk kwartier draaien. De eerste run is de basis; daarna krijg je alleen nieuwe advertenties en advertenties waarvan de prijs is gedaald.
- **Een bestemming**: Telegram, Discord, Slack of een webhook (Make, Zapier, n8n).
- **Een referentieprijs**: bij elke advertentie berekent de tool de mediaanprijs van vergelijkbare advertenties en het verschil met die markt, zodat "goedkoop" gemeten wordt en niet geraden. Accessoires, kapotte toestellen en gezocht-advertenties worden herkend, zodat een hoesje nooit voor een goedkope telefoon doorgaat.

## Gratis alternatieven, eerlijk gezegd

De opgeslagen zoekopdrachten van Marktplaats zelf zijn gratis en meteen klaar voor gebruik. Voor een paar zoekopdrachten is dat de beste keuze. Er bestaan ook losse browser-extensies en Telegram-bots, soms gratis voor één zoekopdracht. De scraper loont als je veel zoekopdrachten tegelijk volgt, de afstand tot jouw postcode wilt filteren, prijsdalingen in procenten wilt zien, of de data als JSON, CSV of Excel nodig hebt.

## Marktplaats scraper of RSS-feed?

Deze tool maakt geen RSS-feed. Je krijgt de advertenties als dataset (JSON, CSV of Excel) en de nieuwe advertenties of prijsdalingen als bericht in Telegram, Discord, Slack of op een webhook. Wil je ze toch in een feedlezer, dan moet je zelf van de JSON een feed maken.

## Een echt voorbeeld

Uit een testrun van 8 november 2026 (2026-11-08; zoekopdracht "iphone 13", postcode 1012AB, straal 25 km): een iPhone 13 van een particulier in Amsterdam, op 3 km afstand, met de prijsvorm "bieden vanaf" 170 euro, in de staat "zo goed als nieuw".

```json
{
  "title": "Iphone 13 128 gb 170 euro",
  "price": 170,
  "priceType": "bids_from",
  "currency": "EUR",
  "condition": "like_new",
  "city": "Amsterdam",
  "distanceKm": 3,
  "sellerType": "private",
  "search": "iphone 13",
  "scrapedAt": "2026-11-08T08:01:30.161Z"
}
```

Advertenties veranderen voortdurend: deze waarden gelden alleen voor die run. Zie de [volledige voorbeelduitvoer](/examples/marktplaats-scraper).

## In drie stappen instellen

1. **Stel de zoekopdracht in** in de Apify Console: trefwoord, postcode, straal en sortering `newest`. Voeg een drempel toe als je alleen echte koopjes wilt, en geef de run een vaste monitornaam.
2. **Plan de run** elk uur in, en koppel je Telegram, Discord, Slack of webhook.
3. **Lees de alerts**, of haal de data per API op in je eigen code.

```json
{
  "searches": ["iphone 13"],
  "postcode": "1012AB",
  "radiusKm": 25,
  "country": "NL",
  "order": "newest",
  "dealAnalysis": true,
  "maxItemsPerSearch": 20
}
```

Wil je de resultaten in je eigen toepassing, dan roep je dezelfde actor aan via de Apify API. AI-agents kunnen de scraper gebruiken via de Apify MCP-server: `https://mcp.apify.com?tools=euroscrape/marktplaats-scraper`. Zie ook onze [MCP-gids](/guides/euroscrape-mcp-claude-chatgpt-cursor) en de [Vinted prijsalert](/guides/vinted-price-alert), op dezelfde manier gebouwd. Zoek je ook buiten Nederland en België, bekijk dan de pagina's over [willhaben (Duits)](/guides/willhaben-suchagent-alternative), [Subito (Italiaans)](/guides/subito-api-avviso-annunci) en [Wallapop (Spaans)](/guides/alerta-wallapop-bajada-de-precio).

## Prijs

Je betaalt per resultaat, zonder abonnement: $0,003 om een run te starten, $0,0002 per advertentie en $0,0006 per advertentie met details. Een run die niets nieuws vindt, kost dus alleen de startprijs. Apify-abonnees krijgen 10 tot 30% korting, afhankelijk van hun plan. Prijzen gelezen uit het prijsbestand van de actor op 9 november 2026.

## Veelgestelde vragen

**Heeft Marktplaats een officiële API?** Ja. De [officiële API-documentatie](https://api.marktplaats.nl/docs/v1/search-advertisements.html) (gelezen op 27 november 2026) beschrijft ook een zoek-endpoint, `GET /v1/search`, met authenticatie via OAuth 2.0. Heb je zulke toegang, gebruik die dan. De scraper is een onofficieel alternatief dat geen Marktplaats-API-sleutel vraagt en alleen openbare advertenties leest.

**Hoe snel zijn de alerts?** Zo snel als je de run plant; elk kwartier of elk uur is mogelijk. Het is geen tool die binnen een seconde reageert.

**Kan ik alleen prijsdalingen krijgen?** Ja. Met een monitornaam meldt de tool nieuwe advertenties en prijsdalingen, met de oude prijs en het percentage.

**Werkt het ook voor 2dehands in België?** Ja, 2dehands en 2ememain worden ondersteund met dezelfde invoer.

**Is dit toegestaan?** De tool leest alleen openbare pagina's. Jij blijft verantwoordelijk voor het gebruik van de data, vooral voor persoonsgegevens van verkopers onder de AVG.

[Open de Marktplaats Scraper op Apify](https://apify.com/euroscrape/marktplaats-scraper)
