---
lang: es
title: Empresas de nueva creación BORME: listado diario en CSV
description: Listado de empresas nuevas de España desde el BORME: capital, domicilio, objeto y administradores. Filtro por provincia. Pago por resultado, 20 gratis.
---
# Empresas de nueva creación en el BORME: cómo obtener el listado en una tabla

Cada empresa nueva de España se publica en el BORME, el Boletín Oficial del Registro Mercantil. Sale todos los días laborables, es gratuito y cada anuncio indica la razón social, el domicilio, el capital y los administradores. El problema es el formato: el BORME es un conjunto de ficheros PDF por provincia, con un párrafo de texto por empresa. No existe una búsqueda oficial que responda a «las sociedades constituidas esta semana en Málaga con más de 10.000 € de capital» con una tabla.

Esta página explica con honestidad qué opciones hay para tener un **listado de empresas nuevas en España** y dónde encaja el [Spain New Companies Scraper](https://apify.com/euroscrape/spain-companies), una herramienta no oficial que funciona en Apify y lee el BORME tal como lo publica la Agencia Estatal Boletín Oficial del Estado.

## Opciones para obtener empresas nuevas

- **El BORME en boe.es.** Gratuito y oficial. La sección A recoge las inscripciones, un PDF por provincia. Ideal para leer o citar un anuncio concreto; para montar una lista hay que abrir decenas de PDF al día.
- **El sumario de datos abiertos del BOE.** La misma agencia publica un sumario diario legible por máquina (boe.es/datosabiertos) con los documentos de cada día. Es el punto de partida correcto si programa usted mismo, pero lista documentos, no empresas: el nombre, el capital y los administradores siguen dentro del texto y hay que extraerlos.
- **El Registro Mercantil.** La respuesta autorizada sobre una empresa concreta que ya conoce (notas simples, cuentas depositadas). Pensado para consultas de una en una y de pago; no sirve para obtener todas las empresas nuevas.
- **Bases de datos comerciales de empresas.** Servicios por suscripción con buscador, datos financieros y exportación. Merecen la pena si usa sus extras a diario.
- **El scraper del BORME en Apify.** Una entrada con filtros (fechas, provincias, palabras clave, códigos CNAE, forma jurídica, capital) y una fila limpia por anuncio. Paga por empresa, sin suscripción.

Use el BORME cuando necesite leer o citar un anuncio y el Registro Mercantil cuando necesite una certificación. Use el scraper cuando necesite **todas las empresas nuevas de una provincia o sector** como filas, cada día o cada semana: captación comercial, estudios de mercado, alertas para asesorías, bancos o proveedores.

No sirve para buscar una empresa existente por nombre o NIF, y no devuelve correos ni teléfonos, porque el BORME no los publica.

## Qué contiene cada registro

Razón social y forma jurídica, provincia, objeto social tal como se publica, código CNAE cuando el anuncio lo incluye, domicilio y municipio, capital, fecha de comienzo de operaciones, administradores y socio único según el anuncio, datos registrales (hoja, inscripción, fecha), fecha del BORME y enlace al PDF oficial. Los nombres de personas físicas se omiten en los ejemplos públicos de este sitio.

Cuántas sociedades se constituyen en cada provincia, día a día y actualizado cada día laborable: [empresas nuevas por provincia](/es/empresas-nuevas/).

## Un ejemplo real

Del BORME del 6 de noviembre de 2026, una sociedad de Madrid (campos acortados; los datos son los de esa fecha):

```json
{
  "name": "FEVEH IBERIA SL",
  "legalForm": "SL",
  "events": ["incorporation", "sole_shareholder_change", "appointment"],
  "operationsStart": "2026-07-31",
  "city": "ROZAS DE MADRID (LAS)",
  "capitalEur": 3000,
  "soleShareholder": "ESFRA GENERAL DE SERVICIOS Y CONSULTORIA SL",
  "registry": { "sheet": "M 896684", "entry": "1", "registeredOn": "2026-10-29" },
  "province": "MADRID",
  "publicationDate": "2026-11-06",
  "bormeUrl": "https://www.boe.es/borme/dias/2026/11/06/pdfs/BORME-A-2026-214-28.pdf"
}
```

La [página de ejemplo](/examples/spain-companies/) contiene la entrada y la salida completas. Para entender las fuentes con más detalle, lea la [guía de datos de empresas españolas y el BORME](/guides/spain-company-data-borme) (en inglés).

## Cómo obtener el listado en tres pasos

1. Abra el [Spain New Companies Scraper](https://apify.com/euroscrape/spain-companies) en Apify (basta una cuenta gratuita).
2. Elija los días, las provincias y el tipo de anuncio (constitución, nombramientos, disolución, concurso).
3. Ejecute y descargue el resultado en CSV, Excel o JSON, o prográmelo cada día laborable.

Ejemplo de entrada, para las sociedades constituidas en la última semana en Madrid:

```json
{
  "daysBack": 7,
  "provinces": ["Madrid"],
  "eventTypes": ["incorporation"],
  "maxItems": 50
}
```

Si también trabaja con empresas francesas, consulte la [base de datos de empresas francesas](/es/api-datos-empresas-francesas).

## Precio

0,004 $ por empresa y 0,003 $ por ejecución. Las primeras 20 empresas de cada ejecución son gratuitas y el resumen final también. Sin suscripción; las cuentas nuevas de Apify incluyen crédito mensual gratuito para probar.

## Preguntas frecuentes

**¿De dónde salen los datos?**
Del BORME oficial publicado por la Agencia Estatal Boletín Oficial del Estado. La herramienta no es oficial ni está afiliada al BOE ni al Registro Mercantil.

**¿Con qué frecuencia hay empresas nuevas?**
El BORME se publica todos los días laborables. Puede ejecutar la herramienta cada día para recibir solo las constituciones recientes.

**¿Puedo filtrar por provincia, capital o sector?**
Sí: por provincia, fechas, palabras clave del objeto social, código CNAE (cuando el anuncio lo incluye), forma jurídica y capital.

**¿Incluye correo electrónico o teléfono?**
No. El BORME no publica esos datos. Para encontrar el sitio web de una empresa puede combinarlo con otras herramientas.

**¿Hay una base de datos de empresas españolas gratuita?**
El propio BORME es gratuito, pero está en PDF. Esta herramienta lo convierte en filas; las 20 primeras de cada ejecución no cuestan nada.

[Probar el Spain New Companies Scraper en Apify](https://apify.com/euroscrape/spain-companies)
