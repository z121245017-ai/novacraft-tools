# NovaCraft Tools — 纯本地实用 Chrome 扩展矩阵

[![Live Showcase](https://img.shields.io/badge/Live-GitHub%20Pages-0071e3)](https://z121245017-ai.github.io/novacraft-tools/)

**NovaCraft Tools** 是 6 款基于 Manifest V3 的开源本地优先 Chrome 扩展聚合站：告别 250 行限制、品牌水印、强迫登录墙与隐私上传焦虑。

- **在线聚合主页**：<https://z121245017-ai.github.io/novacraft-tools/>

## 收录扩展（全部已本地打包 & 发布 GitHub Releases）

| 扩展 | 版本 | ZIP 大小 | 隐私架构 | 核心痛点解决 | 发布包 & 演示 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TableSnap** | `v1.0.0` | `171,704 B` | `connect-src 'none'` | 不限行数导出网页表格与评价卡片为 UTF-8 BOM Excel CSV（保护长 SKU）/ MD / TSV / JSON | [Release ZIP](https://github.com/z121245017-ai/tablesnap-extension/releases/download/v1.0.0/tablesnap-extension-v1.0.0.zip) · [Demo](https://z121245017-ai.github.io/tablesnap-extension/) |
| **ChatVault** | `v1.0.0` | `174,606 B` | `connect-src 'none'` | 无损导出 ChatGPT / DeepSeek / Claude / Gemini 对话（保留 `<think>` 与 LaTeX，零水印 PDF） | [Release ZIP](https://github.com/z121245017-ai/chatvault-extension/releases/download/v1.0.0/chatvault-extension-v1.0.0.zip) · [Demo](https://z121245017-ai.github.io/chatvault-extension/) |
| **ClipScribe** | `v1.0.0` | `177,434 B` | `connect-src 'none'` | YouTube & B 站字幕段落合并、`[mm:ss]` 点击跳转、导出 MD/SRT/TXT 与一键 AI 总结指令 | [Release ZIP](https://github.com/z121245017-ai/clipscribe-extension/releases/download/v1.0.0/clipscribe-extension-v1.0.0.zip) · [Demo](https://z121245017-ai.github.io/clipscribe-extension/) |
| **BlurShield** | `v1.0.0` | `169,098 B` | `connect-src 'none'` | 截图/录屏前一键模糊邮箱、手机、API 密钥、`0x` 钱包与金额，支持点选与无损还原 | [Release ZIP](https://github.com/z121245017-ai/blurshield-extension/releases/download/v1.0.0/blurshield-extension-v1.0.0.zip) · [Demo](https://z121245017-ai.github.io/blurshield-extension/) |
| **红书卫士 RedNote Guard** | `v1.1.0` | `173,715 B` | `connect-src 'none'` | 小红书广告法/医疗/引流违禁词离线检测改写，笔记与评论本地导出 CSV / MD / JSON | [Release ZIP](https://github.com/z121245017-ai/rednote-guard-extension/releases/download/v1.1.0/rednote-guard-exporter-v1.1.0.zip) · [Demo](https://z121245017-ai.github.io/rednote-guard-extension/) |
| **NovaGuard** | `v1.1.0` | `234,445 B` | 最小显式 Host 权限 | 零钱包连接 EVM 代币安全与 Solidity 静态预检（GoPlus + DexScreener + 可选按次深度研判） | [Release ZIP](https://github.com/z121245017-ai/novaguard-x402-extension/releases/download/v1.1.0/novaguard-x402-extension-v1.1.0.zip) · [Demo](https://z121245017-ai.github.io/novaguard-x402-extension/) |

## 本地校验

```bash
/Users/zhufan/.local/share/today-node/bin/node tests/verify.mjs
```
