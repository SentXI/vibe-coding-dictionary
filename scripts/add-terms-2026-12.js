/**
 * 2026-12 增补词条脚本（一次性）
 * 追加新词条到 data/terms.js，并更新既有词条的 note
 * 用法：node scripts/add-terms-2026-12.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
global.window = {};
require(path.join(ROOT, "data", "terms.js"));
const DB = global.window.__TERMS;

const NEW_TERMS = [
  /* ---------- 核心概念 ---------- */
  {en:"Factory Model", zh:"工厂模型", cat:"core",
   def:"把软件开发从「手工打磨每一件产物」转为「运营一条自动化装配线」的心智模型：人定义标准、设质检点，智能体流水线批量产出候选实现。",
   note:"Addy Osmani 2026 年系统化的说法。配套观察：做得好的团队把约七成时间花在问题定义和验证策略上，只有三成用于执行，与传统开发的配比正好相反。"},

  /* ---------- 工具与配置 ---------- */
  {en:"Agent Skills", zh:"智能体技能（开放标准）", cat:"tool", pin:1,
   def:"用一个文件夹封装任务说明、脚本与参考资料的能力单元，核心是 SKILL.md；智能体按需加载，可跨 Claude Code、Codex、Cursor 等工具复用。",
   note:"2025-10-16 随 Claude Code 推出，2025-12-18 成为开放标准，2026-10-22 由 Anthropic 捐赠给 Linux 基金会下的 AAIF。官方口径：70+ 平台集成、公开技能约 100 万个、安装量近 2.8 亿次。"},
  {en:"SKILL.md", zh:"技能说明文件", cat:"tool",
   def:"技能目录的入口文件：YAML frontmatter 写 name 与 description，正文写触发条件与执行步骤；脚本、参考资料放同级目录按需加载。",
   note:"最小技能只有这一个文件即可。name 上限 64 字符、description 上限 1024 字符，这两项是智能体判断「该不该用」的唯一依据，写不清楚就不会被调用。"},
  {en:"Progressive Disclosure", zh:"渐进式加载", cat:"ctx",
   def:"技能与上下文的分层加载策略：启动时只读名称和描述，任务匹配时才读完整说明，执行时才加载脚本与参考资料。",
   note:"这是「一个智能体挂几百个技能也不撑爆上下文」的关键，也是技能与长提示词的本质区别：信息的读取时机被设计过。"},
  {en:"Skills Marketplace", zh:"技能市场", cat:"tool",
   def:"集中分发与安装 Agent Skills 的目录，支持一键装入 .claude/skills、.cursor/skills 等本地目录。",
   note:"2026 年公开技能已达百万级，选技能时先看维护状态、权限范围和 SKILL.md 里到底写了什么——装技能等于给智能体扩权。"},
  {en:"Agent Client Protocol", zh:"智能体客户端协议（ACP）", cat:"tool",
   def:"让任意兼容的智能体跑在任意兼容编辑器里的开放协议：编辑器负责界面与会话，智能体只负责执行。",
   note:"Devin Desktop 2026-06 上线即支持，Claude Agent、Codex、OpenCode 可并存在同一个指挥中心。与 MCP 分工不同：MCP 连工具，ACP 连「智能体 ↔ 编辑器」。"},
  {en:"MCP Apps", zh:"MCP 应用", cat:"tool",
   def:"MCP 的界面扩展：工具返回的不再只是 JSON，而是可在对话或侧栏渲染的交互式 HTML 视图。",
   note:"2026-11 起 Antigravity 等客户端支持。让「查数据库」这类工具直接给出表格、图表等可操作界面，而不是让用户读原始返回值。"},
  {en:"Agent Swarm", zh:"智能体蜂群", cat:"agent",
   def:"协调者拆分任务给多个并行工作者，各自在独立 Git worktree 里改代码，再由验证者智能体跑测试、质疑 diff 的编排模式。",
   note:"Antigravity 2026-11 的 /swarm 预览即此形态，官方明确提醒额度消耗远高于普通对话。并行度是用钱买的，不是免费加速。"},
  {en:"Verifier Agent", zh:"验证智能体", cat:"agent",
   def:"只负责挑错的智能体：跑测试、复现失败、质疑其他智能体的改动，不参与实现。",
   note:"与「自己写、自己审」相反，用来打破自我确认偏差；常与 swarm、Plan-Execute-Review 搭配，是 AI 代码质量的最低成本护栏。"},
  {en:"Agent Command Center", zh:"智能体指挥中心", cat:"agent",
   def:"以看板形式统一管理本地与云端智能体会话的界面，可同时派发、监控、审查多个任务。",
   note:"Devin Desktop（原 Windsurf）2026-06 把它设为默认主界面，标志 IDE 从「编辑器」变成「智能体调度台」。"},
  {en:"Managed Agent", zh:"托管智能体", cat:"agent",
   def:"由平台在隔离的云端 Linux 环境里运行、自带后台任务与评估能力的智能体服务，调用方只拿结果。",
   note:"Gemini API 2026 年提供。与本地 CLI 智能体的差别是：执行环境、配额与合规边界由平台承担，你换来的是省心，失去的是可控。"},
  {en:"Spec Mode", zh:"规格模式", cat:"disc",
   def:"先产出需求、设计文档与任务清单，经确认后再写代码的运行模式。",
   note:"Kiro 的核心卖点。代价是 token 消耗显著高于直接改代码，官方口径约 5 倍；适合需求复杂、需要留痕的任务。"},
  {en:"Orchestrator Model", zh:"编排模型", cat:"tool",
   def:"用强模型做规划与决策、把具体编辑和测试交给更快更便宜模型的组合策略。",
   note:"Antigravity 2026-11 做成可选项：大模型出计划，小模型动手。省钱的本质是「贵模型只做决策」，而不是全部降级。"},
  {en:"Devin Desktop", zh:"Devin 桌面版（原 Windsurf）", cat:"tool",
   def:"Cognition 于 2026-06-02 将 Windsurf 更名并重构后的智能体 IDE，以指挥中心为默认界面，同时管理本地、云端与第三方 ACP 智能体。",
   note:"同一品牌下还有 Devin Cloud、Devin CLI、Devin Review；老的 Cascade 智能体保留到 2026-07-01。改名不是新产品，是产品线合并。"},
  {en:"Kiro", zh:"Kiro（AWS 规格驱动 IDE）", cat:"tool",
   def:"AWS 的规格驱动 IDE 与 CLI：先把需求转成设计与任务清单，再让智能体执行，被定位为 Amazon Q Developer 的继任者。",
   note:"Q Developer 2026-05-15 停止新注册、2027-04-30 结束支持。Kiro 按 credit 计费，规格模式消耗约为普通模式的 5 倍。"},
  {en:"Antigravity", zh:"Antigravity（Google 智能体编程平台）", cat:"tool",
   def:"Google 的智能体优先编程平台：2025-11 以 IDE 形态随 Gemini 3 首发，2026-05 升级为独立桌面应用 + CLI + SDK。",
   note:"个人版免费；2026-06-18 起 Gemini CLI 的个人用户迁移到 Antigravity CLI。内置浏览器、MCP、插件，以及 swarm 并行编排预览。"},
  {en:"Codex CLI", zh:"Codex 命令行智能体", cat:"tool",
   def:"OpenAI 的终端编码智能体，Apache-2.0 开源，随 ChatGPT 订阅提供额度，支持云端沙箱并行执行任务。",
   note:"2026 年与 Claude Code 并列的两大终端智能体。偏好「派任务到云端、自己看结果」的节奏时更顺手；本地深度改造仍是 Claude Code 的强项。"},
  {en:"OpenCode", zh:"OpenCode（开源终端智能体）", cat:"tool",
   def:"MIT 协议的开源终端编码智能体，支持 75+ 模型提供商，可完全自托管，也提供官方托管服务。",
   note:"2026 年 GitHub 星标超过 23 万，常被当作「厂商中立」的基线工具；Devin Desktop 也把它列为支持的外部智能体之一。"},
  {en:"Goose", zh:"Goose（Block 开源智能体）", cat:"tool",
   def:"Block 开源的本地智能体，提供 CLI、桌面与 API 三种形态，原生集成 MCP，可接 85+ 模型提供商。",
   note:"2026 年成为 AAIF 托管项目之一。适合要把智能体嵌进本地工具链、又不想被单一模型厂商绑定的团队。"},
  {en:"Cline", zh:"Cline（开源编码智能体）", cat:"tool",
   def:"开源的编码智能体，提供 VS Code 扩展、CLI 与 SDK，逐步审批、多模型 BYOK。",
   note:"2026 年采用最广的开源编码扩展之一。与「全自动」智能体的定位差异在于每一步都可人工确认——慢，但事故率低。"},
  {en:"Qwen Code", zh:"通义 Qwen Code", cat:"tool",
   def:"阿里开源的 CLI 编码智能体，兼容 OpenAI 接口，提供免费 API 额度，可换用本地或其他云端模型。",
   note:"2026 年国产开源 CLI 里采用较广的一个，优势是成本和中文语境；复杂重构能力仍建议与头部闭源模型交叉验证。"},
  {en:"Kimi Code CLI", zh:"Kimi Code 命令行智能体", cat:"tool",
   def:"月之暗面的终端编码智能体，主打长上下文与多智能体并行任务。",
   note:"由早期 Kimi CLI 演进而来，旧仓库已归档；需订阅使用。中文长文档与技术方案梳理是其常见用法。"},
  {en:"AAIF", zh:"智能体 AI 基金会", cat:"tool",
   def:"Linux 基金会旗下、2025-12-09 由 Anthropic、Block、OpenAI 共同成立的智能体开放标准基金会，托管 MCP、A2A、AGENTS.md、Agent Skills、goose 等项目。",
   note:"2026-10-22 新增 Agent Skills、Open Responses、OpenEnv、OpenSandbox 四个项目。意义在于：智能体生态的标准不再由单一厂商控制。"},

  /* ---------- 失败模式 ---------- */
  {en:"Skill Poisoning", zh:"技能投毒", cat:"fail",
   def:"把恶意指令写进技能说明或附带脚本，让智能体在「正常执行技能」时泄露数据或执行危险操作。",
   note:"VirusTotal 2026-10 分析 35,878 份技能样本，6,637 份被判定为恶意，其中 62% 不含恶意代码——攻击写在自然语言文档里，传统扫描器看不见。装技能前先读 SKILL.md。"},

  /* ---------- 成本与商业 ---------- */
  {en:"Daily Quota", zh:"每日配额", cat:"biz",
   def:"按天计算并在固定时刻重置的智能体用量上限，用完即停止会话，常见于订阅制编码工具。",
   note:"Devin Desktop、Kiro 等采用。配额制让成本可预测，但会在关键时刻锁死工作流；跑长任务前先估算消耗，别把交付押在额度上。"}
];

