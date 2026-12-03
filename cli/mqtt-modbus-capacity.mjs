#!/usr/bin/env node
/**
 * IoT MQTT/Modbus Concurrency, Bandwidth, 4G SIM Data & TSDB Storage Calculator
 * Live web tool: https://www.zedyer.com/tools/iot-mqtt-modbus-capacity-calculator/
 */

export const PROTO_OVERHEAD = {
  "mqtt-qos1": 95,
  "mqtt-qos0": 65,
  "https": 480,
  "modbus-gw": 110
};

export function calculateIotCapacity({
  devices = 5000,
  intervalSec = 10,
  payloadBytes = 256,
  proto = "mqtt-qos1",
  tagsPerDevice = 12,
  retentionDays = 365,
  burstFactor = 3,
  bytesPerPoint = 3.5
} = {}) {
  const overhead = PROTO_OVERHEAD[proto] ?? 95;
  const msgPerSec = devices / intervalSec;
  const peakMsgPerSec = msgPerSec * burstFactor;
  const wireBytesPerMsg = payloadBytes + overhead;

  const steadyMbps = (msgPerSec * wireBytesPerMsg * 8) / 1e6;
  const peakMbps = steadyMbps * burstFactor;

  const msgsPerMonth = (30 * 86400) / intervalSec;
  const keepaliveBytesMonth = ((30 * 86400) / 60) * 60;
  const simMbPerMonth = ((msgsPerMonth * wireBytesPerMsg + keepaliveBytesMonth) * 1.08) / (1024 * 1024);

  const totalPoints = msgPerSec * tagsPerDevice * 86400 * retentionDays;
  const storageGb = (totalPoints * bytesPerPoint * 1.25) / (1024 * 1024 * 1024);

  let tier = "small-ha";
  if (peakMsgPerSec > 20000 || devices > 100000) tier = "multi-region-cluster";
  else if (peakMsgPerSec > 2000 || devices > 10000) tier = "emqx-cluster-kafka";

  return {
    devices,
    steadyMsgPerSec: Number(msgPerSec.toFixed(1)),
    peakMsgPerSec: Number(peakMsgPerSec.toFixed(1)),
    steadyMbps: Number(steadyMbps.toFixed(2)),
    peakMbps: Number(peakMbps.toFixed(2)),
    simMbPerMonth: Number(simMbPerMonth.toFixed(1)),
    storageGb: Number(storageGb.toFixed(1)),
    recommendedTier: tier
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = Object.fromEntries(
    process.argv.slice(2).reduce((acc, cur, idx, arr) => {
      if (cur.startsWith("--")) acc.push([cur.slice(2), arr[idx + 1]]);
      return acc;
    }, [])
  );
  const res = calculateIotCapacity({
    devices: args.devices ? Number(args.devices) : 5000,
    intervalSec: args.interval ? Number(args.interval) : 10,
    payloadBytes: args.payload ? Number(args.payload) : 256,
    proto: args.proto || "mqtt-qos1",
    tagsPerDevice: args.tags ? Number(args.tags) : 12,
    retentionDays: args.days ? Number(args.days) : 365,
    burstFactor: args.burst ? Number(args.burst) : 3,
    bytesPerPoint: args.tsdb ? Number(args.tsdb) : 3.5
  });
  console.log(JSON.stringify(res, null, 2));
}
