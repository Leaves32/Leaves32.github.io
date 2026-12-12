// Rewards for the SQL course: points, a growing schnauzer, streaks, badges, confetti, sounds · 中文 / English / Tiếng Việt
// Points come straight from what is solved / read, so progress made before this feature counts too.
// Only days, best runs and the sound setting are stored on their own (localStorage key "game").
/* global window, document, schnauzer */
function makeRewards(ctx) {
  "use strict";
  const { store, L, esc, lessons, exKey, getSolved } = ctx;
  const reduced = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // ---------- words ----------
  const W = {
    pts: { zh: "分", en: "pts", vi: "điểm" },
    ok: { zh: "结果和参考答案一致", en: "Your result matches the answer", vi: "Kết quả khớp với đáp án" },
    first: { zh: "一次就对！", en: "First try!", vi: "Đúng ngay lần đầu!" },
    combo: { zh: "🔥 连对 {n} 题", en: "🔥 {n} in a row", vi: "🔥 Đúng {n} câu liên tiếp" },
    again: { zh: "又做对了一遍，记得更牢了", en: "Right again — it's sticking", vi: "Lại đúng nữa — nhớ chắc hơn rồi" },
    next: { zh: "下一题 ↓", en: "Next question ↓", vi: "Câu tiếp theo ↓" },
    jump: { zh: "下一题", en: "Next", vi: "Tiếp" },
    nextLesson: { zh: "下一课 →", en: "Next lesson →", vi: "Bài tiếp theo →" },
    stay: { zh: "留在这里", en: "Stay here", vi: "Ở lại đây" },
    hintNudge: { zh: "卡住很正常，点一下 💡 提示看看？", en: "Getting stuck is normal — try the 💡 hint?", vi: "Bị vướng là chuyện thường — thử xem 💡 gợi ý nhé?" },
    close: { zh: "差一点点，已经很接近了！", en: "So close — nearly there!", vi: "Gần đúng rồi, chỉ chút nữa thôi!" },
    kp: { zh: "这个知识点看懂了", en: "Got it", vi: "Tôi đã hiểu phần này" },
    kpDone: { zh: "已掌握", en: "Learned", vi: "Đã nắm được" },
    lessonDone: { zh: "第 {n} 课完成！", en: "Lesson {n} complete!", vi: "Hoàn thành bài {n}!" },
    lessonSub: { zh: "{n} 道题全部做对", en: "All {n} questions solved", vi: "Đã giải đúng cả {n} câu" },
    barDone: { zh: "本课完成", en: "Complete", vi: "Hoàn thành" },
    earned: { zh: "本课得分", en: "this lesson", vi: "bài này" },
    streak: { zh: "连续学习", en: "day streak", vi: "chuỗi ngày" },
    days: { zh: "{n} 天", en: "{n}", vi: "{n} ngày" },
    total: { zh: "总积分", en: "total points", vi: "tổng điểm" },
    levelUp: { zh: "升级了！Lv.{n} {name}", en: "Level up! Lv.{n} {name}", vi: "Lên cấp! Lv.{n} {name}" },
    levelSub: { zh: "你的小雪纳瑞长大了，汪！", en: "Your schnauzer has grown. Woof!", vi: "Chú schnauzer của bạn đã lớn thêm. Gâu!" },
    toNext: { zh: "再得 {n} 分变成 {icon} {name}", en: "{n} points until {icon} {name}", vi: "Còn {n} điểm nữa thành {icon} {name}" },
    maxLevel: { zh: "已经长到最高级啦！", en: "Fully grown — top level!", vi: "Đã lớn hết cỡ — cấp cao nhất!" },
    goal: { zh: "今日骨头", en: "Today's bones", vi: "Xương hôm nay" },
    goalDone: { zh: "今天的骨头集齐啦！", en: "All of today's bones collected!", vi: "Đã đủ xương hôm nay!" },
    goalSub: { zh: "今天学了 {n} 样，休息一下也可以", en: "{n} things learned today — a break is fine too", vi: "Hôm nay học {n} mục — nghỉ một chút cũng được" },
    dayFirst: { zh: "今天的第一步 ✓", en: "First step of the day ✓", vi: "Bước đầu tiên hôm nay ✓" },
    dayStreak: { zh: "连续学习 {n} 天", en: "{n} days in a row", vi: "Học {n} ngày liên tiếp" },
    badgeNew: { zh: "获得徽章：{name}", en: "New badge: {name}", vi: "Huy hiệu mới: {name}" },
    pet: { zh: "摸摸小雪纳瑞", en: "Pet the schnauzer", vi: "Vuốt ve chú schnauzer" },
    album: { zh: "成长相册", en: "Growing up", vi: "Album trưởng thành" },
    here: { zh: "现在", en: "Now", vi: "Hiện tại" },
    sayStart: { zh: "汪！今天想学什么？", en: "Woof! What shall we learn today?", vi: "Gâu! Hôm nay mình học gì nào?" },
    sayMore: { zh: "再学 {n} 样，就集齐今天的骨头啦！", en: "{n} more and we have all of today's bones!", vi: "Thêm {n} mục nữa là đủ xương hôm nay!" },
    sayDone: { zh: "骨头集齐啦，今天真棒！", en: "All bones collected. Great day!", vi: "Đủ xương rồi, hôm nay giỏi quá!" },
    panel: { zh: "我的成就", en: "My achievements", vi: "Thành tích của tôi" },
    badges: { zh: "徽章", en: "Badges", vi: "Huy hiệu" },
    week: { zh: "最近 7 天", en: "Last 7 days", vi: "7 ngày gần đây" },
    soundOn: { zh: "音效：开", en: "Sound: on", vi: "Âm thanh: bật" },
    soundOff: { zh: "音效：关", en: "Sound: off", vi: "Âm thanh: tắt" },
  };
  const PRAISE = {
    zh: ["漂亮！", "太棒了！", "完全正确！", "就是这样！", "厉害！", "汪！真聪明！"],
    en: ["Beautiful!", "Excellent!", "Spot on!", "That's it!", "Brilliant!", "Woof! Clever!"],
    vi: ["Tuyệt đẹp!", "Xuất sắc!", "Chính xác!", "Đúng rồi!", "Giỏi quá!", "Gâu! Thông minh quá!"],
  };
  const t = (k, v) => { let s = L(W[k]); for (const x in v || {}) s = s.replace("{" + x + "}", v[x]); return s; };
  let lastPraise = -1;
  const praise = () => { const a = L(PRAISE); let i; do i = Math.floor(Math.random() * a.length); while (i === lastPraise); lastPraise = i; return a[i]; };

  // ---------- points ----------
  const READ_PTS = 5, GOAL = 3;
  const exPoints = (lesson, i) => {
    const ex = lesson.exercises[i];
    if (lesson.drill) return [0, 10, 15, 20][ex.stars];
    if (lesson.review || lesson.project) return 15;
    return [10, 15, 20][i] || 15;
  };
  // A "knowledge point" = a section with an explanation plus the examples that follow it.
  const points = (lesson) => {
    const out = []; let cur = null;
    lesson.sections.forEach((s, i) => {
      if (!cur || s.h || (s.html && cur.html)) { cur = { from: i, to: i, html: !!s.html }; out.push(cur); }
      else { cur.to = i; cur.html = cur.html || !!s.html; }
    });
    return out;
  };
  const kpKey = (lesson, k) => lesson.id + "#" + k;
  let read = store.get("read", {});
  let game = Object.assign({ days: {}, bestStreak: 0, bestCombo: 0, sound: true }, store.get("game", {}));
  const save = () => { store.set("game", game); store.set("read", read); };

  const lessonPts = (l) => l.exercises.reduce((n, _, i) => n + (getSolved()[exKey(l, i)] ? exPoints(l, i) : 0), 0) +
    points(l).reduce((n, _, k) => n + (read[kpKey(l, k)] ? READ_PTS : 0), 0);
  const total = () => lessons.reduce((n, l) => n + lessonPts(l), 0);
  const maxTotal = lessons.reduce((n, l) => n + l.exercises.reduce((m, _, i) => m + exPoints(l, i), 0) + points(l).length * READ_PTS, 0);
  const doneIn = (l) => l.exercises.filter((_, i) => getSolved()[exKey(l, i)]).length;
  const complete = (l) => doneIn(l) === l.exercises.length;
  const solvedCount = () => lessons.reduce((n, l) => n + doneIn(l), 0);
  const readCount = () => lessons.reduce((n, l) => n + points(l).filter((_, k) => read[kpKey(l, k)]).length, 0);

  // ---------- levels: a schnauzer that grows up (drawn in js/schnauzer.js) ----------
  const LEVELS = [
    [0, { zh: "贪睡奶狗", en: "Sleepy pup", vi: "Cún ngái ngủ" }],
    [40, { zh: "好奇宝宝", en: "Curious pup", vi: "Cún tò mò" }],
    [120, { zh: "长出小胡子", en: "First beard", vi: "Cún mọc râu" }],
    [260, { zh: "小探险家", en: "Little explorer", vi: "Nhà thám hiểm nhí" }],
    [460, { zh: "寻骨能手", en: "Bone finder", vi: "Thợ tìm xương" }],
    [720, { zh: "领结明星", en: "Bow-tie star", vi: "Ngôi sao thắt nơ" }],
    [1050, { zh: "学霸汪", en: "Top scholar", vi: "Cún học giả" }],
    [1450, { zh: "雪纳瑞之王", en: "Schnauzer royalty", vi: "Vua schnauzer" }],
  ];
  const dogIcon = (n, mood) => schnauzer(n, { icon: true, mood });
  const level = (p = total()) => {
    let i = 0;
    while (i + 1 < LEVELS.length && p >= LEVELS[i + 1][0]) i++;
    const a = LEVELS[i], b = LEVELS[i + 1];
    return { n: i + 1, name: L(a[1]), next: b && { need: b[0] - p, icon: dogIcon(i + 2), name: L(b[1]) }, pct: b ? Math.round(100 * (p - a[0]) / (b[0] - a[0])) : 100 };
  };

  // ---------- days & streak ----------
  const dayStr = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const dayAgo = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return dayStr(d); };
  const todayItems = () => (game.days[dayAgo(0)] || []).length;
  const streak = () => {
    let n = 0, i = todayItems() ? 0 : 1;   // today not started yet: yesterday's run still stands
    while ((game.days[dayAgo(i)] || []).length) { n++; i++; }
    return n;
  };
  function logDay(key) {
    const d = dayAgo(0), list = game.days[d] || (game.days[d] = []);
    if (!list.includes(key)) list.push(key);
    const keys = Object.keys(game.days).sort();
    while (keys.length > 120) delete game.days[keys.shift()];
    game.bestStreak = Math.max(game.bestStreak, streak());
  }

  // ---------- badges ----------
  const ids = (...x) => x.map((id) => lessons.find((l) => l.id === id)).filter(Boolean);
  const bugs = [];
  lessons.forEach((l) => l.exercises.forEach((ex, i) => { if (ex.starter) bugs.push(exKey(l, i)); }));
  const totalEx = lessons.reduce((n, l) => n + l.exercises.length, 0);
  const BADGES = [
    ["first", "🎯", { zh: "第一题", en: "First answer", vi: "Câu đầu tiên" }, 1, solvedCount],
    ["read10", "📖", { zh: "看懂 10 个知识点", en: "10 topics learned", vi: "Nắm 10 phần kiến thức" }, 10, readCount],
    ["combo3", "🔥", { zh: "连对 3 题", en: "3 in a row", vi: "Đúng 3 câu liền" }, 3, () => game.bestCombo],
    ["combo6", "⚡", { zh: "连对 6 题", en: "6 in a row", vi: "Đúng 6 câu liền" }, 6, () => game.bestCombo],
    ["s10", "🥉", { zh: "做对 10 题", en: "10 solved", vi: "Giải đúng 10 câu" }, 10, solvedCount],
    ["s30", "🥈", { zh: "做对 30 题", en: "30 solved", vi: "Giải đúng 30 câu" }, 30, solvedCount],
    ["s60", "🥇", { zh: "做对 60 题", en: "60 solved", vi: "Giải đúng 60 câu" }, 60, solvedCount],
    ["d3", "📅", { zh: "连学 3 天", en: "3-day streak", vi: "Học 3 ngày liền" }, 3, () => game.bestStreak],
    ["d7", "🌈", { zh: "连学 7 天", en: "7-day streak", vi: "Học 7 ngày liền" }, 7, () => game.bestStreak],
    ["bugs", "🐞", { zh: "找错高手", en: "Bug hunter", vi: "Thợ săn lỗi" }, bugs.length, () => bugs.filter((k) => getSolved()[k]).length],
    ["join", "🔗", { zh: "JOIN 达人", en: "JOIN master", vi: "Bậc thầy JOIN" }, 4, () => ids("inner-join", "left-join", "join-drill-1", "join-drill-2").filter(complete).length],
    ["real", "🎵", { zh: "真实数据库", en: "Real database", vi: "CSDL thực" }, 2, () => ids("chinook", "chinook-sales").filter(complete).length],
    ["build", "🏗️", { zh: "从零搭建", en: "Built from zero", vi: "Xây từ số 0" }, 1, () => lessons.filter((l) => l.project && complete(l)).length],
    ["all", "👑", { zh: "全部通关", en: "Course complete", vi: "Hoàn thành khóa học" }, totalEx, solvedCount],
  ].map(([id, icon, name, need, have]) => ({ id, icon, name, need, have }));
  const earned = () => new Set(BADGES.filter((b) => b.have() >= b.need).map((b) => b.id));

  // ---------- sound (made in the browser, no files) ----------
  let ac = null;
  const AC = window.AudioContext || window.webkitAudioContext;
  const wake = () => { if (!game.sound || !AC) return; try { ac = ac || new AC(); if (ac.state === "suspended") ac.resume(); } catch (e) { ac = null; } };
  document.addEventListener("pointerdown", wake, { passive: true });
  document.addEventListener("keydown", wake);
  function tone(freq, at, dur, vol = 0.11, type = "triangle") {
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    o.connect(g).connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
  }
  function woof(at, pitch = 1) {   // a small dog's "arf"
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), s = ac.currentTime + at;
    o.type = "sawtooth"; o.frequency.setValueAtTime(330 * pitch, s); o.frequency.exponentialRampToValueAtTime(620 * pitch, s + 0.035); o.frequency.exponentialRampToValueAtTime(240 * pitch, s + 0.14);
    f.type = "bandpass"; f.frequency.value = 1050 * pitch; f.Q.value = 1.1;
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.2, s + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.16);
    o.connect(f).connect(g).connect(ac.destination); o.start(s); o.stop(s + 0.18);
  }
  function play(kind, step = 0) {
    if (!game.sound) return;
    wake(); if (!ac) return;
    const up = Math.pow(2, Math.min(step, 7) / 12);   // each right answer in a row sounds a little higher
    try {
      if (kind === "ok") [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f * up, i * 0.075, 0.34));
      else if (kind === "read") [880, 1318.5].forEach((f, i) => tone(f, i * 0.06, 0.2, 0.08, "sine"));
      else if (kind === "again") [659.25, 880].forEach((f, i) => tone(f, i * 0.07, 0.22, 0.08));
      else if (kind === "bad") tone(196, 0, 0.16, 0.06, "sine");
      else if (kind === "toast") [1046.5, 1568].forEach((f, i) => tone(f, i * 0.08, 0.26, 0.06, "sine"));
      else if (kind === "woof") { woof(0, step < 4 ? 1.35 : 1); woof(0.19, step < 4 ? 1.5 : 1.12); }   // puppies sound higher
      else if (kind === "lesson") [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.38], [783.99, 0.52], [1046.5, 0.64], [1318.5, 0.64], [1568, 0.64]].forEach(([f, a]) => tone(f, a, a > 0.6 ? 0.9 : 0.3, 0.08));
    } catch (e) { /* sound is optional */ }
  }
  const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* optional */ } };

  // ---------- confetti: paw prints, bones, paper (and hearts when petted) ----------
  const COLORS = ["#22c55e", "#86efac", "#4f46e5", "#a5b4fc", "#f59e0b", "#fcd34d", "#f472b6"];
  let cv = null, cx = null, bits = [], raf = 0;
  function frame() {
    const w = window.innerWidth, h = window.innerHeight, k = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    cx.setTransform(k, 0, 0, k, 0, 0); cx.clearRect(0, 0, w, h);
    bits = bits.filter((b) => b.life > 0 && b.y < h + 30);
    for (const b of bits) {
      b.vy += 0.2; b.vx *= 0.982; b.vy *= 0.985; b.x += b.vx + Math.sin(b.life / 9 + b.r) * 0.6; b.y += b.vy; b.r += b.vr; b.life--;
      cx.save(); cx.globalAlpha = Math.min(1, b.life / 22); cx.translate(b.x, b.y); cx.rotate(b.r); cx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(b.life / 7 + b.r)));
      cx.fillStyle = b.c; cx.beginPath();
      const z = b.s, dot = (x, y, r) => { cx.moveTo(x * z + r * z, y * z); cx.arc(x * z, y * z, r * z, 0, 6.3); };
      if (b.kind === "paw") { dot(0, 0.35, 0.62); dot(-0.85, -0.2, 0.27); dot(-0.32, -0.72, 0.29); dot(0.32, -0.72, 0.29); dot(0.85, -0.2, 0.27); }
      else if (b.kind === "bone") { dot(-0.85, -0.3, 0.36); dot(-0.85, 0.3, 0.36); dot(0.85, -0.3, 0.36); dot(0.85, 0.3, 0.36); cx.rect(-0.85 * z, -0.3 * z, 1.7 * z, 0.6 * z); }
      else if (b.kind === "heart") { cx.moveTo(0, z); cx.bezierCurveTo(-z * 1.7, -z * 0.2, -z * 0.7, -z * 1.3, 0, -z * 0.4); cx.bezierCurveTo(z * 0.7, -z * 1.3, z * 1.7, -z * 0.2, 0, z); }
      else cx.rect(-b.s * 0.55, -b.s * 0.35, b.s * 1.1, b.s * 0.7);
      cx.fill(); cx.restore();
    }
    if (bits.length) raf = requestAnimationFrame(frame);
    else { raf = 0; cv.remove(); cv = null; }
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function burst(x, y, n, speed = 9, spread = Math.PI * 0.95, dir = -Math.PI / 2, only) {
    if (reduced()) return;
    if (!cv) {
      cv = document.createElement("canvas"); cv.className = "fx-canvas"; cv.setAttribute("aria-hidden", "true");
      cx = cv.getContext && cv.getContext("2d");
      if (!cx) { cv = null; return; }
      document.body.appendChild(cv);
    }
    for (let i = 0; i < n && bits.length < 420; i++) {
      const a = dir + (Math.random() - 0.5) * spread, v = speed * (0.45 + Math.random() * 0.85);
      const kind = only || pick(["paw", "paw", "bone", "paper", "paper"]), still = kind === "heart";
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: still ? 0 : Math.random() * 6.3, vr: still ? 0 : (Math.random() - 0.5) * 0.3, s: (kind === "paper" ? 5 : 6) + Math.random() * 5,
        c: kind === "heart" ? pick(["#f43f5e", "#f472b6", "#fb7185"]) : kind === "bone" ? pick(["#f2d39b", "#e9bd72"]) : pick(COLORS), kind, life: 70 + Math.random() * 50 });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const burstAt = (el, n, speed) => { const [x, y] = mid(el); burst(x, y, n, speed); };
  function rain() {   // both bottom corners, for the big moments
    const w = window.innerWidth, h = window.innerHeight, v = Math.min(22, 11 + h / 90);
    const shot = () => { burst(0, h * 0.8, 45, v, 0.8, -Math.PI / 3); burst(w, h * 0.8, 45, v, 0.8, -Math.PI * 2 / 3); };
    shot(); setTimeout(shot, 350); setTimeout(shot, 750);
  }

  // ---------- "+10" flies to the points counter, which then counts up ----------
  const shownPill = () => [...document.querySelectorAll(".pts-pill")].find((p) => p.getClientRects().length) || null;
  let shown = null, countTimer = 0;
  function paintPills(n) {
    const lv = level(n);
    const icon = dogIcon(lv.n);
    document.querySelectorAll(".pts-pill").forEach((p) => {
      p.innerHTML = '<span class="pts-ico">' + icon + '</span><b>' + n + '</b><i class="pts-bar"><i style="width:' + lv.pct + '%"></i></i>';
      p.setAttribute("aria-label", "Lv." + lv.n + " " + lv.name + " · " + n + " " + t("pts"));
      p.title = "Lv." + lv.n + " " + lv.name + " · " + n + " " + t("pts");
    });
    shown = n;
  }
  function refreshPills(animate) {
    const to = total(), from = shown == null ? to : shown;
    clearInterval(countTimer);
    if (!animate || reduced() || from >= to) { paintPills(to); return; }
    const t0 = Date.now();
    countTimer = setInterval(() => {
      const k = Math.min(1, (Date.now() - t0) / 500);
      paintPills(Math.round(from + (to - from) * k));
      if (k === 1) clearInterval(countTimer);
    }, 30);
    const p = shownPill();
    if (p) { p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); }
  }
  function flyPoints(el, n) {
    const p = shownPill();
    if (!p || reduced() || !el.animate) { refreshPills(true); return; }
    const [x, y] = mid(el), [px, py] = mid(p), chip = document.createElement("div");
    chip.className = "fly-pts"; chip.textContent = "+" + n; chip.setAttribute("aria-hidden", "true");
    chip.style.left = x + "px"; chip.style.top = y + "px";
    document.body.appendChild(chip);
    const c = "translate(-50%,-50%) ";
    const done = () => { if (!chip.isConnected) return; chip.remove(); refreshPills(true); };
    chip.animate([
      { transform: c + "scale(.4)", opacity: 0 },
      { transform: c + "translateY(-46px) scale(1.5)", opacity: 1, offset: 0.25, easing: "ease-in-out" },
      { transform: c + "translateY(-52px) scale(1.35)", opacity: 1, offset: 0.5, easing: "cubic-bezier(.6,0,.8,.4)" },
      { transform: c + "translate(" + (px - x) + "px," + (py - y) + "px) scale(.6)", opacity: 0.85 },
    ], { duration: 1050, easing: "ease-out" }).onfinish = done;
    setTimeout(done, 1500);
  }

  // ---------- toasts: one at a time ----------
  const queue = []; let toastEl = null, toastWait = 0;
  // Wait a moment, so the answer's own celebration is seen first.
  function toast(icon, title, sub) {
    queue.push([icon, title, sub]);
    clearTimeout(toastWait); toastWait = setTimeout(() => { if (!toastEl) nextToast(); }, 1400);
  }
  function nextToast() {
    const x = queue.shift();
    if (!x || document.querySelector(".win-dialog")) { if (x) queue.unshift(x); return; }
    toastEl = document.createElement("div");
    toastEl.className = "toast"; toastEl.setAttribute("role", "status");
    toastEl.innerHTML = '<span class="toast-ico">' + x[0] + "</span><div><b>" + esc(x[1]) + "</b>" + (x[2] ? "<span>" + esc(x[2]) + "</span>" : "") + "</div>";
    document.body.appendChild(toastEl);
    play("toast");
    const el = toastEl;
    const bye = () => { if (el.dataset.bye) return; el.dataset.bye = 1; el.classList.add("out"); setTimeout(() => { el.remove(); toastEl = null; nextToast(); }, 260); };
    el.onclick = bye; setTimeout(bye, 3000);
  }

  // ---------- lesson complete ----------
  const ring = (pct, inner, cls) => '<span class="ring ' + (cls || "") + '" style="--p:' + pct + '"><span>' + inner + "</span></span>";
  let dialogBack = null;
  function closeDialog() {
    const d = document.querySelector(".win-dialog");
    if (!d) return;
    d.remove(); document.removeEventListener("keydown", onKey);
    if (dialogBack && dialogBack.isConnected) dialogBack.focus({ preventScroll: true });
    dialogBack = null;
    setTimeout(() => { if (!toastEl) nextToast(); }, 200);
  }
  function onKey(e) {
    if (e.key === "Escape") closeDialog();
    if (e.key === "Tab") {   // keep the keyboard inside the dialog
      const f = [...document.querySelectorAll(".win-dialog a, .win-dialog button")], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  }
  function lessonDialog(lesson, levelUp) {
    closeDialog();
    const n = lessons.indexOf(lesson), next = lessons[n + 1], p = total(), lv = level(p), s = streak();
    const d = document.createElement("div");
    d.className = "win-dialog"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "winTitle");
    d.innerHTML = '<div class="win-card"><button class="dog-btn win-dog" data-pet aria-label="' + t("pet") + '">' + schnauzer(lv.n, { full: true, mood: "happy" }) + '</button><h2 id="winTitle">' + t("lessonDone", { n: n + 1 }) + '</h2><p class="win-name">' + esc(L(lesson.title)) + "</p><p>" +
      t("lessonSub", { n: lesson.exercises.length }) + '</p><div class="win-stats"><div><b>+' + lessonPts(lesson) + "</b><span>" + t("earned") + "</span></div><div><b>" + p + "</b><span>" + t("total") +
      "</span></div><div><b>🔥 " + t("days", { n: s }) + "</b><span>" + t("streak") + '</span></div></div><div class="lv-line"><b>Lv.' + lv.n + " " + esc(lv.name) + '</b><div class="lv-bar"><i style="width:' + lv.pct + '%"></i></div><span>' +
      (levelUp ? "✨ " + t("levelSub") : lv.next ? t("toNext", { n: lv.next.need, icon: lv.next.icon, name: lv.next.name }) : t("maxLevel")) + '</span></div><div class="btn-row">' +
      (next ? '<a class="btn primary" href="#/lesson/' + next.id + '">' + t("nextLesson") + "</a>" : "") + '<button class="btn" data-x>' + t("stay") + "</button></div></div>";
    d.onclick = (e) => { if (e.target === d || e.target.closest("[data-x], a")) closeDialog(); };
    dialogBack = document.activeElement;
    document.body.appendChild(d);
    document.addEventListener("keydown", onKey);
    d.querySelector(".btn").focus({ preventScroll: true });
    if (levelUp) setTimeout(() => play("woof", lv.n), 1300);
    play("lesson"); buzz([30, 50, 30, 50, 80]); rain();
  }

  // ---------- events ----------
  let combo = 0;
  const missed = {};   // wrong answers per question since the page was opened
  // Runs `change`, then announces whatever it unlocked. `quiet` = the lesson dialog will show the level itself.
  function unlock(key, change, quiet) {
    const b0 = earned(), l0 = level().n, n0 = todayItems();
    change(); logDay(key); save();
    const lv = level(), n1 = todayItems(), up = lv.n > l0;
    if (up && !quiet) toast(dogIcon(lv.n, "happy"), t("levelUp", { n: lv.n, name: lv.name }), t("levelSub"));
    const b1 = earned();
    BADGES.filter((b) => b1.has(b.id) && !b0.has(b.id)).forEach((b) => toast(b.icon, t("badgeNew", { name: L(b.name) })));
    if (n0 === 0 && n1 === 1) toast("🔥", t("dayFirst"), streak() > 1 ? t("dayStreak", { n: streak() }) : "");
    if (n0 < GOAL && n1 >= GOAL) toast("🦴", t("goalDone"), t("goalSub", { n: n1 }));
    return up;
  }
  // markSolved() stores the answer; `isNew` = first time this question is right.
  function onCorrect(lesson, i, isNew, markSolved, btn, fb) {
    const key = exKey(lesson, i), pts = exPoints(lesson, i), firstTry = isNew && !missed[key];
    const willFinish = isNew && doneIn(lesson) === lesson.exercises.length - 1;
    const up = unlock(key, () => {
      if (isNew) { combo++; game.bestCombo = Math.max(game.bestCombo, combo); }
      markSolved();
    }, willFinish);
    syncBar(lesson);
    const nextI = lesson.exercises.findIndex((_, j) => j > i && !getSolved()[exKey(lesson, j)]);
    const anyI = nextI >= 0 ? nextI : lesson.exercises.findIndex((_, j) => !getSolved()[exKey(lesson, j)]);
    const next = lessons[lessons.indexOf(lesson) + 1];
    fb.className = "feedback ok win";
    fb.innerHTML = '<span class="win-face">' + dogIcon(level().n, "happy") + '<svg class="win-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 15-17"/></svg></span><div class="win-text"><b>' +
      (firstTry ? t("first") + " " : "") + praise() + "</b><span>" + (isNew ? t("ok") : t("again")) + "</span>" +
      (isNew && combo >= 2 ? '<em class="combo">' + t("combo", { n: combo }) + "</em>" : "") + "</div>" +
      (anyI >= 0 ? '<button class="btn primary win-next" data-go="' + anyI + '">' + t("next") + "</button>" : next ? '<a class="btn primary win-next" href="#/lesson/' + next.id + '">' + t("nextLesson") + "</a>" : "");
    if (isNew) {
      play("ok", combo - 1); buzz([18, 40, 28]);
      burstAt(btn, 34 + pts * 2 + Math.min(combo, 6) * 6, 8 + pts / 5);
      flyPoints(btn, pts);
    } else { play("again"); burstAt(btn, 14, 7); }
    if (willFinish) setTimeout(() => { if (btn.isConnected) lessonDialog(lesson, up); }, reduced() ? 300 : 1300);
  }
  function onWrong(lesson, i, near, box, fb) {
    const key = exKey(lesson, i);
    missed[key] = (missed[key] || 0) + 1; combo = 0;
    play("bad");
    void fb.offsetWidth;   // restart the animation on a second miss
    fb.classList.add("shake");
    const extra = missed[key] >= 2 ? t("hintNudge") : near ? t("close") : "";
    if (extra) { const s = document.createElement("div"); s.className = "cheer"; s.innerHTML = dogIcon(level().n, "think") + "<span>" + esc(extra) + "</span>"; fb.appendChild(s); }
    if (missed[key] >= 2) { const h = box.querySelector('[data-act="hint"]'); if (h && box.querySelector(".hint-box").classList.contains("hidden")) h.classList.add("pulse"); }
  }
  function onRead(lesson, k, btn) {
    const key = kpKey(lesson, k);
    if (read[key]) return;
    unlock(key, () => { read[key] = 1; });
    btn.outerHTML = kpButton(lesson, k);
    syncBar(lesson);
    const now = document.querySelector('.kp[data-k="' + k + '"] .kp-btn');
    if (now) { now.classList.add("just"); burstAt(now, 16, 6); flyPoints(now, READ_PTS); }
    play("read"); buzz(15);
  }

  // ---------- pieces of page ----------
  const kpButton = (lesson, k) => read[kpKey(lesson, k)]
    ? '<button class="kp-btn done" disabled><span class="kp-ico">✓</span>' + t("kpDone") + "</button>"
    : '<button class="kp-btn" data-kp="' + k + '"><span class="kp-ico">💡</span>' + t("kp") + "<em>+" + READ_PTS + "</em></button>";
  const kpBlock = (lesson, k) => '<div class="kp" data-k="' + k + '">' + kpButton(lesson, k) + "</div>";
  const navNum = (lesson, n) => { const d = doneIn(lesson), all = lesson.exercises.length; return ring(Math.round(100 * d / all), d === all ? "✓" : n, d === all ? "full" : ""); };
  const navCount = (lesson) => { const d = doneIn(lesson); return d && !complete(lesson) ? '<span class="nav-count">' + d + "/" + lesson.exercises.length + "</span>" : ""; };
  const meter = (lesson) => { const d = doneIn(lesson), all = lesson.exercises.length; return '<span class="meter' + (d === all ? " full" : "") + '"><i style="width:' + (100 * d / all) + '%"></i></span><span class="meter-n">' + (d === all ? "✓ " : "") + d + "/" + all + "</span>"; };
  const soundBtn = () => '<button class="snd-btn" data-sound aria-pressed="' + game.sound + '" aria-label="' + t(game.sound ? "soundOn" : "soundOff") + '" title="' + t(game.sound ? "soundOn" : "soundOff") + '">' + (game.sound ? "🔊" : "🔇") + "</button>";
  function lessonBar(lesson) {
    const d = doneIn(lesson), all = lesson.exercises.length;
    const segs = points(lesson).map((_, k) => '<i class="kpseg' + (read[kpKey(lesson, k)] ? " on" : "") + '"></i>').join("") +
      lesson.exercises.map((_, i) => '<i class="' + (getSolved()[exKey(lesson, i)] ? "on" : "") + '"></i>').join("");
    return '<div class="segs" role="img" aria-label="' + d + "/" + all + '">' + segs + '</div><span class="lb-n">' + d + "/" + all + "</span>" +
      (d < all ? '<button class="lb-next" data-jump>' + t("jump") + " ↓</button>" : '<span class="lb-done">🎉 ' + t("barDone") + "</span>") + soundBtn() + '<a class="pts-pill" href="#/sql"></a>';
  }
  // Updates the bar in place, so the newly filled piece can animate.
  function syncBar(lesson) {
    const bar = document.querySelector(".lesson-bar");
    if (!bar) return;
    const on = points(lesson).map((_, k) => !!read[kpKey(lesson, k)]).concat(lesson.exercises.map((_, i) => !!getSolved()[exKey(lesson, i)]));
    bar.querySelectorAll(".segs i").forEach((s, n) => { if (on[n] && !s.classList.contains("on")) s.classList.add("on", "just"); });
    const d = doneIn(lesson), all = lesson.exercises.length;
    bar.querySelector(".lb-n").textContent = d + "/" + all;
    bar.querySelector(".segs").setAttribute("aria-label", d + "/" + all);
    const jump = bar.querySelector("[data-jump]");
    if (d === all && jump) jump.outerHTML = '<span class="lb-done">🎉 ' + t("barDone") + "</span>";
  }
  function panel() {
    const p = total(), lv = level(p), s = streak(), n = todayItems(), got = earned();
    const week = [6, 5, 4, 3, 2, 1, 0].map((i) => {
      const d = new Date(); d.setDate(d.getDate() - i);
      const on = (game.days[dayAgo(i)] || []).length;
      return '<span class="wk' + (on ? " on" : "") + (i === 0 ? " now" : "") + '"><i>' + (on ? "🐾" : "") + "</i>" + d.toLocaleDateString(document.documentElement.lang, { weekday: "narrow" }) + "</span>";
    }).join("");
    return '<section class="ach" id="achievements"><div class="ach-head"><h2>' + t("panel") + "</h2>" + soundBtn() + '</div><div class="ach-top">' +
      '<div class="ach-lv"><button class="dog-btn" data-pet aria-label="' + t("pet") + '">' + ring(lv.pct, schnauzer(lv.n), "big") + '</button><div><em class="say">' +
      (!n ? t("sayStart") : n < GOAL ? t("sayMore", { n: GOAL - n }) : t("sayDone")) + "</em><b>Lv." + lv.n + " " + esc(lv.name) + "</b><span>" + p + " " + t("pts") + "</span><small>" +
      (lv.next ? t("toNext", { n: lv.next.need, icon: lv.next.icon, name: esc(lv.next.name) }) : t("maxLevel")) + "</small></div></div>" +
      '<div class="ach-box"><b>🔥 ' + t("days", { n: s }) + "</b><span>" + t("streak") + '</span><div class="week" aria-label="' + t("week") + '">' + week + "</div></div>" +
      '<div class="ach-box"><b>' + Math.min(n, GOAL) + " / " + GOAL + "</b><span>" + t("goal") + '</span><div class="bones" aria-hidden="true">' + [0, 1, 2].map((i) => '<i class="' + (i < n ? "on" : "") + '">🦴</i>').join("") + "</div></div></div>" +
      "<h3>" + t("album") + " <small>" + lv.n + "/" + LEVELS.length + '</small></h3><div class="album">' + LEVELS.map((x, i) =>
        '<div class="pic' + (i + 1 < lv.n ? " on" : i + 1 === lv.n ? " on now" : "") + '">' + schnauzer(i + 1) + "<b>" + esc(L(x[1])) + "</b><small>" + (i + 1 === lv.n ? t("here") : i + 1 < lv.n ? "✓" : x[0] + " " + t("pts")) + "</small></div>").join("") + "</div>" +
      "<h3>" + t("badges") + " <small>" + got.size + "/" + BADGES.length + '</small></h3><div class="badges">' + BADGES.map((b) => {
        const on = got.has(b.id), have = Math.min(b.have(), b.need);
        return '<div class="badge' + (on ? " on" : "") + '"><span>' + b.icon + "</span><b>" + esc(L(b.name)) + "</b><small>" + (on ? "✓" : have + "/" + b.need) + "</small></div>";
      }).join("") + "</div></section>";
  }

  // Petting: the dog hops, smiles and barks.
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-pet]"), svg = b && b.querySelector(".dog");
    if (!svg) return;
    const n = level().n, full = svg.classList.contains("full");
    svg.outerHTML = schnauzer(n, { full, mood: "happy" });
    b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
    const [x, y] = mid(b); burst(x, y - 20, 9, 6, 1.6, -Math.PI / 2, "heart");
    play("woof", n); buzz(20);
    clearTimeout(b.calm);
    if (!full) b.calm = setTimeout(() => { const s = b.querySelector(".dog"); if (s) s.outerHTML = schnauzer(level().n); }, 2200);
  });

  // Sound buttons live in several places, so one listener handles them all.
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sound]");
    if (!b) return;
    game.sound = !game.sound; save();
    document.querySelectorAll("[data-sound]").forEach((x) => (x.outerHTML = soundBtn()));
    if (game.sound) play("read");
  });

  return {
    points, kpBlock, navNum, navCount, meter, lessonBar, panel, refreshPills, closeDialog, onCorrect, onWrong, onRead, exPoints, pts: () => t("pts"),
    doneIn, complete, total, maxTotal, level, streak, earned, BADGES, LEVELS,
  };
}
if (typeof module !== "undefined") module.exports = { makeRewards };