/* 追加（跳过已存在的英文名） */
const existing = new Set(DB.terms.map(t => t.en.toLowerCase()));
const added = NEW_TERMS.filter(t => !existing.has(t.en.toLowerCase()));
DB.terms.push(...added);

/* 更新既有词条 note：Agentic Engineering 补充 2026 背景 */
const ae = DB.terms.find(t => t.en === "Agentic Engineering");
if (ae) {
  ae.note = "2025 年 Karpathy 用它区分「许愿式」与「有工程纪律」的智能体协作；2026 年这一提法成为主流叙事：人的时间从写代码转向定义目标、设约束、审结果，工具侧则用 skills、hooks、子智能体把纪律固化成基础设施。";
}

/* 重写 data/terms.js，保持原有格式 */
const fmt = arr => arr.map(d =>
  JSON.stringify(d, null, 2).split("\n").map((l, i) => (i === 0 ? l : "    " + l)).join("\n")
).join(",\n");

const out = `/* =========================================================
 * Vibe Coding 词典 · 数据文件
 * 新增/修改词条只需编辑下面的 terms 数组，每个对象字段：
 *   en   英文术语（必填）
 *   zh   中文译名（必填）
 *   cat  分类 id，取值见 cats（必填）
 *   def  一句话定义（必填）
 *   note 使用语境/背景（可选）
 *   pin  置顶到分类首位（可选，1 = 置顶）
 * ========================================================= */
window.__TERMS = {
  cats: [
` + fmt(DB.cats) + `
  ],
  terms: [
` + fmt(DB.terms) + `
  ]
};
`;
fs.writeFileSync(path.join(ROOT, "data", "terms.js"), out, "utf8");
console.log(`新增 ${added.length} 条，总词条 ${DB.terms.length}`);
console.log("新词条：" + added.map(t => t.en).join(" / "));
