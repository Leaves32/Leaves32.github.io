// SQL course · projects 20–21 · build a database from an empty file · 中文 / English / Tiếng Việt
//
// Each project runs on an EMPTY database (db: "empty"). Every step is one exercise.
// Steps marked keep: true change the database (CREATE / INSERT / ALTER / VIEW …);
// before each step, the model answers of all earlier keep-steps run automatically
// (ex.setup, built at the bottom of this file), so a mistake never blocks the next step.
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

(function () {
  const sheet = (cols, rows) =>
    '<div class="result-wrap data-wrap"><table class="result data-sheet"><thead><tr>' + cols.map((c) => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>" +
    rows.map((r) => "<tr>" + r.map((v) => (v === null ? '<td class="null">NULL</td>' : "<td>" + v + "</td>")).join("") + "</tr>").join("") + "</tbody></table></div>";

  // Checks the structure of every table: name, column, required (NOT NULL or primary key), primary key.
  const STRUCTURE = "SELECT m.name AS tbl, p.name AS col, (p.\"notnull\" OR p.pk) AS required, p.pk FROM sqlite_master m, pragma_table_info(m.name) p WHERE m.type = 'table' ORDER BY m.name, p.cid";

  // ---------------------------------------------------------------- project 1 data
  const EXPENSES = [
    [1, 1, 1, 86.5, "2025-01-03", "groceries"], [2, 2, 2, 30, "2025-01-05", "bus card"], [3, 1, 3, 299, "2025-01-12", "lamp"],
    [4, 2, 1, 120, "2025-01-18", "dinner out"], [5, 1, 4, 80, "2025-01-25", "movie"], [6, 2, 1, 64.8, "2025-02-02", "groceries"],
    [7, 1, 2, 45, "2025-02-08", "taxi"], [8, 2, 4, 150, "2025-02-14", "concert"], [9, 1, 1, 210, "2025-02-20", "hot pot"],
    [10, 2, 3, 35, "2025-02-27", "towels"],
  ];
  const q = (v) => (typeof v === "string" ? "'" + v + "'" : v === null ? "NULL" : String(v));
  const values = (rows) => rows.map((r) => "  (" + r.map(q).join(", ") + ")").join(",\n");

  const budget = {
    id: "project-budget",
    db: "empty",
    project: true,
    title: { zh: "实战项目 1：家庭记账本", en: "Project 1: Family expense book", vi: "Dự án 1: Sổ chi tiêu gia đình" },
    summary: {
      zh: "从空白数据库开始，自己设计表、录入账单，做出按月汇总、预算提醒和每人占比。",
      en: "Starting from an empty database, design the tables, enter the bills, and build monthly totals, budget alerts and each person's share.",
      vi: "Bắt đầu từ cơ sở dữ liệu trống, tự thiết kế bảng, nhập hóa đơn, rồi làm báo cáo theo tháng, cảnh báo ngân sách và tỷ lệ của từng người.",
    },
    sections: [
      {
        h: { zh: "我们要做什么", en: "What we're building", vi: "Chúng ta sẽ làm gì" },
        html: {
          zh: "<p>一个家庭记账本：记录<b>谁</b>、在<b>哪一类</b>上、<b>哪天</b>、花了<b>多少钱</b>。做完以后能回答这些问题：每个月各类花了多少？哪一类超预算了？这个月谁花得多？</p><p>这次数据库是<b>完全空的</b>，所有表都要你自己建。一共 6 步，每一步都是一道题：</p><ol><li>设计并创建 3 张表</li><li>录入数据</li><li>按月、按类别汇总</li><li>给类别加上每月预算</li><li>用视图做预算提醒</li><li>每个月每人花费的占比</li></ol>",
          en: "<p>A family expense book that records <b>who</b> spent <b>how much</b>, <b>on what</b>, and <b>when</b>. When it's done it can answer: how much went to each category each month? Which category went over budget? Who spent more this month?</p><p>This time the database is <b>completely empty</b> — you create every table yourself. There are 6 steps, each one an exercise:</p><ol><li>Design and create 3 tables</li><li>Enter the data</li><li>Totals by month and category</li><li>Add a monthly budget to each category</li><li>A budget-alert view</li><li>Each person's share of the month</li></ol>",
          vi: "<p>Một sổ chi tiêu gia đình ghi lại <b>ai</b> đã chi <b>bao nhiêu</b>, cho <b>việc gì</b>, vào <b>ngày nào</b>. Làm xong có thể trả lời: mỗi tháng từng loại tốn bao nhiêu? Loại nào vượt ngân sách? Tháng này ai chi nhiều hơn?</p><p>Lần này cơ sở dữ liệu <b>hoàn toàn trống</b> — bạn tự tạo mọi bảng. Có 6 bước, mỗi bước là một bài tập:</p><ol><li>Thiết kế và tạo 3 bảng</li><li>Nhập dữ liệu</li><li>Tổng hợp theo tháng và loại</li><li>Thêm ngân sách tháng cho từng loại</li><li>View cảnh báo ngân sách</li><li>Tỷ lệ chi tiêu của từng người trong tháng</li></ol>",
        },
        figure: "images/project_budget.svg",
        caption: {
          zh: "<b>设计图：</b>members（家人）和 categories（类别）各一张表，expenses（账单）通过两个外键指向它们。",
          en: "<b>Design:</b> one table for members and one for categories; expenses points at both through two foreign keys.",
          vi: "<b>Thiết kế:</b> một bảng members (thành viên) và một bảng categories (loại); expenses (khoản chi) trỏ tới cả hai qua hai khóa ngoại.",
        },
        callout: {
          zh: "<b>💡 怎么做项目题</b>每一步先自己想、自己写，写完点「提交检查」。随时可以点编辑器上方的「📋 表结构」看看数据库里现在有什么。实在卡住再看提示，最后才看答案。",
          en: "<b>💡 How to work through a project</b>Think and write each step yourself, then press “Check answer”. Open “📋 Tables” above the editor any time to see what's in the database now. Use the hint if you're stuck, and the solution only as a last resort.",
          vi: "<b>💡 Cách làm dự án</b>Tự suy nghĩ và viết từng bước, rồi bấm “Kiểm tra”. Lúc nào cũng có thể mở “📋 Cấu trúc bảng” phía trên ô soạn thảo để xem cơ sở dữ liệu đang có gì. Bí thì xem gợi ý, lời giải là lựa chọn cuối cùng.",
        },
      },
    ],
    exercises: [
      {
        keep: true,
        title: { zh: "设计并创建表", en: "Design and create the tables", vi: "Thiết kế và tạo bảng" },
        prompt: {
          zh: "创建下面 3 张表（列的顺序照写）：<ul><li><code>members</code>：<code>id</code> 整数主键；<code>name</code> 文字，不能为空、不能重复</li><li><code>categories</code>：<code>id</code> 整数主键；<code>name</code> 文字，不能为空、不能重复</li><li><code>expenses</code>：<code>id</code> 整数主键；<code>member_id</code> 整数，不能为空，外键指向 members；<code>category_id</code> 整数，不能为空，外键指向 categories；<code>amount</code> 小数，不能为空，必须大于 0；<code>spent_on</code> 文字（日期），不能为空；<code>note</code> 文字</li></ul>",
          en: "Create these 3 tables (columns in this order):<ul><li><code>members</code>: <code>id</code> integer primary key; <code>name</code> text, not null, unique</li><li><code>categories</code>: <code>id</code> integer primary key; <code>name</code> text, not null, unique</li><li><code>expenses</code>: <code>id</code> integer primary key; <code>member_id</code> integer, not null, foreign key to members; <code>category_id</code> integer, not null, foreign key to categories; <code>amount</code> real, not null, must be greater than 0; <code>spent_on</code> text (a date), not null; <code>note</code> text</li></ul>",
          vi: "Tạo 3 bảng sau (đúng thứ tự cột):<ul><li><code>members</code>: <code>id</code> khóa chính số nguyên; <code>name</code> chuỗi, không trống, không trùng</li><li><code>categories</code>: <code>id</code> khóa chính số nguyên; <code>name</code> chuỗi, không trống, không trùng</li><li><code>expenses</code>: <code>id</code> khóa chính số nguyên; <code>member_id</code> số nguyên, không trống, khóa ngoại tới members; <code>category_id</code> số nguyên, không trống, khóa ngoại tới categories; <code>amount</code> số thực, không trống, phải lớn hơn 0; <code>spent_on</code> chuỗi (ngày), không trống; <code>note</code> chuỗi</li></ul>",
        },
        hint: {
          zh: "三条 CREATE TABLE。外键写法：<code>member_id INTEGER NOT NULL REFERENCES members(id)</code>；金额：<code>amount REAL NOT NULL CHECK (amount > 0)</code>。",
          en: "Three CREATE TABLE statements. Foreign key: <code>member_id INTEGER NOT NULL REFERENCES members(id)</code>; amount: <code>amount REAL NOT NULL CHECK (amount > 0)</code>.",
          vi: "Ba câu CREATE TABLE. Khóa ngoại: <code>member_id INTEGER NOT NULL REFERENCES members(id)</code>; số tiền: <code>amount REAL NOT NULL CHECK (amount > 0)</code>.",
        },
        solution: "CREATE TABLE members (\n  id   INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\n\nCREATE TABLE categories (\n  id   INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\n\nCREATE TABLE expenses (\n  id          INTEGER PRIMARY KEY,\n  member_id   INTEGER NOT NULL REFERENCES members(id),\n  category_id INTEGER NOT NULL REFERENCES categories(id),\n  amount      REAL NOT NULL CHECK (amount > 0),\n  spent_on    TEXT NOT NULL,\n  note        TEXT\n);",
        check: STRUCTURE,
        ordered: true,
        figure: "images/project_budget.svg",
        steps: {
          zh: ["先建被指向的表（members、categories），再建指向它们的 expenses。", "“谁”和“哪一类”不直接写文字，而是存 id、用外键指向另一张表——这样改名字只要改一处，也不会出现拼写不一致。", "判题查询列出每张表的每一列、是否必填、是否主键。"],
          en: ["Create the tables being pointed at (members, categories) first, then expenses, which points at them.", "“Who” and “which category” are stored as ids with foreign keys instead of text — renaming then happens in one place, and spellings can't drift apart.", "The grading query lists every column of every table, whether it's required and whether it's the primary key."],
          vi: ["Tạo các bảng được trỏ tới (members, categories) trước, rồi mới tạo expenses trỏ tới chúng.", "“Ai” và “loại nào” được lưu bằng id với khóa ngoại thay vì chữ — đổi tên chỉ cần sửa một chỗ, và không bị viết lệch chính tả.", "Truy vấn chấm điểm liệt kê mọi cột của mọi bảng, có bắt buộc không và có phải khóa chính không."],
        },
      },
      {
        keep: true,
        title: { zh: "录入数据", en: "Enter the data", vi: "Nhập dữ liệu" },
        prompt: {
          zh: "把下面的数据插入三张表（<code>note</code> 可以不填）：",
          en: "Insert this data into the three tables (<code>note</code> is optional):",
          vi: "Thêm dữ liệu sau vào ba bảng (<code>note</code> có thể bỏ trống):",
        },
        hint: {
          zh: "一条 INSERT 可以插入多行：<code>INSERT INTO members (id, name) VALUES (1, 'Leaves'), (2, 'Gohy');</code>",
          en: "One INSERT can add several rows: <code>INSERT INTO members (id, name) VALUES (1, 'Leaves'), (2, 'Gohy');</code>",
          vi: "Một câu INSERT có thể thêm nhiều dòng: <code>INSERT INTO members (id, name) VALUES (1, 'Leaves'), (2, 'Gohy');</code>",
        },
        solution: "INSERT INTO members (id, name) VALUES\n  (1, 'Leaves'),\n  (2, 'Gohy');\n\nINSERT INTO categories (id, name) VALUES\n  (1, 'Food'),\n  (2, 'Transport'),\n  (3, 'Home'),\n  (4, 'Fun');\n\nINSERT INTO expenses (id, member_id, category_id, amount, spent_on, note) VALUES\n" + values(EXPENSES) + ";",
        check: "SELECT 'member' AS kind, id, name, NULL AS a, NULL AS b FROM members UNION ALL SELECT 'category', id, name, NULL, NULL FROM categories UNION ALL SELECT 'expense', id, member_id || '-' || category_id, amount, spent_on FROM expenses",
        steps: {
          zh: ["一条 INSERT 后面跟多组括号，一次插入多行。", "文字和日期用单引号，数字不加引号。", "判题查询把三张表的数据放在一起核对（备注不检查）：2 位家人、4 个类别、10 笔账单。"],
          en: ["One INSERT followed by several sets of brackets adds many rows at once.", "Text and dates go in single quotes; numbers don't.", "The grading query checks all three tables together (notes aren't checked): 2 members, 4 categories, 10 expenses."],
          vi: ["Một câu INSERT với nhiều cặp ngoặc thêm nhiều dòng cùng lúc.", "Chuỗi và ngày đặt trong nháy đơn; số thì không.", "Truy vấn chấm điểm kiểm tra cả ba bảng cùng lúc (không kiểm tra ghi chú): 2 thành viên, 4 loại, 10 khoản chi."],
        },
      },
      {
        title: { zh: "每月各类花了多少", en: "Monthly totals by category", vi: "Tổng mỗi tháng theo loại" },
        prompt: {
          zh: "统计每个月、每个类别的总花费。三列：<code>month</code>（如 <code>2025-01</code>）、<code>category</code>（类别名）、<code>total</code>（保留 2 位小数）。按月份排序，同一个月里花费多的在前。",
          en: "Total spending per month and category. Three columns: <code>month</code> (e.g. <code>2025-01</code>), <code>category</code> (the name), <code>total</code> (2 decimals). Sort by month, and within a month by largest total first.",
          vi: "Tổng chi tiêu theo tháng và theo loại. Ba cột: <code>month</code> (vd. <code>2025-01</code>), <code>category</code> (tên loại), <code>total</code> (2 chữ số thập phân). Sắp theo tháng, trong cùng tháng thì tổng lớn đứng trước.",
        },
        hint: {
          zh: "<code>strftime('%Y-%m', e.spent_on) AS month</code>，JOIN categories 拿到名字，<code>GROUP BY month, c.id</code>，<code>ROUND(SUM(e.amount), 2)</code>。",
          en: "<code>strftime('%Y-%m', e.spent_on) AS month</code>, JOIN categories for the name, <code>GROUP BY month, c.id</code>, <code>ROUND(SUM(e.amount), 2)</code>.",
          vi: "<code>strftime('%Y-%m', e.spent_on) AS month</code>, JOIN categories để lấy tên, <code>GROUP BY month, c.id</code>, <code>ROUND(SUM(e.amount), 2)</code>.",
        },
        solution: "SELECT strftime('%Y-%m', e.spent_on) AS month,\n       c.name AS category,\n       ROUND(SUM(e.amount), 2) AS total\nFROM expenses e\nJOIN categories c ON c.id = e.category_id\nGROUP BY month, c.id\nORDER BY month, total DESC;",
        ordered: true,
        steps: {
          zh: ["<code>strftime('%Y-%m', ...)</code> 把日期变成“年-月”，同一个月的账单就有了相同的值。", "按 (月份, 类别) 两列分组，每组求和。", "1 月 Home 最多（299），2 月 Food 最多（64.8 + 210 = 274.8）。"],
          en: ["<code>strftime('%Y-%m', ...)</code> turns each date into “year-month”, so bills from the same month share a value.", "Group by two columns (month, category) and sum each group.", "Home is the top category in January (299); Food in February (64.8 + 210 = 274.8)."],
          vi: ["<code>strftime('%Y-%m', ...)</code> đổi mỗi ngày thành “năm-tháng”, nên các khoản cùng tháng có cùng giá trị.", "Nhóm theo hai cột (tháng, loại) và cộng từng nhóm.", "Tháng 1 Home cao nhất (299); tháng 2 Food cao nhất (64.8 + 210 = 274.8)."],
        },
      },
      {
        keep: true,
        title: { zh: "加上每月预算", en: "Add a monthly budget", vi: "Thêm ngân sách tháng" },
        prompt: {
          zh: "给 <code>categories</code> 加一列 <code>budget</code>（小数，不能为空，默认 0），然后设置每月预算：Food 300、Transport 60、Home 200、Fun 100。",
          en: "Add a column <code>budget</code> to <code>categories</code> (real, not null, default 0), then set the monthly budgets: Food 300, Transport 60, Home 200, Fun 100.",
          vi: "Thêm cột <code>budget</code> vào <code>categories</code> (số thực, không trống, mặc định 0), rồi đặt ngân sách tháng: Food 300, Transport 60, Home 200, Fun 100.",
        },
        hint: {
          zh: "<code>ALTER TABLE categories ADD COLUMN budget REAL NOT NULL DEFAULT 0;</code> 然后 4 条 UPDATE（或者一条 UPDATE 配合 CASE）。",
          en: "<code>ALTER TABLE categories ADD COLUMN budget REAL NOT NULL DEFAULT 0;</code> then 4 UPDATEs (or one UPDATE with CASE).",
          vi: "<code>ALTER TABLE categories ADD COLUMN budget REAL NOT NULL DEFAULT 0;</code> rồi 4 câu UPDATE (hoặc một UPDATE với CASE).",
        },
        solution: "ALTER TABLE categories ADD COLUMN budget REAL NOT NULL DEFAULT 0;\n\nUPDATE categories\nSET budget = CASE name\n  WHEN 'Food'      THEN 300\n  WHEN 'Transport' THEN 60\n  WHEN 'Home'      THEN 200\n  WHEN 'Fun'       THEN 100\nEND;",
        check: "SELECT name, budget FROM categories ORDER BY id",
        ordered: true,
        steps: {
          zh: ["表已经有数据了，所以用 ALTER TABLE 加列，而不是删表重建。", "新列要 NOT NULL，就必须给 DEFAULT，已有的 4 行先填成 0。", "一条 UPDATE 配合 <code>CASE name WHEN ... THEN ...</code> 一次设置 4 个预算；写 4 条 UPDATE 也完全可以。"],
          en: ["The table already has data, so add the column with ALTER TABLE rather than dropping and recreating it.", "A NOT NULL column needs a DEFAULT; the 4 existing rows start at 0.", "One UPDATE with <code>CASE name WHEN ... THEN ...</code> sets all 4 budgets; 4 separate UPDATEs work just as well."],
          vi: ["Bảng đã có dữ liệu nên thêm cột bằng ALTER TABLE thay vì xóa rồi tạo lại.", "Cột NOT NULL cần có DEFAULT; 4 dòng hiện có bắt đầu bằng 0.", "Một UPDATE với <code>CASE name WHEN ... THEN ...</code> đặt cả 4 ngân sách; viết 4 câu UPDATE riêng cũng được."],
        },
      },
      {
        keep: true,
        title: { zh: "预算提醒视图", en: "A budget-alert view", vi: "View cảnh báo ngân sách" },
        prompt: {
          zh: "创建视图 <code>monthly_budget</code>，每个月、每个<b>有花费的</b>类别一行，五列依次为：<code>month</code>、<code>category</code>、<code>spent</code>（当月花费，2 位小数）、<code>budget</code>、<code>status</code>（花费超过预算为 <code>'over'</code>，否则 <code>'ok'</code>）。",
          en: "Create a view <code>monthly_budget</code> with one row per month and per category <b>that had spending</b>, five columns in order: <code>month</code>, <code>category</code>, <code>spent</code> (that month, 2 decimals), <code>budget</code>, <code>status</code> (<code>'over'</code> if spent is more than the budget, else <code>'ok'</code>).",
          vi: "Tạo view <code>monthly_budget</code>, mỗi tháng và mỗi loại <b>có chi tiêu</b> một dòng, năm cột theo thứ tự: <code>month</code>, <code>category</code>, <code>spent</code> (trong tháng, 2 chữ số thập phân), <code>budget</code>, <code>status</code> (<code>'over'</code> nếu chi vượt ngân sách, ngược lại <code>'ok'</code>).",
        },
        hint: {
          zh: "在第 3 步的查询上加 <code>c.budget</code> 和 <code>CASE WHEN SUM(e.amount) > c.budget THEN 'over' ELSE 'ok' END</code>，前面加 <code>CREATE VIEW monthly_budget AS</code>。",
          en: "Take step 3's query, add <code>c.budget</code> and <code>CASE WHEN SUM(e.amount) > c.budget THEN 'over' ELSE 'ok' END</code>, and put <code>CREATE VIEW monthly_budget AS</code> in front.",
          vi: "Lấy truy vấn ở bước 3, thêm <code>c.budget</code> và <code>CASE WHEN SUM(e.amount) > c.budget THEN 'over' ELSE 'ok' END</code>, rồi đặt <code>CREATE VIEW monthly_budget AS</code> phía trước.",
        },
        solution: "CREATE VIEW monthly_budget AS\nSELECT strftime('%Y-%m', e.spent_on) AS month,\n       c.name AS category,\n       ROUND(SUM(e.amount), 2) AS spent,\n       c.budget,\n       CASE WHEN SUM(e.amount) > c.budget THEN 'over' ELSE 'ok' END AS status\nFROM expenses e\nJOIN categories c ON c.id = e.category_id\nGROUP BY month, c.id;",
        check: "SELECT * FROM monthly_budget ORDER BY 1, 2",
        ordered: true,
        steps: {
          zh: ["视图把“每月预算对比”这个常用查询存起来，以后每个月只要 <code>SELECT * FROM monthly_budget</code>。", "预算存在 categories 里，按类别分组后可以直接取 <code>c.budget</code>。", "CASE 写在聚合之后：1 月 Home 299 > 200 → over；2 月 Fun 150 > 100 → over；其他都 ok。以后新记的账单会自动出现在视图里。"],
          en: ["The view saves the “month vs budget” query, so each month you just run <code>SELECT * FROM monthly_budget</code>.", "The budget lives in categories, and after grouping by category <code>c.budget</code> can be used directly.", "The CASE works on the aggregate: January Home 299 > 200 → over; February Fun 150 > 100 → over; everything else ok. New expenses show up in the view automatically."],
          vi: ["View lưu truy vấn “so sánh tháng với ngân sách”, nên mỗi tháng chỉ cần chạy <code>SELECT * FROM monthly_budget</code>.", "Ngân sách nằm trong categories, sau khi nhóm theo loại có thể dùng trực tiếp <code>c.budget</code>.", "CASE làm việc trên giá trị tổng hợp: tháng 1 Home 299 > 200 → over; tháng 2 Fun 150 > 100 → over; còn lại đều ok. Khoản chi mới sẽ tự xuất hiện trong view."],
        },
      },
      {
        title: { zh: "这个月谁花得多", en: "Who spent more each month", vi: "Tháng này ai chi nhiều hơn" },
        prompt: {
          zh: "每个月、每位家人一行，四列：<code>month</code>、<code>member</code>（名字）、<code>spent</code>（2 位小数）、<code>share</code>（占当月全家花费的百分比，保留 1 位小数，如 <code>42.5</code>）。按月份、名字排序。",
          en: "One row per month and family member, four columns: <code>month</code>, <code>member</code> (name), <code>spent</code> (2 decimals), <code>share</code> (percentage of the family's spending that month, 1 decimal, e.g. <code>42.5</code>). Sort by month, then name.",
          vi: "Mỗi tháng và mỗi thành viên một dòng, bốn cột: <code>month</code>, <code>member</code> (tên), <code>spent</code> (2 chữ số thập phân), <code>share</code> (phần trăm trên tổng chi của cả nhà trong tháng, 1 chữ số thập phân, vd. <code>42.5</code>). Sắp theo tháng, rồi theo tên.",
        },
        hint: {
          zh: "先按 (月份, 家人) 分组求和，再用窗口函数求当月总额：<code>SUM(SUM(e.amount)) OVER (PARTITION BY month)</code>。百分比 = 100.0 × 个人 ÷ 当月总额。",
          en: "Group by (month, member) and sum, then get the month total with a window function: <code>SUM(SUM(e.amount)) OVER (PARTITION BY month)</code>. Share = 100.0 × person ÷ month total.",
          vi: "Nhóm theo (tháng, thành viên) và cộng, rồi lấy tổng tháng bằng hàm cửa sổ: <code>SUM(SUM(e.amount)) OVER (PARTITION BY month)</code>. Tỷ lệ = 100.0 × cá nhân ÷ tổng tháng.",
        },
        solution: "SELECT strftime('%Y-%m', e.spent_on) AS month,\n       m.name AS member,\n       ROUND(SUM(e.amount), 2) AS spent,\n       ROUND(100.0 * SUM(e.amount) / SUM(SUM(e.amount)) OVER (PARTITION BY strftime('%Y-%m', e.spent_on)), 1) AS share\nFROM expenses e\nJOIN members m ON m.id = e.member_id\nGROUP BY month, m.id\nORDER BY month, member;",
        ordered: true,
        steps: {
          zh: ["GROUP BY 先算出每月每人的花费 <code>SUM(e.amount)</code>。", "窗口函数在分组<b>之后</b>运行：<code>SUM(SUM(e.amount)) OVER (PARTITION BY 月份)</code> 把同一个月的几个人加起来，但不会把行合并掉。", "1 月 Leaves 465.5 / 615.5 ≈ 75.6%，Gohy 24.4%；2 月 Leaves 255 / 504.8 ≈ 50.5%。用 <code>100.0</code> 而不是 <code>100</code>，避免整数除法。"],
          en: ["GROUP BY first gives each person's spending per month, <code>SUM(e.amount)</code>.", "Window functions run <b>after</b> grouping: <code>SUM(SUM(e.amount)) OVER (PARTITION BY month)</code> adds up everyone in the same month without merging the rows.", "January: Leaves 465.5 / 615.5 ≈ 75.6%, Gohy 24.4%; February: Leaves 255 / 504.8 ≈ 50.5%. Using <code>100.0</code> instead of <code>100</code> avoids integer division."],
          vi: ["GROUP BY tính trước chi tiêu của mỗi người mỗi tháng, <code>SUM(e.amount)</code>.", "Hàm cửa sổ chạy <b>sau</b> khi nhóm: <code>SUM(SUM(e.amount)) OVER (PARTITION BY tháng)</code> cộng mọi người trong cùng tháng mà không gộp các dòng.", "Tháng 1: Leaves 465.5 / 615.5 ≈ 75.6%, Gohy 24.4%; tháng 2: Leaves 255 / 504.8 ≈ 50.5%. Dùng <code>100.0</code> thay vì <code>100</code> để tránh chia số nguyên."],
        },
      },
    ],
  };
  // data sheets inside the step-2 prompt
  const expSheet = sheet(["id", "member_id", "category_id", "amount", "spent_on", "note"], EXPENSES);
  const p1Data = sheet(["members.id", "name"], [[1, "Leaves"], [2, "Gohy"]]) + sheet(["categories.id", "name"], [[1, "Food"], [2, "Transport"], [3, "Home"], [4, "Fun"]]) + "<b>expenses</b>" + expSheet;
  for (const k of ["zh", "en", "vi"]) budget.exercises[1].prompt[k] += p1Data;

  // ---------------------------------------------------------------- project 2 data
  const BOOKS = [
    [1, "The Little Prince", "Saint-Exupery", 1943], [2, "To Live", "Yu Hua", 1993], [3, "The Three-Body Problem", "Liu Cixin", 2008],
    [4, "Harry Potter", "J.K. Rowling", 1997], [5, "Norwegian Wood", "Haruki Murakami", 1987],
  ];
  const READERS = [[1, "An", "2024-09-01"], [2, "Binh", "2024-10-15"], [3, "Chen", "2025-01-10"], [4, "Dung", "2025-02-01"]];
  const LOANS = [
    [1, 1, 1, "2025-01-05", "2025-01-19"], [2, 3, 1, "2025-02-01", null], [3, 2, 2, "2025-01-20", "2025-02-02"],
    [4, 3, 2, "2025-01-02", "2025-01-30"], [5, 4, 3, "2025-02-10", null], [6, 1, 3, "2025-03-01", null],
    [7, 2, 3, "2025-02-05", "2025-02-20"],
  ];

  const library = {
    id: "project-library",
    db: "empty",
    project: true,
    title: { zh: "实战项目 2：社区图书馆借阅系统", en: "Project 2: Community library", vi: "Dự án 2: Thư viện cộng đồng" },
    summary: {
      zh: "从零搭一个借书系统：谁借了哪本书、什么时候还、有没有逾期、哪本书最受欢迎。",
      en: "Build a lending system from scratch: who borrowed which book, when it came back, what's overdue and which book is most popular.",
      vi: "Xây hệ thống mượn sách từ con số không: ai mượn sách nào, khi nào trả, sách nào quá hạn và sách nào được yêu thích nhất.",
    },
    sections: [
      {
        h: { zh: "我们要做什么", en: "What we're building", vi: "Chúng ta sẽ làm gì" },
        html: {
          zh: "<p>一个小区图书角的借阅系统。<b>还没还的书</b>怎么表示？借阅表里的 <code>returned_on</code> 留空（NULL）就代表还在外面——这是这个项目的关键设计。</p><ol><li>设计并创建 3 张表</li><li>录入数据</li><li>现在还借在外面的书</li><li>逾期提醒（借出超过 21 天）</li><li>用事务办理“还一本、借一本”</li><li>图书受欢迎程度排名</li></ol>",
          en: "<p>A lending system for a neighbourhood book corner. How do we show a book <b>that hasn't come back yet</b>? Its loan's <code>returned_on</code> is left empty (NULL) — that's the key design idea of this project.</p><ol><li>Design and create 3 tables</li><li>Enter the data</li><li>Books that are out right now</li><li>Overdue alert (out for more than 21 days)</li><li>Return one book and borrow another in one transaction</li><li>Rank the books by popularity</li></ol>",
          vi: "<p>Hệ thống mượn sách cho một góc sách khu phố. Làm sao biết một cuốn sách <b>chưa được trả</b>? Cột <code>returned_on</code> của lượt mượn để trống (NULL) — đó là ý tưởng thiết kế chính của dự án này.</p><ol><li>Thiết kế và tạo 3 bảng</li><li>Nhập dữ liệu</li><li>Sách đang được mượn</li><li>Cảnh báo quá hạn (mượn quá 21 ngày)</li><li>Trả một cuốn và mượn cuốn khác trong một giao dịch</li><li>Xếp hạng sách theo độ yêu thích</li></ol>",
        },
        figure: "images/project_library.svg",
        caption: {
          zh: "<b>设计图：</b>books（书）和 readers（读者）是“多对多”关系：一本书可以被很多人借，一个人可以借很多书。中间的 loans（借阅记录）把它们连起来。",
          en: "<b>Design:</b> books and readers are “many-to-many”: a book is borrowed by many people and a person borrows many books. The loans table in the middle links them.",
          vi: "<b>Thiết kế:</b> books (sách) và readers (bạn đọc) có quan hệ “nhiều-nhiều”: một cuốn sách được nhiều người mượn, một người mượn nhiều sách. Bảng loans ở giữa nối chúng lại.",
        },
      },
    ],
    exercises: [
      {
        keep: true,
        title: { zh: "设计并创建表", en: "Design and create the tables", vi: "Thiết kế và tạo bảng" },
        prompt: {
          zh: "创建 3 张表（列的顺序照写）：<ul><li><code>books</code>：<code>id</code> 整数主键；<code>title</code> 文字，不能为空；<code>author</code> 文字，不能为空；<code>year</code> 整数</li><li><code>readers</code>：<code>id</code> 整数主键；<code>name</code> 文字，不能为空；<code>joined_on</code> 文字（日期），不能为空</li><li><code>loans</code>：<code>id</code> 整数主键；<code>book_id</code> 整数，不能为空，外键指向 books；<code>reader_id</code> 整数，不能为空，外键指向 readers；<code>borrowed_on</code> 文字，不能为空；<code>returned_on</code> 文字（<b>可以为空</b>，空表示还没还）</li></ul>",
          en: "Create 3 tables (columns in this order):<ul><li><code>books</code>: <code>id</code> integer primary key; <code>title</code> text, not null; <code>author</code> text, not null; <code>year</code> integer</li><li><code>readers</code>: <code>id</code> integer primary key; <code>name</code> text, not null; <code>joined_on</code> text (a date), not null</li><li><code>loans</code>: <code>id</code> integer primary key; <code>book_id</code> integer, not null, foreign key to books; <code>reader_id</code> integer, not null, foreign key to readers; <code>borrowed_on</code> text, not null; <code>returned_on</code> text (<b>may be NULL</b> — NULL means not returned yet)</li></ul>",
          vi: "Tạo 3 bảng (đúng thứ tự cột):<ul><li><code>books</code>: <code>id</code> khóa chính số nguyên; <code>title</code> chuỗi, không trống; <code>author</code> chuỗi, không trống; <code>year</code> số nguyên</li><li><code>readers</code>: <code>id</code> khóa chính số nguyên; <code>name</code> chuỗi, không trống; <code>joined_on</code> chuỗi (ngày), không trống</li><li><code>loans</code>: <code>id</code> khóa chính số nguyên; <code>book_id</code> số nguyên, không trống, khóa ngoại tới books; <code>reader_id</code> số nguyên, không trống, khóa ngoại tới readers; <code>borrowed_on</code> chuỗi, không trống; <code>returned_on</code> chuỗi (<b>được để NULL</b> — NULL nghĩa là chưa trả)</li></ul>",
        },
        hint: {
          zh: "和项目 1 一样，先建 books、readers，再建指向它们的 loans。<code>returned_on TEXT</code> 不加 NOT NULL。",
          en: "As in project 1: create books and readers first, then loans, which points at them. <code>returned_on TEXT</code> has no NOT NULL.",
          vi: "Giống dự án 1: tạo books và readers trước, rồi loans trỏ tới chúng. <code>returned_on TEXT</code> không có NOT NULL.",
        },
        solution: "CREATE TABLE books (\n  id     INTEGER PRIMARY KEY,\n  title  TEXT NOT NULL,\n  author TEXT NOT NULL,\n  year   INTEGER\n);\n\nCREATE TABLE readers (\n  id        INTEGER PRIMARY KEY,\n  name      TEXT NOT NULL,\n  joined_on TEXT NOT NULL\n);\n\nCREATE TABLE loans (\n  id          INTEGER PRIMARY KEY,\n  book_id     INTEGER NOT NULL REFERENCES books(id),\n  reader_id   INTEGER NOT NULL REFERENCES readers(id),\n  borrowed_on TEXT NOT NULL,\n  returned_on TEXT\n);",
        check: STRUCTURE,
        ordered: true,
        figure: "images/project_library.svg",
        steps: {
          zh: ["多对多关系需要一张“中间表”：loans 每一行就是一次借书，同时记下哪本书、哪位读者。", "<code>returned_on</code> 故意允许 NULL：借出时还不知道哪天还，还书时再 UPDATE 填上。", "判题查询检查三张表的列、必填和主键。"],
          en: ["A many-to-many relationship needs a “link table”: each loans row is one borrowing, recording which book and which reader.", "<code>returned_on</code> deliberately allows NULL: when a book goes out we don't know the return date yet; an UPDATE fills it in later.", "The grading query checks the columns, required flags and primary keys of all three tables."],
          vi: ["Quan hệ nhiều-nhiều cần một “bảng trung gian”: mỗi dòng loans là một lần mượn, ghi lại sách nào và bạn đọc nào.", "<code>returned_on</code> cố ý cho phép NULL: lúc cho mượn chưa biết ngày trả; khi trả sẽ UPDATE điền vào.", "Truy vấn chấm điểm kiểm tra các cột, cờ bắt buộc và khóa chính của cả ba bảng."],
        },
      },
      {
        keep: true,
        title: { zh: "录入数据", en: "Enter the data", vi: "Nhập dữ liệu" },
        prompt: {
          zh: "把下面的数据插入三张表（NULL 直接写 <code>NULL</code>，不加引号）：",
          en: "Insert this data into the three tables (write NULL as <code>NULL</code>, no quotes):",
          vi: "Thêm dữ liệu sau vào ba bảng (NULL viết là <code>NULL</code>, không có nháy):",
        },
        hint: { zh: "三条多行 INSERT。注意书名里不要漏掉空格。", en: "Three multi-row INSERTs. Watch the spaces in the book titles.", vi: "Ba câu INSERT nhiều dòng. Chú ý khoảng trắng trong tên sách." },
        solution: "INSERT INTO books (id, title, author, year) VALUES\n" + values(BOOKS) + ";\n\nINSERT INTO readers (id, name, joined_on) VALUES\n" + values(READERS) +
          ";\n\nINSERT INTO loans (id, book_id, reader_id, borrowed_on, returned_on) VALUES\n" + values(LOANS) + ";",
        check: "SELECT 'book' AS kind, id, title AS a, author AS b, year AS c FROM books UNION ALL SELECT 'reader', id, name, joined_on, NULL FROM readers UNION ALL SELECT 'loan', id, book_id || '-' || reader_id, borrowed_on, returned_on FROM loans",
        steps: {
          zh: ["先插 books、readers，再插 loans——loans 里的 book_id、reader_id 要指向已经存在的行。", "还没还的书 <code>returned_on</code> 写 <code>NULL</code>（不是 <code>'NULL'</code> 字符串）。", "判题查询核对三张表的所有数据：5 本书、4 位读者、7 条借阅记录。"],
          en: ["Insert books and readers first, then loans — its book_id and reader_id must point at rows that exist.", "For books not yet returned, <code>returned_on</code> is <code>NULL</code> (not the text <code>'NULL'</code>).", "The grading query checks all data in the three tables: 5 books, 4 readers, 7 loans."],
          vi: ["Thêm books và readers trước, rồi mới thêm loans — book_id và reader_id phải trỏ tới dòng đã có.", "Sách chưa trả thì <code>returned_on</code> là <code>NULL</code> (không phải chuỗi <code>'NULL'</code>).", "Truy vấn chấm điểm kiểm tra toàn bộ dữ liệu của ba bảng: 5 sách, 4 bạn đọc, 7 lượt mượn."],
        },
      },
      {
        title: { zh: "还借在外面的书", en: "Books that are out now", vi: "Sách đang được mượn" },
        prompt: {
          zh: "列出现在还没有归还的借阅：<code>title</code>（书名）、<code>reader</code>（读者名字）、<code>borrowed_on</code>，按借出日期从早到晚。",
          en: "List the loans that haven't been returned: <code>title</code>, <code>reader</code> (the reader's name) and <code>borrowed_on</code>, oldest first.",
          vi: "Liệt kê các lượt mượn chưa trả: <code>title</code>, <code>reader</code> (tên bạn đọc) và <code>borrowed_on</code>, cũ nhất trước.",
        },
        hint: { zh: "loans JOIN books JOIN readers，<code>WHERE l.returned_on IS NULL</code>。", en: "loans JOIN books JOIN readers, <code>WHERE l.returned_on IS NULL</code>.", vi: "loans JOIN books JOIN readers, <code>WHERE l.returned_on IS NULL</code>." },
        solution: "SELECT b.title, r.name AS reader, l.borrowed_on\nFROM loans l\nJOIN books b   ON b.id = l.book_id\nJOIN readers r ON r.id = l.reader_id\nWHERE l.returned_on IS NULL\nORDER BY l.borrowed_on;",
        ordered: true,
        steps: {
          zh: ["从中间表 loans 出发，分别 JOIN 到 books 拿书名、JOIN 到 readers 拿名字。", "“还没还”就是 <code>returned_on IS NULL</code>（不能写 <code>= NULL</code>）。", "结果 3 本：An 借的《三体》、Chen 借的 Harry Potter 和 The Little Prince。"],
          en: ["Start from the link table loans, JOIN books for the title and readers for the name.", "“Not returned” is <code>returned_on IS NULL</code> (not <code>= NULL</code>).", "3 books are out: The Three-Body Problem with An, and Harry Potter and The Little Prince with Chen."],
          vi: ["Bắt đầu từ bảng trung gian loans, JOIN books để lấy tên sách và readers để lấy tên người.", "“Chưa trả” là <code>returned_on IS NULL</code> (không phải <code>= NULL</code>).", "Có 3 cuốn đang được mượn: The Three-Body Problem ở An, Harry Potter và The Little Prince ở Chen."],
        },
      },
      {
        title: { zh: "逾期提醒", en: "Overdue alert", vi: "Cảnh báo quá hạn" },
        prompt: {
          zh: "图书馆规定最多借 21 天。以 <code>'2025-03-15'</code> 为今天，找出还没还、并且已经借出<b>超过 21 天</b>的书：<code>reader</code>、<code>title</code>、<code>days_out</code>（借出天数，整数），按天数从多到少。",
          en: "Books may be kept for 21 days. Taking <code>'2025-03-15'</code> as today, find loans not yet returned that have been out for <b>more than 21 days</b>: <code>reader</code>, <code>title</code>, <code>days_out</code> (whole days), most days first.",
          vi: "Sách được mượn tối đa 21 ngày. Lấy <code>'2025-03-15'</code> là hôm nay, tìm các lượt mượn chưa trả và đã mượn <b>quá 21 ngày</b>: <code>reader</code>, <code>title</code>, <code>days_out</code> (số ngày, số nguyên), nhiều ngày nhất trước.",
        },
        hint: {
          zh: "<code>CAST(julianday('2025-03-15') - julianday(l.borrowed_on) AS INTEGER) AS days_out</code>，WHERE 里同时要求 returned_on 为空、天数 > 21。",
          en: "<code>CAST(julianday('2025-03-15') - julianday(l.borrowed_on) AS INTEGER) AS days_out</code>; in WHERE require both returned_on is NULL and days > 21.",
          vi: "<code>CAST(julianday('2025-03-15') - julianday(l.borrowed_on) AS INTEGER) AS days_out</code>; trong WHERE yêu cầu returned_on là NULL và số ngày > 21.",
        },
        solution: "SELECT r.name AS reader,\n       b.title,\n       CAST(julianday('2025-03-15') - julianday(l.borrowed_on) AS INTEGER) AS days_out\nFROM loans l\nJOIN books b   ON b.id = l.book_id\nJOIN readers r ON r.id = l.reader_id\nWHERE l.returned_on IS NULL\n  AND julianday('2025-03-15') - julianday(l.borrowed_on) > 21\nORDER BY days_out DESC;",
        ordered: true,
        steps: {
          zh: ["先找出还没还的 3 本（上一步的结果）。", "用 julianday 算借出天数：《三体》2-01 借出 → 42 天；Harry Potter 2-10 → 33 天；The Little Prince 3-01 → 14 天。", "WHERE 里不能用 SELECT 里的别名 days_out，所以把计算再写一遍；结果是 An（42 天）和 Chen（33 天）需要提醒。"],
          en: ["Start from the 3 books still out (last step's result).", "Count days with julianday: Three-Body out since 02-01 → 42 days; Harry Potter 02-10 → 33; The Little Prince 03-01 → 14.", "WHERE can't use the SELECT alias days_out, so the calculation is repeated there; An (42 days) and Chen (33 days) need a reminder."],
          vi: ["Bắt đầu từ 3 cuốn còn đang mượn (kết quả bước trước).", "Đếm số ngày bằng julianday: Three-Body mượn từ 02-01 → 42 ngày; Harry Potter 02-10 → 33; The Little Prince 03-01 → 14.", "WHERE không dùng được bí danh days_out trong SELECT nên phải viết lại phép tính; An (42 ngày) và Chen (33 ngày) cần được nhắc."],
        },
      },
      {
        keep: true,
        title: { zh: "还一本、借一本", en: "Return one, borrow one", vi: "Trả một cuốn, mượn một cuốn" },
        prompt: {
          zh: "2025-03-15，An（<code>reader_id = 1</code>）来还《The Three-Body Problem》（借阅记录 <code>id = 2</code>），同时借走《To Live》（<code>book_id = 2</code>）。在<b>一个事务</b>里完成：把记录 2 的 <code>returned_on</code> 设为 <code>'2025-03-15'</code>，再新增一条借阅（id 不用填，让它自动编号）。",
          en: "On 2025-03-15, An (<code>reader_id = 1</code>) returns The Three-Body Problem (loan <code>id = 2</code>) and borrows To Live (<code>book_id = 2</code>). Do it in <b>one transaction</b>: set loan 2's <code>returned_on</code> to <code>'2025-03-15'</code>, then add a new loan (leave out the id so it numbers itself).",
          vi: "Ngày 2025-03-15, An (<code>reader_id = 1</code>) trả The Three-Body Problem (lượt mượn <code>id = 2</code>) và mượn To Live (<code>book_id = 2</code>). Làm trong <b>một giao dịch</b>: đặt <code>returned_on</code> của lượt 2 thành <code>'2025-03-15'</code>, rồi thêm lượt mượn mới (bỏ id để tự đánh số).",
        },
        hint: {
          zh: "<code>BEGIN;</code> UPDATE loans ... WHERE id = 2; <code>INSERT INTO loans (book_id, reader_id, borrowed_on) VALUES (...);</code> <code>COMMIT;</code>",
          en: "<code>BEGIN;</code> UPDATE loans ... WHERE id = 2; <code>INSERT INTO loans (book_id, reader_id, borrowed_on) VALUES (...);</code> <code>COMMIT;</code>",
          vi: "<code>BEGIN;</code> UPDATE loans ... WHERE id = 2; <code>INSERT INTO loans (book_id, reader_id, borrowed_on) VALUES (...);</code> <code>COMMIT;</code>",
        },
        solution: "BEGIN;\n\nUPDATE loans\nSET returned_on = '2025-03-15'\nWHERE id = 2;\n\nINSERT INTO loans (book_id, reader_id, borrowed_on)\nVALUES (2, 1, '2025-03-15');\n\nCOMMIT;",
        check: "SELECT id, book_id, borrowed_on, returned_on FROM loans WHERE reader_id = 1 ORDER BY id",
        ordered: true,
        steps: {
          zh: ["还书 = 把那条借阅记录的 returned_on 从 NULL 改成日期（UPDATE），不是删除记录——历史要留着做统计。", "借书 = 新增一条 returned_on 为 NULL 的记录；不写 id，<code>INTEGER PRIMARY KEY</code> 自动编成 8。", "两步放进同一个事务，柜台系统中途出错时不会出现“书还了但没借出”的半截状态。"],
          en: ["Returning = changing that loan's returned_on from NULL to a date (UPDATE), not deleting it — history is kept for statistics.", "Borrowing = a new row with returned_on NULL; without an id, <code>INTEGER PRIMARY KEY</code> numbers it 8.", "Both steps sit in one transaction, so a crash at the desk can't leave a half-done “returned but not lent out” state."],
          vi: ["Trả sách = đổi returned_on của lượt mượn đó từ NULL thành ngày (UPDATE), không xóa — lịch sử được giữ để thống kê.", "Mượn sách = thêm dòng mới có returned_on là NULL; không ghi id thì <code>INTEGER PRIMARY KEY</code> tự đánh số 8.", "Hai bước nằm trong một giao dịch, nên nếu quầy gặp lỗi giữa chừng cũng không bị tình trạng nửa vời “đã trả nhưng chưa cho mượn”."],
        },
      },
      {
        title: { zh: "最受欢迎的书", en: "The most popular books", vi: "Những cuốn sách được yêu thích nhất" },
        prompt: {
          zh: "给<b>所有</b>书（包括从没被借过的）按借阅次数排名：<code>title</code>、<code>times</code>（被借次数）、<code>rnk</code>（用 RANK，次数一样名次相同）。按名次、书名排序。",
          en: "Rank <b>every</b> book (including ones never borrowed) by number of loans: <code>title</code>, <code>times</code> (number of loans), <code>rnk</code> (use RANK, so ties share a place). Sort by rank, then title.",
          vi: "Xếp hạng <b>mọi</b> cuốn sách (kể cả sách chưa ai mượn) theo số lượt mượn: <code>title</code>, <code>times</code> (số lượt mượn), <code>rnk</code> (dùng RANK, bằng nhau thì cùng hạng). Sắp theo hạng, rồi theo tên sách.",
        },
        hint: {
          zh: "books LEFT JOIN loans，<code>COUNT(l.id)</code>，再加 <code>RANK() OVER (ORDER BY COUNT(l.id) DESC)</code>。",
          en: "books LEFT JOIN loans, <code>COUNT(l.id)</code>, plus <code>RANK() OVER (ORDER BY COUNT(l.id) DESC)</code>.",
          vi: "books LEFT JOIN loans, <code>COUNT(l.id)</code>, thêm <code>RANK() OVER (ORDER BY COUNT(l.id) DESC)</code>.",
        },
        solution: "SELECT b.title,\n       COUNT(l.id) AS times,\n       RANK() OVER (ORDER BY COUNT(l.id) DESC) AS rnk\nFROM books b\nLEFT JOIN loans l ON l.book_id = b.id\nGROUP BY b.id\nORDER BY rnk, b.title;",
        ordered: true,
        steps: {
          zh: ["LEFT JOIN 让从没被借过的 Norwegian Wood 也出现，<code>COUNT(l.id)</code> 给它 0。", "上一步 An 借了 To Live，所以它现在被借 3 次，排第 1。", "RANK 遇到并列会跳号：The Little Prince 和 The Three-Body Problem 都是 2 次，并列第 2；下一名 Harry Potter 是第 4，不是第 3。"],
          en: ["The LEFT JOIN keeps Norwegian Wood, which was never borrowed; <code>COUNT(l.id)</code> gives it 0.", "An borrowed To Live in the last step, so it now has 3 loans and ranks 1st.", "RANK skips after a tie: The Little Prince and The Three-Body Problem both have 2 and share 2nd; Harry Potter comes 4th, not 3rd."],
          vi: ["LEFT JOIN giữ Norwegian Wood, cuốn chưa ai mượn; <code>COUNT(l.id)</code> cho nó 0.", "Ở bước trước An đã mượn To Live, nên giờ nó có 3 lượt và đứng thứ 1.", "RANK nhảy số khi bằng nhau: The Little Prince và The Three-Body Problem đều 2 lượt, cùng hạng 2; Harry Potter đứng thứ 4, không phải 3."],
        },
      },
    ],
  };
  const p2Data = "<b>books</b>" + sheet(["id", "title", "author", "year"], BOOKS) + "<b>readers</b>" + sheet(["id", "name", "joined_on"], READERS) +
    "<b>loans</b>" + sheet(["id", "book_id", "reader_id", "borrowed_on", "returned_on"], LOANS);
  for (const k of ["zh", "en", "vi"]) library.exercises[1].prompt[k] += p2Data;

  // Each step starts from the model answers of all earlier steps that change the database.
  for (const lesson of [budget, library]) {
    let setup = "";
    lesson.exercises.forEach((ex) => {
      if (setup) ex.setup = setup;
      if (ex.keep) setup += (setup ? "\n\n" : "") + ex.solution;
    });
    LESSONS.push(lesson);
  }
})();

if (typeof module !== "undefined") module.exports = { LESSONS };
