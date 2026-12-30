/* 从 GitHub 拉取与站点可用性改造相关的 Agent Skills（经 jsdelivr CDN 镜像 raw 文件） */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "skills-reference");
fs.mkdirSync(OUT, { recursive: true });

const ITEMS = [
  ["01-frontend-design.md", "anthropics/skills@main/skills/frontend-design/SKILL.md"],
  ["02-unslop-anything.md", "erkamyaman/unslop-anything@main/skills/unslop-anything/SKILL.md"],
  ["03-a11y-audit.md", "plugin87/ux-ui-agent-skills@main/.claude/skills/a11y-audit/SKILL.md"],
  ["04-redesign.md", "plugin87/ux-ui-agent-skills@main/.claude/skills/redesign/SKILL.md"],
  ["05-ux-writing.md", "plugin87/ux-ui-agent-skills@main/.claude/skills/ux-writing/SKILL.md"],
  ["06-happy-path-audit.md", "Trystan-SA/product-engineer-skills@main/skills/happy-path-audit/SKILL.md"],
  ["07-unhappy-paths.md", "Trystan-SA/product-engineer-skills@main/skills/unhappy-paths/SKILL.md"],
  ["08-information-architecture.md", "Owl-Listener/designer-skills@main/ux-strategy/skills/information-architecture/SKILL.md"],
  ["09-search-ux.md", "Owl-Listener/designer-skills@main/interaction-design/skills/search-ux/SKILL.md"],
  ["10-heuristic-evaluation.md", "Owl-Listener/designer-skills@main/prototyping-testing/skills/heuristic-evaluation/SKILL.md"],
  ["11-color-expert.md", "meodai/skill.color-expert@main/SKILL.md"],
];

let ok = 0;
for (const [name, src] of ITEMS) {
  const url = "https://cdn.jsdelivr.net/gh/" + src;
  const dest = path.join(OUT, name);
  let done = false;
  for (let i = 1; i <= 3 && !done; i++) {
    try {
      execFileSync("curl", ["-sfL", "--connect-timeout", "8", "--max-time", "25", url, "-o", dest], { stdio: "ignore" });
      if (fs.statSync(dest).size > 100) { console.log("OK  ", name, fs.statSync(dest).size + "B"); ok++; done = true; }
    } catch (e) { /* retry */ }
  }
  if (!done) console.log("FAIL", name, url);
}
console.log(`下载成功 ${ok}/${ITEMS.length}`);
