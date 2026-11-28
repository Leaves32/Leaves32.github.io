// SQL course · lessons 14–15 · real database (Chinook music store, MIT license) · 中文 / English / Tiếng Việt
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

LESSONS.push(
  // ------------------------------------------------------------------ 14
  {
    id: "chinook",
    db: "chinook",
    title: { zh: "真实数据库：Chinook 音乐商店", en: "Real database: the Chinook music store", vi: "CSDL thực: cửa hàng nhạc Chinook" },
    summary: {
      zh: "11 张表、约 15,000 行真实规模数据。学会先“看懂”一个陌生的数据库，再用学过的语法探索它。",
      en: "11 tables, ~15,000 rows of real-sized data. Learn to read an unfamiliar database first, then explore it with everything you've learned.",
      vi: "11 bảng, ~15.000 dòng dữ liệu quy mô thực. Học cách đọc hiểu một cơ sở dữ liệu lạ trước, rồi khám phá nó bằng mọi thứ đã học.",
    },
    sections: [
      {
        html: {
          zh: "<p>前面的公司数据库只有几十行，方便肉眼核对。真实工作中的数据库要大得多，表也多得多。<b>Chinook</b> 是一个广泛使用的开源示例数据库（MIT 许可），模拟一家在线音乐商店：</p><ul><li><code>Artist</code> 艺术家 → <code>Album</code> 专辑 → <code>Track</code> 曲目（还关联 <code>Genre</code> 流派、<code>MediaType</code> 格式）</li><li><code>Customer</code> 客户 → <code>Invoice</code> 发票 → <code>InvoiceLine</code> 发票明细（每行是一首卖出的曲目）</li><li><code>Employee</code> 员工：客户的 <code>SupportRepId</code> 指向负责他的销售支持人员；<code>ReportsTo</code> 是上级</li></ul><p>注意这个库的命名风格：表名是<b>单数</b>、首字母大写（<code>Track</code>），列名是驼峰式（<code>TrackId</code>、<code>UnitPrice</code>）。</p>",
          en: "<p>The company database had only a few dozen rows, so you could check results by eye. Real databases are much bigger, with many more tables. <b>Chinook</b> is a widely used open-source sample database (MIT license) modelling an online music store:</p><ul><li><code>Artist</code> → <code>Album</code> → <code>Track</code> (tracks also link to <code>Genre</code> and <code>MediaType</code>)</li><li><code>Customer</code> → <code>Invoice</code> → <code>InvoiceLine</code> (each line is one track sold)</li><li><code>Employee</code>: a customer's <code>SupportRepId</code> points to their sales-support agent; <code>ReportsTo</code> is the manager</li></ul><p>Notice the naming style: table names are <b>singular</b> and capitalised (<code>Track</code>), columns are PascalCase (<code>TrackId</code>, <code>UnitPrice</code>).</p>",
          vi: "<p>Cơ sở dữ liệu công ty chỉ có vài chục dòng nên bạn kiểm tra bằng mắt được. CSDL thực lớn hơn nhiều và có nhiều bảng hơn. <b>Chinook</b> là một CSDL mẫu mã nguồn mở được dùng rộng rãi (giấy phép MIT), mô phỏng một cửa hàng nhạc trực tuyến:</p><ul><li><code>Artist</code> (nghệ sĩ) → <code>Album</code> → <code>Track</code> (bài hát; còn liên kết với <code>Genre</code> thể loại và <code>MediaType</code> định dạng)</li><li><code>Customer</code> (khách hàng) → <code>Invoice</code> (hóa đơn) → <code>InvoiceLine</code> (mỗi dòng là một bài hát được bán)</li><li><code>Employee</code> (nhân viên): <code>SupportRepId</code> của khách hàng trỏ tới nhân viên hỗ trợ bán hàng; <code>ReportsTo</code> là cấp trên</li></ul><p>Chú ý quy ước đặt tên: tên bảng ở dạng <b>số ít</b> và viết hoa chữ đầu (<code>Track</code>), tên cột kiểu PascalCase (<code>TrackId</code>, <code>UnitPrice</code>).</p>",
        },
        figure: "images/chinook.svg",
        caption: {
          zh: "<b>图解：</b>Chinook 的表结构与行数。箭头从外键指向主键：曲目属于专辑，专辑属于艺术家；发票明细把发票和曲目连起来。",
          en: "<b>Diagram:</b> Chinook's tables and row counts. Arrows go from foreign key to primary key: tracks belong to albums, albums to artists; invoice lines connect invoices with tracks.",
          vi: "<b>Minh họa:</b> các bảng của Chinook và số dòng. Mũi tên đi từ khóa ngoại tới khóa chính: bài hát thuộc album, album thuộc nghệ sĩ; dòng hóa đơn nối hóa đơn với bài hát.",
        },
      },
      {
        h: { zh: "如何探索一个陌生的数据库", en: "How to explore an unfamiliar database", vi: "Cách khám phá một CSDL lạ" },
        html: {
          zh: "<ul><li>先看有哪些表：<code>SELECT name FROM sqlite_master WHERE type = 'table';</code></li><li>看每张表有多少行：<code>SELECT COUNT(*) FROM Track;</code></li><li>看几行样本数据，<b>一定加 LIMIT</b>：<code>SELECT * FROM Track LIMIT 5;</code></li><li>找出连接键：名字相同的 <code>…Id</code> 列通常就是外键。</li></ul>",
          en: "<ul><li>List the tables: <code>SELECT name FROM sqlite_master WHERE type = 'table';</code></li><li>Count rows per table: <code>SELECT COUNT(*) FROM Track;</code></li><li>Peek at sample rows — <b>always add LIMIT</b>: <code>SELECT * FROM Track LIMIT 5;</code></li><li>Find join keys: columns with the same <code>…Id</code> name are usually foreign keys.</li></ul>",
          vi: "<ul><li>Liệt kê các bảng: <code>SELECT name FROM sqlite_master WHERE type = 'table';</code></li><li>Đếm số dòng mỗi bảng: <code>SELECT COUNT(*) FROM Track;</code></li><li>Xem vài dòng mẫu — <b>luôn thêm LIMIT</b>: <code>SELECT * FROM Track LIMIT 5;</code></li><li>Tìm khóa nối: các cột <code>…Id</code> trùng tên thường là khóa ngoại.</li></ul>",
        },
      },
      {
        example: {
          note: { zh: "数据库里有哪些表？", en: "Which tables are in the database?", vi: "CSDL có những bảng nào?" },
          sql: "SELECT name\nFROM sqlite_master\nWHERE type = 'table'\nORDER BY name;",
        },
      },
      {
        example: {
          note: { zh: "看 5 首曲目，以及它们的专辑和艺术家（三表连接）：", en: "Peek at 5 tracks with their album and artist (a three-table join):", vi: "Xem 5 bài hát cùng album và nghệ sĩ (nối ba bảng):" },
          sql: "SELECT t.Name AS track, al.Title AS album, ar.Name AS artist,\n       ROUND(t.Milliseconds / 60000.0, 2) AS minutes\nFROM Track t\nJOIN Album al ON al.AlbumId = t.AlbumId\nJOIN Artist ar ON ar.ArtistId = al.ArtistId\nLIMIT 5;",
        },
      },
      {
        callout: {
          zh: "<b>为什么要练真实数据？</b>小数据上“碰巧对”的查询，在大数据上常常会暴露问题：漏掉 NULL、重复计数、忘记 LIMIT 导致返回几千行。习惯先 <code>COUNT(*)</code> 估算规模，再写查询。",
          en: "<b>Why practise on real data?</b> Queries that are “accidentally right” on tiny data often break on real data: missed NULLs, double counting, or thousands of rows because you forgot LIMIT. Get into the habit of checking size with <code>COUNT(*)</code> first.",
          vi: "<b>Vì sao luyện với dữ liệu thực?</b> Truy vấn “tình cờ đúng” trên dữ liệu nhỏ thường lộ lỗi trên dữ liệu thực: bỏ sót NULL, đếm trùng, hoặc trả về hàng nghìn dòng vì quên LIMIT. Hãy tập thói quen kiểm tra quy mô bằng <code>COUNT(*)</code> trước.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "没有作曲者的曲目", en: "Tracks without a composer", vi: "Bài hát không có nhạc sĩ" },
        prompt: {
          zh: "<code>Track</code> 表中有多少首曲目的 <code>Composer</code> 为空？返回一个数字。",
          en: "How many tracks in <code>Track</code> have no <code>Composer</code>? Return one number.",
          vi: "Có bao nhiêu bài hát trong bảng <code>Track</code> không có <code>Composer</code>? Trả về một con số.",
        },
        hint: { zh: "<code>COUNT(*)</code> + <code>WHERE Composer IS NULL</code>（复习第 4 课）。", en: "<code>COUNT(*)</code> + <code>WHERE Composer IS NULL</code> (see lesson 4).", vi: "<code>COUNT(*)</code> + <code>WHERE Composer IS NULL</code> (xem bài 4)." },
        solution: "SELECT COUNT(*) AS no_composer\nFROM Track\nWHERE Composer IS NULL;",
        steps: {
          zh: ["Track 一共 3503 行，肉眼数不过来，所以交给 COUNT。", "<code>IS NULL</code> 找出作曲者缺失的曲目（<code>= NULL</code> 会得到 0）。", "结果：977 首——将近三分之一的数据有缺失，这在真实数据里很常见。"],
          en: ["Track has 3503 rows — too many to count by eye, so let COUNT do it.", "<code>IS NULL</code> finds missing composers (<code>= NULL</code> would give 0).", "Result: 977 — almost a third of the rows are missing data, which is common in real data."],
          vi: ["Bảng Track có 3503 dòng — quá nhiều để đếm bằng mắt, hãy để COUNT làm.", "<code>IS NULL</code> tìm các bài thiếu nhạc sĩ (<code>= NULL</code> sẽ cho 0).", "Kết quả: 977 — gần một phần ba số dòng thiếu dữ liệu, điều rất thường gặp trong dữ liệu thực."],
        },
      },
      {
        title: { zh: "曲目最多的 5 个流派", en: "Top 5 genres by number of tracks", vi: "5 thể loại có nhiều bài hát nhất" },
        prompt: {
          zh: "统计每个流派的曲目数，返回曲目最多的 5 个流派：流派名称和曲目数两列，按曲目数从多到少排列。",
          en: "Count tracks per genre and return the 5 genres with the most tracks: genre name and track count, most first.",
          vi: "Đếm số bài hát theo thể loại và trả về 5 thể loại nhiều bài nhất: tên thể loại và số bài, nhiều nhất trước.",
        },
        hint: { zh: "<code>Track JOIN Genre ON Genre.GenreId = Track.GenreId</code>，再 GROUP BY、ORDER BY、LIMIT 5。", en: "<code>Track JOIN Genre ON Genre.GenreId = Track.GenreId</code>, then GROUP BY, ORDER BY, LIMIT 5.", vi: "<code>Track JOIN Genre ON Genre.GenreId = Track.GenreId</code>, rồi GROUP BY, ORDER BY, LIMIT 5." },
        solution: "SELECT g.Name AS genre, COUNT(*) AS tracks\nFROM Track t\nJOIN Genre g ON g.GenreId = t.GenreId\nGROUP BY g.GenreId, g.Name\nORDER BY tracks DESC\nLIMIT 5;",
        ordered: true,
        steps: {
          zh: ["JOIN 让每首曲目带上流派名称。", "按流派分组计数，25 个流派各得一个数字。", "降序取前 5：Rock 1297、Latin 579、Metal 374、Alternative & Punk 332、Jazz 130。"],
          en: ["The JOIN gives each track its genre name.", "Group by genre and count — one number for each of the 25 genres.", "Sort descending and keep 5: Rock 1297, Latin 579, Metal 374, Alternative & Punk 332, Jazz 130."],
          vi: ["JOIN gắn tên thể loại cho mỗi bài hát.", "Nhóm theo thể loại và đếm — mỗi thể loại trong 25 thể loại có một con số.", "Sắp giảm dần và giữ 5: Rock 1297, Latin 579, Metal 374, Alternative & Punk 332, Jazz 130."],
        },
      },
      {
        title: { zh: "高产艺术家", en: "Prolific artists", vi: "Nghệ sĩ có nhiều album" },
        prompt: {
          zh: "找出拥有 <b>至少 10 张</b>专辑的艺术家，返回艺术家名字和专辑数。",
          en: "Find artists with <b>at least 10</b> albums; return the artist name and album count.",
          vi: "Tìm các nghệ sĩ có <b>ít nhất 10</b> album; trả về tên nghệ sĩ và số album.",
        },
        hint: { zh: "<code>Album JOIN Artist</code>，按艺术家分组，用 <code>HAVING COUNT(*) &gt;= 10</code>。", en: "<code>Album JOIN Artist</code>, group by artist, then <code>HAVING COUNT(*) &gt;= 10</code>.", vi: "<code>Album JOIN Artist</code>, nhóm theo nghệ sĩ, rồi <code>HAVING COUNT(*) &gt;= 10</code>." },
        solution: "SELECT ar.Name AS artist, COUNT(*) AS albums\nFROM Album al\nJOIN Artist ar ON ar.ArtistId = al.ArtistId\nGROUP BY ar.ArtistId, ar.Name\nHAVING COUNT(*) >= 10;",
        steps: {
          zh: ["347 张专辑通过 ArtistId 连接到 275 位艺术家。", "按艺术家分组数专辑；条件针对“组”，所以用 HAVING。", "结果：Iron Maiden 21、Led Zeppelin 14、Deep Purple 11、Metallica 10、U2 10。"],
          en: ["347 albums join to 275 artists via ArtistId.", "Group by artist and count albums; the condition is on groups, so use HAVING.", "Result: Iron Maiden 21, Led Zeppelin 14, Deep Purple 11, Metallica 10, U2 10."],
          vi: ["347 album nối với 275 nghệ sĩ qua ArtistId.", "Nhóm theo nghệ sĩ và đếm album; điều kiện áp dụng cho nhóm nên dùng HAVING.", "Kết quả: Iron Maiden 21, Led Zeppelin 14, Deep Purple 11, Metallica 10, U2 10."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 15
  {
    id: "chinook-sales",
    db: "chinook",
    title: { zh: "实战：销售数据分析", en: "Project: sales analysis", vi: "Thực hành: phân tích doanh số" },
    summary: {
      zh: "像数据分析师一样回答业务问题：哪个国家卖得最好？哪位员工业绩最高？每年收入如何累计？",
      en: "Answer business questions like a data analyst: which country sells most? Which employee brings in the most? How does revenue add up year by year?",
      vi: "Trả lời câu hỏi kinh doanh như một nhà phân tích dữ liệu: nước nào bán chạy nhất? Nhân viên nào mang lại doanh thu cao nhất? Doanh thu cộng dồn theo năm ra sao?",
    },
    sections: [
      {
        html: {
          zh: "<p>真实的分析工作通常是把前面学过的知识<b>组合</b>起来：多表 JOIN 把数据连起来，GROUP BY 汇总，ORDER BY + LIMIT 找出头部，窗口函数做累计和排名，CTE 把每一步写清楚。</p><p>销售数据的“链条”是：<code>Employee</code> ← <code>Customer.SupportRepId</code>，<code>Customer</code> → <code>Invoice</code>（<code>Total</code> 是发票金额，<code>InvoiceDate</code> 是日期，<code>BillingCountry</code> 是国家）→ <code>InvoiceLine</code> → <code>Track</code>。</p>",
          en: "<p>Real analysis usually <b>combines</b> everything you've learned: JOINs connect the data, GROUP BY summarises, ORDER BY + LIMIT finds the top, window functions build running totals and rankings, and CTEs keep each step readable.</p><p>The sales “chain” is: <code>Employee</code> ← <code>Customer.SupportRepId</code>, <code>Customer</code> → <code>Invoice</code> (<code>Total</code> is the invoice amount, <code>InvoiceDate</code> the date, <code>BillingCountry</code> the country) → <code>InvoiceLine</code> → <code>Track</code>.</p>",
          vi: "<p>Phân tích thực tế thường <b>kết hợp</b> mọi thứ đã học: JOIN nối dữ liệu, GROUP BY tổng hợp, ORDER BY + LIMIT tìm nhóm dẫn đầu, hàm cửa sổ tính lũy kế và xếp hạng, CTE giúp từng bước rõ ràng.</p><p>“Chuỗi” dữ liệu bán hàng là: <code>Employee</code> ← <code>Customer.SupportRepId</code>, <code>Customer</code> → <code>Invoice</code> (<code>Total</code> là số tiền hóa đơn, <code>InvoiceDate</code> là ngày, <code>BillingCountry</code> là quốc gia) → <code>InvoiceLine</code> → <code>Track</code>.</p>",
        },
        figure: "images/chinook_sales.svg",
        caption: {
          zh: "<b>图解：</b>左边是从员工到发票的连接路径；右边是每年收入（柱）和累计收入（折线）——第 3 题就是要算出这张图的数据。",
          en: "<b>Diagram:</b> on the left, the join path from employees to invoices; on the right, yearly revenue (bars) and the running total (line) — exercise 3 computes exactly this data.",
          vi: "<b>Minh họa:</b> bên trái là đường nối từ nhân viên tới hóa đơn; bên phải là doanh thu mỗi năm (cột) và doanh thu lũy kế (đường) — bài 3 tính chính dữ liệu này.",
        },
      },
      {
        example: {
          note: { zh: "按月份汇总 2025 年的收入（<code>strftime</code> 用来从日期中取出年、月）：", en: "Monthly revenue in 2025 (<code>strftime</code> extracts the year or month from a date):", vi: "Doanh thu theo tháng năm 2025 (<code>strftime</code> lấy năm hoặc tháng từ ngày):" },
          sql: "SELECT strftime('%m', InvoiceDate) AS month,\n       ROUND(SUM(Total), 2) AS revenue\nFROM Invoice\nWHERE strftime('%Y', InvoiceDate) = '2025'\nGROUP BY month\nORDER BY month;",
        },
      },
      {
        example: {
          note: { zh: "公司的组织架构（自连接，复习第 8 课）：", en: "The company org chart (a self-join, see lesson 8):", vi: "Sơ đồ tổ chức công ty (tự nối, xem bài 8):" },
          sql: "SELECT e.FirstName || ' ' || e.LastName AS employee, e.Title,\n       m.FirstName || ' ' || m.LastName AS manager\nFROM Employee e\nLEFT JOIN Employee m ON m.EmployeeId = e.ReportsTo;",
        },
      },
      {
        callout: {
          zh: "<b>小贴士</b>SQLite 用 <code>||</code> 拼接字符串，例如 <code>FirstName || ' ' || LastName</code>；其他数据库（MySQL）常用 <code>CONCAT()</code>。金额计算结果可能有很多小数位，用 <code>ROUND(x, 2)</code> 保留两位。",
          en: "<b>Tip</b>SQLite joins strings with <code>||</code>, e.g. <code>FirstName || ' ' || LastName</code>; other databases (MySQL) often use <code>CONCAT()</code>. Money sums can have long decimals — use <code>ROUND(x, 2)</code>.",
          vi: "<b>Mẹo</b>SQLite nối chuỗi bằng <code>||</code>, ví dụ <code>FirstName || ' ' || LastName</code>; CSDL khác (MySQL) thường dùng <code>CONCAT()</code>. Tổng tiền có thể có nhiều chữ số thập phân — dùng <code>ROUND(x, 2)</code>.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "销售额前 5 的国家", en: "Top 5 countries by sales", vi: "5 quốc gia có doanh số cao nhất" },
        prompt: {
          zh: "按发票的 <code>BillingCountry</code> 汇总销售额（<code>Total</code> 之和，保留两位小数），返回销售额最高的 5 个国家，从高到低。",
          en: "Sum sales (<code>Total</code>, rounded to 2 decimals) by invoice <code>BillingCountry</code> and return the top 5 countries, highest first.",
          vi: "Tính tổng doanh số (<code>Total</code>, làm tròn 2 chữ số) theo <code>BillingCountry</code> của hóa đơn và trả về 5 quốc gia cao nhất, cao nhất trước.",
        },
        hint: { zh: "只需要 <code>Invoice</code> 一张表：GROUP BY BillingCountry → ORDER BY … DESC → LIMIT 5。", en: "Only the <code>Invoice</code> table is needed: GROUP BY BillingCountry → ORDER BY … DESC → LIMIT 5.", vi: "Chỉ cần bảng <code>Invoice</code>: GROUP BY BillingCountry → ORDER BY … DESC → LIMIT 5." },
        solution: "SELECT BillingCountry AS country,\n       ROUND(SUM(Total), 2) AS sales\nFROM Invoice\nGROUP BY BillingCountry\nORDER BY sales DESC\nLIMIT 5;",
        ordered: true,
        steps: {
          zh: ["412 张发票按国家分成 24 组。", "每组把 Total 加起来，ROUND 保留两位小数。", "前 5：USA 523.06、Canada 303.96、France 195.10、Brazil 190.10、Germany 156.48。"],
          en: ["412 invoices fall into 24 country groups.", "Sum Total per group and ROUND to 2 decimals.", "Top 5: USA 523.06, Canada 303.96, France 195.10, Brazil 190.10, Germany 156.48."],
          vi: ["412 hóa đơn chia thành 24 nhóm quốc gia.", "Cộng Total mỗi nhóm và ROUND 2 chữ số.", "Top 5: USA 523.06, Canada 303.96, France 195.10, Brazil 190.10, Germany 156.48."],
        },
      },
      {
        title: { zh: "销售支持人员业绩", en: "Sales by support agent", vi: "Doanh số theo nhân viên hỗ trợ" },
        prompt: {
          zh: "对每位负责客户的员工，返回：员工全名（<code>FirstName || ' ' || LastName</code>）、负责的客户数、这些客户的发票总额（保留两位小数）。按总额从高到低排列。",
          en: "For each employee who supports customers, return: full name (<code>FirstName || ' ' || LastName</code>), number of customers, and total invoice sales of those customers (2 decimals). Sort by sales, highest first.",
          vi: "Với mỗi nhân viên phụ trách khách hàng, trả về: họ tên (<code>FirstName || ' ' || LastName</code>), số khách hàng, và tổng hóa đơn của các khách đó (2 chữ số thập phân). Sắp theo doanh số, cao nhất trước.",
        },
        hint: {
          zh: "三表连接：<code>Employee e JOIN Customer c ON c.SupportRepId = e.EmployeeId JOIN Invoice i ON i.CustomerId = c.CustomerId</code>。客户数要用 <code>COUNT(DISTINCT c.CustomerId)</code>——为什么？",
          en: "Three-table join: <code>Employee e JOIN Customer c ON c.SupportRepId = e.EmployeeId JOIN Invoice i ON i.CustomerId = c.CustomerId</code>. Count customers with <code>COUNT(DISTINCT c.CustomerId)</code> — why?",
          vi: "Nối ba bảng: <code>Employee e JOIN Customer c ON c.SupportRepId = e.EmployeeId JOIN Invoice i ON i.CustomerId = c.CustomerId</code>. Đếm khách hàng bằng <code>COUNT(DISTINCT c.CustomerId)</code> — tại sao?",
        },
        solution: "SELECT e.FirstName || ' ' || e.LastName AS agent,\n       COUNT(DISTINCT c.CustomerId) AS customers,\n       ROUND(SUM(i.Total), 2) AS sales\nFROM Employee e\nJOIN Customer c ON c.SupportRepId = e.EmployeeId\nJOIN Invoice i ON i.CustomerId = c.CustomerId\nGROUP BY e.EmployeeId\nORDER BY sales DESC;",
        ordered: true,
        steps: {
          zh: ["连接后每一行是“一张发票 + 它的客户 + 客户的负责人”。", "一个客户有多张发票，所以 <code>COUNT(*)</code> 数的是发票数；<code>COUNT(DISTINCT c.CustomerId)</code> 才是客户数。", "结果：Jane Peacock 21 位客户 833.04，Margaret Park 20 位 775.40，Steve Johnson 18 位 720.16。"],
          en: ["After the joins, each row is “one invoice + its customer + the customer's agent”.", "A customer has many invoices, so <code>COUNT(*)</code> counts invoices; <code>COUNT(DISTINCT c.CustomerId)</code> counts customers.", "Result: Jane Peacock 21 customers 833.04, Margaret Park 20 / 775.40, Steve Johnson 18 / 720.16."],
          vi: ["Sau khi nối, mỗi dòng là “một hóa đơn + khách hàng của nó + nhân viên phụ trách”.", "Một khách có nhiều hóa đơn, nên <code>COUNT(*)</code> đếm hóa đơn; <code>COUNT(DISTINCT c.CustomerId)</code> mới đếm khách hàng.", "Kết quả: Jane Peacock 21 khách 833.04, Margaret Park 20 / 775.40, Steve Johnson 18 / 720.16."],
        },
      },
      {
        title: { zh: "年度收入与累计收入", en: "Yearly and cumulative revenue", vi: "Doanh thu theo năm và lũy kế" },
        prompt: {
          zh: "返回每一年的 <code>year</code>、当年收入 <code>revenue</code> 和截至当年的累计收入 <code>running_total</code>（都保留两位小数），按年份排序。",
          en: "Return each <code>year</code>, that year's <code>revenue</code>, and the cumulative <code>running_total</code> up to that year (both rounded to 2 decimals), ordered by year.",
          vi: "Trả về mỗi <code>year</code>, doanh thu năm đó <code>revenue</code> và tổng lũy kế <code>running_total</code> đến năm đó (cả hai làm tròn 2 chữ số), sắp theo năm.",
        },
        hint: {
          zh: "先用 CTE 按 <code>strftime('%Y', InvoiceDate)</code> 汇总每年收入，再对结果用 <code>SUM(revenue) OVER (ORDER BY year)</code>。",
          en: "First use a CTE to sum revenue per <code>strftime('%Y', InvoiceDate)</code>, then apply <code>SUM(revenue) OVER (ORDER BY year)</code> to it.",
          vi: "Trước tiên dùng CTE tính doanh thu theo <code>strftime('%Y', InvoiceDate)</code>, rồi áp dụng <code>SUM(revenue) OVER (ORDER BY year)</code>.",
        },
        solution: "WITH yearly AS (\n  SELECT strftime('%Y', InvoiceDate) AS year,\n         SUM(Total) AS revenue\n  FROM Invoice\n  GROUP BY year\n)\nSELECT year,\n       ROUND(revenue, 2) AS revenue,\n       ROUND(SUM(revenue) OVER (ORDER BY year), 2) AS running_total\nFROM yearly\nORDER BY year;",
        ordered: true,
        steps: {
          zh: ["CTE <code>yearly</code> 把 412 张发票压缩成 5 行（2021–2025 每年一行）。", "窗口函数 <code>SUM() OVER (ORDER BY year)</code> 在这 5 行上逐年累加，不会合并行。", "2021：449.46 → 累计 449.46；2022：481.45 → 930.91……2025 年累计 2328.60，等于全部发票总额。"],
          en: ["The CTE <code>yearly</code> squeezes 412 invoices into 5 rows (one per year, 2021–2025).", "The window <code>SUM() OVER (ORDER BY year)</code> accumulates over those 5 rows without collapsing them.", "2021: 449.46 → 449.46; 2022: 481.45 → 930.91 … by 2025 the running total is 2328.60, the grand total of all invoices."],
          vi: ["CTE <code>yearly</code> ép 412 hóa đơn thành 5 dòng (mỗi năm một dòng, 2021–2025).", "Hàm cửa sổ <code>SUM() OVER (ORDER BY year)</code> cộng dồn trên 5 dòng đó mà không gộp chúng.", "2021: 449.46 → 449.46; 2022: 481.45 → 930.91 … đến 2025 tổng lũy kế là 2328.60, bằng tổng toàn bộ hóa đơn."],
        },
      },
    ],
  }
);

if (typeof module !== "undefined") module.exports = { LESSONS };
