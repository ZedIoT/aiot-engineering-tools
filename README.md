# AIoT Engineering Tools

[English](./README.md) | [简体中文](./README.zh-CN.md)

Zero-dependency **engineering calculators, hardware selectors, and project readiness checklists** built by the [ZedIoT](https://zediot.com/) / [星野云联 (ZedYer)](https://www.zedyer.com/) AIoT engineering team.

All tools run **100% locally** (Node.js CLI + standalone offline HTML) with transparent formulas—and are also hosted live for instant browser access.

## Included Tools

| Tool | Live Hosted Web App | Offline HTML | Node.js CLI |
| --- | --- | --- | --- |
| **Edge LLM Memory & Quantization Calculator** (RK3588 / Jetson / GPU) | [Open Live Tool](https://www.zedyer.com/tools/edge-llm-memory-calculator/) | [`web/edge-llm-memory-calculator.html`](./web/edge-llm-memory-calculator.html) | `node cli/edge-llm-memory.mjs` |
| **ESP32 Series Interactive Chip Selector** (ESP32 / C3 / S3 / C6 / P4) | [Open Live Tool](https://www.zedyer.com/tools/esp32-chip-selector/) | [`web/esp32-chip-selector.html`](./web/esp32-chip-selector.html) | `node cli/esp32-selector.mjs` |
| **IoT MQTT/Modbus Concurrency, Bandwidth & TSDB Storage Calculator** | [Open Live Tool](https://www.zedyer.com/tools/iot-mqtt-modbus-capacity-calculator/) | [`web/iot-mqtt-modbus-capacity-calculator.html`](./web/iot-mqtt-modbus-capacity-calculator.html) | `node cli/mqtt-modbus-capacity.mjs` |
| **Tuya AIoT Project Readiness Checklist** | [Open Live Tool (ZH)](https://www.zedyer.com/tools/tuya-project-readiness-checklist/) · [Live (EN)](https://zediot.com/tools/tuya-project-readiness-checklist/) | [`web/tuya-project-readiness-checklist.html`](./web/tuya-project-readiness-checklist.html) | — |

## Quick Start (Node.js CLI)

Requires Node.js 18+ (zero external `npm` dependencies):

```bash
# 1. Estimate Qwen2.5-7B INT4 memory on an 8GB RK3588 edge box
node cli/edge-llm-memory.mjs --preset qwen2.5-7b --quant int4 --ctx 4096 --batch 1 --hw 8

# 2. Select an ESP32 chip for Matter/Thread or RGB LVGL + Voice
node cli/esp32-selector.mjs --radio matter-thread --display none --ai none --cost balanced
node cli/esp32-selector.mjs --radio wifi-ble --display rgb-lvgl --ai voice-tinyml --cost balanced

# 3. Estimate MQTT QoS 1 throughput, 4G SIM monthly MB, and 1-year TSDB storage for 5,000 devices
node cli/mqtt-modbus-capacity.mjs --devices 5000 --interval 10 --payload 256 --proto mqtt-qos1 --tags 12 --days 365 --burst 3

# 4. Run unit tests
npm test
```

## Offline Browser Usage

Open [`web/index.html`](./web/index.html) directly in any modern browser—no build step or local web server required.

## Formulas & Engineering References

- **Edge LLM Peak Memory**: `Weights (Params × Bytes/Param) + KV Cache (2 × Layers × KV_Heads × Head_Dim × Context × Batch × KV_Bytes) + OS/Runtime Overhead`.
  - Deep dive: [Edge LLM Memory Sizing, Quantization & KV Cache (EN)](https://zediot.com/blog/edge-llm-memory-sizing-quantization-kv-cache/) | [中文详解](https://www.zedyer.com/iot-knowledge/edge-llm-memory-sizing-quantization-kv-cache/)
- **ESP32 Series Selection**: Covers `ESP32`, `ESP32-C3`, `ESP32-S3`, `ESP32-C6`, and `ESP32-P4 (+ C6 companion)` across Wi-Fi 6, Thread/Matter, MIPI/RGB displays, and TinyML/Voice.
  - Deep dive: [ESP32-C3 vs S3 vs C6 for Custom Firmware (EN)](https://zediot.com/blog/esp32-c3-vs-s3-vs-c6-for-custom-firmware/) | [中文详解](https://www.zedyer.com/iot-knowledge/esp32-c3-vs-s3-vs-c6-for-custom-firmware/)
- **MQTT/Modbus Capacity**: Includes TCP/TLS/MQTT framing overhead, periodic keepalive, 8% reconnect/TLS margin, burst multiplier (3×–5×), and 25% TSDB index/WAL headroom.
  - Deep dive: [Choosing the Best Open-Source IoT Platform (EN)](https://zediot.com/blog/choosing-the-best-open-source-iot-platform-for-development/) | [中文详解](https://www.zedyer.com/iot-knowledge/8-opensource-iot-platform/)

## License

[MIT](./LICENSE) — maintained by [ZedIoT](https://zediot.com/) & [星野云联](https://www.zedyer.com/).
