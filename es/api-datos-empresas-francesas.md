---
lang: es
ref: fr-companies-api
title: API de datos de empresas francesas: exportar SIRENE por NAF
description: >-
  Exporte empresas francesas del registro oficial SIRENE por código NAF, zona y plantilla, con administradores, NIF-IVA y contactos verificados. Pago por empresa.
---
# API de datos de empresas francesas: exportar el registro SIRENE por actividad, zona y tamaño

Cada empresa de Francia tiene un número SIREN y una ficha en el registro nacional: código de actividad (NAF), dirección de la sede, tramo de plantilla, fecha de creación, forma jurídica y administradores. Los datos son públicos, gratuitos y se actualizan a diario. Lo difícil es sacarlos en forma de lista limpia: la API oficial de búsqueda responde a una consulta cada vez y se detiene en 10.000 resultados, los ficheros completos son grandes y están en bruto, y ninguno indica el sitio web de una empresa ni cómo contactarla.

Esta guía compara las opciones con honestidad y muestra dónde encaja el [French Companies Scraper](https://apify.com/euroscrape/france-companies). Es una herramienta no oficial que funciona en Apify y lee los datos abiertos oficiales. Esta página existe también [en inglés](/guides/french-company-data-api) y [en francés](/fr/entreprises).

Para saber cuántas empresas tiene un sector en un departamento, el [contador de empresas](/tools/french-company-counter) gratuito (en inglés) consulta el registro en directo.

## Las opciones para obtener datos de empresas francesas

- **La API oficial Recherche d'entreprises** (gestionada por la agencia digital del Gobierno francés). Gratuita, sin clave, con los mismos datos que muestra el directorio público annuaire-entreprises.data.gouv.fr. Ideal para consultar un SIREN conocido o hacer una búsqueda pequeña. Cada búsqueda se detiene en 10.000 resultados, y la paginación, los límites de frecuencia y la limpieza de los códigos corren de su cuenta.
- **La API SIRENE del INSEE y los ficheros completos.** Fuente de referencia y gratuita, con cuenta para la API. Los ficheros completos contienen todas las empresas y todos los establecimientos, pero hay que descargar y tratar ficheros grandes y después cruzarlos con otras fuentes para obtener administradores o cuentas.
- **Bases de datos comerciales de empresas.** Servicios de suscripción construidos sobre los mismos registros, con una interfaz cuidada, cuentas anuales y exportaciones. Encajan bien cuando se necesitan sus extras y se usan a diario.
- **El French Companies Scraper en Apify.** Una entrada con filtros (códigos NAF o una palabra clave, departamentos, códigos postales, regiones, plantilla, facturación, fecha de creación, forma jurídica, sellos oficiales) y un registro limpio por empresa. Cuando una búsqueda superaría el tope de 10.000 resultados, la divide por sí mismo por departamento, plantilla y actividad, de modo que se puede exportar un sector entero. Se paga por empresa, sin suscripción.

Use la API oficial cuando necesite una sola empresa o una consulta pequeña y gratuita. Use el scraper cuando necesite una lista para ventas, estudio de mercado o verificación de proveedores, en una hoja de cálculo o directamente en su CRM.

**Por sector, con recuentos reales del registro:** [fontaneros y electricistas, con el sello RGE](/es/lista-fontaneros-electricistas-franceses) · [restaurantes](/es/base-datos-restaurantes-franceses) · [empresas de software](/es/lista-empresas-software-francesas).

## Qué contiene un registro

SIREN, nombre, estado, fecha de creación y antigüedad de la empresa, forma jurídica, categoría de empresa (pyme, tamaño intermedio, grande), código NAF con su descripción, tramo de plantilla con límites numéricos, sede con SIRET, dirección, departamento, región y coordenadas, los establecimientos que coinciden con su zona, última facturación y resultado neto cuando se han publicado (las cuentas confidenciales llegan como `null`, no como 0), el NIF-IVA intracomunitario, sellos oficiales como RGE, convenios colectivos y enlaces al directorio público. Los administradores se incluyen cuando el registro los indica.

Tres opciones añaden lo que el registro no da:

- **Sitio web y contactos.** El Actor busca el sitio web propio de la empresa y lo conserva como `verified_siren` solo cuando el SIREN de la empresa aparece en el sitio, algo que la ley francesa exige en toda web de empresa. Después lee correos, teléfonos y redes sociales en la portada, el aviso legal y la página de contacto.
- **Comprobación de insolvencia (BODACC).** Una empresa en liquidación sigue figurando como activa en SIRENE hasta que se da de baja. La comprobación añade los procedimientos de salvaguarda, concurso y liquidación y los planes judiciales, con fechas y enlace al anuncio oficial, para quitarlas de una lista de prospección o quedarse solo con ellas en un seguimiento de riesgo.
- **Verificación de empresa (KYB).** El NIF-IVA se valida en VIES, el registro de la Comisión Europea, y una lista `riskFlags` enuncia hechos simples: cese de actividad, sede cerrada, procedimiento judicial en curso, NIF-IVA no válido, creada hace menos de seis meses, pérdida neta, sin cuentas desde hace tres años.

## Un ejemplo real

De una ejecución del 29 de septiembre de 2026, un registro, abreviado. El registro cambia a diario: estos valores solo valen para esa ejecución.

```json
{
  "siren": "501542021",
  "name": "SYSTEMES SOLAIRES",
  "status": "active",
  "createdAt": "2007-12-07",
  "legalForm": { "code": "5599", "label": "SA à conseil d'administration (s.a.i.)" },
  "companyCategory": "PME",
  "nafCode": "43.22B",
  "nafLabel": "Travaux d’installation d’équipements thermiques et de climatisation",
  "employees": { "code": "12", "label": "20 à 49 salariés", "min": 20, "max": 49, "year": 2023 },
  "openEstablishmentsCount": 251,
  "headquarters": { "siret": "50154202100057", "city": "COURNON-D'AUVERGNE", "department": "63", "regionName": "Auvergne-Rhône-Alpes" },
  "latestFinances": { "year": 2024, "revenue": 36754436, "netIncome": 9196836 },
  "vatNumber": "FR02501542021",
  "labels": ["RGE"]
}
```

Y lo que pueden decir unas pocas ejecuciones: el 2 de noviembre de 2026, seis ejecuciones con el código NAF 10.71C (panaderías) mostraron que, en seis grandes departamentos, cerca de una panadería de cada diez se creó después del 1 de enero de 2025, del 7,7 % en Gironda al 11,7 % en Bocas del Ródano, la mayoría como SAS. Cada ejecución duró entre 21 y 70 segundos. Hay más cifras como estas en los [artículos](/articles/) (en inglés).

## La entrada

Todas las empresas de fontanería (NAF 43.22A) con 10 a 49 empleados en Isère, con su sitio web y sus contactos:

```json
{
  "nafCodes": ["43.22A"],
  "departments": ["38"],
  "employeeRanges": ["11", "12"],
  "maxItems": 100,
  "findContacts": true
}
```

La [página de ejemplo](/examples/france-companies/) (en inglés) muestra esta entrada con un fichero de salida real. Programe la misma búsqueda cada semana con un nombre de monitor y recibirá solo las empresas nuevas y aquellas cuyos datos clave han cambiado (estado, administradores, dirección, actividad, plantilla o forma jurídica), con alertas por Telegram, Discord, Slack o un webhook.

## Precios

4 $ por cada 1.000 empresas, más 25 $ por cada 1.000 empresas solo cuando se encuentran sitio web y contactos, y 0,003 $ por inicio de ejecución. Las comprobaciones de insolvencia y de IVA no cuestan nada más. No hay suscripción: una lista de 500 empresas sin contactos cuesta unos 2 $.

## Preguntas frecuentes

**¿Es legal usar los datos de empresas francesas?**
Los datos de SIRENE y del RNE son datos abiertos públicos bajo la Licence Ouverte. Los nombres de los administradores son datos personales: úselos conforme al RGPD, por ejemplo para prospección B2B con interés legítimo y derecho de oposición. Las empresas que pidieron no ser difundidas no se devuelven.

**¿Puedo obtener más de 10.000 empresas?**
Sí. Cuando una búsqueda superaría el tope oficial, el Actor la divide por departamento, plantilla y actividad y fusiona los resultados.

**¿Qué actualidad tienen los datos?**
La API oficial se actualiza a diario a partir del INSEE y del INPI, y cada ejecución la lee en directo.

**¿Puede llamarlo un agente de IA?**
Sí. Añada `https://mcp.apify.com?tools=euroscrape/france-companies` a Claude, Cursor o cualquier cliente MCP, o llame a `POST https://api.apify.com/v2/acts/euroscrape~france-companies/run-sync-get-dataset-items` desde su código.

*Fuente de los datos: API Recherche d'entreprises (DINUM), Licence Ouverte 2.0. Sin vínculo con el INSEE, el INPI ni ninguna base de datos de empresas.*

¿Necesita comprobar los NIF-IVA de una lista de proveedores? Vea la [comprobación masiva de números de IVA en VIES](/guides/bulk-vat-number-check) (en inglés).
