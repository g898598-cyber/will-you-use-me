/* =========================================================
   쓸 것인가 말 것인가 — MVP app
   단일 파일 · 의존성 없음
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- data ---------------- */
  const DIMS = [
    { key: "cre",  label: "창의 기획" },
    { key: "pro",  label: "문제 해결" },
    { key: "exe",  label: "실행력" },
    { key: "col",  label: "협업" },
    { key: "ai",   label: "AI 활용" },
    { key: "grit", label: "지속력" }
  ];

  const STRENGTH = {
    cre:  "새로운 관점으로 판을 다시 짜는 힘",
    pro:  "복잡한 문제를 구조로 바꾸는 힘",
    exe:  "생각을 결과물로 바꾸는 추진력",
    col:  "사람을 움직이고 신뢰를 쌓는 힘",
    ai:   "AI를 도구 이상으로 쓰는 레버리지",
    grit: "끝까지 붙잡고 완성하는 힘"
  };
  const RISK = {
    cre:  "익숙한 방식에 머물면 기획이 단조로워질 수 있어요.",
    pro:  "문제가 꼬였을 때 원인 파악보다 실행이 앞설 수 있어요.",
    exe:  "계획이 길어지면 시작이 늦어질 수 있어요.",
    col:  "혼자 처리하려다 협업 기회를 놓칠 수 있어요.",
    ai:   "도구 활용이 늦으면 반복 업무에 시간을 씁니다.",
    grit: "흥미가 식으면 마무리가 약해질 수 있어요."
  };
  const MISSION = {
    cre:  { title: "아이디어 3개", text: "하루 10분, ‘만약 ~라면?’을 3개 적어 보기" },
    pro:  { title: "문제 정의", text: "오늘의 문제를 한 문장으로 쓰고 원인 3가지 적기" },
    exe:  { title: "5분 시작", text: "미뤄 둔 일의 첫 행동을 5분만 지금 시작하기" },
    col:  { title: "요약해 돌려주기", text: "상대 의견을 내 말로 요약해 되돌려 주기 (하루 1회)" },
    ai:   { title: "AI 초안", text: "오늘 할 일 하나를 AI에게 초안으로 맡기고 다듬기" },
    grit: { title: "3일 연속", text: "가장 작은 미션 하나를 3일 연속 체크하기" }
  };

  const TYPES = {
    TAI: { name: "전략적 개척자", emoji: "🧭", line: "생각을 생각으로 끝내지 않고, AI까지 붙여 결과로 만드는 사람입니다.", roles: ["프로덕트 매니저", "사업기획", "그로스"] },
    TAi: { name: "신중한 설계자", emoji: "🛡️", line: "근거 없이는 움직이지 않고, 판을 설계한 뒤 조용히 완성하는 사람입니다.", roles: ["데이터 분석", "전략기획", "품질관리"] },
    TaI: { name: "협업형 전략가", emoji: "🤝", line: "큰 그림을 그리면서 사람을 모아 함께 도달하는 사람입니다.", roles: ["프로젝트 리드", "HR", "파트너십"] },
    Tai: { name: "묵직한 분석가", emoji: "📊", line: "말보다 숫자로 증명하고, 맡은 일을 오래 붙잡고 완성하는 사람입니다.", roles: ["재무·회계", "리서치", "운영"] },
    tAI: { name: "현장형 실행가", emoji: "⚡", line: "일단 작게 만들어 돌려보고, 빠르게 고쳐 더 좋게 만드는 사람입니다.", roles: ["마케팅", "영업", "스타트업 전반"] },
    tAi: { name: "꼼꼼한 검증가", emoji: "🔍", line: "빠르게 하되 한 번 더 확인하고, 허점을 먼저 찾아내는 사람입니다.", roles: ["QA", "회계·감사", "운영관리"] },
    taI: { name: "팀을 살리는 실행가", emoji: "🌱", line: "옆 사람이 일하고 싶게 만들고, 팀의 속도를 끌어올리는 사람입니다.", roles: ["고객성공", "HRD", "팀 리드"] },
    tai: { name: "조용한 장인", emoji: "🛠️", line: "한 우물을 깊게 파서 대체하기 어려운 결과를 내는 사람입니다.", roles: ["개발", "콘텐츠 제작", "전문직"] }
  };

  const QUESTIONS = [
    {
      q: "새 프로젝트를 맡았을 때, 가장 먼저 하는 일은?",
      a: [
        { t: "목표와 성공 기준부터 표로 정리한다", d: { pro: 2, cre: 1 }, ax: { T: 1 } },
        { t: "일단 30분 안에 초안을 만들어 돌려 본다", d: { exe: 2, grit: 1 }, ax: { T: -1 } },
        { t: "쓸 수 있는 AI 도구부터 붙여 본다", d: { ai: 2, exe: 1 }, ax: {} },
        { t: "관련 자료와 사례를 모아 지도를 그린다", d: { cre: 2, ai: 1 }, ax: { T: 1 } }
      ]
    },
    {
      q: "함께 일할 사람이 정해졌을 때, 나의 방식은?",
      a: [
        { t: "먼저 각자 역할과 일정을 맞춘다", d: { col: 2, pro: 1 }, ax: { A: 1 } },
        { t: "내 몫을 조용히 끝내 놓고 공유한다", d: { grit: 2, exe: 1 }, ax: { A: -1 } },
        { t: "대화로 분위기를 풀고 아이디어를 끌어낸다", d: { col: 2, cre: 1 }, ax: { A: 1 } },
        { t: "회의 대신 문서로 정리해 공유한다", d: { pro: 2, col: 1 }, ax: { A: -1 } }
      ]
    },
    {
      q: "AI를 업무에 쓸 때, 나와 가장 가까운 것은?",
      a: [
        { t: "거의 모든 단계에서 먼저 써 본다", d: { ai: 2, exe: 1 }, ax: { I: 1 } },
        { t: "초안은 맡기고 결론은 내가 검증한다", d: { ai: 2, pro: 1 }, ax: { I: 1 } },
        { t: "민감한 정보는 빼고 필요한 곳에만 쓴다", d: { ai: 1, grit: 1 }, ax: { I: -1 } },
        { t: "AI 없이 직접 하는 편이 빠르다", d: { exe: 2, grit: 1 }, ax: { I: -1 } }
      ]
    },
    {
      q: "마감 3일 전, 계획이 어긋났다. 그때 나는?",
      a: [
        { t: "우선순위를 다시 짜고 범위를 줄인다", d: { pro: 2, grit: 1 }, ax: { T: 1 } },
        { t: "될 때까지 밀어붙인다", d: { exe: 2, grit: 1 }, ax: { T: -1 } },
        { t: "주변에 도움을 요청해 병렬로 돌린다", d: { col: 2, pro: 1 }, ax: {} },
        { t: "새로운 방법으로 빠르게 우회한다", d: { cre: 2, exe: 1 }, ax: { T: -1 } }
      ]
    },
    {
      q: "내가 가장 편한 작업 방식은?",
      a: [
        { t: "여럿이 실시간으로 부딪히며 만드는 것", d: { col: 2, cre: 1 }, ax: { A: 1 } },
        { t: "혼자 깊게 몰입해 완성하는 것", d: { grit: 2, pro: 1 }, ax: { A: -1 } },
        { t: "오전엔 혼자, 오후엔 함께 — 둘 다", d: { col: 1, grit: 1, exe: 1 }, ax: { A: 1 } },
        { t: "도구와 자동화로 혼자 처리하는 것", d: { ai: 2, exe: 1 }, ax: { A: -1 } }
      ]
    },
    {
      q: "새로운 기술이 나오면 어떻게 하나?",
      a: [
        { t: "베타부터 써 보고 후기를 남긴다", d: { ai: 2, cre: 1 }, ax: { I: 1 } },
        { t: "공식 문서와 한계를 먼저 읽는다", d: { pro: 2, ai: 1 }, ax: { I: -1 } },
        { t: "업무에 붙일 방법을 바로 실험한다", d: { ai: 2, exe: 1 }, ax: { I: 1 } },
        { t: "검증된 것만 안정적으로 쓴다", d: { grit: 2, pro: 1 }, ax: { I: -1 } }
      ]
    },
    {
      q: "좋은 결과를 만드는 힘은 무엇이라고 생각하나?",
      a: [
        { t: "치밀한 설계와 판단", d: { pro: 2, cre: 1 }, ax: { T: 1 } },
        { t: "빠른 실행과 반복", d: { exe: 2, grit: 1 }, ax: { T: -1 } },
        { t: "사람을 움직이는 관계", d: { col: 2, cre: 1 }, ax: {} },
        { t: "꾸준히 버티는 힘", d: { grit: 2, exe: 1 }, ax: { T: -1 } }
      ]
    },
    {
      q: "1년 뒤, 나는 어디에 있고 싶나?",
      a: [
        { t: "새 사업·프로젝트를 이끌고 있다", d: { cre: 1, pro: 1, exe: 1 }, ax: { T: 1, I: 1 } },
        { t: "AI와 일하는 방식을 완전히 바꿔 놓았다", d: { ai: 2, exe: 1 }, ax: { I: 1, A: 1 } },
        { t: "팀을 키워 더 큰 일을 맡고 있다", d: { col: 2, pro: 1 }, ax: { A: 1 } },
        { t: "한 분야의 전문가로 더 깊어졌다", d: { grit: 2, pro: 1 }, ax: { A: -1, I: -1 } }
      ]
    }
  ];

  const MAXPTS = {};
  DIMS.forEach(function (d) {
    MAXPTS[d.key] = QUESTIONS.reduce(function (sum, q) {
      return sum + Math.max.apply(null, q.a.map(function (o) { return o.d[d.key] || 0; }));
    }, 0);
  });

  /* ---------------- helpers ---------------- */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  const clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  function scoreColor(s) { return s >= 85 ? "high" : s >= 75 ? "mid" : "low"; }

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage may be off */ }
    return null;
  }

  /* ---------------- compute ---------------- */
  function computeResult(answers) {
    const pts = {}; const ax = { T: 0, A: 0, I: 0 };
    DIMS.forEach(function (d) { pts[d.key] = 0; });

    answers.forEach(function (optIndex, qi) {
      const opt = QUESTIONS[qi].a[optIndex];
      if (!opt) return;
      Object.keys(opt.d).forEach(function (k) { pts[k] += opt.d[k]; });
      Object.keys(opt.ax || {}).forEach(function (k) { ax[k] += opt.ax[k]; });
    });

    const dims = {};
    DIMS.forEach(function (d) {
      const max = MAXPTS[d.key] || 1;
      dims[d.key] = clamp(72 + Math.round(Math.pow(pts[d.key] / max, 0.55) * 26), 72, 98);
    });

    const weights = { cre: 0.15, pro: 0.2, exe: 0.2, col: 0.15, ai: 0.15, grit: 0.15 };
    let overall = 0;
    DIMS.forEach(function (d) { overall += dims[d.key] * weights[d.key]; });
    overall = Math.round(overall);

    const t = ax.T > 0 ? "T" : ax.T < 0 ? "t" : (dims.cre + dims.pro >= dims.exe + dims.grit ? "T" : "t");
    const a = ax.A > 0 ? "A" : ax.A < 0 ? "a" : (dims.col >= 82 ? "A" : "a");
    const i = ax.I > 0 ? "I" : ax.I < 0 ? "i" : (dims.ai >= 82 ? "I" : "i");
    const code = t + a + i;

    const sorted = DIMS.slice().sort(function (x, y) { return dims[y.key] - dims[x.key]; });
    const top = sorted.slice(0, 2).map(function (d) { return d.key; });
    const low = sorted.slice(-2).reverse().map(function (d) { return d.key; });

    return { code: code, type: TYPES[code], dims: dims, overall: overall, top: top, low: low, ts: Date.now() };
  }

  function fitMetrics(dims) {
    return {
      job: Math.round(dims.pro * 0.35 + dims.exe * 0.35 + dims.grit * 0.3),
      team: Math.round(dims.col * 0.7 + dims.ai * 0.3),
      growth: Math.round(dims.grit * 0.5 + dims.cre * 0.25 + dims.ai * 0.25)
    };
  }

  /* ---------------- router ---------------- */
  const VIEWS = { home: "view-home", test: "view-test", result: "view-result", biz: "view-biz", pricing: "view-biz" };
  let currentResult = store("wtu_result") || null;
  let currentView = "home";

  function showView(name, opts) {
    if (name === "result" && !currentResult) name = "test";
    if (name === "test") { startTest(); }
    const viewId = VIEWS[name] || "view-home";
    $$(".view").forEach(function (v) { v.classList.remove("is-active"); });
    const el = document.getElementById(viewId);
    if (el) el.classList.add("is-active");
    currentView = name;

    $$("[data-nav]").forEach(function (a) {
      a.classList.toggle("is-current", a.getAttribute("data-nav") === (name === "result" ? "test" : name));
    });

    if (name === "pricing") {
      requestAnimationFrame(function () {
        const p = document.getElementById("pricing");
        if (p) window.scrollTo({ top: p.getBoundingClientRect().top + window.scrollY - 70, behavior: "auto" });
      });
    } else if (!(opts && opts.keepScroll)) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    if (name === "result") animateResultBars();
  }

  function onHash() {
    const h = (location.hash || "#home").replace("#", "");
    showView(VIEWS[h] ? h : "home");
  }

  /* ---------------- test ---------------- */
  let answers = [];
  let qIndex = 0;

  function startTest() {
    answers = [];
    qIndex = 0;
    const quiz = $("#quizCard"), an = $("#analyzing");
    if (quiz) quiz.hidden = false;
    if (an) an.hidden = true;
    renderQuestion();
  }

  function renderQuestion() {
    const q = QUESTIONS[qIndex];
    const qEl = $("#quizQuestion"), idx = $("#quizIndex"), opts = $("#options");
    if (!q || !qEl || !opts) return;
    idx.textContent = "Q" + (qIndex + 1);
    qEl.textContent = q.q;
    opts.innerHTML = "";
    const keys = ["A", "B", "C", "D"];
    q.a.forEach(function (o, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option" + (answers[qIndex] === i ? " is-picked" : "");
      b.innerHTML = '<span class="key" aria-hidden="true">' + keys[i] + "</span><span>" + o.t + "</span>";
      b.addEventListener("click", function () {
        answers[qIndex] = i;
        $$(".option", opts).forEach(function (x) { x.classList.remove("is-picked"); });
        b.classList.add("is-picked");
        setTimeout(function () {
          if (qIndex < QUESTIONS.length - 1) { qIndex++; renderQuestion(); }
          else { finishTest(); }
        }, 180);
      });
      opts.appendChild(b);
    });
    $("#progressText").textContent = (qIndex + 1) + " / " + QUESTIONS.length;
    $("#progressFill").style.width = ((qIndex + 1) / QUESTIONS.length * 100) + "%";
    const bar = $("#progressBar");
    bar.setAttribute("aria-valuenow", String(qIndex));
    $("#btnBack").hidden = qIndex === 0;
  }

  function finishTest() {
    $("#progressFill").style.width = "100%";
    $("#progressText").textContent = QUESTIONS.length + " / " + QUESTIONS.length;
    $("#quizCard").hidden = true;
    const an = $("#analyzing");
    an.hidden = false;
    window.scrollTo({ top: 120, behavior: "smooth" });
    const subs = ["대화 패턴 정리", "강점 신호 추출", "리스크 항목 확인", "유형 캐릭터 매칭"];
    let n = 0;
    $("#analyzingSub").textContent = subs[0];
    const timer = setInterval(function () {
      n++;
      if (n >= subs.length) { clearInterval(timer); return; }
      $("#analyzingSub").textContent = subs[n];
    }, 380);

    setTimeout(function () {
      clearInterval(timer);
      currentResult = computeResult(answers);
      store("wtu_result", currentResult);
      renderResult(currentResult);
      location.hash = "#result";
      an.hidden = true;
    }, 1650);
  }

  /* ---------------- result ---------------- */
  function renderResult(r) {
    if (!r) return;
    $("#resScore").textContent = r.overall;
    $("#resTotal").textContent = r.overall;
    $("#resCode").textContent = r.code;
    $("#resType").textContent = r.type.name;
    $("#resLine").textContent = r.type.line;

    $("#resTags").innerHTML = r.type.roles.slice(0, 2).map(function (x) {
      return '<span class="kw">#' + x + "</span>";
    }).join("");

    $("#resBars").innerHTML = DIMS.map(function (d) {
      const s = r.dims[d.key];
      return '<div class="bar-row ' + (s < 78 ? "low" : "") + '">' +
        "<span>" + d.label + "</span><b>" + s + "점</b>" +
        '<div class="bar-track"><div class="bar-fill" data-w="' + s + '"></div></div>' +
        "</div>";
    }).join("");

    $("#resStrengths").innerHTML = r.top.map(function (k) {
      const d = DIMS.filter(function (x) { return x.key === k; })[0];
      return '<span class="kw">' + d.label + " · " + STRENGTH[k] + "</span>";
    }).join("");

    $("#resRisks").innerHTML = r.low.map(function (k) {
      const d = DIMS.filter(function (x) { return x.key === k; })[0];
      return '<div class="risk-item"><i class="r-ic" aria-hidden="true"></i><div><b>' + d.label + " " + r.dims[k] + "점</b>" + RISK[k] + "</div></div>";
    }).join("");

    const saved = store("wtu_missions") || {};
    $("#resMissions").innerHTML = r.low.map(function (k) {
      const m = MISSION[k];
      const id = "mission_" + k;
      return '<li><label class="mission"><input type="checkbox" id="' + id + '" data-key="' + k + '"' +
        (saved[k] ? " checked" : "") + '><span><em>' + m.title + "</em>" + m.text + "</span></label></li>";
    }).join("");
    $$("#resMissions input").forEach(function (cb) {
      cb.addEventListener("change", function () {
        const s = store("wtu_missions") || {};
        s[cb.getAttribute("data-key")] = cb.checked;
        store("wtu_missions", s);
        if (cb.checked) toast("미션 시작! 내일도 체크해 보세요.");
      });
    });

    $("#btnNativeShare").hidden = !(navigator.share);
  }

  function animateResultBars() {
    requestAnimationFrame(function () {
      setTimeout(function () {
        $$("#resBars .bar-fill").forEach(function (f) {
          f.style.width = f.getAttribute("data-w") + "%";
        });
      }, 60);
    });
  }

  /* ---------------- share ---------------- */
  function shareText(r) {
    const lines = DIMS.map(function (d) { return d.label + " " + r.dims[d.key]; }).join(" · ");
    return "내 AI 성향 스코어 " + r.overall + "/100\n" +
      r.code + " · " + r.type.name + "\n" + lines + "\n\n" +
      "1분이면 나도: " + location.origin + location.pathname;
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let line = "";
    words.forEach(function (w) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line); line = w;
      } else { line = test; }
    });
    if (line) lines.push(line);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawShareCard(r) {
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const font = '"Pretendard Variable", Pretendard, "Malgun Gothic", sans-serif';

    // background
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#0A2A1F"); g.addColorStop(0.55, "#0F5132"); g.addColorStop(1, "#0B2E22");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.8, 120, 40, W * 0.8, 120, 620);
    glow.addColorStop(0, "rgba(214,242,107,.22)"); glow.addColorStop(1, "rgba(214,242,107,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    // header
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#D6F26B";
    roundRect(ctx, 72, 66, 84, 84, 24); ctx.fill();
    ctx.fillStyle = "#0B2E22";
    ctx.font = "900 38px " + font; ctx.textAlign = "center";
    ctx.fillText("91", 114, 112);
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 34px " + font;
    ctx.fillText("쓸 것인가 말 것인가", 178, 96);
    ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.font = "600 22px " + font;
    ctx.fillText("WHO TO USE · AI PROFILE", 179, 132);

    // score
    ctx.textAlign = "center";
    ctx.fillStyle = "#D6F26B"; ctx.font = "900 210px " + font;
    ctx.fillText(String(r.overall), W / 2 - 32, 400);
    ctx.fillStyle = "rgba(214,242,107,.62)"; ctx.font = "800 44px " + font;
    ctx.fillText("/100", W / 2 + 150, 470);

    // type chip
    ctx.font = "900 30px " + font;
    const codeW = ctx.measureText(r.code).width + 44;
    ctx.fillStyle = "#D6F26B";
    roundRect(ctx, W / 2 - 300, 540, codeW, 56, 14); ctx.fill();
    ctx.fillStyle = "#0B2E22"; ctx.textAlign = "left";
    ctx.fillText(r.code, W / 2 - 300 + 22, 570);

    ctx.fillStyle = "#FFFFFF"; ctx.font = "900 46px " + font;
    ctx.fillText(r.type.name, W / 2 - 300 + codeW + 18, 570);

    // line
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,.78)"; ctx.font = "600 28px " + font;
    const lines = wrapText(ctx, r.type.line, 800);
    lines.forEach(function (ln, i) { ctx.fillText(ln, W / 2, 646 + i * 42); });

    // bars
    const top = 736;
    ctx.textAlign = "left";
    DIMS.forEach(function (d, i) {
      const y = top + i * 74;
      const s = r.dims[d.key];
      ctx.fillStyle = "rgba(255,255,255,.72)"; ctx.font = "700 25px " + font;
      ctx.fillText(d.label, 110, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#D6F26B"; ctx.font = "900 25px " + font;
      ctx.fillText(s + "점", 970, y);
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(255,255,255,.14)";
      roundRect(ctx, 110, y + 18, 860, 12, 6); ctx.fill();
      ctx.fillStyle = s < 78 ? "#E7B15F" : "#3FD09A";
      roundRect(ctx, 110, y + 18, Math.max(10, 860 * s / 100), 12, 6); ctx.fill();
    });

    // footer
    ctx.fillStyle = "rgba(255,255,255,.10)";
    roundRect(ctx, 72, 1210, 936, 84, 22); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 28px " + font; ctx.textAlign = "center";
    ctx.fillText("1분이면 나도 진단할 수 있어요", W / 2, 1244);
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = "600 22px " + font;
    const url = location.origin.replace(/^https?:\/\//, "") + location.pathname;
    ctx.fillText(url, W / 2, 1278);

    return c;
  }

  function downloadCard() {
    if (!currentResult) return;
    drawShareCard(currentResult).toBlob(function (blob) {
      if (!blob) { toast("이미지 저장을 지원하지 않는 브라우저예요."); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "쓸것인가말것인가_" + currentResult.code + "_" + currentResult.overall + ".png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast("결과 카드를 저장했어요. SNS에 올려 보세요!");
    }, "image/png");
  }

  async function copyText() {
    if (!currentResult) return;
    const text = shareText(currentResult);
    try {
      await navigator.clipboard.writeText(text);
      toast("결과 텍스트를 복사했어요.");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("결과 텍스트를 복사했어요."); }
      catch (err) { toast("복사에 실패했어요. 화면을 직접 선택해 주세요."); }
      ta.remove();
    }
  }

  async function nativeShare() {
    if (!currentResult) return;
    const text = shareText(currentResult);
    try {
      await navigator.share({ title: "쓸 것인가 말 것인가", text: text });
    } catch (e) { /* user cancelled */ }
  }

  /* ---------------- B2B demo ---------------- */
  const CANDIDATES = [
    {
      name: "김서연", role: "프로덕트 매니저 · 5년", code: "TAI", stage: "1차 면접",
      dims: { cre: 96, pro: 94, exe: 88, col: 85, ai: 92, grit: 90 },
      line: "기획·문제해결·AI 협업이 모두 높고, 실행까지 이어지는 유형입니다.",
      risks: ["협업 85점 — 주도권이 강해 회의에서 발언이 몰릴 수 있음", "마감 직전 세부 검수는 놓칠 수 있어 QA 파트너 권장"],
      questions: ["가장 어려웠던 우선순위 조정 사례와 판단 기준은?", "AI에게 맡기지 않은 업무가 있다면 왜인가?", "동료가 반대한 기획을 설득한 방식은?"],
      evidence: ["동의 기반 AI 대화 요약", "업무 산출물 3건", "자기평가 설문"]
    },
    {
      name: "박준호", role: "퍼포먼스 마케팅 · 3년", code: "tAI", stage: "서류 통과",
      dims: { cre: 82, pro: 79, exe: 96, col: 78, ai: 93, grit: 88 },
      line: "빠르게 만들고 빠르게 고치는 현장형. 실험 속도가 강점입니다.",
      risks: ["문제 해결 79점 — 지표가 흔들릴 때 원인 분석이 얕을 수 있음", "협업 78점 — 혼자 밀어붙이는 경향"],
      questions: ["실패한 캠페인과 그 원인을 어떻게 분석했나?", "다른 팀과 충돌했을 때 어떻게 풀었나?", "AI로 자동화한 업무와 절감 시간은?"],
      evidence: ["동의 기반 AI 대화 요약", "캠페인 성과표", "자기평가 설문"]
    },
    {
      name: "이하늘", role: "데이터 분석 · 4년", code: "TAi", stage: "최종 면접",
      dims: { cre: 88, pro: 95, exe: 80, col: 76, ai: 89, grit: 92 },
      line: "근거를 끝까지 확인하는 설계자. 정확도가 필요한 자리에 맞습니다.",
      risks: ["실행 80점 — 완벽을 기다리다 시작이 늦어질 수 있음", "협업 76점 — 문서 중심 소통으로 속도가 처질 수 있음"],
      questions: ["분석 결과를 의사결정에 연결한 사례는?", "속도와 정확도가 충돌하면 무엇을 택하나?", "비전문가에게 결과를 설명한 방식은?"],
      evidence: ["동의 기반 AI 대화 요약", "분석 리포트 2건", "자기평가 설문"]
    },
    {
      name: "최민지", role: "HR · 6년", code: "taI", stage: "서류 통과",
      dims: { cre: 80, pro: 82, exe: 86, col: 97, ai: 84, grit: 90 },
      line: "사람을 움직이는 힘이 가장 큰 유형. 팀의 온도를 올립니다.",
      risks: ["문제 해결 82점 — 갈등 상황에서 관계를 우선하다 기준이 흐려질 수 있음", "AI 활용 84점 — 자동화 여지는 아직 남아 있음"],
      questions: ["조직 갈등을 중재한 경험은?", "채용 기준을 데이터로 바꾼 사례는?", "반복 업무를 줄인 방법은?"],
      evidence: ["동의 기반 AI 대화 요약", "조직 진단 결과", "자기평가 설문"]
    },
    {
      name: "정우성", role: "백엔드 개발 · 7년", code: "tai", stage: "추가 검증",
      dims: { cre: 76, pro: 88, exe: 84, col: 68, ai: 78, grit: 96 },
      line: "한 우물을 깊게 파는 장인형. 난도 높은 기술 과제에 강합니다.",
      risks: ["협업 68점 — 단독 몰입이 길어지면 공유가 늦어질 수 있음", "AI 활용 78점 — 도구 도입이 보수적"],
      questions: ["가장 오래 붙잡은 기술 과제와 해결 과정은?", "지식 공유를 어떻게 하는 편인가?", "AI 코딩 도구에 대한 생각은?"],
      evidence: ["동의 기반 AI 대화 요약", "코드 기여 기록", "자기평가 설문"]
    }
  ];

  function overallOf(c) {
    const w = { cre: 0.15, pro: 0.2, exe: 0.2, col: 0.15, ai: 0.15, grit: 0.15 };
    let s = 0; DIMS.forEach(function (d) { s += c.dims[d.key] * w[d.key]; });
    return Math.round(s);
  }

  let selectedCandidate = -1;
  const decisions = {};

  function renderApplicants() {
    const list = $("#applicantList");
    if (!list) return;
    list.innerHTML = CANDIDATES.map(function (c, i) {
      const s = overallOf(c);
      const cls = s >= 85 ? "" : s >= 78 ? " mid" : " low";
      return '<button type="button" role="option" aria-selected="' + (i === selectedCandidate) + '" class="applicant' +
        (i === selectedCandidate ? " is-active" : "") + '" data-i="' + i + '">' +
        '<span class="a-avatar">' + c.name.charAt(0) + "</span>" +
        '<span class="a-main"><span class="a-name">' + c.name +
        ' <span class="a-flag">' + c.code + "</span></span>" +
        '<span class="a-role">' + c.role + "</span></span>" +
        '<span class="a-score' + cls + '" aria-label="종합 ' + s + '점">' + s + "</span>" +
        "</button>";
    }).join("");
    $$(".applicant", list).forEach(function (b) {
      b.addEventListener("click", function () {
        selectedCandidate = Number(b.getAttribute("data-i"));
        renderApplicants();
        renderJudge();
        if (window.innerWidth < 980) {
          const jp = document.getElementById("judgePanel");
          if (jp) setTimeout(function () { window.scrollTo({ top: jp.getBoundingClientRect().top + window.scrollY - 66, behavior: "smooth" }); }, 80);
        }
      });
    });
  }

  function renderJudge() {
    const body = $("#judgeBody"), empty = $("#judgeEmpty");
    if (!body) return;
    if (selectedCandidate < 0) {
      empty.hidden = false; body.hidden = true; return;
    }
    empty.hidden = true; body.hidden = false;
    const c = CANDIDATES[selectedCandidate];
    const s = overallOf(c);
    const m = fitMetrics(c.dims);
    const type = TYPES[c.code];
    const state = decisions[c.name];

    body.innerHTML =
      '<button type="button" class="j-back" id="jBack">← 지원자 목록</button>' +
      '<div class="j-top">' +
        '<div class="j-headline" aria-hidden="true"><span class="j-bubble">' + s + "</span><span class=\"j-caret\"></span>" +
        '<span class="j-avatar"><svg viewBox="0 0 120 120"><circle cx="60" cy="44" r="24" fill="#CFE9DC"/><path d="M16 112c0-24.3 19.7-44 44-44s44 19.7 44 44z" fill="#CFE9DC"/></svg></span></div>' +
        '<div class="j-info"><div class="j-name">' + c.name + ' <span class="chip chip-ghost">' + c.stage + "</span></div>" +
          '<div class="j-meta">' + c.role + " · 동의 기반 리포트</div>" +
          '<div class="j-type"><span class="type-code">' + c.code + '</span><span class="type-name">' + type.name + "</span></div>" +
        "</div>" +
        (state ? '<div class="j-state">' + state + "</div>" : "") +
      "</div>" +
      '<p class="j-line">' + c.line + "</p>" +
      '<div class="j-bars">' +
        '<div class="bar-row"><span>직무 적합도</span><b>' + m.job + '점</b><div class="bar-track"><div class="bar-fill" data-w="' + m.job + '"></div></div></div>' +
        '<div class="bar-row"><span>협업 지수</span><b>' + m.team + '점</b><div class="bar-track"><div class="bar-fill" data-w="' + m.team + '"></div></div></div>' +
        '<div class="bar-row"><span>성장 가능성</span><b>' + m.growth + '점</b><div class="bar-track"><div class="bar-fill" data-w="' + m.growth + '"></div></div></div>' +
      "</div>" +
      '<div class="j-cols">' +
        '<div class="j-box"><h3>강점 신호</h3><ul>' +
          DIMS.slice().sort(function (a, b) { return c.dims[b.key] - c.dims[a.key]; }).slice(0, 3).map(function (d) {
            return "<li>" + d.label + " " + c.dims[d.key] + "점 — " + STRENGTH[d.key] + "</li>";
          }).join("") +
        "</ul></div>" +
        '<div class="j-box risk"><h3>확인할 리스크</h3><ul>' +
          c.risks.map(function (x) { return "<li>" + x + "</li>"; }).join("") +
        "</ul></div>" +
      "</div>" +
      '<div class="j-box" style="margin-top:12px"><h3>추천 면접 질문</h3><ul>' +
        c.questions.map(function (x) { return "<li>" + x + "</li>"; }).join("") +
      "</ul></div>" +
      '<div class="j-evidence">' + c.evidence.map(function (x) { return "<span>✓ " + x + "</span>"; }).join("") + "</div>" +
      '<div class="j-actions">' +
        '<button type="button" class="btn btn-dark" data-d="서류 합격">서류 합격</button>' +
        '<button type="button" class="btn btn-outline" data-d="보류">보류</button>' +
        '<button type="button" class="btn btn-outline" data-d="추가 검증">추가 검증</button>' +
        '<span class="hint">최종 판단은 담당자가 합니다</span>' +
      "</div>";

    requestAnimationFrame(function () {
      $$("#judgeBody .bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
    });

    const back = $("#jBack");
    if (back) back.addEventListener("click", function () {
      selectedCandidate = -1;
      renderApplicants();
      renderJudge();
      const lp = document.getElementById("applicantList");
      if (lp) window.scrollTo({ top: lp.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
    });

    $$("#judgeBody [data-d]").forEach(function (b) {
      b.addEventListener("click", function () {
        decisions[c.name] = b.getAttribute("data-d");
        renderApplicants();
        renderJudge();
        toast(c.name + " 님 → " + b.getAttribute("data-d") + " (데모 · 저장되지 않음)");
      });
    });
  }

  /* ---------------- lead form ---------------- */
  function initLeadForm() {
    const form = $("#leadForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = {};
      ["company", "name", "contact"].forEach(function (k) {
        data[k] = (form.elements[k].value || "").trim();
      });
      if (!data.company || !data.name || !data.contact) {
        toast("회사명·담당자·연락처를 모두 적어 주세요.");
        return;
      }
      store("wtu_lead", data);
      const msg = $("#leadMsg");
      msg.hidden = false;
      msg.textContent = "접수되었습니다 (데모). " + data.company + " · " + data.name + " 님, 실제 출시 후 연락드릴게요.";
      form.reset();
    });
  }

  /* ---------------- sample strip ---------------- */
  function renderSamples() {
    const el = $("#sampleStrip");
    if (!el) return;
    const samples = [
      { n: "김서연", r: "PM · 91", t: "TAI 전략적 개척자" },
      { n: "박준호", r: "마케팅 · 88", t: "tAI 현장형 실행가" },
      { n: "이하늘", r: "데이터 · 84", t: "TAi 신중한 설계자" },
      { n: "최민지", r: "HR · 86", t: "taI 팀을 살리는 실행가" },
      { n: "정우성", r: "개발 · 79", t: "tai 조용한 장인" }
    ];
    el.innerHTML = samples.map(function (s) {
      const num = s.r.split(" · ")[1];
      return '<div class="sample"><span class="s-score">' + num + '</span><span class="s-meta"><b>' + s.n + "</b><small>" + s.t + "</small></span></div>";
    }).join("");
  }

  /* ---------------- init ---------------- */
  function init() {
    renderSamples();
    renderApplicants();
    renderJudge();
    initLeadForm();

    if (currentResult) renderResult(currentResult);

    $("#btnBack").addEventListener("click", function () {
      if (qIndex > 0) { qIndex--; renderQuestion(); }
    });
    $("#btnDownload").addEventListener("click", downloadCard);
    $("#btnCopy").addEventListener("click", copyText);
    $("#btnNativeShare").addEventListener("click", nativeShare);

    window.addEventListener("hashchange", onHash);
    onHash();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
