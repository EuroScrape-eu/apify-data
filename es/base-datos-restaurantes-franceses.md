---
lang: es
ref: fr-restaurants
title: Base de datos de restaurantes franceses, por ciudad y tamaño
description: >-
  Exporte empresas francesas de restauración del registro oficial SIRENE por ciudad, departamento y plantilla, con datos financieros, NIF-IVA y sellos.
---
# Base de datos de restaurantes franceses: exportar empresas de restauración por ciudad, tamaño y cuentas

Distribuidores de alimentación, software de caja y de reservas, proveedores de pago, empresas de selección y aseguradoras venden a los mismos clientes: los restaurantes franceses con personal. El registro oficial de empresas los recoge todos, con su código de actividad, tamaño, sede y cuentas publicadas. Esta guía da las cifras reales de la restauración tradicional (código NAF 56.10A) y muestra cómo exportarlas con el [French Companies Scraper](https://apify.com/euroscrape/france-companies), una herramienta no oficial en Apify que lee los datos abiertos oficiales.

## Cuántos hay (registro oficial, 9 de noviembre de 2026)

Recuentos de la API gubernamental Recherche d'entreprises, empresas activas con código NAF 56.10A, leídos el 9 de noviembre de 2026:

| Tamaño | Empresas de restauración |
|---|---|
| 1 a 9 empleados | más de 30.000 (la búsqueda oficial deja de contar en 10.000 en cada uno de los tres tramos) |
| 10 a 19 empleados | 9.096 |
| 20 a 49 empleados | 3.169 |
| 50 empleados o más | 353 |

Así, más de 42.000 empresas de restauración tradicional tienen empleados, y 12.618 de ellas tienen 10 o más: los independientes medianos y los pequeños grupos que compran software, equipamiento y servicios.

Dónde están, contando las empresas con empleados que tienen su sede o un establecimiento en el departamento: París (8.720), Bocas del Ródano (2.292), Altos del Sena (2.200), Ródano (2.152), Alpes Marítimos (2.060) y Norte (1.765). La comida rápida tiene su propio código (56.10C) y puede añadirse a la misma búsqueda.

## Un registro real

De una ejecución del 9 de noviembre de 2026 (restauración tradicional, París, 50 a 199 empleados), un registro, abreviado; los nombres de los administradores se omiten aquí:

```json
{
  "siren": "489358366",
  "name": "MSM 1888 (ANNETTE ET VICTOR)",
  "status": "active",
  "createdAt": "2006-03-30",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "nafCode": "56.10A",
  "nafLabel": "Restauration traditionnelle",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 29,
  "headquarters": { "siret": "48935836600024", "city": "PARIS", "department": "75", "regionName": "Île-de-France" },
  "latestFinances": { "year": 2024, "revenue": 19870779, "netIncome": 4121464, "revenueDisclosed": true },
  "vatNumber": "FR92489358366",
  "labels": ["food safety inspected (Alim'Confiance)", "gender equality index published"]
}
```

El número de establecimientos abiertos distingue un restaurante único de un grupo (29 locales aquí). En la misma ejecución, otra empresa de restauración de París tenía el sello ecológico del registro de la Agence Bio.

## La entrada

Todas las empresas de restauración tradicional con 20 a 99 empleados en París y Altos del Sena, con su sitio web y sus contactos:

```json
{
  "nafCodes": ["56.10A"],
  "departments": ["75", "92"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000,
  "findContacts": true
}
```

Un sitio web solo se conserva cuando muestra el SIREN de la empresa, algo que la ley francesa exige en las webs de empresa; después se leen en él correos, teléfonos y redes sociales. La facturación y el resultado neto llegan cuando la empresa ha publicado sus cuentas, y como `null` (nunca 0) cuando son confidenciales. La [página de ejemplo](/examples/france-companies/) (en inglés) tiene un fichero de salida real, y la [guía de la API de datos de empresas francesas](/es/api-datos-empresas-francesas) compara las otras formas de obtener los mismos datos.

## Precios

4 $ por cada 1.000 empresas, más 25 $ por cada 1.000 empresas solo cuando se encuentran sitio web y contactos, y 0,003 $ por inicio de ejecución. Los 3.169 restaurantes con 20 a 49 empleados cuestan unos 12,70 $ sin contactos. Sin suscripción.

## Preguntas frecuentes

**¿Enumera todos los restaurantes de una calle, como haría un mapa?**
No. Enumera las empresas registradas con un código de actividad de restauración, con su sede y los establecimientos de su zona. Para locales con valoraciones y horarios, use una herramienta de Google Maps; para la empresa que hay detrás (razón social, tamaño, cuentas, IVA), use el registro.

**¿Por qué los recuentos por departamento suman más que el total nacional?**
Porque un grupo con restaurantes en varios departamentos cuenta en cada uno. Las cifras nacionales de la tabla cuentan cada empresa una sola vez. Para quedarse solo con las empresas cuya sede está en su zona, ponga `headquartersInArea` en `true`.

**¿Puedo recibir solo los restaurantes recién abiertos?**
Sí: defina `createdAfter`, o dé a la búsqueda un nombre de monitor y prográmela cada semana para recibir solo las empresas nuevas, con alertas por Telegram, Slack, Discord o un webhook.

**¿Es legal usarlo para prospección comercial?**
Los datos de SIRENE son datos abiertos públicos bajo la Licence Ouverte. Los nombres de los administradores son datos personales: úselos conforme al RGPD (interés legítimo, derecho de oposición). Las empresas que pidieron no ser difundidas no se devuelven.

*Fuente de los datos: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Sin vínculo con el INSEE ni con ninguna base de datos de empresas. Esta página existe también [en inglés](/guides/french-restaurants-database); hay un resumen en francés en [/fr/entreprises](/fr/entreprises).*
