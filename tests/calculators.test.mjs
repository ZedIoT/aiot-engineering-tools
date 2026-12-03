import test from "node:test";
import assert from "node:assert/strict";
import { calculateEdgeLlmMemory } from "../cli/edge-llm-memory.mjs";
import { selectEsp32Chips } from "../cli/esp32-selector.mjs";
import { calculateIotCapacity } from "../cli/mqtt-modbus-capacity.mjs";

test("Edge LLM calculator flags 7B INT4 8K ctx on 8GB RK3588 as tight/oom", () => {
  const r = calculateEdgeLlmMemory({ preset: "qwen2.5-7b", quant: "int4", ctx: 8192, batch: 1, hwMemGb: 8 });
  assert.ok(r.weightGb > 4.0 && r.weightGb < 4.5);
  assert.ok(r.totalGb > 6.4);
  assert.notEqual(r.status, "ok");
});

test("ESP32 selector picks C6 for Matter/Thread and S3 for RGB LVGL + Voice", () => {
  const matter = selectEsp32Chips({ radio: "matter-thread", display: "none", ai: "none" });
  assert.equal(matter[0].id, "esp32-c6");

  const voiceHmi = selectEsp32Chips({ radio: "wifi-ble", display: "rgb-lvgl", ai: "voice-tinyml" });
  assert.equal(voiceHmi[0].id, "esp32-s3");

  const vision = selectEsp32Chips({ radio: "wired", display: "mipi-hd", ai: "edge-vision" });
  assert.equal(vision[0].id, "esp32-p4");
});

test("IoT capacity calculator computes throughput, SIM MB/month, and TSDB GB", () => {
  const r = calculateIotCapacity({ devices: 5000, intervalSec: 10, payloadBytes: 256, proto: "mqtt-qos1", tagsPerDevice: 12, retentionDays: 365, burstFactor: 3 });
  assert.equal(r.steadyMsgPerSec, 500);
  assert.equal(r.peakMsgPerSec, 1500);
  assert.ok(r.simMbPerMonth > 80 && r.simMbPerMonth < 120);
  assert.ok(r.storageGb > 500);
  assert.equal(r.recommendedTier, "small-ha");
});
