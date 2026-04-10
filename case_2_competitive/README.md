# Caso 2 — Sistema de Inteligencia Competitiva

## Índice

1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Decisiones de Arquitectura](#decisiones-de-arquitectura)
3. [Por Qué No Selenium/Playwright Tradicional](#por-qué-no-seleniumplaywright-tradicional)
4. [Arquitectura del Sistema](#arquitectura-del-sistema)
5. [Infraestructura (VM + Proxy + CRD + CDP)](#infraestructura)
6. [Skills de OpenClaw (IA Agéntica)](#skills-de-openclaw)
7. [Parser Unificado + Upload a Firestore](#parser-unificado)
8. [Dashboard Interactivo (Streamlit)](#dashboard-interactivo)
9. [Cobertura Geográfica — 20 Direcciones](#cobertura-geográfica)
10. [Datos Recolectados](#datos-recolectados)
11. [Reproducibilidad — Guía para Evaluadores](#reproducibilidad)
12. [Costos](#costos)
13. [Limitaciones Conocidas](#limitaciones-conocidas)
14. [Estructura de Archivos](#estructura-de-archivos)

---

## Resumen Ejecutivo

Sistema automatizado de inteligencia competitiva que recolecta datos de **McDonald's** en **3 plataformas** (Rappi, DiDi Food, Uber Eats) en **20 direcciones representativas** de la CDMX y zona metropolitana, abarcando segmentos socioeconómicos Wealthy, Middle-class y Low-income.

**Enfoque diferenciador:** En lugar de usar scrapers frágiles basados en selectores CSS que se rompen constantemente por cambios en el DOM de las SPAs, se optó por utilizar **IA agéntica (OpenClaw + Claude Haiku)** que controla un navegador real vía CDP (Chrome DevTools Protocol), interpretando visualmente la página igual que un humano — haciéndolo resistente a cambios de UI.

**Stack tecnológico:**

- **Scraping:** OpenClaw 2026.4.9 + Playwright `connect_over_cdp` + Chrome con proxy mexicano
- **Parsing:** Python + BeautifulSoup (extracción de datos del HTML renderizado)
- **Base de datos:** Google Cloud Firestore (colección `competitive_data`)
- **Dashboard:** Streamlit con Plotly (desplegado en VM de GCP)
- **Infraestructura:** GCE VM (e2-standard-2), Chrome Remote Desktop, proxy residencial MX

---

## Decisiones de Arquitectura

### Producto de referencia: McDonald's

Se eligió McDonald's como producto de referencia por ser:

- **Universal:** Presente en las 3 plataformas en prácticamente todas las zonas
- **Estandarizado:** El Big Mac, McTrío y McNuggets tienen el mismo menú en toda la ciudad
- **Comparable:** Permite comparar precios, fees y tiempos de entrega de un producto idéntico

### Enfoque de scraping: HTML renderizado

En lugar de intentar interceptar APIs internas (que cambian frecuentemente y requieren tokens), se optó por:

1. Navegar a la página de McDonald's en cada plataforma con la dirección configurada
2. Capturar el HTML completamente renderizado (incluyendo datos inyectados por JavaScript)
3. Parsear el HTML offline con BeautifulSoup para extraer datos estructurados

Esto es más robusto que depender de endpoints de API que pueden cambiar sin previo aviso.

---

## Por Qué No Selenium/Playwright Tradicional

Las plataformas de delivery modernas (Rappi, DiDi Food, Uber Eats) presentan múltiples desafíos para el scraping tradicional:

| Desafío                    | Impacto en Scrapers Tradicionales                                              |
| -------------------------- | ------------------------------------------------------------------------------ |
| **SPAs con React/Next.js** | El DOM se genera dinámicamente, los selectores CSS cambian entre deploys       |
| **Detección de bots**      | Fingerprinting de navegador, análisis de patrones de clic, CAPTCHAs            |
| **Geolocalización**        | Requieren dirección real con confirmación en mapa interactivo                  |
| **Modales dinámicos**      | Flujos de cambio de dirección con múltiples pasos y tiempos de carga variables |
| **Anti-scraping agresivo** | Headers anti-bot, rate limiting, bloqueo por IP                                |

### Tasa de fallo observada

Durante el desarrollo, se probaron enfoques tradicionales con Selenium y Playwright scripted:

- **Rappi:** Los selectores CSS del modal de dirección cambiaban entre sesiones. Tasa de fallo ~60%
- **DiDi Food:** El flujo de "Agregar detalles" al cambiar dirección rompía scripts hardcodeados. Tasa de fallo ~70%
- **Uber Eats:** La detección de bots bloqueaba después de 2-3 intentos. Tasa de fallo ~80%

### Solución: IA agéntica

Un agente de IA (Claude Haiku vía OpenClaw) que:

1. **Interpreta la página visualmente** — no depende de selectores CSS específicos
2. **Se adapta a cambios de UI** — si un botón dice "Confirmar" o "Confirma dirección", lo encuentra igual
3. **Maneja errores dinámicamente** — si un selector falla, prueba alternativas
4. **Usa el navegador del usuario** — se conecta a un Chrome real con sesión iniciada vía CDP

El agente ejecuta scripts de Playwright que se conectan al Chrome existente usando `connect_over_cdp('http://127.0.0.1:9222')`, accediendo a `browser.contexts[0]` para heredar cookies y sesión.

---

## Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                        FLUJO COMPLETO                              │
│                                                                     │
│  1. OpenClaw Agent ──► Lee dirección de direcciones.json           │
│  2. Agent genera script Playwright ──► connect_over_cdp(:9222)     │
│  3. Playwright controla Chrome ──► Navega a plataforma             │
│  4. Chrome (con proxy MX) ──► Carga la página                     │
│  5. Script cambia dirección ──► Captura HTML + Screenshot          │
│  6. parse_and_upload.py ──► Parsea HTML con BeautifulSoup          │
│  7. Datos estructurados ──► Se suben a Firestore                  │
│  8. Dashboard Streamlit ──► Lee de Firestore y visualiza           │
└─────────────────────────────────────────────────────────────────────┘
```

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Rappi.com   │     │ DiDi-Food    │     │  UberEats    │
│  (HTTPS)     │     │  (HTTPS)     │     │  (HTTPS)     │
└──────┬───────┘     └──────┬───────┘     └──────┬───────┘
       │                    │                    │
       └────────────┬───────┘────────────────────┘
                    │
          ┌─────────▼──────────┐
          │  Proxy Residencial │
          │  mx.decodo.com     │
          │  :20004 (MX IP)    │
          └─────────┬──────────┘
                    │
          ┌─────────▼──────────┐
          │  Chrome Browser    │
          │  CDP :9222         │
          │  DISPLAY=:21 (CRD) │
          └─────────┬──────────┘
                    │
          ┌─────────▼──────────┐
          │  OpenClaw Agent    │
          │  Claude Haiku 4.5  │
          │  + Playwright CDP  │
          └─────────┬──────────┘
                    │
          ┌─────────▼──────────┐
          │  HTML Files        │
          │  rappi_N.html      │
          │  didi_N.html       │
          │  uber_N.html       │
          └─────────┬──────────┘
                    │
          ┌─────────▼──────────┐
          │  parse_and_upload  │
          │  BeautifulSoup     │
          │  → Firestore       │
          └─────────┬──────────┘
                    │
          ┌─────────▼──────────┐
          │  Streamlit Dashboard│
          │  :8501 (público)   │
          └────────────────────┘
```

---

## Infraestructura

### VM en Google Cloud

| Componente            | Detalle                                       |
| --------------------- | --------------------------------------------- |
| **Nombre**            | `rappi-ai-v2`                                 |
| **Zona**              | `us-central1-b`                               |
| **Tipo de máquina**   | `e2-standard-2` (2 vCPU, 8 GB RAM)            |
| **IP externa**        | `34.172.81.124`                               |
| **Sistema operativo** | Ubuntu 22.04 LTS                              |
| **Docker**            | Contenedor Streamlit corriendo en puerto 8501 |

### Chrome Remote Desktop (CRD)

Chrome Remote Desktop permite ver y controlar visualmente lo que hace el agente de IA en el navegador. Está configurado en `DISPLAY=:21` con Xvfb como servidor X virtual.

- **URL de acceso:** `remotedesktop.google.com/access`
- **DISPLAY:** `:21`
- **Uso:** Verificación visual del scraping en tiempo real

### Proxy Residencial Mexicano

Para que las plataformas devuelvan datos de México (precios en MXN, restaurantes locales), Chrome usa un proxy residencial con IP mexicana:

| Parámetro     | Valor                               |
| ------------- | ----------------------------------- |
| **Proveedor** | Decodo (ex-Smartproxy)              |
| **Host**      | `mx.decodo.com:20004`               |
| **Tipo**      | Proxy residencial rotativo          |
| **País**      | México                              |
| **Uso**       | Garantizar geolocalización mexicana |

### Chrome DevTools Protocol (CDP)

Chrome se lanza con `--remote-debugging-port=9222` y flags anti-detección:

```bash
google-chrome \
  --remote-debugging-port=9222 \
  --proxy-server=http://mx.decodo.com:20004 \
  --user-data-dir=~/.chrome-scraper-profile \
  --disable-blink-features=AutomationControlled \
  --no-first-run \
  --disable-default-apps
```

Esto permite que OpenClaw (vía Playwright) se conecte al navegador existente usando `connect_over_cdp('http://127.0.0.1:9222')`, compartiendo cookies, sesiones y la geolocalización del proxy.

### OpenClaw (Agente de IA)

| Parámetro          | Valor                                                                   |
| ------------------ | ----------------------------------------------------------------------- |
| **Versión**        | 2026.4.9                                                                |
| **Modelo LLM**     | `anthropic/claude-haiku-4-5`                                            |
| **Puerto Gateway** | 18789 (loopback)                                                        |
| **Skills**         | 4 (rappi-scraper, didi-scraper, ubereats-scraper, full-scrape-pipeline) |
| **Browser CDP**    | `http://127.0.0.1:9222`                                                 |

---

## Skills de OpenClaw

Las skills son instrucciones detalladas en Markdown que el agente de IA sigue paso a paso. Cada skill genera un script de Playwright que se conecta al Chrome existente vía CDP.

### `rappi-scraper`

**Archivo:** [`skills/rappi-scraper/SKILL.md`](skills/rappi-scraper/SKILL.md)

**Flujo:**

1. Lee la dirección del JSON → Navega a `rappi.com.mx/restaurantes/1923216656-mcdonalds`
2. Espera 10s → Clic en selector de dirección → Espera 8s (modal)
3. Escribe la dirección → Espera 5s (sugerencias) → Clic en primera sugerencia
4. Confirma ubicación → Espera recarga → Screenshot + HTML

**Invocación:**

```bash
openclaw agent --session-id rappiN --timeout 300 \
  --message "Descarga el HTML de Rappi para la direccion numero N"
```

**Salida:** `~/rappi_N.html` + `~/rappi_N.png`

### `didi-scraper`

**Archivo:** [`skills/didi-scraper/SKILL.md`](skills/didi-scraper/SKILL.md)

**Flujo:**

1. Navega a `didi-food.com/es-MX/food/` → Espera 8s
2. Clic en selector de dirección → Espera 6s → Escribe dirección → Espera 4s
3. Clic en primera sugerencia → Escribe nombre empresa (`casaN`) → Confirmar → Espera 10s
4. Busca "Big mac" → Clic en McDonald's → Espera 4s → Screenshot + HTML

**Invocación:**

```bash
openclaw agent --session-id didiN --timeout 300 \
  --message "Descarga el HTML de DiDi para la direccion numero N"
```

**Salida:** `~/didi_N.html` + `~/didi_N.png`

### `ubereats-scraper`

**Archivo:** [`skills/ubereats-scraper/SKILL.md`](skills/ubereats-scraper/SKILL.md)

**Flujo:**

1. Navega a `ubereats.com/mx/feed` → Espera 14s (página pesada)
2. Clic en ubicación del header → Espera 6s → Clic "Cambiar" → Espera 8s
3. Escribe dirección → Espera 4s → Primera sugerencia → Espera 14s (recarga)
4. Busca "big mac" → Clic en McDonald's (con scroll si es necesario) → Espera 14s → Screenshot + HTML

**Invocación:**

```bash
openclaw agent --session-id uberN --timeout 300 \
  --message "Descarga el HTML de Uber Eats para la direccion numero N"
```

**Salida:** `~/uber_N.html` + `~/uber_N.png`

### `full-scrape-pipeline` (Super-Skill)

**Archivo:** [`skills/full-scrape-pipeline/SKILL.md`](skills/full-scrape-pipeline/SKILL.md)

Ejecuta las 3 skills anteriores en secuencia y luego lanza el parser + upload a Firestore:

```bash
openclaw agent --session-id pipelineN --timeout 900 \
  --message "Ejecuta el pipeline completo para la direccion numero N"
```

Esto equivale a:

1. ✅ Descarga HTML de Rappi
2. ✅ Descarga HTML de DiDi Food
3. ✅ Descarga HTML de Uber Eats
4. ✅ Ejecuta `python3 ~/parse_and_upload.py --num N`

---

## Parser Unificado

**Archivo:** [`parse_and_upload.py`](parse_and_upload.py)

Script Python que parsea los 3 HTMLs y sube datos a Firestore en una sola ejecución:

```bash
# Listar direcciones disponibles
python3 ~/parse_and_upload.py --list

# Parsear y subir dirección 6
python3 ~/parse_and_upload.py --num 6

# Override manual (opcional)
python3 ~/parse_and_upload.py --num 20 --address "Reforma 222" --zone Juarez --type Wealthy
```

### Datos extraídos por plataforma

| Campo                               | Rappi | DiDi Food | Uber Eats |
| ----------------------------------- | ----- | --------- | --------- |
| **Nombre del producto**             | ✅    | ✅        | ✅        |
| **Precio**                          | ✅    | ✅        | ✅        |
| **Precio original** (sin descuento) | ✅    | ✅        | ✅        |
| **Descuento (%)**                   | ✅    | ✅        | ✅        |
| **Descripción**                     | ✅    | ✅        | ✅        |
| **Categoría**                       | ✅    | ✅        | ✅        |
| **Delivery fee**                    | ✅    | ✅        | ✅        |
| **Tiempo de entrega**               | ✅    | ✅        | ✅        |
| **Rating**                          | ✅    | ✅        | ✅        |
| **Disponibilidad**                  | ✅    | ✅        | ✅        |

### Auto-lookup de direcciones

El script lee automáticamente `~/direcciones.json` y determina la dirección, zona y tipo socioeconómico solo con `--num N`. No se requiere especificar nada más.

### Upload a Firestore

Los datos se suben a la colección `competitive_data` en Firestore (proyecto `rappiai`) con la siguiente estructura:

```json
{
  "product_name": "Big Mac Tocino",
  "price": 109.0,
  "original_price": 139.0,
  "discount_pct": 21.6,
  "platform": "rappi",
  "zone": "Polanco",
  "socioeconomic_type": "Wealthy",
  "address": "Av. Presidente Masaryk 61, Polanco, CDMX",
  "category": "Big Mac + Coca",
  "delivery_fee": "Gratis",
  "delivery_time": "34 min",
  "rating": "3.8",
  "scraped_at": "2026-04-10T22:00:00Z"
}
```

---

## Dashboard Interactivo

**URL:** [http://34.172.81.124:8501](http://34.172.81.124:8501) → Página "Caso 2 — Inteligencia Competitiva"

**También accesible vía:** [https://rappiai.web.app](https://rappiai.web.app) (Firebase Hosting redirect)

### Funcionalidades

| Tab                        | Contenido                                                                         |
| -------------------------- | --------------------------------------------------------------------------------- |
| **KPIs**                   | Métricas clave: productos analizados, zonas cubiertas, plataformas comparadas     |
| **Comparativa de Precios** | Gráficos de barras comparando precios de productos equivalentes entre plataformas |
| **Radar de Promociones**   | Análisis de descuentos activos por plataforma y zona                              |
| **Portafolio**             | Análisis de categorías y disponibilidad de productos por plataforma               |
| **Explorador de Datos**    | Tabla interactiva con filtros para explorar todos los datos raw                   |
| **Hallazgos Clave**        | Top 5 insights accionables con recomendaciones para Rappi                         |
| **Contexto Técnico**       | Stack tecnológico, arquitectura y metodología utilizada                           |

### Selector de ubicación

El dashboard incluye un selector de zona que permite filtrar todos los datos y gráficos por ubicación específica o ver el agregado de todas las zonas.

---

## Cobertura Geográfica

20 direcciones seleccionadas para representar la diversidad socioeconómica y geográfica de la CDMX:

### Wealthy (6 direcciones)

| #   | Dirección                 | Zona       | Descripción      |
| --- | ------------------------- | ---------- | ---------------- |
| 1   | Av. Presidente Masaryk 61 | Polanco    | Premium          |
| 2   | Álvaro Obregón 110        | Roma Norte | Trendy           |
| 3   | Av. Insurgentes Sur 1602  | Florida    | Corporativo      |
| 4   | Sonora 180                | Condesa    | Turístico        |
| 5   | Av. Revolución 1500       | San Ángel  | Residencial alto |
| 18  | Av. Santa Fe 440          | Santa Fe   | Centro comercial |

### Middle-class (8 direcciones)

| #   | Dirección              | Zona           | Descripción       |
| --- | ---------------------- | -------------- | ----------------- |
| 6   | Patriotismo 229        | Escandón       | Transición        |
| 7   | Av. Coyoacán 1035      | Del Valle      | Residencial medio |
| 8   | Félix Cuevas 369       | Tlacoquemécatl | Residencial medio |
| 9   | Av. Universidad 1200   | Copilco        | Universitario     |
| 10  | Av. Taxqueña 1201      | Taxqueña       | Transporte        |
| 17  | Blvd. Puerto Aéreo 390 | Aeropuerto     | Hub movilidad     |
| 19  | Av. Xola 900           | Narvarte       | Residencial joven |

### Low-income (6 direcciones)

| #   | Dirección               | Zona        | Descripción       |
| --- | ----------------------- | ----------- | ----------------- |
| 11  | Calzada de Tlalpan 2800 | Portales    | Popular           |
| 12  | Av. Tláhuac 3200        | Iztapalapa  | Periférico        |
| 13  | Av. Zaragoza 200        | V. Carranza | Popular           |
| 14  | Av. Central 500         | Ecatepec    | EdoMex periférico |
| 15  | Av. Texcoco 122         | Neza        | EdoMex popular    |
| 16  | Av. Las Torres 200      | Cuautitlán  | EdoMex lejano     |
| 20  | Ermita Iztapalapa 4200  | Iztapalapa  | Alta densidad     |

---

## Datos Recolectados

### Métricas recolectadas

De acuerdo con los requerimientos del caso técnico, se recolectan las siguientes métricas:

| Métrica Requerida          | Estado                                           |
| -------------------------- | ------------------------------------------------ |
| Precio del producto        | ✅ Precios de Big Mac, McTrío, McNuggets, combos |
| Delivery Fee               | ✅ Costo de envío por plataforma/zona            |
| Service Fee                | ✅ (incluido donde se muestra)                   |
| Tiempo estimado de entrega | ✅ Rango en minutos                              |
| Descuentos activos         | ✅ Porcentaje y tipo de promoción                |
| Disponibilidad             | ✅ Restaurante disponible vs cerrado             |
| Precio final total         | ✅ Calculable con precio + fees                  |

### Zonas actualmente en Firestore

| Zona           | Dirección               | Docs | Tipo         |
| -------------- | ----------------------- | ---- | ------------ |
| Polanco        | #1 - Masaryk 61         | 213  | Wealthy      |
| Tlacoquemécatl | #8 - Félix Cuevas 369   | 270  | Middle-class |
| Neza           | #15 - Texcoco 122       | 320  | Low-income   |
| Roma Norte     | #2 - Álvaro Obregón 110 | 281  | Wealthy      |
| Escandón       | #6 - Patriotismo 229    | 303  | Middle-class |

**Total:** ~1,387 documentos en Firestore

---

## Reproducibilidad

### Guía para Evaluadores

Esta sección explica cómo reproducir el sistema completo desde cero.

### Prerrequisitos

- Cuenta de Google Cloud con facturación habilitada
- `gcloud` CLI instalado y autenticado
- Clave de API de Anthropic (para el LLM de OpenClaw)
- Node.js 18+ (para OpenClaw)
- Python 3.9+

### Paso 1 — Crear la VM

```bash
# Crear VM con Ubuntu 22.04
gcloud compute instances create rappi-ai-scraper \
  --zone=us-central1-b \
  --machine-type=e2-standard-2 \
  --image-family=ubuntu-2204-lts \
  --image-project=ubuntu-os-cloud \
  --boot-disk-size=30GB

# Conectar por SSH
gcloud compute ssh rappi-ai-scraper --zone=us-central1-b
```

### Paso 2 — Instalar Chrome y dependencias

```bash
# Chrome
wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | sudo apt-key add -
echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" | sudo tee /etc/apt/sources.list.d/google-chrome.list
sudo apt update && sudo apt install -y google-chrome-stable

# Xvfb (display virtual)
sudo apt install -y xvfb

# Python dependencies
pip install playwright beautifulsoup4 google-cloud-firestore
playwright install chromium
```

### Paso 3 — Configurar Chrome Remote Desktop

```bash
# Instalar CRD
wget https://dl.google.com/linux/direct/chrome-remote-desktop_current_amd64.deb
sudo dpkg -i chrome-remote-desktop_current_amd64.deb
sudo apt -f install -y

# Configurar (seguir instrucciones en remotedesktop.google.com/headless)
```

Configurar `DISPLAY=:21` en `~/.bashrc`:

```bash
export DISPLAY=:21
```

### Paso 4 — Lanzar Chrome con proxy y CDP

Crear `~/launch_chrome.sh`:

```bash
#!/bin/bash
DISPLAY=${DISPLAY:-:21} google-chrome \
  --remote-debugging-port=9222 \
  --proxy-server=http://PROXY_HOST:PROXY_PORT \
  --proxy-auth=USER:PASS \
  --user-data-dir=$HOME/.chrome-scraper-profile \
  --disable-blink-features=AutomationControlled \
  --no-first-run \
  --disable-default-apps &
echo "Chrome launched, PID: $!"
```

```bash
chmod +x ~/launch_chrome.sh
bash ~/launch_chrome.sh
```

> **Nota:** Se requiere un proxy con IP mexicana para que las plataformas muestren precios y restaurantes de México. Se usó Decodo (`mx.decodo.com:20004`).

### Paso 5 — Iniciar sesión en las plataformas

Conectarse vía Chrome Remote Desktop (`remotedesktop.google.com`) y manualmente:

1. Abrir Rappi → Iniciar sesión con cuenta existente
2. Abrir DiDi Food → Iniciar sesión con cuenta existente
3. Uber Eats no requiere sesión (funciona sin login)

> **Importante:** Las sesiones se mantienen en el `user-data-dir` del Chrome. No es necesario volver a loguearse mientras no se borre el perfil.

### Paso 6 — Instalar OpenClaw

```bash
sudo npm install -g openclaw@latest

# Configurar
openclaw configure
# → Seleccionar: local mode
# → Modelo: anthropic/claude-haiku-4-5
# → API Key: tu clave de Anthropic
# → Browser CDP: http://127.0.0.1:9222

# Iniciar daemon y gateway
openclaw daemon start
openclaw gateway start
```

### Paso 7 — Copiar archivos al VM

```bash
# Desde tu máquina local
gcloud compute scp direcciones.json rappi-ai-scraper:~/direcciones.json --zone=us-central1-b
gcloud compute scp parse_and_upload.py rappi-ai-scraper:~/parse_and_upload.py --zone=us-central1-b

# Copiar las skills
for skill in rappi-scraper didi-scraper ubereats-scraper full-scrape-pipeline; do
  gcloud compute ssh rappi-ai-scraper --zone=us-central1-b \
    --command="mkdir -p ~/.openclaw/skills/$skill"
  gcloud compute scp skills/$skill/SKILL.md \
    rappi-ai-scraper:~/.openclaw/skills/$skill/SKILL.md --zone=us-central1-b
done
```

### Paso 8 — Configurar Firestore

```bash
# Crear proyecto de Firebase o usar existente
gcloud firestore databases create --location=nam5

# Crear Service Account
gcloud iam service-accounts create firestore-uploader
gcloud projects add-iam-policy-binding YOUR_PROJECT \
  --member="serviceAccount:firestore-uploader@YOUR_PROJECT.iam.gserviceaccount.com" \
  --role="roles/editor"

# Descargar clave
gcloud iam service-accounts keys create ~/firestore-key.json \
  --iam-account=firestore-uploader@YOUR_PROJECT.iam.gserviceaccount.com

export GOOGLE_APPLICATION_CREDENTIALS=~/firestore-key.json
```

### Paso 9 — Ejecutar el pipeline

```bash
# Opción A: Dirección individual (las 3 plataformas)
openclaw agent --timeout 900 \
  --message "Ejecuta el pipeline completo para la direccion numero 1"

# Opción B: Plataforma individual
openclaw agent --timeout 300 \
  --message "Descarga el HTML de Rappi para la direccion numero 1"

# Opción C: Solo parsear y subir (si ya tienes los HTML)
python3 ~/parse_and_upload.py --num 1
```

### Paso 10 — Verificar datos

```bash
# Verificar archivos HTML generados
ls -lh ~/rappi_1.html ~/didi_1.html ~/uber_1.html

# Verificar screenshots
ls -lh ~/rappi_1.png ~/didi_1.png ~/uber_1.png

# Verificar datos en Firestore (desde el dashboard)
# http://IP_DE_LA_VM:8501
```

---

## Costos

| Recurso                                             | Costo estimado                               |
| --------------------------------------------------- | -------------------------------------------- |
| VM GCE e2-standard-2                                | ~$50 USD/mes                                 |
| Proxy residencial Decodo                            | ~$8.50 USD/GB (plan pay-per-use)             |
| API Anthropic (Claude Haiku)                        | ~$0.25 USD/1M tokens input, ~$1.25/1M output |
| Firestore                                           | Gratis (bajo el tier gratuito)               |
| Firebase Hosting                                    | Gratis (tier Spark)                          |
| **Total estimado por sesión de scraping (20 dirs)** | **~$2-5 USD**                                |

---

## Limitaciones Conocidas

1. **Sesión de Rappi/DiDi:** Se requiere login manual previo vía Chrome Remote Desktop. Las credenciales se mantienen en el perfil de Chrome.
2. **Uber Eats sin sesión:** Los precios y datos se recolectan sin sesión iniciada, lo cual podría omitir precios personalizados o promociones exclusivas para usuarios.
3. **Selectores dinámicos:** Aunque la IA agentica se adapta mejor que selectores hardcodeados, a veces necesita varios intentos para encontrar elementos del DOM.
4. **Tiempos de espera:** Las páginas de delivery son SPAs pesadas. Los waits están calibrados pero pueden necesitar ajuste si la conexión es lenta.
5. **McDonald's cerrado:** En horarios nocturnos, McDonald's puede aparecer como "Cerrado" o "No disponible", afectando la recolección de datos de precios.
6. **Cobertura parcial:** No todas las 20 direcciones han sido procesadas para las 3 plataformas. El pipeline está listo para ejecutarse — solo requiere tiempo de ejecución.
7. **Proxy:** Se requiere un proxy con IP mexicana. Sin él, las plataformas muestran datos de otra región o bloquean el acceso.

---

## Estructura de Archivos

```
case_2_competitive/
├── README.md                    # Este archivo
├── parse_and_upload.py          # Parser unificado + upload a Firestore
├── direcciones.json             # 20 direcciones con zona y tipo socioeconómico
├── pipeline.py                  # Pipeline original (deprecated)
├── skills/                      # Skills de OpenClaw para scraping automático
│   ├── rappi-scraper/
│   │   └── SKILL.md            # Instrucciones para scrapear Rappi
│   ├── didi-scraper/
│   │   └── SKILL.md            # Instrucciones para scrapear DiDi Food
│   ├── ubereats-scraper/
│   │   └── SKILL.md            # Instrucciones para scrapear Uber Eats
│   └── full-scrape-pipeline/
│       └── SKILL.md            # Super-skill: las 3 plataformas + upload
├── scrapers/                    # Scrapers Python originales (referencia)
│   ├── rappi_scraper.py
│   ├── didi_scraper.py
│   └── ubereats_scraper.py
├── data_raw/                    # Datos crudos y direcciones originales
│   └── direcciones.txt
├── analysis/                    # Scripts de análisis
├── relaunch_chrome.sh           # Script para relanzar Chrome en CRD
└── requirements_scraper.txt     # Dependencias Python para el scraper
```

### Archivos en la VM (`/home/jlzdz/`)

```
~/direcciones.json               # Copia de las 20 direcciones
~/parse_and_upload.py            # Parser + uploader
~/launch_chrome.sh               # Script de lanzamiento de Chrome
~/rappiai-firestore-key.json     # Service Account Key para Firestore
~/ak.txt                         # API Key de Anthropic
~/rappi_N.html                   # HTML descargado de Rappi (por dirección)
~/didi_N.html                    # HTML descargado de DiDi Food
~/uber_N.html                    # HTML descargado de Uber Eats
~/rappi_N.png                    # Screenshot de verificación
~/didi_N.png
~/uber_N.png
~/.openclaw/skills/              # Skills de OpenClaw instaladas
~/.chrome-scraper-profile/       # Perfil de Chrome con sesiones guardadas
```
