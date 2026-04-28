import { mouse, keyboard, Key, sleep } from "@nut-tree-fork/nut-js";
import { readFileSync } from "fs";
import { execSync, spawn } from "child_process";
import { homedir } from "os";

// Strip diacritics so keyboard.type works correctly
function stripAccents(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Read address number from CLI args
const N = process.argv[2];
if (!N) {
  console.error("Usage: node uber-set-address.mjs <number>");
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
  console.log("Starting... (wait 3s)");
  await sleep(3000);

  // 1. Click on Uber tab
  console.log("1. Clicking Uber tab... (wait 3s)");
  await mouse.setPosition({ x: 600, y: 46 });
  await mouse.leftClick();
  await sleep(3000);

  // 2. Click on Uber logo (go to home)
  console.log("2. Clicking Uber logo... (wait 45s)");
  await mouse.setPosition({ x: 130, y: 143 });
  await mouse.leftClick();
  await sleep(45000);

  // 3. Click on address icon
  console.log("3. Clicking address icon... (wait 5s)");
  await mouse.setPosition({ x: 480, y: 143 });
  await mouse.leftClick();
  await sleep(5000);

  // 4. Click cambiar button
  console.log("4. Clicking cambiar button... (wait 20s)");
  await mouse.setPosition({ x: 800, y: 350 });
  await mouse.leftClick();
  await sleep(20000);

  // 5. Click on address textbox
  console.log("5. Clicking address textbox... (wait 4s)");
  await mouse.setPosition({ x: 600, y: 350 });
  await mouse.leftClick();
  await sleep(4000);

  // 6. Type the address
  console.log(`6. Typing address: ${ADDRESS} (wait 4s)`);
  await keyboard.type(ADDRESS);
  await sleep(4000);

  // 7. Click first option
  console.log("7. Clicking first option... (wait 20s)");
  await mouse.setPosition({ x: 600, y: 430 });
  await mouse.leftClick();
  await sleep(20000);

  // 8. Click search restaurants textbox
  console.log("8. Clicking search box... (wait 12s)");
  await mouse.setPosition({ x: 830, y: 143 });
  await mouse.leftClick();
  await sleep(12000);

  // 9. Type restaurant search
  console.log("9. Typing search: mcdonalds (wait 2s)");
  await keyboard.type("mcdonalds");
  await sleep(2000);

  // 10. Press Enter
  console.log("10. Pressing Enter... (wait 30s)");
  await keyboard.pressKey(Key.Return);
  await keyboard.releaseKey(Key.Return);
  await sleep(30000);

  // 11. Click first result
  console.log("11. Clicking first result... (wait 45s)");
  await mouse.setPosition({ x: 300, y: 435 });
  await mouse.leftClick();
  await sleep(45000);

  // 12. Open DevTools (Ctrl+Shift+I)
  console.log("12. Opening DevTools... (wait 7s)");
  await keyboard.pressKey(Key.LeftControl, Key.LeftShift, Key.I);
  await keyboard.releaseKey(Key.LeftControl, Key.LeftShift, Key.I);
  await sleep(7000);

  // 13. Click on rendered HTML selector in DevTools
  console.log("13. Clicking rendered element... (wait 1s)");
  await mouse.setPosition({ x: 1230, y: 173 });
  await mouse.leftClick();
  await sleep(1000);

  // 14. Copy (Ctrl+C)
  console.log("14. Copying... (wait 1s)");
  await keyboard.pressKey(Key.LeftControl, Key.C);
  await keyboard.releaseKey(Key.LeftControl, Key.C);
  await sleep(1000);

  // 15. Save clipboard to ~/uber_N.html
  console.log("15. Saving clipboard to file...");
  const outPath = `${HOME}/uber_${N}.html`;
  execSync(`xclip -selection clipboard -o > "${outPath}"`, { maxBuffer: 10 * 1024 * 1024 });
  const size = readFileSync(outPath).length;
  console.log(`Saved: ${outPath} (${(size / 1024).toFixed(1)} KB)`);
  spawn("bash", ["-c", `echo -n "" | DISPLAY=${process.env.DISPLAY || ":20"} xclip -selection clipboard`], { detached: true, stdio: "ignore" }).unref();
  console.log("Clipboard cleared (async).");

  // 16. Close DevTools
  console.log("16. Closing debug panel... (wait 2s)");
  await mouse.setPosition({ x: 1266, y: 127 });
  await mouse.leftClick();
  await sleep(2000);

  // 17. Take screenshot of the final page state
  console.log("17. Taking screenshot...");
  const screenshotPath = `${HOME}/screenshots/uber_screen_${N}.jpg`;
  execSync(`mkdir -p "${HOME}/screenshots"`);
  execSync(`scrot -o "${screenshotPath}"`, { env: { ...process.env, DISPLAY: process.env.DISPLAY || ":20" } });
  console.log(`Screenshot saved: ${screenshotPath}`);

  console.log("Done!");
}

main().catch(console.error);
