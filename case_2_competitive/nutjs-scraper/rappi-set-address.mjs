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
  console.error("Usage: node rappi-set-address.mjs <number>");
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
  console.log("Starting... (wait 5s)");
  await sleep(5000);

  // 1. Click on Rappi tab
  console.log("1. Clicking tab... (wait 5s)");
  await mouse.setPosition({ x: 151, y: 48 });
  await mouse.leftClick();
  await sleep(5000);

  // 2. Click on location/address area
  console.log("2. Clicking location... (wait 5s)");
  await mouse.setPosition({ x: 150, y: 144 });
  await mouse.leftClick();
  await sleep(5000);

  // 3. Click on address input field
  console.log("3. Clicking address field... (wait 5s)");
  await mouse.setPosition({ x: 628, y: 260 });
  await mouse.leftClick();
  await sleep(5000);

  // 4. Type the address
  console.log(`4. Typing address: ${ADDRESS} (wait 7s)`);
  await keyboard.type(ADDRESS);
  await sleep(7000);

  // 5. Click first result
  console.log("5. Clicking first result... (wait 5s)");
  await mouse.setPosition({ x: 629, y: 280 });
  await mouse.leftClick();
  await sleep(5000);

  // 6. Confirm location
  console.log("6. Confirming location... (wait 5s)");
  await mouse.setPosition({ x: 634, y: 621 });
  await mouse.leftClick();
  await sleep(5000);

  // 7. Save address
  console.log("7. Saving address... (wait 30s)");
  await mouse.setPosition({ x: 634, y: 621 });
  await mouse.leftClick();
  await sleep(30000);

  // 8. Open DevTools (Ctrl+Shift+I)
  console.log("8. Opening DevTools... (wait 7s)");
  await keyboard.pressKey(Key.LeftControl, Key.LeftShift, Key.I);
  await keyboard.releaseKey(Key.LeftControl, Key.LeftShift, Key.I);
  await sleep(7000);

  // 9. Click on rendered HTML selector in DevTools
  console.log("9. Clicking rendered element... (wait 3s)");
  await mouse.setPosition({ x: 1230, y: 173 });
  await mouse.leftClick();
  await sleep(3000);

  // 10. Copy (Ctrl+C)
  console.log("10. Copying... (wait 3s)");
  await keyboard.pressKey(Key.LeftControl, Key.C);
  await keyboard.releaseKey(Key.LeftControl, Key.C);
  await sleep(3000);

  // 11. Save clipboard to ~/rappi_N.html
  console.log("11. Saving clipboard to file...");
  const outPath = `${HOME}/rappi_${N}.html`;
  execSync(`xclip -selection clipboard -o > "${outPath}"`, { maxBuffer: 10 * 1024 * 1024 });
  const size = readFileSync(outPath).length;
  console.log(`Saved: ${outPath} (${(size / 1024).toFixed(1)} KB)`);
  spawn("bash", ["-c", `echo -n "" | DISPLAY=${process.env.DISPLAY || ":20"} xclip -selection clipboard`], { detached: true, stdio: "ignore" }).unref();
  console.log("Clipboard cleared (async).");

  // 12. Close DevTools
  console.log("12. Closing debug panel... (wait 4s)");
  await mouse.setPosition({ x: 1260, y: 127 });
  await mouse.leftClick();
  await sleep(4000);

  // 13. Take screenshot of the final page state
  console.log("13. Taking screenshot...");
  const screenshotPath = `${HOME}/screenshots/rappi_screen_${N}.jpg`;
  execSync(`mkdir -p "${HOME}/screenshots"`);
  execSync(`scrot -o "${screenshotPath}"`, { env: { ...process.env, DISPLAY: process.env.DISPLAY || ":20" } });
  console.log(`Screenshot saved: ${screenshotPath}`);

  console.log("Done!");
}

main().catch(console.error);
