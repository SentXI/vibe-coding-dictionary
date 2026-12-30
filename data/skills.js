/* =========================================================
 * Vibe Coding 词典 · 精选 Agent Skills 清单
 * 数据采集于 2026-12-30，星标数为采集时的近似值
 * 维护：在对应 group 的 items 里增删条目即可，页面自动渲染
 * ========================================================= */
window.__SKILLS = {
  updated: "2026-12-30",
  groups: [
    {
      id: "official", zh: "标准与官方", en: "Standards & Official", color: "#5eead4",
      items: [
        {repo:"anthropics/skills", stars:213543, tag:"官方",
         desc:"Anthropic 官方 Agent Skills 参考仓库：文档、设计、Web 测试等示例技能，以及 skill-creator 的写法范式。第一次写技能从这里对照最省力。"},
        {repo:"agentskills/agentskills", stars:28036, tag:"标准",
         desc:"Agent Skills 开放标准规范仓库，定义 SKILL.md 字段、目录结构与渐进式加载要求，写技能前先读它避免踩格式坑。"},
        {repo:"anthropics/claude-plugins-official", stars:49539, tag:"官方",
         desc:"Anthropic 官方维护的插件目录：插件里把技能、命令、子智能体与 MCP 配置打包在一起，适合看「完整能力包」怎么组织。"},
        {repo:"github/awesome-copilot", stars:41986, tag:"官方",
         desc:"GitHub 官方社区合集，收集 Copilot 的 instructions、agents、skills 与各类配置，跨工具参考价值高。"}
      ]
    },
    {
      id: "collections", zh: "技能合集与框架", en: "Collections & Frameworks", color: "#a78bfa",
      items: [
        {repo:"obra/superpowers", stars:335619, tag:"框架",
         desc:"目前最完整的开源技能框架与方法论：把开发流程拆成一串可调用的技能，从需求梳理到收尾都有对应动作。"},
        {repo:"wshobson/agents", stars:43395, tag:"跨工具",
         desc:"跨工具插件目录：同一套 agents / skills / commands 可在 Claude Code、Codex CLI、Cursor、OpenCode 里复用，换工具不用重写。"},
        {repo:"VoltAgent/awesome-claude-code-subagents", stars:27069, tag:"子智能体",
         desc:"100+ 专业子智能体合集，按开发任务分工（前端、后端、测试、审查、文档），适合直接拿来搭多角色工作流。"},
        {repo:"davila7/claude-code-templates", stars:34931, tag:"注册表",
         desc:"组件注册表与 CLI：agents、commands、skills、hooks、MCP 与配置一键安装，适合快速搭一套可用的工作环境。"},
        {repo:"hesreallyhim/awesome-claude-code", stars:59749, tag:"精选",
         desc:"手工挑选的 Claude Code 资源清单，覆盖面广、更新频率高，用来发现新工具和新实践很合适。"},
        {repo:"travisvn/awesome-claude-skills", stars:16054, tag:"精选",
         desc:"精选 Claude Skills 列表，偏实用工作流与轻量工具，适合刚开始建自己技能库的人。"},
        {repo:"tech-leads-club/agent-skills", stars:7257, tag:"安全",
         desc:"经过安全验证的技能注册表，强调权限范围与元数据审查，团队引入第三方技能前可以先在这里做尽调。"}
      ]
    },
    {
      id: "advanced", zh: "进阶实践", en: "Advanced Practice", color: "#fb923c",
      items: [
        {repo:"disler/claude-code-hooks-mastery", stars:4002, tag:"Hooks",
         desc:"Hooks 实战教程：讲清生命周期钩子能做哪些自动化与护栏，是「不靠提醒靠机制」的最短入门路径。"},
        {repo:"affaan-m/claude-swarm", stars:526, tag:"Swarm",
         desc:"多智能体编排实践：任务拆解、角色协调与过程可视化，研究 swarm 模式可以直接读它的实现。"}
      ]
    },
    {
      id: "ui-design", zh: "UI 与前端设计", en: "UI & Frontend Design", color: "#2f6bff",
      items: [
        {repo:"anthropics/skills", path:"tree/main/skills/frontend-design", stars:213543, tag:"视觉方向",
         desc:"官方 frontend-design：写代码前先定配色、字体与版面方向，并逐条避开「米色+衬线+陶土色」「全大写小标签」「千篇一律的卡片」等 AI 模板味。"},
        {repo:"pbakaus/impeccable", stars:133104, tag:"设计精修",
         desc:"把设计总监的经验拆成 24 个可执行指令（audit / critique / typeset / layout / colorize / polish 等），适合对已有界面做针对性诊断与打磨，附排印、色彩、间距与动效参考手册。"},
        {repo:"nextlevelbuilder/ui-ux-pro-max-skill", stars:175868, tag:"设计系统",
         desc:"可检索的设计决策库：80+ UI 风格、192 套配色、74 组字体搭配与 UX 准则，按产品类型输出风格、调色板、字体和交付前无障碍检查清单。"},
        {repo:"Leonxlnx/taste-skill", stars:135059, tag:"反模板化",
         desc:"Taste Skill：用「排版大胆度 / 动效强度 / 信息密度」三个参数控制视觉方向，附带本地无头浏览器多尺寸验收，专治 AI 千篇一律的首屏。"},
        {repo:"vercel-labs/agent-skills", path:"tree/main/skills/web-design-guidelines", stars:36524, tag:"体验审查",
         desc:"Vercel 官方 web-design-guidelines：按 100+ 条 Web Interface Guidelines 审查焦点状态、触控尺寸、表单、无障碍与动效，按文件行号输出可执行清单。"},
        {repo:"emilkowalski/skills", stars:69224, tag:"动效细节",
         desc:"Vercel / Linear 前设计工程师 Emil Kowalski 的动效与交互打磨技能集：缓动曲线、弹簧参数、入场时机，以及「什么时候不该加动画」。"}
      ]
    },
    {
      id: "ecosystem", zh: "生态工具", en: "Ecosystem", color: "#60a5fa",
      items: [
        {repo:"modelcontextprotocol/servers", stars:92700, tag:"MCP",
         desc:"MCP 官方参考服务器集合。技能负责「怎么做事」，MCP 负责「能碰到什么」，两者搭配才是完整的能力边界。"},
        {repo:"openai/codex", stars:137812, tag:"开源",
         desc:"OpenAI 终端编码智能体，Apache-2.0 开源。想研究 agent loop、沙箱执行与审批机制，这是最好的样本之一。"},
        {repo:"anomalyco/opencode", stars:232120, tag:"开源",
         desc:"MIT 协议的开源终端智能体，支持 75+ 模型提供商，适合自托管、二次开发或作为厂商中立的基线工具。"},
        {repo:"block/goose", stars:57493, tag:"开源",
         desc:"Block 开源本地智能体，原生集成 MCP，CLI / 桌面 / API 三种形态，适合把智能体接进自己的工具链。"},
        {repo:"cline/cline", stars:72158, tag:"开源",
         desc:"开源编码智能体（VS Code 扩展 / CLI / SDK），逐步审批是它的核心设计——每一步都可人工确认，事故率低。"}
      ]
    }
  ]
};
