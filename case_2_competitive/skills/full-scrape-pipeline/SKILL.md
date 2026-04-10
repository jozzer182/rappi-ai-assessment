---
name: "full-scrape-pipeline"
description: "Pipeline completo: descarga HTML de las 3 plataformas (Rappi, DiDi Food, Uber Eats) para una direccion y luego sube los datos parseados a Firestore. Usar cuando el usuario pida scrapear/descargar una direccion completa o ejecutar el pipeline completo para un numero de direccion (1-20)."
---

# Pipeline Completo de Scraping + Upload a Firestore

Esta skill ejecuta el pipeline completo para una direccion:

1. Descarga HTML de Rappi McDonalds
2. Descarga HTML de DiDi Food McDonalds
3. Descarga HTML de Uber Eats McDonalds
4. Parsea los 3 HTML y sube los datos a Firestore

## Cuando el usuario te de un numero de direccion N, ejecuta estos 4 pasos EN ORDEN:

### PASO 1 - Descargar HTML de Rappi

Ejecuta exactamente esto (reemplaza N con el numero real):

```bash
openclaw agent --session-id rappiN-pipeline --timeout 300 --message "Descarga el HTML de Rappi para la direccion numero N"
```

Espera a que termine antes de continuar.

### PASO 2 - Descargar HTML de DiDi Food

Ejecuta exactamente esto:

```bash
openclaw agent --session-id didiN-pipeline --timeout 300 --message "Descarga el HTML de DiDi para la direccion numero N"
```

Espera a que termine antes de continuar.

### PASO 3 - Descargar HTML de Uber Eats

Ejecuta exactamente esto:

```bash
openclaw agent --session-id uberN-pipeline --timeout 300 --message "Descarga el HTML de Uber Eats para la direccion numero N"
```

Espera a que termine antes de continuar.

### PASO 4 - Verificar que los 3 HTML existen

Ejecuta:

```bash
ls -lh /home/jlzdz/rappi_N.html /home/jlzdz/didi_N.html /home/jlzdz/uber_N.html
```

Si alguno falta, reportalo pero continua con el paso 5 de todos modos.

### PASO 5 - Parsear y subir a Firestore

Ejecuta:

```bash
cd /home/jlzdz && python3 parse_and_upload.py --num N
```

Este script:

- Lee automaticamente la direccion, zona y tipo del JSON
- Parsea los 3 archivos HTML (rappi_N.html, didi_N.html, uber_N.html)
- Extrae productos, precios, promociones de cada plataforma
- Sube todo a Firestore en la coleccion `competitive_data`

### PASO 6 - Reporte final

Muestra un resumen con:

- Direccion procesada
- Archivos HTML descargados (tamano de cada uno)
- Cantidad de productos parseados por plataforma
- Estado de la subida a Firestore
- Cualquier error encontrado

## Importante

- NO preguntes nada, ejecuta todos los pasos directamente
- Cada paso de descarga tarda entre 1-5 minutos, ten paciencia
- Si una plataforma falla, continua con las demas
- El script parse_and_upload.py maneja errores de archivos faltantes
- Al finalizar muestra el resumen completo
