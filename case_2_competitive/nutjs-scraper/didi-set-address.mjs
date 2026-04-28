import { mouse, keyboard, Key, sleep } from "@nut-tree-fork/nut-js";
import { readFileSync } from "fs";
import { execSync, spawn } from "child_process";
import { homedir } from "os";

// Strip diacritics so keyboard.type works correctly
function stripAccents(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// ── OCR screen text checker ───────────────────────────────────────────────────
// Takes a full-screen screenshot, upscales 2x (helps tesseract read small text
// at low virtual-display DPI), then checks whether any alias of `text` appears.
// Works regardless of which Chrome has the debug port — reads what's visible.
//
// Alias map: tesseract sometimes mis-reads a char or two, so we check the
// canonical text AND a shorter "core" substring that's harder to mangle.
const OCR_ALIASES = {
  // Each entry is checked against BOTH the raw OCR text AND a newline-stripped version.
  // "encontraron" can be split across OCR lines as "tr\naron resultados".
  // NOTE: avoid very short suffixes like "aron resultados" or bare "resultados" —
  // they match terminal log output visible in the background of the screenshot.
  "No se encontraron resultados": [
    "No se encontraron resultados",
    "encontraron resultados",
    "encontraron",
  ],
  "Confirmar": ["Confirmar", "Confirma", "onfirmar"],
};

async function screenContains(text) {
  const DISP = process.env.DISPLAY || ":20";
  const ts   = Date.now();
  const raw  = `/tmp/ocr_${ts}_raw.png`;
  const up   = `/tmp/ocr_${ts}_2x.png`;
  const base = `/tmp/ocr_${ts}`;

  console.log(`\n  ══════════════════════════════════`);
  console.log(`  [OCR] START — looking for: "${text}"  DISPLAY=${DISP}`);

  try {
    // 1. Screenshot cropped to the DiDi modal area (center of 1280x720 screen).
    //    Excludes the terminal window visible at the bottom/sides, which can contain
    //    old log text like "traron resultados" that causes false positives.
    //    Crop: width=720, height=560, x_offset=280, y_offset=120  (covers the modal)
    execSync(`DISPLAY=${DISP} scrot -a 280,120,720,560 -o "${raw}"`, { env: { ...process.env, DISPLAY: DISP } });
    console.log(`  [OCR] screenshot taken (modal crop 720x560+280+120): ${raw}`);

    // 2. Upscale 2x with ImageMagick to improve low-DPI OCR accuracy
    let imgToOcr = raw;
    try {
      execSync(`convert "${raw}" -scale 200% "${up}"`);
      imgToOcr = up;
      console.log(`  [OCR] upscaled 2x → ${up}`);
    } catch (_) {
      console.log(`  [OCR] ImageMagick not available — using raw screenshot`);
    }

    // 3. Run tesseract (Spanish first, then English fallback)
    let ocrText = "";
    let langUsed = "";
    for (const lang of ["spa", "eng", ""]) {
      try {
        const langFlag = lang ? `-l ${lang}` : "";
        execSync(`tesseract "${imgToOcr}" "${base}" ${langFlag} 2>/dev/null`);
        ocrText = readFileSync(`${base}.txt`, "utf-8");
        langUsed = lang || "(default)";
        break;
      } catch (_) { /* try next */ }
    }

    if (!ocrText) {
      console.log(`  [OCR] tesseract failed — not installed?`);
      return false;
    }

    // 4. Log full OCR output
    const flat = ocrText.replace(/\n+/g, " ").trim();
    console.log(`  [OCR] lang=${langUsed}  chars=${ocrText.length}`);
    console.log(`  [OCR] FULL TEXT: <<<${flat.substring(0, 800)}>>>`);

    // 5. Check canonical text AND all aliases against BOTH:
    //    - raw ocrText (preserves line breaks)
    //    - joined: newlines stripped so split words like "encon-tr\naron" become "encontraron"
    const joined = ocrText.replace(/\n/g, "");
    const aliases = OCR_ALIASES[text] ?? [text];
    let found = false;
    for (const alias of aliases) {
      if (ocrText.includes(alias) || joined.includes(alias)) {
        const src = ocrText.includes(alias) ? "raw" : "joined";
        console.log(`  [OCR] MATCH via alias "${alias}" in ${src} text`);
        found = true;
        break;
      }
      console.log(`  [OCR] no match for alias: "${alias}"`);
    }

    console.log(`  [OCR] FINAL contains("${text}"): ${found}`);
    console.log(`  ══════════════════════════════════\n`);
    return found;

  } catch (e) {
    console.log(`  [OCR] error: ${e.message}`);
    console.log(`  ══════════════════════════════════\n`);
    return false;
  } finally {
    try { execSync(`rm -f "${raw}" "${up}" "${base}.txt"`); } catch (_) {}
  }
}

// ── Spinner / loading state detector ─────────────────────────────────────────
// Returns true if the DiDi loading spinner (orange `//`) is visible in the
// modal center area. Uses ImageMagick to count orange-ish pixels in a crop.
// Orange range: R>0.85, G in 0.25-0.65, B<0.40 (covers #FF6B37 and variants).
// When DiDi shows results, the modal body turns white/grey — no orange there.
// Both the spinner AND the "no results" pin are orange, so:
//   orange present + OCR "encontraron" → no_results
//   orange present + no OCR match     → still loading
//   no orange                         → results loaded
function isLoadingOrNoResults() {
  const DISP = process.env.DISPLAY || ":20";
  const png  = `/tmp/spin_${Date.now()}.png`;
  try {
    execSync(`DISPLAY=${DISP} scrot -o "${png}"`, { env: { ...process.env, DISPLAY: DISP } });
    // Crop modal body: center of screen, below search bar, above taskbar.
    // Covers the area where the spinner // or pin icon appear (~200x160px window).
    const result = execSync(
      `convert "${png}" -crop 220x160+600+540 +repage ` +
      `"-fx" "(r>0.85 && g>0.25 && g<0.65 && b<0.40) ? 1 : 0" ` +
      `-format "%[fx:mean*100]" info: 2>/dev/null`,
      { env: { ...process.env } }
    ).toString().trim();
    const pct = parseFloat(result) || 0;
    console.log(`  [spinner] orange pixels in modal center: ${pct.toFixed(2)}%`);
    return pct > 0.5; // >0.5% orange pixels = spinner or pin visible
  } catch (e) {
    console.log(`  [spinner] check failed (non-fatal): ${e.message.substring(0, 60)}`);
    return true; // assume still loading if check fails
  } finally {
    try { execSync(`rm -f "${png}"`); } catch (_) {}
  }
}


// Inject a value into the currently focused input via CDP Runtime.evaluate.
// This bypasses clipboard and keyboard entirely — fires a single React input
// event, which triggers one autocomplete API call instead of one per character.
async function cdpTypeIntoFocused(value) {
  const CDP = "http://localhost:9222";
  try {
    const res = await fetch(`${CDP}/json`);
    const tabs = await res.json();
    console.log(`  [CDP] tabs found: ${tabs.length}`);

    const tab =
      tabs.find((t) => t.url && t.url.includes("didi-food.com") && t.webSocketDebuggerUrl) ||
      tabs.find((t) => t.webSocketDebuggerUrl);

    if (!tab) {
      console.log("  [CDP] no debuggable tab — falling back to keyboard.type");
      await keyboard.type(value);
      return;
    }
    console.log(`  [CDP] using tab: ${tab.url?.substring(0, 60)}`);

    // React-compatible value setter: uses the native HTMLInputElement setter
    // so React's onChange fires, then dispatches 'input' to trigger autocomplete.
    const script = `(() => {
      const el = document.activeElement;
      console.log('[CDP] activeElement:', el ? el.tagName + ' ' + el.className : 'null');
      if (!el || !['INPUT','TEXTAREA'].includes(el.tagName)) {
        return 'ERR:not-input:' + (el ? el.tagName : 'none');
      }
      const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      nativeSetter.call(el, ${JSON.stringify(value)});
      el.dispatchEvent(new Event('input',  { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return 'OK:' + el.value.substring(0, 30);
    })()`;

    const result = await new Promise((resolve) => {
      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      ws.addEventListener("open", () => {
        ws.send(JSON.stringify({
          id: 1,
          method: "Runtime.evaluate",
          params: { expression: script, returnByValue: true },
        }));
      });
      ws.addEventListener("message", (evt) => {
        const msg = JSON.parse(evt.data);
        if (msg.id === 1) {
          ws.close();
          resolve(msg.result?.result?.value ?? JSON.stringify(msg.result));
        }
      });
      ws.addEventListener("error", (e) => {
        console.log("  [CDP] WS error:", e.message);
        resolve("ERR:ws");
      });
      setTimeout(() => { ws.close(); resolve("ERR:timeout"); }, 6000);
    });

    console.log(`  [CDP] inject result: ${result}`);
    if (String(result).startsWith("ERR")) {
      console.log("  [CDP] fallback to keyboard.type");
      await keyboard.type(value);
    }
  } catch (e) {
    console.log(`  [CDP] error: ${e.message} — fallback to keyboard.type`);
    await keyboard.type(value);
  }
}

// ── Clear DiDi site storage via Chrome DevTools Protocol ─────────────────────
// Equivalent to DevTools → Application → "Borrar datos del sitio" with
// "incluidas las cookies de terceros" checked.
// Uses Node 22's built-in fetch + WebSocket — no extra packages needed.
async function clearDidiStorage() {
  const ORIGINS = [
    "https://www.didi-food.com",
    "https://c.didi-food.com",
    "https://api-sec.didiglobal.com",
    "https://api-sec-g.didiglobal.com",
  ];
  // Domains whose cookies should be deleted (includes third-party)
  const COOKIE_DOMAINS = ["didi-food.com", "didiglobal.com"];
  const STORAGE_TYPES = "cookies,local_storage,indexeddb,cache_storage,service_workers";
  const CDP = "http://localhost:9222";

  try {
    const res = await fetch(`${CDP}/json`);
    const tabs = await res.json();
    const tab = tabs.find((t) => t.webSocketDebuggerUrl);
    if (!tab) {
      console.log("clearDidiStorage: no debuggable tab found, skipping.");
      return;
    }

    await new Promise((resolve) => {
      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      // Map of pending CDP command id → resolve function
      const pending = new Map();
      let nextId = 1;

      // Send a CDP command and return a Promise that resolves with the result
      const send = (method, params = {}) =>
        new Promise((res) => {
          const id = nextId++;
          pending.set(id, res);
          ws.send(JSON.stringify({ id, method, params }));
        });

      ws.addEventListener("message", (evt) => {
        const msg = JSON.parse(evt.data);
        if (msg.id && pending.has(msg.id)) {
          pending.get(msg.id)(msg.result ?? {});
          pending.delete(msg.id);
        }
      });

      ws.addEventListener("error", (e) => {
        console.log("clearDidiStorage WS error (non-fatal):", e.message);
        resolve();
      });

      ws.addEventListener("open", async () => {
        try {
          // 1. Clear storage (localStorage, IndexedDB, cache, service workers)
          //    for each DiDi origin — equivalent to the left panel in DevTools
          for (const origin of ORIGINS) {
            await send("Storage.clearDataForOrigin", { origin, storageTypes: STORAGE_TYPES });
          }

          // 2. Fetch ALL browser cookies and delete those from DiDi domains
          //    — this covers third-party cookies (c.didi-food.com, didiglobal.com)
          const { cookies = [] } = await send("Network.getAllCookies");
          const didiCookies = cookies.filter((c) =>
            COOKIE_DOMAINS.some((d) => c.domain === d || c.domain.endsWith("." + d))
          );
          for (const c of didiCookies) {
            await send("Network.deleteCookies", { name: c.name, domain: c.domain, path: c.path });
          }

          console.log(
            `clearDidiStorage: cleared ${ORIGINS.length} origins + ${didiCookies.length} third-party cookies`
          );
        } catch (e) {
          console.log("clearDidiStorage CDP error (non-fatal):", e.message);
        }
        ws.close();
        resolve();
      });

      // Safety timeout — never block more than 15 s
      setTimeout(() => { try { ws.close(); } catch (_) {} resolve(); }, 15000);
    });
  } catch (err) {
    console.log("clearDidiStorage error (non-fatal):", err.message);
  }
}

// Read address number from CLI args
const N = process.argv[2];
if (!N) {
  console.error("Usage: node didi-set-address.mjs <number>");
  process.exit(1);
}

// Load address from ~/direcciones.json
const HOME = homedir();
const dirs = JSON.parse(readFileSync(`${HOME}/direcciones.json`, "utf-8"));
const entry = dirs[N];
if (!entry) {
  console.error(`Address ${N} not found in direcciones.json`);
  process.exit(1);
}
const ADDRESS = stripAccents(entry.address);
console.log(`Address ${N}: ${ADDRESS} (${entry.zone})`);

async function main() {
  // Clear DiDi cookies/localStorage/IndexedDB before each run so rate-limit
  // state and stale sessions don't carry over from the previous address.
  console.log("Clearing DiDi site storage... (wait 2s)");
  await clearDidiStorage();
  await sleep(2000);

  console.log("Starting... (wait 3s)");
  await sleep(3000);

  // 1. Click on Didi tab
  console.log("1. Clicking Didi tab... (wait 3s)");
  await mouse.setPosition({ x: 396, y: 46 });
  await mouse.leftClick();
  await sleep(3000);

  // 2. Navigate to DiDi home via address bar
  console.log("2. Navigating to DiDi home via address bar... (wait 12s)");
  await mouse.setPosition({ x: 400, y: 90 });
  await mouse.leftClick();
  await sleep(500);
  await keyboard.pressKey(Key.Delete);
  await keyboard.releaseKey(Key.Delete);
  await sleep(200);
  await keyboard.type("https://www.didi-food.com/es-MX/food/feed/");
  await sleep(500);
  await keyboard.pressKey(Key.Return);
  await keyboard.releaseKey(Key.Return);
  await sleep(12000);

  // 3. Click on address icon
  console.log("3. Clicking address icon... (wait 8s)");
  await mouse.setPosition({ x: 224, y: 143 });
  await mouse.leftClick();
  await sleep(8000);

  // 4. Click on address textbox
  console.log("4. Clicking address textbox... (wait 1s)");
  await mouse.setPosition({ x: 650, y: 220 });
  await mouse.leftClick();
  await sleep(1000);

  // 5. Type address at 0 ms/key so DiDi's debounce fires only once (≈ paste)
  console.log(`5. Typing address at max speed: ${ADDRESS} (wait 20s)`);
  keyboard.config.autoDelayMs = 0;
  await keyboard.type(ADDRESS);
  keyboard.config.autoDelayMs = 100; // restore default
  console.log("   Address typed — waiting 20s for autocomplete...");
  await sleep(20000);

  // ── If spinner still visible after 20s → stuck loading (proxy failure) ────
  console.log("   [check] spinner still visible?");
  if (isLoadingOrNoResults() && !(await screenContains("No se encontraron resultados"))) {
    console.log("   STUCK LOADING (spinner still up) — aborting DiDi for this address.");
    return;
  }

  // ── Check if DiDi hit rate-limit / no results ─────────────────────────────
  console.log("   [check] OCR check for 'No se encontraron resultados'...");
  const noResults = await screenContains("No se encontraron resultados");
  if (noResults) {
    console.log("   RATE LIMITED or no results — aborting DiDi for this address.");
    return;
  }
  console.log("   Results found — continuing.");

  // 6. Click first suggestion
  console.log("6. Clicking first option... (wait 5s)");
  await mouse.setPosition({ x: 650, y: 300 });
  await mouse.leftClick();
  await sleep(5000);

  // ── Check if confirm/name modal appeared or address was already saved ─────
  console.log("   [check] OCR check for confirm modal ('Confirmar')...");
  const hasConfirmModal = await screenContains("Confirmar");
  console.log(`   hasConfirmModal: ${hasConfirmModal}`);

  if (hasConfirmModal) {
    // 7. Click address name textbox
    console.log("7. Clicking address name field... (wait 1s)");
    await mouse.setPosition({ x: 650, y: 350 });
    await mouse.leftClick();
    await sleep(1000);

    // 8. Type address name
    console.log("8. Typing address name: CASA (wait 2s)");
    await keyboard.type("CASA");
    await sleep(2000);

    // 9. Click confirm button
    console.log("9. Clicking confirm button... (wait 18s)");
    await mouse.setPosition({ x: 820, y: 715 });
    await mouse.leftClick();
    await sleep(18000);
  } else {
    console.log("   Modal not detected — address likely already saved, jumping to step 10.");
  }

  // 10. Click search restaurants textbox
  console.log("10. Clicking search box... (wait 12s)");
  await mouse.setPosition({ x: 650, y: 143 });
  await mouse.leftClick();
  await sleep(12000);

  // 11. Type search at 0 ms/key
  console.log("11. Typing search at max speed: mcdonalds (wait 2s)");
  keyboard.config.autoDelayMs = 0;
  await keyboard.type("mcdonalds");
  keyboard.config.autoDelayMs = 100;
  await sleep(2000);

  // 12. Press Enter
  console.log("12. Pressing Enter... (wait 8s)");
  await keyboard.pressKey(Key.Return);
  await keyboard.releaseKey(Key.Return);
  await sleep(8000);

  // 13. Click first result
  console.log("13. Clicking first result... (wait 24s)");
  await mouse.setPosition({ x: 145, y: 400 });
  await mouse.leftClick();
  await sleep(24000);

  // 14. Open DevTools (Ctrl+Shift+I)
  console.log("14. Opening DevTools... (wait 5s)");
  await keyboard.pressKey(Key.LeftControl, Key.LeftShift, Key.I);
  await keyboard.releaseKey(Key.LeftControl, Key.LeftShift, Key.I);
  await sleep(5000);

  // 15. Click on rendered HTML selector in DevTools
  console.log("15. Clicking rendered element... (wait 1s)");
  await mouse.setPosition({ x: 1230, y: 173 });
  await mouse.leftClick();
  await sleep(1000);

  // 16. Copy (Ctrl+C)
  console.log("16. Copying... (wait 1s)");
  await keyboard.pressKey(Key.LeftControl, Key.C);
  await keyboard.releaseKey(Key.LeftControl, Key.C);
  await sleep(1000);

  // 17. Save clipboard to ~/didi_N.html
  console.log("17. Saving clipboard to file...");
  const outPath = `${HOME}/didi_${N}.html`;
  execSync(`xclip -selection clipboard -o > "${outPath}"`, { maxBuffer: 10 * 1024 * 1024 });
  const size = readFileSync(outPath).length;
  console.log(`Saved: ${outPath} (${(size / 1024).toFixed(1)} KB)`);
  spawn("bash", ["-c", `echo -n "" | DISPLAY=${process.env.DISPLAY || ":20"} xclip -selection clipboard`], { detached: true, stdio: "ignore" }).unref();
  console.log("Clipboard cleared (async).");

  // 18. Close DevTools
  console.log("18. Closing debug panel... (wait 2s)");
  await mouse.setPosition({ x: 1266, y: 127 });
  await mouse.leftClick();
  await sleep(2000);

  // 19. Take screenshot of the final page state
  console.log("19. Taking screenshot...");
  const screenshotPath = `${HOME}/screenshots/didi_screen_${N}.jpg`;
  execSync(`mkdir -p "${HOME}/screenshots"`);
  execSync(`scrot -o "${screenshotPath}"`, { env: { ...process.env, DISPLAY: process.env.DISPLAY || ":20" } });
  console.log(`Screenshot saved: ${screenshotPath}`);

  console.log("Done!");
}

main().catch(console.error);
