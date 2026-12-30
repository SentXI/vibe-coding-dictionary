/* =========================================================
 * Vibe Coding 词典 · MCP 服务器清单 + 说明
 * 数据采集于 2026-12，星标数为采集时的近似值，全部仓库均已核验可访问
 * 维护：在对应 group 的 items 里增删条目即可，页面自动渲染
 * ========================================================= */
window.__MCP = {
  updated: "2026-12",
  notes: [
    { tag: "定位", color: "#5eead4", title: "MCP 是「能力插座」",
      text: "模型本身只能读写文本。MCP 用一套统一的 JSON-RPC 协议，把文件、数据库、浏览器、SaaS 这些外部能力标准化地接给智能体——技能教它怎么做，MCP 给它能碰到什么。" },
    { tag: "传输", color: "#a78bfa", title: "stdio 与 Streamable HTTP",
      text: "本地服务走 stdio（由客户端拉起子进程、走标准输入输出），远程服务走带鉴权的 Streamable HTTP 单端点。早期基于 HTTP+SSE 的方式已逐步退役，新写服务直接用这两种。" },
    { tag: "配置", color: "#fbbf24", title: "一份 JSON 就能装",
      text: "客户端配置里写清 command、args 与 env 即可拉起本地服务；远程服务则填 URL 和请求头。多数工具已支持项目级配置，把配置随仓库提交，团队就能共用同一套能力。" },
    { tag: "风险", color: "#f87171", title: "接之前先看权限",
      text: "MCP 服务拿到的是真实凭据和真实数据。第三方服务要看清它申请了哪些 scope、会不会把内容外发；工具描述本身也可能被投毒，装之前至少读一遍源码或 README。" }
  ],
  groups: [
    {
      id: "protocol", zh: "协议与官方", en: "Protocol & Official", color: "#5eead4",
      items: [
        { repo: "modelcontextprotocol/modelcontextprotocol", stars: 9880, tag: "规范",
          desc: "MCP 规范与文档仓库：JSON-RPC 消息格式、能力协商、授权与传输层定义。实现服务端或排查兼容问题时，这是唯一权威来源。" },
        { repo: "modelcontextprotocol/servers", stars: 92700, tag: "参考实现",
          desc: "官方参考服务器集合（文件系统、Git、内存、抓取等），代码量小、结构清晰，是照着写自己第一个 MCP 服务的最佳模板。" },
        { repo: "modelcontextprotocol/registry", stars: 7549, tag: "注册表",
          desc: "社区驱动的 MCP 服务器注册服务，提供统一的发现与元数据接口，正在取代「在 awesome 列表里逐个翻仓库」的找服务方式。" },
        { repo: "modelcontextprotocol/inspector", stars: 11459, tag: "调试",
          desc: "MCP 服务器调试器：可视化查看工具列表、手动调用、观察原始消息。服务接不上时先在这里试，比在客户端里盲猜快得多。" }
      ]
    },
    {
      id: "dev", zh: "代码与研发", en: "Code & Dev", color: "#a78bfa",
      items: [
        { repo: "github/github-mcp-server", stars: 35106, tag: "官方",
          desc: "GitHub 官方 MCP：仓库、Issue、PR、Actions 与代码搜索。让智能体直接读写 GitHub，而不是靠人把上下文复制粘贴进来。" },
        { repo: "oraios/serena", stars: 32094, tag: "语义检索",
          desc: "基于 LSP 的语义检索与编辑工具包：按符号定位而不是按文本匹配，在大仓库里改代码的准确率明显高于纯 grep 方案。" },
        { repo: "upstash/context7", stars: 66194, tag: "文档",
          desc: "给智能体注入「当前版本」的库文档。模型训练数据总有滞后，接上它能显著减少照着过时 API 写代码的问题。" },
        { repo: "awslabs/mcp", stars: 10014, tag: "云平台",
          desc: "AWS 官方系列 MCP 服务：文档检索、成本分析、基础设施操作等，按服务拆分，可以只装自己用到的那几个。" },
        { repo: "sooperset/mcp-atlassian", stars: 6198, tag: "协作",
          desc: "把 Jira 与 Confluence 接进智能体：查工单、读需求文档、更新状态，适合研发流程已经在 Atlassian 上的团队。" },
        { repo: "BeehiveInnovations/zen-mcp-server", stars: 11895, tag: "多模型",
          desc: "把 Claude Code、Codex、Gemini 等不同模型串成一条协作链，一个负责规划、另一个负责审查，适合做交叉验证。" }
      ]
    },
    {
      id: "browser", zh: "浏览器与测试", en: "Browser & Testing", color: "#fb923c",
      items: [
        { repo: "microsoft/playwright-mcp", stars: 40848, tag: "官方",
          desc: "微软官方的浏览器自动化 MCP：用无障碍树而不是纯截图驱动页面操作，配合 Playwright 做端到端验证更稳。" },
        { repo: "ChromeDevTools/chrome-devtools-mcp", stars: 63110, tag: "调试",
          desc: "把 Chrome DevTools 的能力开放给智能体：性能追踪、网络请求、控制台日志，定位前端问题不用再靠人肉复述现象。" },
        { repo: "executeautomation/mcp-playwright", stars: 5686, tag: "测试",
          desc: "另一套 Playwright MCP 实现，工具集更偏测试脚本生成与 API 调用，可以和官方版对照选用。" },
        { repo: "browserbase/mcp-server-browserbase", stars: 3396, tag: "云端",
          desc: "云端浏览器 + Stagehand：在托管环境里跑浏览器任务，适合本地不便开图形界面或需要并发抓取的场景。" }
      ]
    },
    {
      id: "data", zh: "数据与服务", en: "Data & Services", color: "#34d399",
      items: [
        { repo: "supabase-community/supabase-mcp", stars: 3045, tag: "数据库",
          desc: "Supabase 社区 MCP：表结构、SQL 查询、边缘函数与日志，让智能体在受控权限下直接操作后端数据。" },
        { repo: "cloudflare/mcp-server-cloudflare", stars: 4523, tag: "边缘",
          desc: "Cloudflare 系列服务：Workers、KV、R2、D1 与 DNS，部署和排查边缘资源都能在对话里完成。" },
        { repo: "redis/mcp-redis", stars: 646, tag: "缓存",
          desc: "Redis 官方 MCP：用自然语言查询键空间、查看结构与统计，排查缓存问题比手敲命令直观。" },
        { repo: "qdrant/mcp-server-qdrant", stars: 1586, tag: "向量库",
          desc: "Qdrant 官方向量库 MCP：存取语义记忆与文档片段，是给智能体加长期记忆的常见落点。" },
        { repo: "elastic/mcp-server-elasticsearch", stars: 742, tag: "检索",
          desc: "Elasticsearch MCP：索引探查与查询执行，适合已有 ES 集群、希望让智能体直接查日志与文档的团队。" }
      ]
    },
    {
      id: "search", zh: "搜索与办公", en: "Search & Productivity", color: "#60a5fa",
      items: [
        { repo: "exa-labs/exa-mcp-server", stars: 5316, tag: "搜索",
          desc: "Exa 语义搜索与网页抓取，返回的是提炼后的内容而不是一堆链接，适合做研究型任务。" },
        { repo: "tavily-ai/tavily-mcp", stars: 2512, tag: "搜索",
          desc: "面向智能体优化的搜索 API：实时检索、正文提取、站点地图与爬取，接入成本低。" },
        { repo: "makenotion/notion-mcp-server", stars: 4746, tag: "官方",
          desc: "Notion 官方 MCP：读写页面与数据库，把团队知识库变成智能体可检索的上下文。" },
        { repo: "getsentry/sentry-mcp", stars: 989, tag: "监控",
          desc: "Sentry 官方 MCP：查错误、看堆栈、关联发布版本，线上问题定位少一轮来回。" },
        { repo: "stripe/agent-toolkit", stars: 2126, tag: "支付",
          desc: "Stripe 官方工具包（含 MCP 服务）：文档检索、API 调用与沙箱测试，做支付相关功能时能少踩不少坑。" },
        { repo: "GongRzhe/Office-Word-MCP-Server", stars: 2111, tag: "文档",
          desc: "Word 文档读写 MCP：生成与修改 docx，填补「智能体会写 Markdown 但交不出 Word」的空档。" }
      ]
    }
  ]
};
