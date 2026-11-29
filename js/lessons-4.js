// SQL course · lessons 14–17 · functions, set operations, CREATE TABLE, views / indexes / transactions · 中文 / English / Tiếng Việt
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

LESSONS.push(
  // ------------------------------------------------------------------ 14
  {
    id: "functions",
    title: { zh: "文字与日期函数", en: "Text & date functions", vi: "Hàm xử lý chuỗi và ngày tháng" },
    summary: {
      zh: "截取、拼接、大小写转换，以及日期的加减和相差天数。",
      en: "Slice, join and change the case of text, and add to or subtract dates.",
      vi: "Cắt, nối, đổi chữ hoa thường, và cộng trừ ngày tháng.",
    },
    sections: [
      {
        h: { zh: "常用文字函数", en: "Everyday text functions", vi: "Các hàm chuỗi hay dùng" },
        html: {
          zh: "<ul><li><code>UPPER(s)</code> / <code>LOWER(s)</code>：转大写 / 小写</li><li><code>LENGTH(s)</code>：字符个数</li><li><code>SUBSTR(s, 开始, 长度)</code>：截取一段，位置<b>从 1 开始</b>数；省略长度就截到最后</li><li><code>INSTR(s, '@')</code>：找某个字符第一次出现的位置，找不到返回 0</li><li><code>REPLACE(s, 旧, 新)</code>、<code>TRIM(s)</code>（去掉两头空格）</li><li><code>a || b</code>：把两段文字拼起来</li></ul>",
          en: "<ul><li><code>UPPER(s)</code> / <code>LOWER(s)</code>: change case</li><li><code>LENGTH(s)</code>: number of characters</li><li><code>SUBSTR(s, start, length)</code>: take a slice; positions <b>start at 1</b>; leave out the length to go to the end</li><li><code>INSTR(s, '@')</code>: position of the first match, or 0 if not found</li><li><code>REPLACE(s, old, new)</code>, <code>TRIM(s)</code> (strip spaces at both ends)</li><li><code>a || b</code>: join two pieces of text</li></ul>",
          vi: "<ul><li><code>UPPER(s)</code> / <code>LOWER(s)</code>: đổi chữ hoa / thường</li><li><code>LENGTH(s)</code>: số ký tự</li><li><code>SUBSTR(s, bắt_đầu, độ_dài)</code>: cắt một đoạn; vị trí <b>đếm từ 1</b>; bỏ độ dài thì cắt đến hết</li><li><code>INSTR(s, '@')</code>: vị trí xuất hiện đầu tiên, không thấy thì trả về 0</li><li><code>REPLACE(s, cũ, mới)</code>, <code>TRIM(s)</code> (bỏ khoảng trắng hai đầu)</li><li><code>a || b</code>: nối hai đoạn chuỗi</li></ul>",
        },
        figure: "images/functions.svg",
        caption: {
          zh: "<b>图解：</b>先用 INSTR 找到 @ 在第 6 位，再用 SUBSTR 截出前面的用户名和后面的域名。",
          en: "<b>Diagram:</b> INSTR finds the @ at position 6, then SUBSTR cuts out the user name before it and the domain after it.",
          vi: "<b>Minh họa:</b> INSTR tìm thấy @ ở vị trí 6, rồi SUBSTR cắt ra tên người dùng phía trước và tên miền phía sau.",
        },
        example: {
          note: { zh: "大小写、长度和拼接：", en: "Case, length and joining text:", vi: "Chữ hoa, độ dài và nối chuỗi:" },
          sql: "SELECT name,\n       UPPER(name)  AS upper_name,\n       LENGTH(name) AS len,\n       name || ' (' || title || ')' AS label\nFROM employees\nLIMIT 5;",
        },
      },
      {
        h: { zh: "日期：在 SQLite 里就是文字", en: "Dates: just text in SQLite", vi: "Ngày tháng: chỉ là chuỗi trong SQLite" },
        html: {
          zh: "<p>SQLite 没有专门的日期类型，日期按 <code>'YYYY-MM-DD'</code> 格式存成文字。这个格式的好处是：按文字排序就等于按时间排序，<code>WHERE order_date >= '2024-03-01'</code> 也能直接用。</p><ul><li><code>strftime('%Y', d)</code> 取年份，<code>'%m'</code> 取月份，<code>'%Y-%m'</code> 得到“年-月”，按月统计时最常用</li><li><code>date(d, '+7 days')</code>、<code>date(d, '-1 month')</code>：日期加减</li><li><code>julianday(a) - julianday(b)</code>：两个日期相差多少天</li></ul>",
          en: "<p>SQLite has no special date type: dates are stored as text in <code>'YYYY-MM-DD'</code> format. The nice part is that sorting the text sorts by time, and <code>WHERE order_date >= '2024-03-01'</code> just works.</p><ul><li><code>strftime('%Y', d)</code> gives the year, <code>'%m'</code> the month, <code>'%Y-%m'</code> “year-month” — the usual choice for monthly reports</li><li><code>date(d, '+7 days')</code>, <code>date(d, '-1 month')</code>: add or subtract</li><li><code>julianday(a) - julianday(b)</code>: number of days between two dates</li></ul>",
          vi: "<p>SQLite không có kiểu ngày riêng: ngày được lưu dạng chuỗi <code>'YYYY-MM-DD'</code>. Điểm hay là sắp xếp chuỗi cũng chính là sắp xếp theo thời gian, và <code>WHERE order_date >= '2024-03-01'</code> dùng được ngay.</p><ul><li><code>strftime('%Y', d)</code> lấy năm, <code>'%m'</code> lấy tháng, <code>'%Y-%m'</code> ra “năm-tháng” — hay dùng nhất khi thống kê theo tháng</li><li><code>date(d, '+7 days')</code>, <code>date(d, '-1 month')</code>: cộng trừ ngày</li><li><code>julianday(a) - julianday(b)</code>: số ngày giữa hai ngày</li></ul>",
        },
        example: {
          note: { zh: "月份、7 天后的日期、距离 2024-06-30 过了多少天：", en: "Month, the date 7 days later, and days before 2024-06-30:", vi: "Tháng, ngày sau 7 ngày, và số ngày tính đến 2024-06-30:" },
          sql: "SELECT order_date,\n       strftime('%Y-%m', order_date)  AS month,\n       date(order_date, '+7 days')    AS due,\n       CAST(julianday('2024-06-30') - julianday(order_date) AS INTEGER) AS days_ago\nFROM orders\nLIMIT 5;",
        },
      },
      {
        warn: true,
        callout: {
          zh: "<b>⚠️ 整数除法的坑</b><code>7 / 2</code> 的结果是 <code>3</code>，不是 3.5——两个整数相除，小数部分会被直接丢掉。只要有一边是小数就行：<code>7 / 2.0</code> 或 <code>CAST(7 AS REAL) / 2</code>，再用 <code>ROUND(x, 2)</code> 保留两位小数。",
          en: "<b>⚠️ The integer-division trap</b><code>7 / 2</code> gives <code>3</code>, not 3.5 — dividing two integers throws the fraction away. Make one side a decimal: <code>7 / 2.0</code> or <code>CAST(7 AS REAL) / 2</code>, then <code>ROUND(x, 2)</code> to keep two decimals.",
          vi: "<b>⚠️ Bẫy chia số nguyên</b><code>7 / 2</code> cho ra <code>3</code>, không phải 3.5 — chia hai số nguyên sẽ bỏ phần thập phân. Hãy cho một vế là số thực: <code>7 / 2.0</code> hoặc <code>CAST(7 AS REAL) / 2</code>, rồi <code>ROUND(x, 2)</code> để giữ hai chữ số thập phân.",
        },
        example: {
          note: { zh: "自己运行看看区别：", en: "Run it and compare:", vi: "Chạy thử và so sánh:" },
          sql: "SELECT 7 / 2                AS int_div,\n       7 / 2.0              AS real_div,\n       CAST(7 AS REAL) / 2  AS cast_div,\n       ROUND(7 / 3.0, 2)    AS rounded;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "名字有多长", en: "How long is each name?", vi: "Tên dài bao nhiêu?" },
        prompt: {
          zh: "列出每位客户的 <code>name</code> 和名字的字符数（命名为 <code>len</code>）。按 len 从大到小排列，一样长的按名字字母顺序。",
          en: "List every customer's <code>name</code> and the number of characters in it (call it <code>len</code>). Sort by len from largest to smallest, and by name when they tie.",
          vi: "Liệt kê <code>name</code> của mọi khách hàng và số ký tự của tên (đặt là <code>len</code>). Sắp xếp len từ lớn đến nhỏ, bằng nhau thì theo tên.",
        },
        hint: { zh: "<code>LENGTH(name) AS len</code>，然后 <code>ORDER BY len DESC, name</code>。", en: "<code>LENGTH(name) AS len</code>, then <code>ORDER BY len DESC, name</code>.", vi: "<code>LENGTH(name) AS len</code>, rồi <code>ORDER BY len DESC, name</code>." },
        solution: "SELECT name, LENGTH(name) AS len\nFROM customers\nORDER BY len DESC, name;",
        ordered: true,
        steps: {
          zh: ["<code>LENGTH(name)</code> 数字符个数，空格也算一个（<code>Wang Fang</code> 是 9）。", "ORDER BY 可以直接用别名 <code>len</code>。", "第二个排序条件 <code>name</code> 只在 len 相同时起作用：三个长度为 8 的名字按字母排。"],
          en: ["<code>LENGTH(name)</code> counts characters, spaces included (<code>Wang Fang</code> is 9).", "ORDER BY can use the alias <code>len</code> directly.", "The second sort key <code>name</code> only matters when len ties: the three 8-character names come out alphabetically."],
          vi: ["<code>LENGTH(name)</code> đếm ký tự, tính cả khoảng trắng (<code>Wang Fang</code> là 9).", "ORDER BY có thể dùng trực tiếp bí danh <code>len</code>.", "Khóa sắp xếp thứ hai <code>name</code> chỉ có tác dụng khi len bằng nhau: ba tên dài 8 ký tự được xếp theo chữ cái."],
        },
      },
      {
        title: { zh: "截出邮箱用户名", en: "Cut out the e-mail user name", vi: "Cắt lấy tên người dùng trong email" },
        prompt: {
          zh: "对有邮箱的员工，显示 <code>name</code> 和邮箱里 <code>@</code> 前面的部分（命名为 <code>username</code>）。例如 <code>alice@corp.com</code> → <code>alice</code>。",
          en: "For employees who have an e-mail, show <code>name</code> and the part of the e-mail before the <code>@</code> (call it <code>username</code>). E.g. <code>alice@corp.com</code> → <code>alice</code>.",
          vi: "Với các nhân viên có email, hiển thị <code>name</code> và phần trước dấu <code>@</code> (đặt là <code>username</code>). Ví dụ <code>alice@corp.com</code> → <code>alice</code>.",
        },
        hint: {
          zh: "<code>INSTR(email, '@')</code> 是 @ 的位置，用户名长度就是它减 1：<code>SUBSTR(email, 1, INSTR(email, '@') - 1)</code>。别忘了排除 NULL。",
          en: "<code>INSTR(email, '@')</code> is where the @ is, so the user name is one shorter: <code>SUBSTR(email, 1, INSTR(email, '@') - 1)</code>. Remember to skip NULLs.",
          vi: "<code>INSTR(email, '@')</code> là vị trí của @, nên tên người dùng ngắn hơn 1: <code>SUBSTR(email, 1, INSTR(email, '@') - 1)</code>. Nhớ bỏ các giá trị NULL.",
        },
        solution: "SELECT name,\n       SUBSTR(email, 1, INSTR(email, '@') - 1) AS username\nFROM employees\nWHERE email IS NOT NULL;",
        figure: "images/functions.svg",
        steps: {
          zh: ["<code>WHERE email IS NOT NULL</code> 去掉没有邮箱的 Carol、Frank、Jack。", "<code>INSTR(email, '@')</code>：alice@corp.com 里 @ 在第 6 位。", "从第 1 位开始截 6 − 1 = 5 个字符，得到 <code>alice</code>。每一行都按自己的 @ 位置计算，所以 bob 截 3 个、emma 截 4 个。"],
          en: ["<code>WHERE email IS NOT NULL</code> drops Carol, Frank and Jack, who have no e-mail.", "<code>INSTR(email, '@')</code>: in alice@corp.com the @ is at position 6.", "Take 6 − 1 = 5 characters from position 1 → <code>alice</code>. Each row uses its own @ position, so bob takes 3 and emma 4."],
          vi: ["<code>WHERE email IS NOT NULL</code> loại Carol, Frank và Jack vì không có email.", "<code>INSTR(email, '@')</code>: trong alice@corp.com dấu @ ở vị trí 6.", "Lấy 6 − 1 = 5 ký tự từ vị trí 1 → <code>alice</code>. Mỗi dòng dùng vị trí @ của riêng nó, nên bob lấy 3 và emma lấy 4."],
        },
      },
      {
        title: { zh: "注册多久才下第一单", en: "Days until the first order", vi: "Bao lâu mới đặt đơn đầu tiên" },
        prompt: {
          zh: "对每位下过单的客户，算出从注册（<code>signup_date</code>）到<b>第一笔</b>订单相隔多少天（整数，命名为 <code>days</code>）。显示 <code>name</code> 和 <code>days</code>，按 days 从大到小。",
          en: "For each customer who has ordered, work out how many days passed between signing up (<code>signup_date</code>) and their <b>first</b> order (a whole number called <code>days</code>). Show <code>name</code> and <code>days</code>, largest first.",
          vi: "Với mỗi khách hàng đã đặt hàng, tính số ngày từ lúc đăng ký (<code>signup_date</code>) đến đơn hàng <b>đầu tiên</b> (số nguyên, đặt là <code>days</code>). Hiển thị <code>name</code> và <code>days</code>, từ lớn đến nhỏ.",
        },
        hint: {
          zh: "JOIN orders 后 GROUP BY 客户，第一笔订单日期是 <code>MIN(o.order_date)</code>；天数用 <code>CAST(julianday(...) - julianday(...) AS INTEGER)</code>。",
          en: "JOIN orders and GROUP BY customer; the first order date is <code>MIN(o.order_date)</code>; days are <code>CAST(julianday(...) - julianday(...) AS INTEGER)</code>.",
          vi: "JOIN orders rồi GROUP BY khách hàng; ngày đơn đầu tiên là <code>MIN(o.order_date)</code>; số ngày là <code>CAST(julianday(...) - julianday(...) AS INTEGER)</code>.",
        },
        solution: "SELECT c.name,\n       CAST(julianday(MIN(o.order_date)) - julianday(c.signup_date) AS INTEGER) AS days\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.id\nORDER BY days DESC;",
        ordered: true,
        steps: {
          zh: ["INNER JOIN 只保留下过单的客户，所以没有订单的 Zhao Lei 不会出现。", "按客户分组后，<code>MIN(o.order_date)</code> 就是每人的第一笔订单日期（日期是 YYYY-MM-DD 文字，最小就是最早）。", "<code>julianday</code> 把日期变成天数，两者相减就是间隔，<code>CAST(... AS INTEGER)</code> 变成整数。Li Wei 2022-01-10 注册、2024-01-05 第一单，相隔 725 天。"],
          en: ["The INNER JOIN keeps only customers with orders, so Zhao Lei (no orders) disappears.", "After grouping by customer, <code>MIN(o.order_date)</code> is each person's first order (YYYY-MM-DD text: smallest = earliest).", "<code>julianday</code> turns a date into a day number; subtracting gives the gap, and <code>CAST(... AS INTEGER)</code> makes it whole. Li Wei signed up 2022-01-10 and first ordered 2024-01-05: 725 days."],
          vi: ["INNER JOIN chỉ giữ khách hàng có đơn, nên Zhao Lei (không có đơn) không xuất hiện.", "Sau khi nhóm theo khách hàng, <code>MIN(o.order_date)</code> là ngày đơn đầu tiên của mỗi người (chuỗi YYYY-MM-DD: nhỏ nhất = sớm nhất).", "<code>julianday</code> đổi ngày thành số ngày; trừ nhau ra khoảng cách, <code>CAST(... AS INTEGER)</code> làm tròn thành số nguyên. Li Wei đăng ký 2022-01-10, đơn đầu 2024-01-05: 725 ngày."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 15
  {
    id: "set-ops",
    title: { zh: "UNION、EXISTS 与更多 JOIN", en: "UNION, EXISTS & more JOINs", vi: "UNION, EXISTS và các kiểu JOIN khác" },
    summary: {
      zh: "把两个查询结果上下拼起来、取交集或差集，以及用 EXISTS 判断“有没有”。",
      en: "Stack two results, take what they share or what one lacks, and ask “is there any?” with EXISTS.",
      vi: "Ghép hai kết quả, lấy phần chung hoặc phần khác nhau, và hỏi “có hay không?” bằng EXISTS.",
    },
    sections: [
      {
        h: { zh: "集合操作：把两个结果合起来", en: "Set operations: combine two results", vi: "Phép toán tập hợp: kết hợp hai kết quả" },
        html: {
          zh: "<p>JOIN 是把表<b>左右</b>拼在一起（加列）；集合操作是把两个 SELECT 的结果<b>上下</b>拼在一起（加行）。两边的列数必须一样。</p><ul><li><code>A UNION B</code>：两边所有行，<b>去掉重复</b></li><li><code>A UNION ALL B</code>：两边所有行，<b>保留重复</b>（更快）</li><li><code>A INTERSECT B</code>：两边都有的行（交集）</li><li><code>A EXCEPT B</code>：A 有但 B 没有的行（差集）</li></ul>",
          en: "<p>A JOIN glues tables <b>side by side</b> (more columns); set operations stack two SELECT results <b>on top of each other</b> (more rows). Both sides must have the same number of columns.</p><ul><li><code>A UNION B</code>: every row from both, <b>duplicates removed</b></li><li><code>A UNION ALL B</code>: every row from both, <b>duplicates kept</b> (faster)</li><li><code>A INTERSECT B</code>: rows that appear in both</li><li><code>A EXCEPT B</code>: rows in A that are not in B</li></ul>",
          vi: "<p>JOIN ghép các bảng <b>theo chiều ngang</b> (thêm cột); phép toán tập hợp chồng hai kết quả SELECT <b>theo chiều dọc</b> (thêm dòng). Hai vế phải có cùng số cột.</p><ul><li><code>A UNION B</code>: mọi dòng của cả hai, <b>bỏ trùng</b></li><li><code>A UNION ALL B</code>: mọi dòng của cả hai, <b>giữ trùng</b> (nhanh hơn)</li><li><code>A INTERSECT B</code>: các dòng có ở cả hai (giao)</li><li><code>A EXCEPT B</code>: các dòng có trong A nhưng không có trong B (hiệu)</li></ul>",
        },
        figure: "images/set_ops.svg",
        caption: {
          zh: "<b>图解：</b>A = 客户所在城市，B = 部门所在城市。UNION 取全部，INTERSECT 取共同部分，EXCEPT 取 A 独有的部分。",
          en: "<b>Diagram:</b> A = customer cities, B = department cities. UNION takes everything, INTERSECT the shared part, EXCEPT the part only A has.",
          vi: "<b>Minh họa:</b> A = thành phố của khách hàng, B = thành phố của phòng ban. UNION lấy tất cả, INTERSECT lấy phần chung, EXCEPT lấy phần chỉ A có.",
        },
        example: {
          note: { zh: "试试把 UNION 改成 UNION ALL，看看多出来的重复行：", en: "Try changing UNION to UNION ALL and look at the extra duplicate rows:", vi: "Thử đổi UNION thành UNION ALL và xem các dòng trùng xuất hiện thêm:" },
          sql: "SELECT city FROM customers\nUNION\nSELECT location FROM departments;",
        },
      },
      {
        h: { zh: "EXISTS / NOT EXISTS：有没有？", en: "EXISTS / NOT EXISTS: is there any?", vi: "EXISTS / NOT EXISTS: có hay không?" },
        html: {
          zh: "<p><code>EXISTS (子查询)</code> 只关心子查询<b>有没有返回行</b>，不关心返回了什么，所以习惯写 <code>SELECT 1</code>。子查询里可以引用外层的表（如 <code>o.customer_id = c.id</code>），对外层的每一行检查一次。</p><p><code>NOT EXISTS</code> 找“一条都没有”的情况，比 <code>NOT IN</code> 更安全：子查询里只要有一个 NULL，<code>NOT IN</code> 就会一行都查不出来。</p>",
          en: "<p><code>EXISTS (subquery)</code> only cares <b>whether the subquery returns any row</b>, not what it returns — so people write <code>SELECT 1</code>. The subquery may refer to the outer table (e.g. <code>o.customer_id = c.id</code>) and is checked once for every outer row.</p><p><code>NOT EXISTS</code> finds “none at all” and is safer than <code>NOT IN</code>: a single NULL in the subquery makes <code>NOT IN</code> return no rows at all.</p>",
          vi: "<p><code>EXISTS (truy vấn con)</code> chỉ quan tâm truy vấn con <b>có trả về dòng nào không</b>, không quan tâm trả về gì — nên người ta hay viết <code>SELECT 1</code>. Truy vấn con có thể tham chiếu bảng bên ngoài (vd. <code>o.customer_id = c.id</code>) và được kiểm tra một lần cho mỗi dòng bên ngoài.</p><p><code>NOT EXISTS</code> tìm trường hợp “không có dòng nào” và an toàn hơn <code>NOT IN</code>: chỉ cần một NULL trong truy vấn con là <code>NOT IN</code> không trả về dòng nào.</p>",
        },
        example: {
          note: { zh: "买过 Food 类商品的客户：", en: "Customers who bought something in Food:", vi: "Khách hàng đã mua hàng loại Food:" },
          sql: "SELECT name\nFROM customers c\nWHERE EXISTS (\n  SELECT 1 FROM orders o\n  WHERE o.customer_id = c.id\n    AND o.category = 'Food'\n);",
        },
      },
      {
        h: { zh: "RIGHT JOIN、FULL JOIN、CROSS JOIN", en: "RIGHT JOIN, FULL JOIN, CROSS JOIN", vi: "RIGHT JOIN, FULL JOIN, CROSS JOIN" },
        html: {
          zh: "<ul><li><code>RIGHT JOIN</code>：和 LEFT JOIN 相反，保留右表所有行。实际中一般把两张表换个位置，写成 LEFT JOIN 更好读。</li><li><code>FULL JOIN</code>：两边的行都保留，对不上的那边填 NULL。适合找“两边对不上”的数据。</li><li><code>CROSS JOIN</code>：不需要 ON，每一行和另一张表的每一行配对（3 行 × 4 行 = 12 行）。适合生成所有组合，比如每个部门 × 每种尺码。</li></ul>",
          en: "<ul><li><code>RIGHT JOIN</code>: the mirror of LEFT JOIN — keeps every row of the right table. In practice people swap the tables and write a LEFT JOIN, which reads more easily.</li><li><code>FULL JOIN</code>: keeps rows from both sides and fills NULL where there's no match. Handy for finding data that doesn't line up.</li><li><code>CROSS JOIN</code>: no ON — pairs every row with every row of the other table (3 rows × 4 rows = 12 rows). Useful to generate all combinations, e.g. every department × every size.</li></ul>",
          vi: "<ul><li><code>RIGHT JOIN</code>: ngược với LEFT JOIN — giữ mọi dòng của bảng bên phải. Thực tế người ta đổi chỗ hai bảng và viết LEFT JOIN cho dễ đọc.</li><li><code>FULL JOIN</code>: giữ dòng của cả hai bên, bên nào không khớp thì điền NULL. Hữu ích để tìm dữ liệu không khớp nhau.</li><li><code>CROSS JOIN</code>: không cần ON — ghép mỗi dòng với mọi dòng của bảng kia (3 dòng × 4 dòng = 12 dòng). Dùng để tạo mọi tổ hợp, ví dụ mỗi phòng ban × mỗi cỡ.</li></ul>",
        },
        example: {
          note: { zh: "FULL JOIN 一次找出两边对不上的：没有部门的员工 和 没有员工的部门。", en: "One FULL JOIN finds both mismatches: employees without a department and departments without employees.", vi: "Một FULL JOIN tìm ra cả hai kiểu không khớp: nhân viên không có phòng ban và phòng ban không có nhân viên." },
          sql: "SELECT e.name AS employee, d.name AS department\nFROM employees e\nFULL JOIN departments d ON e.dept_id = d.id\nWHERE e.id IS NULL OR d.id IS NULL;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "所有城市", en: "Every city", vi: "Mọi thành phố" },
        prompt: {
          zh: "列出公司“出现过”的所有城市：客户所在城市（<code>customers.city</code>）加上部门所在城市（<code>departments.location</code>），每个城市只出现一次。",
          en: "List every city the company deals with: customer cities (<code>customers.city</code>) plus department cities (<code>departments.location</code>), each city only once.",
          vi: "Liệt kê mọi thành phố công ty có liên quan: thành phố của khách hàng (<code>customers.city</code>) cộng thành phố của phòng ban (<code>departments.location</code>), mỗi thành phố chỉ một lần.",
        },
        hint: { zh: "两个 SELECT 中间用 <code>UNION</code>（会自动去重）。", en: "Put <code>UNION</code> between two SELECTs (it removes duplicates).", vi: "Đặt <code>UNION</code> giữa hai câu SELECT (tự bỏ trùng)." },
        solution: "SELECT city FROM customers\nUNION\nSELECT location FROM departments;",
        steps: {
          zh: ["第一个 SELECT 有 6 个城市（有重复），第二个有 5 个（也有重复）。", "<code>UNION</code> 把两组上下拼起来并去重，剩下 Beijing、Hangzhou、Shanghai、Shenzhen 四个。", "如果写 <code>UNION ALL</code> 会得到 11 行，因为重复的都保留了。"],
          en: ["The first SELECT has 6 cities (with repeats), the second 5 (also with repeats).", "<code>UNION</code> stacks them and removes duplicates, leaving four: Beijing, Hangzhou, Shanghai, Shenzhen.", "<code>UNION ALL</code> would give 11 rows, since it keeps every duplicate."],
          vi: ["SELECT thứ nhất có 6 thành phố (có trùng), thứ hai có 5 (cũng có trùng).", "<code>UNION</code> chồng hai nhóm lên nhau và bỏ trùng, còn bốn: Beijing, Hangzhou, Shanghai, Shenzhen.", "Nếu viết <code>UNION ALL</code> sẽ được 11 dòng vì giữ lại mọi dòng trùng."],
        },
      },
      {
        title: { zh: "两类都买过", en: "Bought from both categories", vi: "Đã mua cả hai loại" },
        prompt: {
          zh: "找出<b>既</b>买过 <code>'Electronics'</code> <b>又</b>买过 <code>'Furniture'</code> 的客户名字（只要 <code>name</code> 一列）。",
          en: "Find the names of customers who bought <b>both</b> <code>'Electronics'</code> <b>and</b> <code>'Furniture'</code> (just the <code>name</code> column).",
          vi: "Tìm tên các khách hàng đã mua <b>cả</b> <code>'Electronics'</code> <b>lẫn</b> <code>'Furniture'</code> (chỉ cột <code>name</code>).",
        },
        hint: {
          zh: "写两个查询：买过 Electronics 的客户名、买过 Furniture 的客户名，中间用 <code>INTERSECT</code>。",
          en: "Write two queries — names of Electronics buyers and names of Furniture buyers — with <code>INTERSECT</code> between them.",
          vi: "Viết hai truy vấn — tên người mua Electronics và tên người mua Furniture — với <code>INTERSECT</code> ở giữa.",
        },
        solution: "SELECT c.name\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.category = 'Electronics'\nINTERSECT\nSELECT c.name\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.category = 'Furniture';",
        steps: {
          zh: ["第一个查询：买过 Electronics 的有 Li Wei、Wang Fang、Chen Jie、Liu Yang。", "第二个查询：买过 Furniture 的有 Li Wei、Wang Fang、Zhang Min、Chen Jie。", "<code>INTERSECT</code> 只留下两边都有的：Chen Jie、Li Wei、Wang Fang。注意不能写成 <code>WHERE category = 'Electronics' AND category = 'Furniture'</code>——同一行的 category 不可能同时等于两个值。"],
          en: ["First query: Electronics buyers are Li Wei, Wang Fang, Chen Jie, Liu Yang.", "Second query: Furniture buyers are Li Wei, Wang Fang, Zhang Min, Chen Jie.", "<code>INTERSECT</code> keeps only names in both: Chen Jie, Li Wei, Wang Fang. Note you can't write <code>WHERE category = 'Electronics' AND category = 'Furniture'</code> — one row's category can't equal two values at once."],
          vi: ["Truy vấn thứ nhất: người mua Electronics là Li Wei, Wang Fang, Chen Jie, Liu Yang.", "Truy vấn thứ hai: người mua Furniture là Li Wei, Wang Fang, Zhang Min, Chen Jie.", "<code>INTERSECT</code> chỉ giữ tên có ở cả hai: Chen Jie, Li Wei, Wang Fang. Lưu ý không thể viết <code>WHERE category = 'Electronics' AND category = 'Furniture'</code> — category của một dòng không thể cùng lúc bằng hai giá trị."],
        },
      },
      {
        title: { zh: "从没完成过订单", en: "Never completed an order", vi: "Chưa từng hoàn tất đơn nào" },
        prompt: {
          zh: "找出<b>没有任何一笔</b>状态为 <code>'completed'</code> 的订单的客户（包括完全没下过单的），只显示 <code>name</code>。",
          en: "Find customers who have <b>no</b> order with status <code>'completed'</code> (including those who never ordered at all). Show just <code>name</code>.",
          vi: "Tìm khách hàng <b>không có</b> đơn nào ở trạng thái <code>'completed'</code> (kể cả người chưa từng đặt đơn). Chỉ hiển thị <code>name</code>.",
        },
        hint: {
          zh: "<code>WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'completed')</code>",
          en: "<code>WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'completed')</code>",
          vi: "<code>WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'completed')</code>",
        },
        solution: "SELECT name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o\n  WHERE o.customer_id = c.id\n    AND o.status = 'completed'\n);",
        steps: {
          zh: ["对每位客户，子查询去找“这个人的、状态是 completed 的订单”。", "Liu Yang 的两单是 shipped 和 pending，找不到 → NOT EXISTS 为真；Zhao Lei 根本没有订单，也找不到 → 为真。", "其他四人都至少有一笔 completed，被排除。结果：Liu Yang、Zhao Lei。用 INNER JOIN 是做不到的，因为它会直接丢掉没下过单的 Zhao Lei。"],
          en: ["For each customer the subquery looks for “this person's orders with status completed”.", "Liu Yang's two orders are shipped and pending — none found, so NOT EXISTS is true; Zhao Lei has no orders at all — also true.", "The other four each have at least one completed order and are left out. Result: Liu Yang, Zhao Lei. An INNER JOIN can't do this, because it drops Zhao Lei, who never ordered."],
          vi: ["Với mỗi khách hàng, truy vấn con tìm “các đơn của người này có trạng thái completed”.", "Hai đơn của Liu Yang là shipped và pending — không tìm thấy, nên NOT EXISTS đúng; Zhao Lei không có đơn nào — cũng đúng.", "Bốn người còn lại đều có ít nhất một đơn completed nên bị loại. Kết quả: Liu Yang, Zhao Lei. INNER JOIN không làm được vì nó bỏ mất Zhao Lei, người chưa từng đặt đơn."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 16
  {
    id: "create-table",
    title: { zh: "CREATE TABLE 与约束：设计自己的表", en: "CREATE TABLE & constraints", vi: "CREATE TABLE và ràng buộc: tự thiết kế bảng" },
    summary: {
      zh: "建表、选数据类型，用约束挡住错误数据，以及修改表结构。",
      en: "Create tables, pick data types, block bad data with constraints, and change a table later.",
      vi: "Tạo bảng, chọn kiểu dữ liệu, chặn dữ liệu sai bằng ràng buộc, và sửa cấu trúc bảng.",
    },
    sections: [
      {
        h: { zh: "建一张表", en: "Creating a table", vi: "Tạo một bảng" },
        html: {
          zh: "<p>每一列写成 <code>列名 类型 约束</code>，列与列之间用逗号隔开。SQLite 常用的类型只有四种：<code>INTEGER</code>（整数）、<code>REAL</code>（小数）、<code>TEXT</code>（文字，日期也用它）、<code>BLOB</code>（二进制）。</p><p><b>约束</b>是写在列后面的规则，数据库会自动拒绝违反规则的数据：</p><ul><li><code>PRIMARY KEY</code>：主键，每行唯一。<code>INTEGER PRIMARY KEY</code> 不填时会自动编号</li><li><code>NOT NULL</code>：不能为空</li><li><code>UNIQUE</code>：不能重复（比如邮箱）</li><li><code>DEFAULT 值</code>：不填时用这个默认值</li><li><code>CHECK (条件)</code>：必须满足条件，比如 <code>CHECK (price >= 0)</code></li><li><code>REFERENCES 表(列)</code>：外键，指向另一张表的主键</li></ul>",
          en: "<p>Each column is written as <code>name type constraints</code>, separated by commas. SQLite really only has four types: <code>INTEGER</code>, <code>REAL</code> (decimals), <code>TEXT</code> (also used for dates) and <code>BLOB</code> (binary).</p><p><b>Constraints</b> are rules after a column; the database automatically refuses data that breaks them:</p><ul><li><code>PRIMARY KEY</code>: unique per row. <code>INTEGER PRIMARY KEY</code> numbers itself if you leave it out</li><li><code>NOT NULL</code>: can't be empty</li><li><code>UNIQUE</code>: no duplicates (e.g. e-mail)</li><li><code>DEFAULT value</code>: used when nothing is given</li><li><code>CHECK (condition)</code>: must be true, e.g. <code>CHECK (price >= 0)</code></li><li><code>REFERENCES table(col)</code>: a foreign key pointing at another table's primary key</li></ul>",
          vi: "<p>Mỗi cột viết dạng <code>tên kiểu ràng_buộc</code>, các cột cách nhau bằng dấu phẩy. SQLite thực ra chỉ có bốn kiểu: <code>INTEGER</code> (số nguyên), <code>REAL</code> (số thực), <code>TEXT</code> (chuỗi, ngày tháng cũng dùng kiểu này) và <code>BLOB</code> (nhị phân).</p><p><b>Ràng buộc</b> là quy tắc viết sau cột; cơ sở dữ liệu tự động từ chối dữ liệu vi phạm:</p><ul><li><code>PRIMARY KEY</code>: khóa chính, mỗi dòng duy nhất. <code>INTEGER PRIMARY KEY</code> tự đánh số nếu bỏ trống</li><li><code>NOT NULL</code>: không được để trống</li><li><code>UNIQUE</code>: không được trùng (vd. email)</li><li><code>DEFAULT giá_trị</code>: dùng khi không nhập gì</li><li><code>CHECK (điều kiện)</code>: phải thỏa điều kiện, vd. <code>CHECK (price >= 0)</code></li><li><code>REFERENCES bảng(cột)</code>: khóa ngoại, trỏ tới khóa chính của bảng khác</li></ul>",
        },
        figure: "images/create_table.svg",
        caption: {
          zh: "<b>图解：</b>约束就像门卫：重复的邮箱、空邮箱、负数余额都会被拒绝，只有合规的数据才能进表。",
          en: "<b>Diagram:</b> constraints act like a door guard: a duplicate e-mail, an empty e-mail and a negative balance are all turned away; only valid rows get in.",
          vi: "<b>Minh họa:</b> ràng buộc giống người gác cổng: email trùng, email trống và số dư âm đều bị từ chối; chỉ dữ liệu hợp lệ mới được vào bảng.",
        },
        example: {
          note: { zh: "建表、插入、查询一气呵成（id 没填，自动编号）：", en: "Create, insert and query in one go (id left out, so it numbers itself):", vi: "Tạo bảng, thêm và truy vấn một lượt (bỏ id nên tự đánh số):" },
          sql: "CREATE TABLE products (\n  id    INTEGER PRIMARY KEY,\n  name  TEXT NOT NULL UNIQUE,\n  price REAL NOT NULL CHECK (price >= 0),\n  stock INTEGER DEFAULT 0\n);\n\nINSERT INTO products (name, price) VALUES ('Pen', 3.5), ('Notebook', 12);\n\nSELECT * FROM products;",
        },
      },
      {
        h: { zh: "修改和删除表", en: "Changing and dropping tables", vi: "Sửa và xóa bảng" },
        html: {
          zh: "<ul><li><code>ALTER TABLE 表 ADD COLUMN 列 类型 ...</code>：加一列。已有的行会用 DEFAULT 值填上（没写 DEFAULT 就是 NULL，所以新列如果要 NOT NULL 就必须给 DEFAULT）。</li><li><code>ALTER TABLE 表 RENAME COLUMN 旧 TO 新</code>、<code>ALTER TABLE 旧 RENAME TO 新</code>：改名</li><li><code>DROP TABLE 表</code>：整张表连同数据一起删掉，无法恢复！</li></ul>",
          en: "<ul><li><code>ALTER TABLE t ADD COLUMN col type ...</code>: add a column. Existing rows get the DEFAULT (or NULL without one — so a new NOT NULL column must have a DEFAULT).</li><li><code>ALTER TABLE t RENAME COLUMN old TO new</code>, <code>ALTER TABLE old RENAME TO new</code>: rename</li><li><code>DROP TABLE t</code>: deletes the whole table and its data, with no undo!</li></ul>",
          vi: "<ul><li><code>ALTER TABLE bảng ADD COLUMN cột kiểu ...</code>: thêm cột. Các dòng cũ nhận giá trị DEFAULT (không có thì là NULL — nên cột mới NOT NULL bắt buộc phải có DEFAULT).</li><li><code>ALTER TABLE bảng RENAME COLUMN cũ TO mới</code>, <code>ALTER TABLE cũ RENAME TO mới</code>: đổi tên</li><li><code>DROP TABLE bảng</code>: xóa cả bảng lẫn dữ liệu, không thể khôi phục!</li></ul>",
        },
        callout: {
          zh: "<b>💡 SQLite 的外键默认不检查</b>为了兼容旧程序，SQLite 默认不强制外键。真实项目里在连接数据库后先运行 <code>PRAGMA foreign_keys = ON;</code>，这样指向不存在的部门 id 时就会报错。",
          en: "<b>💡 SQLite doesn't check foreign keys by default</b>For backwards compatibility, SQLite doesn't enforce foreign keys unless you run <code>PRAGMA foreign_keys = ON;</code> after connecting — do that in real projects so pointing at a department id that doesn't exist raises an error.",
          vi: "<b>💡 SQLite mặc định không kiểm tra khóa ngoại</b>Để tương thích ngược, SQLite không bắt buộc khóa ngoại trừ khi bạn chạy <code>PRAGMA foreign_keys = ON;</code> sau khi kết nối — hãy làm vậy trong dự án thật để khi trỏ tới id phòng ban không tồn tại sẽ báo lỗi.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "宠物表", en: "A pets table", vi: "Bảng thú cưng" },
        prompt: {
          zh: "创建表 <code>pets</code>，四列依次为：<code>id</code>（整数主键）、<code>name</code>（文字，不能为空）、<code>species</code>（文字）、<code>owner_id</code>（整数，外键指向 <code>employees(id)</code>）。",
          en: "Create a table <code>pets</code> with four columns in this order: <code>id</code> (integer primary key), <code>name</code> (text, not null), <code>species</code> (text), <code>owner_id</code> (integer, foreign key to <code>employees(id)</code>).",
          vi: "Tạo bảng <code>pets</code> với bốn cột theo thứ tự: <code>id</code> (khóa chính số nguyên), <code>name</code> (chuỗi, không được trống), <code>species</code> (chuỗi), <code>owner_id</code> (số nguyên, khóa ngoại tới <code>employees(id)</code>).",
        },
        hint: { zh: "<code>owner_id INTEGER REFERENCES employees(id)</code>", en: "<code>owner_id INTEGER REFERENCES employees(id)</code>", vi: "<code>owner_id INTEGER REFERENCES employees(id)</code>" },
        solution: "CREATE TABLE pets (\n  id       INTEGER PRIMARY KEY,\n  name     TEXT NOT NULL,\n  species  TEXT,\n  owner_id INTEGER REFERENCES employees(id)\n);",
        check: "SELECT p.name AS col, (p.\"notnull\" OR p.pk) AS required, p.pk, f.\"table\" AS refers_to FROM pragma_table_info('pets') p LEFT JOIN pragma_foreign_key_list('pets') f ON f.\"from\" = p.name ORDER BY p.cid",
        ordered: true,
        steps: {
          zh: ["每列按 <code>列名 类型 约束</code> 写，列之间用逗号，最后一列后面不要逗号。", "<code>id INTEGER PRIMARY KEY</code> 是主键；<code>name</code> 加 <code>NOT NULL</code>。", "判题查询读取表结构：4 列，name 必填（required = 1），id 是主键（pk = 1），owner_id 指向 employees。"],
          en: ["Write each column as <code>name type constraints</code>, commas between them, none after the last.", "<code>id INTEGER PRIMARY KEY</code> is the primary key; <code>name</code> gets <code>NOT NULL</code>.", "The grading query reads the table structure: 4 columns, name is required (required = 1), id is the primary key (pk = 1), owner_id refers to employees."],
          vi: ["Viết mỗi cột dạng <code>tên kiểu ràng_buộc</code>, có dấu phẩy giữa các cột, cột cuối không có.", "<code>id INTEGER PRIMARY KEY</code> là khóa chính; <code>name</code> thêm <code>NOT NULL</code>.", "Truy vấn chấm điểm đọc cấu trúc bảng: 4 cột, name bắt buộc (required = 1), id là khóa chính (pk = 1), owner_id tham chiếu employees."],
        },
      },
      {
        title: { zh: "给客户加 VIP 列", en: "Add a VIP column", vi: "Thêm cột VIP cho khách hàng" },
        prompt: {
          zh: "给 <code>customers</code> 表加一列 <code>vip</code>（整数，不能为空，默认 0），然后把住在 <code>'Shanghai'</code> 的客户设为 <code>vip = 1</code>。",
          en: "Add a column <code>vip</code> to <code>customers</code> (integer, not null, default 0), then set <code>vip = 1</code> for customers living in <code>'Shanghai'</code>.",
          vi: "Thêm cột <code>vip</code> vào bảng <code>customers</code> (số nguyên, không được trống, mặc định 0), rồi đặt <code>vip = 1</code> cho khách hàng ở <code>'Shanghai'</code>.",
        },
        hint: { zh: "两条语句：<code>ALTER TABLE ... ADD COLUMN ...</code>，然后 <code>UPDATE ... SET ... WHERE ...</code>。", en: "Two statements: <code>ALTER TABLE ... ADD COLUMN ...</code>, then <code>UPDATE ... SET ... WHERE ...</code>.", vi: "Hai câu lệnh: <code>ALTER TABLE ... ADD COLUMN ...</code>, rồi <code>UPDATE ... SET ... WHERE ...</code>." },
        solution: "ALTER TABLE customers ADD COLUMN vip INTEGER NOT NULL DEFAULT 0;\n\nUPDATE customers\nSET vip = 1\nWHERE city = 'Shanghai';",
        check: "SELECT name, city, vip FROM customers ORDER BY id",
        ordered: true,
        steps: {
          zh: ["ADD COLUMN 之后，已有的 6 位客户的 vip 都自动填成默认值 0。", "因为有 <code>DEFAULT 0</code>，<code>NOT NULL</code> 才能加上——否则旧数据会是 NULL。", "UPDATE 只把上海的 Li Wei 和 Chen Jie 改成 1。"],
          en: ["After ADD COLUMN, all 6 existing customers get the default vip = 0.", "<code>NOT NULL</code> is only allowed because of <code>DEFAULT 0</code> — otherwise old rows would be NULL.", "The UPDATE changes only the Shanghai customers, Li Wei and Chen Jie, to 1."],
          vi: ["Sau ADD COLUMN, 6 khách hàng hiện có đều nhận giá trị mặc định vip = 0.", "<code>NOT NULL</code> dùng được là nhờ <code>DEFAULT 0</code> — nếu không, dòng cũ sẽ là NULL.", "UPDATE chỉ đổi khách hàng ở Shanghai, Li Wei và Chen Jie, thành 1."],
        },
      },
      {
        title: { zh: "用约束挡住坏数据", en: "Block bad data with constraints", vi: "Chặn dữ liệu xấu bằng ràng buộc" },
        prompt: {
          zh: "创建表 <code>accounts</code>：<code>id</code> 整数主键；<code>email</code> 文字，不能为空且不能重复；<code>balance</code> 小数，不能为空，默认 0，并且必须 ≥ 0。判题时会尝试插入重复邮箱、空邮箱、负余额，看你的表能不能挡住。",
          en: "Create a table <code>accounts</code>: <code>id</code> integer primary key; <code>email</code> text, not null and unique; <code>balance</code> real, not null, default 0, and must be ≥ 0. The grader will try to insert a duplicate e-mail, an empty e-mail and a negative balance to see whether your table stops them.",
          vi: "Tạo bảng <code>accounts</code>: <code>id</code> khóa chính số nguyên; <code>email</code> chuỗi, không trống và không trùng; <code>balance</code> số thực, không trống, mặc định 0 và phải ≥ 0. Khi chấm, hệ thống sẽ thử thêm email trùng, email trống và số dư âm để xem bảng của bạn có chặn được không.",
        },
        hint: { zh: "<code>balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)</code>", en: "<code>balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)</code>", vi: "<code>balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)</code>" },
        solution: "CREATE TABLE accounts (\n  id      INTEGER PRIMARY KEY,\n  email   TEXT NOT NULL UNIQUE,\n  balance REAL NOT NULL DEFAULT 0 CHECK (balance >= 0)\n);",
        check: "INSERT OR IGNORE INTO accounts (email, balance) VALUES ('a@x.com', 10), ('a@x.com', 5), (NULL, 1), ('b@x.com', -3); INSERT OR IGNORE INTO accounts (email) VALUES ('c@x.com'); SELECT email, balance FROM accounts ORDER BY id",
        ordered: true,
        figure: "images/create_table.svg",
        steps: {
          zh: ["判题查询用 <code>INSERT OR IGNORE</code> 插入 5 行：违反约束的行会被悄悄跳过，而不是报错。", "('a@x.com', 10) ✓；第二个 'a@x.com' 被 UNIQUE 挡住；NULL 邮箱被 NOT NULL 挡住；-3 被 CHECK 挡住。", "最后只写了邮箱的 'c@x.com'，余额用 DEFAULT 0 自动填上 ✓。所以表里最后只有 2 行。"],
          en: ["The grading query uses <code>INSERT OR IGNORE</code> for 5 rows: rows that break a constraint are silently skipped instead of raising an error.", "('a@x.com', 10) ✓; the second 'a@x.com' is stopped by UNIQUE; the NULL e-mail by NOT NULL; -3 by CHECK.", "Finally 'c@x.com' is inserted with only an e-mail, and DEFAULT 0 fills the balance ✓. So the table ends up with 2 rows."],
          vi: ["Truy vấn chấm điểm dùng <code>INSERT OR IGNORE</code> cho 5 dòng: dòng vi phạm ràng buộc sẽ bị bỏ qua thay vì báo lỗi.", "('a@x.com', 10) ✓; 'a@x.com' thứ hai bị UNIQUE chặn; email NULL bị NOT NULL chặn; -3 bị CHECK chặn.", "Cuối cùng 'c@x.com' chỉ có email, và DEFAULT 0 tự điền số dư ✓. Vậy bảng còn 2 dòng."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 17
  {
    id: "view-index",
    title: { zh: "视图、索引与事务", en: "Views, indexes & transactions", vi: "View, chỉ mục và giao dịch" },
    summary: {
      zh: "把常用查询存成视图，用索引让查询变快，用事务保证“要么全做，要么全不做”。",
      en: "Save a query as a view, make lookups fast with an index, and keep changes all-or-nothing with a transaction.",
      vi: "Lưu truy vấn thành view, tăng tốc tra cứu bằng chỉ mục, và đảm bảo “làm hết hoặc không làm gì” bằng giao dịch.",
    },
    sections: [
      {
        html: {
          zh: "<p>这一课的三样东西都是做真实项目时离不开的：</p><ul><li><b>视图（VIEW）</b>：给一条 SELECT 起个名字存起来，以后像表一样查询它。数据不会复制，每次查询视图都会重新运行里面的 SELECT，所以总是最新的。</li><li><b>索引（INDEX）</b>：就像书后面的索引。没有索引时，查 <code>customer_id = 2</code> 要把整张表从头扫到尾（SCAN）；有了索引可以直接定位（SEARCH）。代价是多占空间，插入和修改会稍慢一点。</li><li><b>事务（TRANSACTION）</b>：<code>BEGIN</code> 开始，<code>COMMIT</code> 提交，<code>ROLLBACK</code> 撤销。中间的多条修改要么全部生效，要么全部不生效——比如转账时“扣钱”和“加钱”必须一起成功。</li></ul>",
          en: "<p>All three of these show up in every real project:</p><ul><li><b>View</b>: give a SELECT a name and save it, then query it like a table. No data is copied — the SELECT runs again every time, so it's always up to date.</li><li><b>Index</b>: like the index at the back of a book. Without one, finding <code>customer_id = 2</code> means reading the whole table (SCAN); with one the database jumps straight there (SEARCH). The cost: some extra space and slightly slower inserts and updates.</li><li><b>Transaction</b>: <code>BEGIN</code> starts, <code>COMMIT</code> saves, <code>ROLLBACK</code> undoes. All changes in between happen together or not at all — e.g. in a transfer, “take money out” and “put money in” must both succeed.</li></ul>",
          vi: "<p>Cả ba thứ này đều có mặt trong mọi dự án thực tế:</p><ul><li><b>View</b>: đặt tên cho một câu SELECT và lưu lại, sau đó truy vấn như một bảng. Dữ liệu không bị sao chép — SELECT chạy lại mỗi lần, nên luôn mới nhất.</li><li><b>Chỉ mục (index)</b>: giống mục lục ở cuối sách. Không có chỉ mục, tìm <code>customer_id = 2</code> phải đọc cả bảng (SCAN); có chỉ mục thì nhảy thẳng tới (SEARCH). Cái giá: tốn thêm chỗ và thêm/sửa dữ liệu chậm hơn một chút.</li><li><b>Giao dịch (transaction)</b>: <code>BEGIN</code> bắt đầu, <code>COMMIT</code> lưu, <code>ROLLBACK</code> hoàn tác. Mọi thay đổi ở giữa cùng xảy ra hoặc không xảy ra — ví dụ chuyển tiền thì “trừ tiền” và “cộng tiền” phải cùng thành công.</li></ul>",
        },
        figure: "images/view_index_tx.svg",
        caption: {
          zh: "<b>图解：</b>视图是存起来的查询；索引让查找从“逐行扫描”变成“直接定位”；事务里的步骤要么一起提交，要么一起撤销。",
          en: "<b>Diagram:</b> a view is a saved query; an index turns “scan every row” into “jump straight there”; the steps of a transaction are committed together or rolled back together.",
          vi: "<b>Minh họa:</b> view là truy vấn được lưu; chỉ mục biến “quét từng dòng” thành “nhảy thẳng tới”; các bước trong giao dịch được lưu cùng nhau hoặc hoàn tác cùng nhau.",
        },
      },
      {
        example: {
          note: { zh: "建一个视图，然后像表一样查询它：", en: "Create a view, then query it like a table:", vi: "Tạo một view rồi truy vấn nó như một bảng:" },
          sql: "CREATE VIEW big_orders AS\nSELECT id, product, quantity * price AS amount\nFROM orders\nWHERE quantity * price >= 1000;\n\nSELECT * FROM big_orders ORDER BY amount DESC;",
        },
      },
      {
        example: {
          note: {
            zh: "<code>EXPLAIN QUERY PLAN</code> 显示数据库打算怎么查。建索引前是 <code>SCAN orders</code>（全表扫描），建索引后变成 <code>SEARCH ... USING INDEX</code>：",
            en: "<code>EXPLAIN QUERY PLAN</code> shows how the database plans to run a query. Before the index it says <code>SCAN orders</code> (read every row); after, <code>SEARCH ... USING INDEX</code>:",
            vi: "<code>EXPLAIN QUERY PLAN</code> cho biết cơ sở dữ liệu định chạy truy vấn thế nào. Trước khi có chỉ mục là <code>SCAN orders</code> (đọc mọi dòng); sau đó là <code>SEARCH ... USING INDEX</code>:",
          },
          sql: "CREATE INDEX idx_orders_customer ON orders(customer_id);\n\nEXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 2;",
        },
      },
      {
        example: {
          note: { zh: "ROLLBACK 撤销了 DELETE——订单还是 12 笔：", en: "ROLLBACK undoes the DELETE — there are still 12 orders:", vi: "ROLLBACK hoàn tác lệnh DELETE — vẫn còn 12 đơn:" },
          sql: "BEGIN;\nDELETE FROM orders;      -- oops!\nROLLBACK;\n\nSELECT COUNT(*) AS orders_left FROM orders;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "给外键建索引", en: "Index a foreign key", vi: "Tạo chỉ mục cho khóa ngoại" },
        prompt: {
          zh: "经常要按员工的部门查人。给 <code>employees</code> 表的 <code>dept_id</code> 列建一个索引（名字随你起）。",
          en: "We often look people up by department. Create an index on the <code>dept_id</code> column of <code>employees</code> (any name you like).",
          vi: "Ta thường tra nhân viên theo phòng ban. Hãy tạo chỉ mục cho cột <code>dept_id</code> của bảng <code>employees</code> (tên tùy bạn).",
        },
        hint: { zh: "<code>CREATE INDEX 索引名 ON 表(列);</code>", en: "<code>CREATE INDEX index_name ON table(column);</code>", vi: "<code>CREATE INDEX tên_chỉ_mục ON bảng(cột);</code>" },
        solution: "CREATE INDEX idx_employees_dept ON employees(dept_id);",
        check: "SELECT m.tbl_name AS on_table, i.name AS on_column FROM sqlite_master m, pragma_index_info(m.name) i WHERE m.type = 'index' AND m.sql IS NOT NULL",
        steps: {
          zh: ["索引名一般写成 <code>idx_表_列</code>，一看就知道是干什么的。", "外键列（如 dept_id、customer_id）几乎总是值得建索引，因为 JOIN 和 WHERE 经常用到它们。", "判题查询列出你建的索引：在 employees 表的 dept_id 列上。可以再运行 <code>EXPLAIN QUERY PLAN SELECT * FROM employees WHERE dept_id = 1;</code> 看看变化。"],
          en: ["Index names are usually <code>idx_table_column</code>, so you can tell what they're for.", "Foreign-key columns (dept_id, customer_id …) are almost always worth indexing, because JOINs and WHEREs use them constantly.", "The grading query lists your index: on table employees, column dept_id. Try <code>EXPLAIN QUERY PLAN SELECT * FROM employees WHERE dept_id = 1;</code> to see the difference."],
          vi: ["Tên chỉ mục thường là <code>idx_bảng_cột</code> để nhìn là biết dùng cho gì.", "Cột khóa ngoại (dept_id, customer_id …) hầu như luôn đáng tạo chỉ mục vì JOIN và WHERE dùng chúng liên tục.", "Truy vấn chấm điểm liệt kê chỉ mục của bạn: trên bảng employees, cột dept_id. Thử chạy <code>EXPLAIN QUERY PLAN SELECT * FROM employees WHERE dept_id = 1;</code> để thấy khác biệt."],
        },
      },
      {
        title: { zh: "客户消费视图", en: "A customer-totals view", vi: "View tổng chi tiêu của khách hàng" },
        prompt: {
          zh: "创建视图 <code>customer_totals</code>，每位客户一行（<b>包括没下过单的</b>），三列依次为：<code>name</code>、订单数 <code>order_count</code>、消费总额 <code>total</code>（<code>quantity * price</code> 的和，没有订单时为 0）。",
          en: "Create a view <code>customer_totals</code> with one row per customer (<b>including those with no orders</b>) and three columns in order: <code>name</code>, the number of orders <code>order_count</code>, and the amount spent <code>total</code> (sum of <code>quantity * price</code>, 0 when there are no orders).",
          vi: "Tạo view <code>customer_totals</code>, mỗi khách hàng một dòng (<b>kể cả người chưa đặt đơn</b>), ba cột theo thứ tự: <code>name</code>, số đơn <code>order_count</code>, tổng chi tiêu <code>total</code> (tổng <code>quantity * price</code>, bằng 0 nếu không có đơn).",
        },
        hint: {
          zh: "<code>CREATE VIEW customer_totals AS SELECT ...</code>，里面用 LEFT JOIN、<code>COUNT(o.id)</code> 和 <code>COALESCE(SUM(...), 0)</code>。",
          en: "<code>CREATE VIEW customer_totals AS SELECT ...</code> with a LEFT JOIN, <code>COUNT(o.id)</code> and <code>COALESCE(SUM(...), 0)</code>.",
          vi: "<code>CREATE VIEW customer_totals AS SELECT ...</code> với LEFT JOIN, <code>COUNT(o.id)</code> và <code>COALESCE(SUM(...), 0)</code>.",
        },
        solution: "CREATE VIEW customer_totals AS\nSELECT c.name,\n       COUNT(o.id) AS order_count,\n       COALESCE(SUM(o.quantity * o.price), 0) AS total\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id;",
        check: "SELECT * FROM customer_totals ORDER BY 3 DESC, 1",
        ordered: true,
        steps: {
          zh: ["LEFT JOIN 保留没下单的 Zhao Lei；<code>COUNT(o.id)</code> 不数 NULL，所以他的订单数是 0（用 <code>COUNT(*)</code> 会错数成 1）。", "<code>SUM</code> 遇到全是 NULL 时返回 NULL，用 <code>COALESCE(..., 0)</code> 变成 0。", "视图建好后，判题查询像查表一样 <code>SELECT * FROM customer_totals</code>，按总额排序：Li Wei 7456 最多。"],
          en: ["The LEFT JOIN keeps Zhao Lei, who has no orders; <code>COUNT(o.id)</code> skips NULLs, so his count is 0 (<code>COUNT(*)</code> would wrongly say 1).", "<code>SUM</code> of only NULLs is NULL; <code>COALESCE(..., 0)</code> turns it into 0.", "Once the view exists, the grading query just runs <code>SELECT * FROM customer_totals</code> like a table, sorted by total: Li Wei is top with 7456."],
          vi: ["LEFT JOIN giữ Zhao Lei, người chưa có đơn; <code>COUNT(o.id)</code> bỏ qua NULL nên số đơn của anh là 0 (<code>COUNT(*)</code> sẽ đếm sai thành 1).", "<code>SUM</code> của toàn NULL là NULL; <code>COALESCE(..., 0)</code> đổi thành 0.", "Khi view đã có, truy vấn chấm điểm chỉ cần <code>SELECT * FROM customer_totals</code> như một bảng, sắp theo tổng: Li Wei cao nhất với 7456."],
        },
      },
      {
        title: { zh: "用事务处理换货", en: "An exchange in one transaction", vi: "Đổi hàng trong một giao dịch" },
        prompt: {
          zh: "Wang Fang（<code>customer_id = 2</code>）要换货：在<b>一个事务</b>里，先把订单 12 的状态改成 <code>'cancelled'</code>，再新增订单 13：Desk Chair，Furniture，数量 1，单价 1299，日期 <code>'2024-06-10'</code>，状态 <code>'pending'</code>。最后提交。",
          en: "Wang Fang (<code>customer_id = 2</code>) wants an exchange. In <b>one transaction</b>, set order 12's status to <code>'cancelled'</code>, then add order 13: Desk Chair, Furniture, quantity 1, price 1299, date <code>'2024-06-10'</code>, status <code>'pending'</code>. Then commit.",
          vi: "Wang Fang (<code>customer_id = 2</code>) muốn đổi hàng. Trong <b>một giao dịch</b>, đổi trạng thái đơn 12 thành <code>'cancelled'</code>, rồi thêm đơn 13: Desk Chair, Furniture, số lượng 1, giá 1299, ngày <code>'2024-06-10'</code>, trạng thái <code>'pending'</code>. Sau đó commit.",
        },
        hint: { zh: "<code>BEGIN;</code> → <code>UPDATE ...;</code> → <code>INSERT INTO orders VALUES (...);</code> → <code>COMMIT;</code>", en: "<code>BEGIN;</code> → <code>UPDATE ...;</code> → <code>INSERT INTO orders VALUES (...);</code> → <code>COMMIT;</code>", vi: "<code>BEGIN;</code> → <code>UPDATE ...;</code> → <code>INSERT INTO orders VALUES (...);</code> → <code>COMMIT;</code>" },
        solution: "BEGIN;\n\nUPDATE orders\nSET status = 'cancelled'\nWHERE id = 12;\n\nINSERT INTO orders (id, customer_id, product, category, quantity, price, order_date, status)\nVALUES (13, 2, 'Desk Chair', 'Furniture', 1, 1299, '2024-06-10', 'pending');\n\nCOMMIT;",
        check: "SELECT id, product, status FROM orders WHERE customer_id = 2 ORDER BY id",
        ordered: true,
        steps: {
          zh: ["<code>BEGIN</code> 之后的修改先“暂存”，别人还看不到。", "取消旧单、新增新单是一件事的两半：如果只做了一半（比如程序在中间崩溃），客户要么少一单，要么多一单。", "<code>COMMIT</code> 让两步同时生效。如果中途发现问题，用 <code>ROLLBACK</code> 就能把两步一起撤销。判题查询显示订单 12 已取消、13 待处理。"],
          en: ["After <code>BEGIN</code>, changes are held back — nobody else sees them yet.", "Cancelling the old order and adding the new one are two halves of one action: if only half happened (say the app crashed in between), the customer would have one order too few or too many.", "<code>COMMIT</code> makes both take effect together. If something looks wrong halfway, <code>ROLLBACK</code> undoes both. The grading query shows order 12 cancelled and 13 pending."],
          vi: ["Sau <code>BEGIN</code>, các thay đổi được giữ lại — người khác chưa thấy.", "Hủy đơn cũ và thêm đơn mới là hai nửa của một việc: nếu chỉ làm một nửa (vd. ứng dụng bị lỗi giữa chừng), khách sẽ thiếu hoặc thừa một đơn.", "<code>COMMIT</code> làm cả hai có hiệu lực cùng lúc. Nếu giữa chừng thấy có vấn đề, <code>ROLLBACK</code> hoàn tác cả hai. Truy vấn chấm điểm cho thấy đơn 12 đã hủy và đơn 13 đang chờ."],
        },
      },
    ],
  }
);

if (typeof module !== "undefined") module.exports = { LESSONS };
