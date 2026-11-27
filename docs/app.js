(function () {
  "use strict";

  const TOOLS = [
    {
      id: "tablesnap-extension",
      category: "content",
      icon: "assets/icons/tablesnap.png",
      version: "v1.0.0",
      zipBytes: 171704,
      zipUrl: "https://github.com/z121245017-ai/tablesnap-extension/releases/download/v1.0.0/tablesnap-extension-v1.0.0.zip",
      demoUrl: "https://z121245017-ai.github.io/tablesnap-extension/",
      privacyUrl: "https://z121245017-ai.github.io/tablesnap-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/tablesnap-extension",
      pureLocal: true,
      permissions: ["activeTab", "scripting", "storage"],
      hosts: [],
      zh: {
        name: "TableSnap 网页表格与评价提取",
        storeTitle: "TableSnap - Export Web Tables & Reviews to Excel CSV & Markdown",
        badge: "内容与表格",
        summary: "告别 250 行导出上限、CSV 付费墙、Excel 中文乱码以及 14 位 SKU 变成科学计数法。免费不限行数抓取网页表格、合并单元格与电商评价卡片，一键导出 Excel 安全 UTF-8 BOM CSV、Markdown、TSV 与 JSON。",
        privacyBadge: "connect-src 'none' · 纯本地零联网",
        networkDesc: "完全离线（无任何外连请求）"
      },
      en: {
        name: "TableSnap — Web Table & Review Exporter",
        storeTitle: "TableSnap - Export Web Tables & Reviews to Excel CSV & Markdown",
        badge: "Content & Tables",
        summary: "No 250-row export caps, CSV paywalls, garbled CJK Excel text, or 14-digit SKUs turning into scientific notation. Extract unlimited table rows, merged cells, and review cards into Excel-safe UTF-8 BOM CSV, Markdown, TSV, or JSON.",
        privacyBadge: "connect-src 'none' · 100% Local",
        networkDesc: "100% offline (zero outbound requests)"
      }
    },
    {
      id: "chatvault-extension",
      category: "ai",
      icon: "assets/icons/chatvault.png",
      version: "v1.0.0",
      zipBytes: 174606,
      zipUrl: "https://github.com/z121245017-ai/chatvault-extension/releases/download/v1.0.0/chatvault-extension-v1.0.0.zip",
      demoUrl: "https://z121245017-ai.github.io/chatvault-extension/",
      privacyUrl: "https://z121245017-ai.github.io/chatvault-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/chatvault-extension",
      pureLocal: true,
      permissions: ["activeTab", "scripting", "storage"],
      hosts: [],
      zh: {
        name: "ChatVault AI 对话无损导出",
        storeTitle: "ChatVault - Export ChatGPT, DeepSeek & Claude to Markdown/PDF",
        badge: "AI 与视频",
        summary: "解决长对话虚拟滚动漏段、DeepSeek 思考过程错乱、LaTeX 公式丢失与免费导出水印问题。支持 ChatGPT、DeepSeek、Claude、Gemini 与 Perplexity，一键导出 Obsidian Markdown、JSON 与纯净 PDF。",
        privacyBadge: "connect-src 'none' · 纯本地零联网",
        networkDesc: "完全离线（无任何外连请求）"
      },
      en: {
        name: "ChatVault — AI Chat Markdown & PDF Exporter",
        storeTitle: "ChatVault - Export ChatGPT, DeepSeek & Claude to Markdown/PDF",
        badge: "AI & Video",
        summary: "Export ChatGPT, DeepSeek, Claude, Gemini, and Perplexity threads without virtual-scroll truncation, broken <think> reasoning blocks, mangled LaTeX, or brand watermarks. Outputs Obsidian Markdown, JSON, and print-ready PDF.",
        privacyBadge: "connect-src 'none' · 100% Local",
        networkDesc: "100% offline (zero outbound requests)"
      }
    },
    {
      id: "clipscribe-extension",
      category: "ai",
      icon: "assets/icons/clipscribe.png",
      version: "v1.0.0",
      zipBytes: 177434,
      zipUrl: "https://github.com/z121245017-ai/clipscribe-extension/releases/download/v1.0.0/clipscribe-extension-v1.0.0.zip",
      demoUrl: "https://z121245017-ai.github.io/clipscribe-extension/",
      privacyUrl: "https://z121245017-ai.github.io/clipscribe-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/clipscribe-extension",
      pureLocal: true,
      permissions: ["activeTab", "scripting", "storage", "sidePanel"],
      hosts: [],
      zh: {
        name: "ClipScribe YouTube/B站字幕与笔记",
        storeTitle: "ClipScribe - Copy YouTube & Bilibili Subtitles & Timestamp Notes",
        badge: "AI 与视频",
        summary: "不用花 $9.99/月买视频总结会员，也不必折腾 API Key。同时支持 Chrome 侧边栏与弹窗，自动合并 YouTube 与 B 站碎片字幕为可读段落，点击 [mm:ss] 跳转视频进度，一键复制字幕与 AI 总结指令或导出 MD/SRT/TXT。",
        privacyBadge: "connect-src 'none' · 纯本地零联网",
        networkDesc: "完全离线（无任何外连请求）"
      },
      en: {
        name: "ClipScribe — YouTube & Bilibili Subtitle Notes",
        storeTitle: "ClipScribe - Copy YouTube & Bilibili Subtitles & Timestamp Notes",
        badge: "AI & Video",
        summary: "Skip $9.99/mo AI video summary paywalls and broken API keys. Works in Popup or Chrome SidePanel on YouTube & Bilibili: merges fragmented captions, clicks [mm:ss] to seek video, exports MD/SRT/TXT, and copies 1-click AI summary prompts.",
        privacyBadge: "connect-src 'none' · 100% Local",
        networkDesc: "100% offline (zero outbound requests)"
      }
    },
    {
      id: "blurshield-extension",
      category: "security",
      icon: "assets/icons/blurshield.png",
      version: "v1.0.0",
      zipBytes: 169098,
      zipUrl: "https://github.com/z121245017-ai/blurshield-extension/releases/download/v1.0.0/blurshield-extension-v1.0.0.zip",
      demoUrl: "https://z121245017-ai.github.io/blurshield-extension/",
      privacyUrl: "https://z121245017-ai.github.io/blurshield-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/blurshield-extension",
      pureLocal: true,
      permissions: ["activeTab", "scripting", "storage"],
      hosts: [],
      zh: {
        name: "BlurShield 截图前一键打码脱敏",
        storeTitle: "BlurShield - One-Click Blur Sensitive Data Before Screenshots",
        badge: "隐私与安全",
        summary: "发截图、录屏或提 Bug 前不再事后涂抹，也不用把原图传到在线网站。一键本地模糊邮箱、手机号、API 密钥、0x 钱包与营收金额（精准放行普通日期），支持鼠标悬停红框点选与 ¥*,***.** 占位替换，随时无损还原。",
        privacyBadge: "connect-src 'none' · 纯本地零联网",
        networkDesc: "完全离线（无任何外连请求）"
      },
      en: {
        name: "BlurShield — Pre-Screenshot Local Privacy Blur",
        storeTitle: "BlurShield - One-Click Blur Sensitive Data Before Screenshots",
        badge: "Privacy & Security",
        summary: "Mask emails, phone numbers, API keys, 0x wallets, and revenue figures directly on the live page before screenshots or recordings—while leaving dates readable. Hover-click to blur or swap with safe placeholders, then restore anytime.",
        privacyBadge: "connect-src 'none' · 100% Local",
        networkDesc: "100% offline (zero outbound requests)"
      }
    },
    {
      id: "rednote-guard-extension",
      category: "content",
      icon: "assets/icons/rednote-guard.png",
      version: "v1.1.0",
      zipBytes: 173715,
      zipUrl: "https://github.com/z121245017-ai/rednote-guard-extension/releases/download/v1.1.0/rednote-guard-exporter-v1.1.0.zip",
      demoUrl: "https://z121245017-ai.github.io/rednote-guard-extension/",
      privacyUrl: "https://z121245017-ai.github.io/rednote-guard-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/rednote-guard-extension",
      pureLocal: true,
      permissions: ["activeTab", "storage", "scripting"],
      hosts: [],
      zh: {
        name: "红书卫士 RedNote Guard",
        storeTitle: "红书卫士 RedNote Guard - 小红书违禁词检测与笔记导出",
        badge: "内容与表格",
        summary: "怕发布限流又怕来路不明插件偷 Cookie 封号？红书卫士 100% 物理断网，发笔记前本地检测广告法极限词、医疗夸大词与引流敏感词并一键改写回填；同时支持笔记与评论无损导出 Excel CSV / Markdown / JSON。",
        privacyBadge: "connect-src 'none' · 纯本地零联网",
        networkDesc: "完全离线（不碰 Cookie，零外连）"
      },
      en: {
        name: "RedNote Guard — Xiaohongshu Draft Check & Exporter",
        storeTitle: "红书卫士 RedNote Guard - 小红书违禁词检测与笔记导出",
        badge: "Content & Tables",
        summary: "Pre-check Xiaohongshu (RedNote) drafts offline for ad-law extreme words, efficacy overclaims, and off-platform triggers with 1-click compliant rewrites—plus local note & comment backup to Excel CSV, Obsidian Markdown, and JSON without touching cookies.",
        privacyBadge: "connect-src 'none' · 100% Local",
        networkDesc: "100% offline (zero cookies, zero network)"
      }
    },
    {
      id: "novaguard-x402-extension",
      category: "security",
      icon: "assets/icons/novaguard.png",
      version: "v1.1.0",
      zipBytes: 234445,
      zipUrl: "https://github.com/z121245017-ai/novaguard-x402-extension/releases/download/v1.1.0/novaguard-x402-extension-v1.1.0.zip",
      demoUrl: "https://z121245017-ai.github.io/novaguard-x402-extension/",
      privacyUrl: "https://z121245017-ai.github.io/novaguard-x402-extension/privacy.html",
      repoUrl: "https://github.com/z121245017-ai/novaguard-x402-extension",
      pureLocal: false,
      permissions: ["activeTab", "scripting", "storage"],
      hosts: [
        "api.gopluslabs.io",
        "api.dexscreener.com",
        "novacraft-x402-api-981337528602.us-central1.run.app"
      ],
      zh: {
        name: "NovaGuard 代币安全与合约检查",
        storeTitle: "NovaGuard - Web3 Token Safety & Solidity Inspector",
        badge: "隐私与安全",
        summary: "看到陌生代币合约或 Solidity 源码时，无需连接钱包或配置私钥，一键识别蜜罐、隐藏高税率、薄流动性等常见风险，并在本地静态检查重入与权限隐患；仅在点击检测时按需查询白名单公开安全与行情接口（可选按次深度研判）。",
        privacyBadge: "最小显式 Host 权限 · 零钱包私钥",
        networkDesc: "按需查询 GoPlus / DexScreener / Cloud Run 白名单"
      },
      en: {
        name: "NovaGuard — Web3 Token & Solidity Safety Inspector",
        storeTitle: "NovaGuard - Web3 Token Safety & Solidity Inspector",
        badge: "Privacy & Security",
        summary: "Check unfamiliar EVM token contracts and Solidity snippets right from your active tab with zero wallet connection or API keys. Flags honeypots, high taxes, thin liquidity, and common Solidity bugs using minimal explicit read-only endpoints (with optional pay-per-call deep check).",
        privacyBadge: "Minimal Explicit Host Permissions · No Wallet Keys",
        networkDesc: "On-demand GoPlus / DexScreener / Cloud Run allowlist"
      }
    }
  ];

  const I18N = {
    zh: {
      pageTitle: "NovaCraft Tools — 纯本地实用 Chrome 扩展矩阵",
      brandSub: "Local-First Chrome Extensions",
      navTools: "工具矩阵",
      navPrivacy: "隐私架构",
      navSideload: "1分钟安装",
      navCoffee: "☕ 赞赏",
      heroBadge1: "5/6 connect-src 'none' 纯本地零联网",
      heroBadge2: "Manifest V3 · 零登录墙 · 核心永久免费",
      heroBadge3: "开源可审计 · 直接下载 .zip",
      heroTitle: "告别会员墙与隐私焦虑，6 款即开即用的本地浏览器效率工具",
      heroLead: "针对真实 1 星差评痛点打造：不限行数导出表格与评论、无损备份 AI 对话与公式、双平台视频字幕一键提炼、截图前一键局部打码、小红书发布前合规自检，以及零钱包连接的安全预检。",
      heroCtaPrimary: "浏览全部 6 款工具",
      heroCtaSecondary: "1 分钟离线安装教程",
      stat1: "已验证 MV3 扩展",
      stat2: "物理断网 connect-src 'none'",
      stat3: "核心能力无订阅墙、无水印",
      stat4: "解压即载入 Chrome 使用",
      toolsTitle: "工具矩阵",
      toolsSub: "每款工具均提供免费直装 .zip 压缩包、在线交互演示页、透明权限清单与独立隐私声明。",
      filterAll: "全部 (6)",
      filterContent: "内容与表格 (2)",
      filterAi: "AI 与视频 (2)",
      filterSecurity: "隐私与安全 (2)",
      privacyTitle: "权限与隐私透明矩阵",
      privacySub: "拒绝 <all_urls> 全局监听与暗箱上传。前 5 款在 Manifest 中声明 connect-src 'none' 物理断网；NovaGuard 仅在主动点击时查询显式白名单接口。",
      colTool: "扩展名称",
      colVersion: "版本 & 包体积",
      colPerms: "申请权限",
      colNetwork: "网络策略",
      colPolicy: "隐私政策",
      sideloadTitle: "1 分钟 Chrome 离线安装指南（免梯子 · 开发者模式加载）",
      sideloadSub: "所有 .zip 均为打包验证后的完整构建产物，无需等待商店审核即可在 Chrome / Edge / Arc 浏览器中立即使用。",
      step1Title: "下载并解压 .zip",
      step1Desc: "点击上方任意工具的「下载 .zip 扩展包」，解压到一个不会误删的固定本地文件夹。",
      step2Title: "打开扩展管理页",
      step2Desc: "在 Chrome 新标签页地址栏输入并访问 chrome://extensions/（或点击下方按钮一键复制地址）。",
      copyExtUrl: "复制 chrome://extensions/",
      copiedExtUrl: "已复制 chrome://extensions/",
      step3Title: "开启开发者模式",
      step3Desc: "打开扩展管理页右上角的「开发者模式（Developer mode）」开关，仅需开启一次。",
      step4Title: "加载已解压扩展",
      step4Desc: "点击左上角「加载已解压的扩展程序」，选中包含 manifest.json 的文件夹即可立即固定到工具栏使用。",
      coffeeBadge: "☕ 请作者喝咖啡 · Buy Me a Coffee",
      coffeeTitle: "干净、好用、不设卡 —— 如果这些工具帮到你",
      coffeeDesc: "NovaCraft Tools 坚持做「没有会员弹窗、没有品牌水印、不收集浏览历史」的小而美工具。全部 6 款扩展核心功能永久免费开放，如果你在整理数据、备份对话或准备截屏时省下了时间，欢迎微信扫码请作者喝杯咖啡支持持续维护。",
      coffeeNote: "纯自愿赞赏，绝不弹出遮挡或限制导出行数。",
      footerDesc: " · 6 款开源本地优先 Chrome 扩展聚合页 · Manifest V3",
      footerTop: "回到工具列表 ↑",
      btnDownloadZip: "下载",
      btnLiveDemo: "在线交互演示",
      linkPrivacy: "隐私政策",
      linkRepo: "GitHub 源码",
      permLabel: "最小权限：",
      hostLabel: "显式白名单域名：",
      sizeLabel: "构建包：",
      viewPolicy: "查看声明 →"
    },
    en: {
      pageTitle: "NovaCraft Tools — Local-First Chrome Extensions Hub",
      brandSub: "Local-First Chrome Extensions",
      navTools: "Tools",
      navPrivacy: "Privacy",
      navSideload: "1-Min Install",
      navCoffee: "☕ Coffee",
      heroBadge1: "5/6 connect-src 'none' · Pure Local",
      heroBadge2: "Manifest V3 · Zero Login Walls · Free Core",
      heroBadge3: "Open Source · Direct .zip Releases",
      heroTitle: "Skip paywalls and tracking: 6 local-first Chrome utilities ready out of the box",
      heroLead: "Built directly from real 1-star user complaints: unlimited web table & review exports, lossless AI chat & LaTeX backups, YouTube/Bilibili subtitle notes, pre-screenshot privacy blur, offline RedNote draft checks, and wallet-free Web3 contract checks.",
      heroCtaPrimary: "Browse All 6 Extensions",
      heroCtaSecondary: "1-Min Chrome Sideload Guide",
      stat1: "Verified MV3 Extensions",
      stat2: "Strict connect-src 'none'",
      stat3: "Zero Paywalls & Zero Watermarks",
      stat4: "Unzip & Load Unpacked",
      toolsTitle: "Extension Suite",
      toolsSub: "Every extension includes a verified Release .zip package, an interactive online demo, minimal permissions, and a dedicated privacy policy.",
      filterAll: "All (6)",
      filterContent: "Content & Tables (2)",
      filterAi: "AI & Video (2)",
      filterSecurity: "Privacy & Security (2)",
      privacyTitle: "Permission & Privacy Matrix",
      privacySub: "No <all_urls> spying or silent uploads. The first 5 tools enforce connect-src 'none' in MV3 CSP; NovaGuard queries only 3 explicit endpoints on user click.",
      colTool: "Extension",
      colVersion: "Version & Size",
      colPerms: "Permissions",
      colNetwork: "Network Policy",
      colPolicy: "Privacy Policy",
      sideloadTitle: "1-Minute Chrome Sideload Guide (Load Unpacked)",
      sideloadSub: "All .zip files are verified release builds ready to run immediately in Chrome, Edge, or Arc without waiting on store review.",
      step1Title: "Download & Unzip",
      step1Desc: "Click any tool's Download .zip button above and unzip it into a permanent local folder.",
      step2Title: "Open Extensions Page",
      step2Desc: "Navigate to chrome://extensions/ in a new Chrome tab (or click below to copy the URL).",
      copyExtUrl: "Copy chrome://extensions/",
      copiedExtUrl: "Copied chrome://extensions/",
      step3Title: "Enable Developer Mode",
      step3Desc: "Toggle on Developer mode in the top-right corner of chrome://extensions/.",
      step4Title: "Load Unpacked",
      step4Desc: "Click Load unpacked in the top-left and pick the extracted folder containing manifest.json.",
      coffeeBadge: "☕ Buy Me a Coffee",
      coffeeTitle: "Clean, fast, and watermark-free — if these saved you time",
      coffeeDesc: "NovaCraft Tools keeps core features 100% free with zero login walls, zero ads, and zero telemetry. If any of these extensions saved you hours of manual cleanup, feel free to scan with WeChat to buy the author a coffee.",
      coffeeNote: "Completely optional — never blocks workflows or caps rows.",
      footerDesc: " · 6 Local-First Open-Source Chrome Extensions · Manifest V3",
      footerTop: "Back to Tools ↑",
      btnDownloadZip: "Download",
      btnLiveDemo: "Live Interactive Demo",
      linkPrivacy: "Privacy Policy",
      linkRepo: "GitHub Source",
      permLabel: "Permissions: ",
      hostLabel: "Explicit Hosts: ",
      sizeLabel: "Release ZIP: ",
      viewPolicy: "Read Policy →"
    }
  };

  let currentLang = "zh";
  let currentFilter = "all";

  function formatSize(bytes) {
    const kb = (bytes / 1024).toFixed(1);
    return `${kb} KB (${bytes.toLocaleString("en-US")} B)`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTools() {
    const grid = document.getElementById("toolsGrid");
    const tbody = document.getElementById("privacyTableBody");
    const t = I18N[currentLang];

    grid.innerHTML = TOOLS.map((tool) => {
      const copy = tool[currentLang];
      const hidden = currentFilter !== "all" && tool.category !== currentFilter ? " hidden" : "";
      const privacyClass = tool.pureLocal ? "badge-emerald" : "badge-blue";
      const hostsHtml = tool.hosts.length
        ? `<div class="perm-line"><strong>${escapeHtml(t.hostLabel)}</strong><code>${tool.hosts.map(escapeHtml).join("</code> · <code>")}</code></div>`
        : "";

      return `
        <article class="tool-card${hidden}" data-tool-id="${escapeHtml(tool.id)}" data-category="${escapeHtml(tool.category)}">
          <div class="tool-head">
            <img class="tool-icon" src="${escapeHtml(tool.icon)}" alt="${escapeHtml(copy.name)}" width="52" height="52" />
            <div class="tool-title-wrap">
              <div class="tool-title-row">
                <h3 class="tool-name">${escapeHtml(copy.name)}</h3>
                <span class="ver-pill">${escapeHtml(tool.version)}</span>
              </div>
              <p class="tool-subtitle">${escapeHtml(copy.storeTitle)}</p>
            </div>
          </div>

          <div class="tool-meta-row">
            <span class="badge ${privacyClass}">${escapeHtml(copy.privacyBadge)}</span>
            <span class="badge badge-slate">${escapeHtml(t.sizeLabel)}${escapeHtml(formatSize(tool.zipBytes))}</span>
          </div>

          <p class="tool-summary">${escapeHtml(copy.summary)}</p>

          <div class="perm-line">
            <strong>${escapeHtml(t.permLabel)}</strong><code>${tool.permissions.map(escapeHtml).join("</code> · <code>")}</code>
          </div>
          ${hostsHtml}

          <div class="tool-actions">
            <a class="btn btn-primary" href="${escapeHtml(tool.zipUrl)}">${escapeHtml(t.btnDownloadZip)} ${escapeHtml(tool.version)} (.zip)</a>
            <a class="btn btn-secondary" href="${escapeHtml(tool.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.btnLiveDemo)} ↗</a>
          </div>

          <div class="tool-links-sub">
            <a href="${escapeHtml(tool.privacyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.linkPrivacy)}</a>
            <a href="${escapeHtml(tool.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.linkRepo)}</a>
          </div>
        </article>
      `;
    }).join("");

    tbody.innerHTML = TOOLS.map((tool) => {
      const copy = tool[currentLang];
      const permText = tool.permissions.join(", ");
      const hostText = tool.hosts.length ? ` + ${tool.hosts.length} host(s)` : "";
      return `
        <tr>
          <td><strong>${escapeHtml(copy.name)}</strong></td>
          <td><code>${escapeHtml(tool.version)}</code> · ${escapeHtml(formatSize(tool.zipBytes))}</td>
          <td><code>${escapeHtml(permText + hostText)}</code></td>
          <td>${escapeHtml(copy.networkDesc)}</td>
          <td><a href="${escapeHtml(tool.privacyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.viewPolicy)}</a></td>
        </tr>
      `;
    }).join("");
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = I18N[currentLang].pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-label") === currentLang);
    });

    renderTools();
  }

  function init() {
    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "all";
        document.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderTools();
      });
    });

    const copyBtn = document.getElementById("copyExtUrlBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = "chrome://extensions/";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          }
        } catch (_err) {
          // Clipboard permission may be restricted in headless contexts
        }
        copyBtn.textContent = I18N[currentLang].copiedExtUrl;
        setTimeout(() => {
          copyBtn.textContent = I18N[currentLang].copyExtUrl;
        }, 1800);
      });
    }

    applyLanguage("zh");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
