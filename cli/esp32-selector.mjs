#!/usr/bin/env node
/**
 * ESP32 Series Interactive Chip Selector (ESP32 / C3 / S3 / C6 / P4)
 * Live web tool: https://www.zedyer.com/tools/esp32-chip-selector/
 */

export const CHIPS = [
  {
    id: "esp32-c3",
    name: "ESP32-C3",
    cpu: "Single-core RISC-V 160MHz, 400KB SRAM",
    radio: "Wi-Fi 4 + BLE 5 (LE)",
    pitfall: "No external PSRAM; not suited for large RGB displays or on-device voice/vision."
  },
  {
    id: "esp32-s3",
    name: "ESP32-S3",
    cpu: "Dual-core Xtensa LX7 240MHz, 512KB SRAM + AI/DSP vector instructions",
    radio: "Wi-Fi 4 + BLE 5 (LE)",
    pitfall: "Use Octal PSRAM modules for RGB LVGL + voice/TinyML and pin Wi-Fi/rendering to separate cores."
  },
  {
    id: "esp32-c6",
    name: "ESP32-C6",
    cpu: "Single-core RISC-V 160MHz + LP core, 512KB SRAM",
    radio: "Wi-Fi 6 + BLE 5 + IEEE 802.15.4 (Thread/Zigbee/Matter)",
    pitfall: "No external PSRAM; ideal for low-power Matter/Thread endpoints rather than heavy GUIs."
  },
  {
    id: "esp32-p4",
    name: "ESP32-P4 (+ C6 Companion)",
    cpu: "Dual-core RISC-V 400MHz, 768KB SRAM, MIPI-CSI/DSI, H.264",
    radio: "No built-in radio (pair with ESP32-C6 via SDIO/SPI or RMII Ethernet)",
    pitfall: "Plan high-speed MIPI/PSRAM PCB routing and dual-chip OTA workflow early."
  },
  {
    id: "esp32",
    name: "ESP32 (Classic)",
    cpu: "Dual-core Xtensa LX6 240MHz, 520KB SRAM",
    radio: "Wi-Fi 4 + Bluetooth Classic + BLE 4.2",
    pitfall: "Prefer C3/S3/C6 for new designs unless Bluetooth Classic (SPP/A2DP) is strictly required."
  }
];

export function selectEsp32Chips({
  radio = "wifi-ble",
  display = "none",
  ai = "none",
  cost = "balanced"
} = {}) {
  return CHIPS.map((c) => {
    let score = 50;
    if (radio === "matter-thread") score += c.id === "esp32-c6" ? 45 : c.id === "esp32-p4" ? 15 : -30;
    else if (radio === "wifi6") score += c.id === "esp32-c6" ? 45 : c.id === "esp32-p4" ? 15 : -25;
    else if (radio === "bt-classic") score += c.id === "esp32" ? 50 : -35;
    else if (radio === "wired") score += c.id === "esp32-p4" ? 25 : c.id === "esp32" ? 15 : 0;
    else if (c.id === "esp32-c3" || c.id === "esp32-s3") score += 15;

    if (display === "mipi-hd") score += c.id === "esp32-p4" ? 45 : c.id === "esp32-s3" ? 5 : -30;
    else if (display === "rgb-lvgl") score += c.id === "esp32-s3" ? 40 : c.id === "esp32-p4" ? 25 : -20;
    else if (c.id === "esp32-c3" || c.id === "esp32-c6") score += 10;

    if (ai === "edge-vision") score += c.id === "esp32-p4" ? 40 : c.id === "esp32-s3" ? 20 : -25;
    else if (ai === "voice-tinyml") score += c.id === "esp32-s3" ? 40 : c.id === "esp32-p4" ? 25 : -20;

    if (cost === "low-bom") score += c.id === "esp32-c3" ? 25 : c.id === "esp32-c6" ? 10 : c.id === "esp32-p4" ? -15 : 0;
    else if (cost === "high-perf") score += c.id === "esp32-p4" ? 20 : c.id === "esp32-s3" ? 15 : 0;

    return { ...c, score: Math.max(10, Math.min(99, score)) };
  }).sort((a, b) => b.score - a.score);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = Object.fromEntries(
    process.argv.slice(2).reduce((acc, cur, idx, arr) => {
      if (cur.startsWith("--")) acc.push([cur.slice(2), arr[idx + 1]]);
      return acc;
    }, [])
  );
  console.log(JSON.stringify(selectEsp32Chips(args).slice(0, 3), null, 2));
}
