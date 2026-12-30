/* =========================================================
 * Vibe Coding 词典 · 交互脚本
 * 依赖：data/terms.js, data/skills.js, data/mcp.js, data/topics.js, data/trending.js
 * ========================================================= */
(function(){
  "use strict";

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function slug(s){ return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
  function fmtStar(n){
    n = Number(n) || 0;
    return n >= 10000 ? (n / 10000).toFixed(1) + " 万" : n.toLocaleString("zh-CN");
  }
  function repoURL(it){ return "https://github.com/" + it.repo + (it.path ? "/" + it.path : ""); }
  function cleanURL(it){ return encodeURI("https://github.com/" + it.repo); }
  function regEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }
  function norm(s){ return String(s||"").toLowerCase().replace(/[’']/g,"").replace(/[\s_\-]+/g," ").trim(); }

  /* ---------- 仓库简介语言（默认中文，可切英文原文） ---------- */
  let descLang = "zh";
  try{ descLang = localStorage.getItem("vc-desc-lang") || "zh"; }catch(e){}
  function descOf(it){
    return descLang === "en" ? (it.desc || "")
      : (it.descZh || it.desc || "");
  }
  function descTitle(it){
    const d = descOf(it), en = it.desc || "";
    return (descLang === "zh" && en && d !== en) ? ` title="${esc(en)}"` : "";
  }
  function syncLangBtns(){
    document.querySelectorAll("[data-lang-btn]").forEach(b => {
      const isEn = descLang === "en";
      b.textContent = isEn ? "显示中文" : "英文原文";
      b.setAttribute("aria-pressed", isEn ? "true" : "false");
      b.title = isEn ? "当前显示英文原文，点击切回中文译文" : "当前显示中文译文，点击查看英文原文";
    });
  }

  /* ---------- 主题与密度 ---------- */
  (function initPrefs(){
    const root = document.documentElement;
    function syncMeta(){
      const m = document.querySelector('meta[name="theme-color"]');
      if(m) m.setAttribute("content", root.dataset.theme === "dark" ? "#0d1421" : "#ffffff");
    }
    syncMeta();
    const themeBtn = document.getElementById("themeBtn");
    if(themeBtn) themeBtn.addEventListener("click", ()=>{
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try{ localStorage.setItem("vc-theme", next); }catch(e){}
      syncMeta();
    });

    let density = "comfortable";
    try{ density = localStorage.getItem("vc-density") || "comfortable"; }catch(e){}
    function applyDensity(d){
      root.dataset.density = d;
      const label = document.getElementById("densityLabel");
      if(label) label.textContent = d === "compact" ? "紧凑" : "舒适";
    }
    applyDensity(density);
    const dBtn = document.getElementById("densityBtn");
    if(dBtn) dBtn.addEventListener("click", ()=>{
      const next = root.dataset.density === "compact" ? "comfortable" : "compact";
      applyDensity(next);
      try{ localStorage.setItem("vc-density", next); }catch(e){}
    });
  })();

  /* ---------- 词典：检索、筛选、建议、渲染 ---------- */
  (function initDict(){
    const listEl = document.getElementById("list");
    if(!listEl) return;
    if(!window.__TERMS || !Array.isArray(window.__TERMS.terms)){
      listEl.innerHTML = `<div class="empty"><h3>词条数据加载失败</h3><p>未能载入 <code>data/terms.js</code>，请确认文件已正确上传后刷新重试。</p><div class="empty-actions"><button type="button" onclick="location.reload()">重新加载</button></div></div>`;
      document.getElementById("count").textContent = "加载失败";
      return;
    }

    const CATS = window.__TERMS.cats;
    const DATA = window.__TERMS.terms;
    const qInput = document.getElementById("q");
    const clearBtn = document.getElementById("clearQ");
    const suggestBox = document.getElementById("suggestList");
    const countEl = document.getElementById("count");
    const catOf = id => CATS.find(c => c.id === id);

    /* 中英 / 缩写别名，仅扩展检索 */
    const ALIASES = {
      "mcp":["model context protocol","模型上下文协议"],
      "model context protocol":["mcp"],
      "rag":["retrieval augmented generation","检索增强生成"],
      "llm":["large language model","大语言模型"],
      "large language model":["llm"],
      "agent":["智能体","agentic"],
      "智能体":["agent"],
      "skill":["agent skills","skill.md","技能"],
      "agent skills":["skill","skill.md","技能"],
      "技能":["skill","agent skills"],
      "prompt":["提示词","提示"],
      "提示词":["prompt"],
      "context":["上下文","context engineering"],
      "上下文":["context"],
      "ide":["集成开发环境"],
      "cli":["命令行"],
      "api":["应用程序接口"],
      "sdk":["软件开发工具包"],
      "ui":["界面","前端设计"],
      "ux":["用户体验"],
      "pr":["pull request","合并请求"],
      "pull request":["pr"],
      "tdd":["test driven development","测试驱动开发"],
      "acp":["agent client protocol"],
      "spec":["规格","specification"],
      "规格":["spec"],
      "trending":["热榜","趋势"]
    };

    function editDist(a,b){
      const dp = Array.from({length:a.length+1}, (_,i)=>[i]);
      for(let j=0;j<=b.length;j++) dp[0][j] = j;
      for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
        dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
      return dp[a.length][b.length];
    }

    DATA.forEach(d=>{
      const c = catOf(d.cat);
      d._en = norm(d.en);
      d._zh = norm(d.zh);
      d._hay = norm([d.en, d.zh, d.def, d.note||"", c?c.zh:""].join(" "));
      d._words = d._en.match(/[a-z0-9.]+/g) || [];
    });

    const state = {q:"", cat:"all", sel:-1, sug:[]};
    const tokensOf = q => norm(q).split(" ").filter(Boolean);
    const expanded = t => [t].concat(ALIASES[t] || []);

    function scoreOf(d, tokens){
      if(!tokens.length) return 1;
      let score = 0;
      for(const t of tokens){
        const alts = expanded(t);
        let hit = alts.some(a => d._hay.includes(a));
        if(!hit && t.length >= 4 && /^[a-z]+$/.test(t)){
          hit = d._words.some(w => editDist(w, t) <= 1);
          if(hit) score -= 6;
        }
        if(!hit) return 0;
        if(d._en === t || alts.some(a => d._en === a)) score += 100;
        else if(d._en.startsWith(t)) score += 60;
        else if(d._zh.includes(t) || alts.some(a => d._zh.includes(a))) score += 45;
        else if(d._en.includes(t) || alts.some(a => d._en.includes(a))) score += 28;
        else score += 8;
      }
      return score + (d.pin ? 2 : 0);
    }

    function results(){
      const tokens = tokensOf(state.q);
      const scored = [];
      for(const d of DATA){
        if(state.cat !== "all" && d.cat !== state.cat) continue;
        const s = scoreOf(d, tokens);
        if(s > 0) scored.push({d, s});
      }
      return scored.sort((a,b) => b.s - a.s || a.d.en.localeCompare(b.d.en));
    }

    function hl(s, tokens){
      let safe = esc(s);
      if(!tokens.length) return safe;
      const uniq = [...new Set(tokens)].sort((a,b) => b.length - a.length);
      try{
        return safe.replace(new RegExp("(" + uniq.map(regEsc).join("|") + ")","gi"), "<mark>$1</mark>");
      }catch(e){ return safe; }
    }

    function syncURL(){
      try{
        const u = new URL(location.href);
        if(state.q.trim()) u.searchParams.set("q", state.q.trim());
        else u.searchParams.delete("q");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }catch(e){}
    }

    function setCat(cat){
      state.cat = cat;
      document.querySelectorAll("#chips .chip").forEach(b=>{
        const on = b.dataset.cat === cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll("#sideCats .side-cat").forEach(b=>{
        b.classList.toggle("active", b.dataset.cat === cat);
      });
      render();
    }

    function buildFilters(){
      const box = document.getElementById("chips");
      box.innerHTML = `<button class="chip active" type="button" data-cat="all" aria-pressed="true">全部 <span class="n">${DATA.length}</span></button>` +
        CATS.map(c=>{
          const n = DATA.filter(d=>d.cat===c.id).length;
          return `<button class="chip" type="button" data-cat="${esc(c.id)}" aria-pressed="false">${esc(c.zh)} <span class="n">${n}</span></button>`;
        }).join("");
      box.querySelectorAll(".chip").forEach(b => b.addEventListener("click", ()=>setCat(b.dataset.cat)));

      const side = document.getElementById("sideCats");
      side.innerHTML = CATS.map(c=>{
        const n = DATA.filter(d=>d.cat===c.id).length;
        return `<button class="side-cat" type="button" data-cat="${esc(c.id)}">${esc(c.zh)} <span class="n">${n}</span></button>`;
      }).join("");
      side.querySelectorAll(".side-cat").forEach(b => b.addEventListener("click", ()=>{
        if(location.hash.indexOf("#/dict") !== 0) location.hash = "#/dict";
        setCat(b.dataset.cat === state.cat ? "all" : b.dataset.cat);
        window.scrollTo({top:0, behavior:"smooth"});
      }));
    }

    function buildAlpha(list){
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      const avail = new Set(list.map(d=>d.en[0].toUpperCase()));
      const bar = document.getElementById("alpha");
      const side = document.getElementById("sideAlpha");
      const html = letters.map(l=>{
        const on = avail.has(l);
        return `<button type="button" data-l="${l}" ${on?"":"disabled"}${on?"":" aria-disabled=true"}>${l}</button>`;
      }).join("");
      bar.innerHTML = html;
      side.innerHTML = html;
      [bar, side].forEach(box=>{
        box.querySelectorAll("button[data-l]").forEach(b=>{
          b.addEventListener("click", ()=>{
            const target = list.find(d=>d.en[0].toUpperCase()===b.dataset.l);
            if(!target) return;
            if(location.hash.indexOf("#/dict") !== 0) location.hash = "#/dict";
            const el = document.getElementById("e-"+slug(target.en));
            if(el) el.scrollIntoView({block:"start"});
            closeAlpha();
          });
        });
      });
    }

    function closeAlpha(){
      document.getElementById("alpha").classList.remove("open");
      document.getElementById("alphaToggle").setAttribute("aria-expanded","false");
    }
    document.getElementById("alphaToggle").addEventListener("click", ()=>{
      const a = document.getElementById("alpha");
      const open = !a.classList.contains("open");
      a.classList.toggle("open", open);
      document.getElementById("alphaToggle").setAttribute("aria-expanded", open ? "true" : "false");
    });

    function hideSuggest(){
      suggestBox.hidden = true;
      qInput.setAttribute("aria-expanded","false");
      state.sel = -1;
      state.sug = [];
    }

    function showSuggest(scored, tokens){
      const q = state.q.trim();
      if(q.length < 2 || !scored.length){ hideSuggest(); return; }
      const top = scored.slice(0, 8);
      state.sug = top.map(x=>x.d);
      state.sel = -1;
      suggestBox.innerHTML = top.map((x,i)=>{
        const d = x.d, c = catOf(d.cat);
        return `<button type="button" class="suggest-item" role="option" aria-selected="false" data-idx="${i}" data-en="${esc(d.en)}">
          <span class="s-en">${hl(d.en,tokens)}</span>
          <span class="s-zh">${hl(d.zh,tokens)}</span>
          <span class="s-cat">${esc(c?c.zh:"")}</span>
        </button>`;
      }).join("") + `<div class="suggest-foot">↑↓ 选择 · Enter 跳转 · Esc 关闭</div>`;
      suggestBox.hidden = false;
      qInput.setAttribute("aria-expanded","true");
      suggestBox.querySelectorAll(".suggest-item").forEach(b=>{
        b.addEventListener("click", ()=>jumpTo(b.dataset.en));
      });
    }

    function jumpTo(en){
      const d = DATA.find(x=>x.en===en);
      if(!d) return;
      if(state.cat !== "all" && d.cat !== state.cat) setCat("all");
      hideSuggest();
      render();
      const el = document.getElementById("e-"+slug(d.en));
      if(el) el.scrollIntoView({block:"start"});
    }

    function nearTerms(q){
      const t = norm(q);
      const out = [];
      if(!t) return out;
      const isEn = /^[a-z]+$/.test(t) && t.length >= 4;
      for(const d of DATA){
        if(d._en === t || d._zh === t) continue;
        let hit = false;
        if(isEn) hit = d._words.some(w => editDist(w,t) <= 2);
        else if(/[\u4e00-\u9fa5]/.test(t)){
          for(let i=0;i+2<=t.length;i++) if(d._zh.includes(t.slice(i,i+2))){ hit = true; break; }
        }
        if(hit) out.push(d);
        if(out.length >= 3) break;
      }
      return out;
    }

    function render(){
      const tokens = tokensOf(state.q);
      const scored = results();
      const list = scored.map(x=>x.d);
      clearBtn.hidden = !state.q;
      countEl.innerHTML = state.q ? `找到 <b>${list.length}</b> / ${DATA.length} 条` : `共 <b>${DATA.length}</b> 条`;

      if(!list.length){
        const near = state.q.trim() ? nearTerms(state.q) : [];
        const nearHtml = near.length ? `你是不是想找：${near.map(d=>`<a href="#e-${slug(d.en)}">${esc(d.en)}</a>`).join("、")}？` : "换个更短的关键词，或按分类浏览。";
        listEl.innerHTML = `<div class="empty">
          <h3>没有找到与「${esc(state.q.trim())}」相关的词条</h3>
          <p>${nearHtml}</p>
          <div class="empty-actions">
            <button type="button" id="resetQ">清空搜索</button>
            ${state.cat!=="all"?`<button class="ghost" type="button" id="resetCat">查看全部分类</button>`:""}
          </div>
        </div>`;
        const rq = document.getElementById("resetQ");
        if(rq) rq.addEventListener("click", ()=>{ qInput.value=""; state.q=""; syncURL(); render(); qInput.focus(); });
        const rc = document.getElementById("resetCat");
        if(rc) rc.addEventListener("click", ()=>setCat("all"));
        buildAlpha(DATA);
        showSuggest([], tokens);
        return;
      }

      const groups = CATS.filter(c => list.some(d=>d.cat===c.id));
      listEl.innerHTML = groups.map(c=>{
        const items = scored.filter(x=>x.d.cat===c.id).map(x=>x.d);
        return `
        <section class="cat-block" aria-label="${esc(c.zh)}">
          <div class="cat-head">
            <h2>${esc(c.zh)}</h2>
            <span class="en">${esc(c.en)}</span>
            <span class="n">${items.length} 条</span>
          </div>
          <div class="entries">
            ${items.map(d=>`
              <article class="entry${d.pin?" pin":""}" id="e-${slug(d.en)}">
                <div class="e-term">
                  <span class="e-en">${hl(d.en,tokens)}</span>
                  <span class="e-zh-row">
                    <span class="e-zh">${hl(d.zh,tokens)}</span>
                    ${d.pin?'<span class="pin-tag">常用</span>':""}
                  </span>
                </div>
                <div class="e-meaning">
                  <p class="e-def">${hl(d.def,tokens)}</p>
                  ${d.note?`<p class="e-note"><b>语境：</b>${hl(d.note,tokens)}</p>`:""}
                </div>
              </article>`).join("")}
          </div>
        </section>`;
      }).join("");

      buildAlpha(list);
      showSuggest(scored, tokens);
    }

    let timer = null;
    qInput.addEventListener("input", e=>{
      clearTimeout(timer);
      const val = e.target.value;
      timer = setTimeout(()=>{ state.q = val; syncURL(); render(); }, 120);
    });
    clearBtn.addEventListener("click", ()=>{
      qInput.value = ""; state.q = ""; syncURL(); hideSuggest(); render(); qInput.focus();
    });
    qInput.addEventListener("keydown", e=>{
      if(e.key === "Escape"){ hideSuggest(); return; }
      if(e.key === "ArrowDown" || e.key === "ArrowUp"){
        if(suggestBox.hidden || !state.sug.length) return;
        e.preventDefault();
        const n = state.sug.length;
        state.sel = e.key === "ArrowDown" ? (state.sel + 1) % n : (state.sel - 1 + n) % n;
        suggestBox.querySelectorAll(".suggest-item").forEach((b,i)=>{
          const on = i === state.sel;
          b.classList.toggle("sel", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        return;
      }
      if(e.key === "Enter"){
        if(!suggestBox.hidden && state.sel >= 0){
          e.preventDefault();
          jumpTo(state.sug[state.sel].en);
        } else {
          hideSuggest();
          const first = document.querySelector("#list .entry");
          if(first){ e.preventDefault(); first.scrollIntoView({block:"start"}); }
        }
      }
    });
    document.addEventListener("click", e=>{
      if(!e.target.closest(".search-box")) hideSuggest();
    });
    listEl.addEventListener("click", e=>{
      const a = e.target.closest(".empty a[href^='#e-']");
      if(!a) return;
      e.preventDefault();
      qInput.value = ""; state.q = ""; syncURL(); render();
      const el = document.getElementById(a.getAttribute("href").slice(1));
      if(el) el.scrollIntoView({block:"start"});
    });
    document.addEventListener("keydown", e=>{
      if((e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) &&
         !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){
        if(document.getElementById("view-dict").hidden){
          location.hash = "#/dict";
          setTimeout(()=>qInput.focus(), 40);
        } else {
          e.preventDefault();
          qInput.focus();
        }
      }
    });

    document.getElementById("total").textContent = DATA.length;
    document.getElementById("catTotal").textContent = CATS.length;
    document.getElementById("navN-dict").textContent = DATA.length;
    document.getElementById("mnavN-dict").textContent = DATA.length;
    document.getElementById("topNote").textContent = `${DATA.length} 个词条 · ${CATS.length} 个分类 · 每日同步 GitHub 榜单`;
    const initQ = new URLSearchParams(location.search).get("q") || "";
    qInput.value = initQ;
    state.q = initQ;
    buildFilters();
    render();
  })();

  /* ---------- 通用仓库分组渲染 ---------- */
  function renderGroups(host, groups, opt){
    const fmt = opt && opt.fmt || (()=>"");
    const meta = opt && opt.meta || (()=>"");
    const badge = opt && opt.badge || (()=>"");
    return groups.map(g => `
      <div class="group">
        <div class="group-head">
          <span class="dot" style="--c:${esc(g.color || "var(--accent)")}" aria-hidden="true"></span>
          <h3>${esc(g.zh)}</h3>
          <span class="en">${esc(g.en || "")}</span>
          <span class="n">${g.items.length}</span>
        </div>
        <div class="repo-list">
          ${g.items.length ? g.items.map(it => `
            <a class="repo-row" href="${esc(opt.link ? opt.link(it) : cleanURL(it))}" target="_blank" rel="noopener noreferrer">
              <div class="repo-top">
                <span class="repo-name">${esc(it.repo)}</span>
                ${it.tag ? `<span class="repo-tag">${esc(it.tag)}</span>` : ""}
                <span class="repo-star" aria-label="星标 ${fmtStar(it.stars)}">★ ${fmt(it)}</span>
              </div>
              <p class="repo-desc"${descTitle(it)}>${esc(descOf(it))}</p>
              ${meta(it) || badge(g) ? `<div class="repo-meta">${meta(it)}${badge(g)}</div>` : ""}
            </a>`).join("") : `<div class="topic-warn">该分组暂无数据，下次更新时会自动补齐。</div>`}
        </div>
      </div>`).join("");
  }

  /* ---------- Skills 渲染 ---------- */
  (function(){
    const box = document.getElementById("skillsList");
    const S = window.__SKILLS;
    if(!box || !S) return;
    box.innerHTML = renderGroups(box, S.groups, {
      link: repoURL,
      fmt: it => fmtStar(it.stars),
      meta: () => "",
    });
    const total = S.groups.reduce((n, g) => n + g.items.length, 0);
    const foot = document.getElementById("skillsFoot");
    if(foot) foot.textContent = `共 ${total} 个仓库 · ${S.groups.length} 个分组 · 数据整理于 ${S.updated} · 星标为采集时近似值 · 安装第三方技能前请先读其 SKILL.md 与权限范围`;
    ["skillTotal","navN-skills"].forEach(id => { const el = document.getElementById(id); if(el) el.textContent = total; });
    const sg = document.getElementById("skillGroupTotal"); if(sg) sg.textContent = S.groups.length;
  })();

  /* ---------- MCP 渲染 ---------- */
  (function(){
    const S = window.__MCP;
    const box = document.getElementById("mcpList");
    if(!box || !S) return;
    const notes = document.getElementById("mcpNotes");
    if(notes && Array.isArray(S.notes)){
      notes.innerHTML = S.notes.map(n => `
        <article class="note-card">
          <span class="note-tag">${esc(n.tag)}</span>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.text)}</p>
        </article>`).join("");
    }
    box.innerHTML = renderGroups(box, S.groups, {
      fmt: it => fmtStar(it.stars),
    });
    const total = S.groups.reduce((n, g) => n + g.items.length, 0);
    const foot = document.getElementById("mcpFoot");
    if(foot) foot.textContent = `共 ${total} 个服务 · ${S.notes.length} 条使用提示 · 数据整理于 ${S.updated} · 星标为采集时近似值 · 接入第三方服务前请确认其权限范围与数据流向`;
    ["mcpTotal","navN-mcp"].forEach(id => { const el = document.getElementById(id); if(el) el.textContent = total; });
    const mg = document.getElementById("mcpGroupTotal"); if(mg) mg.textContent = S.groups.length;
  })();

  /* ---------- GitHub Topics 渲染 ---------- */
  (function(){
    const T = window.__TOPICS;
    const box = document.getElementById("topicsList");
    if(!box || !T || !Array.isArray(T.topics)){
      if(box) box.innerHTML = `<div class="topic-warn">Topics 数据暂未加载，请确认 <code>data/topics.js</code> 已部署。</div>`;
      return;
    }
    const total = T.topics.reduce((n, g) => n + g.items.length, 0);
    const filter = document.getElementById("topicFilter");
    let active = "all";
    document.getElementById("topicTotal").textContent = total;
    document.getElementById("topicGroupTotal").textContent = T.topics.length;
    document.getElementById("topicUpdatedLabel").textContent = "更新 " + T.updated;
    document.getElementById("navN-topics").textContent = total;

    filter.innerHTML = `<button type="button" class="active" data-topic="all" aria-pressed="true">全部 <span class="n">${total}</span></button>` +
      T.topics.map(g => `<button type="button" data-topic="${esc(g.id)}" aria-pressed="false">${esc(g.zh)} <span class="n">${g.items.length}</span></button>`).join("");

    function draw(){
      const groups = active === "all" ? T.topics : T.topics.filter(g => g.id === active);
      box.innerHTML = renderGroups(box, groups, {
        fmt: it => fmtStar(it.stars),
        meta: it => `<span><span class="lang-dot" style="--lang:${esc(it.langColor || "#8b98aa")}"></span>${esc(it.lang || "—")}</span><span>推送 ${esc(it.pushed)}</span>`,
        badge: g => `<span class="topic-pill">#${esc(g.id)}</span>`,
      });
    }
    filter.querySelectorAll("button").forEach(b => b.addEventListener("click", ()=>{
      active = b.dataset.topic;
      filter.querySelectorAll("button").forEach(x => {
        const on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      draw();
    }));
    document.addEventListener("vc:desclang", draw);
    draw();

    const staleGroups = T.topics.filter(g => g.stale).length;
    const ageDays = T.fetchedAt ? (Date.now() - new Date(T.fetchedAt).getTime()) / 86400000 : 0;
    let warn = "";
    if(staleGroups) warn += `有 ${staleGroups} 个 topic 本次抓取失败，当前显示上次缓存。`;
    if(ageDays > 2) warn += `数据已超过 2 天未更新（上次 ${T.updated}），可能略有滞后。`;
    const foot = document.getElementById("topicsFoot");
    if(foot) foot.textContent = `共 ${total} 个仓库 · ${T.topics.length} 个 topic · 筛选口径：近 ${T.windowDays} 天有推送、按星标降序 · 更新时间 ${T.updated}（北京时间）· 数据来源 GitHub Search API${warn ? " · " + warn : ""}`;
  })();

  /* ---------- GitHub Trending 渲染 ---------- */
  (function(){
    const R = window.__TRENDING;
    const box = document.getElementById("trendingList");
    if(!box || !R || !R.periods){
      if(box) box.innerHTML = `<div class="topic-warn">Trending 数据暂未加载，请确认 <code>data/trending.js</code> 已部署。</div>`;
      return;
    }
    const seg = document.getElementById("periodSeg");
    const sourceLink = document.getElementById("sourceLink");
    let period = "daily";
    const dailyCount = (R.periods.daily && R.periods.daily.items || []).length;
    document.getElementById("navN-trending").textContent = dailyCount;

    function fmtDelta(n){
      return "+" + (Number(n) || 0).toLocaleString("zh-CN");
    }
    function draw(){
      const p = R.periods[period];
      const items = p && p.items || [];
      document.getElementById("trendingTotal").textContent = items.length;
      document.getElementById("trendingUpdatedLabel").textContent = "更新 " + R.updated;
      if(sourceLink){
        sourceLink.href = period === "daily" ? R.source : R.source + "?since=" + period;
      }
      if(!items.length){
        box.innerHTML = `<div class="topic-warn">该周期暂无数据，下次更新时会自动补齐。</div>`;
      } else {
        box.innerHTML = `<div class="repo-list">${items.map(it => `
          <a class="trend-row" href="${cleanURL(it)}" target="_blank" rel="noopener noreferrer">
            <span class="trend-rank">${it.rank}</span>
            <div>
              <div class="trend-top">
                <span class="repo-name">${esc(it.repo)}</span>
                <span class="trend-delta">${fmtDelta(it.delta)} ${esc(p.zh)}</span>
                <span class="repo-star">★ ${fmtStar(it.stars)}</span>
              </div>
              <p class="trend-desc"${descTitle(it)}>${esc(descOf(it))}</p>
              <div class="trend-meta">
                <span><span class="lang-dot" style="--lang:${esc(it.langColor || "#8b98aa")}"></span>${esc(it.lang || "—")}</span>
                <span>Fork ${Number(it.forks || 0).toLocaleString("zh-CN")}</span>
              </div>
            </div>
          </a>`).join("")}</div>`;
      }
      const ageDays = R.fetchedAt ? (Date.now() - new Date(R.fetchedAt).getTime()) / 86400000 : 0;
      let warn = "";
      if(p && p.stale) warn += "本次抓取失败，当前显示上次缓存。";
      if(ageDays > 2) warn += `数据已超过 2 天未更新（上次 ${R.updated}）。`;
      const foot = document.getElementById("trendingFoot");
      if(foot) foot.textContent = `来源 ${R.source} · 当前显示「${esc(p ? p.zh : "")}」榜（${items.length} 条）· 更新时间 ${R.updated}（北京时间）${warn ? " · " + warn : ""}`;
    }

    seg.querySelectorAll("button").forEach(b => b.addEventListener("click", ()=>{
      period = b.dataset.period;
      seg.querySelectorAll("button").forEach(x => {
        const on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      draw();
    }));
    document.addEventListener("vc:desclang", draw);
    draw();
  })();

  /* ---------- 简介语言切换 ---------- */
  syncLangBtns();
  document.querySelectorAll("[data-lang-btn]").forEach(b => b.addEventListener("click", ()=>{
    descLang = descLang === "zh" ? "en" : "zh";
    try{ localStorage.setItem("vc-desc-lang", descLang); }catch(e){}
    syncLangBtns();
    document.dispatchEvent(new CustomEvent("vc:desclang"));
  }));

  /* ---------- 视图路由与导航 ---------- */
  (function initRouter(){
    const TABS = ["dict", "cheat", "skills", "mcp", "topics", "trending"];
    const mobileNav = document.getElementById("mobileNav");
    const views = Array.from(document.querySelectorAll(".view"));
    const navLinks = Array.from(document.querySelectorAll("[data-nav]"));

    /* 顶栏高度由 CSS 变量按断点给定；这里只测量移动端横向导航高度，供锚点滚动留白使用。
       注意不要把顶栏与移动导航高度回写到 --topbar-h，否则 .topbar 的 height 会自引用递增。 */
    function syncBarHeights(){
      const mh = mobileNav && getComputedStyle(mobileNav).display !== "none" ? mobileNav.offsetHeight : 0;
      document.documentElement.style.setProperty("--mnav-h", mh + "px");
    }
    syncBarHeights();
    addEventListener("resize", syncBarHeights);
    addEventListener("load", syncBarHeights);

    function parseHash(){
      const h = location.hash || "";
      if(h.indexOf("#/") === 0){
        const t = h.slice(2).replace(/\/+$/, "");
        return TABS.indexOf(t) >= 0 ? {tab:t} : {tab:"dict"};
      }
      if(h.indexOf("#e-") === 0) return {tab:"dict", anchor:h.slice(1)};
      const legacy = {"#skills":"skills","#mcp":"mcp","#topics":"topics","#cheat":"cheat","#trending":"trending"};
      if(legacy[h]) return {tab:legacy[h]};
      if(h.length > 1){
        const el = document.getElementById(h.slice(1));
        if(el && el.closest(".view")) return {tab:el.closest(".view").dataset.tab, anchor:h.slice(1)};
      }
      return {tab:"dict"};
    }

    function apply(tab, anchor, moveToTop){
      views.forEach(v => { v.hidden = v.dataset.tab !== tab; });
      navLinks.forEach(a => {
        const on = a.dataset.nav === tab;
        a.classList.toggle("active", on);
        if(on) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      document.body.dataset.tab = tab;
      const sr = document.getElementById("srStatus");
      if(sr){
        const label = (document.querySelector(`[data-nav="${tab}"]`) || {}).textContent || tab;
        sr.textContent = "已切换到：" + label.replace(/\d+/g,"").trim();
      }
      if(anchor){
        requestAnimationFrame(() => {
          const el = document.getElementById(anchor);
          if(el) el.scrollIntoView({block:"start", behavior:"auto"});
        });
      } else if(moveToTop){
        window.scrollTo({top:0, behavior:"auto"});
      }
    }

    navLinks.forEach(a => a.addEventListener("click", ()=>{
      const target = "#/" + a.dataset.nav;
      if(location.hash === target){
        apply(a.dataset.nav, null, false);
        window.scrollTo({top:0, behavior:"smooth"});
      }
    }));

    addEventListener("hashchange", ()=>{
      const r = parseHash();
      apply(r.tab, r.anchor, true);
      if(!r.anchor) syncBarHeights();
    });

    const init = parseHash();
    apply(init.tab, init.anchor, false);
    syncBarHeights();
  })();
})();
