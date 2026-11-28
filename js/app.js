/* Family blog + SQL course — routing, i18n (zh/en/vi), in-browser SQLite, exercise checking */
(function () {
  "use strict";

  // ---------- small storage helpers (per-viewer conveniences only) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

  // ---------- i18n ----------
  const LANGS = ["zh", "en", "vi"];
  const UI = {
    home: { zh: "首页", en: "Home", vi: "Trang chủ" },
    posts: { zh: "全部文章", en: "All posts", vi: "Tất cả bài viết" },
    latest: { zh: "最新文章", en: "Latest posts", vi: "Bài viết mới nhất" },
    series: { zh: "系列", en: "Series", vi: "Chuỗi bài" },
    sqlCourse: { zh: "SQL 学习笔记", en: "SQL Study Notes", vi: "Ghi chép học SQL" },
    courseHome: { zh: "课程目录", en: "Course overview", vi: "Tổng quan khóa học" },
    playground: { zh: "SQL 练习场", en: "SQL Playground", vi: "Sân chơi SQL" },
    lesson: { zh: "第 {n} 课", en: "Lesson {n}", vi: "Bài {n}" },
    readMore: { zh: "阅读全文 →", en: "Read more →", vi: "Đọc tiếp →" },
    backPosts: { zh: "← 返回文章列表", en: "← Back to all posts", vi: "← Quay lại danh sách" },
    run: { zh: "运行", en: "Run", vi: "Chạy" },
    check: { zh: "提交检查", en: "Check answer", vi: "Kiểm tra" },
    hint: { zh: "提示", en: "Hint", vi: "Gợi ý" },
    showSol: { zh: "查看图解答案", en: "Show illustrated solution", vi: "Xem lời giải minh họa" },
    hideSol: { zh: "收起答案", en: "Hide solution", vi: "Ẩn lời giải" },
    reset: { zh: "重置", en: "Reset", vi: "Đặt lại" },
    tryIt: { zh: "试一试", en: "Try it", vi: "Thử ngay" },
    rows: { zh: "{n} 行", en: "{n} row(s)", vi: "{n} dòng" },
    noRows: { zh: "执行成功，没有返回行。", en: "Ran successfully — no rows returned.", vi: "Chạy thành công — không có dòng nào được trả về." },
    correct: { zh: "✅ 答对了！结果与参考答案一致。", en: "✅ Correct! Your result matches the expected output.", vi: "✅ Chính xác! Kết quả khớp với đáp án." },
    wrongCols: { zh: "❌ 列数不对：你返回了 {a} 列，期望 {b} 列。", en: "❌ Wrong number of columns: you returned {a}, expected {b}.", vi: "❌ Sai số cột: bạn trả về {a} cột, cần {b} cột." },
    wrongRows: { zh: "❌ 行数不对：你返回了 {a} 行，期望 {b} 行。", en: "❌ Wrong number of rows: you returned {a}, expected {b}.", vi: "❌ Sai số dòng: bạn trả về {a} dòng, cần {b} dòng." },
    wrongVals: { zh: "❌ 行数和列数都对，但有数据不一致。检查一下筛选条件或计算。", en: "❌ Right shape, but some values differ. Check your filters or calculations.", vi: "❌ Đúng số dòng và cột nhưng có giá trị khác. Hãy kiểm tra điều kiện lọc hoặc phép tính." },
    wrongOrder: { zh: "❌ 数据对了，但顺序不对 —— 这题要求排序。", en: "❌ The data is right but the order isn't — this exercise requires sorting.", vi: "❌ Dữ liệu đúng nhưng thứ tự sai — bài này yêu cầu sắp xếp." },
    emptyInput: { zh: "先写一条 SQL 再提交吧。", en: "Write a query first.", vi: "Hãy viết một câu SQL trước đã." },
    solved: { zh: "已完成", en: "Solved", vi: "Đã giải" },
    exercises: { zh: "练习题", en: "Exercises", vi: "Bài tập" },
    exercisesIntro: {
      zh: "在编辑器里写 SQL，点 <b>运行</b> 查看结果，点 <b>提交检查</b> 自动判题。快捷键 <code>Ctrl/⌘ + Enter</code> 运行。每次运行都基于全新的示例数据库，可以放心修改数据。",
      en: "Write SQL in the editor, press <b>Run</b> to see the result and <b>Check answer</b> to grade it. Shortcut: <code>Ctrl/⌘ + Enter</code> runs. Every run uses a fresh copy of the sample database, so feel free to modify data.",
      vi: "Viết SQL trong ô soạn thảo, bấm <b>Chạy</b> để xem kết quả và <b>Kiểm tra</b> để chấm điểm. Phím tắt: <code>Ctrl/⌘ + Enter</code> để chạy. Mỗi lần chạy đều dùng một bản sao mới của cơ sở dữ liệu mẫu, nên cứ thoải mái sửa dữ liệu.",
    },
    expected: { zh: "期望结果", en: "Expected result", vi: "Kết quả mong đợi" },
    answerSql: { zh: "参考答案", en: "Reference solution", vi: "Lời giải tham khảo" },
    howItWorks: { zh: "图解思路", en: "How it works", vi: "Cách hoạt động" },
    checkQuery: { zh: "（判题时会在你的语句之后运行：{q}）", en: "(After your statements the grader runs: {q})", vi: "(Sau câu lệnh của bạn, hệ thống sẽ chạy: {q})" },
    afterCheck: { zh: "执行后用于判题的查询结果", en: "Result of the grading query after your statements", vi: "Kết quả của truy vấn chấm điểm sau câu lệnh của bạn" },
    prev: { zh: "上一课", en: "Previous", vi: "Bài trước" },
    next: { zh: "下一课", en: "Next", vi: "Bài sau" },
    progress: { zh: "SQL 已完成 {a}/{b} 题", en: "SQL: {a}/{b} solved", vi: "SQL: đã giải {a}/{b}" },
    level: {
      1: { zh: "入门", en: "Easy", vi: "Dễ" },
      2: { zh: "进阶", en: "Medium", vi: "Trung bình" },
      3: { zh: "挑战", en: "Hard", vi: "Khó" },
    },
    dbLoading: { zh: "正在加载浏览器内的 SQLite…", en: "Loading in-browser SQLite…", vi: "Đang tải SQLite trong trình duyệt…" },
    dbFail: { zh: "SQLite 加载失败，请检查网络后刷新。", en: "Failed to load SQLite. Check your connection and reload.", vi: "Không tải được SQLite. Hãy kiểm tra mạng rồi tải lại trang." },
    schemaTitle: { zh: "示例数据库", en: "Sample database", vi: "Cơ sở dữ liệu mẫu" },
    pgIntro: { zh: "自由练习：这里可以对示例数据库运行任何 SQL。", en: "Free practice: run any SQL against the sample database.", vi: "Luyện tập tự do: chạy bất kỳ câu SQL nào trên cơ sở dữ liệu mẫu." },
    writeHere: { zh: "在这里写你的 SQL", en: "Write your SQL here", vi: "Viết câu SQL của bạn ở đây" },
    startL1: { zh: "开始第 1 课 →", en: "Start Lesson 1 →", vi: "Bắt đầu Bài 1 →" },
    topics: { zh: "个知识点", en: "topics", vi: "chủ đề" },
    exCount: { zh: "道练习题", en: "exercises", vi: "bài tập" },
    diagrams: { zh: "张图解", en: "diagrams", vi: "hình minh họa" },
    solvedCount: { zh: "道已完成", en: "solved", vi: "đã giải" },
    path: { zh: "学习路线", en: "Learning path", vi: "Lộ trình học" },
    courseIntro: {
      zh: "从零开始图解学 SQL。每个知识点都配一张原理图和 3 道练习题，所有练习都能直接在浏览器里运行并自动判题，答案附带分步图解。",
      en: "Learn SQL from scratch, visually. Every topic has a diagram and three exercises that run in your browser with automatic grading; every solution has a step-by-step walkthrough.",
      vi: "Học SQL từ con số 0 bằng hình ảnh. Mỗi chủ đề có một hình minh họa và ba bài tập chạy ngay trên trình duyệt, tự động chấm điểm; mỗi lời giải đều có hướng dẫn từng bước.",
    },
    schemaText: {
      zh: "所有例子和练习都使用同一个小型公司数据库：<code>departments</code>（部门）、<code>employees</code>（员工）、<code>customers</code>（客户）和 <code>orders</code>（订单）。数据量很小，方便你肉眼核对结果。",
      en: "Every example and exercise uses the same small company database: <code>departments</code>, <code>employees</code>, <code>customers</code> and <code>orders</code>. It's tiny on purpose, so you can verify results by eye.",
      vi: "Mọi ví dụ và bài tập đều dùng chung một cơ sở dữ liệu công ty nhỏ: <code>departments</code> (phòng ban), <code>employees</code> (nhân viên), <code>customers</code> (khách hàng) và <code>orders</code> (đơn hàng). Dữ liệu cố ý nhỏ để bạn dễ kiểm tra kết quả bằng mắt.",
    },
    schemaCap: {
      zh: "<b>图：</b>示例数据库的四张表与它们之间的关系（PK = 主键，FK = 外键）。",
      en: "<b>Figure:</b> the four sample tables and how they relate (PK = primary key, FK = foreign key).",
      vi: "<b>Hình:</b> bốn bảng mẫu và quan hệ giữa chúng (PK = khóa chính, FK = khóa ngoại).",
    },
    schemaRef: { zh: "<b>参考：</b>可用的表和字段。", en: "<b>Reference:</b> available tables and columns.", vi: "<b>Tham khảo:</b> các bảng và cột có thể dùng." },
    inBrowser: {
      zh: "数据库在你的浏览器里运行（SQLite via sql.js），不需要安装任何东西。",
      en: "The database runs in your browser (SQLite via sql.js) — nothing to install.",
      vi: "Cơ sở dữ liệu chạy ngay trong trình duyệt của bạn (SQLite qua sql.js) — không cần cài đặt gì.",
    },
    seriesCard: {
      zh: "{l} 课 · {e} 道练习 · 图解答案 · 含真实数据库",
      en: "{l} lessons · {e} exercises · illustrated solutions · real database",
      vi: "{l} bài · {e} bài tập · lời giải minh họa · CSDL thực",
    },
    truncated: { zh: "仅显示前 {n} 行", en: "showing the first {n}", vi: "chỉ hiển thị {n} dòng đầu" },
    realLoading: { zh: "正在下载真实数据库 Chinook（约 1 MB）…", en: "Downloading the real Chinook database (~1 MB)…", vi: "Đang tải cơ sở dữ liệu thực Chinook (~1 MB)…" },
    realDb: { zh: "真实数据库实战", en: "Real database", vi: "Cơ sở dữ liệu thực" },
    dbCompany: { zh: "公司示例库（小）", en: "Company sample (small)", vi: "Mẫu công ty (nhỏ)" },
    dbChinook: { zh: "Chinook 音乐商店（真实）", en: "Chinook music store (real)", vi: "Cửa hàng nhạc Chinook (thực)" },
    realIntro: {
      zh: "学完基础后，用一个<b>真实规模</b>的数据库练手：Chinook 音乐商店有 11 张表、约 15,000 行数据（艺术家、专辑、曲目、客户、发票、员工），在浏览器里直接运行。",
      en: "After the basics, practise on a <b>real-sized</b> database: the Chinook music store has 11 tables and ~15,000 rows (artists, albums, tracks, customers, invoices, employees), running right in your browser.",
      vi: "Sau phần cơ bản, hãy luyện tập trên một cơ sở dữ liệu <b>quy mô thực</b>: cửa hàng nhạc Chinook có 11 bảng và ~15.000 dòng (nghệ sĩ, album, bài hát, khách hàng, hóa đơn, nhân viên), chạy ngay trong trình duyệt.",
    },
    footer: { zh: "用 ❤️ 制作 · 中文 / English / Tiếng Việt", en: "Made with ❤️ · 中文 / English / Tiếng Việt", vi: "Làm bằng ❤️ · 中文 / English / Tiếng Việt" },
  };

  const detect = () => {
    const n = (navigator.language || "").toLowerCase();
    return n.startsWith("zh") ? "zh" : n.startsWith("vi") ? "vi" : "en";
  };
  let lang = store.get("lang", null);
  if (!LANGS.includes(lang)) lang = detect();

  const L = (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[lang] ?? obj.en ?? obj.zh);
  const t = (key, vars) => {
    let s = L(typeof key === "string" ? UI[key] : key);
    if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
    return s;
  };
  const fmtDate = (d) => {
    try { return new Date(d + "T00:00:00").toLocaleDateString({ zh: "zh-CN", en: "en-US", vi: "vi-VN" }[lang], { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return d; }
  };

  // ---------- SQLite (sql.js) ----------
  let SQL = null;
  const sqlReady = (typeof initSqlJs === "function")
    ? initSqlJs({ locateFile: (f) => "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/" + f })
        .then((s) => (SQL = s))
        .catch((e) => { console.error(e); return null; })
    : Promise.resolve(null);

  // Real database (Chinook music store, MIT license) — downloaded once, on first use.
  let chinookBytes = null, chinookPromise = null;
  function loadChinook() {
    if (!chinookPromise) {
      chinookPromise = fetch("data/chinook.sqlite")
        .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); })
        .then((b) => (chinookBytes = new Uint8Array(b)))
        .catch((e) => { console.error(e); chinookPromise = null; return null; });
    }
    return chinookPromise;
  }

  function freshDb(dbName) {
    if (dbName === "chinook") return new SQL.Database(chinookBytes);
    const db = new SQL.Database();
    db.run(SEED_SQL);
    return db;
  }

  // Runs one or more statements on a fresh db; returns the last result set
  // (or the result of checkSql when given, for INSERT/UPDATE/DELETE exercises).
  function runSql(sql, checkSql, dbName) {
    const db = freshDb(dbName);
    try {
      const res = db.exec(sql);
      let last = res.length ? res[res.length - 1] : { columns: [], values: [] };
      if (checkSql) {
        const c = db.exec(checkSql);
        last = c.length ? c[c.length - 1] : { columns: [], values: [] };
      }
      return { ok: true, columns: last.columns, values: last.values };
    } catch (e) {
      return { ok: false, error: String(e.message || e) };
    } finally {
      db.close();
    }
  }

  // ---------- rendering helpers ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const KW = "SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|AS|ORDER|BY|GROUP|HAVING|LIMIT|OFFSET|DISTINCT|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|ON|USING|UNION|ALL|EXCEPT|INTERSECT|CASE|WHEN|THEN|ELSE|END|WITH|RECURSIVE|OVER|PARTITION|ROWS|RANGE|BETWEEN|PRECEDING|FOLLOWING|UNBOUNDED|CURRENT|ROW|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|REFERENCES|DEFAULT|ASC|DESC|LIKE|EXISTS|TRUE|FALSE|INTEGER|TEXT|REAL";
  const FN = "COUNT|SUM|AVG|MIN|MAX|ROUND|COALESCE|IFNULL|NULLIF|UPPER|LOWER|LENGTH|SUBSTR|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|NTILE|FIRST_VALUE|STRFTIME|DATE|CAST|ABS|TRIM|REPLACE";
  const tokenRe = new RegExp(
    "(--[^\\n]*)|('(?:[^']|'')*')|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(" + FN + ")(?=\\s*\\()|\\b(" + KW + ")\\b", "gi"
  );
  function highlight(sql) {
    let out = "", last = 0, m;
    tokenRe.lastIndex = 0;
    while ((m = tokenRe.exec(sql))) {
      out += esc(sql.slice(last, m.index));
      const cls = m[1] ? "cmt" : m[2] ? "str" : m[3] ? "num" : m[4] ? "fn" : "kw";
      out += '<span class="tok-' + cls + '">' + esc(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    return out + esc(sql.slice(last));
  }
  const codeBlock = (sql) => '<pre class="code">' + highlight(sql.trim()) + "</pre>";

  function tableHtml(res) {
    if (!res.ok) return '<pre class="error-box">⚠️ ' + esc(res.error) + "</pre>";
    if (!res.columns.length) return '<div class="result-meta">' + t("noRows") + "</div>";
    let h = '<div class="result-wrap"><table class="result"><thead><tr>';
    res.columns.forEach((c) => (h += "<th>" + esc(c) + "</th>"));
    h += "</tr></thead><tbody>";
    const MAX = 200;
    res.values.slice(0, MAX).forEach((row) => {
      h += "<tr>";
      row.forEach((v) => {
        if (v === null) h += '<td class="null">NULL</td>';
        else if (typeof v === "number") h += '<td class="num">' + esc(Number.isInteger(v) ? v : Math.round(v * 100) / 100) + "</td>";
        else h += "<td>" + esc(v) + "</td>";
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    h += '<div class="result-meta">' + t("rows", { n: res.values.length }) +
      (res.values.length > MAX ? " · " + t("truncated", { n: MAX }) : "") + "</div>";
    return h;
  }

  // ---------- answer comparison ----------
  const norm = (v) => (v === null ? "∅" : typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v));
  function compare(user, expected, ordered) {
    if (!user.ok) return { ok: false, msg: "⚠️ " + user.error };
    if (user.columns.length !== expected.columns.length)
      return { ok: false, msg: t("wrongCols", { a: user.columns.length, b: expected.columns.length }) };
    if (user.values.length !== expected.values.length)
      return { ok: false, msg: t("wrongRows", { a: user.values.length, b: expected.values.length }) };
    const a = user.values.map((r) => JSON.stringify(r.map(norm)));
    const b = expected.values.map((r) => JSON.stringify(r.map(norm)));
    const same = (x, y) => x.every((v, i) => v === y[i]);
    if (ordered) {
      if (same(a, b)) return { ok: true, msg: t("correct") };
      if (same([...a].sort(), [...b].sort())) return { ok: false, msg: t("wrongOrder") };
      return { ok: false, msg: t("wrongVals") };
    }
    return same([...a].sort(), [...b].sort()) ? { ok: true, msg: t("correct") } : { ok: false, msg: t("wrongVals") };
  }

  // ---------- progress ----------
  let solved = store.get("solved", {});
  const totalEx = LESSONS.reduce((n, l) => n + l.exercises.length, 0);
  const exKey = (lesson, i) => lesson.id + ":" + i;
  function markSolved(key) { solved[key] = true; store.set("solved", solved); renderChrome(); }
  const solvedCount = () => Object.keys(solved).filter((k) => solved[k]).length;
  const dots = (lesson) => lesson.exercises.map((_, i) => '<i class="' + (solved[exKey(lesson, i)] ? "on" : "") + '"></i>').join("");
  const sortedPosts = () => [...POSTS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  // ---------- chrome: sidebar, header ----------
  const $ = (s, el = document) => el.querySelector(s);
  function renderChrome() {
    document.documentElement.lang = { zh: "zh-CN", en: "en", vi: "vi" }[lang];
    document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    $("#siteTitle").textContent = L(SITE.title);
    $("#progressPill").textContent = t("progress", { a: solvedCount(), b: totalEx });

    const r = currentRoute();
    const link = (href, active, icon, label, extra) =>
      '<a href="' + href + '" class="' + (active ? "active" : "") + '"><span class="num">' + icon + "</span><span>" + label + "</span>" + (extra || "") + "</a>";
    let h = link("#/", r.page === "home", "⌂", t("home"));
    h += link("#/posts", r.page === "posts" || r.page === "post", "✎", t("posts"));
    h += "<h4>" + t("sqlCourse") + "</h4>";
    h += link("#/sql", r.page === "sql", "◎", t("courseHome"));
    LESSONS.forEach((l, i) => {
      if (l.db === "chinook" && (i === 0 || LESSONS[i - 1].db !== "chinook")) h += "<h4>" + t("realDb") + "</h4>";
      h += link("#/lesson/" + l.id, r.id === l.id && r.page === "lesson", i + 1, esc(L(l.title)), '<span class="done-dots">' + dots(l) + "</span>");
    });
    h += link("#/playground", r.page === "playground", "▶", t("playground"));
    $("#sidebar").innerHTML = h;
  }

  // ---------- routing ----------
  function currentRoute() {
    const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
    if (page === "lesson" && LESSONS.some((l) => l.id === id)) return { page, id };
    if (page === "post" && POSTS.some((p) => p.id === id)) return { page, id };
    if (["posts", "sql", "playground"].includes(page)) return { page };
    return { page: "home" };
  }

  function render() {
    const r = currentRoute();
    renderChrome();
    const titleBits = [L(SITE.title)];
    if (r.page === "lesson") { const l = LESSONS.find((x) => x.id === r.id); renderLesson(l); titleBits.unshift(L(l.title)); }
    else if (r.page === "post") { const p = POSTS.find((x) => x.id === r.id); renderPost(p); titleBits.unshift(L(p.title)); }
    else if (r.page === "posts") { renderPosts(); titleBits.unshift(t("posts")); }
    else if (r.page === "sql") { renderCourse(); titleBits.unshift(t("sqlCourse")); }
    else if (r.page === "playground") { renderPlayground(); titleBits.unshift(t("playground")); }
    else renderHome();
    document.title = titleBits.join(" · ");
    document.body.classList.remove("nav-open");
    window.scrollTo(0, 0);
  }

  // ---------- runnable widgets ----------
  function wireEditor(textarea, onRun) {
    textarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun(); }
      else if (e.key === "Tab") {
        e.preventDefault();
        const s = textarea.selectionStart, en = textarea.selectionEnd;
        textarea.value = textarea.value.slice(0, s) + "  " + textarea.value.slice(en);
        textarea.selectionStart = textarea.selectionEnd = s + 2;
      }
    });
  }

  async function withDb(outEl, fn, dbName) {
    if (!SQL) {
      outEl.innerHTML = '<div class="result-meta">' + t("dbLoading") + "</div>";
      await sqlReady;
      if (!SQL) { outEl.innerHTML = '<pre class="error-box">' + t("dbFail") + "</pre>"; return; }
    }
    if (dbName === "chinook" && !chinookBytes) {
      outEl.innerHTML = '<div class="result-meta">' + t("realLoading") + "</div>";
      await loadChinook();
      if (!chinookBytes) { outEl.innerHTML = '<pre class="error-box">' + t("dbFail") + "</pre>"; return; }
    }
    fn();
  }

  const figure = (src, caption) =>
    '<figure class="figure"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + L(caption) + "</figcaption></figure>";

  const tagChips = (p) => '<span class="tags">' + (p.tags || []).map((g) => '<span class="tag">' + esc(L(TAGS[g] || g)) + "</span>").join("") + "</span>";
  const postItem = (p) =>
    '<a class="post-item' + (p.cover ? " has-cover" : "") + '" href="#/post/' + p.id + '">' + (p.cover ? '<img class="post-thumb" src="' + p.cover + '" alt="" loading="lazy">' : "") +
    '<div><div class="post-meta">' + fmtDate(p.date) + tagChips(p) + "</div><h3>" +
    esc(L(p.title)) + "</h3><p>" + esc(L(p.summary)) + '</p><span class="more">' + t("readMore") + "</span></div></a>";

  // ---------- pages ----------
  function renderHome() {
    let h = '<div class="article wide">';
    h += '<section class="hero home-hero"><div><div class="eyebrow">中文 · English · Tiếng Việt</div><h1>' + esc(L(SITE.title)) + "</h1><p>" + esc(L(SITE.tagline)) +
      "</p></div>" + (SITE.cover ? '<img class="hero-cover" src="' + SITE.cover + '" alt="">' : "") + "</section>";

    h += "<h2>" + t("series") + "</h2>";
    h += '<a class="series-card" href="#/sql"><img src="images/where.svg" alt=""><div><div class="eyebrow">SQL</div><h3>' + t("sqlCourse") +
      "</h3><p>" + t("courseIntro") + '</p><div class="post-meta">' + t("seriesCard", { l: LESSONS.length, e: totalEx }) + " · " + t("progress", { a: solvedCount(), b: totalEx }) + "</div></div></a>";

    h += "<h2>" + t("latest") + '</h2><div class="post-list">' + sortedPosts().slice(0, 5).map(postItem).join("") + "</div>";
    h += '<p><a href="#/posts">' + t("posts") + " →</a></p>";
    h += '<p class="footer">' + t("footer") + "</p></div>";
    $("#content").innerHTML = h;
  }

  function renderPosts() {
    $("#content").innerHTML = '<div class="article"><div class="eyebrow">BLOG</div><h1>' + t("posts") + '</h1><div class="post-list">' +
      sortedPosts().map(postItem).join("") + '</div><p class="footer">' + t("footer") + "</p></div>";
  }

  function renderPost(p) {
    $("#content").innerHTML = '<article class="article"><p><a href="#/posts">' + t("backPosts") + '</a></p><div class="post-meta">' + fmtDate(p.date) + tagChips(p) +
      "</div><h1>" + esc(L(p.title)) + '</h1><div class="post-body">' + L(p.body) + '</div><p class="footer">' + t("footer") + "</p></article>";
  }

  function renderCourse() {
    let h = '<div class="article wide"><section class="hero"><div class="eyebrow">SQL · ' + t("courseHome").toUpperCase() + "</div><h1>" + t("sqlCourse") + "</h1><p>" + t("courseIntro") + "</p>";
    h += '<div class="btn-row"><a class="btn primary" href="#/lesson/' + LESSONS[0].id + '">' + t("startL1") + '</a><a class="btn" href="#/playground">' + t("playground") + "</a></div>";
    h += '<div class="stats"><div class="stat"><b>' + LESSONS.length + "</b><span>" + t("topics") + '</span></div><div class="stat"><b>' + totalEx + "</b><span>" + t("exCount") +
      '</span></div><div class="stat"><b>' + (LESSONS.length + 1) + "</b><span>" + t("diagrams") + '</span></div><div class="stat"><b>' + solvedCount() + "</b><span>" + t("solvedCount") + "</span></div></div></section>";
    h += "<h2>" + t("path") + '</h2><div class="cards">';
    LESSONS.forEach((l, i) => {
      h += '<a class="card" href="#/lesson/' + l.id + '"><div class="num">' + String(i + 1).padStart(2, "0") + "</div><h3>" + esc(L(l.title)) + "</h3><p>" + esc(L(l.summary)) +
        '</p><div class="card-foot">' + dots(l) + "</div></a>";
    });
    h += "</div><h2>" + t("schemaTitle") + "</h2><p>" + t("schemaText") + "</p>" + figure("images/schema.svg", UI.schemaCap);
    const firstReal = LESSONS.find((l) => l.db === "chinook");
    if (firstReal) {
      h += "<h2>" + t("realDb") + "</h2><p>" + t("realIntro") + '</p><p><a class="btn primary" href="#/lesson/' + firstReal.id + '">' + esc(L(firstReal.title)) + " →</a></p>";
    }
    h += '<p class="footer">' + t("inBrowser") + "</p></div>";
    $("#content").innerHTML = h;
  }

  function renderPlayground() {
    const inits = {
      company: "SELECT name, salary\nFROM employees\nORDER BY salary DESC;",
      chinook: "SELECT ar.Name AS artist, COUNT(*) AS albums\nFROM Album al\nJOIN Artist ar ON ar.ArtistId = al.ArtistId\nGROUP BY ar.ArtistId\nORDER BY albums DESC\nLIMIT 10;",
    };
    let dbName = store.get("pgDb", "company");
    if (!inits[dbName]) dbName = "company";
    $("#content").innerHTML = '<div class="article"><div class="eyebrow">PLAYGROUND</div><h1>' + t("playground") + '</h1><p class="lede">' + t("pgIntro") + "</p>" +
      '<div class="db-switch" role="group"><button data-db="company">' + t("dbCompany") + '</button><button data-db="chinook">' + t("dbChinook") + "</button></div>" +
      '<textarea class="editor" id="pgEditor" spellcheck="false" style="min-height:180px"></textarea>' +
      '<div class="btn-row" style="margin:10px 0"><button class="btn primary" id="pgRun">▶ ' + t("run") + '</button><span class="kbd-hint">Ctrl/⌘ + Enter</span></div>' +
      '<div class="ex-output" id="pgOut"></div><div id="pgFig"></div></div>';
    const ed = $("#pgEditor"), out = $("#pgOut");
    const select = (name) => {
      dbName = name;
      store.set("pgDb", name);
      document.querySelectorAll(".db-switch button").forEach((b) => b.classList.toggle("active", b.dataset.db === name));
      ed.value = store.get("pg:" + name, inits[name]);
      out.innerHTML = "";
      $("#pgFig").innerHTML = name === "chinook" ? figure("images/chinook.svg", UI.schemaRef) : figure("images/schema.svg", UI.schemaRef);
    };
    document.querySelectorAll(".db-switch button").forEach((b) => (b.onclick = () => select(b.dataset.db)));
    select(dbName);
    const run = () => withDb(out, () => { store.set("pg:" + dbName, ed.value); out.innerHTML = tableHtml(runSql(ed.value, null, dbName)); }, dbName);
    $("#pgRun").onclick = run;
    wireEditor(ed, run);
  }

  function renderLesson(lesson) {
    const idx = LESSONS.indexOf(lesson);
    const dbName = lesson.db;
    const c = $("#content");
    let h = '<article class="article">';
    h += '<div class="eyebrow">' + t("lesson", { n: idx + 1 }).toUpperCase() + "</div>";
    h += "<h1>" + esc(L(lesson.title)) + "</h1>";
    h += '<p class="lede">' + esc(L(lesson.summary)) + "</p>";

    lesson.sections.forEach((s, si) => {
      if (s.h) h += "<h2>" + L(s.h) + "</h2>";
      if (s.html) h += L(s.html);
      if (s.code) h += codeBlock(s.code);
      if (s.figure) h += figure(s.figure, s.caption);
      if (s.callout) h += '<div class="callout' + (s.warn ? " warn" : "") + '">' + L(s.callout) + "</div>";
      if (s.example) {
        h += '<div class="example"><div class="ex-note">' + L(s.example.note) + "</div>" + codeBlock(s.example.sql) +
          '<div class="ex-actions"><button class="btn primary" data-try="' + si + '">▶ ' + t("tryIt") + '</button></div><div class="ex-output" data-out="' + si + '"></div></div>';
      }
    });

    h += '<h2 id="exercises">' + t("exercises") + "</h2><p>" + t("exercisesIntro") + "</p>";
    lesson.exercises.forEach((ex, i) => {
      const key = exKey(lesson, i);
      h += '<div class="exercise' + (solved[key] ? " solved" : "") + '" data-i="' + i + '">' +
        '<div class="ex-head"><span class="ex-badge">' + (idx + 1) + "." + (i + 1) + '</span><span class="ex-title">' + esc(L(ex.title)) +
        '</span><span class="ex-level">' + t(UI.level[i + 1]) + '</span><span class="ex-status">' + (solved[key] ? "✓ " + t("solved") : "") + "</span></div>" +
        '<div class="ex-body"><p class="ex-prompt">' + L(ex.prompt) + (ex.check ? ' <small class="muted">' + t("checkQuery", { q: "<code>" + esc(ex.check) + "</code>" }) + "</small>" : "") + "</p>" +
        '<textarea class="editor" spellcheck="false"></textarea>' +
        '<div class="btn-row"><button class="btn" data-act="run">▶ ' + t("run") + '</button><button class="btn primary" data-act="check">' + t("check") +
        '</button><button class="btn ghost" data-act="hint">💡 ' + t("hint") + '</button><button class="btn ghost" data-act="sol">📖 ' + t("showSol") +
        '</button><button class="btn ghost" data-act="reset">↺ ' + t("reset") + "</button></div>" +
        '<div class="feedback hidden"></div><div class="hint-box hidden">' + L(ex.hint) + '</div><div class="ex-output"></div>' +
        '<div class="solution hidden"></div></div></div>';
    });

    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    h += '<nav class="pager">' +
      (prev ? '<a href="#/lesson/' + prev.id + '"><small>← ' + t("prev") + "</small>" + esc(L(prev.title)) + "</a>" : '<span class="placeholder"></span>') +
      (next ? '<a class="next" href="#/lesson/' + next.id + '"><small>' + t("next") + " →</small>" + esc(L(next.title)) + "</a>" : '<span class="placeholder"></span>') +
      "</nav></article>";
    c.innerHTML = h;

    c.querySelectorAll("[data-try]").forEach((btn) => {
      const si = btn.dataset.try;
      const out = c.querySelector('[data-out="' + si + '"]');
      btn.onclick = () => withDb(out, () => (out.innerHTML = tableHtml(runSql(lesson.sections[si].example.sql, null, dbName))), dbName);
    });

    c.querySelectorAll(".exercise").forEach((box) => {
      const i = +box.dataset.i, ex = lesson.exercises[i], key = exKey(lesson, i);
      const ed = $(".editor", box), out = $(".ex-output", box), fb = $(".feedback", box), sol = $(".solution", box);
      const draftKey = "draft:" + key;
      const starter = "-- " + t("writeHere") + "\n";
      ed.value = store.get(draftKey, starter);
      ed.addEventListener("input", () => store.set(draftKey, ed.value));

      const run = () => withDb(out, () => { fb.classList.add("hidden"); out.innerHTML = tableHtml(runSql(ed.value, ex.check, dbName)); }, dbName);
      const check = () => withDb(out, () => {
        if (!ed.value.replace(/--[^\n]*/g, "").trim()) { fb.className = "feedback bad"; fb.textContent = t("emptyInput"); return; }
        const user = runSql(ed.value, ex.check, dbName);
        const r = compare(user, runSql(ex.solution, ex.check, dbName), ex.ordered);
        out.innerHTML = tableHtml(user);
        fb.className = "feedback " + (r.ok ? "ok" : "bad");
        fb.textContent = r.msg;
        if (r.ok) {
          box.classList.add("solved");
          $(".ex-status", box).textContent = "✓ " + t("solved");
          markSolved(key);
        }
      }, dbName);
      wireEditor(ed, run);
      box.querySelector('[data-act="run"]').onclick = run;
      box.querySelector('[data-act="check"]').onclick = check;
      box.querySelector('[data-act="hint"]').onclick = () => $(".hint-box", box).classList.toggle("hidden");
      box.querySelector('[data-act="reset"]').onclick = () => { ed.value = starter; store.set(draftKey, starter); out.innerHTML = ""; fb.classList.add("hidden"); };
      const solBtn = box.querySelector('[data-act="sol"]');
      solBtn.onclick = () => withDb(sol, () => {
        const open = !sol.classList.toggle("hidden");
        solBtn.textContent = "📖 " + (open ? t("hideSol") : t("showSol"));
        if (!open) return;
        let s = "<h5>" + t("answerSql") + "</h5>" + codeBlock(ex.solution);
        if (ex.figure) s += figure(ex.figure, ex.figCaption || "");
        s += "<h5>" + t("howItWorks") + '</h5><ol class="steps">' + L(ex.steps).map((x) => "<li>" + x + "</li>").join("") + "</ol>";
        s += "<h5>" + (ex.check ? t("afterCheck") : t("expected")) + '</h5><div class="ex-output">' + tableHtml(runSql(ex.solution, ex.check, dbName)) + "</div>";
        sol.innerHTML = s;
      }, dbName);
    });
  }

  // ---------- events ----------
  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.addEventListener("click", () => { lang = b.dataset.lang; store.set("lang", lang); render(); })
  );
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-open"));
  window.addEventListener("hashchange", render);
  render();
})();
