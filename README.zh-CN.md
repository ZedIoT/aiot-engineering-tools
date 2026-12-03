# AIoT 工程在线测算与选型工具箱

[English](./README.md) | [简体中文](./README.zh-CN.md)

由 [星野云联 (www.zedyer.com)](https://www.zedyer.com/) 与 [ZedIoT (zediot.com)](https://zediot.com/) 开源维护的**零依赖 AIoT 工程测算与硬件选型工具箱**，覆盖边缘大模型、ESP32 芯片、MQTT/Modbus 物联网平台容量与涂鸦项目立项评估。

所有计算公式完全透明，既支持直接打开在线网页版，也支持下载本仓库离线运行或通过 Node.js 命令行集成到 CI/评审流程。

## 工具清单

| 工具名称 | 在线网页版（免安装） | 本地离线 HTML | Node.js 命令行 |
| --- | --- | --- | --- |
| **边缘大模型显存与量化测算器**（RK3588 / Jetson / GPU） | [立即使用](https://www.zedyer.com/tools/edge-llm-memory-calculator/) | [`web/edge-llm-memory-calculator.html`](./web/edge-llm-memory-calculator.html) | `node cli/edge-llm-memory.mjs` |
| **ESP32 全系列交互式芯片选型器**（C3 / S3 / C6 / P4） | [立即使用](https://www.zedyer.com/tools/esp32-chip-selector/) | [`web/esp32-chip-selector.html`](./web/esp32-chip-selector.html) | `node cli/esp32-selector.mjs` |
| **物联网 MQTT/Modbus 并发带宽与存储测算器** | [立即使用](https://www.zedyer.com/tools/iot-mqtt-modbus-capacity-calculator/) | [`web/iot-mqtt-modbus-capacity-calculator.html`](./web/iot-mqtt-modbus-capacity-calculator.html) | `node cli/mqtt-modbus-capacity.mjs` |
| **涂鸦 AIoT 项目启动自检清单** | [立即使用](https://www.zedyer.com/tools/tuya-project-readiness-checklist/) | [`web/tuya-project-readiness-checklist.html`](./web/tuya-project-readiness-checklist.html) | — |

## 命令行快速使用（零第三方依赖）

```bash
# 1. 测算 Qwen2.5-7B INT4 在 RK3588 8GB 上的峰值显存占用
node cli/edge-llm-memory.mjs --preset qwen2.5-7b --quant int4 --ctx 4096 --batch 1 --hw 8

# 2. 按协议、屏幕与语音需求筛选 ESP32 芯片
node cli/esp32-selector.mjs --radio wifi-ble --display rgb-lvgl --ai voice-tinyml --cost balanced

# 3. 估算 5000 台设备 10s 上报周期的 MQTT 并发、4G 卡月流量与 1 年时序库存储
node cli/mqtt-modbus-capacity.mjs --devices 5000 --interval 10 --payload 256 --proto mqtt-qos1 --tags 12 --days 365 --burst 3

# 4. 运行单元测试
npm test
```

## 配套深度技术指南

- [8 GB 设备能跑 2 GB 大模型吗？把内存账算到并发那一刻](https://www.zedyer.com/iot-knowledge/edge-llm-memory-sizing-quantization-kv-cache/)
- [RK3588 部署 RKLLM：先锁版本，再转换模型和验证板端推理](https://www.zedyer.com/iot-knowledge/rk3588-rkllm-local-llm-deployment-guide/)
- [ESP32-C3、S3、C6 怎么选：固件、TinyML、Matter 与量产边界](https://www.zedyer.com/iot-knowledge/esp32-c3-vs-s3-vs-c6-for-custom-firmware/)
- [国外最佳的 8 个开源物联网平台与二次开发选型指南](https://www.zedyer.com/iot-knowledge/8-opensource-iot-platform/)
- [星野云联物联网与 AIoT 定制开发服务](https://www.zedyer.com/services/)

## 开源协议

[MIT License](./LICENSE)
