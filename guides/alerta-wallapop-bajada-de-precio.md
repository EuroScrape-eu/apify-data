---
lang: es
title: Alerta Wallapop: avisos de anuncios y bajadas de precio
description: >-
  Recibe una alerta de Wallapop en Telegram o webhook con anuncios nuevos y bajadas de precio, y datos en JSON. Pago por resultado, 0,0002 $ por anuncio.
---
# Alerta Wallapop: avisos de anuncios nuevos y bajadas de precio, y datos en JSON

Si compras o revendes en Wallapop, el problema es siempre el mismo: los chollos duran minutos. La app permite guardar búsquedas y avisa, pero tiene límites cuando sigues muchas búsquedas a la vez, quieres filtrar por precio, o necesitas los datos fuera de la app, por ejemplo en una hoja de cálculo o en tu propio programa. No hemos encontrado una API pública para leer resultados de búsqueda de Wallapop. Quedan tres caminos: copiar a mano, mantener tu propio scraper, o usar una herramienta ya hecha.

Esta página explica el tercero: el [Wallapop Scraper](https://apify.com/euroscrape/wallapop-scraper), una API no oficial de Wallapop que funciona en Apify. Indicas qué buscas (por ejemplo «bicicleta electrica»), país, precio máximo y, si quieres, coches con marca, modelo y kilometraje, y recibes un registro JSON por anuncio público. Solo lee lo que cualquier persona ve sin iniciar sesión.

## Qué obtienes

- título, precio como número, categoría, si admite envío y si está reservado;
- ciudad, provincia, región y código postal, fecha y hora de publicación, enlace al anuncio y número de fotos;
- estado de producto (reacondicionado, con garantía) y si el vendedor es perfil destacado;
- una **puntuación de chollo** de 0 a 100 y la diferencia con la mediana del mercado cuando hay suficientes anuncios comparables (en el ejemplo de abajo, con solo 5 anuncios, el campo está vacío: la comparación sirve en búsquedas más amplias);
- un campo `changeType` que indica si el anuncio es nuevo o ha bajado de precio, y `previousPrice` con el precio anterior;
- un resumen final gratuito por búsqueda.

## Un ejemplo real

Este registro sale de una ejecución real del 2026-11-09 con la búsqueda «bicicleta electrica» y un máximo de 5 anuncios (campos seleccionados; descripción e identificador del vendedor omitidos):

```json
{
  "type": "listing",
  "id": "4z48wv37xrjy",
  "url": "https://es.wallapop.com/item/bicicleta-electrica-plegable-negra-1322637538",
  "title": "Bicicleta Eléctrica Plegable Negra",
  "price": 550,
  "currency": "EUR",
  "market": "ES",
  "category": "Bicicletas > Bicicletas y triciclos > Bicicletas eléctricas",
  "shippingAvailable": true,
  "reserved": false,
  "city": "Sitges",
  "region": "Cataluña",
  "province": "Barcelona",
  "postedAt": "2026-11-09T19:03:41.148Z",
  "imagesCount": 5,
  "dealScore": null,
  "changeType": null,
  "previousPrice": null,
  "scrapedAt": "2026-11-09T19:06:57.742Z"
}
```

## Cómo configurar la alerta en tres pasos

1. **Define la búsqueda**: una o varias palabras clave, país (España por defecto), precio mínimo y máximo, y si quieres solo anuncios con envío. Con la coincidencia estricta activada (valor por defecto), el anuncio debe contener tus palabras, para no recibir resultados sin relación.
2. **Programa la ejecución** en la consola de Apify, por ejemplo cada 15 o 30 minutos, siempre con el mismo `monitorName`, que sirve para recordar los anuncios ya vistos.
3. **Conecta un canal**: bot de Telegram, webhook de Discord o Slack, o tu propia dirección webhook. Solo recibes mensajes por anuncios nuevos y por bajadas de precio superiores al umbral que fijes (5 % por defecto).

Para llamarlo desde tu código:

```bash
curl -X POST "https://api.apify.com/v2/acts/euroscrape~wallapop-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searches": ["bicicleta electrica"], "country": "ES", "maxItemsPerSearch": 50, "priceMax": 800}'
```

Los agentes de IA pueden usarlo mediante el servidor MCP de Apify: `https://mcp.apify.com?tools=euroscrape/wallapop-scraper`.

## Cuánto cuesta

Se paga por resultado, sin suscripción: 0,003 $ por iniciar una ejecución, 0,0002 $ por cada anuncio devuelto y 0,0006 $ por anuncio si pides el detalle completo (precios leídos de la ficha el 2026-11-09). Una prueba con 50 anuncios cuesta unos 0,013 $. Una ejecución de vigilancia sin novedades cuesta solo el inicio. Con suscripción de Apify hay un descuento del 10 al 30 % según el plan.

## Preguntas frecuentes

**¿Wallapop tiene una API oficial para leer anuncios?** No hemos encontrado una pública para leer resultados de búsqueda. Esta herramienta no es oficial y lee solo páginas públicas; revisa las condiciones de uso del sitio para tu caso.

**¿No basta con las alertas de la app?** Para una o dos búsquedas, normalmente sí. El scraper compensa si sigues muchas búsquedas, quieres filtrar por precio o puntuación de chollo, recibir bajadas de precio o enviar el aviso a Telegram, Discord, Slack o a tu sistema.

**¿Con qué frecuencia puedo comprobar anuncios nuevos?** Con la que programes, incluso cada 15 minutos. Cada ejecución paga el inicio, así que una comprobación cada 15 minutos cuesta unos 0,29 $ al día más los anuncios nuevos.

**¿Se obtienen datos personales?** Obtienes los datos del anuncio y su ubicación aproximada. Si los tratas más allá del uso personal, eres responsable de cumplir el RGPD.

[Abrir Wallapop Scraper en Apify](https://apify.com/euroscrape/wallapop-scraper)

Páginas relacionadas: [alerta Marktplaats (neerlandés)](/guides/marktplaats-zoekopdracht-alert), [Subito (italiano)](/guides/subito-api-avviso-annunci), [alternativa al Suchagent de willhaben (alemán)](/guides/willhaben-suchagent-alternative), [Kleinanzeigen API (alemán)](/guides/kleinanzeigen-api), [Vinted price alert (inglés)](/guides/vinted-price-alert) y [todas las guías](/guides/).
