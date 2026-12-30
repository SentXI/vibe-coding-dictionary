/* =========================================================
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
{
      "id": "core",
      "zh": "核心概念",
      "en": "Core Concepts",
      "color": "#5eead4"
    },
{
      "id": "role",
      "zh": "角色与流派",
      "en": "Roles & Schools",
      "color": "#a78bfa"
    },
{
      "id": "ctx",
      "zh": "提示与上下文",
      "en": "Prompting & Context",
      "color": "#60a5fa"
    },
{
      "id": "agent",
      "zh": "智能体与工作流",
      "en": "Agents & Workflow",
      "color": "#f472b6"
    },
{
      "id": "tool",
      "zh": "工具与配置",
      "en": "Tools & Config",
      "color": "#fbbf24"
    },
{
      "id": "motion",
      "zh": "动效与视觉",
      "en": "Motion & Visual",
      "color": "#fb923c"
    },
{
      "id": "fail",
      "zh": "失败模式",
      "en": "Failure Modes",
      "color": "#f87171"
    },
{
      "id": "disc",
      "zh": "工程纪律",
      "en": "Engineering Discipline",
      "color": "#34d399"
    },
{
      "id": "biz",
      "zh": "成本与商业",
      "en": "Cost & Business",
      "color": "#94a3b8"
    }
  ],
  terms: [
{
      "en": "Vibe Coding",
      "zh": "氛围编程 / 感觉编程 / 许愿式编程",
      "cat": "core",
      "pin": 1,
      "def": "用自然语言描述意图，让 AI 智能体生成、修改并运行代码，人只负责方向、验收与反馈，通常不逐行阅读 diff 的开发方式。",
      "note": "Karpathy 2025-02-02 原话：fully give in to the vibes, embrace exponentials, and forget that the code even exists。中文译名至少有五种并行流通，「氛围编程」是百科常用名，「感觉流/许愿式」更贴近原意。"
    },
{
      "en": "Vibe Coder",
      "zh": "氛围程序员",
      "cat": "core",
      "def": "以 vibe coding 方式做产品的人。不一定是科班工程师，设计师、产品经理、创始人和零基础爱好者占了很大比例。",
      "note": "核心能力不是语法记忆，而是把意图说清楚、快速判断好坏、给出结构化反馈。"
    },
{
      "en": "Intent-Driven Development",
      "zh": "意图驱动开发",
      "cat": "core",
      "def": "IBM 用来描述 vibe coding 的说法：人只声明「要什么」和「为什么」，实现细节全部交给模型推理。",
      "note": "与 declarative programming 同源，但把「声明」从代码层抬到了自然语言层。"
    },
{
      "en": "Natural Language Programming",
      "zh": "自然语言编程",
      "cat": "core",
      "def": "用日常语言描述期望行为来产出软件，而不是书写形式化语法。vibe coding 是它在 AI 时代的一种具体实践。",
      "note": "Karpathy 2023 年就说过「英语是最热门的编程语言」，这句被反复引用为前传。"
    },
{
      "en": "Software 3.0",
      "zh": "软件 3.0",
      "cat": "core",
      "def": "Karpathy 提出的三阶段划分：1.0 手写代码，2.0 训练神经网络，3.0 用提示词编程大模型。",
      "note": "在这个框架里，prompt 就是新的源代码，上下文窗口就是新的内存。"
    },
{
      "en": "Prompt-to-Production",
      "zh": "从提示到上线",
      "cat": "core",
      "def": "强调 vibe coding 不止于做出能跑的 demo，而要一路走到可部署、可监控、可维护的生产状态。",
      "note": "这个词常被用来区分「玩具项目」和「真正交付」，是讨论 vibe coding 边界时的关键词。"
    },
{
      "en": "Prototype-First",
      "zh": "原型优先",
      "cat": "core",
      "def": "先把可点击、可演示的版本做出来，再倒推需求和技术方案的开发顺序。",
      "note": "vibe coding 最被认可的正当用途；争议主要集中在把它直接用于生产环境。"
    },
{
      "en": "Weekend Project",
      "zh": "周末项目",
      "cat": "core",
      "def": "Karpathy 自己划定的适用边界——只适合周末随手做的玩具项目，不适合长期维护的复杂系统。",
      "note": "他后来做 Nanochat 时改回手写每一行代码，被广泛解读为对这句话的自我印证。"
    },
{
      "en": "Demo-Driven Development",
      "zh": "演示驱动开发",
      "cat": "core",
      "def": "以「能不能在演示里跑通」为唯一验收标准的开发方式，容易掩盖异常路径和边界条件。",
      "note": "典型症状：主流程丝滑，一输入脏数据就崩。"
    },
{
      "en": "Vibe Shipping",
      "zh": "氛围发布 /  vibe 上线",
      "cat": "core",
      "def": "把还很粗糙的 vibe-coded 原型尽快推给真实用户，用真实反馈替代内部完美主义。",
      "note": "与传统 MVP 的区别：代码主要由智能体写成，发布节奏以「天」而非「月」计。"
    },
{
      "en": "AI-Native",
      "zh": "AI 原生",
      "cat": "core",
      "def": "从设计之初就把模型能力当作核心构件，而不是在既有产品上外挂一个 AI 功能。",
      "note": "对应地，vibe-native 指整个开发流程围绕智能体组织。"
    },
{
      "en": "Human-in-the-Loop",
      "zh": "人在回路",
      "cat": "core",
      "def": "关键节点必须由人确认后才能继续，例如合并前审查、部署前批准。",
      "note": "与 human-on-the-loop（人在环上，只在异常时介入）相对，后者自主性更高。"
    },
{
      "en": "Human-on-the-Loop",
      "zh": "人在环上",
      "cat": "core",
      "def": "人不再逐步骤介入，而是监督整体运行，只在偏离目标或触发护栏时接管。",
      "note": "Ralph Loop、后台智能体等长时任务常用这个模式。"
    },
{
      "en": "No-Code",
      "zh": "无代码",
      "cat": "core",
      "def": "用可视化搭建器产出应用，底层不生成人可读的代码。",
      "note": "与 vibe coding 的关键区别：后者仍然产出真实代码，只是人不直接写。二者经常被混为一谈。"
    },
{
      "en": "Low-Code",
      "zh": "低代码",
      "cat": "core",
      "def": "以拖拽配置为主、少量代码为辅的开发平台，典型如 Power Apps。",
      "note": "历史上低代码平台留下的「不可维护黑盒」正是今天批评 vibe coding 的主要论据之一。"
    },
{
      "en": "Prompt Request",
      "zh": "提示请求（PR 双关）",
      "cat": "core",
      "def": "把传统 Pull Request 换成一段描述意图的 prompt：不审代码，只审意图，让智能体自己验证并重写实现。",
      "note": "来自 agentic engineering 实践者的提法，前提是测试足够密、仓库状态可回滚。"
    },
{
      "en": "Builder",
      "zh": "构建者",
      "cat": "role",
      "def": "不强调工程师身份、以「把东西做出来」为目标的创作者，是 vibe coding 文化里的默认主角。",
      "note": "工具厂商的营销词，用来覆盖 founder / designer / operator 这类非典型开发者。"
    },
{
      "en": "Prompt Engineer",
      "zh": "提示工程师",
      "cat": "role",
      "def": "专门打磨提示词结构、上下文组织与输出约束的岗位。",
      "note": "2023 年的热门头衔，2025 年后逐渐被 context engineer 取代——因为单条 prompt 已不是瓶颈。"
    },
{
      "en": "Context Engineer",
      "zh": "上下文工程师",
      "cat": "role",
      "def": "负责设计模型能看到的全部信息：系统指令、代码检索、长期记忆、工具返回、窗口预算与压缩策略。",
      "note": "业界共识：这是 AI 时代比语法更关键的工程能力。"
    },
{
      "en": "Agent Orchestrator",
      "zh": "智能体编排者",
      "cat": "role",
      "def": "同时调度多个智能体、分配任务、仲裁冲突、审查产出的角色。",
      "note": "从「写代码的人」变成「管一支 AI 团队的技术经理」。"
    },
{
      "en": "Technical Engineering Manager",
      "zh": "技术型工程经理（新解）",
      "cat": "role",
      "def": "agentic engineering 语境下工程师的新定位：不敲语法，负责架构、约束、验收与团队级编排。",
      "note": "来自 AI Spectrum 的概括，强调「仍然需要很强的工程师，只是日常工作变了」。"
    },
{
      "en": "AI Janitor",
      "zh": "AI 代码清洁工",
      "cat": "role",
      "def": "专门清理 AI 生成代码中逻辑混乱、重复实现和安全漏洞的岗位，部分企业已开始设立。",
      "note": "是 vibe coding 外部化成本的直接证据：省下的写码时间，变成了别人的读码时间。"
    },
{
      "en": "Solo Founder",
      "zh": "单人创始人",
      "cat": "role",
      "def": "一个人完成产品、前后端、部署和运营的创业者，把智能体当作虚拟团队。",
      "note": "Y Combinator 2025 冬季批次中，约四分之一团队的代码库几乎全部由 AI 生成。"
    },
{
      "en": "Vibe Studio",
      "zh": "氛围工作室",
      "cat": "role",
      "def": "以 vibe coding 为主要生产方式的小型产品团队，通常 1–5 人，靠极短交付周期竞争。",
      "note": "组织形态上的对应物：人少、工具多、流程轻。"
    },
{
      "en": "Prompt",
      "zh": "提示词",
      "cat": "ctx",
      "def": "给模型的自然语言指令。一个合格的 vibe coding 提示包含三件事：意图（做什么）、约束（照什么风格/接口做）、验收标准（怎么算做完）。",
      "note": "只写意图的提示会让智能体在剩下所有维度上自由发挥，这是返工的主要来源。"
    },
{
      "en": "Prompt Engineering",
      "zh": "提示工程",
      "cat": "ctx",
      "def": "研究如何组织措辞、格式、示例和推理步骤，让模型稳定产出想要结果的技术。",
      "note": "2022–2024 年的核心技能，如今权重下降：现代智能体对粗糙提示更宽容，瓶颈转移到了上下文与验证。"
    },
{
      "en": "Context Engineering",
      "zh": "上下文工程",
      "cat": "ctx",
      "def": "系统化地设计模型能看到的全部信息：系统指令、检索到的代码、历史记忆、工具输出、窗口预算与压缩时机。",
      "note": "2025 年后取代 prompt engineering 成为主流提法。一句话概括：不是给更多信息，而是给更相关的信息。"
    },
{
      "en": "Context Window",
      "zh": "上下文窗口",
      "cat": "ctx",
      "def": "模型单次能「看见」的 token 上限，包括对话、代码、工具返回和系统提示。",
      "note": "窗口越大不等于越好：内容越多，注意力越稀，关键信息越容易被淹没。"
    },
{
      "en": "Context Rot",
      "zh": "上下文腐化 / 上下文衰减",
      "cat": "ctx",
      "def": "会话越长，早期关键约束被稀释、模型开始遗忘或前后矛盾的现象。",
      "note": "典型表现：聊到第 30 轮，它忘了你第 3 轮定的命名规范。对策是主动开新会话或跑 Ralph Loop。"
    },
{
      "en": "Context Collapse",
      "zh": "上下文崩塌",
      "cat": "ctx",
      "def": "上下文逼近上限时，模型对整体结构的把握突然失效，输出质量断崖式下降。",
      "note": "与 context rot 的区别：前者是渐进稀释，后者是临界失效。"
    },
{
      "en": "Context Priming",
      "zh": "上下文预热",
      "cat": "ctx",
      "def": "在正式提问前先喂入项目结构、术语表、代码片段，让模型进入正确的语境。",
      "note": "常见做法：开场先让它读 README 和目录树，再提需求。"
    },
{
      "en": "Compaction",
      "zh": "上下文压缩",
      "cat": "ctx",
      "def": "把长对话重写成更短的摘要以腾出窗口空间，Claude Code 里对应 /compact 命令。",
      "note": "摘要必然丢细节。高风险操作前更推荐 /clear 加一份精简 brief，让「带过去什么」由你决定。"
    },
{
      "en": "Token",
      "zh": "词元",
      "cat": "ctx",
      "def": "模型处理文本的最小单位，英文约 3/4 个单词，中文通常 1 字 ≈ 1–2 token，代码切分方式又不同。",
      "note": "token 同时决定窗口上限和账单金额，是理解 AI 成本的第一课。"
    },
{
      "en": "Token Budget",
      "zh": "词元预算",
      "cat": "ctx",
      "def": "为一次任务预先分配的 token 额度，包含读文件、推理、生成和工具返回的全部消耗。",
      "note": "预算意识是长任务不失控的前提：先规划再执行，比边聊边改省得多。"
    },
{
      "en": "System Prompt",
      "zh": "系统提示词",
      "cat": "ctx",
      "def": "用户在对话开始前看不到的那层指令，用来设定角色、行为边界和输出格式。",
      "note": "同一个模型在不同工具里「性格」不同，多半是系统提示词的差异。"
    },
{
      "en": "Zero-Shot",
      "zh": "零样本",
      "cat": "ctx",
      "def": "不给任何示例，直接下达指令。最简单，适合定义清晰的小任务。",
      "note": "代码生成里最常见的默认模式，也是「一次成型」幻觉的温床。"
    },
{
      "en": "One-Shot",
      "zh": "单样本",
      "cat": "ctx",
      "def": "给一个示范样例再让模型照做，用于锁定格式或风格。",
      "note": "轻量版 few-shot，成本与效果之间性价比较高。"
    },
{
      "en": "Few-Shot",
      "zh": "少样本",
      "cat": "ctx",
      "def": "给两到五个输入输出样例，让模型归纳模式。对统一代码风格、统一测试写法特别有效。",
      "note": "示例质量比数量重要，三个好例子胜过十个随手抄的。"
    },
{
      "en": "Chain of Thought",
      "zh": "思维链",
      "cat": "ctx",
      "def": "要求模型先分步推理再给结论，显著提升复杂逻辑与多约束任务的正确率。",
      "note": "缩写 CoT。现代推理模型已把这一步内化，显式要求反而可能多余。"
    },
{
      "en": "Role Prompting",
      "zh": "角色提示",
      "cat": "ctx",
      "def": "让模型扮演某个专家身份，例如「你是一名资深 React 工程师」，以塑造输出的关注点与口吻。",
      "note": "对风格影响明显，对事实正确性影响有限，别指望靠角色设定消除幻觉。"
    },
{
      "en": "Constraint-Based Prompting",
      "zh": "约束式提示",
      "cat": "ctx",
      "def": "把要求写成硬性条款：不许新增依赖、必须复用某组件、错误必须显式抛出。",
      "note": "约束越可验证，智能体越不容易跑偏；「看起来现代一点」这类软约束几乎无法验收。"
    },
{
      "en": "Spec-First",
      "zh": "规格先行",
      "cat": "ctx",
      "def": "动手写代码前先写一份短规格：目标、边界、接口、验收标准，用规格约束生成。",
      "note": "成本很低（几百字），却能砍掉大量来回返工，是 vibe coding 与工程化的接缝。"
    },
{
      "en": "Specification by Example",
      "zh": "示例即规格",
      "cat": "ctx",
      "def": "用一个具体样例代替抽象描述来表达需求，例如「照这张截图做」而不是「做得现代一点」。",
      "note": "在视觉与交互上尤其有效——截图本身就是可执行的验收标准。"
    },
{
      "en": "Anchor Prompt",
      "zh": "锚定提示",
      "cat": "ctx",
      "def": "一组在多轮变体中反复复用的基础提示，用来保持语气、约束和技术栈一致。",
      "note": "相当于给会话装一个「不许漂移」的基线。"
    },
{
      "en": "Prompt Pack",
      "zh": "提示词包",
      "cat": "ctx",
      "def": "围绕某个具体产出（如落地页、单元测试、代码审查）打包好的一组提示词。",
      "note": "社区流行的分发形态，质量参差，建议当作起点而非答案。"
    },
{
      "en": "Prompt Chaining",
      "zh": "提示链",
      "cat": "ctx",
      "def": "把复杂任务拆成多步，上一步的输出作为下一步的输入，逐步收敛。",
      "note": "比一次性巨型提示更可控，也更容易定位是哪一步出错。"
    },
{
      "en": "Prompt Debt",
      "zh": "提示债务",
      "cat": "ctx",
      "def": "靠不断往提示里打补丁来修 bug，导致提示越来越长、越来越互相矛盾、最终没人敢改。",
      "note": "技术债务在提示层的镜像。解法是把规则外移到规格、测试和 hooks，而不是继续加句子。"
    },
{
      "en": "Prompt Injection",
      "zh": "提示注入",
      "cat": "ctx",
      "def": "把恶意指令藏在网页、文档或代码注释里，诱导智能体执行非预期操作。",
      "note": "智能体越自主、权限越大，注入的风险越高。这是 vibe coding 上生产前的必查项。"
    },
{
      "en": "Acceptance Criteria",
      "zh": "验收标准",
      "cat": "ctx",
      "def": "判定任务完成的客观条件，最好可自动检验，例如「所有测试通过且首页在 375px 下不横向滚动」。",
      "note": "写不出验收标准，通常说明需求本身还没想清楚。"
    },
{
      "en": "Grounding",
      "zh": "事实锚定 / 接地",
      "cat": "ctx",
      "def": "把模型输出绑定到可信来源：真实文档、真实接口、真实数据，而不是让它自由发挥。",
      "note": "最有效的防幻觉手段，比任何「请不要编造」的叮嘱都管用。"
    },
{
      "en": "RAG",
      "zh": "检索增强生成",
      "cat": "ctx",
      "def": "先从知识库检索相关片段，再把片段塞进上下文让模型基于它回答。",
      "note": "全称 Retrieval-Augmented Generation。多数 AI 编程工具用它自动带出仓库里的相关代码。"
    },
{
      "en": "Embedding",
      "zh": "向量嵌入",
      "cat": "ctx",
      "def": "把文本或代码映射成数值向量，使语义相近的内容在向量空间里距离更近。",
      "note": "语义搜索、代码检索、记忆系统的底层机制，日常不直接接触但处处在用。"
    },
{
      "en": "Temperature",
      "zh": "温度",
      "cat": "ctx",
      "def": "控制输出随机性的参数。低温（0–0.3）稳定可预测，适合代码；高温（0.7–1.0）发散，适合头脑风暴。",
      "note": "写代码时调高温度换「创意」，通常只会换来更多不存在的 API。"
    },
{
      "en": "Hallucination",
      "zh": "幻觉",
      "cat": "ctx",
      "def": "模型生成看起来合理但事实错误的内容，例如不存在的库、编造的接口、语法正确但逻辑错误的代码。",
      "note": "这是「必须有人审查」的根本理由，也是 vibe coding 在生产环境翻车的第一元凶。"
    },
{
      "en": "Guardrails",
      "zh": "护栏",
      "cat": "ctx",
      "def": "对模型行为设置的硬性限制：禁止改某些文件、禁止执行危险命令、输出必须过 schema 校验。",
      "note": "提示是提醒，护栏是安全带。两者不能互相替代。"
    },
{
      "en": "Eval",
      "zh": "评测",
      "cat": "ctx",
      "def": "用一组固定任务和判定标准衡量模型或提示的实际表现，而不是凭感觉判断好不好用。",
      "note": "从「感觉对了」到「跑分涨了」，是个人玩具与工程体系的分水岭。"
    },
{
      "en": "Agent",
      "zh": "智能体",
      "cat": "agent",
      "def": "能自主执行多步动作的系统：读文件、跑命令、改代码、看报错、再改，直到达成目标。",
      "note": "与聊天助手的本质差别是有工具和循环，而不只是会生成文本。"
    },
{
      "en": "Agentic Coding",
      "zh": "智能体式编程",
      "cat": "agent",
      "def": "由智能体在循环中完成读码、改码、运行、验证的开发模式，人只在关键节点介入。",
      "note": "比 vibe coding 更强调闭环与验证，是后者的工程化版本。"
    },
{
      "en": "Agentic Engineering",
      "zh": "智能体工程",
      "cat": "agent",
      "def": "把智能体当作需要架构指导、测试约束和流程编排的执行单元来管理，而不是许愿机。",
      "note": "2025 年 Karpathy 用它区分「许愿式」与「有工程纪律」的智能体协作；2026 年这一提法成为主流叙事：人的时间从写代码转向定义目标、设约束、审结果，工具侧则用 skills、hooks、子智能体把纪律固化成基础设施。"
    },
{
      "en": "Agentic Loop",
      "zh": "智能体循环",
      "cat": "agent",
      "def": "智能体的基本运行单元：观察环境 → 决策 → 调用工具 → 获取结果 → 再决策，直到任务完成或触发终止条件。",
      "note": "循环的终止条件设计得好不好，直接决定它是自己解决问题还是自己制造问题。"
    },
{
      "en": "Agent Mode",
      "zh": "智能体模式",
      "cat": "agent",
      "def": "工具里允许 AI 直接读写文件、执行命令的操作模式，区别于只读问答的 Ask 模式。",
      "note": "Cursor、Windsurf 等工具的通用命名，权限越大越需要 hooks 和沙箱兜底。"
    },
{
      "en": "Plan Mode",
      "zh": "计划模式",
      "cat": "agent",
      "def": "先让智能体产出实施计划并等待批准，批准后才动代码。",
      "note": "改一份错计划的成本，远低于改一堆错代码。这是投入产出比最高的一个习惯。"
    },
{
      "en": "Subagent",
      "zh": "子智能体",
      "cat": "agent",
      "def": "由主智能体派生、在独立上下文里处理单一子任务的实例，只把结果回传。",
      "note": "作用是隔离噪音：让探索、审查这类脏活不污染主会话的上下文。"
    },
{
      "en": "Multi-Agent System",
      "zh": "多智能体系统",
      "cat": "agent",
      "def": "多个各有分工的智能体协作完成复杂任务，例如分析师、架构师、测试员各司其职。",
      "note": "常见误区是为了显得高级而堆智能体，结果协调成本超过收益。"
    },
{
      "en": "Agent Orchestration",
      "zh": "智能体编排",
      "cat": "agent",
      "def": "定义多个智能体的分工、依赖、消息传递与冲突仲裁的组织工作。",
      "note": "编排过度是典型反模式：管理层比干活的多，产出反而下降。"
    },
{
      "en": "Tool Use",
      "zh": "工具调用",
      "cat": "agent",
      "def": "模型按结构化格式请求外部函数或服务，并把返回结果纳入后续推理。",
      "note": "也叫 function calling，是智能体能「做事」而不只是「说话」的基础设施。"
    },
{
      "en": "Code Interpreter",
      "zh": "代码解释器",
      "cat": "agent",
      "def": "在沙箱里真正执行代码并读取运行结果的能力，让模型可以自我验证而不是空想。",
      "note": "有执行反馈的智能体，正确率显著高于纯文本推演的智能体。"
    },
{
      "en": "Skill",
      "zh": "技能",
      "cat": "agent",
      "def": "按需加载的知识包：一段说明加可选的脚本和模板，只在与当前任务匹配时才进入上下文。",
      "note": "解决「规则文件越写越长、模型越读越忽略」的问题，本质是上下文的懒加载。"
    },
{
      "en": "Hook",
      "zh": "钩子",
      "cat": "agent",
      "def": "绑定在智能体生命周期事件上的自动命令，例如每次改文件后跑 lint、每次提交前跑测试。",
      "note": "钩子是确定性控制，能强制执行模型可能忽略的规则；这是「把智能体放上轨道」的关键手段。"
    },
{
      "en": "Slash Command",
      "zh": "斜杠命令",
      "cat": "agent",
      "def": "以 / 开头的可复用指令模板，一键把预设上下文注入当前会话。",
      "note": "本质是被固化的最佳实践，团队可以把常用流程沉淀成命令而不是口口相传。"
    },
{
      "en": "Ralph Loop",
      "zh": "拉尔夫循环",
      "cat": "agent",
      "def": "用外层脚本反复重启智能体，每次只喂规格、当前代码和测试结果，跑完一个任务就重置上下文。",
      "note": "得名于《辛普森一家》的 Ralph Wiggum。核心思路：状态存在文件系统和 Git 里，不存在模型易失的记忆里。"
    },
{
      "en": "Vibe Loop",
      "zh": "氛围循环",
      "cat": "agent",
      "def": "Prompt → Generate → Review → Refine → Repeat 的迭代框架，vibe coding 的基本节奏。",
      "note": "循环快慢取决于反馈质量：给结构化清单就快，说「感觉不对」就慢。"
    },
{
      "en": "Feedback Loop",
      "zh": "反馈回路",
      "cat": "agent",
      "def": "提示 → 产出 → 人工审查 → 下一条提示的闭环。回路越紧，迭代越快。",
      "note": "实践中最耗时的不是生成，而是把「哪里不对」写成智能体能执行的话。"
    },
{
      "en": "Inner Loop / Outer Loop",
      "zh": "内循环 / 外循环",
      "cat": "agent",
      "def": "内循环是单个任务的生成—验证—修复；外循环是需求—规划—交付—复盘的整条链路。",
      "note": "工具优化内循环，工程纪律优化外循环。只优化前者会陷入「做得很快但做错方向」。"
    },
{
      "en": "Harness Engineering",
      "zh": "工装工程 / 执行框架工程",
      "cat": "agent",
      "def": "为智能体搭建可运行、可验证、可回归的执行环境，包括沙箱、测试、日志与回滚机制。",
      "note": "OpenAI 提法。观点：模型能力之外，决定产出质量的是它脚下的那套工装。"
    },
{
      "en": "Sandbox",
      "zh": "沙箱",
      "cat": "agent",
      "def": "隔离的执行环境，限制智能体能访问的文件、网络和命令，防止误伤真实系统。",
      "note": "让智能体自由跑代码的前提，是先给它一个砸不坏的房间。"
    },
{
      "en": "Handoff",
      "zh": "交接",
      "cat": "agent",
      "def": "把任务从一个会话、智能体或人传递给另一个时，同步必要的状态与上下文。",
      "note": "交接文档写得好不好，决定接手的智能体是继续干活还是从零猜。"
    },
{
      "en": "Checkpoint",
      "zh": "检查点",
      "cat": "agent",
      "def": "在关键节点保存可回滚的状态（提交、快照、分支），让失败可以低成本重来。",
      "note": "vibe coding 的安全网不是「模型不会错」，而是「错了能退回去」。"
    },
{
      "en": "Parallel Agents",
      "zh": "并行智能体",
      "cat": "agent",
      "def": "多个智能体在不同分支或工作树上同时处理互不冲突的任务，最后合并。",
      "note": "提升吞吐的关键，前提是任务切分干净、文件不重叠，否则合并冲突会吃掉全部收益。"
    },
{
      "en": "Worktree",
      "zh": "工作树",
      "cat": "agent",
      "def": "Git 的机制，允许同一仓库在不同目录检出不同分支，常用来给并行智能体各发一个独立工作区。",
      "note": "Claude Code、Cursor 的并行代理模式都依赖它做物理隔离。"
    },
{
      "en": "IDE",
      "zh": "集成开发环境",
      "cat": "tool",
      "def": "集编辑、调试、构建于一体的桌面软件。AI 时代的 IDE 已从「编辑器」变成「智能体指挥台」。",
      "note": "VS Code、Cursor、Zed、JetBrains 系列是主流选择。"
    },
{
      "en": "CLI Agent",
      "zh": "命令行智能体",
      "cat": "tool",
      "def": "在终端里运行的编码智能体，能读仓库、执行命令、提交代码，例如 Claude Code、Aider、Codex CLI。",
      "note": "优势是可脚本化、可进 CI、可与其他 Unix 工具组合；界面朴素但上限高。"
    },
{
      "en": "Code Completion",
      "zh": "代码补全",
      "cat": "tool",
      "def": "根据当前光标位置预测后续字符、行或整块代码，最基础也最成熟的 AI 编程形态。",
      "note": "GitHub Copilot 普及了这种交互，但它不构成 vibe coding——人仍然是作者。"
    },
{
      "en": "Composer",
      "zh": "组合器（多文件编辑模式）",
      "cat": "tool",
      "def": "在一个请求里同时创建和修改多个文件的智能体模式，Karpathy 最初就是用 Cursor Composer 演示的。",
      "note": "注意：Cursor 后来把 Composer 也用作自研模型的名称，语境不同含义不同。"
    },
{
      "en": "Agentic IDE",
      "zh": "智能体 IDE",
      "cat": "tool",
      "def": "原生把智能体作为一等公民的编辑器，支持多文件改写、终端执行、并行代理与云端任务。",
      "note": "代表：Cursor、Windsurf（后更名 Devin Desktop）、Zed。"
    },
{
      "en": "AGENTS.md",
      "zh": "智能体说明文件",
      "cat": "tool",
      "def": "放在仓库根目录的纯 Markdown 文件，写明构建命令、测试方式、代码规范与禁忌，供各类智能体读取。",
      "note": "开放格式，Cursor、Codex、Copilot 原生支持；Claude Code 读的是 CLAUDE.md。"
    },
{
      "en": "CLAUDE.md",
      "zh": "Claude 项目记忆文件",
      "cat": "tool",
      "def": "Claude Code 每次会话自动加载的项目说明，层级为全局 → 项目 → 子目录规则。",
      "note": "经验值：超过 200 行后模型会开始忽略部分内容，应拆分到 .claude/rules/ 按路径懒加载。"
    },
{
      "en": "Rules File",
      "zh": "规则文件",
      "cat": "tool",
      "def": "工具专属的持久化约束文件，例如 .cursor/rules/*.mdc，支持按文件路径或模式条件触发。",
      "note": "与 AGENTS.md 的区别：前者面向单一工具，后者是跨工具的公共契约。别把同一套规则抄两遍，会漂移。"
    },
{
      "en": "Scaffolding",
      "zh": "脚手架生成",
      "cat": "tool",
      "def": "让 AI 一次性搭出目录结构、配置文件、依赖和样板代码，是投入产出比最高的用法之一。",
      "note": "省下的常常不是写代码时间，而是查文档和配环境的时间。"
    },
{
      "en": "Boilerplate",
      "zh": "样板代码",
      "cat": "tool",
      "def": "项目必需但与业务逻辑无关的重复代码，如路由注册、鉴权中间件、Dockerfile。",
      "note": "AI 最擅长也最不该由人来做的一类工作。"
    },
{
      "en": "Greenfield",
      "zh": "绿地项目",
      "cat": "tool",
      "def": "从零开始、没有历史包袱的新项目，是 vibe coding 最舒服的场景。",
      "note": "对照 brownfield：接手存量代码库时，模型需要先理解既有约定，难度陡增。"
    },
{
      "en": "Brownfield",
      "zh": "棕地项目",
      "cat": "tool",
      "def": "已有大量存量代码和历史决策的项目。智能体在这里最大的风险不是写错，而是破坏既有约定。",
      "note": "棕地场景下，先让它读代码、写计划、再小步改，比直接下需求安全得多。"
    },
{
      "en": "Diff",
      "zh": "差异 / 变更集",
      "cat": "tool",
      "def": "代码修改前后的逐行对比。会不会读 diff，是区分「玩票」和「负责」的分水岭。",
      "note": "不读 diff 的代价不会立刻显现，而是在三个月后的某次线上故障里一次性结算。"
    },
{
      "en": "Commit",
      "zh": "提交",
      "cat": "tool",
      "def": "把一组变更固化进版本历史。vibe coding 里高频小提交是最便宜的保险。",
      "note": "每次智能体改完就提交，出问题可以直接回滚到上一个好状态。"
    },
{
      "en": "Vibe Check",
      "zh": "氛围检查",
      "cat": "tool",
      "def": "口语：跑起来看一眼、感受一下对不对，而不是系统性验证。",
      "note": "作为初步筛查可以，作为唯一验收手段就是事故预备式。"
    },
{
      "en": "Vibe Lock",
      "zh": "氛围锁定",
      "cat": "tool",
      "def": "把某一版效果确定下来，冻结相关文件或提示，避免后续迭代把它改回去。",
      "note": "本质是给「这个别动」加一道显式约束，因为模型的默认倾向是到处优化。"
    },
{
      "en": "Model Router",
      "zh": "模型路由",
      "cat": "tool",
      "def": "工具内部按请求复杂度自动选择不同模型的机制，在能力、速度、成本之间取平衡。",
      "note": "很多产品的 Auto 模式就是路由；复杂重构手动切强模型往往更划算。"
    },
{
      "en": "Model Switching",
      "zh": "模型切换",
      "cat": "tool",
      "def": "同一会话中按任务类型更换底层模型，例如用推理型模型做架构、用快速模型做样板。",
      "note": "副作用是风格与习惯不一致，需要在规则文件里固定约定。"
    },
{
      "en": "Local Model",
      "zh": "本地模型",
      "cat": "tool",
      "def": "跑在自己机器上的模型，数据不出本地，适合涉密或离线场景。",
      "note": "代价是能力通常落后云端旗舰一截，复杂任务仍需联网模型。"
    },
{
      "en": "Open Weight",
      "zh": "开放权重模型",
      "cat": "tool",
      "def": "权重可下载、可自行部署和微调的模型，与只能通过 API 调用的闭源模型相对。",
      "note": "Llama、Qwen、DeepSeek 系列是常见选择。"
    },
{
      "en": "Fine-Tuning",
      "zh": "微调",
      "cat": "tool",
      "def": "在基础模型上用自己的数据继续训练，以适配特定领域或代码风格。",
      "note": "多数 vibe coder 用不到——先把提示、上下文和检索做好，收益更大。"
    },
{
      "en": "Inference",
      "zh": "推理",
      "cat": "tool",
      "def": "模型根据输入生成输出的计算过程。每次对话、每次补全都是一次推理，都要花钱和时间。",
      "note": "推理成本与上下文长度正相关，长会话变贵是物理规律不是产品设计。"
    },
{
      "en": "Multimodal",
      "zh": "多模态",
      "cat": "tool",
      "def": "模型可同时理解文本、图片、音频、视频。设计稿转代码、截图报错都依赖它。",
      "note": "「截图即需求」能成立，前提就是多模态能力足够好。"
    },
{
      "en": "Speech-to-Text",
      "zh": "语音转文字",
      "cat": "tool",
      "def": "把口述内容转成提示词。Karpathy 用 SuperWhisper 对着 Composer 说话，才有了「几乎不碰键盘」的原始场景。",
      "note": "口述比打字更接近「描述意图」的自然状态，是 vibe coding 体验的重要一环。"
    },
{
      "en": "Streaming",
      "zh": "流式输出",
      "cat": "tool",
      "def": "模型边生成边返回，而不是憋完整段再一次性给出。",
      "note": "体验差异巨大：等待 30 秒出结果和看着代码逐行长出来，是两种心理感受。"
    },
{
      "en": "Micro-interaction",
      "zh": "微交互",
      "cat": "motion",
      "def": "按钮按下、开关滑动、点赞跳动这类几十毫秒的小反馈，不承担信息传达，只负责「手感」。",
      "note": "对 AI 说：Add a press-down effect — scale to 0.97 on click, spring back in 150ms."
    },
{
      "en": "Transition",
      "zh": "过渡",
      "cat": "motion",
      "def": "两个状态之间的平滑变化，由 CSS transition 描述「哪个属性、多久、怎么缓动」。",
      "note": "与 animation 的区别：transition 需要状态改变才触发，animation 可以自动播放。描述动效时这两个词经常被混用，说清楚能少返工一轮。"
    },
{
      "en": "Keyframe Animation",
      "zh": "关键帧动画",
      "cat": "motion",
      "def": "定义 0% 到 100% 多个时间点的状态，由浏览器在中间插值，适合多段、循环的复杂动作。",
      "note": "对 AI 说：Use a @keyframes animation, not a transition — it needs to loop."
    },
{
      "en": "Easing",
      "zh": "缓动",
      "cat": "motion",
      "def": "控制速度曲线的参数。linear 匀速、ease-out 先快后慢（入场首选）、ease-in 先慢后快（退场首选）、ease-in-out 两头慢。",
      "note": "同一段动画换个缓动，观感能从「廉价」变「高级」。这是投入产出比最高的一个描述词。"
    },
{
      "en": "Cubic Bezier",
      "zh": "三次贝塞尔曲线",
      "cat": "motion",
      "def": "自定义缓动的标准写法，形如 cubic-bezier(0.16, 1, 0.3, 1)，四个数决定曲线的松紧。",
      "note": "括号里那串数字就是「高级感」的来源。记不住就描述感受：a soft ease-out with a slight overshoot。"
    },
{
      "en": "Spring Animation",
      "zh": "弹簧动画",
      "cat": "motion",
      "def": "用物理弹簧模型而非固定时长描述运动，参数是刚度、阻尼、质量，天然带一点回弹。",
      "note": "对 AI 说：Use a spring animation with low bounce — it should settle quickly, no wobble."
    },
{
      "en": "Duration",
      "zh": "时长",
      "cat": "motion",
      "def": "一次动画从开始到结束的时间。经验值：微交互 100–200ms，入场 300–500ms，页面转场 400–600ms。",
      "note": "超过 800ms 的入场动画会让人觉得卡。宁可短一点，也不要让用户等。"
    },
{
      "en": "Delay",
      "zh": "延迟",
      "cat": "motion",
      "def": "动画开始前的等待时间，常用来做依次入场或卡点。",
      "note": "对 AI 说：Add a 120ms delay before the modal appears, so the click feels acknowledged."
    },
{
      "en": "Stagger",
      "zh": "错峰 / 依次入场",
      "cat": "motion",
      "def": "一组元素不是同时出现，而是按固定间隔逐个进入，形成波浪感。",
      "note": "对 AI 说：Stagger the cards by 80ms each, capped at 400ms total."
    },
{
      "en": "Trigger",
      "zh": "触发方式",
      "cat": "motion",
      "def": "动画何时开始：页面加载、进入视口、悬停、点击、滚动进度。",
      "note": "描述动效时必须说清触发条件，否则 AI 常默认成 on load，一进页面就全部播完。"
    },
{
      "en": "Scroll-triggered",
      "zh": "滚动触发",
      "cat": "motion",
      "def": "元素进入视口时才播放动画，通常配合 IntersectionObserver 实现。",
      "note": "对 AI 说：Trigger the animation when the section enters the viewport, not on page load."
    },
{
      "en": "Scroll-driven",
      "zh": "滚动驱动",
      "cat": "motion",
      "def": "动画进度直接绑定滚动位置，滚多少走多少，可以反向回放。",
      "note": "与 scroll-triggered 的区别：前者是「滚到就播一次」，后者是「滚动条就是时间轴」。"
    },
{
      "en": "Parallax",
      "zh": "视差",
      "cat": "motion",
      "def": "前后景以不同速度移动，制造纵深。常用于首屏大图和长页面。",
      "note": "对 AI 说：Add subtle parallax to the hero image — background moves at 0.5x scroll speed."
    },
{
      "en": "Reveal on Scroll",
      "zh": "滚动显现",
      "cat": "motion",
      "def": "内容随滚动逐步浮现，是作品集和落地页最常见的入场方式。",
      "note": "注意首屏内容不要用，用户第一眼会看到空白。"
    },
{
      "en": "Transform",
      "zh": "变换",
      "cat": "motion",
      "def": "位移、缩放、旋转、倾斜的统一属性，由 GPU 加速，是性能最好的动画方式。",
      "note": "动效卡顿的第一排查点：改 width/height/top 会触发重排，改 transform/opacity 不会。"
    },
{
      "en": "Opacity",
      "zh": "不透明度",
      "cat": "motion",
      "def": "0 到 1 的透明程度，与 transform 一样属于合成层属性，动画开销极低。",
      "note": "淡入淡出的本质就是 opacity 从 0 到 1，几乎所有入场效果的底子。"
    },
{
      "en": "Jank",
      "zh": "卡顿 / 掉帧",
      "cat": "motion",
      "def": "动画不流畅、画面撕裂或跳帧，通常因为触发重排、主线程被占或元素过多。",
      "note": "对 AI 说：The animation janks on mobile — move it to transform/opacity and add will-change."
    },
{
      "en": "Reduced Motion",
      "zh": "减弱动效偏好",
      "cat": "motion",
      "def": "尊重系统的「减少动态效果」设置，为前庭功能敏感用户关闭或简化动画。",
      "note": "对 AI 说：Wrap the animation in a prefers-reduced-motion media query and disable it when set. 这句话能直接体现专业度。"
    },
{
      "en": "Fade In",
      "zh": "淡入",
      "cat": "motion",
      "def": "从完全透明渐变到可见，最基础也最不容易出错的入场效果。",
      "note": "对 AI 说：Fade in each section as it scrolls into view, 400ms ease-out."
    },
{
      "en": "Fade In Up",
      "zh": "上浮淡入",
      "cat": "motion",
      "def": "一边淡入一边从下方平移上来，一般 16–32px，是当代网页最主流的入场方式。",
      "note": "对 AI 说：Cards fade in and slide up 24px on scroll, staggered by 80ms. 一句话就能复刻大半落地页。"
    },
{
      "en": "Slide In",
      "zh": "滑入",
      "cat": "motion",
      "def": "从左右上下某一侧移入视野，方向要与内容的层级关系一致。",
      "note": "侧边栏从左侧进、通知面板从右侧进，方向错了会让人困惑。"
    },
{
      "en": "Scale In",
      "zh": "缩放进入",
      "cat": "motion",
      "def": "从略小的尺寸放大到正常大小，常配 95% 起步，适合弹窗、卡片、图片放大预览。",
      "note": "对 AI 说：Scale the modal from 95% to 100% while fading in, 200ms ease-out."
    },
{
      "en": "Bounce",
      "zh": "弹跳",
      "cat": "motion",
      "def": "上下反复弹动，用于引导向下滚动或强调可点击。",
      "note": "别用在正文元素上，频率一高就变成噪音。"
    },
{
      "en": "Pulse / Ping",
      "zh": "脉冲",
      "cat": "motion",
      "def": "有节奏地放大缩小或向外扩散光圈，用于提示「这里需要注意」。",
      "note": "对 AI 说：Add a pulsing ping ring to the notification badge, 1.5s infinite."
    },
{
      "en": "Shake / Wiggle",
      "zh": "抖动",
      "cat": "motion",
      "def": "短促左右晃动，几乎专用于表单校验失败或错误提示。",
      "note": "对 AI 说：Shake the input horizontally 3 times, 40px amplitude, on validation error."
    },
{
      "en": "Float",
      "zh": "漂浮",
      "cat": "motion",
      "def": "元素缓慢上下浮动，营造轻盈感，常用于插画、空状态和首屏装饰。",
      "note": "对 AI 说：Make the illustration float up and down 8px, 4s ease-in-out infinite."
    },
{
      "en": "Spin / Rotate",
      "zh": "旋转",
      "cat": "motion",
      "def": "绕中心点转动。加载指示器、刷新按钮、装饰图形都用它。",
      "note": "对 AI 说：Spin the loader continuously at 1s per revolution, linear."
    },
{
      "en": "Flip",
      "zh": "翻转",
      "cat": "motion",
      "def": "沿 X 或 Y 轴做 180 度翻转，用于卡片翻面、切换视图。",
      "note": "必须配 perspective，否则看起来是「压扁」而不是「翻转」。"
    },
{
      "en": "Shimmer",
      "zh": "微光扫过",
      "cat": "motion",
      "def": "一道高光从左到右扫过占位块，是骨架屏的标配。",
      "note": "对 AI 说：Add a shimmer sweep across the skeleton cards, 1.6s linear infinite."
    },
{
      "en": "Skeleton Screen",
      "zh": "骨架屏",
      "cat": "motion",
      "def": "加载时先显示内容结构的灰色占位块，等数据到了再替换，减少白屏焦虑。",
      "note": "比转圈 loading 更能稳定布局，也更能减少感知等待时间。"
    },
{
      "en": "Typewriter",
      "zh": "打字机",
      "cat": "motion",
      "def": "文字逐字出现，模拟打字。适合终端风、AI 回复流式输出的视觉表现。",
      "note": "速度经验值：每秒 4–8 个字。太快像闪烁，太慢让人想跳过。"
    },
{
      "en": "Blur In",
      "zh": "模糊入场",
      "cat": "motion",
      "def": "从模糊渐变到清晰，常与淡入叠加，营造「聚焦」的观感。",
      "note": "对 AI 说：Blur in from 8px with opacity 0 to 1, 500ms ease-out."
    },
{
      "en": "Morph",
      "zh": "形变",
      "cat": "motion",
      "def": "一个形状平滑变成另一个形状，如汉堡菜单变叉号、圆形按钮变输入框。",
      "note": "实现成本高，AI 常给出看起来对但中途会跳变的方案，务必逐帧检查。"
    },
{
      "en": "Marquee",
      "zh": "跑马灯",
      "cat": "motion",
      "def": "内容无缝循环横向滚动，用于 logo 墙、公告条、标签流。",
      "note": "对 AI 说：Create an infinite marquee that pauses on hover, duplicated content for seamless loop."
    },
{
      "en": "Draw",
      "zh": "描边绘制",
      "cat": "motion",
      "def": "让线条沿路径逐步画出来，基于 SVG 的 stroke-dasharray 动画。",
      "note": "对 AI 说：Animate the SVG path with stroke-dashoffset so it draws itself on scroll."
    },
{
      "en": "Confetti",
      "zh": "撒花",
      "cat": "motion",
      "def": "成功提交、完成任务时喷洒的粒子效果，纯情绪价值。",
      "note": "对 AI 说：Fire a short confetti burst on successful submit, under 1.5s, then clean up the canvas."
    },
{
      "en": "Hover Lift",
      "zh": "悬停抬升",
      "cat": "motion",
      "def": "鼠标悬停时元素轻微上移并加深阴影，暗示「可以点」。",
      "note": "对 AI 说：On hover, lift the card 4px and add a soft shadow, 200ms ease-out. 卡片列表的万能句式。"
    },
{
      "en": "Magnetic Button",
      "zh": "磁吸按钮",
      "cat": "motion",
      "def": "按钮会朝鼠标方向轻微偏移，制造被吸引的手感，常见于创意型站点。",
      "note": "对 AI 说：Make the CTA magnetic — translate toward the cursor within a 20px radius."
    },
{
      "en": "Page Transition",
      "zh": "页面转场",
      "cat": "motion",
      "def": "路由切换时的过渡效果，如淡出淡入、共享元素位移。",
      "note": "做不好会明显拖慢体感。默认建议：短、轻、不阻塞内容出现。"
    },
{
      "en": "Subtle",
      "zh": "克制的",
      "cat": "motion",
      "def": "描述动效风格：幅度小、时间短、不抢内容。这是最该默认使用的形容词。",
      "note": "对 AI 说：Keep it subtle — small movement, fast, never distracting from the content."
    },
{
      "en": "Snappy",
      "zh": "干脆的",
      "cat": "motion",
      "def": "描述动效风格：快起快收、几乎无回弹，适合工具类界面。",
      "note": "对 AI 说：Make it snappy — 120ms, ease-out, no bounce."
    },
{
      "en": "Playful",
      "zh": "俏皮的",
      "cat": "motion",
      "def": "描述动效风格：带弹性、轻微过冲、有性格，适合消费级产品和儿童向界面。",
      "note": "对 AI 说：Make it playful — spring with slight overshoot, 300ms."
    },
{
      "en": "AI Slop",
      "zh": "AI 泔水 / 电子垃圾",
      "cat": "fail",
      "def": "语法正确、结构看着合理，但实际不解决问题、充满冗余与错误的 AI 生成内容。",
      "note": "原指低质 AI 文案，后来扩展到代码：看起来完成了，一测全是坑。"
    },
{
      "en": "Vibe Slop",
      "zh": "氛围垃圾",
      "cat": "fail",
      "def": "只靠提示快速生成、跳过设计理解测试与维护，最终产出一堆能跑但没人敢改的代码。",
      "note": "2026 年开发者社区的高频词，专门描述 vibe coding 的负外部性。"
    },
{
      "en": "Slop Town",
      "zh": "垃圾镇",
      "cat": "fail",
      "def": "戏称代码库已经烂到「一进去就出不来」的状态，全是互相矛盾的 AI 补丁。",
      "note": "常与「推倒重写」的冲动一起出现，而重写往往又是下一轮 slop 的开始。"
    },
{
      "en": "Works on My Machine",
      "zh": "我这儿能跑",
      "cat": "fail",
      "def": "经典托词。在 vibe coding 语境下升级为「演示环境能跑」，但一换数据、一上并发就崩。",
      "note": "根因通常是环境差异与未处理的边界条件，而 AI 从不主动考虑你的生产环境。"
    },
{
      "en": "Spaghetti Code",
      "zh": "意大利面代码",
      "cat": "fail",
      "def": "控制流纠缠、耦合严重、牵一发动全身的代码结构。",
      "note": "AI 在缺乏架构约束时会持续追加局部补丁，天然倾向于产出这种结构。"
    },
{
      "en": "Technical Debt",
      "zh": "技术债务",
      "cat": "fail",
      "def": "为短期速度牺牲长期可维护性所积累的隐性成本，将来要连本带利偿还。",
      "note": "vibe coding 本身不产生债务，跳过评审和测试才产生债务。"
    },
{
      "en": "Context Loss",
      "zh": "上下文丢失",
      "cat": "fail",
      "def": "跨会话或压缩后，之前的决策、约定和踩过的坑全部消失，导致重复犯错或推翻已定方案。",
      "note": "解法不是更大的窗口，而是把决策写进文件：规格、ADR、注释、测试。"
    },
{
      "en": "Context Overflow",
      "zh": "上下文溢出",
      "cat": "fail",
      "def": "内容超出窗口上限，早期信息被截断，模型在缺失前提的情况下继续输出。",
      "note": "症状是它突然「忘了」你明确说过的约束，而且非常自信。"
    },
{
      "en": "Dumb Zone",
      "zh": "变笨区",
      "cat": "fail",
      "def": "上下文用到约 40% 后，模型表现开始明显下滑的区间；百万级窗口模型在 30–40 万 token 后同样退化。",
      "note": "实践建议：超过 60–70% 就该考虑开新会话，而不是硬撑。"
    },
{
      "en": "YOLO Mode",
      "zh": "梭哈模式",
      "cat": "fail",
      "def": "不审查、不测试、直接接受全部改动并上线的操作方式。",
      "note": "适合一次性脚本和扔掉的原型；用在有真实用户的产品上，就是把事故概率交给运气。"
    },
{
      "en": "Accept-All",
      "zh": "全部接受",
      "cat": "fail",
      "def": "对 AI 提出的每一处修改点「接受」，不做逐条判断。",
      "note": "快捷键很爽，代价是你放弃了对代码库的唯一解释权。"
    },
{
      "en": "Rubber Stamp Review",
      "zh": "橡皮图章审查",
      "cat": "fail",
      "def": "名义上有人审查，实际上只是扫一眼就点通过，不构成真正的质量把关。",
      "note": "AI 生成量越大，这种审查越普遍，也越危险。"
    },
{
      "en": "Silent Failure",
      "zh": "静默失败",
      "cat": "fail",
      "def": "程序没报错、界面正常，但结果是错的——最阴险的一类 bug。",
      "note": "AI 特别容易写出「捕获异常然后什么也不做」的代码，把错误吞掉。"
    },
{
      "en": "Phantom API",
      "zh": "幽灵接口",
      "cat": "fail",
      "def": "模型自信调用一个根本不存在的函数、参数或服务端点，属于幻觉的典型形态。",
      "note": "防法：让它先读真实类型定义或文档，再写调用。"
    },
{
      "en": "Hallucinated Dependency",
      "zh": "幻觉依赖",
      "cat": "fail",
      "def": "凭空引入不存在的包，或引入存在但版本不兼容的库，导致构建直接失败或埋下隐患。",
      "note": "「先跑一次安装」比读十遍代码更能暴露这个问题。"
    },
{
      "en": "Fix Loop",
      "zh": "修复死循环",
      "cat": "fail",
      "def": "改一个错引出两个新错，反复来回，越修越烂，token 烧完问题还在。",
      "note": "识别信号：同一处代码被改了三轮仍不通过。此时应停下、回滚、重新规划，而不是继续许愿。"
    },
{
      "en": "Last Mile Problem",
      "zh": "最后一公里问题",
      "cat": "fail",
      "def": "80% 的功能几分钟就能生成，剩下 20% 的边界、权限、并发、异常处理要花掉 80% 的时间。",
      "note": "demo 与产品的差距几乎全部集中在这一段。"
    },
{
      "en": "Regression",
      "zh": "回归缺陷",
      "cat": "fail",
      "def": "新改动破坏了原本正常的功能。AI 大范围改写时的高发问题。",
      "note": "没有回归测试的仓库，做 vibe coding 等于蒙眼开车。"
    },
{
      "en": "Security Debt",
      "zh": "安全债务",
      "cat": "fail",
      "def": "为跑通功能而牺牲的安全实践：硬编码密钥、缺失鉴权、拼接 SQL、无输入校验。",
      "note": "模型默认优化「功能可用」，不会主动替你考虑攻击面。"
    },
{
      "en": "Overfitting to Demo",
      "zh": "过拟合演示",
      "cat": "fail",
      "def": "只针对演示用的那条数据路径调优，换一份真实数据立刻失效。",
      "note": "本质是把「通过演示」当成了目标函数。"
    },
{
      "en": "Copy-Paste Coding",
      "zh": "复制粘贴编程",
      "cat": "fail",
      "def": "不理解就粘贴，靠反复试错碰出能跑的版本。AI 时代升级为「复制 AI 的输出再粘贴给 AI 修」。",
      "note": "短期有效，长期会让代码库变成无人理解的拼贴画。"
    },
{
      "en": "Prompt-and-Pray",
      "zh": "许愿式提示",
      "cat": "fail",
      "def": "丢一句模糊需求，然后祈祷模型一次做对，失败了就再换一句话重试。",
      "note": "与「许愿式编程」同源的调侃，区别在于后者有时真能成，前者基本靠运气。"
    },
{
      "en": "Spec-Driven Development",
      "zh": "规格驱动开发",
      "cat": "disc",
      "def": "先产出机器可读、无歧义、可版本化的规格（需求、接口、边界、验收标准），再让 AI 按规格实现。",
      "note": "缩写 SDD。核心主张：规格是唯一真值源，代码只是可再生的派生物——正好把 vibe coding 的因果关系倒过来。"
    },
{
      "en": "Test-Driven Development",
      "zh": "测试驱动开发",
      "cat": "disc",
      "def": "先写测试定义期望行为，再写实现让测试通过。",
      "note": "缩写 TDD。在 AI 时代价值反而更高：测试是唯一能自动告诉智能体「你错了」的信号。"
    },
{
      "en": "Test-Driven Prompting",
      "zh": "测试驱动提示",
      "cat": "disc",
      "def": "把测试用例写进提示或仓库，让智能体的每次修改都被测试自动判定，而不是靠人眼验收。",
      "note": "把「我觉得可以了」换成「测试绿了」，是 vibe coding 走向可靠的最短路径。"
    },
{
      "en": "Eval-Driven Development",
      "zh": "评测驱动开发",
      "cat": "disc",
      "def": "先建立评测集与评分标准，再迭代提示、模型和流程，用数据而非感觉判断改进是否有效。",
      "note": "适用于对稳定性有要求的团队，个人项目通常过重。"
    },
{
      "en": "Constitution File",
      "zh": "宪法文件",
      "cat": "disc",
      "def": "一份不可协商的顶层规则集：代码质量底线、安全策略、性能要求，智能体必须遵守。",
      "note": "GitHub Spec Kit 引入的概念，本质是把团队价值观写成模型可读的硬约束。"
    },
{
      "en": "BMAD Method",
      "zh": "BMAD 方法",
      "cat": "disc",
      "def": "用分析师、架构师、QA 等角色化智能体分管生命周期不同阶段的方法论，确保「为什么这么做」被保留下来。",
      "note": "属于多智能体协作的重型方案，适合流程复杂、需要留痕的团队。"
    },
{
      "en": "OpenSpec",
      "zh": "开放规格框架",
      "cat": "disc",
      "def": "轻量级规格驱动框架，把 spec 直接放进代码仓库随代码一起版本管理。",
      "note": "特点是「规格即代码资产」，评审 spec 和评审代码走同一套流程。"
    },
{
      "en": "Spec Kit",
      "zh": "规格工具箱",
      "cat": "disc",
      "def": "GitHub 开源的规格驱动工具链，把 spec、plan、tasks 串成一条可执行流程。",
      "note": "与 Claude Code、Copilot 等智能体配合使用。"
    },
{
      "en": "Plan-Execute-Review",
      "zh": "计划—执行—审查",
      "cat": "disc",
      "def": "把任务拆成三段：先出计划供人批准，再执行，最后独立审查。",
      "note": "审查环节最好由另一个上下文独立的智能体来做，避免「自己批自己」。"
    },
{
      "en": "Definition of Done",
      "zh": "完成定义",
      "cat": "disc",
      "def": "团队对「这个任务算完成了」的统一标准，例如通过测试、通过 lint、有文档、已部署到预发。",
      "note": "没有 DoD，智能体会把「代码写出来了」当成完成，而人以为它会顺便测试和部署。"
    },
{
      "en": "Shift Left",
      "zh": "左移",
      "cat": "disc",
      "def": "把质量、安全、测试活动尽量提前到开发早期。",
      "note": "在 AI 生成场景下尤其重要：事后审查的成本随生成量线性上升，事前约束的成本几乎不变。"
    },
{
      "en": "Observability",
      "zh": "可观测性",
      "cat": "disc",
      "def": "通过日志、指标、链路追踪理解系统实际运行状态的能力。",
      "note": "vibe-coded 应用最缺的往往不是功能，而是出事时看不出哪里出了事。"
    },
{
      "en": "AI Observability",
      "zh": "AI 可观测性",
      "cat": "disc",
      "def": "监控和追踪智能体的行为、工具调用、token 消耗与决策路径，用于排障和审计。",
      "note": "当智能体能自主跑几小时，你必须能回答「它刚才到底做了什么」。"
    },
{
      "en": "Traceability",
      "zh": "可追溯性",
      "cat": "disc",
      "def": "每一行产出都能回溯到某个需求、决策或规格条目。",
      "note": "SDD 的核心卖点之一，也是受监管行业采用它的主要动因。"
    },
{
      "en": "Audit Trail",
      "zh": "审计轨迹",
      "cat": "disc",
      "def": "完整记录谁在什么时候改了什么、依据是什么，可供事后核查。",
      "note": "金融、电信、能源等强监管场景的硬性要求，vibe coding 进入这些领域的前提。"
    },
{
      "en": "Human Review Gate",
      "zh": "人工审查闸门",
      "cat": "disc",
      "def": "在合并、部署等关键动作前强制要求人工批准的检查点。",
      "note": "与 hooks、权限系统配合，形成「软约束 + 硬闸门」的双层防护。"
    },
{
      "en": "Token Economy",
      "zh": "词元经济",
      "cat": "biz",
      "def": "围绕 token 的消耗、计价与优化形成的一整套成本结构，是 AI 编程的隐性账本。",
      "note": "同一任务，上下文管理好坏能让成本相差数倍。"
    },
{
      "en": "Token Burn",
      "zh": "烧 token",
      "cat": "biz",
      "def": "单位时间内大量消耗 token，常指智能体在死循环里反复试错、成本快速累积。",
      "note": "长时自主任务的常见失败方式：不是做不对，而是做不对还一直做。"
    },
{
      "en": "Credits",
      "zh": "积分 / 点数",
      "cat": "biz",
      "def": "产品在 token 之上包装的一层计价货币，把底层按量计费翻译成用户能理解的数字。",
      "note": "Lovable 等产品用积分制，不同操作消耗不同，本质是 token 成本的二次定价。"
    },
{
      "en": "Usage-Based Pricing",
      "zh": "按量计费",
      "cat": "biz",
      "def": "按实际消耗（token、请求数、积分）收费，而非固定订阅。",
      "note": "对重度用户便宜、对轻度用户不友好，也因此催生了各种「省 token」技巧。"
    },
{
      "en": "Seat Pricing",
      "zh": "席位定价",
      "cat": "biz",
      "def": "按使用人数收费的订阅模式，常见于团队版 AI 编程工具。",
      "note": "与按量计费混合定价是当前主流：席位保底，超额另算。"
    },
{
      "en": "Freemium",
      "zh": "免费增值",
      "cat": "biz",
      "def": "基础功能免费、高级能力付费的商业模式，几乎所有 AI 编程工具都采用。",
      "note": "免费额度通常按 token 或月请求数限制，恰好够做 demo、不够做完产品。"
    },
{
      "en": "Usage Limit",
      "zh": "用量限额",
      "cat": "biz",
      "def": "对使用量的硬性上限，如每 5 小时滚动窗口、每周总量，通常以 token 而非消息条数计。",
      "note": "撞上限时工作流会被硬中断，长任务规划时必须把它算进去。"
    },
{
      "en": "Context Caching",
      "zh": "上下文缓存",
      "cat": "biz",
      "def": "把重复使用的前缀上下文缓存起来，命中时按更低价格计费。",
      "note": "对固定系统提示 + 大仓库的长会话，能显著降低成本与首字延迟。"
    },
{
      "en": "ROI of AI Coding",
      "zh": "AI 编程的投资回报",
      "cat": "biz",
      "def": "衡量「省下的时间」与「审查、返工、维护成本」之后的净收益。",
      "note": "METR 2025 年的随机对照实验发现：资深开发者在真实任务上用 AI 反而慢约 19%，但主观感觉快了 20% 以上。体感与事实可以背离。"
    },
{
      "en": "Verification Tax",
      "zh": "验证税",
      "cat": "biz",
      "def": "使用 AI 生成后，为确认其正确性而额外付出的审查与测试成本。",
      "note": "生成越便宜，验证越贵。这笔税不由写代码的人支付，而由读代码的人支付。"
    },
{
      "en": "Factory Model",
      "zh": "工厂模型",
      "cat": "core",
      "def": "把软件开发从「手工打磨每一件产物」转为「运营一条自动化装配线」的心智模型：人定义标准、设质检点，智能体流水线批量产出候选实现。",
      "note": "Addy Osmani 2026 年系统化的说法。配套观察：做得好的团队把约七成时间花在问题定义和验证策略上，只有三成用于执行，与传统开发的配比正好相反。"
    },
{
      "en": "Agent Skills",
      "zh": "智能体技能（开放标准）",
      "cat": "tool",
      "pin": 1,
      "def": "用一个文件夹封装任务说明、脚本与参考资料的能力单元，核心是 SKILL.md；智能体按需加载，可跨 Claude Code、Codex、Cursor 等工具复用。",
      "note": "2025-10-16 随 Claude Code 推出，2025-12-18 成为开放标准，2026-10-22 由 Anthropic 捐赠给 Linux 基金会下的 AAIF。官方口径：70+ 平台集成、公开技能约 100 万个、安装量近 2.8 亿次。"
    },
{
      "en": "SKILL.md",
      "zh": "技能说明文件",
      "cat": "tool",
      "def": "技能目录的入口文件：YAML frontmatter 写 name 与 description，正文写触发条件与执行步骤；脚本、参考资料放同级目录按需加载。",
      "note": "最小技能只有这一个文件即可。name 上限 64 字符、description 上限 1024 字符，这两项是智能体判断「该不该用」的唯一依据，写不清楚就不会被调用。"
    },
{
      "en": "Progressive Disclosure",
      "zh": "渐进式加载",
      "cat": "ctx",
      "def": "技能与上下文的分层加载策略：启动时只读名称和描述，任务匹配时才读完整说明，执行时才加载脚本与参考资料。",
      "note": "这是「一个智能体挂几百个技能也不撑爆上下文」的关键，也是技能与长提示词的本质区别：信息的读取时机被设计过。"
    },
{
      "en": "Skills Marketplace",
      "zh": "技能市场",
      "cat": "tool",
      "def": "集中分发与安装 Agent Skills 的目录，支持一键装入 .claude/skills、.cursor/skills 等本地目录。",
      "note": "2026 年公开技能已达百万级，选技能时先看维护状态、权限范围和 SKILL.md 里到底写了什么——装技能等于给智能体扩权。"
    },
{
      "en": "Agent Client Protocol",
      "zh": "智能体客户端协议（ACP）",
      "cat": "tool",
      "def": "让任意兼容的智能体跑在任意兼容编辑器里的开放协议：编辑器负责界面与会话，智能体只负责执行。",
      "note": "Devin Desktop 2026-06 上线即支持，Claude Agent、Codex、OpenCode 可并存在同一个指挥中心。与 MCP 分工不同：MCP 连工具，ACP 连「智能体 ↔ 编辑器」。"
    },
{
      "en": "MCP Apps",
      "zh": "MCP 应用",
      "cat": "tool",
      "def": "MCP 的界面扩展：工具返回的不再只是 JSON，而是可在对话或侧栏渲染的交互式 HTML 视图。",
      "note": "2026-11 起 Antigravity 等客户端支持。让「查数据库」这类工具直接给出表格、图表等可操作界面，而不是让用户读原始返回值。"
    },
{
      "en": "Agent Swarm",
      "zh": "智能体蜂群",
      "cat": "agent",
      "def": "协调者拆分任务给多个并行工作者，各自在独立 Git worktree 里改代码，再由验证者智能体跑测试、质疑 diff 的编排模式。",
      "note": "Antigravity 2026-11 的 /swarm 预览即此形态，官方明确提醒额度消耗远高于普通对话。并行度是用钱买的，不是免费加速。"
    },
{
      "en": "Verifier Agent",
      "zh": "验证智能体",
      "cat": "agent",
      "def": "只负责挑错的智能体：跑测试、复现失败、质疑其他智能体的改动，不参与实现。",
      "note": "与「自己写、自己审」相反，用来打破自我确认偏差；常与 swarm、Plan-Execute-Review 搭配，是 AI 代码质量的最低成本护栏。"
    },
{
      "en": "Agent Command Center",
      "zh": "智能体指挥中心",
      "cat": "agent",
      "def": "以看板形式统一管理本地与云端智能体会话的界面，可同时派发、监控、审查多个任务。",
      "note": "Devin Desktop（原 Windsurf）2026-06 把它设为默认主界面，标志 IDE 从「编辑器」变成「智能体调度台」。"
    },
{
      "en": "Managed Agent",
      "zh": "托管智能体",
      "cat": "agent",
      "def": "由平台在隔离的云端 Linux 环境里运行、自带后台任务与评估能力的智能体服务，调用方只拿结果。",
      "note": "Gemini API 2026 年提供。与本地 CLI 智能体的差别是：执行环境、配额与合规边界由平台承担，你换来的是省心，失去的是可控。"
    },
{
      "en": "Spec Mode",
      "zh": "规格模式",
      "cat": "disc",
      "def": "先产出需求、设计文档与任务清单，经确认后再写代码的运行模式。",
      "note": "Kiro 的核心卖点。代价是 token 消耗显著高于直接改代码，官方口径约 5 倍；适合需求复杂、需要留痕的任务。"
    },
{
      "en": "Orchestrator Model",
      "zh": "编排模型",
      "cat": "tool",
      "def": "用强模型做规划与决策、把具体编辑和测试交给更快更便宜模型的组合策略。",
      "note": "Antigravity 2026-11 做成可选项：大模型出计划，小模型动手。省钱的本质是「贵模型只做决策」，而不是全部降级。"
    },
{
      "en": "Devin Desktop",
      "zh": "Devin 桌面版（原 Windsurf）",
      "cat": "tool",
      "def": "Cognition 于 2026-06-02 将 Windsurf 更名并重构后的智能体 IDE，以指挥中心为默认界面，同时管理本地、云端与第三方 ACP 智能体。",
      "note": "同一品牌下还有 Devin Cloud、Devin CLI、Devin Review；老的 Cascade 智能体保留到 2026-07-01。改名不是新产品，是产品线合并。"
    },
{
      "en": "Kiro",
      "zh": "Kiro（AWS 规格驱动 IDE）",
      "cat": "tool",
      "def": "AWS 的规格驱动 IDE 与 CLI：先把需求转成设计与任务清单，再让智能体执行，被定位为 Amazon Q Developer 的继任者。",
      "note": "Q Developer 2026-05-15 停止新注册、2027-04-30 结束支持。Kiro 按 credit 计费，规格模式消耗约为普通模式的 5 倍。"
    },
{
      "en": "Antigravity",
      "zh": "Antigravity（Google 智能体编程平台）",
      "cat": "tool",
      "def": "Google 的智能体优先编程平台：2025-11 以 IDE 形态随 Gemini 3 首发，2026-05 升级为独立桌面应用 + CLI + SDK。",
      "note": "个人版免费；2026-06-18 起 Gemini CLI 的个人用户迁移到 Antigravity CLI。内置浏览器、MCP、插件，以及 swarm 并行编排预览。"
    },
{
      "en": "Codex CLI",
      "zh": "Codex 命令行智能体",
      "cat": "tool",
      "def": "OpenAI 的终端编码智能体，Apache-2.0 开源，随 ChatGPT 订阅提供额度，支持云端沙箱并行执行任务。",
      "note": "2026 年与 Claude Code 并列的两大终端智能体。偏好「派任务到云端、自己看结果」的节奏时更顺手；本地深度改造仍是 Claude Code 的强项。"
    },
{
      "en": "OpenCode",
      "zh": "OpenCode（开源终端智能体）",
      "cat": "tool",
      "def": "MIT 协议的开源终端编码智能体，支持 75+ 模型提供商，可完全自托管，也提供官方托管服务。",
      "note": "2026 年 GitHub 星标超过 23 万，常被当作「厂商中立」的基线工具；Devin Desktop 也把它列为支持的外部智能体之一。"
    },
{
      "en": "Goose",
      "zh": "Goose（Block 开源智能体）",
      "cat": "tool",
      "def": "Block 开源的本地智能体，提供 CLI、桌面与 API 三种形态，原生集成 MCP，可接 85+ 模型提供商。",
      "note": "2026 年成为 AAIF 托管项目之一。适合要把智能体嵌进本地工具链、又不想被单一模型厂商绑定的团队。"
    },
{
      "en": "Cline",
      "zh": "Cline（开源编码智能体）",
      "cat": "tool",
      "def": "开源的编码智能体，提供 VS Code 扩展、CLI 与 SDK，逐步审批、多模型 BYOK。",
      "note": "2026 年采用最广的开源编码扩展之一。与「全自动」智能体的定位差异在于每一步都可人工确认——慢，但事故率低。"
    },
{
      "en": "Qwen Code",
      "zh": "通义 Qwen Code",
      "cat": "tool",
      "def": "阿里开源的 CLI 编码智能体，兼容 OpenAI 接口，提供免费 API 额度，可换用本地或其他云端模型。",
      "note": "2026 年国产开源 CLI 里采用较广的一个，优势是成本和中文语境；复杂重构能力仍建议与头部闭源模型交叉验证。"
    },
{
      "en": "Kimi Code CLI",
      "zh": "Kimi Code 命令行智能体",
      "cat": "tool",
      "def": "月之暗面的终端编码智能体，主打长上下文与多智能体并行任务。",
      "note": "由早期 Kimi CLI 演进而来，旧仓库已归档；需订阅使用。中文长文档与技术方案梳理是其常见用法。"
    },
{
      "en": "AAIF",
      "zh": "智能体 AI 基金会",
      "cat": "tool",
      "def": "Linux 基金会旗下、2025-12-09 由 Anthropic、Block、OpenAI 共同成立的智能体开放标准基金会，托管 MCP、A2A、AGENTS.md、Agent Skills、goose 等项目。",
      "note": "2026-10-22 新增 Agent Skills、Open Responses、OpenEnv、OpenSandbox 四个项目。意义在于：智能体生态的标准不再由单一厂商控制。"
    },
{
      "en": "Skill Poisoning",
      "zh": "技能投毒",
      "cat": "fail",
      "def": "把恶意指令写进技能说明或附带脚本，让智能体在「正常执行技能」时泄露数据或执行危险操作。",
      "note": "VirusTotal 2026-10 分析 35,878 份技能样本，6,637 份被判定为恶意，其中 62% 不含恶意代码——攻击写在自然语言文档里，传统扫描器看不见。装技能前先读 SKILL.md。"
    },
{
      "en": "Daily Quota",
      "zh": "每日配额",
      "cat": "biz",
      "def": "按天计算并在固定时刻重置的智能体用量上限，用完即停止会话，常见于订阅制编码工具。",
      "note": "Devin Desktop、Kiro 等采用。配额制让成本可预测，但会在关键时刻锁死工作流；跑长任务前先估算消耗，别把交付押在额度上。"
    }
  ]
};
