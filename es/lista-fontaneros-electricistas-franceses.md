---
lang: es
ref: fr-plumbers
title: Lista de fontaneros y electricistas franceses, con sello RGE
description: >-
  Exporte empresas francesas de fontanería y electricidad del registro oficial SIRENE por zona y plantilla, con sello RGE, NIF-IVA y datos financieros.
---
# Lista de fontaneros y electricistas franceses: exportar instaladores por zona, tamaño y sello RGE

Vender bombas de calor, calderas, herramientas, software o seguros a los instaladores franceses empieza por una pregunta: ¿quiénes son y cuántos hay? El registro oficial de empresas la responde gratis, si se consigue sacar en forma de lista. Esta guía da las cifras reales de dos oficios, la fontanería (código NAF 43.22A) y la instalación eléctrica (código NAF 43.21A), y muestra cómo exportarlos con el [French Companies Scraper](https://apify.com/euroscrape/france-companies), una herramienta no oficial en Apify que lee los datos abiertos oficiales.

## Cuántos hay (registro oficial, 9 de noviembre de 2026)

Recuentos de la API gubernamental Recherche d'entreprises, solo empresas activas, leídos el 9 de noviembre de 2026:

| | Fontanería (43.22A) | Electricidad (43.21A) |
|---|---|---|
| Empresas con 1 a 2 empleados | 8.499 | más de 10.000 |
| 3 a 5 empleados | 3.649 | 5.611 |
| 6 a 9 empleados | 1.660 | 2.752 |
| 10 empleados o más | 1.454 | 3.299 |
| Con sello RGE (cualquier tamaño) | 6.965 | 5.607 |
| RGE y 10 empleados o más | 907 | 1.089 |

Son 15.262 empresas de fontanería con empleados y más de 21.000 instaladores eléctricos (la búsqueda oficial deja de contar en 10.000 en el tramo más pequeño). El sello RGE («Reconnu Garant de l'Environnement») es el que necesitan los hogares franceses para recibir ayudas públicas a la rehabilitación energética: un instalador RGE es el cliente natural de bombas de calor, aislamiento y equipos solares.

Dónde están, contando las empresas con empleados que tienen su sede o un establecimiento en el departamento: en fontanería encabezan París (782), Seine-Saint-Denis (760), Val-de-Marne (557), Bocas del Ródano (551) y Val-d'Oise (541); en electricidad, Seine-Saint-Denis (1.365), París (1.112), Ródano (1.014), Val-d'Oise (982) y Bocas del Ródano (957).

## Un registro real

De una ejecución del 9 de noviembre de 2026 (fontanería, Ródano, 10 a 49 empleados, solo RGE), un registro, abreviado; los nombres de los administradores se omiten aquí:

```json
{
  "siren": "444879100",
  "name": "INITIALES",
  "status": "active",
  "createdAt": "2002-12-19",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "43.22A",
  "nafLabel": "Travaux d’installation d’eau et de gaz en tous locaux",
  "employees": { "code": "11", "label": "10 à 19 salariés", "min": 10, "max": 19, "year": 2024 },
  "openEstablishmentsCount": 2,
  "headquarters": { "siret": "44487910000022", "city": "LYON", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2025, "revenue": 3325646, "netIncome": 20215, "revenueDisclosed": true },
  "vatNumber": "FR53444879100",
  "labels": ["RGE"]
}
```

Una búsqueda por departamento devuelve también las empresas con sede en otro lugar pero con un establecimiento en la zona, y ese establecimiento aparece en la lista: en la misma ejecución, una empresa con sede en París apareció por su centro en el Ródano.

## La entrada

Todas las empresas de fontanería RGE con 10 a 49 empleados en el Ródano:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["69"],
  "employeeRanges": ["11", "12"],
  "labels": ["rge"],
  "maxItems": 500
}
```

Añada `"43.21A"` a `nafCodes` para los electricistas, `"43.22B"` para los instaladores de calefacción y climatización, o indique varios departamentos. Ponga `findContacts` en `true` para añadir el sitio web propio, los correos y los teléfonos de cada empresa: un sitio solo se conserva cuando muestra el SIREN de la empresa, algo que exige la ley francesa. La [página de ejemplo](/examples/france-companies/) (en inglés) tiene un fichero de salida real, y la [guía de la API de datos de empresas francesas](/es/api-datos-empresas-francesas) compara las otras formas de obtener los mismos datos.

## Precios

4 $ por cada 1.000 empresas, más 25 $ por cada 1.000 empresas solo cuando se encuentran sitio web y contactos, y 0,003 $ por inicio de ejecución. Los 907 fontaneros RGE con 10 empleados o más cuestan unos 3,60 $ sin contactos. Sin suscripción.

## Preguntas frecuentes

**¿El sello RGE figura en los datos oficiales?**
Sí. El directorio gubernamental señala las empresas que tienen el sello RGE, y el Actor lo devuelve en `labels` y puede filtrar por él (`"labels": ["rge"]`).

**¿Por qué los recuentos por departamento suman más que el total nacional?**
Porque una empresa con centros en varios departamentos cuenta en cada uno. Las cifras nacionales de la tabla cuentan cada empresa una sola vez. Para quedarse solo con las empresas cuya sede está en su zona, ponga `headquartersInArea` en `true`.

**¿Puedo recibir solo los instaladores nuevos?**
Sí: defina `createdAfter`, o dé a la búsqueda un nombre de monitor y prográmela cada semana para recibir solo las empresas no entregadas antes, con alertas por Telegram, Slack, Discord o un webhook.

**¿Puedo usar estos datos para prospección?**
Los datos de SIRENE son datos abiertos públicos bajo la Licence Ouverte. Los nombres de los administradores son datos personales: úselos conforme al RGPD (interés legítimo, derecho de oposición). Las empresas que pidieron no ser difundidas no se devuelven.

*Fuente de los datos: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Sin vínculo con el INSEE, la ADEME ni ninguna base de datos de empresas. Esta página existe también [en inglés](/guides/french-plumbers-electricians-list); hay un resumen en francés en [/fr/entreprises](/fr/entreprises).*
