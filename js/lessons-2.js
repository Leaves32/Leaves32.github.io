// SQL course · lessons 6–9 · 中文 / English / Tiếng Việt
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

LESSONS.push(
  // ------------------------------------------------------------------ 6
  {
    id: "group-by",
    title: { zh: "GROUP BY 与 HAVING：分组统计", en: "GROUP BY & HAVING", vi: "GROUP BY & HAVING: thống kê theo nhóm" },
    summary: {
      zh: "按某一列把行分成若干组，每组各算一次聚合；HAVING 用来筛选组。",
      en: "Split rows into groups by a column, aggregate each group, and filter groups with HAVING.",
      vi: "Chia các dòng thành nhóm theo một cột, tổng hợp từng nhóm và lọc nhóm bằng HAVING.",
    },
    sections: [
      {
        html: {
          zh: "<p>上一课的聚合函数把整张表压成一行。加上 <code>GROUP BY</code> 后，数据库先把<b>值相同</b>的行放进同一个“桶”，然后<b>每个桶</b>各算一次聚合，结果是一桶一行。</p><ul><li>SELECT 里只能出现：分组列，或者聚合函数。</li><li><code>WHERE</code> 在分组<b>之前</b>筛选行；<code>HAVING</code> 在分组<b>之后</b>筛选组。</li></ul>",
          en: "<p>Last lesson's aggregates squeezed the whole table into one row. With <code>GROUP BY</code>, the database first puts rows with the <b>same value</b> into the same “bucket”, then aggregates <b>each bucket</b> separately — one output row per bucket.</p><ul><li>SELECT may contain only the grouping columns or aggregates.</li><li><code>WHERE</code> filters rows <b>before</b> grouping; <code>HAVING</code> filters groups <b>after</b> grouping.</li></ul>",
          vi: "<p>Bài trước, hàm tổng hợp ép cả bảng thành một dòng. Với <code>GROUP BY</code>, cơ sở dữ liệu trước tiên đưa các dòng có <b>cùng giá trị</b> vào cùng một “thùng”, rồi tổng hợp <b>từng thùng</b> riêng — mỗi thùng cho ra một dòng.</p><ul><li>SELECT chỉ được chứa cột nhóm hoặc hàm tổng hợp.</li><li><code>WHERE</code> lọc dòng <b>trước</b> khi nhóm; <code>HAVING</code> lọc nhóm <b>sau</b> khi nhóm.</li></ul>",
        },
        figure: "images/group_by.svg",
        caption: {
          zh: "<b>图解：</b>员工按部门分进三个桶，每桶算出人数和平均工资；HAVING COUNT(*) &gt;= 3 把只有 2 人的 Marketing 筛掉。",
          en: "<b>Diagram:</b> employees go into three buckets by department; each bucket gets a count and average; HAVING COUNT(*) &gt;= 3 removes Marketing, which has only 2.",
          vi: "<b>Minh họa:</b> nhân viên được chia vào ba thùng theo phòng ban; mỗi thùng tính số người và lương trung bình; HAVING COUNT(*) &gt;= 3 loại Marketing vì chỉ có 2 người.",
        },
      },
      {
        code: "SELECT dept_id, COUNT(*) AS headcount, AVG(salary) AS avg_salary\nFROM employees\nWHERE salary > 10000        -- ① 先筛行 / filter rows / lọc dòng\nGROUP BY dept_id             -- ② 分组 / group / nhóm\nHAVING COUNT(*) >= 3         -- ③ 再筛组 / filter groups / lọc nhóm\nORDER BY avg_salary DESC;    -- ④ 排序 / sort / sắp xếp",
      },
      {
        example: {
          note: { zh: "每种订单状态各有多少单：", en: "How many orders in each status:", vi: "Mỗi trạng thái có bao nhiêu đơn:" },
          sql: "SELECT status, COUNT(*) AS n\nFROM orders\nGROUP BY status\nORDER BY n DESC;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "每个部门的人数", en: "Headcount per department", vi: "Số người mỗi phòng ban" },
        prompt: {
          zh: "按 <code>dept_id</code> 统计员工人数，返回 <code>dept_id</code> 和人数两列（没有部门的 Jack 会单独成为一个 NULL 组）。",
          en: "Count employees per <code>dept_id</code>; return <code>dept_id</code> and the count (Jack, who has no department, forms his own NULL group).",
          vi: "Đếm nhân viên theo <code>dept_id</code>; trả về <code>dept_id</code> và số lượng (Jack không có phòng ban sẽ thành một nhóm NULL riêng).",
        },
        hint: { zh: "<code>GROUP BY dept_id</code> 配合 <code>COUNT(*)</code>。", en: "<code>GROUP BY dept_id</code> with <code>COUNT(*)</code>.", vi: "<code>GROUP BY dept_id</code> cùng <code>COUNT(*)</code>." },
        solution: "SELECT dept_id, COUNT(*) AS headcount\nFROM employees\nGROUP BY dept_id;",
        steps: {
          zh: ["按 dept_id 把 10 行分成 5 个桶：1、2、3、4 和 NULL。", "每个桶各数一次行数。", "结果：1→3，2→2，3→3，4→1，NULL→1。"],
          en: ["Split the 10 rows into 5 buckets by dept_id: 1, 2, 3, 4 and NULL.", "Count rows in each bucket.", "Result: 1→3, 2→2, 3→3, 4→1, NULL→1."],
          vi: ["Chia 10 dòng thành 5 thùng theo dept_id: 1, 2, 3, 4 và NULL.", "Đếm số dòng trong mỗi thùng.", "Kết quả: 1→3, 2→2, 3→3, 4→1, NULL→1."],
        },
      },
      {
        title: { zh: "各类别销售额", en: "Sales by category", vi: "Doanh số theo danh mục" },
        prompt: {
          zh: "计算每个 <code>category</code> 的销售总额（所有订单的 <code>quantity * price</code> 之和），返回 <code>category</code> 和 <code>total</code>。",
          en: "Compute total sales (<code>quantity * price</code> over all orders) for each <code>category</code>; return <code>category</code> and <code>total</code>.",
          vi: "Tính tổng doanh số (<code>quantity * price</code> trên mọi đơn) cho mỗi <code>category</code>; trả về <code>category</code> và <code>total</code>.",
        },
        hint: { zh: "<code>SUM(quantity * price)</code> + <code>GROUP BY category</code>", en: "<code>SUM(quantity * price)</code> + <code>GROUP BY category</code>", vi: "<code>SUM(quantity * price)</code> + <code>GROUP BY category</code>" },
        solution: "SELECT category, SUM(quantity * price) AS total\nFROM orders\nGROUP BY category;",
        steps: {
          zh: ["按 category 分成 Electronics、Food、Furniture 三组。", "每组内把 quantity × price 加总。", "Electronics 11793，Food 665，Furniture 3656。"],
          en: ["Group into Electronics, Food and Furniture.", "Within each group sum quantity × price.", "Electronics 11793, Food 665, Furniture 3656."],
          vi: ["Nhóm thành Electronics, Food và Furniture.", "Trong mỗi nhóm cộng quantity × price.", "Electronics 11793, Food 665, Furniture 3656."],
        },
      },
      {
        title: { zh: "回头客", en: "Repeat customers", vi: "Khách hàng thân thiết" },
        prompt: {
          zh: "找出下单次数 <b>至少 3 次</b> 的客户，返回 <code>customer_id</code> 和下单次数。",
          en: "Find customers who placed <b>at least 3</b> orders; return <code>customer_id</code> and the number of orders.",
          vi: "Tìm khách hàng đã đặt <b>ít nhất 3</b> đơn; trả về <code>customer_id</code> và số đơn.",
        },
        hint: { zh: "条件是关于“组”的，所以要用 <code>HAVING COUNT(*) &gt;= 3</code>，而不是 WHERE。", en: "The condition is about groups, so use <code>HAVING COUNT(*) &gt;= 3</code>, not WHERE.", vi: "Điều kiện áp dụng cho nhóm, nên dùng <code>HAVING COUNT(*) &gt;= 3</code>, không phải WHERE." },
        solution: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 3;",
        steps: {
          zh: ["按 customer_id 分组，算出每位客户的订单数：1→3，2→3，3→2，4→2，5→2。", "HAVING 在分组之后筛选，只留下订单数 ≥ 3 的组。", "结果：客户 1 和客户 2。"],
          en: ["Group by customer_id and count: 1→3, 2→3, 3→2, 4→2, 5→2.", "HAVING filters after grouping, keeping groups with ≥ 3 orders.", "Result: customers 1 and 2."],
          vi: ["Nhóm theo customer_id và đếm: 1→3, 2→3, 3→2, 4→2, 5→2.", "HAVING lọc sau khi nhóm, giữ nhóm có ≥ 3 đơn.", "Kết quả: khách hàng 1 và 2."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 7
  {
    id: "inner-join",
    title: { zh: "INNER JOIN：连接两张表", en: "INNER JOIN: combining tables", vi: "INNER JOIN: kết hợp hai bảng" },
    summary: {
      zh: "通过“共同的列”把两张表拼在一起，只保留两边都能匹配上的行。",
      en: "Stitch two tables together on a shared column, keeping only rows that match on both sides.",
      vi: "Ghép hai bảng qua một cột chung, chỉ giữ những dòng khớp ở cả hai phía.",
    },
    sections: [
      {
        html: {
          zh: "<p>真实数据通常分散在多张表里：员工表只存 <code>dept_id</code>，部门名称在部门表里。<code>JOIN</code> 用一个条件（通常是 <b>外键 = 主键</b>）把两张表的行配对。</p><p><code>INNER JOIN</code>（也可以只写 <code>JOIN</code>）只返回<b>两边都匹配</b>的行——没有部门的 Jack、没有员工的 Legal 部门都不会出现。</p>",
          en: "<p>Real data is usually spread across tables: employees only store <code>dept_id</code>, while department names live in departments. <code>JOIN</code> pairs rows from two tables using a condition (usually <b>foreign key = primary key</b>).</p><p><code>INNER JOIN</code> (or just <code>JOIN</code>) returns only rows that <b>match on both sides</b> — Jack (no department) and Legal (no employees) are left out.</p>",
          vi: "<p>Dữ liệu thực thường nằm rải rác ở nhiều bảng: bảng nhân viên chỉ lưu <code>dept_id</code>, còn tên phòng ban nằm ở bảng departments. <code>JOIN</code> ghép các dòng của hai bảng bằng một điều kiện (thường là <b>khóa ngoại = khóa chính</b>).</p><p><code>INNER JOIN</code> (hoặc chỉ <code>JOIN</code>) chỉ trả về những dòng <b>khớp ở cả hai phía</b> — Jack (không có phòng ban) và Legal (không có nhân viên) bị bỏ ra.</p>",
        },
        figure: "images/inner_join.svg",
        caption: {
          zh: "<b>图解：</b>连线表示 <code>e.dept_id = d.id</code> 匹配成功；只有连上线的行会进入结果（维恩图的交集）。",
          en: "<b>Diagram:</b> lines show where <code>e.dept_id = d.id</code> matches; only connected rows reach the result (the overlap of the Venn diagram).",
          vi: "<b>Minh họa:</b> các đường nối cho thấy nơi <code>e.dept_id = d.id</code> khớp; chỉ những dòng được nối mới vào kết quả (phần giao của biểu đồ Venn).",
        },
      },
      {
        code: "SELECT e.name, d.name AS dept\nFROM employees AS e            -- 表别名 e / table alias e / bí danh bảng e\nJOIN departments AS d\n  ON e.dept_id = d.id;          -- 连接条件 / join condition / điều kiện nối",
        html: {
          zh: "<p>两张表都有 <code>name</code> 列，所以要用 <code>表别名.列名</code> 区分。</p>",
          en: "<p>Both tables have a <code>name</code> column, so qualify columns as <code>alias.column</code>.</p>",
          vi: "<p>Cả hai bảng đều có cột <code>name</code>, nên cần ghi rõ <code>bí_danh.cột</code>.</p>",
        },
      },
      {
        example: {
          note: { zh: "每个订单是哪个城市的客户下的：", en: "Which city each order's customer lives in:", vi: "Mỗi đơn hàng do khách ở thành phố nào đặt:" },
          sql: "SELECT o.id, o.product, c.city\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nORDER BY o.id;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "员工和部门名", en: "Employees with department names", vi: "Nhân viên và tên phòng ban" },
        prompt: {
          zh: "显示每位员工的名字和所在<b>部门名称</b>，两列分别是员工 <code>name</code> 和部门名（命名为 <code>dept</code>）。没有部门的员工不需要显示。",
          en: "Show each employee's name and their <b>department name</b> (two columns: employee <code>name</code> and <code>dept</code>). Employees without a department need not appear.",
          vi: "Hiển thị tên mỗi nhân viên và <b>tên phòng ban</b> (hai cột: <code>name</code> của nhân viên và <code>dept</code>). Nhân viên không có phòng ban không cần hiển thị.",
        },
        hint: { zh: "<code>JOIN departments d ON e.dept_id = d.id</code>", en: "<code>JOIN departments d ON e.dept_id = d.id</code>", vi: "<code>JOIN departments d ON e.dept_id = d.id</code>" },
        solution: "SELECT e.name, d.name AS dept\nFROM employees e\nJOIN departments d ON e.dept_id = d.id;",
        steps: {
          zh: ["对每个员工，去部门表里找 <code>id = dept_id</code> 的那一行。", "找到就拼成一行（例如 Alice + Engineering）。", "Jack 的 dept_id 是 NULL，匹配不到，被 INNER JOIN 排除，所以只有 9 行。"],
          en: ["For each employee, look up the department row with <code>id = dept_id</code>.", "If found, combine them (e.g. Alice + Engineering).", "Jack's dept_id is NULL, so there's no match and INNER JOIN drops him — 9 rows."],
          vi: ["Với mỗi nhân viên, tìm dòng phòng ban có <code>id = dept_id</code>.", "Nếu tìm thấy thì ghép lại (ví dụ Alice + Engineering).", "dept_id của Jack là NULL nên không khớp, INNER JOIN loại bỏ — còn 9 dòng."],
        },
      },
      {
        title: { zh: "订单明细", en: "Order details", vi: "Chi tiết đơn hàng" },
        prompt: {
          zh: "列出每个订单的 <code>id</code>、客户名字（命名为 <code>customer</code>）和 <code>product</code>。",
          en: "List each order's <code>id</code>, the customer's name (as <code>customer</code>) and the <code>product</code>.",
          vi: "Liệt kê <code>id</code> của mỗi đơn, tên khách hàng (đặt là <code>customer</code>) và <code>product</code>.",
        },
        hint: { zh: "连接条件是 <code>o.customer_id = c.id</code>。", en: "The join condition is <code>o.customer_id = c.id</code>.", vi: "Điều kiện nối là <code>o.customer_id = c.id</code>." },
        solution: "SELECT o.id, c.name AS customer, o.product\nFROM orders o\nJOIN customers c ON o.customer_id = c.id;",
        steps: {
          zh: ["orders.customer_id 是指向 customers.id 的外键。", "每个订单都能找到对应客户，所以 12 个订单全部保留。", "Zhao Lei 没有订单，不会出现在结果中。"],
          en: ["orders.customer_id is a foreign key to customers.id.", "Every order finds its customer, so all 12 orders stay.", "Zhao Lei has no orders and doesn't appear."],
          vi: ["orders.customer_id là khóa ngoại trỏ tới customers.id.", "Mọi đơn đều tìm được khách hàng nên giữ đủ 12 đơn.", "Zhao Lei không có đơn nào nên không xuất hiện."],
        },
      },
      {
        title: { zh: "在上海工作的人", en: "Who works in Shanghai", vi: "Ai làm việc ở Thượng Hải" },
        prompt: {
          zh: "找出所在部门位于 <code>'Shanghai'</code> 的员工，显示员工 <code>name</code> 和部门名 <code>dept</code>。",
          en: "Find employees whose department is located in <code>'Shanghai'</code>; show the employee <code>name</code> and department <code>dept</code>.",
          vi: "Tìm nhân viên có phòng ban đặt tại <code>'Shanghai'</code>; hiển thị <code>name</code> của nhân viên và tên phòng ban <code>dept</code>.",
        },
        hint: { zh: "先 JOIN，再 <code>WHERE d.location = 'Shanghai'</code>。", en: "JOIN first, then <code>WHERE d.location = 'Shanghai'</code>.", vi: "JOIN trước, rồi <code>WHERE d.location = 'Shanghai'</code>." },
        solution: "SELECT e.name, d.name AS dept\nFROM employees e\nJOIN departments d ON e.dept_id = d.id\nWHERE d.location = 'Shanghai';",
        steps: {
          zh: ["JOIN 之后，每一行同时拥有员工列和部门列。", "WHERE 用部门的 location 列筛选：Engineering 和 HR 在上海。", "结果：Alice、Bob、Carol（Engineering）和 Ivy（HR）。"],
          en: ["After the JOIN each row has both employee and department columns.", "WHERE filters on the department's location: Engineering and HR are in Shanghai.", "Result: Alice, Bob, Carol (Engineering) and Ivy (HR)."],
          vi: ["Sau JOIN, mỗi dòng có cả cột nhân viên và cột phòng ban.", "WHERE lọc theo location của phòng ban: Engineering và HR ở Thượng Hải.", "Kết quả: Alice, Bob, Carol (Engineering) và Ivy (HR)."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 8
  {
    id: "left-join",
    title: { zh: "LEFT JOIN 与自连接", en: "LEFT JOIN & self-joins", vi: "LEFT JOIN & tự nối" },
    summary: {
      zh: "保留左表所有行，匹配不上的用 NULL 补齐；还能把一张表和它自己连接。",
      en: "Keep every row of the left table, filling gaps with NULL — and join a table to itself.",
      vi: "Giữ mọi dòng của bảng bên trái, chỗ trống điền NULL — và nối một bảng với chính nó.",
    },
    sections: [
      {
        html: {
          zh: "<p><code>LEFT JOIN</code> 会<b>保留左表的每一行</b>。右表有匹配就拼上，没有匹配就用 <code>NULL</code> 填充右边的列。它非常适合回答“<b>哪些……没有……</b>”这类问题：LEFT JOIN 之后筛选 <code>右表.id IS NULL</code>。</p><ul><li><code>RIGHT JOIN</code>：保留右表所有行（把两张表换个位置就等于 LEFT JOIN）。</li><li><code>FULL OUTER JOIN</code>：两边都全部保留。</li></ul>",
          en: "<p><code>LEFT JOIN</code> <b>keeps every row of the left table</b>. If the right table has a match it's attached; otherwise the right-hand columns are filled with <code>NULL</code>. It's perfect for “<b>which … have no …</b>” questions: LEFT JOIN, then filter <code>right.id IS NULL</code>.</p><ul><li><code>RIGHT JOIN</code>: keeps all rows of the right table (same as swapping the tables in a LEFT JOIN).</li><li><code>FULL OUTER JOIN</code>: keeps everything from both sides.</li></ul>",
          vi: "<p><code>LEFT JOIN</code> <b>giữ mọi dòng của bảng bên trái</b>. Nếu bảng bên phải có dòng khớp thì ghép vào; nếu không, các cột bên phải được điền <code>NULL</code>. Rất hợp cho câu hỏi “<b>những … nào không có …</b>”: LEFT JOIN rồi lọc <code>phải.id IS NULL</code>.</p><ul><li><code>RIGHT JOIN</code>: giữ mọi dòng của bảng bên phải (giống LEFT JOIN khi đổi chỗ hai bảng).</li><li><code>FULL OUTER JOIN</code>: giữ tất cả từ cả hai phía.</li></ul>",
        },
        figure: "images/left_join.svg",
        caption: {
          zh: "<b>图解：</b>四种 JOIN 的维恩图，以及 LEFT JOIN 的结果：Legal 部门没有员工，所以员工列是 NULL。",
          en: "<b>Diagram:</b> Venn diagrams of the four joins, and a LEFT JOIN result: Legal has no employees, so its employee column is NULL.",
          vi: "<b>Minh họa:</b> biểu đồ Venn của bốn loại JOIN và kết quả LEFT JOIN: Legal không có nhân viên nên cột nhân viên là NULL.",
        },
      },
      {
        h: { zh: "自连接", en: "Self-join", vi: "Tự nối (self-join)" },
        html: {
          zh: "<p>员工表里的 <code>manager_id</code> 指向<b>同一张表</b>的另一行。给同一张表起两个别名（<code>e</code> 表示员工，<code>m</code> 表示经理），就能把它们当两张表来连接。</p>",
          en: "<p><code>manager_id</code> in employees points to another row of the <b>same table</b>. Give the table two aliases (<code>e</code> for employee, <code>m</code> for manager) and join it like two tables.</p>",
          vi: "<p><code>manager_id</code> trong bảng employees trỏ tới một dòng khác của <b>cùng bảng</b>. Đặt hai bí danh cho bảng (<code>e</code> cho nhân viên, <code>m</code> cho quản lý) rồi nối như hai bảng.</p>",
        },
      },
      {
        example: {
          note: { zh: "LEFT JOIN 保留所有部门：", en: "LEFT JOIN keeps every department:", vi: "LEFT JOIN giữ mọi phòng ban:" },
          sql: "SELECT d.name AS dept, e.name AS employee\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nORDER BY d.id;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "各部门人数（含 0 人）", en: "Headcount including empty departments", vi: "Số người mỗi phòng (kể cả 0)" },
        prompt: {
          zh: "列出<b>每个</b>部门的名称 <code>dept</code> 和员工人数 <code>headcount</code>，没有员工的部门显示 0。",
          en: "List <b>every</b> department's name <code>dept</code> and its <code>headcount</code>; departments with no employees show 0.",
          vi: "Liệt kê tên <b>mọi</b> phòng ban <code>dept</code> và <code>headcount</code>; phòng không có nhân viên hiển thị 0.",
        },
        hint: { zh: "部门表放左边做 LEFT JOIN，然后 <code>COUNT(e.id)</code>（不要用 <code>COUNT(*)</code>，为什么？）。", en: "Put departments on the left of a LEFT JOIN and use <code>COUNT(e.id)</code> (not <code>COUNT(*)</code> — why?).", vi: "Đặt departments bên trái LEFT JOIN và dùng <code>COUNT(e.id)</code> (không dùng <code>COUNT(*)</code> — tại sao?)." },
        solution: "SELECT d.name AS dept, COUNT(e.id) AS headcount\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nGROUP BY d.id, d.name;",
        steps: {
          zh: ["LEFT JOIN 保证 5 个部门都在，Legal 那一行的员工列全是 NULL。", "按部门分组后，<code>COUNT(e.id)</code> 只数非 NULL 的员工 id，所以 Legal 得 0。", "如果用 <code>COUNT(*)</code>，Legal 那一行本身会被数成 1——这是常见错误。"],
          en: ["LEFT JOIN keeps all 5 departments; Legal's employee columns are NULL.", "After grouping, <code>COUNT(e.id)</code> counts only non-NULL ids, so Legal gets 0.", "<code>COUNT(*)</code> would count Legal's NULL-filled row as 1 — a classic bug."],
          vi: ["LEFT JOIN giữ đủ 5 phòng ban; các cột nhân viên của Legal là NULL.", "Sau khi nhóm, <code>COUNT(e.id)</code> chỉ đếm id khác NULL nên Legal được 0.", "Nếu dùng <code>COUNT(*)</code>, dòng toàn NULL của Legal sẽ bị đếm là 1 — lỗi kinh điển."],
        },
      },
      {
        title: { zh: "从没下过单的客户", en: "Customers who never ordered", vi: "Khách hàng chưa từng đặt hàng" },
        prompt: { zh: "找出没有任何订单的客户，只显示 <code>name</code>。", en: "Find customers with no orders at all; show only <code>name</code>.", vi: "Tìm khách hàng chưa có đơn hàng nào; chỉ hiển thị <code>name</code>." },
        hint: { zh: "<code>LEFT JOIN orders</code> 后加 <code>WHERE o.id IS NULL</code>。", en: "<code>LEFT JOIN orders</code> then <code>WHERE o.id IS NULL</code>.", vi: "<code>LEFT JOIN orders</code> rồi <code>WHERE o.id IS NULL</code>." },
        solution: "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;",
        steps: {
          zh: ["LEFT JOIN 让每位客户至少出现一次；没有订单的客户，订单列全为 NULL。", "<code>WHERE o.id IS NULL</code> 正好挑出这些“没配上”的行。", "结果：Zhao Lei。"],
          en: ["LEFT JOIN makes every customer appear at least once; customers without orders get NULL order columns.", "<code>WHERE o.id IS NULL</code> picks exactly those unmatched rows.", "Result: Zhao Lei."],
          vi: ["LEFT JOIN khiến mọi khách hàng xuất hiện ít nhất một lần; khách không có đơn sẽ có cột đơn hàng là NULL.", "<code>WHERE o.id IS NULL</code> chọn đúng những dòng không khớp đó.", "Kết quả: Zhao Lei."],
        },
      },
      {
        title: { zh: "员工和他们的经理", en: "Employees and their managers", vi: "Nhân viên và quản lý của họ" },
        prompt: {
          zh: "列出<b>所有</b>员工的名字 <code>employee</code> 和其经理的名字 <code>manager</code>（没有经理的显示 NULL）。",
          en: "List <b>all</b> employees as <code>employee</code> with their manager's name as <code>manager</code> (NULL when there's no manager).",
          vi: "Liệt kê <b>tất cả</b> nhân viên là <code>employee</code> cùng tên quản lý là <code>manager</code> (NULL nếu không có quản lý).",
        },
        hint: { zh: "自连接：<code>FROM employees e LEFT JOIN employees m ON e.manager_id = m.id</code>。", en: "Self-join: <code>FROM employees e LEFT JOIN employees m ON e.manager_id = m.id</code>.", vi: "Tự nối: <code>FROM employees e LEFT JOIN employees m ON e.manager_id = m.id</code>." },
        solution: "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;",
        steps: {
          zh: ["把 employees 当成两张表：<code>e</code>（员工）和 <code>m</code>（经理）。", "用 <code>e.manager_id = m.id</code> 找到每个人的经理，例如 Bob → Alice。", "用 LEFT JOIN 而不是 JOIN，这样没有经理的 Alice、David、Henry、Ivy 也会保留（manager 为 NULL）。"],
          en: ["Treat employees as two tables: <code>e</code> (employee) and <code>m</code> (manager).", "<code>e.manager_id = m.id</code> finds each person's manager, e.g. Bob → Alice.", "LEFT JOIN (not JOIN) keeps Alice, David, Henry and Ivy, who have no manager (manager is NULL)."],
          vi: ["Coi employees là hai bảng: <code>e</code> (nhân viên) và <code>m</code> (quản lý).", "<code>e.manager_id = m.id</code> tìm quản lý của mỗi người, ví dụ Bob → Alice.", "Dùng LEFT JOIN (không phải JOIN) để giữ Alice, David, Henry và Ivy — những người không có quản lý (manager là NULL)."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 9
  {
    id: "subquery",
    title: { zh: "子查询：查询里的查询", en: "Subqueries", vi: "Truy vấn con" },
    summary: {
      zh: "把一个查询的结果当作另一个查询的条件或数据来源。",
      en: "Use the result of one query as a value, list or table inside another.",
      vi: "Dùng kết quả của một truy vấn làm giá trị, danh sách hoặc bảng trong truy vấn khác.",
    },
    sections: [
      {
        html: {
          zh: "<p>子查询就是写在括号里的另一条 SELECT。它有三种常见用法：</p><ul><li><b>标量子查询</b>：返回一个值，例如 <code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>。</li><li><b>列表子查询</b>：返回一列，配合 <code>IN</code> / <code>EXISTS</code> 使用。</li><li><b>相关子查询</b>：子查询引用了外层的列，会对外层<b>每一行</b>重新计算一次。</li></ul>",
          en: "<p>A subquery is another SELECT inside parentheses. Three common forms:</p><ul><li><b>Scalar subquery</b>: returns one value, e.g. <code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>.</li><li><b>List subquery</b>: returns a column, used with <code>IN</code> / <code>EXISTS</code>.</li><li><b>Correlated subquery</b>: refers to a column of the outer query and is re-evaluated for <b>each outer row</b>.</li></ul>",
          vi: "<p>Truy vấn con là một câu SELECT khác nằm trong ngoặc. Ba dạng phổ biến:</p><ul><li><b>Truy vấn con vô hướng</b>: trả về một giá trị, ví dụ <code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>.</li><li><b>Truy vấn con danh sách</b>: trả về một cột, dùng với <code>IN</code> / <code>EXISTS</code>.</li><li><b>Truy vấn con tương quan</b>: tham chiếu cột của truy vấn ngoài và được tính lại cho <b>từng dòng ngoài</b>.</li></ul>",
        },
        figure: "images/subquery.svg",
        caption: {
          zh: "<b>图解：</b>① 内层先算出平均工资 16750；② 这个值被“塞进”外层的 WHERE；③ 外层再筛选员工。",
          en: "<b>Diagram:</b> ① the inner query computes the average 16750; ② that value is plugged into the outer WHERE; ③ the outer query filters employees.",
          vi: "<b>Minh họa:</b> ① truy vấn trong tính trung bình 16750; ② giá trị này được đưa vào WHERE bên ngoài; ③ truy vấn ngoài lọc nhân viên.",
        },
      },
      {
        example: {
          note: { zh: "下过 Furniture 订单的客户（列表子查询 + IN）：", en: "Customers who ordered Furniture (list subquery + IN):", vi: "Khách hàng đã đặt Furniture (truy vấn con danh sách + IN):" },
          sql: "SELECT name\nFROM customers\nWHERE id IN (SELECT customer_id\n             FROM orders\n             WHERE category = 'Furniture');",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "高于平均工资", en: "Above-average earners", vi: "Lương trên mức trung bình" },
        prompt: { zh: "找出工资高于<b>全公司平均工资</b>的员工，显示 <code>name</code> 和 <code>salary</code>。", en: "Find employees earning more than the <b>company-wide average</b>; show <code>name</code> and <code>salary</code>.", vi: "Tìm nhân viên có lương cao hơn <b>mức trung bình toàn công ty</b>; hiển thị <code>name</code> và <code>salary</code>." },
        hint: { zh: "<code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>", en: "<code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>", vi: "<code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>" },
        solution: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);",
        steps: {
          zh: ["括号里的子查询先执行，得到一个数：16750。", "外层查询相当于 <code>WHERE salary &gt; 16750</code>。", "结果：Alice、Bob、Carol、David、Henry。"],
          en: ["The subquery in parentheses runs first and returns one number: 16750.", "The outer query becomes <code>WHERE salary &gt; 16750</code>.", "Result: Alice, Bob, Carol, David, Henry."],
          vi: ["Truy vấn con trong ngoặc chạy trước, trả về một số: 16750.", "Truy vấn ngoài trở thành <code>WHERE salary &gt; 16750</code>.", "Kết quả: Alice, Bob, Carol, David, Henry."],
        },
      },
      {
        title: { zh: "买过电子产品的客户", en: "Customers who bought electronics", vi: "Khách hàng đã mua đồ điện tử" },
        prompt: {
          zh: "用 <code>IN</code> 子查询找出下过 <code>'Electronics'</code> 类别订单的客户，只显示 <code>name</code>。",
          en: "Using an <code>IN</code> subquery, find customers who placed an <code>'Electronics'</code> order; show only <code>name</code>.",
          vi: "Dùng truy vấn con <code>IN</code>, tìm khách hàng đã đặt đơn thuộc danh mục <code>'Electronics'</code>; chỉ hiển thị <code>name</code>.",
        },
        hint: { zh: "子查询返回 <code>customer_id</code> 列表。", en: "The subquery should return a list of <code>customer_id</code>.", vi: "Truy vấn con trả về danh sách <code>customer_id</code>." },
        solution: "SELECT name\nFROM customers\nWHERE id IN (SELECT customer_id\n             FROM orders\n             WHERE category = 'Electronics');",
        steps: {
          zh: ["子查询返回买过电子产品的客户 id：1, 1, 2, 5, 4。", "<code>IN</code> 只关心“在不在列表里”，重复的 1 不会导致重复输出。", "结果：Li Wei、Wang Fang、Chen Jie、Liu Yang。"],
          en: ["The subquery returns ids of customers with electronics orders: 1, 1, 2, 5, 4.", "<code>IN</code> only checks membership, so the duplicate 1 doesn't duplicate output.", "Result: Li Wei, Wang Fang, Chen Jie, Liu Yang."],
          vi: ["Truy vấn con trả về id khách hàng có đơn điện tử: 1, 1, 2, 5, 4.", "<code>IN</code> chỉ kiểm tra có nằm trong danh sách không, nên số 1 lặp lại không làm trùng kết quả.", "Kết quả: Li Wei, Wang Fang, Chen Jie, Liu Yang."],
        },
      },
      {
        title: { zh: "各部门工资最高的人", en: "Top earner in each department", vi: "Người lương cao nhất mỗi phòng" },
        prompt: {
          zh: "用<b>相关子查询</b>找出每个部门里工资最高的员工，显示 <code>name</code>、<code>dept_id</code>、<code>salary</code>。",
          en: "Using a <b>correlated subquery</b>, find the highest-paid employee in each department; show <code>name</code>, <code>dept_id</code>, <code>salary</code>.",
          vi: "Dùng <b>truy vấn con tương quan</b>, tìm nhân viên lương cao nhất trong mỗi phòng ban; hiển thị <code>name</code>, <code>dept_id</code>, <code>salary</code>.",
        },
        hint: {
          zh: "<code>WHERE e.salary = (SELECT MAX(salary) FROM employees e2 WHERE e2.dept_id = e.dept_id)</code>",
          en: "<code>WHERE e.salary = (SELECT MAX(salary) FROM employees e2 WHERE e2.dept_id = e.dept_id)</code>",
          vi: "<code>WHERE e.salary = (SELECT MAX(salary) FROM employees e2 WHERE e2.dept_id = e.dept_id)</code>",
        },
        solution: "SELECT e.name, e.dept_id, e.salary\nFROM employees e\nWHERE e.salary = (SELECT MAX(e2.salary)\n                  FROM employees e2\n                  WHERE e2.dept_id = e.dept_id);",
        steps: {
          zh: ["外层每读到一个员工，子查询就用<b>他的</b> dept_id 算一次本部门最高工资。", "例如读到 Bob（部门 1）：部门 1 最高是 28000，Bob 只有 18000，不满足。", "结果：Alice、David、Henry、Ivy。Jack 的 dept_id 是 NULL，<code>NULL = NULL</code> 为未知，所以不出现。"],
          en: ["For each outer employee, the subquery computes the max salary of <b>that</b> employee's department.", "E.g. Bob (dept 1): the max is 28000 and Bob has 18000 — no match.", "Result: Alice, David, Henry, Ivy. Jack's dept_id is NULL and <code>NULL = NULL</code> is unknown, so he's excluded."],
          vi: ["Với mỗi nhân viên ở truy vấn ngoài, truy vấn con tính lương cao nhất trong phòng của <b>chính người đó</b>.", "Ví dụ Bob (phòng 1): cao nhất là 28000, Bob có 18000 — không khớp.", "Kết quả: Alice, David, Henry, Ivy. dept_id của Jack là NULL và <code>NULL = NULL</code> không xác định nên không xuất hiện."],
        },
      },
    ],
  }
);

if (typeof module !== "undefined") module.exports = { LESSONS };
