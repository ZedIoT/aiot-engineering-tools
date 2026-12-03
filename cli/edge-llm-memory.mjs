#!/usr/bin/env node
/**
 * Edge LLM Memory & Quantization Calculator (RK3588 / Jetson / Private GPU)
 * Live web tool: https://www.zedyer.com/tools/edge-llm-memory-calculator/
 */

export const PRESETS = {
  "qwen2.5-1.5b": { params: 1.5, layers: 28, kvHeads: 2, headDim: 128 },
  "qwen2.5-3b": { params: 3.1, layers: 36, kvHeads: 2, headDim: 128 },
  "qwen2.5-7b": { params: 7.6, layers: 28, kvHeads: 4, headDim: 128 },
  "llama3.1-8b": { params: 8.0, layers: 32, kvHeads: 8, headDim: 128 },
  "qwen2.5-14b": { params: 14.8, layers: 48, kvHeads: 8, headDim: 128 },
  "qwen2.5-32b": { params: 32.8, layers: 64, kvHeads: 8, headDim: 128 }
};

export const QUANT_BYTES = {
  fp16: 2.0,
  int8: 1.05,
  int4: 0.58,
  w4a8: 0.50
};

export function calculateEdgeLlmMemory({
  preset = "qwen2.5-7b",
  params,
  quant = "int4",
  ctx = 4096,
  batch = 1,
  kvBytes = 2,
  hwMemGb = 8,
  osOverheadGb = 1.6
} = {}) {
  const spec = PRESETS[preset];
  const p = Number.isFinite(params) ? params : (spec?.params ?? 7.6);
  const layers = spec ? spec.layers : Math.round(24 + p * 1.1);
  const kvHeads = spec ? spec.kvHeads : (p <= 4 ? 4 : 8);
  const headDim = spec ? spec.headDim : 128;
  const bytesPerParam = typeof quant === "number" ? quant : (QUANT_BYTES[quant] ?? 0.58);

  const GiB = 1024 * 1024 * 1024;
  const weightGb = (p * 1e9 * bytesPerParam) / GiB;
  const kvCacheGb = (2 * layers * kvHeads * headDim * ctx * batch * kvBytes) / GiB;
  const runtimeOverheadGb = osOverheadGb + Math.min(1.5, weightGb * 0.08);
  const totalGb = weightGb + kvCacheGb + runtimeOverheadGb;
  const utilizationPct = (totalGb / hwMemGb) * 100;

  let status = "ok";
  if (utilizationPct > 96) status = "oom";
  else if (utilizationPct > 80) status = "tight";

  return {
    paramsBillion: p,
    weightGb: Number(weightGb.toFixed(2)),
    kvCacheGb: Number(kvCacheGb.toFixed(2)),
    runtimeOverheadGb: Number(runtimeOverheadGb.toFixed(2)),
    totalGb: Number(totalGb.toFixed(2)),
    hwMemGb,
    utilizationPct: Number(utilizationPct.toFixed(1)),
    status
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = Object.fromEntries(
    process.argv.slice(2).reduce((acc, cur, idx, arr) => {
      if (cur.startsWith("--")) acc.push([cur.slice(2), arr[idx + 1]]);
      return acc;
    }, [])
  );
  const res = calculateEdgeLlmMemory({
    preset: args.preset || "qwen2.5-7b",
    params: args.params ? Number(args.params) : undefined,
    quant: args.quant || "int4",
    ctx: args.ctx ? Number(args.ctx) : 4096,
    batch: args.batch ? Number(args.batch) : 1,
    kvBytes: args.kvBytes ? Number(args.kvBytes) : 2,
    hwMemGb: args.hw ? Number(args.hw) : 8,
    osOverheadGb: args.overhead ? Number(args.overhead) : 1.6
  });
  console.log(JSON.stringify(res, null, 2));
}
