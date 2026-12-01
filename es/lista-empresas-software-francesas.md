---
lang: es
ref: fr-software
title: Lista de empresas de software francesas, por región y tamaño
description: >-
  Exporte empresas francesas de software e informática del registro oficial SIRENE por región, departamento y plantilla, con datos financieros y NIF-IVA.
---
# Lista de empresas de software francesas: exportar empresas informáticas por región, tamaño y cuentas

Empresas de selección, inversores, proveedores de SaaS y agencias que buscan socios en Francia necesitan la misma lista: empresas de software con personal, dónde están y qué tamaño tienen. El registro oficial de empresas la tiene, bajo el código NAF 62.01Z (programación informática). Esta guía da las cifras reales y muestra cómo exportarlas con el [French Companies Scraper](https://apify.com/euroscrape/france-companies), una herramienta no oficial en Apify que lee los datos abiertos oficiales.

## Cuántas hay (registro oficial, 9 de noviembre de 2026)

Recuentos de la API gubernamental Recherche d'entreprises, empresas activas con código NAF 62.01Z, leídos el 9 de noviembre de 2026:

| Tamaño | Empresas de software |
|---|---|
| 1 a 2 empleados | 5.285 |
| 3 a 5 empleados | 2.064 |
| 6 a 9 empleados | 1.185 |
| 10 a 19 empleados | 1.138 |
| 20 a 49 empleados | 758 |
| 50 empleados o más | 348 |

Son 10.778 empresas de programación con empleados, 2.244 de ellas con 10 o más. Más de 10.000 empresas activas más con este código no tienen plantilla registrada, y 652 declaran cero empleados (autónomos, sociedades holding y empresas nuevas): deje vacío el filtro de plantilla para incluirlas.

En total, unas **101.200 empresas activas distintas** tienen el código 62.01Z (16 de noviembre de 2026), contadas por SIREN. Una sola búsqueda nacional no lo muestra: la API deja de contar en 10.000. Sumamos una búsqueda por departamento, y París por código postal: París 27.885, Hauts-de-Seine 6.743, Rhône 5.553, Bouches-du-Rhône 4.168. Una empresa con establecimientos en varios departamentos cuenta en cada uno: la suma da 125.100, sin SIREN repetidos 101.200 (París: 23.667 distintas). El [contador de empresas francesas](/tools/french-company-counter) rehace esta suma en directo para cualquier código NAF.

Dónde están, contando las empresas con empleados que tienen su sede o un establecimiento en el departamento: París (3.661), Altos del Sena (1.295), Ródano (794), Bocas del Ródano (513), Val-de-Marne (485) y Gironda (463). Los códigos afines caben en la misma búsqueda: 62.02A (consultoría informática), 62.03Z (gestión de instalaciones informáticas), 58.29C (edición de software).

## Un registro real

De una ejecución del 9 de noviembre de 2026 (código 62.01Z, Ródano, 50 a 199 empleados), un registro, abreviado; los nombres de los administradores se omiten aquí:

```json
{
  "siren": "387495799",
  "name": "VISIATIV SOLUTIONS ENTREPRISE",
  "status": "active",
  "createdAt": "1992-05-04",
  "legalForm": { "code": "5710", "label": "SAS, société par actions simplifiée" },
  "companyCategory": "GE",
  "nafCode": "62.01Z",
  "nafLabel": "Programmation informatique",
  "employees": { "code": "22", "label": "100 à 199 salariés", "min": 100, "max": 199, "year": 2024 },
  "openEstablishmentsCount": 15,
  "headquarters": { "siret": "38749579900067", "city": "CHARBONNIERES-LES-BAINS", "department": "69", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 84495737, "netIncome": 3817639, "revenueDisclosed": true },
  "vatNumber": "FR27387495799",
  "labels": ["Qualiopi", "training organization"]
}
```

`companyCategory` es la categoría del INSEE para la empresa en su conjunto, grupo incluido: una filial de 100 a 199 personas puede ser «GE» (gran empresa) por su grupo. Para el tamaño de la propia sociedad, use `employees`.

## La entrada

Todas las empresas de programación con 20 a 99 empleados en Auvernia-Ródano-Alpes y Occitania:

```json
{
  "nafCodes": ["62.01Z"],
  "regions": ["84", "76"],
  "employeeRanges": ["12", "21"],
  "maxItems": 1000
}
```

Ponga `findContacts` en `true` para añadir el sitio web propio, los correos y los teléfonos de cada empresa: un sitio solo se conserva cuando muestra el SIREN de la empresa, algo que exige la ley francesa. La [página de ejemplo](/examples/france-companies/) (en inglés) tiene un fichero de salida real, y la [guía de la API de datos de empresas francesas](/es/api-datos-empresas-francesas) compara las otras formas de obtener los mismos datos.

## Precios

4 $ por cada 1.000 empresas, más 25 $ por cada 1.000 empresas solo cuando se encuentran sitio web y contactos, y 0,003 $ por inicio de ejecución. Las 2.244 empresas de programación con 10 empleados o más cuestan unos 9 $ sin contactos. Sin suscripción.

## Preguntas frecuentes

**¿Puedo ver quién contrata o quién capta financiación?**
No directamente: el registro da tramos de plantilla, fechas de creación y cuentas publicadas. Programe la misma búsqueda cada mes con un nombre de monitor para ver las empresas que han cambiado de tramo de plantilla, de dirección o de forma jurídica.

**¿Por qué los recuentos por departamento suman más que el total nacional?**
Porque una empresa con oficinas en varios departamentos cuenta en cada uno. Las cifras nacionales de la tabla cuentan cada empresa una sola vez. Para quedarse solo con las empresas cuya sede está en su zona, ponga `headquartersInArea` en `true`.

**¿Hay datos financieros de todas las empresas?**
Solo de las que han publicado sus cuentas. Las cuentas confidenciales llegan como `null`, no como 0, para distinguir «desconocido» de «cero».

**¿Es legal usarlo para prospección?**
Los datos de SIRENE son datos abiertos públicos bajo la Licence Ouverte. Los nombres de los administradores son datos personales: úselos conforme al RGPD (interés legítimo, derecho de oposición). Las empresas que pidieron no ser difundidas no se devuelven.

*Fuente de los datos: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Sin vínculo con el INSEE ni con ninguna base de datos de empresas. Esta página existe también [en inglés](/guides/french-software-companies-list); hay un resumen en francés en [/fr/entreprises](/fr/entreprises).*
