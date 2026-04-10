---
name: "rappi-scraper"
description: "Descarga el HTML renderizado de la pagina de Rappi McDonalds para una direccion especifica. Usar cuando el usuario pida descargar, scrapear o bajar el HTML de Rappi para un numero de direccion (1-20). Lee la direccion automaticamente de /home/jlzdz/direcciones.json."
---

# Instrucciones para descargar HTML de Rappi McDonalds

## REGLA CRITICA - CONEXION AL NAVEGADOR

- DEBES conectarte al Chrome existente via CDP en http://127.0.0.1:9222
- NUNCA lances un navegador nuevo. El Chrome ya esta abierto con sesion de Rappi iniciada.
- Usa Playwright con connect_over_cdp para conectarte al Chrome existente.
- NO uses chromium.launch() ni browser.new_context() ni nada que cree un browser o contexto nuevo.

## Archivos de referencia

- Direcciones: /home/jlzdz/direcciones.json -- las 20 direcciones con campos address, zone, type
- Salida HTML: /home/jlzdz/rappi_N.html donde N es el numero de direccion
- Salida Screenshot: /home/jlzdz/rappi_N.png

## Script EXACTO a ejecutar

Copia este script, reemplaza NUMERO con el numero real, y ejecutalo. NO lo modifiques:

```python
import json, time
from playwright.sync_api import sync_playwright

N = NUMERO

with open('/home/jlzdz/direcciones.json') as f:
    dirs = json.load(f)
addr = dirs[str(N)]['address']
print(f'Direccion {N}: {addr}')

with sync_playwright() as p:
    browser = p.chromium.connect_over_cdp('http://127.0.0.1:9222')
    context = browser.contexts[0]
    page = context.pages[0]

    # PASO 1: Navegar y ESPERAR 10 SEGUNDOS a que cargue completamente
    print('Navegando a Rappi McDonalds...')
    page.goto('https://www.rappi.com.mx/restaurantes/1923216656-mcdonalds', timeout=30000)
    page.wait_for_timeout(10000)
    print('Pagina cargada')

    # PASO 2: Clic en el selector de direccion (parte superior izquierda)
    print('Buscando selector de direccion...')
    addr_btn = page.locator('[data-testid="address-selector"], .address-selector, [class*="address"], [class*="location"]').first
    if addr_btn.count() == 0:
        addr_btn = page.locator('text=Ciudad de M').first
    addr_btn.click()
    print('Selector clickeado, esperando modal...')
    page.wait_for_timeout(8000)

    # PASO 3: Escribir la direccion en el campo de texto del modal
    print('Buscando campo de texto...')
    input_field = page.locator('input[type="text"], input[placeholder*="direcci"], input[placeholder*="Escribe"], input[placeholder*="busca"]').first
    input_field.click()
    page.wait_for_timeout(1000)
    input_field.fill('')
    page.wait_for_timeout(500)
    input_field.type(addr, delay=50)
    print(f'Direccion escrita: {addr}')
    page.wait_for_timeout(5000)

    # PASO 4: Clic en la primera sugerencia
    print('Buscando sugerencias...')
    suggestion = page.locator('[class*="suggestion"], [class*="result"], [class*="option"], [class*="item"], [role="option"]').first
    if suggestion.count() > 0:
        suggestion.click()
    else:
        page.keyboard.press('ArrowDown')
        page.wait_for_timeout(500)
        page.keyboard.press('Enter')
    print('Sugerencia seleccionada')
    page.wait_for_timeout(5000)

    # PASO 5: Confirmar ubicacion
    print('Buscando boton de confirmar...')
    confirm_btn = page.locator('button:has-text("Confirma"), button:has-text("Confirmar"), button:has-text("Guardar")').first
    if confirm_btn.count() > 0:
        confirm_btn.click()
        print('Ubicacion confirmada')
        page.wait_for_timeout(5000)

    # PASO 5b: Segundo boton de guardar si aparece
    save_btn = page.locator('button:has-text("Guardar"), button:has-text("Confirma")').first
    if save_btn.count() > 0 and save_btn.is_visible():
        save_btn.click()
        print('Direccion guardada')
        page.wait_for_timeout(5000)

    # PASO 6: Esperar recarga final
    page.wait_for_timeout(5000)

    # PASO 7: Screenshot
    page.screenshot(path=f'/home/jlzdz/rappi_{N}.png')
    print(f'Screenshot guardado: rappi_{N}.png')

    # PASO 8: Guardar HTML
    html = page.content()
    with open(f'/home/jlzdz/rappi_{N}.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print(f'HTML guardado: rappi_{N}.html ({len(html)//1024} KB)')

    # NO cerrar el browser
    print('Completado!')
```

## Notas sobre tiempos de espera

- Despues de goto: 10 segundos (la pagina de Rappi es pesada y tarda en renderizar)
- Despues de clic en selector de direccion: 8 segundos (el modal tarda en abrir)
- Despues de escribir direccion: 5 segundos (esperar sugerencias)
- Despues de confirmar: 5 segundos (esperar recarga)
- Estos tiempos son MINIMOS, no los reduzcas

## Importante

- NO preguntes nada, ejecuta el script directamente
- SIEMPRE usa connect_over_cdp -- NUNCA chromium.launch()
- SIEMPRE usa browser.contexts[0] -- NUNCA browser.new_context()
- NUNCA cierres el browser con browser.close()
- Si Playwright no esta instalado: pip install playwright
- El archivo de salida DEBE llamarse /home/jlzdz/rappi_N.html
- Si el script falla en algun selector, adapta el selector pero MANTEN los tiempos de espera
