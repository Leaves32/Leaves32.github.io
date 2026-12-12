// SQL course · JOIN drills (two pages, easy → hard) · 中文 / English / Tiếng Việt
// Inserted right after "left-join" (load this file after lessons-2.js).
// Page 1 only uses lessons 1–10. Page 2 adds COUNT(DISTINCT …), explained at the top of that page.
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

(function () {
  const row = (c) => "<tr><td>" + c.join("</td><td>") + "</td></tr>";
  const cheat = (head, rows) => '<div class="result-wrap data-wrap"><table class="result cheat"><thead><tr><th>' + head.join("</th><th>") + "</th></tr></thead><tbody>" + rows.map(row).join("") + "</tbody></table></div>";

  const G = {
    inner: { zh: "A 组 · INNER JOIN：两边都要配上", en: "Group A · INNER JOIN: both sides must match", vi: "Nhóm A · INNER JOIN: cả hai phía phải khớp" },
    left: { zh: "B 组 · LEFT JOIN：左边一个都不能少", en: "Group B · LEFT JOIN: keep everyone on the left", vi: "Nhóm B · LEFT JOIN: không bỏ sót ai bên trái" },
    self: { zh: "C 组 · 自连接：一张表当两张用", en: "Group C · Self-joins: one table used twice", vi: "Nhóm C · Tự nối: một bảng dùng như hai" },
    multi: { zh: "D 组 · 多表连接与陷阱", en: "Group D · Several joins, and their traps", vi: "Nhóm D · Nối nhiều bảng và các bẫy" },
    real: { zh: "E 组 · 真实数据库 Chinook", en: "Group E · The real Chinook database", vi: "Nhóm E · Cơ sở dữ liệu thực Chinook" },
  };

  // ================================================================ page 1
  const basic = {
    id: "join-drill-1",
    drill: true,
    title: { zh: "JOIN 专项（一）：从简单到中等", en: "JOIN drills 1: easy to medium", vi: "Luyện JOIN 1: từ dễ đến vừa" },
    summary: {
      zh: "12 道 JOIN 练习：先练 INNER JOIN，再练 LEFT JOIN，最后学会分辨什么时候用哪一种。",
      en: "12 JOIN exercises: INNER JOIN first, then LEFT JOIN, until you can tell which one a question needs.",
      vi: "12 bài tập JOIN: INNER JOIN trước, rồi LEFT JOIN, đến khi bạn biết câu hỏi nào cần loại nào.",
    },
    sections: [
      {
        h: { zh: "先判断：该用哪种 JOIN？", en: "First decide: which JOIN?", vi: "Trước hết: dùng JOIN nào?" },
        figure: "images/join_choose.svg",
        caption: {
          zh: "<b>图解：</b>同样两张表（简化数据），三种写法得到三种结果。注意 Zhao Lei 没有订单：INNER JOIN 丢掉这一行，LEFT JOIN 留下它并补 NULL，加上 <code>IS NULL</code> 就只剩下它。",
          en: "<b>Diagram:</b> the same two tables (simplified), three queries, three results. Zhao Lei has no orders: INNER JOIN drops that row, LEFT JOIN keeps it with NULL, and adding <code>IS NULL</code> leaves only that row.",
          vi: "<b>Minh họa:</b> cùng hai bảng (dữ liệu rút gọn), ba câu truy vấn, ba kết quả. Zhao Lei không có đơn: INNER JOIN bỏ dòng này, LEFT JOIN giữ lại với NULL, thêm <code>IS NULL</code> thì chỉ còn đúng dòng này.",
        },
      },
      {
        html: {
          zh: cheat(["", "题目怎么问", "用什么"], [
            ["1", "“每笔订单的客户是谁”——只要配得上的", "<code>A JOIN B ON …</code>"],
            ["2", "“<b>所有</b>客户……<b>没有</b>订单的也要显示”", "<code>A LEFT JOIN B ON …</code>，A 是“不能少”的那张表"],
            ["3", "“哪些客户<b>从来没有</b>……”", "<code>LEFT JOIN … WHERE B.id IS NULL</code>"],
            ["4", "“每个客户有几个……<b>0 个也算</b>”", "<code>LEFT JOIN … GROUP BY</code> + <code>COUNT(B.id)</code>，不要用 <code>COUNT(*)</code>"],
          ]),
          en: cheat(["", "How the question sounds", "What to use"], [
            ["1", "“Who placed each order?” — matched rows only", "<code>A JOIN B ON …</code>"],
            ["2", "“<b>All</b> customers… <b>even those without</b> orders”", "<code>A LEFT JOIN B ON …</code> — A is the table that must stay complete"],
            ["3", "“Which customers <b>never</b>…”", "<code>LEFT JOIN … WHERE B.id IS NULL</code>"],
            ["4", "“How many … per customer, <b>counting 0</b>”", "<code>LEFT JOIN … GROUP BY</code> + <code>COUNT(B.id)</code>, not <code>COUNT(*)</code>"],
          ]),
          vi: cheat(["", "Câu hỏi nghe như thế nào", "Dùng gì"], [
            ["1", "“Ai đặt mỗi đơn hàng?” — chỉ cần dòng khớp", "<code>A JOIN B ON …</code>"],
            ["2", "“<b>Tất cả</b> khách hàng… <b>kể cả người không có</b> đơn”", "<code>A LEFT JOIN B ON …</code>, A là bảng phải giữ đủ"],
            ["3", "“Khách hàng nào <b>chưa từng</b>…”", "<code>LEFT JOIN … WHERE B.id IS NULL</code>"],
            ["4", "“Mỗi khách có mấy…, <b>tính cả 0</b>”", "<code>LEFT JOIN … GROUP BY</code> + <code>COUNT(B.id)</code>, không dùng <code>COUNT(*)</code>"],
          ]),
        },
        callout: {
          zh: "<b>💡 写 JOIN 的 4 步</b>① 要显示的列在哪几张表里？② 这些表靠哪一列连起来（例如 <code>orders.customer_id</code> → <code>customers.id</code>）？③ 有没有谁“不能少”？有就用 LEFT JOIN。④ 最后再写 WHERE、GROUP BY、ORDER BY。",
          en: "<b>💡 Writing a JOIN in 4 steps</b>① Which tables hold the columns you need? ② Which column connects them (e.g. <code>orders.customer_id</code> → <code>customers.id</code>)? ③ Must anyone stay even without a match? Then use LEFT JOIN. ④ Only then add WHERE, GROUP BY, ORDER BY.",
          vi: "<b>💡 4 bước viết JOIN</b>① Các cột cần hiển thị nằm ở những bảng nào? ② Các bảng nối với nhau qua cột nào (ví dụ <code>orders.customer_id</code> → <code>customers.id</code>)? ③ Có ai “không được thiếu” không? Có thì dùng LEFT JOIN. ④ Sau cùng mới viết WHERE, GROUP BY, ORDER BY.",
        },
      },
    ],
    exercises: [
      {
        group: G.inner, stars: 1,
        title: { zh: "每个人在哪个城市上班", en: "Which city everyone works in", vi: "Mỗi người làm việc ở thành phố nào" },
        prompt: {
          zh: "显示每位员工的 <code>name</code> 和所在部门的城市 <code>location</code>。没有部门的员工不用显示。",
          en: "Show each employee's <code>name</code> and the <code>location</code> of their department. Employees without a department need not appear.",
          vi: "Hiển thị <code>name</code> của mỗi nhân viên và <code>location</code> của phòng ban họ. Nhân viên không có phòng ban không cần hiển thị.",
        },
        hint: {
          zh: "name 在 employees，location 在 departments。连接条件：<code>e.dept_id = d.id</code>。",
          en: "name is in employees, location is in departments. Join condition: <code>e.dept_id = d.id</code>.",
          vi: "name ở employees, location ở departments. Điều kiện nối: <code>e.dept_id = d.id</code>.",
        },
        solution: "SELECT e.name, d.location\nFROM employees e\nJOIN departments d ON e.dept_id = d.id;",
        steps: {
          zh: ["要的两列分别在两张表里，所以需要 JOIN。", "员工的 <code>dept_id</code> 等于部门的 <code>id</code>，就配成一行。", "Jack 的 dept_id 是 NULL，配不上，所以结果是 9 行。"],
          en: ["The two columns live in two different tables, so you need a JOIN.", "Rows pair up when the employee's <code>dept_id</code> equals the department's <code>id</code>.", "Jack's dept_id is NULL and can't match, so you get 9 rows."],
          vi: ["Hai cột cần lấy nằm ở hai bảng khác nhau nên phải JOIN.", "<code>dept_id</code> của nhân viên bằng <code>id</code> của phòng ban thì ghép thành một dòng.", "dept_id của Jack là NULL nên không khớp, kết quả còn 9 dòng."],
        },
      },
      {
        group: G.inner, stars: 1,
        title: { zh: "Engineering 部门的人", en: "The Engineering team", vi: "Nhóm Engineering" },
        prompt: {
          zh: "你只知道部门<b>名字</b>叫 <code>'Engineering'</code>，不知道它的编号。列出这个部门员工的 <code>name</code>、<code>title</code>、<code>salary</code>。",
          en: "You only know the department's <b>name</b>, <code>'Engineering'</code>, not its id. List its employees' <code>name</code>, <code>title</code> and <code>salary</code>.",
          vi: "Bạn chỉ biết <b>tên</b> phòng ban là <code>'Engineering'</code>, không biết mã số. Liệt kê <code>name</code>, <code>title</code>, <code>salary</code> của nhân viên phòng này.",
        },
        hint: {
          zh: "先 JOIN departments，再 <code>WHERE d.name = 'Engineering'</code>。两张表都有 name，要写清楚是哪张表的。",
          en: "JOIN departments, then <code>WHERE d.name = 'Engineering'</code>. Both tables have a name column, so say which one you mean.",
          vi: "JOIN departments, rồi <code>WHERE d.name = 'Engineering'</code>. Cả hai bảng đều có cột name nên phải ghi rõ của bảng nào.",
        },
        solution: "SELECT e.name, e.title, e.salary\nFROM employees e\nJOIN departments d ON e.dept_id = d.id\nWHERE d.name = 'Engineering';",
        steps: {
          zh: ["JOIN 之后，每一行同时有员工和部门的列。", "所以 WHERE 可以用部门的列来筛选，即使 SELECT 里没有显示它。", "只写 <code>name</code> 会报错 <code>ambiguous column name</code>：数据库不知道你要哪张表的 name。", "结果：Alice、Bob、Carol。"],
          en: ["After the JOIN every row has both employee and department columns.", "So WHERE can filter on a department column even if SELECT doesn't show it.", "A bare <code>name</code> fails with <code>ambiguous column name</code>: the database can't tell which table you mean.", "Result: Alice, Bob, Carol."],
          vi: ["Sau JOIN, mỗi dòng có cả cột của nhân viên lẫn phòng ban.", "Vì vậy WHERE có thể lọc theo cột của phòng ban dù SELECT không hiển thị nó.", "Chỉ viết <code>name</code> sẽ báo lỗi <code>ambiguous column name</code>: cơ sở dữ liệu không biết bạn muốn name của bảng nào.", "Kết quả: Alice, Bob, Carol."],
        },
      },
      {
        group: G.inner, stars: 1,
        title: { zh: "北京客户的订单", en: "Orders from Beijing", vi: "Đơn hàng từ Bắc Kinh" },
        prompt: {
          zh: "列出住在 <code>'Beijing'</code> 的客户下的订单：客户名 <code>customer</code>、<code>product</code>、<code>order_date</code>，按日期从早到晚。",
          en: "List the orders placed by customers living in <code>'Beijing'</code>: customer name as <code>customer</code>, <code>product</code>, <code>order_date</code>, earliest first.",
          vi: "Liệt kê đơn hàng của khách sống ở <code>'Beijing'</code>: tên khách là <code>customer</code>, <code>product</code>, <code>order_date</code>, ngày sớm nhất trước.",
        },
        hint: {
          zh: "<code>orders o JOIN customers c ON o.customer_id = c.id</code>，再加 WHERE 和 ORDER BY。",
          en: "<code>orders o JOIN customers c ON o.customer_id = c.id</code>, then WHERE and ORDER BY.",
          vi: "<code>orders o JOIN customers c ON o.customer_id = c.id</code>, rồi thêm WHERE và ORDER BY.",
        },
        solution: "SELECT c.name AS customer, o.product, o.order_date\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nWHERE c.city = 'Beijing'\nORDER BY o.order_date;",
        ordered: true,
        steps: {
          zh: ["<code>customer_id</code> 指向 customers 的 <code>id</code>，这就是连接条件。", "顺序永远是：FROM → JOIN … ON → WHERE → ORDER BY。", "北京有 Wang Fang 和 Zhao Lei，但 Zhao Lei 没有订单，所以 3 行都是 Wang Fang 的。"],
          en: ["<code>customer_id</code> points to the customer's <code>id</code> — that's the join condition.", "The order is always FROM → JOIN … ON → WHERE → ORDER BY.", "Wang Fang and Zhao Lei both live in Beijing, but Zhao Lei has no orders, so all 3 rows are Wang Fang's."],
          vi: ["<code>customer_id</code> trỏ tới <code>id</code> của customers — đó là điều kiện nối.", "Thứ tự luôn là: FROM → JOIN … ON → WHERE → ORDER BY.", "Wang Fang và Zhao Lei đều ở Bắc Kinh, nhưng Zhao Lei không có đơn nên cả 3 dòng là của Wang Fang."],
        },
      },
      {
        group: G.inner, stars: 2,
        title: { zh: "超过 1000 元的大单", en: "Orders over 1000", vi: "Đơn hàng trên 1000" },
        prompt: {
          zh: "找出金额（<code>quantity * price</code>）<b>大于 1000</b> 的订单，显示客户名 <code>customer</code>、<code>product</code>、金额 <code>amount</code>。按金额从大到小；金额一样的，按客户名字母顺序。",
          en: "Find orders whose amount (<code>quantity * price</code>) is <b>over 1000</b>. Show <code>customer</code>, <code>product</code> and <code>amount</code>, largest first; for ties, customer name alphabetically.",
          vi: "Tìm đơn hàng có số tiền (<code>quantity * price</code>) <b>lớn hơn 1000</b>. Hiển thị <code>customer</code>, <code>product</code>, <code>amount</code>, lớn nhất trước; bằng nhau thì theo tên khách theo chữ cái.",
        },
        hint: {
          zh: "WHERE 里直接写算式：<code>WHERE o.quantity * o.price &gt; 1000</code>。排序有两个条件。",
          en: "Put the calculation in WHERE: <code>WHERE o.quantity * o.price &gt; 1000</code>. There are two sort keys.",
          vi: "Viết phép tính ngay trong WHERE: <code>WHERE o.quantity * o.price &gt; 1000</code>. Có hai điều kiện sắp xếp.",
        },
        solution: "SELECT c.name AS customer,\n       o.product,\n       o.quantity * o.price AS amount\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nWHERE o.quantity * o.price > 1000\nORDER BY amount DESC, customer;",
        ordered: true,
        steps: {
          zh: ["JOIN 拿到客户名，<code>quantity * price</code> 算出每笔金额。", "Liu Yang 的 Monitor 是 2 × 1599 = 3198；只看单价会算错。", "两把 Desk Chair 都是 1299，第二个排序条件让 Wang Fang 排在 Zhang Min 前面。"],
          en: ["The JOIN brings in the customer name; <code>quantity * price</code> gives each order's amount.", "Liu Yang's Monitor is 2 × 1599 = 3198 — looking at price alone would be wrong.", "Both Desk Chairs cost 1299, so the second sort key puts Wang Fang before Zhang Min."],
          vi: ["JOIN lấy tên khách, <code>quantity * price</code> tính số tiền từng đơn.", "Monitor của Liu Yang là 2 × 1599 = 3198; chỉ nhìn đơn giá sẽ sai.", "Hai Desk Chair đều 1299, điều kiện sắp xếp thứ hai đưa Wang Fang lên trước Zhang Min."],
        },
      },
      {
        group: G.inner, stars: 2,
        title: { zh: "每位客户花了多少钱", en: "How much each customer spent", vi: "Mỗi khách đã chi bao nhiêu" },
        prompt: {
          zh: "统计每位下过单的客户：名字 <code>customer</code>、订单数 <code>orders</code>、总金额 <code>total</code>（<code>quantity * price</code> 的和）。<b>不算</b>已取消（<code>'cancelled'</code>）的订单，按总金额从大到小。",
          en: "For each customer with orders, show <code>customer</code>, the number of orders <code>orders</code> and the amount spent <code>total</code> (sum of <code>quantity * price</code>). <b>Leave out</b> <code>'cancelled'</code> orders; biggest total first.",
          vi: "Với mỗi khách có đơn hàng, hiển thị <code>customer</code>, số đơn <code>orders</code> và tổng tiền <code>total</code> (tổng <code>quantity * price</code>). <b>Không tính</b> đơn <code>'cancelled'</code>; tổng lớn nhất trước.",
        },
        hint: {
          zh: "JOIN → <code>WHERE o.status != 'cancelled'</code> → <code>GROUP BY c.id, c.name</code> → ORDER BY。",
          en: "JOIN → <code>WHERE o.status != 'cancelled'</code> → <code>GROUP BY c.id, c.name</code> → ORDER BY.",
          vi: "JOIN → <code>WHERE o.status != 'cancelled'</code> → <code>GROUP BY c.id, c.name</code> → ORDER BY.",
        },
        solution: "SELECT c.name AS customer,\n       COUNT(*) AS orders,\n       SUM(o.quantity * o.price) AS total\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nWHERE o.status != 'cancelled'\nGROUP BY c.id, c.name\nORDER BY total DESC;",
        ordered: true,
        steps: {
          zh: ["先 JOIN，再用 WHERE 去掉取消的订单，最后才分组。", "按客户分组，<code>c.id</code> 也写进 GROUP BY：万一有两个同名客户，也不会被算成一个人。", "Li Wei：6999 + 198 + 259 = 7456，排第一。", "Chen Jie 有一笔取消的书架，所以只剩 1 单、499 元。"],
          en: ["JOIN first, then WHERE removes cancelled orders, and only then group.", "Include <code>c.id</code> in GROUP BY: two customers who share a name would otherwise be merged.", "Li Wei: 6999 + 198 + 259 = 7456, in first place.", "Chen Jie's Bookshelf was cancelled, leaving 1 order worth 499."],
          vi: ["JOIN trước, WHERE bỏ các đơn đã hủy, rồi mới nhóm.", "Đưa cả <code>c.id</code> vào GROUP BY: nếu có hai khách trùng tên thì không bị gộp làm một.", "Li Wei: 6999 + 198 + 259 = 7456, đứng đầu.", "Bookshelf của Chen Jie đã hủy nên chỉ còn 1 đơn, 499."],
        },
      },
      {
        group: G.inner, stars: 2,
        title: { zh: "至少 2 个人的部门", en: "Departments with at least 2 people", vi: "Phòng ban có ít nhất 2 người" },
        prompt: {
          zh: "找出至少有 2 名员工的部门，显示部门名 <code>dept</code>、人数 <code>headcount</code>、最高工资 <code>top_salary</code>。",
          en: "Find departments with at least 2 employees. Show the department name <code>dept</code>, <code>headcount</code> and the highest salary <code>top_salary</code>.",
          vi: "Tìm phòng ban có ít nhất 2 nhân viên. Hiển thị tên phòng <code>dept</code>, số người <code>headcount</code> và lương cao nhất <code>top_salary</code>.",
        },
        hint: {
          zh: "人数是分组之后才有的，所以条件写在 <code>HAVING COUNT(*) &gt;= 2</code>。",
          en: "The headcount only exists after grouping, so filter with <code>HAVING COUNT(*) &gt;= 2</code>.",
          vi: "Số người chỉ có sau khi nhóm, nên lọc bằng <code>HAVING COUNT(*) &gt;= 2</code>.",
        },
        solution: "SELECT d.name AS dept,\n       COUNT(*) AS headcount,\n       MAX(e.salary) AS top_salary\nFROM employees e\nJOIN departments d ON e.dept_id = d.id\nGROUP BY d.id, d.name\nHAVING COUNT(*) >= 2;",
        steps: {
          zh: ["JOIN 让每位员工带上部门名，再按部门分组。", "每组算人数和最高工资。", "HAVING 筛掉只有 Ivy 一个人的 HR。", "结果：Engineering 3 人、Marketing 2 人、Sales 3 人。"],
          en: ["The JOIN gives each employee a department name; then group by department.", "Each group gets a headcount and a top salary.", "HAVING removes HR, where Ivy is the only person.", "Result: Engineering 3, Marketing 2, Sales 3."],
          vi: ["JOIN gắn tên phòng ban cho mỗi nhân viên, rồi nhóm theo phòng ban.", "Mỗi nhóm tính số người và lương cao nhất.", "HAVING loại HR vì chỉ có một mình Ivy.", "Kết quả: Engineering 3 người, Marketing 2, Sales 3."],
        },
      },
      {
        group: G.inner, stars: 2,
        title: { zh: "🐞 找错 · 一半的订单不见了", en: "🐞 Find the bug · Half the orders are missing", vi: "🐞 Tìm lỗi · Mất một nửa đơn hàng" },
        prompt: {
          zh: "下面的 SQL 想显示<b>每笔订单</b>的 <code>id</code>、<code>product</code> 和客户所在的 <code>city</code>。它<b>不报错</b>，可是 12 笔订单只查出 6 行，城市也不对。找出错误并改正。",
          en: "This SQL should show the <code>id</code>, <code>product</code> and the customer's <code>city</code> for <b>every order</b>. It runs <b>without an error</b>, yet only 6 of the 12 orders appear and the cities are wrong. Find and fix the bug.",
          vi: "Đoạn SQL này muốn hiển thị <code>id</code>, <code>product</code> và <code>city</code> của khách cho <b>mỗi đơn hàng</b>. Nó <b>không báo lỗi</b>, nhưng chỉ ra 6 trong 12 đơn và thành phố cũng sai. Hãy tìm và sửa lỗi.",
        },
        starter: "SELECT o.id, o.product, c.city\nFROM orders o\nJOIN customers c ON o.id = c.id;",
        hint: {
          zh: "看 ON：<code>o.id</code> 是<b>订单</b>的编号，<code>c.id</code> 是<b>客户</b>的编号。它们应该相等吗？",
          en: "Look at ON: <code>o.id</code> numbers <b>orders</b>, <code>c.id</code> numbers <b>customers</b>. Should they be equal?",
          vi: "Nhìn vào ON: <code>o.id</code> là số của <b>đơn hàng</b>, <code>c.id</code> là số của <b>khách hàng</b>. Chúng có nên bằng nhau không?",
        },
        solution: "SELECT o.id, o.product, c.city\nFROM orders o\nJOIN customers c ON o.customer_id = c.id;",
        steps: {
          zh: ["<code>o.id = c.id</code> 把“3 号订单”配给了“3 号客户”，纯属巧合，没有意义。", "客户只有 1–6 号，所以 7–12 号订单都配不上，消失了。", "正确的是外键：<code>o.customer_id = c.id</code>。", "⚠️ 连错列通常<b>不会报错</b>，所以写完要看一眼行数对不对。"],
          en: ["<code>o.id = c.id</code> pairs “order 3” with “customer 3” — a coincidence of numbers with no meaning.", "Customers only go up to 6, so orders 7–12 find no match and vanish.", "Use the foreign key instead: <code>o.customer_id = c.id</code>.", "⚠️ Joining on the wrong column usually gives <b>no error</b>, so always check that the row count makes sense."],
          vi: ["<code>o.id = c.id</code> ghép “đơn số 3” với “khách số 3” — chỉ là trùng số, không có ý nghĩa.", "Khách chỉ có số 1–6 nên đơn 7–12 không khớp và biến mất.", "Phải dùng khóa ngoại: <code>o.customer_id = c.id</code>.", "⚠️ Nối sai cột thường <b>không báo lỗi</b>, nên viết xong hãy xem số dòng có hợp lý không."],
        },
      },
      {
        group: G.left, stars: 2,
        title: { zh: "所有客户和他们买的东西", en: "All customers and what they bought", vi: "Tất cả khách hàng và món họ mua" },
        prompt: {
          zh: "列出<b>所有</b>客户的名字 <code>customer</code> 和买过的 <code>product</code>。没有下过单的客户也要出现，<code>product</code> 显示 NULL。",
          en: "List <b>all</b> customers as <code>customer</code> with each <code>product</code> they ordered. Customers with no orders must appear too, with NULL as the <code>product</code>.",
          vi: "Liệt kê <b>tất cả</b> khách hàng là <code>customer</code> cùng <code>product</code> họ đã đặt. Khách chưa có đơn cũng phải xuất hiện, với <code>product</code> là NULL.",
        },
        hint: {
          zh: "谁“一个都不能少”？客户。所以 customers 放在 <code>LEFT JOIN</code> 的左边。",
          en: "Who must not go missing? Customers. So customers goes on the left of <code>LEFT JOIN</code>.",
          vi: "Ai không được thiếu? Khách hàng. Vậy customers đặt bên trái <code>LEFT JOIN</code>.",
        },
        solution: "SELECT c.name AS customer, o.product\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id;",
        steps: {
          zh: ["左表是 customers，它的每一行都会保留。", "有几笔订单就出现几行：Li Wei 出现 3 次。", "Zhao Lei 没有订单，保留 1 行，product 是 NULL。", "一共 12 + 1 = 13 行。"],
          en: ["customers is the left table, so every one of its rows is kept.", "A customer appears once per order: Li Wei shows up 3 times.", "Zhao Lei has no orders: 1 row, with a NULL product.", "Total: 12 + 1 = 13 rows."],
          vi: ["customers là bảng trái nên mọi dòng của nó đều được giữ.", "Có mấy đơn thì xuất hiện mấy dòng: Li Wei xuất hiện 3 lần.", "Zhao Lei không có đơn: giữ 1 dòng, product là NULL.", "Tổng cộng 12 + 1 = 13 dòng."],
        },
      },
      {
        group: G.left, stars: 2,
        title: { zh: "还没有人的部门", en: "The department with nobody in it", vi: "Phòng ban chưa có ai" },
        prompt: {
          zh: "找出<b>一个员工都没有</b>的部门，显示部门名 <code>dept</code> 和 <code>location</code>。",
          en: "Find departments with <b>no employees at all</b>. Show the department name <code>dept</code> and its <code>location</code>.",
          vi: "Tìm phòng ban <b>không có nhân viên nào</b>. Hiển thị tên phòng <code>dept</code> và <code>location</code>.",
        },
        hint: {
          zh: "“没有……”的固定写法：<code>LEFT JOIN</code> 之后，找右边是空的行：<code>WHERE e.id IS NULL</code>。",
          en: "The “has no…” recipe: <code>LEFT JOIN</code>, then keep rows whose right side is empty: <code>WHERE e.id IS NULL</code>.",
          vi: "Công thức “không có…”: <code>LEFT JOIN</code>, rồi giữ dòng có phía phải trống: <code>WHERE e.id IS NULL</code>.",
        },
        solution: "SELECT d.name AS dept, d.location\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nWHERE e.id IS NULL;",
        steps: {
          zh: ["部门放左边，5 个部门都保留。", "没有员工的部门，员工那边的列全是 NULL。", "<code>e.id IS NULL</code> 就是“没配上”的意思。要检查右表的主键 id，因为它本身不可能是 NULL。", "结果：Legal，Beijing。"],
          en: ["With departments on the left, all 5 are kept.", "A department without employees has NULL in every employee column.", "<code>e.id IS NULL</code> means “nothing matched”. Test the right table's primary key, which is never NULL by itself.", "Result: Legal, Beijing."],
          vi: ["Đặt departments bên trái thì cả 5 phòng đều được giữ.", "Phòng không có nhân viên sẽ có NULL ở mọi cột nhân viên.", "<code>e.id IS NULL</code> nghĩa là “không khớp được gì”. Hãy kiểm tra khóa chính của bảng phải vì bản thân nó không bao giờ NULL.", "Kết quả: Legal, Beijing."],
        },
      },
      {
        group: G.left, stars: 2,
        title: { zh: "每位客户下了几单（0 单也算）", en: "Orders per customer, counting zero", vi: "Số đơn mỗi khách (tính cả 0)" },
        prompt: {
          zh: "显示<b>所有</b>客户的名字 <code>customer</code> 和订单数 <code>orders</code>，没下过单的显示 <b>0</b>。按订单数从多到少；一样多的按名字字母顺序。",
          en: "Show <b>every</b> customer as <code>customer</code> with the number of orders <code>orders</code>; <b>0</b> for those who never ordered. Most orders first; for ties, name alphabetically.",
          vi: "Hiển thị <b>mọi</b> khách hàng là <code>customer</code> và số đơn <code>orders</code>; người chưa đặt thì là <b>0</b>. Nhiều đơn nhất trước; bằng nhau thì theo tên theo chữ cái.",
        },
        hint: {
          zh: "如果 Zhao Lei 显示 1 而不是 0，说明你用了 <code>COUNT(*)</code>。换成 <code>COUNT(o.id)</code>。",
          en: "If Zhao Lei shows 1 instead of 0, you used <code>COUNT(*)</code>. Switch to <code>COUNT(o.id)</code>.",
          vi: "Nếu Zhao Lei hiện 1 thay vì 0 thì bạn đã dùng <code>COUNT(*)</code>. Hãy đổi sang <code>COUNT(o.id)</code>.",
        },
        solution: "SELECT c.name AS customer, COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY orders DESC, customer;",
        ordered: true,
        steps: {
          zh: ["LEFT JOIN 让 6 位客户都留下。", "Zhao Lei 那一行的 o.id 是 NULL。<code>COUNT(o.id)</code> 不数 NULL，所以是 0。", "<code>COUNT(*)</code> 数的是“行数”，那一行也会被数进去，变成 1。"],
          en: ["LEFT JOIN keeps all 6 customers.", "In Zhao Lei's row o.id is NULL. <code>COUNT(o.id)</code> skips NULLs, so the answer is 0.", "<code>COUNT(*)</code> counts rows, and that row would be counted too, giving 1."],
          vi: ["LEFT JOIN giữ đủ 6 khách hàng.", "Dòng của Zhao Lei có o.id là NULL. <code>COUNT(o.id)</code> bỏ qua NULL nên ra 0.", "<code>COUNT(*)</code> đếm số dòng, dòng đó cũng bị tính và thành 1."],
        },
      },
      {
        group: G.left, stars: 3,
        title: { zh: "所有客户，只看家具", en: "All customers, furniture only", vi: "Mọi khách hàng, chỉ xem nội thất" },
        prompt: {
          zh: "列出<b>所有</b>客户 <code>customer</code>，以及他们买过的<b>家具</b>（<code>category = 'Furniture'</code>）<code>product</code>。没买过家具的客户也要留着，显示 NULL。应该有 6 行。",
          en: "List <b>all</b> customers as <code>customer</code> with any <b>furniture</b> they ordered (<code>category = 'Furniture'</code>) as <code>product</code>. Customers who bought no furniture stay, with NULL. You should get 6 rows.",
          vi: "Liệt kê <b>tất cả</b> khách hàng là <code>customer</code> cùng món <b>nội thất</b> họ đã mua (<code>category = 'Furniture'</code>) là <code>product</code>. Khách không mua nội thất vẫn giữ lại, hiện NULL. Kết quả phải có 6 dòng.",
        },
        hint: {
          zh: "条件写在 WHERE 里会把 NULL 的行筛掉。试试写进 ON：<code>ON o.customer_id = c.id AND o.category = …</code>",
          en: "In WHERE, the condition throws away the NULL rows. Try it in ON: <code>ON o.customer_id = c.id AND o.category = …</code>",
          vi: "Đặt điều kiện ở WHERE sẽ loại mất các dòng NULL. Thử đặt trong ON: <code>ON o.customer_id = c.id AND o.category = …</code>",
        },
        solution: "SELECT c.name AS customer, o.product\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id\n AND o.category = 'Furniture';",
        steps: {
          zh: ["<b>ON</b> 决定“怎样才算配上”；<b>WHERE</b> 在配完之后“删掉哪些行”。", "条件写在 ON 里：不是家具的订单配不上，但客户仍然保留，补 NULL。", "条件写在 WHERE 里：Liu Yang 和 Zhao Lei 的 category 是 NULL，不等于 'Furniture'，整行被删，只剩 4 行。", "记住：LEFT JOIN 时，<b>右表</b>的条件一般写在 ON 里。"],
          en: ["<b>ON</b> decides what counts as a match; <b>WHERE</b> decides which rows to delete afterwards.", "In ON: non-furniture orders don't match, but the customer stays, filled with NULL.", "In WHERE: for Liu Yang and Zhao Lei the category is NULL, not 'Furniture', so their rows are deleted and only 4 remain.", "Rule of thumb: with LEFT JOIN, conditions on the <b>right</b> table go in ON."],
          vi: ["<b>ON</b> quyết định “thế nào là khớp”; <b>WHERE</b> quyết định “xóa dòng nào” sau khi ghép.", "Đặt trong ON: đơn không phải nội thất thì không khớp, nhưng khách vẫn được giữ, điền NULL.", "Đặt trong WHERE: category của Liu Yang và Zhao Lei là NULL, khác 'Furniture', cả dòng bị xóa, chỉ còn 4 dòng.", "Ghi nhớ: với LEFT JOIN, điều kiện của bảng <b>phải</b> thường đặt trong ON."],
        },
      },
      {
        group: G.left, stars: 3,
        title: { zh: "🐞 找错 · 0 单的客户消失了", en: "🐞 Find the bug · The zeros disappeared", vi: "🐞 Tìm lỗi · Khách 0 đơn biến mất" },
        prompt: {
          zh: "下面的 SQL 想统计<b>每位</b>客户有几笔<b>已完成</b>的订单，没有的显示 0。应该有 6 行，但只查出 4 行。改正它。",
          en: "This SQL should count each customer's <b>completed</b> orders, showing 0 where there are none. It should return 6 rows but returns only 4. Fix it.",
          vi: "Đoạn SQL này muốn đếm số đơn <b>đã hoàn thành</b> của <b>mỗi</b> khách, không có thì hiện 0. Đáng lẽ phải có 6 dòng nhưng chỉ ra 4. Hãy sửa lại.",
        },
        starter: "SELECT c.name AS customer, COUNT(o.id) AS completed\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'completed'\nGROUP BY c.id, c.name;",
        hint: {
          zh: "和上一题是同一个道理：右表的条件应该放在哪里？",
          en: "Same idea as the previous question: where should a condition on the right table go?",
          vi: "Cùng ý với câu trước: điều kiện của bảng phải nên đặt ở đâu?",
        },
        solution: "SELECT c.name AS customer, COUNT(o.id) AS completed\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id\n AND o.status = 'completed'\nGROUP BY c.id, c.name;",
        steps: {
          zh: ["WHERE 要求 <code>o.status = 'completed'</code>，没配上的客户 status 是 NULL，于是被删掉——LEFT JOIN 变得和 INNER JOIN 一样。", "把条件移到 ON 里，客户就都留下来了。", "结果：Li Wei 3、Wang Fang 3、Zhang Min 1、Chen Jie 1、Liu Yang 0、Zhao Lei 0。", "写成 <code>OR o.status IS NULL</code> 也不对：Liu Yang 有订单、只是没完成，还是会消失。"],
          en: ["WHERE demands <code>o.status = 'completed'</code>; unmatched customers have a NULL status and are deleted — the LEFT JOIN now behaves like an INNER JOIN.", "Move the condition into ON and everyone stays.", "Result: Li Wei 3, Wang Fang 3, Zhang Min 1, Chen Jie 1, Liu Yang 0, Zhao Lei 0.", "Adding <code>OR o.status IS NULL</code> doesn't work either: Liu Yang has orders, just none completed, and would still vanish."],
          vi: ["WHERE đòi <code>o.status = 'completed'</code>; khách không khớp có status là NULL nên bị xóa — LEFT JOIN trở thành như INNER JOIN.", "Chuyển điều kiện vào ON thì mọi khách đều được giữ.", "Kết quả: Li Wei 3, Wang Fang 3, Zhang Min 1, Chen Jie 1, Liu Yang 0, Zhao Lei 0.", "Thêm <code>OR o.status IS NULL</code> cũng không đúng: Liu Yang có đơn nhưng chưa đơn nào hoàn thành, vẫn bị mất."],
        },
      },
    ],
  };

  // ================================================================ page 2
  const hard = {
    id: "join-drill-2",
    drill: true,
    title: { zh: "JOIN 专项（二）：从中等到困难", en: "JOIN drills 2: medium to hard", vi: "Luyện JOIN 2: từ vừa đến khó" },
    summary: {
      zh: "12 道进阶题：自连接、三表以上连接、重复计数的陷阱，最后在真实数据库里一次连 5 张表。",
      en: "12 tougher exercises: self-joins, three or more tables, the double-counting trap, and finally five tables at once in a real database.",
      vi: "12 bài nâng cao: tự nối, nối từ ba bảng trở lên, bẫy đếm trùng, và cuối cùng nối 5 bảng trong cơ sở dữ liệu thực.",
    },
    sections: [
      {
        h: { zh: "做题前先看 3 个新技巧", en: "Three techniques you'll need", vi: "3 kỹ thuật cần biết trước" },
        html: {
          zh: cheat(["", "技巧", "写法"], [
            ["1", "<b>连好几张表</b>：一个 JOIN 接一个 JOIN，每个都有自己的 ON", "<code>FROM a JOIN b ON … JOIN c ON …</code>"],
            ["2", "<b>只数不重复的</b>：JOIN 之后同一个人可能出现好几行", "<code>COUNT(DISTINCT c.id)</code>"],
            ["3", "<b>两边都保留</b>：左右两张表没配上的都留下", "<code>a FULL OUTER JOIN b ON …</code>"],
          ]),
          en: cheat(["", "Technique", "Syntax"], [
            ["1", "<b>Joining several tables</b>: one JOIN after another, each with its own ON", "<code>FROM a JOIN b ON … JOIN c ON …</code>"],
            ["2", "<b>Counting distinct things</b>: after a JOIN the same person can fill several rows", "<code>COUNT(DISTINCT c.id)</code>"],
            ["3", "<b>Keeping both sides</b>: unmatched rows of both tables stay", "<code>a FULL OUTER JOIN b ON …</code>"],
          ]),
          vi: cheat(["", "Kỹ thuật", "Cú pháp"], [
            ["1", "<b>Nối nhiều bảng</b>: hết JOIN này đến JOIN khác, mỗi cái có ON riêng", "<code>FROM a JOIN b ON … JOIN c ON …</code>"],
            ["2", "<b>Chỉ đếm cái không trùng</b>: sau JOIN, một người có thể chiếm nhiều dòng", "<code>COUNT(DISTINCT c.id)</code>"],
            ["3", "<b>Giữ cả hai phía</b>: dòng không khớp của cả hai bảng đều ở lại", "<code>a FULL OUTER JOIN b ON …</code>"],
          ]),
        },
        figure: "images/join_distinct.svg",
        caption: {
          zh: "<b>图解：</b>“有多少位客户下过单？”JOIN 后 Li Wei 有 3 笔订单就占 3 行，所以 <code>COUNT(*)</code> 数出 12（订单数），<code>COUNT(DISTINCT c.id)</code> 才是 5 位客户。",
          en: "<b>Diagram:</b> “How many customers have ordered?” After the JOIN, Li Wei's 3 orders fill 3 rows, so <code>COUNT(*)</code> gives 12 (orders) while <code>COUNT(DISTINCT c.id)</code> gives the 5 customers.",
          vi: "<b>Minh họa:</b> “Có bao nhiêu khách đã đặt hàng?” Sau JOIN, Li Wei có 3 đơn nên chiếm 3 dòng; <code>COUNT(*)</code> ra 12 (số đơn), còn <code>COUNT(DISTINCT c.id)</code> mới ra 5 khách.",
        },
      },
      {
        example: {
          note: { zh: "自己运行看看两种 COUNT 的区别：", en: "Run it to compare the two counts:", vi: "Chạy thử để thấy hai cách đếm khác nhau:" },
          sql: "SELECT COUNT(*) AS row_count,\n       COUNT(DISTINCT c.id) AS customers\nFROM customers c\nJOIN orders o ON o.customer_id = c.id;",
        },
        callout: {
          zh: "<b>💡 卡住了怎么办</b>不要一次写完。先写 <code>SELECT *</code> 加第一个 JOIN，点运行看看；对了再加下一个 JOIN。全部连好之后，再写 GROUP BY。",
          en: "<b>💡 If you get stuck</b>Don't write it all at once. Start with <code>SELECT *</code> and the first JOIN, press Run and look; then add the next JOIN. Write GROUP BY only once all the joins are right.",
          vi: "<b>💡 Nếu bị vướng</b>Đừng viết hết một lần. Bắt đầu bằng <code>SELECT *</code> và JOIN đầu tiên, bấm Chạy để xem; đúng rồi mới thêm JOIN tiếp theo. Nối xong hết mới viết GROUP BY.",
        },
      },
    ],
    exercises: [
      {
        group: G.self, stars: 2,
        title: { zh: "每位经理带几个人", en: "How many people each manager leads", vi: "Mỗi quản lý dẫn dắt bao nhiêu người" },
        prompt: {
          zh: "用 <code>manager_id</code> 统计每位经理直接带几个人，显示经理名字 <code>manager</code> 和人数 <code>team_size</code>，人多的在前。没有带人的员工不用显示。",
          en: "Use <code>manager_id</code> to count how many people report directly to each manager. Show <code>manager</code> and <code>team_size</code>, largest team first. Employees who manage nobody need not appear.",
          vi: "Dùng <code>manager_id</code> để đếm số người báo cáo trực tiếp cho mỗi quản lý. Hiển thị <code>manager</code> và <code>team_size</code>, nhóm đông nhất trước. Người không quản lý ai thì không cần hiển thị.",
        },
        hint: {
          zh: "<code>employees e JOIN employees m ON e.manager_id = m.id</code>，按 <b>m</b> 分组。",
          en: "<code>employees e JOIN employees m ON e.manager_id = m.id</code>, grouped by <b>m</b>.",
          vi: "<code>employees e JOIN employees m ON e.manager_id = m.id</code>, nhóm theo <b>m</b>.",
        },
        solution: "SELECT m.name AS manager, COUNT(*) AS team_size\nFROM employees e\nJOIN employees m ON e.manager_id = m.id\nGROUP BY m.id, m.name\nORDER BY team_size DESC;",
        ordered: true,
        steps: {
          zh: ["同一张表用两次：<code>e</code> 是员工，<code>m</code> 是员工的经理。", "连接后每一行是“一个员工 + 他们的经理”，共 6 行。", "按经理分组计数：Alice 3（Bob、Carol、Jack）、Henry 2、David 1。"],
          en: ["The same table is used twice: <code>e</code> is the employee, <code>m</code> is that employee's manager.", "After the join each row is “one employee + their manager” — 6 rows.", "Group by manager and count: Alice 3 (Bob, Carol, Jack), Henry 2, David 1."],
          vi: ["Dùng cùng một bảng hai lần: <code>e</code> là nhân viên, <code>m</code> là quản lý của người đó.", "Sau khi nối, mỗi dòng là “một nhân viên + quản lý của họ”, có 6 dòng.", "Nhóm theo quản lý rồi đếm: Alice 3 (Bob, Carol, Jack), Henry 2, David 1."],
        },
      },
      {
        group: G.self, stars: 2,
        title: { zh: "同部门的两两组合", en: "Pairs of colleagues", vi: "Các cặp đồng nghiệp" },
        prompt: {
          zh: "列出<b>同一个部门</b>里所有的两人组合：<code>person1</code> 和 <code>person2</code>。每一对只出现一次，<code>id</code> 小的人放在 <code>person1</code>。",
          en: "List every pair of people in the <b>same department</b> as <code>person1</code> and <code>person2</code>. Each pair appears once, with the smaller <code>id</code> as <code>person1</code>.",
          vi: "Liệt kê mọi cặp hai người <b>cùng phòng ban</b>: <code>person1</code> và <code>person2</code>. Mỗi cặp chỉ xuất hiện một lần, người có <code>id</code> nhỏ hơn là <code>person1</code>.",
        },
        hint: {
          zh: "ON 里可以写两个条件：部门相同，<b>并且</b> <code>a.id &lt; b.id</code>。",
          en: "ON can hold two conditions: same department <b>and</b> <code>a.id &lt; b.id</code>.",
          vi: "ON có thể có hai điều kiện: cùng phòng ban <b>và</b> <code>a.id &lt; b.id</code>.",
        },
        solution: "SELECT a.name AS person1, b.name AS person2\nFROM employees a\nJOIN employees b\n  ON a.dept_id = b.dept_id\n AND a.id < b.id;",
        steps: {
          zh: ["只写部门相同，每个人会和自己配对，而且 Alice–Bob 和 Bob–Alice 会各出现一次，共 23 行。", "用 <code>a.id &lt; b.id</code> 同时解决两个问题：不和自己配，每对只留一种顺序。", "结果 7 对：Engineering 3 对、Marketing 1 对、Sales 3 对。", "JOIN 的条件不一定是等号，也可以是 <code>&lt;</code>、<code>&gt;</code>。"],
          en: ["With “same department” alone, people pair with themselves, and Alice–Bob also appears as Bob–Alice: 23 rows.", "<code>a.id &lt; b.id</code> fixes both: no self-pairs, and only one order per pair.", "7 pairs: 3 in Engineering, 1 in Marketing, 3 in Sales.", "A join condition doesn't have to be an equals sign — <code>&lt;</code> and <code>&gt;</code> work too."],
          vi: ["Nếu chỉ ghi “cùng phòng ban”, mỗi người sẽ ghép với chính mình, và Alice–Bob còn lặp lại thành Bob–Alice: 23 dòng.", "<code>a.id &lt; b.id</code> giải quyết cả hai: không ghép với chính mình, mỗi cặp chỉ một thứ tự.", "Kết quả 7 cặp: Engineering 3, Marketing 1, Sales 3.", "Điều kiện JOIN không nhất thiết là dấu bằng, có thể là <code>&lt;</code> hay <code>&gt;</code>."],
        },
      },
      {
        group: G.self, stars: 3,
        title: { zh: "工资和经理差不多的人", en: "Paid almost as much as the manager", vi: "Lương gần bằng quản lý" },
        prompt: {
          zh: "找出工资比自己的经理<b>少不到 10000</b> 的员工，显示 <code>employee</code>、<code>manager</code>、差距 <code>gap</code>（经理工资 − 员工工资），差距小的在前。",
          en: "Find employees who earn <b>less than 10000 below</b> their manager. Show <code>employee</code>, <code>manager</code> and <code>gap</code> (manager's salary − employee's salary), smallest gap first.",
          vi: "Tìm nhân viên có lương <b>kém quản lý chưa đến 10000</b>. Hiển thị <code>employee</code>, <code>manager</code> và <code>gap</code> (lương quản lý − lương nhân viên), chênh lệch nhỏ nhất trước.",
        },
        hint: {
          zh: "自连接以后，<code>m.salary - e.salary</code> 就是差距，SELECT 和 WHERE 都能用。注意是“小于” 10000。",
          en: "After the self-join, <code>m.salary - e.salary</code> is the gap; use it in both SELECT and WHERE. Strictly less than 10000.",
          vi: "Sau khi tự nối, <code>m.salary - e.salary</code> là chênh lệch; dùng trong cả SELECT và WHERE. Lưu ý là nhỏ hơn hẳn 10000.",
        },
        solution: "SELECT e.name AS employee,\n       m.name AS manager,\n       m.salary - e.salary AS gap\nFROM employees e\nJOIN employees m ON e.manager_id = m.id\nWHERE m.salary - e.salary < 10000\nORDER BY gap;",
        ordered: true,
        steps: {
          zh: ["自连接把员工和经理的工资放到同一行，才能相减。", "Bob 正好差 10000，不满足“小于 10000”，不算。", "结果：Emma 5000、Carol 7000、Grace 9500。"],
          en: ["The self-join puts both salaries on one row so you can subtract them.", "Bob's gap is exactly 10000, which is not “less than 10000”, so Bob is out.", "Result: Emma 5000, Carol 7000, Grace 9500."],
          vi: ["Tự nối đưa lương nhân viên và quản lý về cùng một dòng để trừ được.", "Bob kém đúng 10000, không thỏa “nhỏ hơn 10000” nên bị loại.", "Kết quả: Emma 5000, Carol 7000, Grace 9500."],
        },
      },
      {
        group: G.multi, stars: 2,
        title: { zh: "一张完整的员工名单", en: "The complete staff list", vi: "Danh sách nhân viên đầy đủ" },
        prompt: {
          zh: "列出<b>全部 10 位</b>员工：<code>employee</code>、部门名 <code>dept</code>、经理名字 <code>manager</code>。没有部门或没有经理的，那一列显示 NULL。",
          en: "List <b>all 10</b> employees: <code>employee</code>, department name <code>dept</code>, manager's name <code>manager</code>. Show NULL where there's no department or no manager.",
          vi: "Liệt kê <b>cả 10</b> nhân viên: <code>employee</code>, tên phòng <code>dept</code>, tên quản lý <code>manager</code>. Không có phòng ban hoặc không có quản lý thì cột đó là NULL.",
        },
        hint: {
          zh: "从 employees 出发，接两个 LEFT JOIN：一个连 departments，一个连 employees（别名 m）。",
          en: "Start from employees and chain two LEFT JOINs: one to departments, one to employees again (alias m).",
          vi: "Bắt đầu từ employees, nối hai LEFT JOIN: một tới departments, một tới employees lần nữa (bí danh m).",
        },
        solution: "SELECT e.name AS employee,\n       d.name AS dept,\n       m.name AS manager\nFROM employees e\nLEFT JOIN departments d ON e.dept_id = d.id\nLEFT JOIN employees m ON e.manager_id = m.id;",
        steps: {
          zh: ["要显示的列来自三张表：员工、部门、（当作经理的）员工。", "两个 JOIN 都从 e 出发，各有自己的 ON。", "两个都要用 LEFT JOIN：第一个换成 JOIN 会丢掉 Jack，第二个换成 JOIN 会丢掉没有经理的 4 个人。"],
          en: ["The columns come from three tables: employees, departments, and employees again as managers.", "Both joins start from e, each with its own ON.", "Both must be LEFT JOINs: a plain JOIN for the first loses Jack; for the second it loses the 4 people without a manager."],
          vi: ["Các cột đến từ ba bảng: nhân viên, phòng ban, và nhân viên (đóng vai quản lý).", "Cả hai JOIN đều xuất phát từ e, mỗi cái có ON riêng.", "Cả hai phải là LEFT JOIN: cái đầu đổi thành JOIN sẽ mất Jack, cái sau đổi thành JOIN sẽ mất 4 người không có quản lý."],
        },
      },
      {
        group: G.multi, stars: 2,
        title: { zh: "客户所在城市有哪些部门", en: "Departments in each customer's city", vi: "Phòng ban ở thành phố của khách" },
        prompt: {
          zh: "公司想让本地部门去拜访客户。列出<b>所有</b>客户 <code>customer</code>、<code>city</code>，以及设在同一个城市的部门 <code>dept</code>。城市里没有部门的客户也要保留，显示 NULL。",
          en: "Local departments will visit customers. List <b>all</b> customers as <code>customer</code>, their <code>city</code>, and each department <code>dept</code> located in the same city. Keep customers whose city has no department, with NULL.",
          vi: "Phòng ban địa phương sẽ đi thăm khách. Liệt kê <b>tất cả</b> khách hàng là <code>customer</code>, <code>city</code>, và phòng ban <code>dept</code> đặt cùng thành phố. Khách ở thành phố không có phòng ban vẫn giữ, hiện NULL.",
        },
        hint: {
          zh: "这两张表没有外键。想一想：哪两列的<b>意思</b>是一样的？（城市和城市）",
          en: "There's no foreign key between these tables. Which two columns <b>mean</b> the same thing? (city and city)",
          vi: "Hai bảng này không có khóa ngoại. Hai cột nào có cùng <b>ý nghĩa</b>? (thành phố với thành phố)",
        },
        solution: "SELECT c.name AS customer, c.city, d.name AS dept\nFROM customers c\nLEFT JOIN departments d ON d.location = c.city;",
        steps: {
          zh: ["JOIN 不一定要用 id，只要两列意思相同就能连：<code>d.location = c.city</code>。", "上海和北京各有 2 个部门，所以那里的每位客户都变成 2 行。", "Liu Yang 在 Hangzhou，没有部门，保留 1 行 NULL。", "6 位客户变成了 10 行。这就是下面两题的陷阱：<b>JOIN 会让行变多</b>。"],
          en: ["A JOIN doesn't need ids; any two columns with the same meaning will do: <code>d.location = c.city</code>.", "Shanghai and Beijing have 2 departments each, so every customer there becomes 2 rows.", "Liu Yang is in Hangzhou, which has no department: 1 row with NULL.", "6 customers turned into 10 rows. That's the trap in the next two questions: <b>a JOIN can multiply rows</b>."],
          vi: ["JOIN không nhất thiết phải dùng id, hai cột cùng ý nghĩa là nối được: <code>d.location = c.city</code>.", "Thượng Hải và Bắc Kinh mỗi nơi có 2 phòng ban nên mỗi khách ở đó thành 2 dòng.", "Liu Yang ở Hangzhou, không có phòng ban: giữ 1 dòng NULL.", "6 khách hàng thành 10 dòng. Đó là bẫy của hai câu tiếp theo: <b>JOIN có thể làm số dòng tăng lên</b>."],
        },
      },
      {
        group: G.multi, stars: 3,
        title: { zh: "每个城市的客户和订单", en: "Customers and orders per city", vi: "Khách hàng và đơn hàng theo thành phố" },
        prompt: {
          zh: "按城市统计：<code>city</code>、客户数 <code>customers</code>、订单数 <code>orders</code>。没下过单的客户<b>也算</b>客户。按订单数从多到少；一样多的按城市字母顺序。",
          en: "For each <code>city</code>, show the number of customers <code>customers</code> and the number of orders <code>orders</code>. Customers without orders <b>still count</b> as customers. Most orders first; for ties, city alphabetically.",
          vi: "Với mỗi <code>city</code>, hiển thị số khách <code>customers</code> và số đơn <code>orders</code>. Khách chưa đặt hàng <b>vẫn tính</b> là khách. Nhiều đơn nhất trước; bằng nhau thì theo thành phố theo chữ cái.",
        },
        hint: {
          zh: "一个客户有几笔订单就占几行，所以数客户要用 <code>COUNT(DISTINCT c.id)</code>，数订单用 <code>COUNT(o.id)</code>。",
          en: "A customer takes up one row per order, so count customers with <code>COUNT(DISTINCT c.id)</code> and orders with <code>COUNT(o.id)</code>.",
          vi: "Khách có mấy đơn thì chiếm mấy dòng, nên đếm khách bằng <code>COUNT(DISTINCT c.id)</code>, đếm đơn bằng <code>COUNT(o.id)</code>.",
        },
        solution: "SELECT c.city,\n       COUNT(DISTINCT c.id) AS customers,\n       COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.city\nORDER BY orders DESC, c.city;",
        ordered: true,
        steps: {
          zh: ["LEFT JOIN 保留 Zhao Lei，所以北京有 2 位客户。", "上海连接后有 5 行，但只有 2 位客户；不写 DISTINCT 会得到 5。", "结果：Shanghai 2 / 5，Beijing 2 / 3，Hangzhou 1 / 2，Shenzhen 1 / 2。"],
          en: ["LEFT JOIN keeps Zhao Lei, so Beijing has 2 customers.", "Shanghai has 5 rows after the join but only 2 customers; without DISTINCT you'd get 5.", "Result: Shanghai 2 / 5, Beijing 2 / 3, Hangzhou 1 / 2, Shenzhen 1 / 2."],
          vi: ["LEFT JOIN giữ Zhao Lei nên Bắc Kinh có 2 khách.", "Thượng Hải có 5 dòng sau khi nối nhưng chỉ có 2 khách; không có DISTINCT sẽ ra 5.", "Kết quả: Shanghai 2 / 5, Beijing 2 / 3, Hangzhou 1 / 2, Shenzhen 1 / 2."],
        },
      },
      {
        group: G.multi, stars: 3,
        title: { zh: "🐞 找错 · 人数突然变多了", en: "🐞 Find the bug · Too many people", vi: "🐞 Tìm lỗi · Số người tăng vọt" },
        prompt: {
          zh: "下面的 SQL 想显示<b>每个部门</b>的员工数 <code>staff</code>，和同城的客户数 <code>local_customers</code>。可是 Engineering 明明只有 3 名员工、2 位同城客户，它却显示 6 和 6。找出原因并改正。",
          en: "This SQL should show, for <b>every department</b>, its number of employees <code>staff</code> and the number of customers in the same city <code>local_customers</code>. Engineering has 3 employees and 2 local customers, yet it shows 6 and 6. Find out why and fix it.",
          vi: "Đoạn SQL này muốn hiển thị, cho <b>mỗi phòng ban</b>, số nhân viên <code>staff</code> và số khách cùng thành phố <code>local_customers</code>. Engineering chỉ có 3 nhân viên và 2 khách cùng thành phố, nhưng lại hiện 6 và 6. Hãy tìm nguyên nhân và sửa.",
        },
        starter: "SELECT d.name AS dept,\n       COUNT(e.id) AS staff,\n       COUNT(c.id) AS local_customers\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nLEFT JOIN customers c ON c.city = d.location\nGROUP BY d.id, d.name;",
        hint: {
          zh: "3 名员工 × 2 位客户 = 6 行。JOIN 没有错，错在计数时重复数了同一个人。",
          en: "3 employees × 2 customers = 6 rows. The joins are fine; the counting counts the same person more than once.",
          vi: "3 nhân viên × 2 khách = 6 dòng. JOIN không sai; sai ở chỗ đếm trùng cùng một người.",
        },
        solution: "SELECT d.name AS dept,\n       COUNT(DISTINCT e.id) AS staff,\n       COUNT(DISTINCT c.id) AS local_customers\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nLEFT JOIN customers c ON c.city = d.location\nGROUP BY d.id, d.name;",
        steps: {
          zh: ["员工和客户互相没有关系，连到同一个部门后会“两两相乘”：3 × 2 = 6 行。", "每位员工重复 2 次，每位客户重复 3 次，所以两个数字都不对。", "两个 COUNT 都加上 <code>DISTINCT</code>，只数不同的 id。", "结果：Engineering 3 / 2，Marketing 2 / 2，Sales 3 / 1，HR 1 / 2，Legal 0 / 2。", "⚠️ SUM 没有这么好修：<code>SUM(DISTINCT salary)</code> 会把工资相同的人合并。那种情况要先分别汇总再连接，后面学了子查询和 CTE 就会写。"],
          en: ["Employees and customers are unrelated, so joining both to one department multiplies them: 3 × 2 = 6 rows.", "Each employee appears twice and each customer three times, so both numbers are wrong.", "Add <code>DISTINCT</code> to both COUNTs to count different ids only.", "Result: Engineering 3 / 2, Marketing 2 / 2, Sales 3 / 1, HR 1 / 2, Legal 0 / 2.", "⚠️ SUM isn't so easy to repair: <code>SUM(DISTINCT salary)</code> would merge people with equal salaries. There you total each table first and join afterwards — you'll learn how with subqueries and CTEs."],
          vi: ["Nhân viên và khách hàng không liên quan nhau, nên khi cùng nối vào một phòng ban sẽ “nhân” lên: 3 × 2 = 6 dòng.", "Mỗi nhân viên lặp 2 lần, mỗi khách lặp 3 lần, nên cả hai số đều sai.", "Thêm <code>DISTINCT</code> vào cả hai COUNT để chỉ đếm id khác nhau.", "Kết quả: Engineering 3 / 2, Marketing 2 / 2, Sales 3 / 1, HR 1 / 2, Legal 0 / 2.", "⚠️ SUM không dễ sửa như vậy: <code>SUM(DISTINCT salary)</code> sẽ gộp những người lương bằng nhau. Khi đó phải tính tổng từng bảng trước rồi mới nối — bạn sẽ học ở bài truy vấn con và CTE."],
        },
      },
      {
        group: G.multi, stars: 3,
        title: { zh: "两边落单的都找出来", en: "Unmatched on either side", vi: "Không khớp ở cả hai phía" },
        prompt: {
          zh: "一次查出<b>没有部门的员工</b>和<b>没有员工的部门</b>：显示 <code>employee</code> 和 <code>dept</code> 两列，缺的那一边是 NULL。",
          en: "In one query, find <b>employees without a department</b> and <b>departments without employees</b>. Show <code>employee</code> and <code>dept</code>, with NULL on the missing side.",
          vi: "Trong một truy vấn, tìm <b>nhân viên không có phòng ban</b> và <b>phòng ban không có nhân viên</b>. Hiển thị <code>employee</code> và <code>dept</code>, phía thiếu là NULL.",
        },
        hint: {
          zh: "<code>FULL OUTER JOIN</code> 两边都保留，然后 <code>WHERE e.id IS NULL OR d.id IS NULL</code>。",
          en: "<code>FULL OUTER JOIN</code> keeps both sides; then <code>WHERE e.id IS NULL OR d.id IS NULL</code>.",
          vi: "<code>FULL OUTER JOIN</code> giữ cả hai phía; rồi <code>WHERE e.id IS NULL OR d.id IS NULL</code>.",
        },
        solution: "SELECT e.name AS employee, d.name AS dept\nFROM employees e\nFULL OUTER JOIN departments d ON e.dept_id = d.id\nWHERE e.id IS NULL OR d.id IS NULL;",
        steps: {
          zh: ["FULL OUTER JOIN 一共 11 行：9 行配上的，加上 Jack 和 Legal。", "WHERE 只留下有一边是空的行。", "结果 2 行：Jack / NULL，NULL / Legal。", "MySQL 没有 FULL OUTER JOIN，要用 LEFT JOIN 加 UNION 来代替（后面的“集合运算”会学到 UNION）。"],
          en: ["FULL OUTER JOIN gives 11 rows: 9 matches plus Jack and Legal.", "WHERE keeps only rows with one side empty.", "Result, 2 rows: Jack / NULL and NULL / Legal.", "MySQL has no FULL OUTER JOIN; there you combine LEFT JOINs with UNION (covered later, in the set-operations lesson)."],
          vi: ["FULL OUTER JOIN cho 11 dòng: 9 dòng khớp, thêm Jack và Legal.", "WHERE chỉ giữ dòng có một phía trống.", "Kết quả 2 dòng: Jack / NULL và NULL / Legal.", "MySQL không có FULL OUTER JOIN; phải dùng LEFT JOIN kết hợp UNION (sẽ học UNION ở bài phép toán tập hợp)."],
        },
      },
      {
        group: G.multi, stars: 3,
        title: { zh: "买过同一种商品的客户", en: "Customers who bought the same product", vi: "Khách hàng mua cùng một sản phẩm" },
        prompt: {
          zh: "找出买过<b>同一种商品</b>的两位不同客户：<code>product</code>、<code>customer1</code>、<code>customer2</code>。每一对只出现一次，客户 <code>id</code> 小的放在 <code>customer1</code>。",
          en: "Find pairs of different customers who ordered the <b>same product</b>: <code>product</code>, <code>customer1</code>, <code>customer2</code>. Each pair appears once, with the smaller customer <code>id</code> as <code>customer1</code>.",
          vi: "Tìm các cặp khách hàng khác nhau đã đặt <b>cùng một sản phẩm</b>: <code>product</code>, <code>customer1</code>, <code>customer2</code>. Mỗi cặp chỉ xuất hiện một lần, khách có <code>id</code> nhỏ hơn là <code>customer1</code>.",
        },
        hint: {
          zh: "分两步：① orders 自连接：商品相同，并且 <code>o1.customer_id &lt; o2.customer_id</code>；② 再连两次 customers，分别拿到两个人的名字。",
          en: "Two stages: ① self-join orders on the same product and <code>o1.customer_id &lt; o2.customer_id</code>; ② join customers twice to get each person's name.",
          vi: "Hai bước: ① tự nối orders: cùng sản phẩm và <code>o1.customer_id &lt; o2.customer_id</code>; ② nối customers hai lần để lấy tên từng người.",
        },
        solution: "SELECT o1.product,\n       c1.name AS customer1,\n       c2.name AS customer2\nFROM orders o1\nJOIN orders o2\n  ON o1.product = o2.product\n AND o1.customer_id < o2.customer_id\nJOIN customers c1 ON o1.customer_id = c1.id\nJOIN customers c2 ON o2.customer_id = c2.id;",
        steps: {
          zh: ["o1 和 o2 是两笔商品相同的订单；<code>&lt;</code> 保证是两个不同的人，而且每对只出现一次。", "这时只有两个 customer_id，还没有名字。", "customers 要连<b>两次</b>：c1 对应第一个人，c2 对应第二个人。", "结果：Coffee Beans 是 Wang Fang 和 Liu Yang；Desk Chair 是 Wang Fang 和 Zhang Min。"],
          en: ["o1 and o2 are two orders for the same product; <code>&lt;</code> guarantees two different people and one row per pair.", "At this point you have two customer_ids but no names.", "Join customers <b>twice</b>: c1 for the first person, c2 for the second.", "Result: Coffee Beans — Wang Fang and Liu Yang; Desk Chair — Wang Fang and Zhang Min."],
          vi: ["o1 và o2 là hai đơn cùng sản phẩm; <code>&lt;</code> đảm bảo là hai người khác nhau và mỗi cặp chỉ một dòng.", "Lúc này mới có hai customer_id, chưa có tên.", "Phải nối customers <b>hai lần</b>: c1 cho người thứ nhất, c2 cho người thứ hai.", "Kết quả: Coffee Beans — Wang Fang và Liu Yang; Desk Chair — Wang Fang và Zhang Min."],
        },
      },
      {
        group: G.real, stars: 2, db: "chinook",
        title: { zh: "3 张表 · Queen 的专辑", en: "3 tables · Queen's albums", vi: "3 bảng · Các album của Queen" },
        prompt: {
          zh: "从这题开始换成真实的音乐商店数据库（点「表结构」可以看所有表）。查出歌手 <code>'Queen'</code> 每张专辑的名字 <code>album</code> 和歌曲数 <code>tracks</code>。",
          en: "From here on you use the real music-store database (tap “Tables” to see its structure). For the artist <code>'Queen'</code>, show each album's title <code>album</code> and its number of tracks <code>tracks</code>.",
          vi: "Từ câu này dùng cơ sở dữ liệu thực của cửa hàng nhạc (chạm “Cấu trúc bảng” để xem). Với nghệ sĩ <code>'Queen'</code>, hiển thị tên từng album <code>album</code> và số bài hát <code>tracks</code>.",
        },
        hint: {
          zh: "路线：Artist → Album（<code>ArtistId</code>）→ Track（<code>AlbumId</code>）。",
          en: "The route: Artist → Album (<code>ArtistId</code>) → Track (<code>AlbumId</code>).",
          vi: "Đường đi: Artist → Album (<code>ArtistId</code>) → Track (<code>AlbumId</code>).",
        },
        solution: "SELECT al.Title AS album, COUNT(*) AS tracks\nFROM Artist ar\nJOIN Album al ON al.ArtistId = ar.ArtistId\nJOIN Track t ON t.AlbumId = al.AlbumId\nWHERE ar.Name = 'Queen'\nGROUP BY al.AlbumId, al.Title;",
        steps: {
          zh: ["歌手名在 Artist，歌曲在 Track，它们不直接相连，要经过中间的 Album。", "像走路一样一段一段连：Artist → Album → Track。", "结果 3 张专辑：Greatest Hits I 17 首、Greatest Hits II 17 首、News Of The World 11 首。"],
          en: ["The artist's name is in Artist and the songs are in Track; they connect only through Album.", "Follow the route one leg at a time: Artist → Album → Track.", "3 albums: Greatest Hits I 17, Greatest Hits II 17, News Of The World 11."],
          vi: ["Tên nghệ sĩ ở Artist, bài hát ở Track; hai bảng không nối trực tiếp mà phải qua Album.", "Nối từng chặng như đi đường: Artist → Album → Track.", "Kết quả 3 album: Greatest Hits I 17 bài, Greatest Hits II 17, News Of The World 11."],
        },
      },
      {
        group: G.real, stars: 3, db: "chinook",
        title: { zh: "一首都没卖出去的流派", en: "The genre that never sold", vi: "Thể loại chưa bán được bài nào" },
        prompt: {
          zh: "找出<b>一首歌都没卖出去过</b>的音乐流派，只显示流派名 <code>genre</code>。卖出记录在 <code>InvoiceLine</code> 表里。",
          en: "Find the music genres from which <b>not a single track was ever sold</b>. Show only the genre name <code>genre</code>. Sales are in the <code>InvoiceLine</code> table.",
          vi: "Tìm thể loại nhạc <b>chưa từng bán được bài nào</b>. Chỉ hiển thị tên thể loại <code>genre</code>. Dữ liệu bán hàng nằm ở bảng <code>InvoiceLine</code>.",
        },
        hint: {
          zh: "Genre → Track → InvoiceLine，都用 LEFT JOIN。按流派分组，再用 <code>HAVING COUNT(il.InvoiceLineId) = 0</code>。",
          en: "Genre → Track → InvoiceLine, all LEFT JOINs. Group by genre, then <code>HAVING COUNT(il.InvoiceLineId) = 0</code>.",
          vi: "Genre → Track → InvoiceLine, đều dùng LEFT JOIN. Nhóm theo thể loại, rồi <code>HAVING COUNT(il.InvoiceLineId) = 0</code>.",
        },
        solution: "SELECT g.Name AS genre\nFROM Genre g\nLEFT JOIN Track t ON t.GenreId = g.GenreId\nLEFT JOIN InvoiceLine il ON il.TrackId = t.TrackId\nGROUP BY g.GenreId, g.Name\nHAVING COUNT(il.InvoiceLineId) = 0;",
        steps: {
          zh: ["LEFT JOIN 保留所有流派和所有歌曲，没卖出去的歌 il 那边是 NULL。", "如果直接写 <code>WHERE il.InvoiceLineId IS NULL</code>，找到的是“没卖出去的<b>歌</b>”，几乎每个流派都有。", "题目问的是整个流派，所以先分组，再看这一组的销售次数是不是 0。", "结果：Opera。"],
          en: ["LEFT JOIN keeps every genre and track; unsold tracks have NULL on the il side.", "<code>WHERE il.InvoiceLineId IS NULL</code> would find unsold <b>tracks</b>, and almost every genre has some.", "The question is about whole genres, so group first, then check that the group's sales count is 0.", "Result: Opera."],
          vi: ["LEFT JOIN giữ mọi thể loại và mọi bài hát; bài chưa bán được có NULL ở phía il.", "Viết thẳng <code>WHERE il.InvoiceLineId IS NULL</code> sẽ tìm ra <b>bài hát</b> chưa bán, mà gần như thể loại nào cũng có.", "Câu hỏi là về cả thể loại, nên phải nhóm trước rồi xem số lần bán của nhóm có bằng 0 không.", "Kết quả: Opera."],
        },
      },
      {
        group: G.real, stars: 3, db: "chinook",
        title: { zh: "终极挑战 · 5 张表找爵士迷", en: "Final boss · 5 tables to find the jazz fans", vi: "Thử thách cuối · 5 bảng tìm người mê jazz" },
        prompt: {
          zh: "找出买过<b>至少 4 首</b> <code>'Jazz'</code> 流派歌曲的客户：<code>FirstName</code>、<code>LastName</code>、数量 <code>tracks</code>（<code>Quantity</code> 的和）。买得多的在前；一样多的按 <code>LastName</code> 字母顺序。",
          en: "Find customers who bought <b>at least 4</b> tracks in the <code>'Jazz'</code> genre: <code>FirstName</code>, <code>LastName</code> and <code>tracks</code> (sum of <code>Quantity</code>). Most first; for ties, <code>LastName</code> alphabetically.",
          vi: "Tìm khách hàng đã mua <b>ít nhất 4</b> bài thuộc thể loại <code>'Jazz'</code>: <code>FirstName</code>, <code>LastName</code> và số lượng <code>tracks</code> (tổng <code>Quantity</code>). Nhiều nhất trước; bằng nhau thì theo <code>LastName</code> theo chữ cái.",
        },
        hint: {
          zh: "路线：Customer → Invoice（<code>CustomerId</code>）→ InvoiceLine（<code>InvoiceId</code>）→ Track（<code>TrackId</code>）→ Genre（<code>GenreId</code>）。每加一个 JOIN 就运行一次。",
          en: "The route: Customer → Invoice (<code>CustomerId</code>) → InvoiceLine (<code>InvoiceId</code>) → Track (<code>TrackId</code>) → Genre (<code>GenreId</code>). Run it after each JOIN you add.",
          vi: "Đường đi: Customer → Invoice (<code>CustomerId</code>) → InvoiceLine (<code>InvoiceId</code>) → Track (<code>TrackId</code>) → Genre (<code>GenreId</code>). Thêm mỗi JOIN thì chạy thử một lần.",
        },
        solution: "SELECT c.FirstName, c.LastName, SUM(il.Quantity) AS tracks\nFROM Customer c\nJOIN Invoice i ON i.CustomerId = c.CustomerId\nJOIN InvoiceLine il ON il.InvoiceId = i.InvoiceId\nJOIN Track t ON t.TrackId = il.TrackId\nJOIN Genre g ON g.GenreId = t.GenreId\nWHERE g.Name = 'Jazz'\nGROUP BY c.CustomerId, c.FirstName, c.LastName\nHAVING SUM(il.Quantity) >= 4\nORDER BY tracks DESC, c.LastName;",
        ordered: true,
        steps: {
          zh: ["从客户走到流派要经过 5 张表、4 个 JOIN，每个 JOIN 都是“外键 = 主键”。", "连好以后，每一行是“某位客户买的一首歌”。", "WHERE 先留下 Jazz，再按客户分组求和。", "“至少 4 首”是对汇总结果的条件，所以写在 HAVING 里。", "结果 5 人：Dominique Lefebvre 6 首，Pareek、Srivastava、Tremblay 各 5 首，Dan Miller 4 首。会做这题，JOIN 就过关了 🎉"],
          en: ["Getting from customer to genre takes 5 tables and 4 JOINs, each one “foreign key = primary key”.", "Once joined, each row is “one track bought by one customer”.", "WHERE keeps Jazz only; then group by customer and add up.", "“At least 4” is a condition on a total, so it goes in HAVING.", "5 people: Dominique Lefebvre 6; Pareek, Srivastava and Tremblay 5 each; Dan Miller 4. Solve this one and you've got JOIN 🎉"],
          vi: ["Từ khách hàng đến thể loại phải qua 5 bảng, 4 JOIN, mỗi JOIN đều là “khóa ngoại = khóa chính”.", "Nối xong, mỗi dòng là “một bài hát một khách đã mua”.", "WHERE giữ lại Jazz, rồi nhóm theo khách và tính tổng.", "“Ít nhất 4” là điều kiện trên kết quả tổng hợp nên đặt trong HAVING.", "Kết quả 5 người: Dominique Lefebvre 6 bài; Pareek, Srivastava, Tremblay mỗi người 5; Dan Miller 4. Làm được câu này là bạn đã nắm vững JOIN 🎉"],
        },
      },
    ],
  };

  const at = LESSONS.findIndex((l) => l.id === "left-join");
  LESSONS.splice(at >= 0 ? at + 1 : LESSONS.length, 0, basic, hard);
})();

if (typeof module !== "undefined") module.exports = { LESSONS };
