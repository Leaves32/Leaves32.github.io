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
    goOn: { zh: "继续：第 {n} 课 →", en: "Continue: Lesson {n} →", vi: "Học tiếp: Bài {n} →" },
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
    fixMe: { zh: "这段 SQL 有错误，请改正后提交", en: "This SQL has bugs — fix it, then check", vi: "Đoạn SQL này có lỗi — hãy sửa rồi kiểm tra" },
    drillLevel: { zh: ["", "简单", "中等", "困难"], en: ["", "Easy", "Medium", "Hard"], vi: ["", "Dễ", "Vừa", "Khó"] },
    reviewQ: { zh: "综合题 {n}", en: "Question {n}", vi: "Câu {n}" },
    step: { zh: "第 {n} 步", en: "Step {n}", vi: "Bước {n}" },
    projects: { zh: "实战项目", en: "Projects", vi: "Dự án thực hành" },
    projectsIntro: {
      zh: "从一个<b>完全空白</b>的数据库开始，自己一步一步建表、录入数据、写查询，最后做出一个能用的小系统。每一步都会自动判题；每一步开始前，网站会先自动运行前面步骤的标准答案，所以就算前面哪一步没做对，也不会影响后面的步骤。",
      en: "Start from a <b>completely empty</b> database and build a small working system yourself: create the tables, enter the data, write the queries. Every step is graded automatically. Before each step the site first runs the model answers of the earlier steps, so a mistake in one step never blocks the next.",
      vi: "Bắt đầu từ một cơ sở dữ liệu <b>hoàn toàn trống</b> và tự xây một hệ thống nhỏ: tạo bảng, nhập dữ liệu, viết truy vấn. Mỗi bước đều được chấm tự động. Trước mỗi bước, trang web sẽ chạy đáp án mẫu của các bước trước, nên sai ở một bước cũng không làm hỏng các bước sau.",
    },
    setupDone: { zh: "📦 前面步骤的标准答案已自动运行（点开查看）", en: "📦 The model answers of the earlier steps already ran (tap to see)", vi: "📦 Đáp án mẫu của các bước trước đã được chạy (chạm để xem)" },
    noTables: { zh: "这个数据库还是空的，一张表都没有——从 CREATE TABLE 开始吧！", en: "This database is still empty — no tables yet. Start with CREATE TABLE!", vi: "Cơ sở dữ liệu này vẫn trống — chưa có bảng nào. Hãy bắt đầu bằng CREATE TABLE!" },
    tables: { zh: "表结构", en: "Tables", vi: "Cấu trúc bảng" },
    schemaTip: {
      zh: "点表名或列名，会插入到光标位置。🔑 = 主键，→ = 关联到另一张表（JOIN 时用）。",
      en: "Tap a table or column name to insert it at the cursor. 🔑 = primary key, → = links to another table (use it to JOIN).",
      vi: "Chạm vào tên bảng hoặc cột để chèn vào vị trí con trỏ. 🔑 = khóa chính, → = liên kết tới bảng khác (dùng khi JOIN).",
    },
    // live posting (Supabase)
    newPost: { zh: "写文章", en: "New post", vi: "Viết bài" },
    signIn: { zh: "家人登录", en: "Family sign-in", vi: "Gia đình đăng nhập" },
    signOut: { zh: "退出登录", en: "Sign out", vi: "Đăng xuất" },
    email: { zh: "邮箱", en: "Email", vi: "Email" },
    password: { zh: "密码", en: "Password", vi: "Mật khẩu" },
    signInBtn: { zh: "登录", en: "Sign in", vi: "Đăng nhập" },
    loginIntro: {
      zh: "只有家人可以发文章和留言，所有人都可以阅读。账号由网站管理员创建，忘记密码请找管理员。",
      en: "Only family can post and comment; everyone can read. Accounts are created by the site admin — ask them if you forget your password.",
      vi: "Chỉ người trong gia đình mới được đăng bài và bình luận; ai cũng đọc được. Tài khoản do quản trị viên tạo — quên mật khẩu thì hỏi quản trị viên.",
    },
    loginFail: { zh: "邮箱或密码不对，请再试一次。", en: "Wrong email or password — please try again.", vi: "Sai email hoặc mật khẩu — vui lòng thử lại." },
    notFamily: {
      zh: "这个账号不在家人名单里，暂时不能发文章。请让管理员把你的邮箱加进去。",
      en: "This account isn't on the family list yet, so it can't post. Ask the admin to add your email.",
      vi: "Tài khoản này chưa có trong danh sách gia đình nên chưa thể đăng bài. Hãy nhờ quản trị viên thêm email của bạn.",
    },
    signedInAs: { zh: "已登录：{name}", en: "Signed in as {name}", vi: "Đã đăng nhập: {name}" },
    langHint: {
      zh: "至少用一种语言写标题；其他语言可以留空，读者会看到你写的那种语言。",
      en: "Write a title in at least one language. Leave the others empty and readers will see the language you wrote.",
      vi: "Viết tiêu đề bằng ít nhất một ngôn ngữ. Có thể bỏ trống các ngôn ngữ khác, người đọc sẽ thấy ngôn ngữ bạn đã viết.",
    },
    fTitle: { zh: "标题", en: "Title", vi: "Tiêu đề" },
    fSummary: { zh: "摘要（可选）", en: "Summary (optional)", vi: "Tóm tắt (không bắt buộc)" },
    fBody: { zh: "正文", en: "Text", vi: "Nội dung" },
    fTags: { zh: "标签", en: "Tags", vi: "Thẻ" },
    fMedia: { zh: "照片和视频", en: "Photos & videos", vi: "Ảnh & video" },
    mediaHint: {
      zh: "照片会自动缩小并去掉位置信息。每个视频最大 50 MB。",
      en: "Photos are shrunk automatically and their location data is removed. Each video can be up to 50 MB.",
      vi: "Ảnh được tự động thu nhỏ và xóa thông tin vị trí. Mỗi video tối đa 50 MB.",
    },
    publish: { zh: "发布", en: "Publish", vi: "Đăng bài" },
    uploading: { zh: "正在上传 {a}/{b}…", en: "Uploading {a}/{b}…", vi: "Đang tải lên {a}/{b}…" },
    publishing: { zh: "正在发布…", en: "Publishing…", vi: "Đang đăng…" },
    needTitle: { zh: "请至少用一种语言写一个标题。", en: "Please write a title in at least one language.", vi: "Hãy viết tiêu đề bằng ít nhất một ngôn ngữ." },
    tooBig: { zh: "“{name}” 超过 50 MB，请先剪短或压缩。", en: "“{name}” is over 50 MB — please trim or compress it first.", vi: "“{name}” lớn hơn 50 MB — hãy cắt ngắn hoặc nén trước." },
    publishFail: { zh: "发布失败：{msg}", en: "Couldn't publish: {msg}", vi: "Không đăng được: {msg}" },
    byAuthor: { zh: "作者：{name}", en: "By {name}", vi: "Tác giả: {name}" },
    deletePost: { zh: "删除这篇文章", en: "Delete this post", vi: "Xóa bài viết này" },
    confirmDelete: { zh: "确定删除这篇文章和里面的照片视频吗？删除后无法恢复。", en: "Delete this post and its photos and videos? This can't be undone.", vi: "Xóa bài viết này cùng ảnh và video? Không thể hoàn tác." },
    comments: { zh: "留言", en: "Comments", vi: "Bình luận" },
    noComments: { zh: "还没有留言。", en: "No comments yet.", vi: "Chưa có bình luận nào." },
    writeComment: { zh: "写下你的留言…", en: "Write a comment…", vi: "Viết bình luận…" },
    send: { zh: "发送", en: "Send", vi: "Gửi" },
    loginToComment: { zh: "家人登录后可以留言", en: "Family can sign in to comment", vi: "Gia đình đăng nhập để bình luận" },
    del: { zh: "删除", en: "Delete", vi: "Xóa" },
    confirmDelComment: { zh: "删除这条留言？", en: "Delete this comment?", vi: "Xóa bình luận này?" },
    loading: { zh: "加载中…", en: "Loading…", vi: "Đang tải…" },
    notFound: { zh: "找不到这篇文章，可能已经被删除了。", en: "This post can't be found — it may have been deleted.", vi: "Không tìm thấy bài viết — có thể đã bị xóa." },
    liveError: { zh: "暂时连不上家庭数据库，请稍后再试。", en: "Can't reach the family database right now — please try again later.", vi: "Hiện không kết nối được cơ sở dữ liệu gia đình — vui lòng thử lại sau." },
    // shared study progress
    progressPage: { zh: "学习进度", en: "Study progress", vi: "Tiến độ học" },
    progressIntro: {
      zh: "家人在 SQL 课程里的进度。只有登录的家人能看到这一页。",
      en: "How the family is doing in the SQL course. Only signed-in family can see this page.",
      vi: "Tiến độ của cả nhà trong khóa SQL. Chỉ người nhà đã đăng nhập mới xem được trang này.",
    },
    noProgress: {
      zh: "还没有进度记录。家人登录后做对的题会出现在这里。",
      en: "No progress yet. Exercises family members solve while signed in will show up here.",
      vi: "Chưa có tiến độ nào. Các bài người nhà giải khi đã đăng nhập sẽ hiện ở đây.",
    },
    meTag: { zh: "（我）", en: " (me)", vi: " (tôi)" },
    lastActive: { zh: "最近学习：{t}", en: "Last active: {t}", vi: "Học gần nhất: {t}" },
    todaySolved: { zh: "今天做对 {n} 题", en: "{n} solved today", vi: "Hôm nay giải đúng {n} bài" },
    stuckTitle: { zh: "卡住的题（做过但还没做对）", en: "Stuck (tried, not solved yet)", vi: "Đang vướng (đã thử, chưa đúng)" },
    noStuck: { zh: "没有卡住的题 👍", en: "Nothing stuck 👍", vi: "Không có bài nào bị vướng 👍" },
    triesN: { zh: "试了 {n} 次", en: "{n} tries", vi: "thử {n} lần" },
    peekedTag: { zh: "看过答案", en: "opened the answer", vi: "đã xem đáp án" },
    byLesson: { zh: "每一课", en: "Lesson by lesson", vi: "Từng bài" },
    lgDone: { zh: "自己做对", en: "Solved", vi: "Tự giải đúng" },
    lgPeek: { zh: "看过答案后做对", en: "Solved after opening the answer", vi: "Đúng sau khi xem đáp án" },
    lgTried: { zh: "做过还没对", en: "Tried, not solved", vi: "Đã thử, chưa đúng" },
    lgNone: { zh: "还没做", en: "Not started", vi: "Chưa làm" },
    exN: { zh: "第 {n} 题", en: "Exercise {n}", vi: "Bài {n}" },
    syncOn: {
      zh: "✓ 进度已同步到你的账号，换设备登录也在。",
      en: "✓ Your progress is saved to your account, so it follows you to any device.",
      vi: "✓ Tiến độ đã lưu vào tài khoản của bạn, đổi thiết bị vẫn còn.",
    },
    syncOff: {
      zh: "登录后，你的进度会同步到所有设备，家人也能看到你学到哪了。",
      en: "Sign in and your progress syncs across your devices — and family can see how you're doing.",
      vi: "Đăng nhập để đồng bộ tiến độ trên mọi thiết bị — và người nhà có thể xem bạn học tới đâu.",
    },
    viewFamily: { zh: "查看家人进度 →", en: "See family progress →", vi: "Xem tiến độ cả nhà →" },
    footer: { zh: "用 ❤️ 制作 · 中文 / English / Tiếng Việt", en: "Made with ❤️ · 中文 / English / Tiếng Việt", vi: "Làm bằng ❤️ · 中文 / English / Tiếng Việt" },
  };

  const detect = () => {
    const n = (navigator.language || "").toLowerCase();
    return n.startsWith("zh") ? "zh" : n.startsWith("vi") ? "vi" : "en";
  };
  let lang = store.get("lang", null);
  if (!LANGS.includes(lang)) lang = detect();

  const L = (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[lang] ?? obj.en ?? obj.zh ?? obj.vi ?? "");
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

  // dbName: undefined = company sample, "chinook" = real music store, "empty" = blank (projects).
  // setup: SQL run first — for project steps, the model answers of the earlier steps.
  function freshDb(dbName, setup) {
    const db = dbName === "chinook" ? new SQL.Database(chinookBytes) : new SQL.Database();
    if (!dbName) db.run(SEED_SQL);
    if (setup) db.run(setup);
    return db;
  }

  // Runs one or more statements on a fresh db; returns the last result set
  // (or the result of checkSql when given, for INSERT/UPDATE/DELETE exercises).
  function runSql(sql, checkSql, dbName, setup) {
    const db = freshDb(dbName, setup);
    try {
      const res = db.exec(sql);
      let last = res.length ? res[res.length - 1] : { columns: [], values: [] };
      if (checkSql) {
        const c = db.exec(checkSql);
        last = c.length ? c[c.length - 1] : { columns: [], values: [] };
      }
      return { ok: true, columns: last.columns, values: last.values };
    } catch (e) {
      return { ok: false, error: String(e.message || e), sql };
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
    if (!res.ok) return '<pre class="error-box">⚠️ ' + esc(res.error) + "</pre>" + errorHelp(res);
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

  // ---------- study tools: table structure, shortcut keys, friendly errors ----------
  const schemaCache = {};
  function getSchema(dbName, setup) {
    const k = (dbName || "company") + "|" + (setup || "");
    if (schemaCache[k]) return schemaCache[k];
    const db = freshDb(dbName, setup);
    try {
      const first = (sql) => { const r = db.exec(sql); return r.length ? r[0].values : []; };
      const q = (name) => "'" + name.replace(/'/g, "''") + "'";
      const tables = first("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").map((r) => r[0]);
      return (schemaCache[k] = tables.map((name) => {
        const fks = {};
        first("SELECT \"from\", \"table\" FROM pragma_foreign_key_list(" + q(name) + ")").forEach(([from, to]) => (fks[from] = to));
        const cols = first("SELECT name, type, pk FROM pragma_table_info(" + q(name) + ") ORDER BY cid").map(([c, type, pk]) => ({ c, type, pk: pk > 0, fk: fks[c] }));
        return { name, cols };
      }));
    } finally { db.close(); }
  }

  function schemaHtml(dbName, setup) {
    const tables = getSchema(dbName, setup);
    if (!tables.length) return '<p class="schema-tip">' + t("noTables") + "</p>";
    return '<p class="schema-tip">' + t("schemaTip") + "</p>" + tables.map((tb) =>
      '<div class="schema-table"><button type="button" class="sch-t" data-ins="' + esc(tb.name) + '" data-kind="id">' + esc(tb.name) + '</button><span class="sch-cols">' +
      tb.cols.map((col) => '<button type="button" data-ins="' + esc(col.c) + '" data-kind="id" title="' + esc(col.type || "") + '">' + esc(col.c) +
        (col.pk ? " 🔑" : "") + (col.fk ? ' <i>→ ' + esc(col.fk) + "</i>" : "") + "</button>").join("") + "</span></div>").join("");
  }

  // [label, text to insert, kind]  kind: kw = keyword (spaces around), id = name, fn = function( ), raw = as is, pair = '' with caret inside
  const KEYS = [
    ["SELECT", "SELECT", "kw"], ["FROM", "FROM", "kw"], ["WHERE", "WHERE", "kw"], ["*", "*", "id"], [",", ", ", "raw"], ["=", "=", "kw"],
    ["' '", "''", "pair"], ["(", "(", "raw"], [")", ")", "raw"], [";", ";", "raw"], ["JOIN", "JOIN", "kw"], ["ON", "ON", "kw"],
    ["GROUP BY", "GROUP BY", "kw"], ["ORDER BY", "ORDER BY", "kw"], ["HAVING", "HAVING", "kw"], ["AND", "AND", "kw"], ["OR", "OR", "kw"],
    [">", ">", "kw"], ["<", "<", "kw"], ["COUNT()", "COUNT", "fn"], ["SUM()", "SUM", "fn"], ["AVG()", "AVG", "fn"], ["AS", "AS", "kw"],
    ["DESC", "DESC", "kw"], ["LIMIT", "LIMIT", "kw"], ["IS NULL", "IS NULL", "kw"], ["LIKE", "LIKE", "kw"], ["IN", "IN", "kw"],
  ];

  const toolsHtml = () =>
    '<div class="ed-tools"><button type="button" class="tool-btn" data-tool="schema">📋 ' + t("tables") + '</button><div class="kbar">' +
    KEYS.map(([label, ins, kind]) => '<button type="button" data-ins="' + esc(ins) + '" data-kind="' + kind + '">' + esc(label) + "</button>").join("") +
    '</div></div><div class="schema-panel hidden"></div>';

  function insertSql(ed, text, kind) {
    const s = ed.selectionStart, e = ed.selectionEnd;
    const prev = ed.value.slice(0, s).slice(-1);
    let ins = text, back = 0;
    if (kind !== "raw" && prev && /[\w)'"*=<>]/.test(prev)) ins = " " + ins;
    if (kind === "kw") ins += " ";
    else if (kind === "fn") { ins += "()"; back = 1; }
    else if (kind === "pair") back = 1;
    ed.setRangeText(ins, s, e, "end");
    ed.selectionStart = ed.selectionEnd = s + ins.length - back;
    ed.focus();
    ed.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function wireTools(scope, ed, getDb, setup) {
    const panel = $(".schema-panel", scope), btn = $('[data-tool="schema"]', scope);
    // keep the phone keyboard open: don't let taps on helper buttons steal focus from the editor
    const keep = (e) => { if (e.target.closest("[data-ins]")) e.preventDefault(); };
    scope.addEventListener("mousedown", keep);
    scope.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ins]");
      if (b && scope.contains(b)) insertSql(ed, b.dataset.ins, b.dataset.kind);
    });
    btn.onclick = () => {
      const open = panel.classList.toggle("hidden") === false;
      btn.classList.toggle("active", open);
      if (open && !panel.dataset.db) withDb(panel, () => { panel.innerHTML = schemaHtml(getDb(), setup); panel.dataset.db = getDb() || "company"; }, getDb());
    };
  }
  const resetTools = (scope) => {
    const panel = $(".schema-panel", scope);
    panel.classList.add("hidden"); panel.innerHTML = ""; delete panel.dataset.db;
    $('[data-tool="schema"]', scope).classList.remove("active");
  };

  function errorHelp(res) {
    let h = "";
    if (res.sql && typeof SQL_PUNCT_RE !== "undefined" && SQL_PUNCT_RE.test(res.sql)) h += "<p>" + L(SQL_PUNCT_HELP) + "</p>";
    const rule = typeof SQL_ERRORS !== "undefined" && SQL_ERRORS.find((r) => r.re.test(res.error));
    if (rule) {
      const m = res.error.match(rule.re), g = m.slice(1).find((x) => x != null) || "";
      h += "<p>" + L(rule).replace(/\$1/g, () => esc(g)) + "</p>";
    }
    return h ? '<div class="error-help">' + h.replace("<p>", "<p>💡 ") + "</div>" : "";
  }

  // ---------- answer comparison ----------
  const norm = (v) => (v === null ? "∅" : typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v));
  function compare(user, expected, ordered) {
    if (!user.ok) return { ok: false, msg: "⚠️ " + user.error };
    if (user.columns.length !== expected.columns.length)
      return { ok: false, msg: t("wrongCols", { a: user.columns.length, b: expected.columns.length }) };
    if (user.values.length !== expected.values.length)
      return { ok: false, near: false, msg: t("wrongRows", { a: user.values.length, b: expected.values.length }) };
    const a = user.values.map((r) => JSON.stringify(r.map(norm)));
    const b = expected.values.map((r) => JSON.stringify(r.map(norm)));
    const same = (x, y) => x.every((v, i) => v === y[i]);
    if (ordered) {
      if (same(a, b)) return { ok: true, msg: t("correct") };
      if (same([...a].sort(), [...b].sort())) return { ok: false, msg: t("wrongOrder") };
      return { ok: false, near: true, msg: t("wrongVals") };
    }
    return same([...a].sort(), [...b].sort()) ? { ok: true, msg: t("correct") } : { ok: false, near: true, msg: t("wrongVals") };
  }

  // ---------- progress ----------
  let solved = store.get("solved", {});
  const totalEx = LESSONS.reduce((n, l) => n + l.exercises.length, 0);
  const diagramCount = new Set(JSON.stringify(LESSONS).match(/images\/[\w-]+\.svg/g)).size + 1;   // + the sample-database diagram
  const exKey = (lesson, i) => lesson.id + ":" + i;
  function markSolved(key) { solved[key] = true; store.set("solved", solved); renderChrome(); }
  const solvedCount = () => Object.keys(solved).filter((k) => solved[k]).length;
  const rewards = makeRewards({ store, L, esc, lessons: LESSONS, exKey, getSolved: () => solved });
  const allPosts = () => POSTS.concat(remotePosts);
  const findPost = (id) => allPosts().find((p) => p.id === id);
  const sortedPosts = () => allPosts().sort((a, b) => { const x = a.ts || a.date, y = b.ts || b.date; return x < y ? 1 : x > y ? -1 : 0; });

  // ---------- chrome: sidebar, header ----------
  const $ = (s, el = document) => el.querySelector(s);
  function renderChrome() {
    document.documentElement.lang = { zh: "zh-CN", en: "en", vi: "vi" }[lang];
    document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    $("#siteTitle").textContent = L(SITE.title);

    const r = currentRoute();
    const link = (href, active, icon, label, extra) =>
      '<a href="' + href + '" class="' + (active ? "active" : "") + '"><span class="num">' + icon + "</span><span>" + label + "</span>" + (extra || "") + "</a>";
    let h = link("#/", r.page === "home", "⌂", t("home"));
    h += link("#/posts", r.page === "posts" || r.page === "post", "✎", t("posts"));
    if (live) h += link("#/new", r.page === "new" || r.page === "login", "+", t("newPost"));
    h += "<h4>" + t("sqlCourse") + "</h4>";
    h += link("#/sql", r.page === "sql", "◎", t("courseHome"));
    if (live && me && me.name) h += link("#/progress", r.page === "progress", "◔", t("progressPage"));
    LESSONS.forEach((l, i) => {
      if (l.db === "chinook" && (i === 0 || LESSONS[i - 1].db !== "chinook")) h += "<h4>" + t("realDb") + "</h4>";
      if (l.project && (i === 0 || !LESSONS[i - 1].project)) h += "<h4>" + t("projects") + "</h4>";
      h += link("#/lesson/" + l.id, r.id === l.id && r.page === "lesson", rewards.navNum(l, i + 1), esc(L(l.title)), rewards.navCount(l));
    });
    h += link("#/playground", r.page === "playground", "▶", t("playground"));
    $("#sidebar").innerHTML = h;
  }
  // Keep the current lesson visible in the (long) sidebar.
  function showActiveLink() {
    const sb = $("#sidebar"), a = $("a.active", sb);
    if (!a) return;
    const top = a.offsetTop - sb.offsetTop * (a.offsetParent === sb ? 0 : 1);
    if (top < sb.scrollTop + 10 || top + a.offsetHeight > sb.scrollTop + sb.clientHeight - 10) sb.scrollTop = top - sb.clientHeight / 2;
  }

  // ---------- routing ----------
  function currentRoute() {
    const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
    if (page === "lesson" && LESSONS.some((l) => l.id === id)) return { page, id };
    if (page === "post" && id) return { page, id };
    if (["posts", "sql", "playground"].includes(page)) return { page };
    if (live && (page === "login" || page === "new" || page === "progress")) return { page };
    return { page: "home" };
  }

  function render() {
    const r = currentRoute();
    rewards.closeDialog();
    renderChrome();
    const titleBits = [L(SITE.title)];
    if (r.page === "lesson") { const l = LESSONS.find((x) => x.id === r.id); renderLesson(l); titleBits.unshift(L(l.title)); }
    else if (r.page === "post") { const p = findPost(r.id); if (p) { renderPost(p); titleBits.unshift(L(p.title)); } else renderMissing(); }
    else if (r.page === "login") { renderLogin(); titleBits.unshift(t("signIn")); }
    else if (r.page === "new") { renderNewPost(); titleBits.unshift(t("newPost")); }
    else if (r.page === "progress") { renderProgress(); titleBits.unshift(t("progressPage")); }
    else if (r.page === "posts") { renderPosts(); titleBits.unshift(t("posts")); }
    else if (r.page === "sql") { renderCourse(); titleBits.unshift(t("sqlCourse")); }
    else if (r.page === "playground") { renderPlayground(); titleBits.unshift(t("playground")); }
    else renderHome();
    document.title = titleBits.join(" · ");
    document.body.classList.remove("nav-open");
    rewards.refreshPills(false);
    showActiveLink();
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
    '<a class="post-item' + (p.cover ? " has-cover" : "") + '" href="#/post/' + p.id + '">' + (p.cover ? '<img class="post-thumb" src="' + esc(p.cover) + '" alt="" loading="lazy">' : "") +
    '<div><div class="post-meta">' + fmtDate(p.date) + tagChips(p) + "</div><h3>" +
    esc(L(p.title)) + "</h3><p>" + esc(L(p.summary)) + '</p><span class="more">' + t("readMore") + "</span></div></a>";

  // ---------- live posting database (Supabase; off until js/config.js is filled in) ----------
  const CFG = (typeof FAMILY_DB !== "undefined" && FAMILY_DB) || {};
  const live = !!(CFG.url && CFG.key);
  const SB_JS = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
  const MAX_VIDEO = 50 * 1024 * 1024;
  let sb = null;                 // Supabase client
  let me = null;                 // { id, email, name } — name is null when not on the family list
  let authKnown = !live;
  let remotePosts = [];
  let remoteState = live ? "loading" : "off";   // loading | ready | error | off
  let loginNext = "#/new";

  const pad2 = (n) => String(n).padStart(2, "0");
  const localDate = (iso) => { const d = new Date(iso); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); };
  const fmtDateTime = (iso) => {
    try { return new Date(iso).toLocaleString({ zh: "zh-CN", en: "en-US", vi: "vi-VN" }[lang], { dateStyle: "medium", timeStyle: "short" }); }
    catch (e) { return iso; }
  };
  const mediaUrl = (path) => CFG.url.replace(/\/+$/, "") + "/storage/v1/object/public/media/" + String(path).split("/").map(encodeURIComponent).join("/");
  // plain text → safe HTML paragraphs, with clickable links
  const textHtml = (s) => esc(s || "").split(/\n{2,}/).filter((x) => x.trim()).map((para) =>
    "<p>" + para.replace(/https?:\/\/[^\s<]+/g, (u) => '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>").replace(/\n/g, "<br>") + "</p>").join("");
  const pickLangs = (obj) => { const o = {}; LANGS.forEach((k) => { const v = obj && typeof obj[k] === "string" ? obj[k].trim() : ""; if (v) o[k] = v; }); return o; };

  function fromRow(r) {
    const media = (Array.isArray(r.media) ? r.media : []).filter((m) => m && (m.type === "image" || m.type === "video") && typeof m.path === "string");
    const img = media.find((m) => m.type === "image");
    const body = pickLangs(r.body);
    let summary = pickLangs(r.summary);
    if (!Object.keys(summary).length) {
      for (const k in body) { const txt = body[k].replace(/\s+/g, " "); summary[k] = txt.length > 120 ? txt.slice(0, 120) + "…" : txt; }
    }
    return {
      id: "db-" + r.id, rowId: r.id, remote: true, date: localDate(r.created_at), ts: r.created_at,
      authorId: r.author_id, authorName: r.author_name, tags: Array.isArray(r.tags) ? r.tags : [],
      cover: img ? mediaUrl(img.path) : null, title: pickLangs(r.title), summary, body, media,
    };
  }

  const loadScript = (src) => new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src));
    document.head.appendChild(s);
  });

  async function refreshMe() {
    const { data } = await sb.auth.getSession();
    const u = data && data.session && data.session.user;
    if (!u) { me = null; return; }
    const { data: name, error } = await sb.rpc("family_name");
    if (error) console.error(error);
    me = { id: u.id, email: u.email, name: name || null };
  }

  async function loadRemote() {
    try {
      await loadScript(SB_JS);
      sb = window.supabase.createClient(CFG.url, CFG.key);
    } catch (e) { console.error(e); remoteState = "error"; authKnown = true; render(); return; }
    try { await refreshMe(); } catch (e) { console.error(e); }
    authKnown = true;
    await syncProgress();
    const { data, error } = await sb.from("posts").select("*").order("created_at", { ascending: false }).limit(300);
    if (error) { console.error(error); remoteState = "error"; }
    else { remotePosts = data.map(fromRow); remoteState = "ready"; }
    const pg = currentRoute().page;
    if (["home", "posts", "post", "new", "login", "sql", "progress"].includes(pg)) render(); else renderChrome();
  }

  // Re-encode photos as JPEG ≤1600px: smaller files, and it drops EXIF (incl. GPS location).
  async function shrinkImage(file) {
    if (/gif$/i.test(file.type)) return file;
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
      return blob || file;
    } catch (e) { console.warn("could not shrink", file.name, e); return file; }
  }

  function renderLogin() {
    const c = $("#content");
    if (!authKnown) { c.innerHTML = '<p class="loading">' + t("loading") + "</p>"; return; }
    if (remoteState === "error" && !sb) { c.innerHTML = '<div class="article narrow"><div class="callout warn">' + t("liveError") + "</div></div>"; return; }
    if (me && me.name) { location.replace(loginNext); return; }
    let h = '<div class="article narrow"><div class="eyebrow">FAMILY</div><h1>' + t("signIn") + '</h1><p class="lede">' + t("loginIntro") + "</p>";
    if (me && !me.name) {
      h += '<div class="callout warn">' + t("notFamily") + '</div><p class="muted">' + esc(me.email || "") + '</p><button class="btn" id="signOutBtn">' + t("signOut") + "</button>";
    } else {
      h += '<form class="form" id="loginForm"><label>' + t("email") + '<input type="email" name="email" required autocomplete="username"></label>' +
        "<label>" + t("password") + '<input type="password" name="password" required autocomplete="current-password"></label>' +
        '<div class="btn-row"><button class="btn primary" type="submit">' + t("signInBtn") + '</button></div><div class="feedback bad hidden"></div></form>';
    }
    c.innerHTML = h + "</div>";
    const so = $("#signOutBtn");
    if (so) so.onclick = signOut;
    const f = $("#loginForm");
    if (f) f.onsubmit = async (e) => {
      e.preventDefault();
      const btn = $("button", f), fb = $(".feedback", f);
      btn.disabled = true; fb.classList.add("hidden");
      const { error } = await sb.auth.signInWithPassword({ email: f.elements.email.value.trim(), password: f.elements.password.value });
      if (error) { btn.disabled = false; fb.textContent = t("loginFail"); fb.classList.remove("hidden"); return; }
      await refreshMe();
      await syncProgress();
      render();
    };
  }

  async function signOut() {
    await sb.auth.signOut();
    me = null;
    location.hash = "#/";
    render();
  }

  function renderNewPost() {
    const c = $("#content");
    if (!authKnown) { c.innerHTML = '<p class="loading">' + t("loading") + "</p>"; return; }
    if (!me || !me.name) { loginNext = "#/new"; location.replace("#/login"); return; }
    const draft = store.get("draft:newpost", {});
    const names = { zh: "中文", en: "English", vi: "Tiếng Việt" };
    let h = '<div class="article"><div class="eyebrow">FAMILY</div><h1>' + t("newPost") + '</h1><p class="post-meta">' + esc(t("signedInAs", { name: me.name })) +
      ' · <a href="#" id="signOutLink">' + t("signOut") + '</a></p><form class="form" id="postForm"><p class="muted">' + t("langHint") + "</p>";
    [lang, ...LANGS.filter((k) => k !== lang)].forEach((k) => {
      h += '<details class="lang-block"' + (k === lang || (draft["title_" + k] || draft["body_" + k]) ? " open" : "") + "><summary>" + names[k] + "</summary>" +
        "<label>" + t("fTitle") + '<input type="text" name="title_' + k + '" maxlength="200"></label>' +
        "<label>" + t("fSummary") + '<input type="text" name="summary_' + k + '" maxlength="300"></label>' +
        "<label>" + t("fBody") + '<textarea name="body_' + k + '" rows="8"></textarea></label></details>';
    });
    h += '<fieldset class="chips"><legend>' + t("fTags") + "</legend>" +
      Object.keys(TAGS).map((g) => '<label><input type="checkbox" name="tag" value="' + esc(g) + '"' + (g === "family" ? " checked" : "") + "> " + esc(L(TAGS[g])) + "</label>").join("") + "</fieldset>";
    h += "<label>" + t("fMedia") + '<input type="file" name="media" accept="image/*,video/*" multiple></label><p class="muted small">' + t("mediaHint") +
      '</p><div class="file-list"></div><div class="btn-row"><button class="btn primary" type="submit">' + t("publish") +
      '</button><span class="kbd-hint status"></span></div><div class="feedback bad hidden"></div></form></div>';
    c.innerHTML = h;

    const f = $("#postForm"), fb = $(".feedback", f), status = $(".status", f), btn = $('button[type="submit"]', f);
    $("#signOutLink").onclick = (e) => { e.preventDefault(); signOut(); };
    // restore + autosave the text draft (per viewer, this browser only)
    f.querySelectorAll("input[type=text], textarea").forEach((el) => { if (draft[el.name]) el.value = draft[el.name]; });
    f.addEventListener("input", (e) => {
      if (!e.target.matches("input[type=text], textarea")) return;
      const d = {}; f.querySelectorAll("input[type=text], textarea").forEach((el) => { if (el.value) d[el.name] = el.value; });
      store.set("draft:newpost", d);
    });
    f.elements.media.onchange = () => {
      $(".file-list", f).innerHTML = [...f.elements.media.files].map((x) =>
        "<div" + (x.type.startsWith("video/") && x.size > MAX_VIDEO ? ' class="bad"' : "") + ">" + (x.type.startsWith("video/") ? "🎬 " : "🖼️ ") + esc(x.name) +
        ' <span class="muted">' + (x.size / 1048576).toFixed(1) + " MB</span></div>").join("");
    };

    f.onsubmit = async (e) => {
      e.preventDefault();
      fb.classList.add("hidden");
      const fail = (msg) => { fb.textContent = msg; fb.classList.remove("hidden"); btn.disabled = false; status.textContent = ""; };
      const grab = (field) => { const o = {}; LANGS.forEach((k) => { const v = f.elements[field + "_" + k].value.trim(); if (v) o[k] = v; }); return o; };
      const title = grab("title"), summary = grab("summary"), body = grab("body");
      if (!Object.keys(title).length) return fail(t("needTitle"));
      const files = [...f.elements.media.files].filter((x) => x.type.startsWith("image/") || x.type.startsWith("video/"));
      const big = files.find((x) => x.type.startsWith("video/") && x.size > MAX_VIDEO);
      if (big) return fail(t("tooBig", { name: big.name }));
      btn.disabled = true;

      const media = [];
      const stamp = Date.now().toString(36);
      for (let i = 0; i < files.length; i++) {
        status.textContent = t("uploading", { a: i + 1, b: files.length });
        const x = files[i], isImg = x.type.startsWith("image/");
        const blob = isImg ? await shrinkImage(x) : x;
        const type = blob.type || x.type;
        const ext = type === "image/jpeg" ? "jpg" : (x.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = me.id + "/" + stamp + "-" + i + "." + ext;
        const { error } = await sb.storage.from("media").upload(path, blob, { contentType: type, cacheControl: "31536000", upsert: false });
        if (error) {
          if (media.length) await sb.storage.from("media").remove(media.map((m) => m.path));
          return fail(t("publishFail", { msg: x.name + " — " + error.message }));
        }
        media.push({ type: isImg ? "image" : "video", path });
      }

      status.textContent = t("publishing");
      const tags = [...f.querySelectorAll('input[name="tag"]:checked')].map((x) => x.value);
      const { data, error } = await sb.from("posts").insert({ title, summary, body, tags, media }).select().single();
      if (error) {
        if (media.length) await sb.storage.from("media").remove(media.map((m) => m.path));
        return fail(t("publishFail", { msg: error.message }));
      }
      store.set("draft:newpost", {});
      const post = fromRow(data);
      remotePosts.unshift(post);
      location.hash = "#/post/" + post.id;
    };
  }

  async function deletePost(p) {
    if (!confirm(t("confirmDelete"))) return;
    const { error } = await sb.from("posts").delete().eq("id", p.rowId);
    if (error) { alert(error.message); return; }
    if (p.media.length) {
      const r = await sb.storage.from("media").remove(p.media.map((m) => m.path));
      if (r.error) console.warn("media not removed", r.error);
    }
    remotePosts = remotePosts.filter((x) => x.id !== p.id);
    location.hash = "#/posts";
  }

  // Comments box under every post (static or database)
  async function mountComments(p) {
    const box = $("#comments");
    if (!box) return;
    if (!sb) { box.innerHTML = remoteState === "error" ? '<p class="muted">' + t("liveError") + "</p>" : '<p class="muted">' + t("loading") + "</p>"; return; }
    const { data, error } = await sb.from("comments").select("*").eq("post_id", p.id).order("created_at", { ascending: true });
    if (!document.body.contains(box)) return;   // user navigated away
    if (error) { console.error(error); box.innerHTML = '<p class="muted">' + t("liveError") + "</p>"; return; }
    let h = "<h2>" + t("comments") + (data.length ? " (" + data.length + ")" : "") + '</h2><div class="comment-list">';
    h += data.length ? data.map((cm) => '<div class="comment"><div class="post-meta"><b>' + esc(cm.author_name) + "</b> · " + esc(fmtDateTime(cm.created_at)) +
      (me && cm.author_id === me.id ? ' · <button class="link-btn" data-del="' + esc(cm.id) + '">' + t("del") + "</button>" : "") + "</div>" + textHtml(cm.body) + "</div>").join("")
      : '<p class="muted">' + t("noComments") + "</p>";
    h += "</div>";
    if (me && me.name) {
      h += '<form class="form comment-form"><textarea name="body" rows="3" maxlength="2000" required placeholder="' + esc(t("writeComment")) + '"></textarea>' +
        '<div class="btn-row"><button class="btn primary" type="submit">' + t("send") + '</button><span class="post-meta">' + esc(t("signedInAs", { name: me.name })) +
        '</span></div><div class="feedback bad hidden"></div></form>';
    } else {
      h += '<p><a href="#/login" id="loginToComment">' + t("loginToComment") + " →</a></p>";
    }
    box.innerHTML = h;
    const lk = $("#loginToComment", box);
    if (lk) lk.onclick = () => { loginNext = "#/post/" + p.id; };
    box.querySelectorAll("[data-del]").forEach((b) => b.onclick = async () => {
      if (!confirm(t("confirmDelComment"))) return;
      const { error: err } = await sb.from("comments").delete().eq("id", b.dataset.del);
      if (err) alert(err.message); else mountComments(p);
    });
    const f = $(".comment-form", box);
    if (f) f.onsubmit = async (e) => {
      e.preventDefault();
      const text = f.elements.body.value.trim();
      if (!text) return;
      $("button", f).disabled = true;
      const { error: err } = await sb.from("comments").insert({ post_id: p.id, body: text });
      if (err) { const fb = $(".feedback", f); fb.textContent = t("publishFail", { msg: err.message }); fb.classList.remove("hidden"); $("button", f).disabled = false; return; }
      mountComments(p);
    };
  }

  // ---------- shared study progress (family only; needs sign-in) ----------
  const KNOWN_KEYS = new Set(LESSONS.flatMap((l) => l.exercises.map((_, i) => exKey(l, i))));
  const canSync = () => !!(sb && me && me.name);
  function track(key, what) {
    if (!canSync()) return;
    sb.rpc("track", { ex: key, what }).then(({ error }) => { if (error) console.error(error); }, console.error);
  }
  // Upload what this device has solved, then pull in what was solved on other devices.
  async function syncProgress() {
    if (!canSync()) return;
    try {
      const keys = Object.keys(solved).filter((k) => solved[k] && KNOWN_KEYS.has(k));
      if (keys.length) { const { error } = await sb.rpc("sync_solved", { keys }); if (error) throw error; }
      const { data, error } = await sb.from("progress").select("ex_key").eq("author_id", me.id).not("solved_at", "is", null);
      if (error) throw error;
      let added = false;
      data.forEach((r) => { if (KNOWN_KEYS.has(r.ex_key) && !solved[r.ex_key]) { solved[r.ex_key] = true; added = true; } });
      if (added) { store.set("solved", solved); renderChrome(); rewards.refreshPills(false); }
    } catch (e) { console.error(e); }
  }

  function syncNote() {
    if (!live || !authKnown || remoteState === "error") return "";
    if (me && me.name) return '<div class="callout sync-note">' + t("syncOn") + ' <a href="#/progress">' + t("viewFamily") + "</a></div>";
    return '<div class="callout sync-note">' + t("syncOff") + ' <a href="#/login" id="syncLogin">' + t("signInBtn") + " →</a></div>";
  }

  async function renderProgress() {
    const c = $("#content");
    if (!authKnown) { c.innerHTML = '<p class="loading">' + t("loading") + "</p>"; return; }
    if (!me || !me.name) { loginNext = "#/progress"; location.replace("#/login"); return; }
    c.innerHTML = '<div class="article"><div class="eyebrow">FAMILY · SQL</div><h1>' + t("progressPage") + '</h1><p class="lede">' + t("progressIntro") +
      '</p><div id="ppBody"><p class="loading">' + t("loading") + "</p></div></div>";
    const { data, error } = await sb.from("progress").select("author_id,author_name,ex_key,tries,solved_at,peeked_at,last_at").order("last_at", { ascending: false }).limit(5000);
    if (currentRoute().page !== "progress") return;
    const box = $("#ppBody");
    if (error) { console.error(error); box.innerHTML = '<div class="callout warn">' + t("liveError") + "</div>"; return; }
    const people = new Map();
    data.forEach((r) => {
      if (!KNOWN_KEYS.has(r.ex_key)) return;
      if (!people.has(r.author_id)) people.set(r.author_id, { id: r.author_id, name: r.author_name, last: r.last_at, rows: {} });
      const p = people.get(r.author_id);
      p.rows[r.ex_key] = r;
      if (r.last_at > p.last) p.last = r.last_at;
    });
    if (!people.size) { box.innerHTML = '<div class="callout">' + t("noProgress") + "</div>"; return; }
    const today = localDate(new Date().toISOString());
    const state = (r) => !r ? "none" : r.solved_at ? (r.peeked_at && r.peeked_at <= r.solved_at ? "peek" : "done") : (r.tries || r.peeked_at) ? "tried" : "none";
    const lessonNo = (l) => LESSONS.indexOf(l) + 1;
    const legend = '<div class="pp-legend">' + [["done", "lgDone"], ["peek", "lgPeek"], ["tried", "lgTried"], ["none", "lgNone"]]
      .map(([k, s]) => '<span><i class="pp-cell ' + k + '"></i>' + t(s) + "</span>").join("") + "</div>";
    let h = "";
    [...people.values()].sort((a, b) => (a.last < b.last ? 1 : -1)).forEach((p) => {
      const rows = Object.values(p.rows);
      const done = rows.filter((r) => r.solved_at).length;
      const todayN = rows.filter((r) => r.solved_at && localDate(r.solved_at) === today).length;
      const pct = Math.round((100 * done) / totalEx);
      h += '<section class="pp-person"><div class="pp-head"><h2>' + esc(p.name) + (me.id === p.id ? t("meTag") : "") + '</h2><span class="pp-count">' + done + " / " + totalEx + "</span></div>" +
        '<div class="pp-bar"><i style="width:' + pct + '%"></i></div><p class="post-meta">' + esc(t("lastActive", { t: fmtDateTime(p.last) })) +
        (todayN ? " · <b>" + t("todaySolved", { n: todayN }) + "</b>" : "") + "</p>";
      const stuck = [];
      LESSONS.forEach((l) => l.exercises.forEach((ex, i) => { const r = p.rows[exKey(l, i)]; if (state(r) === "tried") stuck.push({ l, i, r }); }));
      stuck.sort((a, b) => (a.r.last_at < b.r.last_at ? 1 : -1));
      h += "<h3>" + t("stuckTitle") + "</h3>" + (stuck.length ? '<ul class="pp-stuck">' + stuck.map(({ l, i, r }) =>
        '<li><a href="#/lesson/' + l.id + '">' + esc(t("lesson", { n: lessonNo(l) })) + " · " + esc(L(l.title)) + "</a> — " + esc(t("exN", { n: i + 1 })) +
        ' <span class="muted">' + (r.tries ? esc(t("triesN", { n: r.tries })) : "") + (r.peeked_at ? (r.tries ? " · " : "") + "👀 " + t("peekedTag") : "") + "</span></li>").join("") + "</ul>"
        : '<p class="muted">' + t("noStuck") + "</p>");
      h += '<details class="pp-lessons"' + (people.size === 1 || me.id !== p.id ? " open" : "") + "><summary>" + t("byLesson") + "</summary>" + legend + '<div class="pp-grid">';
      LESSONS.forEach((l) => {
        const cells = l.exercises.map((_, i) => { const r = p.rows[exKey(l, i)]; const st = state(r);
          const tip = t("exN", { n: i + 1 }) + " · " + t({ done: "lgDone", peek: "lgPeek", tried: "lgTried", none: "lgNone" }[st]) + (r && r.tries ? " · " + t("triesN", { n: r.tries }) : "");
          return '<i class="pp-cell ' + st + '" title="' + esc(tip) + '"></i>'; }).join("");
        const n = l.exercises.filter((_, i) => { const r = p.rows[exKey(l, i)]; return r && r.solved_at; }).length;
        h += '<a class="pp-row' + (n ? "" : " idle") + '" href="#/lesson/' + l.id + '"><span class="pp-no">' + lessonNo(l) + '</span><span class="pp-title">' + esc(L(l.title)) +
          '</span><span class="pp-cells">' + cells + '</span><span class="pp-n">' + n + "/" + l.exercises.length + "</span></a>";
      });
      h += "</div></details></section>";
    });
    box.innerHTML = h;
  }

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
    let body;
    if (p.remote) {
      body = textHtml(L(p.body)) + p.media.map((m) => '<figure class="media">' + (m.type === "image"
        ? '<img src="' + esc(mediaUrl(m.path)) + '" alt="" loading="lazy">'
        : '<video src="' + esc(mediaUrl(m.path)) + '" controls playsinline preload="metadata"></video>') + "</figure>").join("");
    } else body = L(p.body);   // posts in js/site.js are trusted HTML
    const mine = p.remote && me && me.id === p.authorId;
    $("#content").innerHTML = '<article class="article"><p><a href="#/posts">' + t("backPosts") + '</a></p><div class="post-meta">' + fmtDate(p.date) +
      (p.authorName ? " · " + esc(t("byAuthor", { name: p.authorName })) : "") + tagChips(p) +
      "</div><h1>" + esc(L(p.title)) + '</h1><div class="post-body">' + body + "</div>" +
      (mine ? '<p><button class="btn" id="delPost">🗑 ' + t("deletePost") + "</button></p>" : "") +
      (live ? '<section class="comments" id="comments"></section>' : "") +
      '<p class="footer">' + t("footer") + "</p></article>";
    if (mine) $("#delPost").onclick = () => deletePost(p);
    if (live) mountComments(p);
  }

  function renderMissing() {
    $("#content").innerHTML = '<div class="article"><p><a href="#/posts">' + t("backPosts") + "</a></p>" +
      (remoteState === "loading" ? '<p class="loading">' + t("loading") + "</p>" : '<div class="callout warn">' + t("notFound") + "</div>") + "</div>";
  }

  function renderCourse() {
    let h = '<div class="article wide"><section class="hero"><div class="eyebrow">SQL · ' + t("courseHome").toUpperCase() + "</div><h1>" + t("sqlCourse") + "</h1><p>" + t("courseIntro") + "</p>";
    const todo = solvedCount() ? LESSONS.findIndex((l) => !rewards.complete(l)) : 0;
    const start = LESSONS[Math.max(0, todo)];
    h += '<div class="btn-row"><a class="btn primary" href="#/lesson/' + start.id + '">' + (solvedCount() ? t("goOn", { n: LESSONS.indexOf(start) + 1 }) : t("startL1")) + '</a><a class="btn" href="#/playground">' + t("playground") + "</a></div>";
    h += '<div class="stats"><div class="stat"><b>' + LESSONS.length + "</b><span>" + t("topics") + '</span></div><div class="stat"><b>' + totalEx + "</b><span>" + t("exCount") +
      '</span></div><div class="stat"><b>' + diagramCount + "</b><span>" + t("diagrams") + '</span></div><div class="stat"><b>' + solvedCount() + "</b><span>" + t("solvedCount") + "</span></div></div></section>";
    h += syncNote();
    h += rewards.panel();
    h += "<h2>" + t("path") + '</h2><div class="cards">';
    LESSONS.forEach((l, i) => {
      h += '<a class="card" href="#/lesson/' + l.id + '"><div class="num">' + String(i + 1).padStart(2, "0") + "</div><h3>" + esc(L(l.title)) + "</h3><p>" + esc(L(l.summary)) +
        '</p><div class="card-foot">' + rewards.meter(l) + "</div></a>";
    });
    h += "</div><h2>" + t("schemaTitle") + "</h2><p>" + t("schemaText") + "</p>" + figure("images/schema.svg", UI.schemaCap);
    const firstReal = LESSONS.find((l) => l.db === "chinook");
    if (firstReal) {
      h += "<h2>" + t("realDb") + "</h2><p>" + t("realIntro") + '</p><p><a class="btn primary" href="#/lesson/' + firstReal.id + '">' + esc(L(firstReal.title)) + " →</a></p>";
    }
    const projects = LESSONS.filter((l) => l.project);
    if (projects.length) {
      h += "<h2>" + t("projects") + "</h2><p>" + t("projectsIntro") + '</p><div class="btn-row">' +
        projects.map((l) => '<a class="btn primary" href="#/lesson/' + l.id + '">' + esc(L(l.title)) + " →</a>").join("") + "</div>";
    }
    h += '<p class="footer">' + t("inBrowser") + "</p></div>";
    $("#content").innerHTML = h;
    const sl = $("#syncLogin");
    if (sl) sl.onclick = () => { loginNext = "#/sql"; };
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
      toolsHtml() + '<textarea class="editor" id="pgEditor" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" style="min-height:180px"></textarea>' +
      '<div class="btn-row" style="margin:10px 0"><button class="btn primary" id="pgRun">▶ ' + t("run") + '</button><span class="kbd-hint">Ctrl/⌘ + Enter</span></div>' +
      '<div class="ex-output" id="pgOut"></div><div id="pgFig"></div></div>';
    const ed = $("#pgEditor"), out = $("#pgOut");
    const select = (name) => {
      dbName = name;
      store.set("pgDb", name);
      document.querySelectorAll(".db-switch button").forEach((b) => b.classList.toggle("active", b.dataset.db === name));
      ed.value = store.get("pg:" + name, inits[name]);
      out.innerHTML = "";
      resetTools($("#content"));
      $("#pgFig").innerHTML = name === "chinook" ? figure("images/chinook.svg", UI.schemaRef) : figure("images/schema.svg", UI.schemaRef);
    };
    document.querySelectorAll(".db-switch button").forEach((b) => (b.onclick = () => select(b.dataset.db)));
    select(dbName);
    const run = () => withDb(out, () => { store.set("pg:" + dbName, ed.value); out.innerHTML = tableHtml(runSql(ed.value, null, dbName)); }, dbName);
    $("#pgRun").onclick = run;
    wireEditor(ed, run);
    wireTools($("#content .article"), ed, () => dbName);
  }

  function renderLesson(lesson) {
    const idx = LESSONS.indexOf(lesson);
    const dbName = lesson.db;
    const c = $("#content");
    let h = '<article class="article">';
    h += '<div class="eyebrow">' + t("lesson", { n: idx + 1 }).toUpperCase() + "</div>";
    h += "<h1>" + esc(L(lesson.title)) + "</h1>";
    h += '<p class="lede">' + esc(L(lesson.summary)) + "</p>";
    h += '<div class="lesson-bar">' + rewards.lessonBar(lesson) + "</div>";

    const kps = rewards.points(lesson);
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
      const k = kps.findIndex((p) => p.to === si);
      if (k >= 0) h += rewards.kpBlock(lesson, k);
    });

    h += '<h2 id="exercises">' + t("exercises") + "</h2><p>" + t("exercisesIntro") + "</p>";
    lesson.exercises.forEach((ex, i) => {
      const key = exKey(lesson, i);
      if (ex.group && (i === 0 || lesson.exercises[i - 1].group !== ex.group)) h += '<h3 class="ex-group">' + esc(L(ex.group)) + "</h3>";
      h += '<div class="exercise' + (solved[key] ? " solved" : "") + '" data-i="' + i + '">' +
        '<div class="ex-head"><span class="ex-badge">' + (idx + 1) + "." + (i + 1) + '</span><span class="ex-title">' + esc(L(ex.title)) +
        '</span><span class="ex-level">' + (lesson.project ? t("step", { n: i + 1 }) : lesson.review ? t("reviewQ", { n: i + 1 }) : lesson.drill ? "★".repeat(ex.stars) + "☆".repeat(3 - ex.stars) + " " + L(UI.drillLevel)[ex.stars] : t(UI.level[i + 1])) + '</span><span class="ex-status">' + (solved[key] ? "✓ " + t("solved") : '<span class="ex-pts">+' + rewards.exPoints(lesson, i) + " " + rewards.pts() + "</span>") + "</span></div>" +
        '<div class="ex-body"><div class="ex-prompt">' + L(ex.prompt) + (ex.check ? ' <small class="muted">' + t("checkQuery", { q: "<code>" + esc(ex.check) + "</code>" }) + "</small>" : "") + "</div>" +
        (ex.setup ? '<details class="setup-box"><summary>' + t("setupDone") + "</summary>" + codeBlock(ex.setup) + "</details>" : "") +
        toolsHtml() + '<textarea class="editor" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"></textarea>' +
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

    c.onclick = (e) => {
      const kp = e.target.closest("[data-kp]"), go = e.target.closest("[data-go]"), jump = e.target.closest("[data-jump]");
      if (kp) rewards.onRead(lesson, +kp.dataset.kp, kp);
      const n = go ? +go.dataset.go : jump ? lesson.exercises.findIndex((_, i) => !solved[exKey(lesson, i)]) : -1;
      const box = n >= 0 && c.querySelectorAll(".exercise")[n];
      if (box) { box.scrollIntoView({ block: "start" }); box.classList.remove("hello"); void box.offsetWidth; box.classList.add("hello"); }
    };

    c.querySelectorAll("[data-try]").forEach((btn) => {
      const si = btn.dataset.try;
      const out = c.querySelector('[data-out="' + si + '"]');
      const exm = lesson.sections[si].example;
      btn.onclick = () => withDb(out, () => (out.innerHTML = tableHtml(runSql(exm.sql, null, dbName, exm.setup))), dbName);
    });

    c.querySelectorAll(".exercise").forEach((box) => {
      const i = +box.dataset.i, ex = lesson.exercises[i], key = exKey(lesson, i);
      const dbName = ex.db || lesson.db;   // one exercise can use another database than its lesson
      const ed = $(".editor", box), out = $(".ex-output", box), fb = $(".feedback", box), sol = $(".solution", box);
      const draftKey = "draft:" + key;
      const starter = ex.starter ? "-- " + t("fixMe") + "\n" + ex.starter : "-- " + t("writeHere") + "\n";
      ed.value = store.get(draftKey, starter);
      if (ex.starter) ed.rows = starter.split("\n").length + 2;   // show the whole buggy query without scrolling
      ed.addEventListener("input", () => store.set(draftKey, ed.value));

      const setup = ex.setup;
      const run = () => withDb(out, () => { fb.classList.add("hidden"); out.innerHTML = tableHtml(runSql(ed.value, ex.check, dbName, setup)); }, dbName);
      const check = () => withDb(out, () => {
        if (!ed.value.replace(/--[^\n]*/g, "").trim()) { fb.className = "feedback bad"; fb.textContent = t("emptyInput"); return; }
        const user = runSql(ed.value, ex.check, dbName, setup);
        const r = compare(user, runSql(ex.solution, ex.check, dbName, setup), ex.ordered);
        out.innerHTML = tableHtml(user);
        const isNew = !solved[key];
        fb.className = "feedback " + (r.ok ? "ok" : "bad");
        fb.textContent = r.msg;
        track(key, r.ok ? "ok" : "try");
        if (r.ok) {
          box.classList.add("solved");
          $(".ex-status", box).textContent = "✓ " + t("solved");
          if (isNew) { box.classList.remove("cheer-card"); void box.offsetWidth; box.classList.add("cheer-card"); }
          $(".pulse", box)?.classList.remove("pulse");
          rewards.onCorrect(lesson, i, isNew, () => markSolved(key), checkBtn, fb);
        } else rewards.onWrong(lesson, i, r.near, box, fb);
      }, dbName);
      wireEditor(ed, run);
      wireTools($(".ex-body", box), ed, () => dbName, setup);
      box.querySelector('[data-act="run"]').onclick = run;
      const checkBtn = box.querySelector('[data-act="check"]');
      checkBtn.onclick = check;
      box.querySelector('[data-act="hint"]').onclick = (e) => { e.currentTarget.classList.remove("pulse"); $(".hint-box", box).classList.toggle("hidden"); };
      box.querySelector('[data-act="reset"]').onclick = () => { ed.value = starter; store.set(draftKey, starter); out.innerHTML = ""; fb.classList.add("hidden"); };
      const solBtn = box.querySelector('[data-act="sol"]');
      solBtn.onclick = () => withDb(sol, () => {
        const open = !sol.classList.toggle("hidden");
        solBtn.textContent = "📖 " + (open ? t("hideSol") : t("showSol"));
        if (!open) return;
        track(key, "peek");
        let s = "<h5>" + t("answerSql") + "</h5>" + codeBlock(ex.solution);
        if (ex.figure) s += figure(ex.figure, ex.figCaption || "");
        s += "<h5>" + t("howItWorks") + '</h5><ol class="steps">' + L(ex.steps).map((x) => "<li>" + x + "</li>").join("") + "</ol>";
        s += "<h5>" + (ex.check ? t("afterCheck") : t("expected")) + '</h5><div class="ex-output">' + tableHtml(runSql(ex.solution, ex.check, dbName, setup)) + "</div>";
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
  if (live) loadRemote();
})();
